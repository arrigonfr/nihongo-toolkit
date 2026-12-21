import { toggleTheme } from "./tool-page.mjs";
import assert from "node:assert/strict";
import { toolPage, acceptStudyDialogs } from "./tool-page.mjs";
import { createServer } from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { createServer as viteServer } from "vite";
import { chromium } from "playwright";
import { createHandler } from "../backend/src/app.js";
import { toHiragana } from "../frontend/src/memory-engine.js";

const origins = [];
const api = createServer(createHandler({ origins, sentenceFallback: async () => [] }));
api.listen(0, "127.0.0.1");
await once(api, "listening");
process.env.VITE_API_BASE_URL = `http://127.0.0.1:${api.address().port}`;
let vite, browser;
try {
  vite = await viteServer({ root: fileURLToPath(new URL("../frontend", import.meta.url)), server: { host: "127.0.0.1", port: 5197, strictPort: false } });
  await vite.listen();
  const base = `http://127.0.0.1:${vite.httpServer.address().port}`;
  origins.push(base);
  browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 }, reducedMotion: "reduce" });
  await context.addInitScript(() => {
    window.__spoken = [];
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    speechSynthesis.getVoices = () => [{ lang: "ja-JP", name: "Japanese", localService: true }];
    speechSynthesis.speak = (utterance) => window.__spoken.push(utterance.text);
    speechSynthesis.cancel = () => {};
  });
  await context.route("**/*", (route) => ["127.0.0.1", "localhost"].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
  const page = toolPage(await context.newPage());
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await acceptStudyDialogs(page);
  const url = `${base}/eawase.html`;
  const reviewCount = async () => Number(await page.locator("#reviewCount").textContent());
  const card = (id) => page.locator(`[data-card="${id}"]`);
  async function confirmedClick(selector) {
    await page.click(selector);
    await page.locator(".study-confirm-dialog:not(.session-accessibility-dialog)").waitFor({ state: "detached" });
  }
  async function configure(values) {
    await setup();
    if (!await page.locator("#settingsPanel").evaluate((panel) => panel.open)) await page.click("#settingsPanel summary");
    for (const [key, value] of Object.entries(values)) {
      const input = page.locator(`#setting-${key}`);
      const tag = await input.evaluate((element) => element.tagName);
      if (tag === "SELECT") await input.selectOption(String(value), { force: true });
      else if (typeof value === "boolean") await input.setChecked(value);
      else await input.fill(String(value));
    }
    assert.equal(await page.locator('#settingsForm button[type="submit"]').count(), 0);
    assert.equal(await page.locator("#settingsPanel").evaluate((element) => element.open), true);
  }
  async function start() {
    await setup();
    await page.click("#startButton");
    await page.locator(".study-confirm-dialog:not(.session-accessibility-dialog)").waitFor({ state: "detached" });
    await page.locator(".board-panel").waitFor({ state: "visible" });
    await page.waitForFunction(() => document.getElementById("startButton").disabled);
    await page.waitForFunction(() => !document.getElementById("startButton").disabled);
    assert.equal(await page.getAttribute("#notice", "data-error"), "false", await page.textContent("#notice"));
  }
  async function setup() {
    if (await page.locator("#startButton").isVisible()) return;
    if (await page.locator("#endButton").isVisible() && await page.locator("#endButton").isEnabled()) await confirmedClick("#endButton");
    await page.locator("[data-change-settings]").click();
  }
  async function scan() {
    const ids = await page.locator("[data-card]").evaluateAll((cards) => cards.map((card) => Number(card.dataset.card)));
    const pairs = new Map();
    for (const id of ids) {
      if (id === ids.at(-1)) {
        const remaining = [...pairs].filter(([, pair]) => pair.length === 1);
        if (remaining.length === 1) {
          pairs.get(remaining[0][0]).push(id);
          break;
        }
      }
      if (!(await card(id).getAttribute("class")).includes("matched")) await card(id).click();
      const text = await card(id).locator(".study-japanese").evaluate((label) => {
        const copy = label.cloneNode(true); copy.querySelectorAll("rt").forEach((node) => node.remove()); return copy.textContent;
      });
      const key = toHiragana(text);
      pairs.set(key, [...(pairs.get(key) || []), id]);
      if (await page.locator(".mismatch").count()) await page.waitForFunction(() => !document.querySelector(".mismatch"));
    }
    return [...pairs.values()];
  }
  async function solve(pairs) {
    for (const pair of pairs) for (const id of pair) {
      if (!(await card(id).getAttribute("class")).includes("matched")) await card(id).click();
    }
    await page.locator("#results").waitFor({ state: "visible" });
  }
  await page.goto(url);
  assert.equal(await page.locator("#audioQuickToggle").count(), 0);
  assert.equal(await page.locator("#automaticAudio").isChecked(), false);
  assert.equal(await page.locator('#setting-display option[value="picture"]').count(), 0);
  assert.equal(await page.locator('#setting-display').evaluate((select) => select.chipsApi.group.querySelector('[data-value="picture"]')), null);
  assert.equal(await page.locator("[data-card]").count(), 0);
  await page.setViewportSize({ width: 1280, height: 1000 });
  assert.equal(await page.locator(".board-panel").isVisible(), false, "The board stays hidden until a session starts");
  await page.click("#helpButton");
  assert.match(await page.textContent("#helpDialog"), /Flip two cards/);
  assert.match(await page.textContent("#helpDialog"), /Enable hints or reveals in Customize puzzle settings/);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  await page.locator("[data-level-clear]").click();
  assert.match(await page.locator(".memory-settings-summary").textContent(), /No levels selected/);
  await page.locator("#setting-level").selectOption("5", { force: true });
  await configure({ content: "kana", mode: "moves", flips: 9, timer: "down", seconds: 90 });
  assert.match(await page.locator(".memory-settings-summary").textContent(), /90s limit · 9 flips max/);
  assert.equal(await page.locator("#setting-moveLimit").isDisabled(), true);
  await configure({ mode: "sudden", mistakes: 1, timer: "up" });
  assert.match(await page.locator(".memory-settings-summary").textContent(), /1 mismatch max/);
  assert.doesNotMatch(await page.locator(".memory-settings-summary").textContent(), /flips max|s limit/);
  await configure({ mode: "marathon", rounds: 4 });
  assert.match(await page.locator(".memory-settings-summary").textContent(), /4 boards/);
  await configure({ mode: "moves" });
  assert.equal(await page.locator("#setting-flips").inputValue(), "9", "Inactive limit preferences are preserved");
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.match(await page.locator(".memory-settings-summary").textContent(), /9 flips max/);
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Summary fits at ${width}px`);
    assert.equal(await page.locator(".memory-settings-summary").evaluate((node) => node.scrollWidth <= node.clientWidth + 1), true);
  }
  await page.locator("#settingsPanel > summary").click();
  await page.locator("#setting-flips").fill("1");
  assert.match(await page.locator(".memory-settings-summary").textContent(), /Fix invalid settings/);
  await page.locator("#settingsPanel > summary").click();
  await page.locator("#startButton").click();
  assert.equal(await page.locator("#settingsPanel").evaluate((panel) => panel.open), true);
  assert.match(await page.locator("#startError").textContent(), /Fix invalid settings/);
  assert.equal(await page.locator("[data-card]").count(), 0, "Invalid settings cannot start a game");
  await page.locator("#setting-flips").fill("9");
  await configure({ mode: "classic" });
  await configure({ examples: false, content: "kana", pairing: "ht", grid: "custom", count: 2, players: 2 });
  assert.equal(await page.locator('#setting-pairing option[value="kh"]').count(), 0);
  assert.equal(await page.locator("#setting-level").isVisible(), false);
  assert.deepEqual(await page.locator("#setting-shuffle option").allTextContents(), ["Never", "After match", "After mismatch", "All"]);
  assert.equal(await page.locator("#setting-shuffle").evaluate((input) =>
    input.closest("label").nextElementSibling === document.getElementById("setting-disappear").closest(".setting")), true);
  for (const shuffle of ["match", "mismatch", "all", "never"]) {
    await configure({ shuffle });
    assert.equal(await page.inputValue("#setting-shuffle"), shuffle);
  }
  await configure({ shuffle: "all" });
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.equal(await page.inputValue("#setting-shuffle"), "all", "Guest settings survive reload");
  await configure({ examples: false, content: "kana", pairing: "ht", grid: "custom", count: 2, players: 2, shuffle: "never" });
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const [group, examples] of [
      ["voiced", ["が / ガ (ga)", "ぱ / パ (pa)"]],
      ["yoon", ["きゃ / キャ (kya)", "しゅ / シュ (shu)"]],
      ["special", ["かあ / カー (kaa)"]]
    ]) {
      const input = page.locator(`#setting-groups ~ .chips [data-value="${group}"] input`);
      const checked = await input.isChecked();
      await page.locator(`#setting-groups ~ .chips [data-value="${group}"]`).scrollIntoViewIfNeeded();
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      await page.mouse.move(0, 0);
      await page.locator(`#setting-groups ~ .chips [data-value="${group}"]`).hover();
      const tooltip = page.locator("#studySettingTooltip");
      assert.equal(await tooltip.isVisible(), true);
      for (const example of examples) assert.ok((await tooltip.textContent()).includes(example));
      assert.equal(await input.isChecked(), checked, "Tooltip examples do not toggle the kana group chip");
      assert.equal(await tooltip.evaluate((node) => {
        const bounds = node.getBoundingClientRect();
        return bounds.left >= 0 && bounds.right <= innerWidth;
      }), true);
      await page.keyboard.press("Escape");
    }
    const alignment = await page.locator(".setting:has(#setting-correction)").evaluate((label) => {
      const input = label.querySelector("input").getBoundingClientRect();
      const title = label.querySelector(".setting-name");
      const bounds = title.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(title);
      return { textAlign: getComputedStyle(title).textAlign, gap: bounds.left - input.right,
        lineOffsets: [...range.getClientRects()].map((line) => line.left - bounds.left) };
    });
    assert.equal(alignment.textAlign, "start");
    assert.ok(alignment.gap >= 6 && alignment.gap <= 16, "Correction label stays beside its checkbox");
    assert.ok(alignment.lineOffsets.every((offset) => Math.abs(offset) <= 1), "Wrapped lines stay left-aligned");
  }
  await start();
  assert.equal(await page.locator("[data-card]").count(), 4);
  assert.equal(await page.locator("#board .study-japanese").count(), 0, "Hidden answers are absent from the DOM");
  const pairs = await scan();
  assert.equal(pairs.length, 2);
  assert.ok(pairs.every((pair) => pair.length === 2));
  await confirmedClick("#restartButton");
  assert.match(await page.textContent("#progressText"), /0 of 2/);
  await card(pairs[0][0]).focus();
  await page.keyboard.press("Space");
  assert.equal(await page.locator(".selected").count(), 1);
  assert.equal(await page.locator("#hintButton").isDisabled(), true);
  await card(pairs[1][0]).click();
  await card(pairs[0][1]).click();
  assert.equal(await page.locator(".selected").count(), 2, "Third flip ignored during mismatch");
  await page.waitForFunction(() => !document.querySelector(".mismatch"));
  assert.match(await page.textContent("#turnText"), /Player 2/);
  assert.ok((await reviewCount()) >= 2);
  await solve(pairs);
  assert.match(await page.textContent("#results"), /Player 2 wins/);
  assert.equal(await page.locator("#matches button").count(), 2);
  await page.locator("#matches button").first().click();
  assert.match(await page.textContent("#details"), /Hiragana|Katakana|Romaji/);
  await page.click("#saveItem");
  assert.equal(await page.textContent("#saveItem"), "Saved to notebook");
  await page.locator("#setting-count").evaluate((input) => { input.value = "0"; });
  await page.locator("[data-play-again]").click();
  await page.locator("[data-card]").first().waitFor();
  assert.equal(await page.locator("[data-card]").count(), 4, "Replay uses the original settings despite invalid setup edits");
  await confirmedClick("#endButton");
  await page.locator("[data-change-settings]").click();
  await page.locator("#setting-count").fill("2");

  const order = () => page.locator("[data-card]").evaluateAll((cards) => cards.map((card) => Number(card.dataset.card)));
  for (const shuffle of ["never", "match", "mismatch", "all"]) {
    await configure({ shuffle, count: 3 });
    await start();
    const shuffledPairs = await scan();
    await confirmedClick("#restartButton");
    await page.evaluate(() => { window.__originalRandom = Math.random; Math.random = () => 0; });
    const before = await order();
    for (const id of shuffledPairs[0]) await card(id).click();
    const afterMatch = await order();
    if (["match", "all"].includes(shuffle)) assert.notDeepEqual(afterMatch, before, `${shuffle}: matching shuffles the board`);
    else assert.deepEqual(afterMatch, before, `${shuffle}: matching keeps the board in place`);
    await card(shuffledPairs[1][0]).click();
    await card(shuffledPairs[2][0]).click();
    assert.deepEqual(await order(), afterMatch, "Mismatches remain visible before shuffling");
    await page.waitForFunction(() => !document.querySelector(".mismatch"));
    const afterMismatch = await order();
    if (["mismatch", "all"].includes(shuffle)) assert.notDeepEqual(afterMismatch, afterMatch, `${shuffle}: mismatching shuffles the board`);
    else assert.deepEqual(afterMismatch, afterMatch, `${shuffle}: mismatching keeps the board in place`);
    for (const id of shuffledPairs[0]) assert.equal(afterMismatch.indexOf(id), before.indexOf(id), "Matched cards stay in their slots");
    assert.deepEqual([...afterMismatch].sort(), [...before].sort());
    await page.evaluate(() => { Math.random = window.__originalRandom; delete window.__originalRandom; });
  }

  await configure({ shuffle: "never", count: 2, players: 1, hints: "limited", hintLimit: 1, reveals: "limited", revealLimit: 1, disappear: true });
  await start();
  await page.click("#hintButton");
  assert.equal(await page.locator(".hinted").count(), 2);
  assert.equal(await page.locator("#revealButton").isDisabled(), true);
  await page.waitForFunction(() => !document.querySelector(".hinted"));
  assert.equal(await page.locator("#hintButton").isDisabled(), true);
  await page.click("#revealButton");
  assert.equal(await page.locator(".removed").count(), 2);
  assert.equal(await page.locator("#revealButton").isDisabled(), true);
  assert.match(await page.textContent("#progressText"), /1 of 2/);
  assert.match(await page.textContent("#stats"), /0%/);
  await confirmedClick("#endButton");
  assert.match(await page.textContent("#results"), /Round ended/);

  await configure({ disappear: false, shuffle: "all" });
  assert.equal(await page.locator('#setting-mode option[value="daily"], #setting-category').count(), 0);
  assert.equal(await page.locator("#setting-shuffle").isDisabled(), false);
  await start();
  assert.equal(await page.locator("#restartButton").isDisabled(), false);

  await configure({ mode: "moves", shuffle: "never", flips: 2, count: 2 });
  await start();
  await page.locator("[data-card]").nth(0).click();
  await page.locator("[data-card]").nth(1).click();
  assert.match(await page.textContent("#results"), /Flip limit reached/);
  await configure({ mode: "timed", seconds: 10 });
  await page.clock.install();
  await start();
  await page.clock.fastForward(11000);
  assert.match(await page.textContent("#results"), /Time is up/);
  await page.clock.resume();
  await configure({ mode: "marathon", count: 1, rounds: 2, reveals: "unlimited" });
  await start();
  await page.click("#revealButton");
  await page.click("#nextRound");
  await page.waitForFunction(() => !document.getElementById("startButton").disabled);
  assert.equal(await page.locator("[data-card]").count(), 6);
  assert.match(await page.textContent("#roundLabel"), /2 \/ 2/);
  for (let i = 0; i < 3; i++) await page.click("#revealButton");
  assert.match(await page.textContent("#results"), /Marathon complete/);

  await configure({ mode: "review", count: 2 });
  await start();
  assert.equal(await page.locator("[data-card]").count(), 4);
  await configure({ mode: "listening", count: 3, correction: true, hints: "unlimited" });
  await start();
  assert.equal(await page.locator("#automaticAudio").isChecked(), true, "Listening prompts to enable automatic audio");
  const audioPairs = new Map();
  const listeningIds = await order();
  // Leave one card down so discovering the pairs cannot end this round.
  for (const id of listeningIds.slice(0, -1)) {
    const before = await page.evaluate(() => window.__spoken.length);
    await card(id).click();
    const audio = await card(id).locator(".audio-face").count() > 0;
    assert.ok(audio || await card(id).locator(".study-japanese").count(), `Card ${id} did not flip`);
    const spoken = await page.evaluate(() => window.__spoken);
    if (audio) assert.equal(spoken.length, before + 1, "Every newly flipped audio card plays exactly once");
    const text = audio ? spoken.at(-1) : await card(id).locator(".study-japanese").evaluate((node) => {
      const copy = node.cloneNode(true); copy.querySelectorAll("rt").forEach((ruby) => ruby.remove()); return copy.textContent;
    });
    const pair = audioPairs.get(text) || { text };
    pair[audio ? "audio" : "written"] = id;
    audioPairs.set(text, pair);
    if (await page.locator(".mismatch").count()) await page.waitForFunction(() => !document.querySelector(".mismatch"));
  }
  assert.equal(audioPairs.size, 3);
  const incomplete = [...audioPairs.values()].filter((pair) => pair.audio === undefined || pair.written === undefined);
  assert.equal(incomplete.length, 1);
  const [lastPair] = incomplete;
  lastPair[lastPair.audio === undefined ? "audio" : "written"] = listeningIds.at(-1);
  assert.ok([...audioPairs.values()].every((pair) => Number.isInteger(pair.audio) && Number.isInteger(pair.written)));
  const [a, b, c] = [...audioPairs.values()];
  await confirmedClick("#restartButton");
  await page.evaluate(() => { window.__spoken = []; });
  const expectedSpeech = [];
  async function hear(pair) {
    await card(pair.audio).click();
    expectedSpeech.push(pair.text);
    assert.deepEqual(await page.evaluate(() => window.__spoken), expectedSpeech);
  }
  await hear(a); await hear(b);
  await hear(a); await hear(b);
  await card(c.audio).click();
  assert.deepEqual(await page.evaluate(() => window.__spoken), expectedSpeech, "A locked hidden third card never leaks its sound");
  assert.equal(await page.locator(".selected").count(), 2);
  await page.waitForFunction(() => !document.querySelector(".mismatch"));
  await hear(b); await hear(a);
  await page.waitForFunction(() => !document.querySelector(".mismatch"));
  await card(a.written).click(); await hear(a);
  await hear(a);
  await hear(b); await card(b.written).click();
  expectedSpeech.push(b.text);
  assert.deepEqual(await page.evaluate(() => window.__spoken), expectedSpeech, "Written matches still pronounce the matched item");
  await page.locator("#automaticAudio").uncheck();
  await card(a.audio).click();
  expectedSpeech.push(a.text);
  assert.deepEqual(await page.evaluate(() => window.__spoken), expectedSpeech, "Manual replay works with automatic audio off");
  await page.locator("#automaticAudio").check();
  await hear(a);

  await confirmedClick("#restartButton");
  await card(a.written).click(); await card(b.written).click();
  await hear(a); await hear(b);
  assert.equal(await page.locator(".selected").count(), 2, "Correction previews replay without becoming extra flips");
  await page.waitForFunction(() => !document.querySelector(".mismatch"));
  await page.selectOption("#hintType", "pair");
  await page.click("#hintButton");
  const hinted = Number(await page.locator(".hinted:has(.audio-face)").getAttribute("data-card"));
  await hear([...audioPairs.values()].find((pair) => pair.audio === hinted));
  assert.equal(await page.locator(".selected").count(), 0, "Hint previews replay without starting a turn");

  await configure({ mode: "classic", correction: false, content: "words", pairing: "kh", display: "text", count: 6, examples: true, reveals: "unlimited" });
  await start();
  assert.equal(await page.locator("[data-card]").count(), 12, "Real dictionary word round");
  await page.click("#revealButton");
  await page.locator("#wordExamples .sentence-next:not(:disabled)").waitFor();
  assert.match(await page.textContent("#details"), /In context/);
  assert.equal(await page.locator(".detail-word .study-japanese").count(), 1);
  await page.click("#furiganaQuickToggle");
  assert.equal(await page.getAttribute("html", "data-study-furigana"), "false");
  await page.click("#romajiQuickToggle");
  assert.equal(await page.getAttribute("html", "data-study-romaji"), "true");
  await configure({ contrast: true, fontSize: 40, grid: "6x6" });
  if (await page.getAttribute("html", "data-theme") !== "light") await toggleTheme(page);
  assert.equal(await page.getAttribute("html", "data-contrast"), "false", "Display settings wait for a new puzzle");
  assert.equal(await page.getAttribute("html", "data-theme"), "light");
  await start();
  assert.equal(await page.getAttribute("html", "data-contrast"), "true");
  assert.equal(await page.locator("[data-card]").count(), 36);
  await page.setViewportSize({ width: 375, height: 900 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.ok(await page.locator("#board").evaluate((board) => board.parentElement.scrollWidth > board.parentElement.clientWidth), "Board scrolls instead of shrinking Japanese characters");
  if (process.env.MEMORY_SCREENSHOT) await page.screenshot({ path: process.env.MEMORY_SCREENSHOT, fullPage: true });
  await page.click("#reviewButton");
  const before = await reviewCount();
  await page.locator("#reviewFile").setInputFiles({ name: "invalid.json", mimeType: "application/json", buffer: Buffer.from('{"tool":"bad"}') });
  await page.waitForFunction(() => document.getElementById("reviewNotice").textContent.includes("Memory review export"));
  assert.equal(await reviewCount(), before);
  const payload = { tool: "nihon-memory", version: 1, items: [{ kind: "word", word: "猫", reading: "ねこ", meaning: "<script>alert(1)</script>", partOfSpeech: "noun", level: 5 }] };
  await page.locator("#reviewFile").setInputFiles({ name: "review.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(payload)) });
  await page.waitForFunction(() => document.getElementById("reviewNotice").textContent.includes("merged"));
  assert.equal(await page.locator("#reviewList script").count(), 0);
  const download = page.waitForEvent("download");
  await page.click("#exportReview");
  assert.match((await download).suggestedFilename(), /nihon-memory-review/);
  await confirmedClick("#resetProgress");
  assert.equal(await reviewCount(), 0);
  assert.equal(await page.locator("[data-card]").count(), 0);
  await page.keyboard.press("Escape");
  await page.reload();
  for (const [pairing, content] of [
    ["same-katakana", "kana"], ["same-hiragana", "kana"],
    ["same-katakana", "words"], ["same-hiragana", "words"], ["same-kanji", "words"]
  ]) {
    await configure({ examples: false, content, pairing, mode: "classic", grid: "custom", count: 2, display: "text" });
    assert.equal(await page.locator('#setting-pairing option[value="same-kanji"]').count(), content === "words" ? 1 : 0);
    await start();
    assert.equal(await page.locator("[data-card]").count(), 4);
    const pairs = await scan();
    assert.equal(pairs.length, 2);
    assert.ok(pairs.every((pair) => pair.length === 2));
    // The scan leaves its penultimate card selected, not necessarily from the first pair.
    await confirmedClick("#restartButton");
    await solve(pairs);
    await page.reload();
    await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
    assert.equal(await page.locator("#setting-pairing").inputValue(), pairing, "Guest pairing survives reload");
  }
  await page.goto(`${base}/index.html`);
  await page.click("#menuButton");
  await page.click('#helperMenu [data-file="eawase.html"]');
  await page.waitForURL(`${base}/eawase`);
  await page.locator("#startButton").waitFor();
  assert.deepEqual(errors, []);
  await page.goto(`${base}/index.html`);
  await page.evaluate(() => localStorage.setItem("nihon:memory-v1", JSON.stringify({ settings: { display: "picture" } })));
  await page.goto(url);
  assert.equal(await page.locator("#setting-display").inputValue(), "text");
  assert.equal(await page.evaluate(() => localStorage.getItem("nihon:memory-v1")), null);
  console.log("Memory browser checks passed: matching, keyboard, turn locking, assistance, guest settings, challenges, audio, dictionary, mobile, notebook, shared controls, launcher.");
} finally {
  await browser?.close();
  await vite?.close();
  await new Promise((resolve) => api.close(resolve));
}
