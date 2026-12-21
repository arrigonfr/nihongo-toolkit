import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("../frontend", import.meta.url));
const server = await createServer({ root, server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false, watch: null } });
let browser;
try {
  await server.listen();
  browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 375, height: 900 }, reducedMotion: "reduce" });
  await page.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
  const base = `http://127.0.0.1:${server.httpServer.address().port}`;
  let switches = 0, chips = 0;
  for (const file of ["kana.html", "imi.html", "yomi.html", "goi.html", "koza.html", "kotoba.html", "fumitoki.html", "kanji-chizucho.html", "kanji-kuizu.html", "katsuyo.html", "katsuyo-renshuu.html", "pazuru.html", "shiritori.html", "kotoba-sagashi.html", "eawase.html", "shiryo.html"]) {
    await page.goto(`${base}/${encodeURIComponent(file)}${file === "shiryo.html" ? "#worksheet" : ""}`);
    if (["kana.html", "imi.html", "yomi.html", "koza.html", "katsuyo.html", "katsuyo-renshuu.html"].includes(file)) {
      const eyebrow = page.locator(".study-intro-content > .eyebrow, .study-intro-content > .cw-eyebrow");
      await eyebrow.waitFor();
      assert.equal(await eyebrow.evaluate((node) => {
        const probe = document.createElement("span");
        probe.style.color = "var(--text-warm)";
        node.append(probe);
        const matches = getComputedStyle(node).color === getComputedStyle(probe).color;
        probe.remove();
        return matches;
      }), true, `${file}: shared eyebrow color`);
    }
    await page.evaluate(() => document.querySelectorAll("details").forEach((details) => { details.open = true; }));
    const result = await page.evaluate(() => {
      const inputs = [...document.querySelectorAll('input[type="checkbox"]')];
      const chipInputs = inputs.filter((input) => input.closest(".chips"));
      const visibleSwitches = inputs.filter((input) => !input.closest(".chips") && !input.hidden && input.getClientRects().length);
      return {
        chipCount: chipInputs.length,
        badChips: chipInputs.filter((input) => getComputedStyle(input).clipPath !== "inset(50%)").map((input) => input.outerHTML),
        switchCount: visibleSwitches.length,
        badSwitches: visibleSwitches.filter((input) => getComputedStyle(input).appearance !== "none" || input.getBoundingClientRect().width !== 38 || input.getBoundingClientRect().height !== 22).map((input) => ({ id: input.id, width: input.getBoundingClientRect().width, height: input.getBoundingClientRect().height })),
        visibleHidden: inputs.filter((input) => input.hidden && getComputedStyle(input).display !== "none").map((input) => input.id)
      };
    });
    assert.deepEqual(result.badChips, [], `${file}: chip checkboxes are hidden`);
    assert.deepEqual(result.badSwitches, [], `${file}: checkboxes are switches`);
    assert.deepEqual(result.visibleHidden, [], `${file}: source controls stay hidden`);
    switches += result.switchCount; chips += result.chipCount;
  }
  await page.locator("#sheetGrayscale").focus();
  const checked = await page.locator("#sheetGrayscale").isChecked();
  await page.keyboard.press("Space");
  assert.notEqual(await page.locator("#sheetGrayscale").isChecked(), checked);
  assert.ok(switches > 10 && chips > 10);
  await page.goto(`${base}/kotoba-sagashi.html`);
  await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), false);
  assert.equal(await page.locator("#setting-level").evaluate((node) => node.closest("#settingsPanel") === null), true);
  assert.equal(await page.locator("#sizePreset").isVisible(), true);
  await page.locator("#settingsPanel > summary").click();
  for (const width of [375, 980, 981, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const level = page.locator("#setting-level").locator("..");
    const gridSize = page.locator("#sizePreset").locator("..");
    const levelBox = await level.boundingBox();
    const sizeBox = await gridSize.boundingBox();
    if (width >= 981) {
      assert.ok(levelBox.x + levelBox.width <= sizeBox.x && Math.abs(levelBox.y - sizeBox.y) < 1, "Grid size sits beside study levels on desktop");
      await page.locator("#sizePreset").selectOption("custom");
      const currentSizeBox = await gridSize.boundingBox();
      const customBox = await page.locator("#setting-size").locator("..").boundingBox();
      assert.ok(Math.abs(customBox.x - currentSizeBox.x) < 1 && customBox.y >= currentSizeBox.y + currentSizeBox.height, "Custom size stays below the grid-size selector");
      await page.locator("#sizePreset").selectOption("10");
    } else {
      assert.ok(sizeBox.y >= levelBox.y + levelBox.height, "Grid size stacks below study levels on mobile");
    }
    for (const [theme, palette] of [["light", "matcha"], ["dark", "sakura"]]) {
      await page.evaluate(([theme, palette]) => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.dataset.colorTheme = palette;
      }, [theme, palette]);
      const style = (selector) => page.locator(selector).evaluate((node) => {
        const s = getComputedStyle(node);
        return [s.height, s.borderRadius, s.borderWidth, s.borderColor, s.backgroundColor, s.color,
          s.fontSize, s.fontWeight, s.lineHeight, s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft];
      });
      assert.deepEqual(await style("#sizePreset"), await style("#setting-hints"), `Grid select matches shared controls at ${width}px in ${theme}`);
      assert.equal(await page.locator("#sizePreset").evaluate((node) => getComputedStyle(node).height), "38px");
      await page.locator("#sizePreset").focus();
      const quickFocus = await page.locator("#sizePreset").evaluate((node) => {
        const s = getComputedStyle(node);
        return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.outlineOffset];
      });
      await page.locator("#setting-hints").focus();
      const settingsFocus = await page.locator("#setting-hints").evaluate((node) => {
        const s = getComputedStyle(node);
        return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.outlineOffset];
      });
      assert.deepEqual(quickFocus, settingsFocus, "Grid select uses the shared focus ring");
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  await page.setViewportSize({ width: 375, height: 900 });
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "light";
    document.documentElement.dataset.colorTheme = "matcha";
  });
  await page.locator("#settingsPanel > summary").click();
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /Practice · All levels · 10 × 10 · 8 words/);
  await page.locator("#helpButton").click();
  assert.equal(await page.locator("#helpDialog > p").isVisible(), true);
  assert.equal(await page.locator("#helpDialog details").evaluate((node) => node.open), false);
  await page.locator("#helpDialog summary").click();
  assert.match(await page.locator("#helpDialog .help-steps").textContent(), /Customize puzzle settings/);
  await page.locator("#helpDialog .study-help-close").click();
  await page.locator("[data-level-clear]").click();
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /No levels selected/);
  await page.locator("[data-level-all]").click();
  await page.locator("#sizePreset").selectOption("custom");
  await page.locator("#setting-size").fill("21");
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /Fix invalid settings/);
  await page.locator("#startButton").click();
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), true);
  assert.equal(await page.locator(".board-card").isVisible(), false, "Invalid settings cannot start a puzzle");
  await page.locator("#setting-size").fill("10");
  await page.locator("#sizePreset").selectOption("15");
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /15 × 15 · 12 words/);
  await page.locator("#settingsPanel > summary").click();
  await page.locator("#setting-mode").selectOption("quick", { force: true });
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /Quick Puzzle · All levels · 8 × 8 · 5 words/);
  assert.equal(await page.locator("#sizePreset").isDisabled(), true);
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), false);
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /Quick Puzzle · All levels · 8 × 8 · 5 words/);
  await page.locator("#settingsPanel > summary").click();
  await page.locator("#setting-mode").selectOption("classic", { force: true });
  assert.equal(await page.locator("#sizePreset").inputValue(), "15");
  assert.match(await page.locator(".word-search-settings-summary").textContent(), /15 × 15 · 12 words/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.goto(`${base}/eawase.html`);
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), false);
  assert.notEqual(await page.locator("#settingsPanel > summary").evaluate((node) => getComputedStyle(node).backgroundColor), "rgba(0, 0, 0, 0)");
  assert.equal(await page.locator("#setting-content").evaluate((node) => node.closest("#settingsPanel") === null), true);
  assert.match(await page.locator(".memory-settings-summary").textContent(), /6 pairs/);
  assert.match(await page.locator(".memory-settings-summary").textContent(), /Hints: disabled/);
  for (const width of [320, 590, 980, 981, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [theme, palette] of [["light", "matcha"], ["dark", "sakura"]]) {
      await page.evaluate(([theme, palette]) => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.dataset.colorTheme = palette;
      }, [theme, palette]);
      for (const content of ["Japanese words", "Japanese syllabaries"]) {
        await page.getByRole("button", { name: content, exact: true }).click();
        const fields = page.locator(".memory-quick-settings > fieldset");
        const first = await fields.nth(0).boundingBox();
        const second = await fields.nth(1).boundingBox();
        if (width >= 981) {
          assert.ok(first.x + first.width <= second.x && Math.abs(first.y - second.y) < 1, `${content}: quick choices sit side by side at ${width}px`);
          const contentRows = await fields.nth(0).locator(".chip-option").evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().top));
          assert.ok(contentRows.every((top) => Math.abs(top - contentRows[0]) < 1), `Content options share a row at ${width}px`);
          if (content === "Japanese words") {
            const levelRows = await fields.nth(1).locator("[data-words] .chip-option, [data-words] .chip-action").evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().top));
            const visibleRows = width >= 1280 ? levelRows : levelRows.slice(0, 5);
            assert.ok(visibleRows.every((top) => Math.abs(top - visibleRows[0]) < 1), `Study-level choices use available space at ${width}px`);
          }
        } else {
          assert.ok(second.y >= first.y + first.height, `${content}: quick choices stack at ${width}px`);
        }
        assert.equal(await page.locator("#kanaGroups").isVisible(), content === "Japanese syllabaries");
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
        assert.deepEqual(await page.locator(".memory-quick-settings .chip-label:visible").evaluateAll((nodes) =>
          nodes.filter((node) => node.scrollWidth > node.clientWidth + 1).map((node) => node.textContent)), [], "Quick choice labels remain readable");
      }
    }
  }
  await page.setViewportSize({ width: 375, height: 900 });
  await page.evaluate(() => {
    document.documentElement.dataset.theme = "light";
    document.documentElement.dataset.colorTheme = "matcha";
  });
  await page.getByRole("button", { name: "Japanese syllabaries" }).click();
  await page.waitForFunction(() => JSON.parse(localStorage.getItem("nihon:guest-settings:eawase") || "null")?.controls?.["setting-content"] === "kana");
  await page.reload();
  await page.waitForFunction(() => document.getElementById("setting-content").value === "kana");
  await page.locator("#startButton").click();
  await page.locator("[data-card]").first().waitFor();
  assert.equal(await page.locator("[data-card]").count(), 12);
  assert.equal(await page.locator("#hintButton").isDisabled(), true);
  assert.equal(await page.locator("#hintType").evaluate((node) => getComputedStyle(node).borderRadius), "10px");
  await page.locator("#accessibilityButton").click();
  assert.equal(await page.locator(".session-accessibility-dialog #setting-fontSize").isVisible(), true);
  await page.locator(".session-accessibility-dialog button").last().click();
  await page.locator("#endButton").click();
  assert.equal(await page.locator(".study-confirm-dialog:not(.session-accessibility-dialog) > .study-pills").evaluate((node) => getComputedStyle(node).gap), "8px");
  await page.getByRole("button", { name: "Save & continue" }).click();
  await page.locator("#results").waitFor();
  await page.getByRole("button", { name: "Play again", exact: true }).click();
  await page.locator("[data-card]").first().waitFor();
  await page.locator("#endButton").click();
  await page.getByRole("button", { name: "Save & continue" }).click();
  await page.getByRole("button", { name: "Change settings" }).click();
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), true);
  await page.locator("#setting-hints").selectOption("unlimited", { force: true });
  await page.locator("#setting-mode").selectOption("listening", { force: true });
  assert.match(await page.locator(".memory-settings-summary").textContent(), /Listening Mode.*Audio-only clue/, "Summary reflects the mode's clue override");
  await page.locator("#setting-mode").selectOption("classic", { force: true });
  await page.reload();
  await page.waitForFunction(() => document.getElementById("setting-hints").value === "unlimited");
  assert.equal(await page.locator("#setting-hints").inputValue(), "unlimited", "Explicit hint preferences survive reload");
  assert.equal(await page.locator("#reviewCount").textContent(), "0", "Guest review progress remains ephemeral");
  await page.route("**/api/conjugation-practice**", (route) => route.fulfill({ json: { entries: [
    { id: "test:1", word: "食べる", reading: "たべる", type: "ichidan", tag: "v1", level: 5, meanings: ["eat"] },
    { id: "test:2", word: "見る", reading: "みる", type: "ichidan", tag: "v1", level: 5, meanings: ["see"] }
  ] } }));
  await page.goto(`${base}/katsuyo-renshuu.html`);
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), false);
  assert.notEqual(await page.locator("#settingsPanel > summary").evaluate((node) => getComputedStyle(node).backgroundColor), "rgba(0, 0, 0, 0)");
  assert.equal(await page.locator("#levelSettings").isVisible(), true);
  assert.equal(await page.locator("#setting-questions").isVisible(), true);
  assert.match(await page.locator("#settingsPanel").textContent(), /Practice mode/);
  await page.locator("#startButton").click();
  await page.locator("#practice").waitFor();
  await page.locator("#accessibilityButton").click();
  await page.locator(".session-accessibility-dialog #setting-fontSize").selectOption("48");
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--jp-size")), "48px");
  await page.locator(".session-accessibility-dialog button").last().click();
  await page.locator("#endButton").click();
  await page.getByRole("button", { name: "Save & continue" }).click();
  await page.locator("#setting-questions").evaluate((input) => { input.value = "-1"; });
  await page.locator("#playAgainButton").click();
  await page.locator("#practice").waitFor();
  assert.equal(await page.evaluate(() => document.documentElement.style.getPropertyValue("--jp-size")), "48px");
  await page.locator("#endButton").click();
  await page.getByRole("button", { name: "Save & continue" }).click();
  await page.locator("#restartButton").click();
  assert.equal(await page.locator("#settingsPanel").evaluate((node) => node.open), true);
  for (const [file, panel, quick, start] of [
    ["shiritori.html", "#settingsPanel", "#setting-opponent", "#newGame"],
    ["kanji-kuizu.html", "#settings", "#levelSelect", "#start"],
  ]) {
    await page.goto(`${base}/${file}`);
    await page.waitForFunction(() => document.documentElement.dataset.settingsReady === "true");
    const summary = page.locator(`${panel} > summary`);
    assert.equal(await page.locator(panel).evaluate((node) => node.open), false);
    await summary.focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator(panel).evaluate((node) => node.open), true, `${file}: keyboard opens customization`);
    await page.keyboard.press("Enter");
    assert.equal(await page.locator(panel).evaluate((node) => node.open), false, `${file}: keyboard closes customization`);
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const [theme, palette] of [["light", "matcha"], ["dark", "sakura"]]) {
        await page.evaluate(([theme, palette]) => {
          document.documentElement.dataset.theme = theme;
          document.documentElement.dataset.colorTheme = palette;
        }, [theme, palette]);
        assert.equal(await page.locator(start).isVisible(), true);
        assert.equal(await page.locator(quick).evaluate((node, selector) => node.closest(selector) === null, panel), true);
        assert.notEqual(await summary.evaluate((node) => getComputedStyle(node).backgroundColor), "rgba(0, 0, 0, 0)");
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${file}: no overflow at ${width}px in ${theme}`);
      }
    }
  }
  console.log(`Control style checks passed: ${switches} switches and ${chips} chip checkboxes.`);
} finally {
  await browser?.close();
  await server.close();
}