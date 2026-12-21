import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import { chromium } from "playwright";
import { createServer as createVite } from "vite";
import { createHandler } from "../backend/src/app.js";
import { toBase64Url } from "../backend/src/google-sync-auth.js";
import { CURRICULUM, loadLessonBySlug } from "../frontend/src/lessons/curriculum.js";
import { toolPage } from "./tool-page.mjs";

function makeFakeIdToken(claims) {
  const header = toBase64Url(new TextEncoder().encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const payload = toBase64Url(new TextEncoder().encode(JSON.stringify(claims)));
  return `${header}.${payload}.sig`;
}

// Mock Google OAuth + Google Drive appDataFolder server to test full browser -> Worker -> Drive roundtrip.
const driveFiles = new Map();
let tokenRefreshCount = 0;
let initialTokenShortLived = true;
let revokedTokens = [];

const googleMock = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.headers.origin) {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  }
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  // OAuth authorization endpoint -> auto-approve and redirect back to Worker callback
  if (url.pathname === "/o/oauth2/v2/auth") {
    const redirectUri = new URL(url.searchParams.get("redirect_uri"));
    redirectUri.searchParams.set("code", "mock_google_auth_code");
    redirectUri.searchParams.set("state", url.searchParams.get("state"));
    res.statusCode = 302;
    res.setHeader("Location", redirectUri.toString());
    res.end();
    return;
  }

  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const rawBody = Buffer.concat(chunks);

  // OAuth token exchange & silent refresh
  if (url.pathname === "/token" && req.method === "POST") {
    const params = new URLSearchParams(rawBody.toString("utf8"));
    res.setHeader("Content-Type", "application/json");
    if (params.get("grant_type") === "authorization_code") {
      res.end(
        JSON.stringify({
          access_token: initialTokenShortLived ? "expired_or_initial_token" : "valid_access_token_1",
          refresh_token: "mock_refresh_token_forever",
          // Give 120s initially, then we also test 401 automatic silent refresh on Drive!
          expires_in: 3599,
          scope: "openid email profile https://www.googleapis.com/auth/drive.appdata",
          id_token: makeFakeIdToken({ email: "tanaka@gmail.com", name: "Tanaka" }),
        }),
      );
      return;
    }
    if (params.get("grant_type") === "refresh_token") {
      tokenRefreshCount++;
      res.end(
        JSON.stringify({
          access_token: `refreshed_access_token_${tokenRefreshCount}`,
          expires_in: 3599,
        }),
      );
      return;
    }
  }

  if (url.pathname === "/revoke" && req.method === "POST") {
    const params = new URLSearchParams(rawBody.toString("utf8"));
    revokedTokens.push(params.get("token"));
    res.statusCode = 200;
    res.end("");
    return;
  }

  // Google Drive appDataFolder endpoints — reject expired token with 401 to verify automatic silent refresh!
  const authHeader = req.headers.authorization || "";
  if (authHeader === "Bearer expired_or_initial_token") {
    res.statusCode = 401;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: { code: 401, message: "Access token expired after 1 hour" } }));
    return;
  }

  if (url.pathname === "/drive/v3/files" && req.method === "GET") {
    const files = [...driveFiles.values()].map(({ id, name, version, modifiedTime }) => ({
      id,
      name,
      version,
      modifiedTime,
    }));
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ files }));
    return;
  }

  const fileMediaMatch = /^\/drive\/v3\/files\/([^/]+)$/.exec(url.pathname);
  if (fileMediaMatch && req.method === "GET" && url.searchParams.get("alt") === "media") {
    const entry = driveFiles.get(decodeURIComponent(fileMediaMatch[1]));
    if (!entry) {
      res.statusCode = 404;
      res.end();
      return;
    }
    res.setHeader("Content-Type", entry.contentType);
    res.end(entry.bytes);
    return;
  }

  if (url.pathname === "/upload/drive/v3/files" && req.method === "POST") {
    const contentType = req.headers["content-type"] || "";
    const boundaryMatch = /boundary=([^\s;]+)/i.exec(contentType);
    const boundary = `--${boundaryMatch[1]}`;
    const secondHeaderEnd = rawBody.indexOf("\r\n\r\n", rawBody.indexOf(boundary, boundary.length));
    const closingBoundary = rawBody.lastIndexOf(`\r\n${boundary}--`);
    const payloadBytes = rawBody.subarray(secondHeaderEnd + 4, closingBoundary);
    const id = `drive_file_${driveFiles.size + 1}`;
    const entry = {
      id,
      name: "nihon-study-sync-v1.json.gz",
      version: "1",
      modifiedTime: new Date().toISOString(),
      contentType: "application/gzip",
      bytes: Buffer.from(payloadBytes),
    };
    driveFiles.set(id, entry);
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ id: entry.id, version: entry.version, modifiedTime: entry.modifiedTime }));
    return;
  }

  const patchMatch = /^\/upload\/drive\/v3\/files\/([^/]+)$/.exec(url.pathname);
  if (patchMatch && req.method === "PATCH") {
    const id = decodeURIComponent(patchMatch[1]);
    const existing = driveFiles.get(id);
    if (!existing) {
      res.statusCode = 404;
      res.end();
      return;
    }
    existing.bytes = Buffer.from(rawBody);
    existing.version = String(Number(existing.version) + 1);
    existing.modifiedTime = new Date().toISOString();
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ id: existing.id, version: existing.version, modifiedTime: existing.modifiedTime }));
    return;
  }

  res.statusCode = 404;
  res.end("Unhandled mock Google route");
});

googleMock.listen(0, "127.0.0.1");
await once(googleMock, "listening");
const googleOrigin = `http://127.0.0.1:${googleMock.address().port}`;

const api = createServer();
api.listen(0, "127.0.0.1");
await once(api, "listening");
const apiOrigin = `http://127.0.0.1:${api.address().port}`;

process.env.VITE_API_BASE_URL = apiOrigin;
process.env.VITE_GOOGLE_DRIVE_API_ORIGIN = googleOrigin;

let vite, browser;
try {
  vite = await createVite({
    root: fileURLToPath(new URL("../frontend", import.meta.url)),
    server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false },
  });
  await vite.listen();
  const frontendOrigin = `http://127.0.0.1:${vite.httpServer.address().port}`;

  api.on(
    "request",
    createHandler({
      origins: [frontendOrigin],
      sentenceFallback: async () => [],
      env: {
        GOOGLE_SYNC_CLIENT_ID: "mock-client-id.apps.googleusercontent.com",
        GOOGLE_SYNC_CLIENT_SECRET: "mock-client-secret",
        SYNC_COOKIE_SECRET: "playwright-sync-secret-at-least-32-bytes!!",
        GOOGLE_OAUTH_AUTH_URL: `${googleOrigin}/o/oauth2/v2/auth`,
        GOOGLE_OAUTH_TOKEN_URL: `${googleOrigin}/token`,
        GOOGLE_OAUTH_REVOKE_URL: `${googleOrigin}/revoke`,
      },
    }),
  );

  browser = await chromium.launch();

  // --- DEVICE 1: Anonymous IndexedDB usage -> Header UI sizing -> Google Login -> Auto Sync & Silent Refresh ---
  const ctx1 = await browser.newContext({ reducedMotion: "reduce" });
  await ctx1.addInitScript(() => {
    window.__nihonAnalytics = { load() {} };
    if (!localStorage.getItem("nihon:analytics-consent-v1")) localStorage.setItem("nihon:analytics-consent-v1", "denied");
    window.__spoken = [];
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    speechSynthesis.getVoices = () => [{ lang: "ja-JP", name: "Japanese", localService: true }];
    speechSynthesis.speak = (utterance) => window.__spoken.push(utterance.text);
    speechSynthesis.cancel = () => {};
  });
  const page1 = toolPage(await ctx1.newPage());
  const errors = [];
  page1.on("pageerror", (err) => errors.push(err.message));

  // Verify header button sizing matches Color Theme & Theme Switch Knob at both desktop (1280px) and mobile (320px)
  for (const [width, expectedSize] of [
    [1280, 44],
    [320, 40],
  ]) {
    await page1.setViewportSize({ width, height: 844 });
    await page1.goto(`${frontendOrigin}/`);
    const syncBox = await page1.locator(".study-sync").boundingBox();
    const paletteBox = await page1.locator(".study-palette").boundingBox();
    await page1.locator(".study-palette > summary").click();
    const themeBox = await page1.locator("#themeButton").boundingBox();
    await page1.keyboard.press("Escape");
    assert.equal(Math.round(syncBox.width), expectedSize, `Sync button width at ${width}px`);
    assert.equal(Math.round(syncBox.height), expectedSize, `Sync button height at ${width}px`);
    assert.equal(Math.round(syncBox.width), Math.round(paletteBox.width));
    assert.equal(Math.round(syncBox.width), Math.round(themeBox.width));
    assert.ok(await page1.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Fits at ${width}px`);

    // Open popover and verify it fits inside viewport even at 320px and indicates login saves progress + cookie/cloud notice
    await page1.locator(".study-sync > summary").click();
    const panelBox = await page1.locator(".study-sync-panel").boundingBox();
    assert.ok(panelBox.x >= 0 && panelBox.x + panelBox.width <= width + 1, `Sync popover fits inside ${width}px`);
    assert.match(await page1.locator(".study-sync-panel").textContent(), /Save your progress.*Google Drive.*encrypted session cookie/s);
    await page1.keyboard.press("Escape");
  }

  await page1.setViewportSize({ width: 1280, height: 844 });

  const audioTools = [
    ["kana", "#startSessionButton"],
    ["eawase", "#startButton"],
    ["kotoba-sagashi", "#startButton"],
    ["shiritori", "#newGame"],
    ["pazuru", "#newPuzzleBtn"],
  ];
  for (const [tool] of audioTools) {
    await page1.goto(`${frontendOrigin}/${tool}.html`);
    await page1.locator("#automaticAudio").waitFor({ state: "attached" });
    assert.equal(await page1.locator("#automaticAudio").isChecked(), false, `${tool}: guest audio defaults off`);
  }

  // Verify Shared + Tool defaults & logged-out session-only reset across tools
  await page1.goto(`${frontendOrigin}/yomi.html`);
  assert.deepEqual(
    await page1.evaluate(() => [
      document.documentElement.dataset.colorTheme,
      document.documentElement.dataset.theme,
      document.documentElement.dataset.studyAudio,
      document.documentElement.dataset.studyFurigana,
      document.documentElement.dataset.studyRomaji,
    ]),
    ["sumi", "dark", undefined, "true", "false"],
  );
  assert.equal(await page1.inputValue("#sessionMode"), "free");
  assert.equal(await page1.inputValue("#levelSelect"), "5,4,3,2,1");
  assert.equal(await page1.inputValue("#readingDirection"), "reading-any-kana");
  assert.equal(await page1.locator("#readingDirection option").first().textContent(), "All");
  assert.equal(await page1.locator(".save-settings-button").count(), 0, "No redundant Save settings button");

  // Guest settings survive reload on this device.
  await page1.selectOption("#readingDirection", "reading-katakana", { force: true });
  assert.equal(await page1.inputValue("#readingDirection"), "reading-katakana");
  await page1.reload();
  await page1.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.equal(await page1.inputValue("#readingDirection"), "reading-katakana", "Guest settings survive reload");

  // Check Goi, Eawase, Kotoba Sagashi, Pazuru, Shiritori, Katsuyo Renshuu, and Kanji Kuizu defaults & UI fixes
  await page1.goto(`${frontendOrigin}/goi.html`);
  assert.equal(await page1.inputValue("#sessionType"), "free");
  assert.equal(await page1.inputValue("#levelSelect"), "all");
  assert.equal(await page1.inputValue("#modeSelect"), "multiple-je");

  await page1.goto(`${frontendOrigin}/eawase.html`);
  assert.equal(await page1.inputValue("#setting-pairing"), "same-kanji");
  assert.equal(await page1.inputValue("#setting-level"), "5");
  assert.equal(await page1.inputValue("#setting-grid"), "4x3");
  assert.equal(await page1.inputValue("#setting-hints"), "disabled");
  assert.equal(await page1.inputValue("#setting-reveals"), "disabled");
  assert.equal(await page1.locator("#setting-examples").isChecked(), false);
  assert.deepEqual(
    await page1.locator("#setting-display option").evaluateAll((opts) => opts.map((o) => o.value)),
    ["text", "meaning", "english", "audio"],
  );

  await page1.goto(`${frontendOrigin}/kotoba-sagashi.html`);
  assert.equal(await page1.locator("#setting-mode ~ .chips .chip-option").first().textContent(), "Practice");
  assert.equal(await page1.inputValue("#setting-level"), "all");
  assert.equal(await page1.inputValue("#setting-script"), "both");
  assert.equal(await page1.inputValue("#setting-list"), "japanese");
  assert.equal(await page1.locator("#setting-meanings").isChecked(), false);
  assert.equal(await page1.inputValue("#setting-hints"), "disabled");
  assert.equal(await page1.inputValue("#setting-reveals"), "disabled");
  assert.equal(await page1.locator('#setting-list option[value="japaneseClue"]').count(), 0);

  await page1.goto(`${frontendOrigin}/pazuru.html`);
  assert.equal(await page1.locator("#modePills .cw-mode-pill").first().getAttribute("data-mode"), "relaxed");
  assert.equal(await page1.locator('#modePills [data-mode="relaxed"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page1.inputValue("#checkAvailSelect"), "disabled");
  assert.equal(await page1.inputValue("#revealAvailSelect"), "disabled");

  await page1.goto(`${frontendOrigin}/shiritori.html`);
  assert.equal(await page1.locator("#modePills .mode-pill").first().getAttribute("data-mode"), "relaxed");
  assert.equal(await page1.locator('#modePills [data-mode="relaxed"]').getAttribute("aria-pressed"), "true");
  assert.equal(await page1.locator("#setting-hints").getAttribute("type"), "checkbox");
  assert.equal(await page1.locator("#setting-hints").isChecked(), false);
  assert.equal(await page1.locator("#setting-reveal").isChecked(), false);

  await page1.goto(`${frontendOrigin}/katsuyo-renshuu.html`);
  assert.equal(await page1.inputValue("#setting-questions"), "20");
  assert.equal(await page1.inputValue("#setting-hints"), "disabled");
  assert.equal(await page1.inputValue("#setting-reveals"), "disabled");
  assert.equal(await page1.inputValue("#list-levels"), "5");
  assert.equal(await page1.inputValue("#list-forms"), "basic,te,naide,request,attributive,desire");

  // Verify Kanji Atlas purges legacy bloated localStorage cache keys
  await page1.evaluate(() => {
    localStorage.setItem("nihon:kanji-atlas:cache:v2:old", "huge-json");
    localStorage.setItem("nihon:kanji-atlas:stroke:old", "<svg></svg>");
  });
  await page1.goto(`${frontendOrigin}/kanji-chizucho.html`);
  const remainingLegacy = await page1.evaluate(() => [
    localStorage.getItem("nihon:kanji-atlas:cache:v2:old"),
    localStorage.getItem("nihon:kanji-atlas:stroke:old"),
  ]);
  assert.deepEqual(remainingLegacy, [null, null], "Legacy Atlas localStorage bloat is purged automatically");

  // Option 2: Save a word in Katsuyo WITHOUT logging in -> works in-session, resets on reload!
  await page1.goto(`${frontendOrigin}/katsuyo.html`);
  await page1.locator("#wordInput").fill("食べる");
  await page1.locator("#searchForm").evaluate((f) => f.requestSubmit());
  await page1.locator('[data-form="basic-plain"]').waitFor();
  await page1.locator("#saveWord").click();
  assert.equal(await page1.locator("#saveWord").textContent(), "Word saved");
  await page1.locator(".study-sync > summary").click();
  assert.match(await page1.locator(".study-sync-counts").textContent(), /1 study item in this session/);
  await page1.reload();
  assert.match(await page1.locator("#savedWords").textContent(), /Save words to revisit them/, "Guest words reset on reload");

  // Save a word in Katsuyo and immediately Sign in with Google -> in-session item bridges into Google Drive!
  await page1.locator("#wordInput").fill("食べる");
  await page1.locator("#searchForm").evaluate((f) => f.requestSubmit());
  await page1.locator('[data-form="basic-plain"]').waitFor();
  await page1.locator("#saveWord").click();

  await page1.locator(".study-sync > summary").click();
  // Note that initialTokenShortLived=true makes Drive return 401 on the first attempt,
  // proving silent automatic refresh via /api/auth/google/token works with ZERO extra clicks!
  await page1.locator("#googleSignInButton").click();
  await page1.waitForURL(`${frontendOrigin}/katsuyo.html`);
  assert.equal(new URL(page1.url()).hash, "", "Sensitive auth handoff fragment is stripped from the URL");

  await page1.waitForFunction(
    () => document.querySelector(".study-sync")?.dataset.syncState === "synced",
    null,
    { timeout: 10000 },
  );
  assert.ok(tokenRefreshCount >= 1, "Expired 1-hour access token was refreshed silently without user interaction");
  assert.equal(await page1.locator(".analytics-consent-trigger").isVisible(), true, "Analytics consent remains available after sign-in");
  await page1.waitForFunction(() => document.querySelector("#savedWords")?.textContent?.includes("食べる"));
  await page1.goto(`${frontendOrigin}/yomi.html`);
  await page1.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.equal(await page1.inputValue("#readingDirection"), "reading-any-kana", "Guest preferences do not overwrite a newly signed-in account");
  await page1.selectOption("#readingDirection", "reading-hiragana", { force: true });
  await page1.evaluate(async () => {
    const store = await import("/src/study-store.js");
    const deadline = Date.now() + 10000;
    while (Date.now() < deadline) {
      if ((await store.getSavedToolSettingsRecord("yomi"))?.controls?.readingDirection === "reading-hiragana") return;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    throw new Error("Account Yomi preferences were not saved");
  });
  await page1.reload();
  await page1.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.equal(await page1.inputValue("#readingDirection"), "reading-hiragana", "Account preferences survive reload after they are saved");
  await new Promise((resolve) => setTimeout(resolve, 3200));
  await page1.waitForFunction(() => document.querySelector(".study-sync")?.dataset.syncState === "synced");
  await page1.goto(`${frontendOrigin}/katsuyo.html`);
  await page1.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  await page1.locator("#furiganaQuickToggle").click();
  await page1.waitForFunction(async () => (await (await import("/src/study-store.js")).getSavedToolSettingsRecord("shared"))?.furigana === false);
  await page1.locator("#romajiQuickToggle").click();
  await page1.waitForFunction(async () => (await (await import("/src/study-store.js")).getSavedToolSettingsRecord("shared"))?.romaji === true);
  await page1.reload();
  await page1.waitForFunction(() => document.getElementById("furiganaQuickToggle")?.getAttribute("aria-pressed") === "false"
    && document.getElementById("romajiQuickToggle")?.getAttribute("aria-pressed") === "true");

  // Change each live game control and verify independent signed-in settings survive reload.
  for (const [tool, start] of audioTools) {
    await page1.goto(`${frontendOrigin}/${tool}.html`);
    await page1.waitForFunction(() => ["synced", "syncing"].includes(document.querySelector(".study-sync")?.dataset.syncState));
    assert.equal(await page1.locator("#automaticAudio").isChecked(), false, `${tool}: signed-in default`);
    if (tool === "eawase") await page1.selectOption("#setting-content", "kana", { force: true });
    await page1.click(start);
    await page1.locator("#automaticAudio").check();
    await page1.evaluate(async (slug) => {
      const store = await import("/src/study-store.js");
      const deadline = Date.now() + 10000;
      while (Date.now() < deadline) {
        if ((await store.getSavedToolSettingsRecord(slug))?.controls?.automaticAudio === true) return;
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      throw new Error(`${slug}: automatic audio setting was not saved`);
    }, tool);
    await page1.reload();
    await page1.waitForFunction(() => document.getElementById("automaticAudio")?.checked);
  }
  await page1.goto(`${frontendOrigin}/kana.html`);
  await page1.waitForFunction(() => document.getElementById("automaticAudio")?.checked);
  await page1.click("#startSessionButton");
  await page1.locator("#answerInput").fill("not-an-answer");
  await page1.click("#checkButton");
  assert.equal(await page1.evaluate(() => window.__spoken.length), 1, "Restored Kana setting enables live playback");
  await page1.evaluate(async () => (await import("/src/cloud-sync.js")).syncWithGoogleDrive());
  const audioPayload = JSON.parse(gunzipSync([...driveFiles.values()][0].bytes).toString("utf8"));
  for (const [tool] of audioTools) {
    assert.ok(audioPayload.items.some((item) => item.tool === tool && item.bucket === "settings" &&
      item.active && item.data?.controls?.automaticAudio === true), `${tool}: audio setting uploaded independently`);
  }

  // Navigate to Kanji Kuizu while signed in: verify defaults, chips, alignment, auto-saved settings & missed kanji!
  await page1.goto(`${frontendOrigin}/kanji-kuizu.html`);
  assert.equal(await page1.locator(".save-settings-button").count(), 0, "No Save settings button when signed in either");
  assert.equal(await page1.inputValue("#count"), "20");
  assert.ok(await page1.locator("#count ~ .chips .chip-option").count() >= 5, "Questions per session uses chips");
  assert.equal(await page1.inputValue("#fontSize"), "48");
  assert.equal(await page1.inputValue("#hintMode"), "disabled");
  assert.equal(await page1.inputValue("#revealMode"), "disabled");
  const assistBoxes = await page1.evaluate(() => ({
    hintMode: document.getElementById("hintMode").getBoundingClientRect(),
    hintLimit: document.getElementById("hintLimit").getBoundingClientRect(),
    revealMode: document.getElementById("revealMode").getBoundingClientRect(),
    revealLimit: document.getElementById("revealLimit").getBoundingClientRect(),
  }));
  assert.ok(Math.abs(assistBoxes.hintMode.top - assistBoxes.hintLimit.top) <= 1, "Hint select and input stay aligned");
  assert.ok(Math.abs(assistBoxes.revealMode.top - assistBoxes.revealLimit.top) <= 1, "Reveal select and input stay aligned");

  // Record a missed kanji in Kanji Kuizu AND customize settings + theme while signed in (no Save button needed!)
  await page1.evaluate(async () => {
    const mod = await import("/src/study-store.js");
    await mod.syncToolCollection("kanji-kuizu", "missed", [
      { itemKey: "日", term: "日", meaning: "day, sun", data: { kanji: "日", meaning: "day, sun" } },
    ]);
  });
  await page1.locator('#count ~ .chips [data-value="30"]').click();
  await page1.locator("#settings > summary").click();
  await page1.selectOption("#fontSize", "80");
  await page1.locator(".study-palette > summary").click();
  await page1.locator('[data-palette="ocean"]').click();

  // Wait for automatic debounced Drive push to complete
  await new Promise((r) => setTimeout(r, 3200));
  await page1.waitForFunction(() => document.querySelector(".study-sync")?.dataset.syncState === "synced");
  assert.equal(driveFiles.size, 1, "Single gzipped sync file in Google Drive appDataFolder");

  const uploadedEntry = [...driveFiles.values()][0];
  const decodedPayload = JSON.parse(gunzipSync(uploadedEntry.bytes).toString("utf8"));
  assert.equal(decodedPayload.version, 1);
  assert.ok(decodedPayload.items.some((item) => item.tool === "yomi" && item.bucket === "settings" && item.active), "Account Yomi preferences sync to Drive");
  const syncedNonSettings = decodedPayload.items
    .filter((i) => i.active && i.bucket !== "settings")
    .map((i) => `${i.tool}:${i.bucket}:${i.term}`)
    .sort();
  assert.deepEqual(syncedNonSettings, ["kanji-kuizu:missed:日", "katsuyo:saved:食べる"]);

  await page1.evaluate(async () => {
    const store = await import("/src/study-store.js");
    await store.syncToolCollection("koza-checkpoint-after-14", "known", [{ itemKey: "after-14", term: "Lessons 13–14 checkpoint" }]);
  });
  await page1.goto(`${frontendOrigin}/koza.html?checkpoint=13-14-quiz`);
  await page1.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  await page1.goto(`${frontendOrigin}/koza.html?checkpoint=1-3-quiz`);
  await page1.locator('[data-checkpoint-question="vocabulary"] [data-choice-index="1"]').click();
  for (const number of [1, 2, 3]) {
    const lesson = await loadLessonBySlug(CURRICULUM[number - 1].slug);
    await page1.locator(`[data-checkpoint-question="lesson-${number}"] [data-choice-index="${lesson.content.miniChecks[0].answerIndex}"]`).click();
  }
  await page1.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  await page1.waitForFunction(async () => {
    const store = await import("/src/study-store.js");
    const items = await store.getActiveStudyItems({ tool: "koza-checkpoints", bucket: "known" });
    return items.some((item) => item.itemKey === "1-3");
  });
  await page1.goto(`${frontendOrigin}/koza.html?checkpoint=4-6-quiz`);
  await page1.locator('[data-checkpoint-question="vocabulary"] [data-choice-index="1"]').click();
  assert.equal(await page1.locator('[data-checkpoint-question^="kanji"]').count(), 0, "Level Zero checkpoints focus on kana");
  for (const number of [4, 5, 6]) {
    const lesson = await loadLessonBySlug(CURRICULUM[number - 1].slug);
    await page1.locator(`[data-checkpoint-question="lesson-${number}"] [data-choice-index="${lesson.content.miniChecks[0].answerIndex}"]`).click();
  }
  await page1.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  await new Promise((r) => setTimeout(r, 3200));
  await page1.waitForFunction(() => document.querySelector(".study-sync")?.dataset.syncState === "synced");
  const checkpointPayload = JSON.parse(gunzipSync([...driveFiles.values()][0].bytes).toString("utf8"));
  assert.ok(checkpointPayload.items.some((item) => item.tool === "koza-checkpoints" && item.itemKey === "1-3" && item.active));
  assert.ok(checkpointPayload.items.some((item) => item.tool === "koza-checkpoints" && item.itemKey === "4-6" && item.active));
  assert.ok(checkpointPayload.items.some((item) => item.tool === "koza-checkpoint-after-14" && item.itemKey === "after-14" && item.active));

  // Reloading on Device 1 automatically restores settings & review list because user is signed in
  await page1.goto(`${frontendOrigin}/kanji-kuizu.html`);
  await page1.waitForFunction(() => document.getElementById("count")?.value === "30");
  assert.equal(await page1.inputValue("#fontSize"), "80");
  assert.equal(await page1.getAttribute("html", "data-color-theme"), "ocean");
  await page1.waitForFunction(() => document.querySelector("#reviewList")?.textContent === "Review list (1)");

  // --- DEVICE 2: Brand-new browser logs in with Google -> automatically restores tool-specific lists & saved settings ---
  initialTokenShortLived = false;
  const ctx2 = await browser.newContext({ reducedMotion: "reduce" });
  const page2 = toolPage(await ctx2.newPage());
  page2.on("pageerror", (err) => errors.push(err.message));

  await page2.goto(`${frontendOrigin}/katsuyo.html`);
  assert.match(await page2.locator("#savedWords").textContent(), /Save words to revisit them/);

  await page2.locator(".study-sync > summary").click();
  await page2.locator("#googleSignInButton").click();
  await page2.waitForURL(`${frontendOrigin}/katsuyo.html`);
  await page2.waitForFunction(
    () => document.querySelector(".study-sync")?.dataset.syncState === "synced",
    null,
    { timeout: 10000 },
  );

  // Katsuyo's Saved Words list AND shared Ocean theme update live from Google Drive!
  await page2.waitForFunction(() => document.querySelector("#savedWords")?.textContent?.includes("食べる"));
  assert.match(await page2.locator("#savedWords").textContent(), /食べる/);
  assert.equal(await page2.getAttribute("html", "data-color-theme"), "ocean");
  await page2.waitForFunction(() => document.getElementById("furiganaQuickToggle")?.getAttribute("aria-pressed") === "false"
    && document.getElementById("romajiQuickToggle")?.getAttribute("aria-pressed") === "true");

  await page2.goto(`${frontendOrigin}/koza.html?checkpoint=1-3-quiz`);
  await page2.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  assert.match(await page2.locator("[data-checkpoint-status]").textContent(), /0 of 4/);
  assert.equal(await page2.locator("#lessonCompletedBadge").isVisible(), false);
  await page2.goto(`${frontendOrigin}/koza.html?checkpoint=13-14-quiz`);
  await page2.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  await page2.goto(`${frontendOrigin}/koza.html?checkpoint=4-6-quiz`);
  await page2.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));

  // Navigate to Kanji Kuizu on Device 2 -> Mistake review list has 日 AND saved settings (count=30, fontSize=80) restore!
  await page2.goto(`${frontendOrigin}/kanji-kuizu.html`);
  await page2.waitForFunction(() => document.querySelector("#reviewList")?.textContent === "Review list (1)");
  await page2.waitForFunction(() => document.getElementById("count")?.value === "30");
  assert.equal(await page2.inputValue("#fontSize"), "80");

  for (const [tool] of audioTools) {
    await page2.goto(`${frontendOrigin}/${tool}.html`);
    await page2.waitForFunction(() => document.getElementById("automaticAudio")?.checked);
  }

  // Sign out on Device 2 -> revokes Google session and clears local IndexedDB cache back to clean guest state
  await page2.goto(`${frontendOrigin}/koza.html?checkpoint=4-6-quiz`);
  await page2.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  await page2.locator(".study-sync > summary").click();
  assert.equal(await page2.locator(".study-sync-account").textContent(), "tanaka@gmail.com");
  const logoutResponse = page2.waitForResponse((response) =>
    response.url().includes("/api/auth/google/logout") && response.request().method() === "POST",
  );
  await page2.locator("#googleSignOutButton").click();
  await page2.waitForFunction(() => document.querySelector(".study-sync")?.dataset.syncState === "signed-out");
  assert.ok((await logoutResponse).ok());
  assert.ok(revokedTokens.includes("mock_refresh_token_forever"), "Logout revokes refresh token");
  await page2.waitForFunction(() => !document.querySelector("[data-checkpoint-status]")?.textContent?.includes("completed"));
  await page2.goto(`${frontendOrigin}/kanji-kuizu.html`);
  await page2.waitForFunction(() => document.querySelector("#reviewList")?.textContent === "Review list (0)");
  for (const [tool] of audioTools) {
    await page2.goto(`${frontendOrigin}/${tool}.html`);
    await page2.locator("#automaticAudio").waitFor({ state: "attached" });
    assert.equal(await page2.locator("#automaticAudio").isChecked(), false, `${tool}: sign-out resets audio`);
  }

  await page1.goto(`${frontendOrigin}/yomi.html`);
  await page1.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  await page1.waitForFunction(() => document.getElementById("readingDirection")?.value === "reading-hiragana");
  const otherTab = toolPage(await ctx1.newPage());
  await otherTab.goto(`${frontendOrigin}/yomi.html`);
  await otherTab.waitForFunction(() => document.getElementById("readingDirection")?.value === "reading-hiragana");
  await otherTab.waitForFunction(() => document.querySelector(".study-sync")?.dataset.syncState === "synced");
  await page1.locator(".study-sync > summary").click();
  const firstDeviceLogout = page1.waitForResponse((response) =>
    response.url().includes("/api/auth/google/logout") && response.request().method() === "POST",
  );
  await page1.locator("#googleSignOutButton").click();
  await page1.waitForFunction(() => document.querySelector(".study-sync")?.dataset.syncState === "signed-out");
  assert.ok((await firstDeviceLogout).ok());
  await page1.waitForFunction(() => document.getElementById("readingDirection")?.value === "reading-katakana");
  assert.equal(await page1.inputValue("#readingDirection"), "reading-katakana", "Signing out restores the separate guest preference");
  assert.equal(await page1.getAttribute("#furiganaQuickToggle", "aria-pressed"), "true", "Signing out restores guest reading preferences without a reload");
  await otherTab.waitForFunction(() => document.getElementById("readingDirection")?.value === "reading-katakana");
  assert.equal(await otherTab.getAttribute("#furiganaQuickToggle", "aria-pressed"), "true", "Other tabs restore guest preferences on sign-out");
  await otherTab.close();

  assert.deepEqual(errors, []);
  await ctx1.close();
  await ctx2.close();
} finally {
  await browser?.close();
  await vite?.close();
  api.close();
  googleMock.close();
}
