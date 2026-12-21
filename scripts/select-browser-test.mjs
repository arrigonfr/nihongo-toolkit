import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { createServer as createVite } from "vite";
import { chromium } from "playwright";
import { createHandler } from "../backend/src/app.js";
import { toolPage } from "./tool-page.mjs";

const origins = [];
const api = createServer(createHandler({ origins, sentenceFallback: async () => [] }));
api.listen(0, "127.0.0.1");
await once(api, "listening");
process.env.VITE_API_BASE_URL = `http://127.0.0.1:${api.address().port}`;
let vite, browser;
try {
  vite = await createVite({ root: fileURLToPath(new URL("../frontend", import.meta.url)),
    server: { host: "127.0.0.1", port: 0, strictPort: false } });
  await vite.listen();
  const base = `http://127.0.0.1:${vite.httpServer.address().port}`;
  origins.push(base);
  browser = await chromium.launch();
  const errors = [];
  const cases = [
    // Chip-only pages still participate in the mobile overflow checks.
    ["kana.html", []], ["yomi.html", []], ["imi.html", []], ["goi.html", []],
    ["pazuru.html", ["sizeSelect"]],
    ["katsuyo.html", ["setting-fontSize"]],
    ["katsuyo-renshuu.html", ["setting-prompt"]],
    ["eawase.html", ["setting-players"]],
    ["kotoba-sagashi.html", ["sizePreset"]],
    ["shiritori.html", ["setting-opponent"]],
    ["koza.html", ["readingSizeSelect"]],
    ["kotoba.html", []], ["fumitoki.html", []], ["kanji-chizucho.html", []]
  ];
  for (const viewport of [{ width: 390, height: 844 }, { width: 760, height: 420 }]) {
    const context = await browser.newContext({ viewport, hasTouch: true, isMobile: true, deviceScaleFactor: 2, reducedMotion: "reduce" });
    await context.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
    const page = toolPage(await context.newPage());
    page.on("pageerror", (error) => errors.push(error.message));
    for (const [file, ids] of cases) {
      await page.goto(`${base}/${encodeURIComponent(file)}`);
      if (ids.length) await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
      for (const id of ids) {
        const select = page.locator(`#${id}`);
        await select.evaluate((node) => {
          for (let parent = node.parentElement; parent; parent = parent.parentElement) if (parent.matches("details")) parent.open = true;
        });
        const values = await select.locator("option").evaluateAll((options) => options.filter((option) => !option.disabled).map((option) => option.value));
        if (!values.length) throw new Error(`${file} #${id} has no options`);
        await select.selectOption(values[0]);
        await select.evaluate((node) => node.scrollIntoView({ block: "center" }));
        await select.tap();
        await page.waitForFunction((id) => document.getElementById(id).matches(":open"), id);
        // The browser positions the picker after setting its open state.
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const geometry = await select.evaluate((node) => {
          const control = node.getBoundingClientRect();
          const style = getComputedStyle(node, "::picker(select)");
          const first = node.options[0].getBoundingClientRect();
          const x = first.left - parseFloat(style.paddingLeft) - parseFloat(style.borderLeftWidth);
          const y = first.top - parseFloat(style.paddingTop) - parseFloat(style.borderTopWidth);
          const bottom = y + parseFloat(style.height), right = x + parseFloat(style.width);
          return { appearance: getComputedStyle(node).appearance,
            gap: Math.min(Math.abs(y - control.bottom), Math.abs(control.top - bottom)),
            overlaps: x < control.right && right > control.left,
            fits: x >= -1 && y >= -1 && right <= innerWidth + 1 && bottom <= innerHeight + 1,
            x, y, right, bottom, control: { top: control.top, bottom: control.bottom } };
        });
        assert.equal(geometry.appearance, "base-select");
        assert.ok(geometry.gap <= 8, `${file} #${id}: picker stays beside the select: ${JSON.stringify(geometry)}`);
        assert.ok(geometry.overlaps && geometry.fits, `${file} #${id}: picker fits the viewport: ${JSON.stringify(geometry)}`);
        assert.equal(await page.locator("#studySettingTooltip").isVisible(), false, "Opening a select does not open help");
        if (process.env.SELECT_SCREENSHOT && id === "sizeSelect" && viewport.width === 390) {
          await page.screenshot({ path: process.env.SELECT_SCREENSHOT });
        }
        await select.locator("option:enabled").nth(1).tap();
        assert.equal(await select.inputValue(), values[1]);
        assert.equal(await select.evaluate((node) => node.matches(":open")), false);
        await select.tap();
        await page.keyboard.press("Escape");
        assert.equal(await select.inputValue(), values[1], "Escape keeps the selected value");
        assert.equal(await select.evaluate((node) => node.matches(":open")), false, "Escape closes the picker");
        await select.tap();
        await page.locator(".study-palette > summary").tap();
        assert.equal(await select.evaluate((node) => node.matches(":open")), false, "Tapping outside closes the picker");
        if (id === "sizePreset") {
          await select.tap();
          await select.locator("option:enabled").last().tap();
          assert.equal(await select.inputValue(), values.at(-1), "The end of the picker remains reachable on short screens");
        }
        if (id === "sizeSelect") {
          await select.focus();
          await page.keyboard.press("Space");
          assert.equal(await select.evaluate((node) => node.matches(":open")), true, "Keyboard opens the picker");
          await page.keyboard.press("l");
          await page.keyboard.press("Enter");
          assert.equal(await select.inputValue(), values[2], "Typeahead selects Large");
          await select.focus();
          await page.keyboard.press("Alt+ArrowDown");
          await page.waitForFunction((id) => document.getElementById(id).matches(":open"), id);
          await page.keyboard.press("ArrowUp");
          await page.keyboard.press("Enter");
          assert.equal(await select.inputValue(), values[1], "Arrow keys select Medium");
          assert.equal(await select.evaluate((node) => node.matches(":open")), false, "Enter commits and closes the picker");
        }
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${file}: no mobile overflow`);
    }
    await context.close();
  }
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await context.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
  const raw = await context.newPage(), page = toolPage(raw);
  await page.goto(`${base}/pazuru.html`);
  assert.notEqual(await page.locator("#sizeSelect").evaluate((node) => getComputedStyle(node).appearance), "base-select", "Desktop retains its native select");
  await page.goto(base);
  await page.click("#menuButton");
  assert.deepEqual(await page.locator("#helperMenu .menu-group").evaluateAll((groups) => groups.map((group) => [
    group.getAttribute("aria-label"), [...group.querySelectorAll("[data-file]")].map((node) => node.dataset.file)
  ])), [
    ["Practice", ["kana.html", "yomi.html", "imi.html", "goi.html", "katsuyo-renshuu.html", "joshi-renshuu.html", "josushi-renshuu.html", "kanji-kaki.html"]],
    ["Reference", ["koza.html", "kotoba.html", "kanji-chizucho.html", "kanji/", "kanji-of-the-day.html", "katsuyo.html", "fumitoki.html", "shiryo.html", "onomatope-jiten.html"]],
    ["Games", ["kanji-kuizu.html", "eawase.html", "kotoba-sagashi.html", "pazuru.html", "shiritori.html", "kanji-anaume.html", "shuden.html", "kikitori-karuta.html"]],
    ["Support", ["faq.html", "contact.html"]]
  ]);
  for (const [file, name, title] of [
    ["koza.html", "Kōza", "Story-Driven Japanese Lessons"],
    ["katsuyo-renshuu.html", "Katsuyō Renshuū", "Japanese Conjugation Practice"],
    ["kotoba-sagashi.html", "Kotoba Sagashi", "Japanese Vocabulary Word Search"]
  ]) {
    await page.goto(`${base}/${encodeURIComponent(file)}`);
    assert.equal(await page.locator(".brand-name").evaluate((node) => node.firstChild.textContent.trim()), name);
    assert.equal(await page.title(), `${title} | Nihongo Toolkit`);
    assert.equal(new URL(raw.url()).pathname, `/${file}`);
    await page.click("#helpButton");
    assert.equal(await page.textContent("#studyHelpTitle"), `About ${name}`);
    await page.keyboard.press("Escape");
  }
  assert.deepEqual(errors, []);
  console.log("Select checks passed: anchored touch pickers, scrolling, selection, keyboard/typeahead, dismissal, desktop fallback, names and navigation.");
} finally {
  await browser?.close();
  await vite?.close();
  await new Promise((resolve) => api.close(resolve));
}
