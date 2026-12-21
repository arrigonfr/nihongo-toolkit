import { toggleTheme } from "./tool-page.mjs";
import assert from "node:assert/strict";
import { toolPage, acceptStudyDialogs } from "./tool-page.mjs";
import { createServer as httpServer } from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { createServer as viteServer } from "vite";
import { chromium } from "playwright";
import { createHandler } from "../backend/src/app.js";
import { READING_ENDING_RULE, kana, kanjiChain, parseRules, validateWord } from "../backend/src/shiritori-rules.js";

const api = httpServer(createHandler({ origins: ["http://127.0.0.1:5181"], sentenceFallback: async () => [], wordFallback: async () => [] }));
api.listen(0, "127.0.0.1"); await once(api, "listening");
process.env.VITE_API_BASE_URL = `http://127.0.0.1:${api.address().port}`;
let vite, browser;
try {
  vite = await viteServer({ root: fileURLToPath(new URL("../frontend", import.meta.url)), server: { host: "127.0.0.1", port: 5181, strictPort: false } });
  await vite.listen();
  browser = await chromium.launch({ headless: true });
  const page = toolPage(await browser.newPage({ reducedMotion: "reduce", viewport: { width: 1280, height: 1000 } }));
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.stack || error.message));
  await acceptStudyDialogs(page);
  await page.route("**/*", (route) => ["127.0.0.1", "localhost"].includes(new URL(route.request().url()).hostname) ? route.continue() : route.abort());
  const go = () => page.goto("http://127.0.0.1:5181/shiritori.html");
  await go();
  assert.deepEqual(errors, [], "Shiritori initializes without runtime errors");
  await page.click("#helpButton");
  assert.equal(await page.locator("#helpDialog").isVisible(), true);
  assert.ok((await page.locator("#helpDialog").textContent()).includes(READING_ENDING_RULE));
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#helpDialog").isVisible(), false);
  assert.equal(await page.locator("#settingsDialog, #settingsButton").count(), 0);
  assert.equal(await page.locator("#setting-furigana, #setting-romaji, #setting-audio, #setting-appearance").count(), 0);
  assert.equal(await page.locator("header #furiganaQuickToggle, header #romajiQuickToggle, header #audioQuickToggle").count(), 0);
  assert.equal(await page.locator(".study-toolbar #furiganaQuickToggle, .study-toolbar #romajiQuickToggle").count(), 2);
  assert.equal(await page.locator("#automaticAudio").isChecked(), false);
  assert.equal(await page.locator("#settingsPanel").evaluate((panel) => panel.open), false);
  assert.equal(await page.locator(".session-setup #settingsPanel").count(), 1);
  assert.equal(await page.locator("#setting-opponent").isVisible(), true);
  assert.match(await page.locator(".shiritori-settings-summary").textContent(), /Relaxed · vs computer · Hints: unlimited · Reveals: unlimited/);
  await page.selectOption("#setting-opponent", "local");
  await page.fill("#setting-players", "3");
  assert.match(await page.locator(".shiritori-settings-summary").textContent(), /3 local players/);
  await page.fill("#setting-players", "0");
  assert.match(await page.locator(".shiritori-settings-summary").textContent(), /Fix invalid settings/);
  await page.click("#newGame");
  assert.equal(await page.locator("section[aria-label='Current turn']").isVisible(), false, "Invalid settings cannot start a game");
  await page.fill("#setting-players", "3");
  await page.selectOption("#setting-opponent", "computer");
  if (!await page.locator("#settingsPanel").evaluate((panel) => panel.open)) await page.click("#settingsPanel > summary");
  await page.click('[data-mode="timed"]');
  await page.selectOption("#setting-timer", "20");
  assert.match(await page.locator(".shiritori-settings-summary").textContent(), /20s per turn/);
  await page.click('[data-mode="classic"]');
  await page.uncheck("#setting-hints");
  await page.uncheck("#setting-reveal");
  await page.click('[data-mode="relaxed"]');
  for (const id of ["hints", "hintLimit", "reveal", "revealLimit"]) {
    assert.equal(await page.locator(`#setting-${id}`).isDisabled(), true);
    assert.equal(await page.locator(`#setting-${id}-availability`).isVisible(), true);
  }
  await page.click('[data-mode="classic"]');
  assert.equal(await page.locator("#setting-hints").isChecked(), false, "Relaxed mode preserves the in-memory hint preference");
  assert.equal(await page.locator("#setting-reveal").isChecked(), false, "Relaxed mode preserves the in-memory reveal preference");
  await page.check("#setting-hints");
  await page.check("#setting-reveal");
  await page.click('[data-mode="relaxed"]');
  await page.waitForFunction(() => {
    const saved = JSON.parse(localStorage.getItem("nihon:guest-settings:shiritori") || "null");
    return saved?.controls?.__modePill === "relaxed" && saved.controls["setting-hints"] === true && saved.controls["setting-reveal"] === true;
  });
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  await page.click("#settingsPanel > summary");
  await page.click('[data-mode="classic"]');
  assert.equal(await page.locator("#setting-hints").isChecked(), true, "Guest hint settings survive reload");
  assert.equal(await page.locator("#setting-reveal").isChecked(), true, "Guest reveal settings survive reload");
  await page.selectOption("#setting-opponent", "local");
  assert.equal(await page.locator("#setting-players").inputValue(), "3", "Inactive local-player preference survives reload");
  assert.equal(await page.locator("#modeNote").count(), 0);
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 1000 });
    const cards = await page.locator("#modePills button").evaluateAll((nodes) => nodes.map((node) => {
      const bounds = node.getBoundingClientRect();
      return { left: bounds.left, right: bounds.right, top: bounds.top, bottom: bounds.bottom,
        described: node.dataset.settingDescription.length > 20 };
    }));
    assert.ok(cards.every((card) => card.left >= 0 && card.right <= width && card.described), "Each mode has a tooltip and fits the viewport");
    for (let i = 1; i < cards.length; i++) assert.ok(
      cards[i].left >= cards[i - 1].right || cards[i].top >= cards[i - 1].bottom,
      `Mode highlights do not overlap at ${width}px`);
  }
  await page.locator("#settingsPanel > summary").focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("#modePills").isVisible(), false);
  assert.equal(await page.locator("#setting-opponent").isVisible(), true);
  await page.keyboard.press("Space");
  await page.waitForSelector("#modePills:visible");
  await page.selectOption("#setting-opponent", "local");
  await page.fill("#setting-players", "3");
  assert.equal(await page.locator("#settingsForm [type=submit]").count(), 0);
  assert.equal(await page.locator("#setting-level").count(), 0);
  const wordRules = page.locator("#settingsForm > fieldset").filter({ has: page.locator("legend", { hasText: "Word Rules" }) });
  assert.equal(await wordRules.count(), 0);
  for (const setting of ["category", "entry", "wordType", "proper"]) assert.equal(await page.locator(`[data-setting="${setting}"]`).count(), 0);
  assert.equal(await page.locator('[data-mode="daily"], [data-mode="category"]').count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem("nihon:shiritori-settings-v1")), null);
  const openingRequest = page.waitForRequest((request) => new URL(request.url()).pathname === "/api/shiritori/words");
  await page.click("#newGame");
  assert.equal(JSON.parse(new URL((await openingRequest).url()).searchParams.get("rules")).level, "all");
  await page.waitForFunction(() => !document.querySelector("#wordInput").disabled || !document.querySelector("#results").hidden);
  assert.equal(await page.locator("#results").isVisible(), false, "Real dictionary should provide a playable opening");
  assert.equal(await page.locator("#settingsPanel").evaluate((panel) => panel.open), false, "Starting a game collapses settings");
  assert.equal(await page.locator("#settingsPanel").isVisible(), false, "Setup is hidden during a round");
  await page.click("#revealButton");
  await page.waitForFunction(() => !document.querySelector("#hintPanel").hidden && !document.querySelector("#playWord").disabled);
  await page.click("#playWord");
  await page.waitForFunction(() => document.querySelector("#chainCount").textContent === "2 words").catch(async (error) => {
    throw new Error(`${error.message}: ${await page.locator("#feedback").textContent()}; input=${await page.inputValue("#wordInput")}; errors=${errors.join("; ")}`);
  });
  await page.waitForFunction(() => !document.querySelector("#wordInput").disabled || !document.querySelector("#results").hidden);
  assert.match(await page.locator("#turnLabel").textContent(), /Player 2/);
  await page.click("#stopGame");
  assert.equal(await page.locator("#gameSettings").evaluate((node) => node.disabled), false, "Ending the round unlocks settings without needing a dialog");

  const sample = (reading, spelling, meaning, level = 5) => ({
    id: `test-${reading}`, word: spelling, reading, meaning, partOfSpeech: "noun",
    level, source: "Test fixture", examples: [{ japanese: `${spelling}です。`, english: `It is ${meaning}.`, id: 123, license: "CC BY 2.0 FR" }]
  });
  const words = [
    sample("りんご", "林檎", "apple"), sample("ごりら", "ゴリラ", "gorilla"),
    sample("らっぱ", "ラッパ", "trumpet"), sample("ぱん", "パン", "bread"),
    sample("ぱんだ", "パンダ", "panda"), sample("だいり", "代理", "representation"),
    sample("りす", "栗鼠", "squirrel"), sample("すいか", "西瓜", "watermelon"),
    sample("かめ", "亀", "turtle"), sample("めだか", "目高", "killifish"),
    sample("ねこ", "猫", "cat"), sample("でんしゃ", "電車", "train"),
    sample("がっこう", "学校", "school"), sample("こうてい", "校庭", "schoolyard"),
    sample("にわし", "庭師", "gardener"), sample("してい", "師弟", "teacher and pupil"),
    sample("ごがく", "語学", "language study"), sample("くるま", "車", "car"),
    sample("ごしゃ", "御社", "your company"),
    sample("ごーる", "ゴール", "goal"), sample("るびー", "ルビー", "ruby"),
    sample("びーる", "ビール", "beer"), sample("るり", "瑠璃", "lapis lazuli"),
    sample("こーひー", "珈琲", "coffee"), sample("こうもん", "校門", "school gate")
  ];
  let failLookup = false;
  let delayLookup = false;
  let lookups = 0;
  await page.route("**/api/shiritori/words?**", async (route) => {
    const params = new URL(route.request().url()).searchParams;
    const query = params.get("q");
    if (query) lookups++;
    if (query && failLookup) return route.fulfill({ status: 502, json: { error: "Fallback unavailable. Retry." } });
    if (query && delayLookup) await new Promise((resolve) => setTimeout(resolve, 1000));
    const rules = parseRules(JSON.parse(params.get("rules")));
    const used = JSON.parse(params.get("used") || "[]");
    const start = params.get("prev") ? JSON.parse(params.get("prev")) : null;
    const items = query ? words.filter((w) => w.word === query || kana(w.reading) === kana(query))
      : !start ? [kanjiChain(rules) ? words[12] : words[0]]
      : words.filter((w) => {
        const result = validateWord(w, start, used.map((id) => ({ id, word: "", reading: "" })), rules);
        return result.ok && !result.terminal;
      });
    return route.fulfill({ json: { items } });
  });
  async function reset(overrides = {}) {
    await go();
    await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
    await page.click("#settingsPanel > summary");
    const values = { mode: "relaxed", opponent: "local", players: 3, ...overrides };
    await page.click(`[data-mode="${values.mode}"]`);
    for (const [key, value] of Object.entries(values)) {
      if (key === "mode") continue;
      const input = page.locator(`#setting-${key}`);
      if (!await input.count() || await input.isDisabled()) continue;
      const type = await input.getAttribute("type");
      if (type === "checkbox") await input.setChecked(Boolean(value));
      else if (await input.evaluate((node) => node.tagName === "SELECT")) await input.selectOption(String(value));
      else await input.fill(String(value));
    }
    await page.click("#newGame");
    await page.waitForFunction(() => !document.querySelector("#wordInput").disabled || !document.querySelector("#results").hidden);
  }
  async function play(text) {
    await page.fill("#wordInput", text);
    await page.click("#playWord");
    await page.waitForFunction(() => !document.querySelector("#wordInput").disabled || !document.querySelector("#results").hidden);
  }
  await reset({ entry: "kana", category: "animals", wordType: "nouns", proper: "none" });
  assert.equal(await page.evaluate(() => localStorage.getItem("nihon:shiritori-settings-v1")), null);
  assert.ok(!(await page.locator("#entryNote").textContent()).includes(READING_ENDING_RULE));
  await play("ごーる"); await play("るびー");
  assert.equal(await page.locator("#chainCount").textContent(), "3 words", "Removed word rules cannot restrict ordinary play");
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "びー");
  await reset({ mode: "sudden" });
  await play("パン");
  assert.match(await page.locator("#results").textContent(), /ん \/ ン/);
  assert.match(await page.locator("#results").textContent(), /Player 1 loses/);
  assert.equal(await page.locator("#results .game-export-open").count(), 1);
  assert.equal(await page.locator("#chain").locator("..").locator(".game-export-open").count(), 0);
  await page.locator("#results .game-export-open").click();
  const exportDialog = page.locator("#results .game-export-dialog");
  assert.equal(await exportDialog.locator('[data-option="layout"]').count(), 0);
  assert.doesNotMatch(decodeURIComponent(await exportDialog.locator("img").getAttribute("src")), /spacingAndGlyphs/);
  const cardPreview = async () => exportDialog.locator("img").evaluate((image) => {
    const svg = new DOMParser().parseFromString(decodeURIComponent(image.getAttribute("src").split(",")[1]), "image/svg+xml");
    const line = [...svg.querySelectorAll("text")].find((item) => item.textContent.includes("____"));
    const card = svg.querySelector('rect[rx="8"]');
    return { size: line.getAttribute("font-size"), fill: line.getAttribute("fill"), card: card.getAttribute("fill"), border: card.getAttribute("stroke"), viewBox: svg.documentElement.getAttribute("viewBox") };
  });
  const filledCard = await cardPreview();
  await exportDialog.locator('[data-option="cardFill"]').uncheck();
  const initialCard = await cardPreview();
  assert.equal(initialCard.border, filledCard.border);
  assert.notEqual(initialCard.border, "#000");
  await exportDialog.locator('[data-option="grayscale"]').check();
  assert.equal((await cardPreview()).border, "#000");
  await exportDialog.locator('[data-option="grayscale"]').uncheck();
  await exportDialog.locator('[data-option="fontScale"]').fill("140");
  assert.equal((await cardPreview()).size, initialCard.size);
  assert.equal(initialCard.fill, "#000");
  assert.equal(initialCard.card, "#fff");
  await exportDialog.locator('[data-option="orientation"]').selectOption("landscape");
  assert.equal((await cardPreview()).viewBox, "0 0 1123 794");
  await exportDialog.locator('button[aria-label="Close"]').click();

  for (const settings of [{ mode: "kanji", entry: "kana", reveal: true }, { mode: "kanji", reveal: true }]) {
    await reset(settings);
    assert.ok((await page.locator("#ruleSummary").textContent()).includes(READING_ENDING_RULE));
    assert.ok((await page.locator("#entryNote").textContent()).includes(READING_ENDING_RULE));
    for (const text of ["珈琲", "校門"]) {
      const before = lookups;
      await play(text);
      assert.equal(lookups, before + 1, "Typed kanji is checked against its dictionary reading");
      assert.ok((await page.locator("#feedback").textContent()).includes(READING_ENDING_RULE));
      assert.equal(await page.locator("#chainCount").textContent(), "1 words");
      assert.equal(await page.locator("#results").isVisible(), false);
    }
    const before = lookups;
    for (const text of ["こうもん", "コーヒー", "ｺｰﾋｰ", "かを", "カヲ"]) {
      await play(text);
      assert.ok((await page.locator("#feedback").textContent()).includes(READING_ENDING_RULE));
    }
    assert.equal(lookups, before, "Typed readings with forbidden endings are rejected before lookup");
    await page.click("#revealButton");
    await page.waitForFunction(() => !document.querySelector("#playWord").disabled);
    assert.equal(await page.inputValue("#wordInput"), "校庭", "Kanji reveals exclude forbidden readings");
    await page.click("#playWord");
    await page.waitForFunction(() => document.querySelector("#chainCount").textContent === "2 words");
  }

  await reset();
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "ご");
  await page.locator("#wordInput").pressSequentially("gorira");
  assert.equal(await page.inputValue("#wordInput"), "ごりら", "Latin keyboard converts as you type");
  await page.click("#playWord");
  await page.waitForFunction(() => !document.querySelector("#wordInput").disabled);
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "ら");
  assert.match(await page.locator("#scores").textContent(), /Player 1\s*10/);
  await play("らっぱ");
  assert.match(await page.locator("#turnLabel").textContent(), /Player 3/);
  await page.fill("#wordInput", "パン");
  await page.click("#playWord");
  assert.match(await page.locator("#feedback").textContent(), /Words ending in ん \/ ン are not accepted/);
  assert.equal(await page.locator("#results").isVisible(), false);
  await page.click("#playWord");
  assert.equal(await page.locator("#chainCount").textContent(), "3 words", "Rejected endings never enter the chain");
  assert.equal(await page.locator("#results").isVisible(), false, "Repeated invalid entries do not turn into accepted losing words");
  await page.click("#stopGame");
  assert.match(await page.locator("#results").textContent(), /Words in this round/);
  assert.equal(await page.locator("#results .discovery-list button").last().locator("strong").textContent(), "ラッパ");
  await page.locator("#results .game-export-open").click();
  await page.locator('#results [data-option="answers"]').check();
  assert.match(decodeURIComponent(await page.locator("#results .game-export-preview").getAttribute("src")), /ラッパ/);
  await page.locator('#results .game-export-dialog button[aria-label="Close"]').click();
  await page.locator("#results .discovery-list button").last().click();
  await page.click("#saveWord");
  await page.click("#reviewButton");
  assert.match(await page.locator("#reviewBody").textContent(), /trumpet/);
  await page.keyboard.press("Escape");
  await page.click("[data-change-settings]");
  const downloadPromise = page.waitForEvent("download");
  await page.click("#exportReview");
  const download = await downloadPromise;
  assert.match(download.suggestedFilename(), /^shiritori-review-/);
  await page.setInputFiles("#reviewFile", { name: "review.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify({ version: 1, words: [words[10]] })) });
  await page.waitForFunction(() => document.querySelector("#settingsError").textContent.startsWith("Imported"));
  await page.click("#romajiQuickToggle");
  await page.click("#furiganaQuickToggle");
  assert.equal(await page.locator("html").getAttribute("data-study-romaji"), "true");
  assert.equal(await page.locator("html").getAttribute("data-study-furigana"), "false");

  await reset({ mode: "sudden" });
  await play("ねこ");
  assert.match(await page.locator("#results").textContent(), /invalid connection/);
  await reset();
  await play("ごりら"); await play("らっぱ"); await play("ぱんだ"); await play("だいり");
  await play("りんご");
  assert.match(await page.locator("#feedback").textContent(), /word already used/);
  assert.equal(await page.locator("#chainCount").textContent(), "5 words");
  await reset({ mode: "kanji" });
  await page.fill("#wordInput", "こうてい");
  await page.click("#playWord");
  await page.waitForSelector("[data-choice]");
  assert.equal(await page.locator("#chainCount").textContent(), "1 words");
  await page.click("[data-choice='0']");
  assert.match(await page.locator("#feedback").textContent(), /校庭/);
  await page.waitForFunction(() => document.querySelector("#chainCount").textContent === "2 words" && !document.querySelector("#wordInput").disabled);
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "庭");
  await page.click("[data-kanji='庭']");
  await page.waitForFunction(() => document.querySelector("#kanjiBody").textContent.includes("On’yomi"));
  assert.match(await page.locator("#kanjiBody").textContent(), /Kun’yomi|Example words/);
  await page.keyboard.press("Escape");
  await reset({ mode: "kanji" });
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "校");
  await play("校庭");
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "庭");
  await reset();
  await play("御社");
  assert.match(await page.locator("#results").textContent(), /no available continuation/);
  assert.match(await page.locator("#startOptions li:first-child span").textContent(), /ゃ/);
  await reset();
  await play("御社");
  assert.match(await page.locator("#results").textContent(), /no available continuation/);
  assert.equal(await page.locator("#results .discovery-list strong").last().textContent(), "御社");
  await page.locator("#results .game-export-open").click();
  await page.locator('#results [data-option="answers"]').check();
  assert.match(decodeURIComponent(await page.locator("#results .game-export-preview").getAttribute("src")), /御社/);
  await page.locator('#results .game-export-dialog button[aria-label="Close"]').click();
  await reset({ mode: "relaxed", hints: false, reveal: false });
  for (let i = 0; i < 2; i++) {
    await page.click("#revealButton");
    await page.waitForFunction(() => !document.querySelector("#hintPanel").hidden && !document.querySelector("#revealButton").disabled);
    assert.equal(await page.locator("#revealButton").textContent(), "Reveal Answer");
  }
  await play("ごりら"); await play("らっぱ"); await play("ぱん");
  assert.equal(await page.locator("#results").isVisible(), false, "Relaxed retries forbidden endings");
  assert.match(await page.locator("#feedback").textContent(), /ん \/ ン/);
  await play("ねこ");
  assert.match(await page.locator("#results").textContent(), /invalid connection/);

  await reset();
  for (const prefix of ["First kana:", "A possible word has", "Hidden reading:", "First kana:"]) {
    await page.click("#hintButton");
    await page.waitForFunction((expected) => document.querySelector("#hintPanel").textContent.startsWith(expected) && !document.querySelector("#hintButton").disabled, prefix);
    assert.doesNotMatch(await page.locator("#hintPanel").textContent(), /category/i);
  }
  await reset({ mode: "classic", hints: true, hintLimit: 1, reveal: false });
  await page.click("#hintButton");
  await page.waitForFunction(() => !document.querySelector("#hintPanel").hidden);
  assert.equal(await page.locator("#hintButton").isDisabled(), true);
  assert.equal(await page.locator("#revealButton").isDisabled(), true);
  await play("ごりら");
  await page.waitForFunction(() => document.querySelector("#turnLabel").textContent.includes("Player 2") && !document.querySelector("#hintButton").disabled);
  assert.equal(await page.locator("#hintButton").isDisabled(), false, "Next player has a separate hint budget");
  await reset({ opponent: "computer" });
  await play("ごりら");
  await page.waitForFunction(() => document.querySelector("#chainCount").textContent === "3 words" && !document.querySelector("#wordInput").disabled);
  assert.equal(await page.locator("#startOptions li:first-child span").textContent(), "ぱ");
  assert.match(await page.locator("#scores").textContent(), /Computer\s*10/);

  await reset({ mode: "sudden" });
  failLookup = true;
  await play("ねこ");
  assert.equal(await page.locator("#results").isVisible(), false, "Provider failure must not count as an invalid word");
  assert.match(await page.locator("#feedback").textContent(), /Fallback unavailable/);
  failLookup = false;
  await reset({ mode: "timed", timer: 10 });
  await page.clock.install();
  delayLookup = true;
  await page.fill("#wordInput", "ごりら");
  await page.click("#playWord");
  await page.clock.fastForward(11_000);
  await page.waitForSelector("#results:visible");
  assert.match(await page.locator("#results").textContent(), /time ran out/);
  await page.waitForTimeout(1200);
  assert.equal(await page.locator("#chainCount").textContent(), "1 words", "Late lookup must not append after timeout");
  delayLookup = false;
  await page.clock.resume();

  await reset({ mode: "relaxed" });
  await page.evaluate(() => localStorage.setItem("nihon:shiritori-progress-v1", JSON.stringify({ known: ["kept"], review: [], daily: { streak: 7 } })));
  for (const mode of ["daily", "category", "beginner"]) {
    await page.evaluate((value) => localStorage.setItem("nihon:shiritori-settings-v1", JSON.stringify({ mode: value })), mode);
    await reset();
    await page.waitForFunction(() => !document.querySelector("#hintButton").disabled);
    assert.equal(await page.locator("#hintButton").isDisabled(), false);
    assert.equal(await page.locator("#revealButton").isDisabled(), false);
    assert.equal(await page.locator("#passButton").isDisabled(), false);
    assert.match(await page.locator("#modeBadge").textContent(), /Relaxed.*3 local players/);
    assert.doesNotMatch(await page.locator("#turnLabel").textContent(), /\/10/);
    assert.equal(await page.evaluate(() => localStorage.getItem("nihon:shiritori-settings-v1")), null);
    assert.equal(await page.evaluate(() => localStorage.getItem("nihon:shiritori-progress-v1")), null);
  }

  await page.click("#stopGame");
  await page.click("[data-change-settings]");
  assert.equal(await page.locator("#gameSettings").evaluate((node) => node.disabled), false);
  await page.selectOption("#setting-fontSize", "larger");
  await page.check("#setting-contrast");
  if (await page.locator("html").getAttribute("data-theme") !== "dark") await toggleTheme(page);
  await page.click(".study-palette > summary");
  await page.click('[data-palette="ocean"]');
  assert.equal(await page.locator("html").getAttribute("data-contrast"), "true", "Accessibility edits apply live");
  await page.click("#newGame");
  await page.waitForFunction(() => !document.querySelector("#wordInput").disabled || !document.querySelector("#results").hidden);
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `No overflow at ${width}px`);
  }
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  assert.equal(await page.locator("html").getAttribute("data-color-theme"), "ocean", "Saving game settings preserves top-bar appearance");
  assert.equal(await page.locator("html").getAttribute("data-contrast"), "true");
  assert.deepEqual(errors, []);
  console.log("Shiritori browser checks passed: live dictionary, conversion, local/computer turns, terminal rules, assistance, learning, guest reset, timers and responsive layouts.");
} finally {
  await browser?.close();
  await vite?.close();
  api.close(); await once(api, "close");
}
