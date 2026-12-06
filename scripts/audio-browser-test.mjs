import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { createServer } from "vite";

let vite;
let browser;
try {
  vite = await createServer({
    root: fileURLToPath(new URL("../frontend", import.meta.url)),
    server: { host: "127.0.0.1", port: 0, strictPort: false, watch: null },
  });
  await vite.listen();
  const base = `http://127.0.0.1:${vite.httpServer.address().port}`;
  browser = await chromium.launch();
  const context = await browser.newContext({ reducedMotion: "reduce" });
  await context.addInitScript(() => {
    window.__spoken = [];
    window.SpeechSynthesisUtterance = class {
      constructor(text) { this.text = text; }
    };
    speechSynthesis.getVoices = () => [{ lang: "ja-JP", name: "Japanese", localService: true }];
    speechSynthesis.speak = (utterance) => window.__spoken.push(utterance.text);
    speechSynthesis.cancel = () => {};
  });
  await context.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.pathname.startsWith("/api/")) return route.fulfill({ status: 503, json: { error: "Test unavailable" } });
    return url.origin === base ? route.continue() : route.abort();
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const path of ["kana.html", "eawase.html", "kotoba-sagashi.html", "shiritori.html", "pazuru.html"]) {
    await page.goto(`${base}/${path}`);
    await page.locator("#automaticAudio").waitFor({ state: "attached" });
    assert.equal(await page.locator("#audioQuickToggle").count(), 0, path);
    assert.equal(await page.locator("#automaticAudio").isChecked(), false, path);
    if (path === "kotoba-sagashi.html" || path === "eawase.html") {
      const style = await page.locator("#hintType").evaluate((node) => {
        const css = getComputedStyle(node);
        return [css.minHeight, css.borderRadius, css.borderWidth, css.fontSize, css.fontWeight];
      });
      assert.deepEqual(style, ["38px", "10px", "1px", "13px", "500"], `${path} hint select`);
    }
  }

  await page.goto(`${base}/kana.html`);
  await page.click("#startSessionButton");
  await page.locator("#answerInput").fill("not-an-answer");
  await page.click("#checkButton");
  assert.deepEqual(await page.evaluate(() => window.__spoken), [], "Kana is silent by default");
  await page.locator("#automaticAudio").check();
  await page.click("#checkButton");
  await page.locator("#answerInput").fill("not-an-answer");
  await page.click("#checkButton");
  assert.equal(await page.evaluate(() => window.__spoken.length), 1, "Kana speaks when enabled during a session");

  await page.goto(`${base}/eawase.html`);
  await page.selectOption("#setting-content", "kana", { force: true });
  await page.selectOption("#setting-mode", "listening", { force: true });
  await page.click("#startButton");
  const prompt = page.locator(".study-confirm-dialog[open]");
  await prompt.waitFor();
  assert.match(await prompt.textContent(), /Listening cards need automatic audio/);
  await prompt.getByRole("button", { name: "Cancel" }).click();
  assert.equal(await page.locator("#automaticAudio").isChecked(), false);
  assert.equal(await page.locator("[data-card]").count(), 0, "Cancelling does not start listening mode");
  await page.click("#startButton");
  await prompt.waitFor();
  await prompt.getByRole("button", { name: "Enable audio" }).click();
  await page.locator("[data-card]").first().waitFor();
  assert.equal(await page.locator("#automaticAudio").isChecked(), true);
  await page.locator("#automaticAudio").uncheck();

  const ids = await page.locator("[data-card]").evaluateAll((cards) => cards.map((card) => card.dataset.card));
  let audioId;
  for (const id of ids) {
    await page.locator(`[data-card="${id}"]`).click();
    if (await page.locator(`[data-card="${id}"] .audio-face`).count()) {
      audioId = id;
      break;
    }
    if (await page.locator(".mismatch").count()) {
      await page.waitForFunction(() => !document.querySelector(".mismatch"));
    }
  }
  assert.ok(audioId, "A listening card is available");
  assert.deepEqual(await page.evaluate(() => window.__spoken), [], "Automatic audio stays off");
  await page.locator(`[data-card="${audioId}"]`).click();
  assert.equal(await page.evaluate(() => window.__spoken.length), 1, "Manual replay works while automatic audio is off");
  await page.locator("#automaticAudio").check();

  await page.click("#restartButton");
  await page.locator(".study-confirm-dialog[open]").getByRole("button", { name: "Save & continue" }).click();
  await page.evaluate(() => { window.__spoken = []; });
  for (const id of ids) {
    await page.locator(`[data-card="${id}"]`).click();
    if (await page.locator(`[data-card="${id}"] .audio-face`).count()) break;
    if (await page.locator(".mismatch").count()) {
      await page.waitForFunction(() => !document.querySelector(".mismatch"));
    }
  }
  assert.equal(await page.evaluate(() => window.__spoken.length), 1, "Automatic playback works when enabled");
  await page.goto(`${base}/koza.html`);
  await page.waitForFunction(() => document.querySelector("header.study-header"));
  await page.evaluate(async () => {
    const controls = await import("/src/study-controls.js");
    controls.setStudyPreferences({ audio: false });
    document.body.insertAdjacentHTML("beforeend", controls.audioHTML("こんにちは"));
  });
  const manual = page.locator('[data-study-speak="こんにちは"]').last();
  assert.equal(await manual.isVisible(), true);
  await manual.click();
  assert.deepEqual(await page.evaluate(() => window.__spoken), ["こんにちは"], "Manual audio ignores legacy shared audio state");
  assert.deepEqual(errors, []);
  await context.close();
  console.log("Automatic audio and manual replay checks passed.");
} finally {
  await browser?.close();
  await vite?.close();
}
