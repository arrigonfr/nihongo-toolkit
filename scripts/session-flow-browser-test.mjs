import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { createServer as createVite } from "vite";
import { chromium } from "playwright";
import { createHandler } from "../backend/src/app.js";

const screenshotPath = (name) => join(process.env.SCREENSHOT_DIR || "/tmp", `nihon-${name}.png`);
const origins = [];
const api = createServer(createHandler({ origins, sentenceFallback: async () => [], wordFallback: async () => [] }));
api.listen(0, "127.0.0.1");
await once(api, "listening");
process.env.VITE_API_BASE_URL = `http://127.0.0.1:${api.address().port}`;
let vite, browser;
try {
  vite = await createVite({ root: fileURLToPath(new URL("../frontend", import.meta.url)), server: { host: "127.0.0.1", port: 0, strictPort: false } });
  await vite.listen();
  const base = `http://127.0.0.1:${vite.httpServer.address().port}`;
  origins.push(base);
  browser = await chromium.launch();
  const context = await browser.newContext();
  await context.addInitScript(() => localStorage.setItem("nihon:study-controls-v1", JSON.stringify({ audio: false })));
  await context.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const [file, settings, start, play, end, results] of [
    ["kana", "#settingsPanel", "#startSessionButton", "#questionSection", "#stopSessionButton", "#sessionResults"],
    ["imi", "#settingsPanel", "#startSessionButton", "#questionSection", "#stopSessionButton", "#sessionResults"],
    ["yomi", "#settingsPanel", "#startSessionButton", "#questionSection", "#stopSessionButton", "#sessionResults"],
    ["goi", "#settingsPanel", "#startButton", "#questionContent", "#stopSessionButton", "#resultsPanel"],
    ["kanji-kuizu", "#settings", "#start", "#game", "#stop", "#results"],
    ["eawase", "#settingsPanel", "#startButton", ".board-panel", "#endButton", "#results"],
    ["kotoba-sagashi", "#settingsPanel", "#startButton", ".board-card", "#endButton", "#results"],
    ["pazuru", ".cw-top-card", "#newPuzzleBtn", "#cwWorkspace", "#endPuzzleBtn", "#puzzleResults"],
    ["shiritori", "#settingsPanel", "#newGame", "section[aria-label='Current turn']", "#stopGame", "#results"]
  ]) {
    await page.goto(`${base}/${file}.html`);
    await page.locator(".study-toolbar").waitFor({ state: "attached" });
    assert.equal(await page.locator("header .study-toolbar").count(), 0, `${file}: reading controls are outside the header`);
    assert.equal(await page.locator(".study-toolbar").isVisible(), file !== "kana", `${file}: reading controls shown when relevant`);
    await page.locator(start).waitFor();
    assert.doesNotMatch(await page.locator(settings).textContent(), /\bdaily\b|Vocabulary category|Theme category|Word Rules|Category Shiritori/i, `${file} has no removed settings`);
    const helpText = await page.locator("[data-setting-description], [data-study-help]").evaluateAll((nodes) =>
      nodes.map((node) => [node.dataset.settingDescription, node.dataset.studyHelp].filter(Boolean).join(" ")).join(" "));
    assert.doesNotMatch(helpText, /\bdaily\b|category filters|category clues/i, `${file} tooltips do not describe removed features`);
    assert.equal(await page.locator(settings).isVisible(), true, `${file} settings visible`);
    assert.equal(await page.locator(play).isVisible(), false, `${file} play hidden`);
    assert.equal(await page.locator(start).isVisible(), true, `${file} start visible`);
    if (["goi", "kanji-kuizu", "eawase", "kotoba-sagashi", "pazuru", "shiritori"].includes(file)) {
      assert.equal(await page.locator(`.session-setup > .start-line ${start}`).count(), 1);
      const details = page.locator(`${settings} details, details${settings}`).first();
      await details.evaluate((node) => { node.open = false; });
      assert.equal(await page.locator(start).isVisible(), true, `${file} start survives collapsed settings`);
      await details.evaluate((node) => { node.open = true; });
      assert.equal(await page.locator(".session-setup > .start-line").evaluate((node) => getComputedStyle(node).justifyContent), "flex-end");
      await page.setViewportSize({ width: 360, height: 900 });
      await page.locator(start).scrollIntoViewIfNeeded();
      await page.screenshot({ path: screenshotPath(`${file}-settings-footer`) });
    }
    if (["goi", "kana", "imi", "yomi"].includes(file)) assert.equal(await page.locator("#startError").isVisible(), false, `${file} initial error hidden`);
    for (const width of [360, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      if (["kana", "imi", "yomi"].includes(file)) {
        assert.ok(await page.locator(".stat-label").first().evaluate((node) => parseFloat(getComputedStyle(node).fontSize)) >= 13, `${file} statistics labels remain readable`);
        assert.ok(await page.locator("#sessionStatus").evaluate((node) => parseFloat(getComputedStyle(node).fontSize)) >= 13, `${file} session status remains readable`);
      }
      if (["goi", "kotoba-sagashi", "shiritori"].includes(file)) {
        assert.equal(await page.locator("#settingsPanel > summary").evaluate((node) => getComputedStyle(node).paddingLeft), "20px", `${file} settings heading inset at ${width}`);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${file} overflow at ${width}`);
      for (const button of await page.locator(".study-toolbar > button").all()) {
        if (await button.isVisible()) assert.ok(await button.evaluate((node) => node.scrollWidth <= node.clientWidth + 1 && node.scrollHeight <= node.clientHeight + 1), `${file} toolbar text fits`);
      }
    }
    if (file === "goi") {
      assert.equal(await page.locator("#settingsPanel #sessionType").count(), 1);
      assert.equal(await page.locator("#questionLabel").isVisible(), false);
      assert.equal(await page.locator(".quiz-panel").evaluate((node) => getComputedStyle(node).overflowY), "visible");
      assert.ok(await page.evaluate(() => document.getElementById("levelSelect").closest(".chips-field").getBoundingClientRect().left
        >= document.getElementById("sessionType").closest(".practice-mode-field").getBoundingClientRect().right));
    }
    if (["kana", "imi", "yomi"].includes(file)) {
      assert.equal(await page.locator("#skipButton, #showButton").count(), 0);
      assert.equal(await page.locator(".quiz-card > .start-line").evaluate((node) => getComputedStyle(node).justifyContent), "flex-end");
    }
    if (["kana", "imi", "yomi", "goi"].includes(file)) {
      assert.equal(await page.locator(".practice-mode-field .chips-title [data-study-help], .practice-mode-field .chips-title[data-study-help]").count(), 0, "Practice mode caption has no tooltip");
      assert.equal(await page.locator(".practice-mode-chips [data-study-help]").count(), 4, "Each practice mode keeps its tooltip");
    }
    if (["kotoba-sagashi", "shiritori"].includes(file)) assert.equal(await page.locator("#modeBadge").isVisible(), false);
    if (file === "shiritori") {
      assert.equal(await page.locator("#setting-bonus").isChecked(), true);
      assert.equal(await page.locator("#setting-bonusKana").isChecked(), true);
      await page.uncheck("#setting-bonusKana");
      assert.equal(await page.locator("#setting-bonus").isChecked(), true, "Bonus switches are independent");
      await page.reload();
      assert.equal(await page.locator("#setting-bonus").isChecked(), true);
      await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
      assert.equal(await page.locator("#setting-bonusKana").isChecked(), false, "Guest settings survive reload");
    }
    if (file === "eawase") assert.equal(await page.locator(".content-choice, #chooseWords, #chooseKana").count(), 0);
    if (file === "kotoba-sagashi") {
      assert.equal(await page.locator("#notice").isVisible(), false);
      assert.equal(await page.locator("#startButton").textContent(), "Create my puzzle →");
      for (const [left, right] of [["setting-list", "setting-meanings"]]) {
        assert.ok(await page.evaluate(([left, right]) => {
          const field = (id) => document.getElementById(id).closest(".chips-field, .setting");
          return field(left).getBoundingClientRect().right <= field(right).getBoundingClientRect().left;
        }, [left, right]), `${left} is beside ${right}`);
      }
    }
    if (file === "kanji-kuizu") {
      assert.equal(await page.locator("#seconds").isDisabled(), true);
      assert.equal(await page.locator('#mode option[value="daily"]').count(), 0);
      assert.equal(await page.locator("#count").isDisabled(), false);
      assert.equal(await page.locator("#levelSelect").isDisabled(), false);
    }
    await page.click(start);
    await page.locator(play).waitFor();
    await page.waitForFunction(() => !document.querySelector(".request-loading-panel"));
    assert.equal(await page.locator(settings).isVisible(), false, `${file} settings hidden in play`);
    assert.equal(await page.locator(start).isVisible(), false, `${file} start hidden in play`);
    if (file !== "kana") {
      await page.setViewportSize({ width: 360, height: 900 });
      await page.locator(play).scrollIntoViewIfNeeded();
      const bar = await page.locator(".study-toolbar").boundingBox();
      assert.ok(bar.y >= 0 && bar.y + bar.height <= 900, `${file}: reading bar remains visible during play`);
      const control = page.locator("#romajiQuickToggle");
      const initial = await control.getAttribute("aria-pressed");
      await control.click();
      assert.notEqual(await control.getAttribute("aria-pressed"), initial, `${file}: reading option updates during play`);
      assert.equal(await page.locator(play).isVisible(), true);
      await control.click();
      await page.setViewportSize({ width: 1280, height: 900 });
    }
    if (file === "goi") {
      await page.locator("#options .option").first().waitFor();
      await page.evaluate(() => document.activeElement.blur());
      await page.keyboard.press("1");
      assert.equal(await page.locator("#nextButton").isVisible(), true, "Goi quiz shortcuts work during play");
      await page.keyboard.press("Enter");
      await page.locator("#nextButton").waitFor({ state: "hidden" });
    }
    if (file === "kanji-kuizu") {
      await page.locator('#choices button[data-choice="0"]').click();
      await page.click("#check");
      assert.equal(await page.locator("#choices .correct, #choices .wrong").count(), 1);
      assert.ok(await page.locator('#choices .missed[aria-pressed="false"]').count() >= 1);
      assert.equal(await page.locator('#choices .correct[aria-pressed="false"], #choices .wrong[aria-pressed="false"]').count(), 0);
      assert.match(await page.locator("#choices .missed").first().textContent(), /Correct, not selected/);
      assert.equal(await page.locator("#game #details").isVisible(), true);
      await page.uncheck("#details");
      assert.equal(await page.locator(".imposters-feedback-details").isVisible(), false);
      await page.check("#details");
      assert.equal(await page.locator(".imposters-feedback-details").isVisible(), true);
      await page.setViewportSize({ width: 360, height: 900 });
      await page.locator("#choices").scrollIntoViewIfNeeded();
      await page.screenshot({ path: screenshotPath("kuizu-answer-feedback") });
    }
    if (file === "pazuru") {
      await page.click("#revealPuzzleBtn");
    } else await page.click(end);
    const confirmation = page.locator(".study-confirm-dialog[open]");
    if (await confirmation.count()) await confirmation.locator("button").last().click();
    await page.locator(results).waitFor();
    if (["eawase", "shiritori"].includes(file)) assert.equal(await page.locator(".sidebar").isVisible(), true, `${file} sidebar retained`);
    if (file === "pazuru") {
      assert.equal(await page.locator("#studyInspector").isVisible(), true);
      assert.equal(await page.locator("#puzzleResults [data-play-again]").getAttribute("class"), "cw-btn primary");
      assert.equal(await page.locator(".cw-review-word").count(), await page.locator(".cw-clue-item").count());
      assert.ok(await page.locator(".cw-review-word.unanswered").count() > 1);
      assert.equal(await page.locator("#completedKanjiCard").count(), 0);
      for (const width of [360, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        await page.locator("#studyInspector").scrollIntoViewIfNeeded();
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        await page.screenshot({ path: screenshotPath(`pazuru-review-${width}`) });
      }
    }
    const footer = page.locator(`${results} .replay-actions`);
    const again = footer.locator("[data-play-again]");
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(([theme, palette]) => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.dataset.colorTheme = palette;
      }, width === 320 ? ["light", "sakura"] : ["dark", "sumi"]);
      const layout = await footer.evaluate((node) => {
        const style = getComputedStyle(node), button = node.querySelector("[data-play-again]");
        const bounds = node.getBoundingClientRect(), action = button.getBoundingClientRect();
        return { alignment: style.justifyContent, background: style.backgroundColor,
          rightGap: bounds.right - action.right, leftGap: action.left - bounds.left,
          buttonHeight: action.height, border: parseFloat(style.borderTopWidth) };
      });
      assert.equal(layout.alignment, "flex-end", file);
      assert.equal(layout.background, "rgba(0, 0, 0, 0)", file);
      assert.ok(Math.abs(layout.rightGap) <= 1 && layout.leftGap >= 0, `${file} replay fits and aligns with results at ${width}px`);
      assert.ok(layout.buttonHeight >= 44 && layout.border > 0, `${file} replay has a separated touch-friendly footer`);
    }
    assert.equal(await page.locator(play).isVisible(), false, `${file} play hidden at results`);
    assert.equal(await page.locator(settings).isVisible(), false, `${file} settings hidden at results`);
    const setupAction = ["eawase", "kotoba-sagashi", "shiritori"].includes(file) ? footer.locator("[data-change-settings]") : again;
    await setupAction.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator(settings).isVisible(), true, `${file} replay returns to setup`);
    assert.equal(await page.locator(results).isVisible(), false);
    if (file === "goi") {
      await page.click(start);
      await page.locator(play).waitFor();
      await page.click(end);
      const dialog = page.locator(".study-confirm-dialog[open]");
      if (await dialog.count()) await dialog.locator("button").last().click();
      await again.focus();
      await page.keyboard.press("Space");
      assert.equal(await page.locator(settings).isVisible(), true, "Goi replay also works with Space");
    }
    console.log(`${file}: setup, play, results, replay and responsive layout passed`);
  }
  await page.goto(`${base}/katsuyo-renshuu.html`);
  await page.locator("#settingsPanel > summary").click();
  const reset = page.locator("#settingsPanel > [data-reset-slot] .reset-defaults-button");
  await reset.waitFor();
  assert.notEqual(await reset.evaluate((node) => getComputedStyle(node).borderTopWidth), "0px");
  assert.equal(await page.locator("#settingsPanel #practiceDisplay").count(), 1);
  await page.locator("#settingsPanel > summary").click();
  assert.equal(await reset.isVisible(), false);
  assert.equal(await page.locator("#practiceDisplay").isVisible(), false);
  await page.locator("#settingsPanel > summary").click();
  assert.equal(await reset.isVisible(), true);
  await reset.scrollIntoViewIfNeeded();
  await page.screenshot({ path: screenshotPath("renshuu-reset") });
  await page.locator("#startButton").click();
  await page.locator("#practice").waitFor();
  await page.setViewportSize({ width: 320, height: 900 });
  await page.locator("#practice").scrollIntoViewIfNeeded();
  const practiceBar = await page.locator(".study-toolbar").boundingBox();
  assert.ok(practiceBar.y >= 0 && practiceBar.y + practiceBar.height <= 900, "Conjugation reading controls remain visible during practice");
  const furigana = page.locator("#furiganaQuickToggle");
  const initialFurigana = await furigana.getAttribute("aria-pressed");
  await furigana.focus();
  await page.keyboard.press("Space");
  assert.notEqual(await furigana.getAttribute("aria-pressed"), initialFurigana, "Conjugation reading controls work by keyboard during practice");
  assert.equal(await page.locator("#practice").isVisible(), true);
  await page.keyboard.press("Space");
  await page.locator("#endButton").click();
  await page.locator(".study-confirm-dialog[open] button").last().click();
  await page.locator("#results").waitFor();
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.locator("#results .replay-actions").evaluate((node) => {
      const bounds = node.getBoundingClientRect(), button = node.querySelector("#playAgainButton").getBoundingClientRect();
      return { background: getComputedStyle(node).backgroundColor, rightGap: bounds.right - button.right,
        leftGap: button.left - bounds.left, height: button.height };
    });
    assert.equal(layout.background, "rgba(0, 0, 0, 0)");
    assert.ok(Math.abs(layout.rightGap) <= 1 && layout.leftGap >= 0 && layout.height >= 44, `conjugation replay fits at ${width}px`);
  }
  await page.locator("#restartButton").focus();
  await page.keyboard.press("Enter");
  assert.equal(await page.locator("#setup").isVisible(), true);
  assert.equal(await page.locator("#practice").isVisible(), false);
  await page.goto(`${base}/index.html`);
  await page.click("#menuButton");
  for (const width of [360, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.locator("#helperMenu .home-link .helper-name").innerText(), "Home");
    for (const link of await page.locator("#helperMenu .helper-link:not(.home-link)").all()) {
      assert.ok(await link.evaluate((node) => {
        const name = node.querySelector(".helper-name").getBoundingClientRect();
        const description = node.querySelector(".helper-description").getBoundingClientRect();
        return description.top - name.bottom <= 6;
      }), `Compact menu text at ${width}`);
    }
    await page.screenshot({ path: screenshotPath(`menu-${width}`) });
  }
  await page.goto(`${base}/katsuyo.html`);
  let conjugations = 0;
  page.on("request", (request) => { if (new URL(request.url()).pathname === "/api/conjugator") conjugations++; });
  await page.fill("#wordInput", "食べる");
  await page.waitForTimeout(600);
  assert.equal(conjugations, 0, "Katsuyo does not search while typing");
  await page.press("#wordInput", "Enter");
  await page.waitForFunction(() => document.querySelector("#result").textContent.includes("食べる"));
  await page.waitForFunction(() => !document.querySelector(".request-loading-panel"));
  assert.equal(conjugations, 1, "Enter starts the lookup");
  await page.fill("#wordInput", "書く");
  await page.click('#searchForm button[type="submit"]');
  await page.waitForFunction(() => document.querySelector("#result").textContent.includes("書く"));
  assert.equal(conjugations, 2, "Search starts the next lookup");
  await page.goto(`${base}/kotoba.html`);
  let words = 0, sentences = 0;
  page.on("request", (request) => {
    const path = new URL(request.url()).pathname;
    if (path === "/api/words") words++;
    if (path === "/api/sentences") sentences++;
  });
  await page.fill("#query", "neko");
  await page.waitForTimeout(600);
  assert.equal(words, 0);
  await page.press("#query", "Enter");
  await page.locator(".result-card").first().waitFor();
  await page.locator(".request-loading-panel").waitFor({ state: "hidden" });
  assert.equal(words, 1);
  assert.equal(sentences, 0);
  assert.ok(await page.locator(".result-card").first().locator(".sentence-item").count() <= 1);
  assert.equal(await page.locator('.result-card:not([data-result-index="0"]) .sentence-item').count(), 0);
  assert.equal(await page.locator(".result-card .sentence-next").count(), await page.locator(".result-card").count());
  await page.locator(".sentence-next").first().click();
  assert.equal(sentences, 1);
  await page.setViewportSize({ width: 360, height: 900 });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: screenshotPath("mobile-header") });
  await page.goto(base);
  await page.locator(".home-tool").first().waitFor();
  assert.equal(await page.locator(".home-tool-copy p").first().isVisible(), true);
  await page.screenshot({ path: screenshotPath("mobile-dashboard"), fullPage: true });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.screenshot({ path: screenshotPath("desktop-dashboard"), fullPage: true });
  assert.deepEqual(errors, []);
  console.log(`Explicit dictionary search and on-demand examples passed; screenshots saved in ${screenshotPath("*")}`);
} finally {
  await browser?.close();
  await vite?.close();
  await new Promise((resolve) => api.close(resolve));
}