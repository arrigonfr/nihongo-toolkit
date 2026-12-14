import { toggleTheme } from "./tool-page.mjs";
import assert from "node:assert/strict";
import { toolPage } from "./tool-page.mjs";
import { createServer } from "node:http";
import { once } from "node:events";
import { fileURLToPath } from "node:url";
import { createServer as createVite } from "vite";
import { chromium } from "playwright";
import sharp from "sharp";
import { createHandler } from "../backend/src/app.js";

const api = createServer();
api.listen(0, "127.0.0.1");
await once(api, "listening");
process.env.VITE_API_BASE_URL = `http://127.0.0.1:${api.address().port}`;
let vite, browser;
try {
  vite = await createVite({ root: fileURLToPath(new URL("../frontend", import.meta.url)),
    server: { host: "127.0.0.1", port: 5183, strictPort: false, hmr: false } });
  await vite.listen();
  const origin = `http://127.0.0.1:${vite.httpServer.address().port}`;
  api.on("request", createHandler({ origins: [origin], sentenceFallback: async () => [] }));
  browser = await chromium.launch();
  const context = await browser.newContext({ reducedMotion: "reduce" });
  await context.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
  const page = toolPage(await context.newPage());
  const errors = [];
  context.on("page", (tab) => tab.on("pageerror", (error) => errors.push(error.message)));
  page.on("pageerror", (error) => errors.push(error.message));
  const go = (file) => page.goto(`${origin}/${encodeURIComponent(file)}`);
  const newMascots = new Set([
    "eawase", "kotoba-sagashi", "shiritori", "kanji-kuizu", "pazuru",
    "kanji-anaume", "shuden", "kikitori-karuta", "onomatope-jiten",
    "contact", "faq", "shiryo", "kanji-of-the-day"
  ]);
  for (const [route, mascot, cards] of [
    ["kana", "kana", [".quiz-card"]], ["yomi", "yomi", [".quiz-card"]], ["imi", "imi", [".quiz-card"]],
    ["goi", "goi", [".session-setup", ".session-stats", ".results-panel"]],
    ["katsuyo-renshuu", "katsuyo-renshuu", ["#setup", "#practice", "#results", ".quiet-panel"]],
    ["fumitoki", "fumitoki", [".input-panel", ".layout > .card", ".side-panel .card", ".history-panel"]],
    ["kanji-chizucho", "kanji-chizucho", ["#searchForm", "#detail", ".side-panel"]],
    ["katsuyo", "katsuyo", [".search-panel", "#emptyState", "#settingsPanel"]],
    ["kotoba", "kotoba", [".search-panel", ".empty-state", ".history-panel"]],
    ["koza", "koza", ["#readerOptionsPanel", ".koza-overview", ".koza-sidebar", ".koza-reader", ".koza-state-card"]],
    ["kanji/", "kanji-catalogue", []],
    ["joshi-renshuu", "joshi-renshuu", [".session-setup", "#roundBody"]],
    ["josushi-renshuu", "josushi-renshuu", [".session-setup", "#roundBody"]],
    ["kanji-kaki", "kanji-kaki", [".session-setup", "#roundBody"]],
    ["eawase", "eawase", [".session-setup", ".board-panel", ".notebook", "#results"]],
    ["kotoba-sagashi", "kotoba-sagashi", [".session-setup", ".board-card", ".notebook", "#results"]],
    ["shiritori", "shiritori", [".session-setup", '[aria-label="Current turn"]', "#wordDetails", ".rule-note", "#results"]],
    ["kanji-kuizu", "kanji-kuizu", [".session-setup", "#game", "#results"]],
    ["pazuru", "pazuru", [".session-setup", ".cw-status-bar", ".cw-board-panel", ".cw-clues-panel", "#studyInspector", "#puzzleResults"]],
    ["kanji-anaume", "kanji-anaume", [".session-setup", "#roundBody"]],
    ["shuden", "shuden", [".session-setup", "#roundBody"]],
    ["kikitori-karuta", "kikitori-karuta", [".session-setup", "#roundBody"]],
    ["onomatope-jiten", "onomatope-jiten", [".preview-guide form"]],
    ["contact", "contact", [".contact-form"]],
    ["faq", "faq", [".faq details[open]", ".faq-examples li"]],
    ["shiryo", "shiryo", [".sheet-stage", ".download-panel"]],
    ["kanji-of-the-day", "kanji-of-the-day", [".daily-kanji"]]
  ]) {
    for (const width of [320, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${origin}/${route}`);
      if (route === "faq") {
        await page.locator("#typing > details").nth(1).locator("summary").click();
      }
      await page.waitForFunction(() => getComputedStyle(document.body, "::before").backgroundImage !== "none");
      if (["joshi-renshuu", "josushi-renshuu", "kanji-kaki", "kanji-anaume", "shuden", "kikitori-karuta", "onomatope-jiten"].includes(route)) {
        await page.locator('#workspace[aria-busy="false"]').waitFor();
      }
      for (const theme of ["light", "dark"]) {
        await page.evaluate((theme) => { document.documentElement.dataset.theme = theme; }, theme);
        await page.waitForFunction((opacity) => Number(getComputedStyle(document.body, "::before").opacity) === opacity, theme === "dark" ? 0.14 : 0.2);
        const background = await page.evaluate(async (mascot) => {
          const image = new Image();
          image.src = `/tool-mascots/mascot-${mascot}.webp`;
          await image.decode();
          const style = getComputedStyle(document.body, "::before");
          return {
            mascot: document.body.dataset.mascot, image: style.backgroundImage,
            opacity: Number(style.opacity), position: style.position,
            pointerEvents: style.pointerEvents, width: parseFloat(style.width)
          };
        }, mascot);
        assert.equal(background.mascot, mascot, route);
        assert.ok(background.image.includes(`/tool-mascots/mascot-${mascot}.webp`), route);
        assert.equal(background.opacity, theme === "dark" ? 0.14 : 0.2, route);
        assert.equal(background.position, "fixed", route);
        assert.equal(background.pointerEvents, "none", route);
        assert.ok(background.width <= width, route);
        if (["shiritori", "shuden"].includes(route)) {
          assert.match(await page.evaluate(() => getComputedStyle(document.body, "::before").backgroundPosition), /^30%/);
        }
        if (newMascots.has(route)) {
          const visible = await page.screenshot({ animations: "disabled" });
          const hideMascot = await page.addStyleTag({ content: "body[data-mascot]::before { visibility: hidden !important; }" });
          const hidden = await page.screenshot({ animations: "disabled" });
          await hideMascot.evaluate((style) => style.remove());
          const [withMascot, withoutMascot] = await Promise.all([
            sharp(visible).removeAlpha().raw().toBuffer(),
            sharp(hidden).removeAlpha().raw().toBuffer()
          ]);
          let changedPixels = 0;
          for (let i = 0; i < withMascot.length; i += 3) {
            if (Math.max(
              Math.abs(withMascot[i] - withoutMascot[i]),
              Math.abs(withMascot[i + 1] - withoutMascot[i + 1]),
              Math.abs(withMascot[i + 2] - withoutMascot[i + 2])
            ) > 2) changedPixels++;
          }
          assert.ok(changedPixels > 1000, `${route} ${width}px ${theme}: mascot must visibly affect the page`);
        }
        for (const palette of ["sumi", "sakura"]) {
          await page.evaluate((palette) => { document.documentElement.dataset.colorTheme = palette; }, palette);
          for (const selector of cards) {
            const surface = await page.locator(selector).first().evaluate((element) => {
              const canvas = document.createElement("canvas");
              const context = canvas.getContext("2d");
              const rgba = (color) => {
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = color;
                context.fillRect(0, 0, 1, 1);
                return [...context.getImageData(0, 0, 1, 1).data];
              };
              const root = getComputedStyle(document.documentElement);
              const background = rgba(getComputedStyle(element).backgroundColor);
              const page = rgba(root.getPropertyValue("--page"));
              const ink = rgba(root.getPropertyValue("--ink"));
              const muted = rgba(root.getPropertyValue("--muted"));
              const mascotOpacity = Number(getComputedStyle(document.body, "::before").opacity);
              const luminance = (rgb) => rgb.slice(0, 3).map((value) => {
                value /= 255;
                return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
              }).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
              const contrast = (textColor, backgroundLum) => {
                const textLum = luminance(textColor);
                return (Math.max(textLum, backgroundLum) + 0.05) / (Math.min(textLum, backgroundLum) + 0.05);
              };
              const alpha = background[3] / 255;
              const worst = [0, 255].map((extreme) => luminance(page.map((value, i) =>
                i < 3 ? background[i] * alpha + (value * (1 - mascotOpacity) + extreme * mascotOpacity) * (1 - alpha) : value
              )));
              return { alpha: background[3], contrast: Math.min(...worst.map((lum) => contrast(ink, lum))),
                mutedContrast: Math.min(...worst.map((lum) => contrast(muted, lum))) };
            });
            assert.ok(Math.abs(surface.alpha - 179) <= 1, `${route} ${selector} ${theme} ${palette} background alpha: ${surface.alpha}`);
            assert.ok(surface.contrast >= 4.5, `${route} ${selector} ${theme} ${palette} body text contrast: ${surface.contrast}`);
            assert.ok(surface.mutedContrast >= 4.5, `${route} ${selector} ${theme} ${palette} muted text contrast: ${surface.mutedContrast}`);
          }
          const toolbar = page.locator(".study-toolbar:not([hidden]):has(.study-toolbar-label)");
          if (await toolbar.count()) {
            const style = await toolbar.evaluate((element) => {
              const css = getComputedStyle(element);
              const canvas = document.createElement("canvas"), context = canvas.getContext("2d");
              const rgba = (color) => {
                context.clearRect(0, 0, 1, 1);
                context.fillStyle = color;
                context.fillRect(0, 0, 1, 1);
                return [...context.getImageData(0, 0, 1, 1).data];
              };
              const background = rgba(css.backgroundColor);
              const text = rgba(getComputedStyle(element.querySelector(".study-toolbar-label")).color);
              const luminance = (rgb) => rgb.slice(0, 3).map((value) => {
                value /= 255;
                return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
              }).reduce((sum, value, index) => sum + value * [0.2126, 0.7152, 0.0722][index], 0);
              const alpha = background[3] / 255, textLum = luminance(text);
              const contrast = Math.min(...[0, 255].map((behind) => {
                const lum = luminance(background.map((value, i) => i < 3 ? value * alpha + behind * (1 - alpha) : value));
                return (Math.max(lum, textLum) + .05) / (Math.min(lum, textLum) + .05);
              }));
              return { alpha: background[3], filter: css.backdropFilter, contrast };
            });
            assert.ok(style.alpha >= 223 && style.alpha <= 225, `${route} reading bar is translucent`);
            assert.notEqual(style.filter, "none", `${route} reading bar blurs content behind it`);
            assert.ok(style.contrast >= 4.5, `${route} ${theme} ${palette} reading label contrast: ${style.contrast}`);
            assert.equal(await toolbar.locator("button:not([hidden])").first().evaluate((button) => {
              const canvas = document.createElement("canvas"), context = canvas.getContext("2d");
              context.fillStyle = getComputedStyle(button).backgroundColor;
              context.fillRect(0, 0, 1, 1);
              return context.getImageData(0, 0, 1, 1).data[3];
            }), 255, `${route} reading buttons remain opaque`);
          }
          if (route === "goi") {
            assert.equal(await page.locator(".session-setup > .settings-panel").evaluate(
              (element) => getComputedStyle(element).backgroundColor
            ), "rgba(0, 0, 0, 0)", "Goi settings do not hide the translucent setup card");
          }
        }
      }
    }
  }
  for (const route of ["kanji/水", "embed/kanji-of-the-day"]) {
    await page.goto(`${origin}/${route}`);
    assert.equal(await page.locator("body").getAttribute("data-mascot"), null, route);
  }
  await page.goto(`${origin}/shiryo`);
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.evaluate(() => getComputedStyle(document.body, "::before").display), "none", "Mascot is excluded from print");
  assert.equal(await page.locator(".sheet-paper").evaluate((element) => getComputedStyle(element).backgroundColor), "rgb(255, 255, 255)", "Printed sheet stays opaque");
  await page.emulateMedia({ media: null });
  await go("");
  await page.evaluate(() => { localStorage.removeItem("nihon:recent-tool"); localStorage.removeItem("nihon:last-helper"); });
  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    await go("");
    assert.equal(await page.locator("#homeRecent").isVisible(), false);
    const initialURL = page.url();
    const initialHistoryLength = await page.evaluate(() => history.length);
    if (width <= 390) {
      const tops = await page.locator(".home-group-nav a").evaluateAll((links) => links.map((link) => link.getBoundingClientRect().top));
      assert.equal(new Set(tops).size, 1, "All three showcase links share one mobile row");
      if (width === 390) assert.ok(await page.locator(".home-tool-index-links li").first().evaluate((item) => item.getBoundingClientRect().bottom <= innerHeight), "First tool fits on the welcome screen");
    }
    await page.locator(".home-primary").focus();
    await page.keyboard.press("Enter");
    assert.equal(page.url(), initialURL, "Showcase navigation does not change the URL");
    assert.equal(await page.evaluate(() => history.length), initialHistoryLength, "Showcase navigation does not add a history entry");
    assert.equal(await page.locator("#showcase h2").evaluate((element) => element === document.activeElement), true);
    assert.ok(await page.locator("#showcase").evaluate((element) => Math.abs(element.getBoundingClientRect().top) < 2), "Showcase is scrolled into view");
    await page.locator('.home-group-nav a[href="#reference-tools"]').click();
    assert.equal(page.url(), initialURL);
    assert.equal(await page.locator("#reference-tools h3:focus").count(), 1);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator("#homeBrowse").focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#helperMenu").isVisible(), true);
    assert.equal(await page.locator("#menuButton").getAttribute("aria-expanded"), "true");
    await page.keyboard.press("Escape");
    assert.equal(await page.locator("#helperMenu").isVisible(), false);
    assert.equal(await page.locator("#menuButton").evaluate((element) => element === document.activeElement), true);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  await go("yomi");
  await go("faq");
  await go("");
  await page.locator("#homeRecent").waitFor();
  assert.equal(await page.locator("#homeRecent").textContent(), "Continue with Yomi →");
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const shortcut = await page.locator("#homeRecent").boundingBox();
    const welcome = await page.locator(".home-welcome").boundingBox();
    assert.ok(Math.abs(shortcut.x + shortcut.width - welcome.x - welcome.width) < 1, "Recent tool is right-aligned");
    assert.ok(shortcut.height >= 44, "Recent tool has a touch-friendly target");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  await page.locator("#homeRecent").click();
  await page.waitForURL(/\/yomi$/);
  await go("");
  await page.evaluate(() => localStorage.setItem("nihon:recent-tool", "invalid.html"));
  await page.reload();
  assert.equal(await page.locator("#homeRecent").isVisible(), false);
  await page.evaluate(() => { localStorage.removeItem("nihon:recent-tool"); localStorage.removeItem("nihon:last-helper"); });
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await go("faq");
    assert.match(await page.locator("h1").textContent(), /Have a question\?.*Find an answer\./s);
    assert.equal(await page.locator(".study-appearance .study-support").count(), 1);
    assert.equal(await page.locator('a.helper-link[data-file="faq.html"]').getAttribute("aria-current"), "page");
    assert.ok(await page.locator(".faq").textContent().then((text) => text.includes("xtsu") && text.includes("xya")));
    assert.equal(await page.locator("#typing > details[open]").count(), 0);
    const install = page.locator("#site > details").filter({ hasText: "How do I add the website" });
    await install.locator("summary").first().click();
    assert.equal(await install.locator(".install-instructions > details").count(), 4);
    await install.locator(".install-instructions > details").first().locator("summary").click();
    assert.equal(await install.locator(".install-instructions > details").first().evaluate((el) => el.open), true);
    assert.ok(await page.locator(".faq details summary").first().evaluate((element) => parseFloat(getComputedStyle(element).fontSize)) >= 16, "FAQ questions remain readable");
    assert.ok(await page.locator(".faq-answer p").first().evaluate((element) => parseFloat(getComputedStyle(element).fontSize)) >= 16, "FAQ answers remain readable");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `FAQ fits at ${width}px`);
    const answer = page.locator("details").filter({ hasText: "Why are some settings unavailable?" });
    await answer.locator("summary").focus();
    await page.keyboard.press("Enter");
    assert.equal(await answer.locator(".faq-answer").isVisible(), true);
    await page.click(".study-palette > summary");
    await page.click('[data-palette="ocean"]');
    await toggleTheme(page);
    const theme = await page.locator("html").getAttribute("data-theme");
    await page.reload();
    assert.equal(await page.locator("html").getAttribute("data-theme"), theme);
    assert.equal(await page.locator("html").getAttribute("data-color-theme"), "ocean");
  }
  await page.evaluate(() => localStorage.removeItem("nihon:appearance-v1"));
  await go("");
  await page.click("#homeInstall");
  assert.equal(await page.locator("#installDialog").evaluate((dialog) => dialog.open), true);
  assert.equal(await page.locator("#installDialog .install-instructions > details").count(), 4);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#installDialog").evaluate((dialog) => dialog.open), false);
  assert.equal(await page.locator('.home-footer a[href="./faq"]').count(), 1);
  await page.locator('.home-footer a[href="./faq"]').click();
  await page.waitForURL(/\/faq$/);
  await page.goBack();
  assert.equal(await page.locator('.home-footer a[href="./faq"]').isVisible(), true);
  const showcase = page.locator(".home-tool");
  await showcase.first().waitFor();
  assert.equal(await page.locator("body").evaluate((body) => getComputedStyle(body, "::before").content), "none", "The homepage has no mascot background behind the header");
  assert.equal(await page.locator(".home-hero-art img").isVisible(), true, "The hero mascot remains visible");
  const menuTools = await page.locator('.menu-group:not([aria-label="Support"]) .helper-link[data-file]').evaluateAll((links) => links.map((link) => [link.dataset.file, link.href]));
  const showcaseTools = await showcase.evaluateAll((items) => items.map((item) => [item.dataset.file, item.querySelector(".home-tool-copy a").href]));
  assert.deepEqual(showcaseTools, menuTools, "Every learning tool has a matching showcase link");
  assert.equal(await page.locator(".home-tool-group").count(), 3);
  const directTargets = await page.locator(".home-tool-index-links a").evaluateAll((links) => links.map((link) => link.href));
  assert.deepEqual(directTargets, menuTools.map(([, href]) => href), "The tool index links directly to each matching tool");
  const indexIcons = await page.locator(".home-tool-index-links a").evaluateAll((links) => links.map((link) => link.querySelector("img")?.getAttribute("src")));
  const menuIcons = await page.locator('.menu-group:not([aria-label="Support"]) .helper-link[data-file]').evaluateAll((links) => links.map((link) => link.querySelector(".helper-icon img")?.getAttribute("src")));
  assert.deepEqual(indexIcons, menuIcons, "The index uses the matching tool icons");
  assert.ok(indexIcons.every(Boolean), "Every index link has an icon");
  const showcaseIcons = await page.locator(".home-tool-copy h4").evaluateAll((headings) => headings.map((heading) => heading.querySelector("img")?.getAttribute("src")));
  assert.deepEqual(showcaseIcons, menuIcons, "Each showcase heading uses the matching tool icon");
  assert.equal(await page.locator('.home-tool[data-file="goi.html"] .home-preview-pair').innerText(), "食べる\n→\nto eat");
  assert.equal(await page.locator(".home-tool-purpose").count(), menuTools.length);
  assert.equal(await page.locator(".home-tool-figure figcaption").count(), menuTools.length);
  assert.equal(await page.locator("#showcase").evaluate((element) => getComputedStyle(element).backgroundColor), await page.locator("body").evaluate((element) => getComputedStyle(element).backgroundColor), "Showcase uses the shared page background");
  assert.equal(new Set(await page.locator(".home-tool-group > h3").evaluateAll((headings) => headings.map((heading) => getComputedStyle(heading).color))).size, 3, "Tool groups use distinct text colors");
  await page.locator('.home-tool[data-file="yomi.html"] .home-tool-copy a').click();
  await page.waitForURL(/\/yomi$/);
  await page.goBack();
  await page.locator(".study-palette > summary").click();
  await page.locator('[data-palette="ocean"]').click();
  await toggleTheme(page);
  const homepageTheme = await page.locator("html").getAttribute("data-theme");
  await page.reload();
  assert.equal(await page.locator("html").getAttribute("data-theme"), homepageTheme);
  assert.equal(await page.locator("html").getAttribute("data-color-theme"), "ocean");
  await go("faq");
  assert.equal(await page.locator("html").getAttribute("data-theme"), homepageTheme);
  assert.equal(await page.locator("html").getAttribute("data-color-theme"), "ocean");
  await page.evaluate(() => localStorage.removeItem("nihon:appearance-v1"));
  await page.setViewportSize({ width: 375, height: 900 });
  await go("kotoba.html");
  await page.evaluate(() => localStorage.setItem("kotoba-history-v1", JSON.stringify([{ query: "日本", kanji: false }])));
  await page.reload();
  await page.locator("#historyList .history-item").waitFor();
  const clearHistory = page.locator("#clearHistory");
  const clearBounds = await clearHistory.boundingBox();
  assert.ok(clearBounds.width >= 44 && clearBounds.height >= 44, "Clear history has a touch-friendly target");
  await clearHistory.click();
  assert.equal(await page.locator("#historyList .history-item").count(), 0, "Clear history still clears recent searches");
  for (const width of [320, 375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [file, selector] of [
      ["", ".home-welcome > p"],
      ["goi.html", ".intro p:not(.eyebrow)"],
      ["kana.html", ".study-settings-note"]
    ]) {
      await go(file);
      const size = await page.locator(selector).first().evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
      assert.ok(size >= 13, `${file || "dashboard"}: supporting text remains readable at ${width}px`);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${file || "dashboard"}: no horizontal overflow at ${width}px`);
    }
  }
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await go("fumitoki.html");
    const layout = page.locator(".layout");
    const parsedCard = layout.locator("section").first();
    const panel = page.locator("#detailPanel");
    const layoutWidth = (await layout.boundingBox()).width;
    assert.ok(Math.abs((await parsedCard.boundingBox()).width - layoutWidth) < 1, "Hidden dictionary panel leaves the full width for parsed text");
    await panel.evaluate((element) => { element.hidden = false; });
    const parsedBounds = await parsedCard.boundingBox();
    const panelBounds = await panel.boundingBox();
    if (width > 760) {
      assert.ok(panelBounds.x >= parsedBounds.x + parsedBounds.width, "Open dictionary panel sits beside parsed text on desktop");
    } else {
      assert.ok(panelBounds.y < parsedBounds.y && Math.abs(parsedBounds.width - layoutWidth) < 1, "Open dictionary panel stacks above parsed text on mobile");
    }
    await panel.evaluate((element) => { element.hidden = true; });
    assert.ok(Math.abs((await parsedCard.boundingBox()).width - layoutWidth) < 1, "Closing the dictionary restores the full width");
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await go("kana.html");
  await page.locator(".study-palette > summary").waitFor();
  assert.equal(await page.locator("#colorThemeSelect").inputValue(), "sumi");
  assert.equal(await page.locator('#colorThemeSelect option[value="sumi"]').textContent(), "Sumi");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await page.click(".study-palette > summary");
  await page.click('[data-palette="ocean"]');
  await toggleTheme(page);
  await page.reload();
  await page.locator(".study-palette > summary").waitFor();
  assert.equal(await page.locator("#colorThemeSelect").inputValue(), "ocean");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  const pageBackground = () => page.locator("body").evaluate(async (body) => {
    await Promise.all(body.getAnimations().map((animation) => animation.finished));
    return getComputedStyle(body).backgroundColor;
  });
  const oceanBackground = await pageBackground();
  await go("");
  await page.locator(".study-palette > summary").waitFor();
  assert.equal(await pageBackground(), oceanBackground, "The homepage uses the saved light palette");
  const showcaseBackground = () => page.locator("#showcase").evaluate((element) => getComputedStyle(element).backgroundColor);
  const oceanShowcase = await showcaseBackground();
  await page.click(".study-palette > summary");
  await page.click('[data-palette="sakura"]');
  const sakuraLightBackground = await pageBackground();
  assert.notEqual(sakuraLightBackground, oceanBackground, "Changing palettes updates the homepage immediately");
  const sakuraLightShowcase = await showcaseBackground();
  assert.notEqual(sakuraLightShowcase, oceanShowcase, "Changing palettes updates the showcase");
  await toggleTheme(page);
  const sakuraDarkBackground = await pageBackground();
  assert.notEqual(sakuraDarkBackground, sakuraLightBackground, "Dark mode updates the homepage background");
  assert.notEqual(await showcaseBackground(), sakuraLightShowcase, "Dark mode updates the showcase");
  await go("kana.html");
  await page.locator(".study-palette > summary").waitFor();
  assert.equal(await pageBackground(), sakuraDarkBackground, "The tool page uses the same dark palette as the homepage");
  await page.evaluate(() => localStorage.removeItem("nihon:appearance-v1"));
  await page.reload();
  await page.locator(".study-palette > summary").waitFor();
  assert.equal(await page.locator("#colorThemeSelect").inputValue(), "sumi");
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  const tools = ["kana.html", "imi.html", "yomi.html", "goi.html", "kotoba.html", "fumitoki.html", "kanji-chizucho.html", "pazuru.html", "shiritori.html", "katsuyo.html", "katsuyo-renshuu.html", "kotoba-sagashi.html", "eawase.html"];
  for (const width of [375, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    let reference;
    for (const file of tools) {
      await go(file);
      await page.locator(".study-palette > summary").waitFor();
      const support = page.locator(".study-support");
      assert.equal(await support.locator("form > img, form > span, .study-support-brand").count(), 0);
      assert.equal(await page.locator(".study-appearance .study-support").count(), 1);
      assert.equal(await support.locator("form").getAttribute("action"), "https://www.paypal.com/ncp/payment/BGUN4RBRVZKKJ");
      assert.equal(await support.locator("form").getAttribute("method"), "post");
      assert.equal(await support.locator("form").getAttribute("target"), "_blank");
      const supportButton = support.locator("button");
      assert.equal(await supportButton.getAttribute("aria-label"), "Support these tools with PayPal");
      assert.equal(await supportButton.getAttribute("type"), "submit");
      if (width <= 600) {
        const bounds = await supportButton.boundingBox();
        assert.ok(bounds.height >= 44 && bounds.width < 240, `${file}: compact badge with a touch-friendly target`);
      }
      await page.click("#menuButton");
      const contact = page.locator("#helperMenu").getByRole("link", { name: /Contact/ });
      assert.equal(await contact.isVisible(), true, `${file}: Contact is available in the menu`);
      assert.equal(await contact.evaluate((link) => new URL(link.href).pathname), "/contact");
      await page.keyboard.press("Escape");
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const style = await page.locator("header.study-header").evaluate((header) => {
        const mark = header.querySelector(".brand-mark, .cw-brand-mark");
        const name = header.querySelector(".brand-name, .cw-brand-name");
        const css = getComputedStyle(header);
        const bounds = header.getBoundingClientRect();
        for (const child of header.children) {
          const box = child.getBoundingClientRect();
          if (box.height && (box.top < bounds.top || box.bottom > bounds.bottom)) throw new Error("Header content escapes its rows");
        }
        return [css.padding, css.minHeight, css.rowGap, css.borderBottomWidth,
          getComputedStyle(mark).width, getComputedStyle(mark).height, getComputedStyle(name).font];
      });
      reference ||= style;
      assert.deepEqual(style, reference, `${file}: uniform header and brand sizing`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${file}: no horizontal overflow`);
      await page.click("#helpButton");
      assert.equal(await page.locator("#helpDialog").evaluate((dialog) => dialog.open), true);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#helpDialog").evaluate((dialog) => dialog.open), false);
      assert.equal(await page.locator(".study-setting-help, .tip, .study-option").count(), 0, `${file}: no extra help icons or wrappers`);
      assert.equal(await page.locator("header [data-study-help], #colorThemeSelect[aria-describedby], .study-toolbar [aria-describedby]").count(), 0);
      assert.deepEqual(await page.locator('label:has(> input[type="checkbox"]) > .study-setting-name:not(button)').evaluateAll((titles) =>
        titles.filter((title) => title.getBoundingClientRect().width && getComputedStyle(title).textAlign !== "left")
          .map((title) => title.textContent)), [], `${file}: checkbox help titles stay left-aligned`);
      const help = page.locator(".study-setting-name:visible").first();
      if (await help.count()) {
        assert.notEqual((await help.textContent()).trim(), "?");
        await help.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        await help.hover();
        await page.locator("#studySettingTooltip").waitFor({ state: "visible" });
        assert.equal(await page.locator("#studySettingTooltip").isVisible(), true);
        assert.ok((await page.locator("#studySettingTooltip").textContent()).length > 10, `${file}: ${await help.textContent()} => ${await page.locator("#studySettingTooltip").textContent()}`);
        const bubble = await page.locator("#studySettingTooltip").evaluate((node) => {
          const rect = node.getBoundingClientRect(), css = getComputedStyle(node);
          return { fits: rect.left >= 0 && rect.right <= innerWidth && rect.top >= 0 && rect.bottom <= innerHeight,
            background: css.backgroundColor, pointerEvents: css.pointerEvents };
        });
        assert.deepEqual(bubble, { fits: true, background: "rgb(48, 48, 48)", pointerEvents: "none" });
        await help.focus();
        await page.keyboard.press("Escape");
        assert.equal(await page.locator("#studySettingTooltip").isVisible(), false);
      }
      if (file === "shiritori.html") {
        assert.equal(await page.locator("#settingsPanel").evaluate((panel) => panel.open), true, "Escape dismisses the tooltip without collapsing settings");
        await page.click("#settingsPanel > summary");
      }
      assert.deepEqual(await page.locator("button").evaluateAll((buttons) => buttons
        .filter((button) => button.getBoundingClientRect().width > 0)
        .filter((button) => {
          const style = getComputedStyle(button);
          return style.textAlign !== "center" || style.alignItems !== "center" || style.justifyContent !== "center";
        }).map((button) => button.id || button.className)), [], `${file}: centered buttons`);
    }
  }

  await go("goi.html");
  await page.click("#startButton");
  await page.locator("#questionContent").waitFor();
  const checkboxLabel = page.locator('label:has(#showStatsToggle) .study-setting-name');
  await page.locator(".request-loading-panel").waitFor({ state: "detached" });
  await checkboxLabel.scrollIntoViewIfNeeded();
  const wasChecked = await page.locator("#showStatsToggle").isChecked();
  await checkboxLabel.click();
  assert.equal(await page.locator("#showStatsToggle").isChecked(), wasChecked, "A title opens help without changing its input");
  assert.equal(await page.locator("#studySettingTooltip").isVisible(), true);
  await page.locator("#stopSessionButton").focus();
  assert.equal(await page.locator("#studySettingTooltip").isVisible(), false, "Input focus dismisses help instead of reopening it");
  assert.equal(await page.locator('label[for="levelSelect"] .study-setting-name').count(), 0, "JLPT level has no tooltip");
  if (process.env.TOOLTIP_SCREENSHOT) await page.screenshot({ path: process.env.TOOLTIP_SCREENSHOT });
  await page.keyboard.press("Escape");
  await checkboxLabel.click();
  await page.locator("#showStatsToggle").click();
  assert.equal(await page.locator("#showStatsToggle").isChecked(), !wasChecked);
  assert.equal(await page.locator("#studySettingTooltip").isVisible(), false, "Clicking the input closes help and changes the value");
  await checkboxLabel.hover();
  await page.locator("#helpButton").hover();
  assert.equal(await page.locator("#studySettingTooltip").isVisible(), false, "Leaving the title dismisses hovered help");

  const touchContext = await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 375, height: 900 }, reducedMotion: "reduce" });
  await touchContext.route("**/*", (route) => new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort());
  const touch = toolPage(await touchContext.newPage());
  touch.on("pageerror", (error) => errors.push(error.message));
  for (const file of tools) {
    await touch.goto(`${origin}/${encodeURIComponent(file)}`);
    const title = touch.locator(".study-setting-name:not(button):visible").first();
    if (!await title.count()) continue;
    const inputValue = () => title.evaluate((node) => {
      const input = node.closest("label").control;
      return [input.value, input.checked];
    });
    const before = await inputValue();
    await title.tap();
    assert.equal(await touch.locator("#studySettingTooltip").isVisible(), true, `${file}: title tap opens help`);
    assert.deepEqual(await inputValue(), before, `${file}: help tap does not change the setting`);
    await title.evaluate((node) => {
      const control = node.closest("label").control;
      (control.hidden ? control.nextElementSibling.querySelector("input, button") : control).focus();
    });
    assert.equal(await touch.locator("#studySettingTooltip").isVisible(), false, `${file}: input focus dismisses help`);
    await title.tap();
    const input = await title.evaluateHandle((node) => {
      const control = node.closest("label").control;
      return control.hidden ? control.nextElementSibling.querySelector(".chip-option") : control;
    });
    await input.asElement().tap();
    assert.equal(await touch.locator("#studySettingTooltip").isVisible(), false, `${file}: input tap dismisses help`);
    await touch.keyboard.press("Escape");
    await input.dispose();
    await title.tap();
    await touch.locator(".study-palette > summary").tap();
    assert.equal(await touch.locator("#studySettingTooltip").isVisible(), false, `${file}: tapping elsewhere dismisses help`);
  }
  await touchContext.close();

  const other = await context.newPage();
  await other.goto(`${origin}/kana.html`);
  const frame = other;
  await frame.locator(".study-palette > summary").waitFor();
  const palettes = new Set();
  for (const palette of ["matcha", "sakura", "ocean", "wisteria", "amber", "sumi"]) {
    await page.click(".study-palette > summary");
    await page.click(`[data-palette="${palette}"]`);
    await other.waitForFunction((value) => document.documentElement.dataset.colorTheme === value, palette);
    await frame.locator(`#colorThemeSelect option[value="${palette}"]:checked`).waitFor({ state: "attached" });
    for (let i = 0; i < 2; i++) {
      await toggleTheme(page);
      const mode = await page.locator("html").getAttribute("data-theme");
      await other.waitForFunction((value) => document.documentElement.dataset.theme === value, mode);
      await frame.locator(`html[data-theme="${mode}"]`).waitFor({ state: "attached" });
      palettes.add(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--accent")));
      const background = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      assert.notEqual(background, "rgba(0, 0, 0, 0)");
    }
  }
  assert.equal(palettes.size, 12, "Six distinct palettes each have light and dark accents");
  await go("fumitoki.html");
  assert.equal(await page.locator("#colorThemeSelect").inputValue(), "sumi");
  await page.reload();
  assert.equal(await page.locator("#colorThemeSelect").inputValue(), "sumi");

  let sentenceCalls = 0;
  let failSentences = false;
  await page.route("**/api/sentences?**", (route) => {
    sentenceCalls++;
    if (failSentences) return route.fulfill({ status: 502, json: { error: "Offline" } });
    const params = new URL(route.request().url()).searchParams;
    const query = params.get("q");
    const random = params.get("random") === "1";
    if (random) assert.ok(JSON.parse(params.get("exclude")).length);
    return route.fulfill({ json: { data: [{
      id: random ? 321 : 123, text: `${query}${random ? "も" : ""}です。`, furigana: "",
      license: "CC BY 2.0 FR", owner: "test-author",
      translations: [{ id: 456, lang: "eng", text: "An example for browser tests.", owner: "test-translator" }]
    }] } });
  });
  await page.route("**/api/words/batch?**", async (route) => {
    const response = await route.fetch();
    const data = await response.json();
    for (const item of data.items) { item.examples = []; item.example = ""; item.exampleMeaning = ""; }
    await route.fulfill({ response, json: data });
  });
  await go("pazuru.html");
  await page.click("#newPuzzleBtn");
  await page.locator("#crosswordGrid .cw-cell:not(.block)").first().waitFor();
  await page.locator("#crosswordGrid .cw-cell.is-active").click();
  await page.locator('[data-popover-action="revealWord"]').click();
  await page.locator("#cwSentenceExamples .sentence-item").waitFor();
  assert.ok(sentenceCalls > 0, "Crossword without local examples uses the sentence endpoint");
  assert.equal(await page.locator("#cwSentenceExamples .sentence-credit").count(), 2);
  const before = await page.locator("#cwSentenceExamples [data-sentence-text]").getAttribute("data-sentence-text");
  await page.click("#cwSentenceExamples .sentence-next");
  await page.waitForFunction((text) => document.querySelector("#cwSentenceExamples [data-sentence-text]")?.dataset.sentenceText !== text, before);
  const retained = await page.locator("#cwSentenceExamples .sentence-results").textContent();
  failSentences = true;
  await page.click("#cwSentenceExamples .sentence-next");
  await page.waitForFunction(() => document.querySelector("#cwSentenceExamples .sentence-next").textContent === "Retry examples");
  assert.equal(await page.locator("#cwSentenceExamples .sentence-results").textContent(), retained, "Refresh errors preserve the existing example");
  failSentences = false;
  await page.click("#cwSentenceExamples .sentence-next");
  await page.waitForFunction(() => document.querySelector("#cwSentenceExamples .sentence-next").textContent === "Another example");
  await go("goi.html");
  await page.selectOption("#modeSelect", "typing-ej", { force: true });
  await page.click("#startButton");
  await page.waitForFunction(() => document.querySelector("#prompt").textContent.startsWith("Type the Japanese vocabulary word"));
  assert.equal(await page.locator("#modeSelect option").count(), 4);
  assert.deepEqual(errors, []);
  console.log("Shared UI checks passed: all headers, centered buttons, help, mobile layout, six palettes, cross-tab/frame persistence, crossword fallback and retry.");
} finally {
  await browser?.close();
  await vite?.close();
  await new Promise((resolve) => api.close(resolve));
}
