import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build, createServer as createVite } from "vite";
import { chromium } from "playwright";
import { toolPage } from "./tool-page.mjs";

const root = fileURLToPath(new URL("../frontend", import.meta.url));
let vite, browser, tempOut;

try {
  process.env.VITE_LANGUAGE_SELECTION = "true";
  vite = await createVite({
    root,
    server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false, watch: null },
  });
  await vite.listen();
  const origin = `http://127.0.0.1:${vite.httpServer.address().port}`;

  browser = await chromium.launch();
  const context = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1280, height: 900 } });
  await context.route("**/*", (route) =>
    new URL(route.request().url()).hostname === "127.0.0.1" ? route.continue() : route.abort(),
  );
  const raw = await context.newPage();
  const page = toolPage(raw);
  const errors = [];
  raw.on("pageerror", (error) => errors.push(error.message));

  // 1. Homepage discovery & menu navigation into Kōza
  await page.goto(`${origin}/`);
  assert.equal(await page.locator('.home-tool[data-file="koza.html"]').count(), 1);
  await page.click("#menuButton");
  await page.locator('#helperMenu [data-file="koza.html"]').click();
  await page.waitForURL(/\/koza(?:\.html)?$/);

  // 2. Shared header, appearance, help dialog, and initial Lesson 1 load
  await page.locator("#lessonTitle").waitFor();
  assert.match(await page.locator("#lessonTitle").textContent(), /^1\. Three Scripts Walk Into a Convenience Store/);
  assert.equal(await page.locator("header .navigation").count(), 1);
  assert.equal(await page.locator("header .study-appearance").count(), 1);
  assert.equal(await page.locator("#audioQuickToggle").isVisible(), true);
  assert.equal(await page.locator("#furiganaQuickToggle").isVisible(), true);
  assert.equal(await page.locator("#romajiQuickToggle").isVisible(), true);

  await page.click("#helpButton");
  assert.equal(await page.locator("#helpDialog[open]").count(), 1);
  assert.match(await page.locator("#helpDialog").textContent(), /15-minute|lecciones ordenadas|lições ordenadas/i);
  await page.click("#helpDialog summary");
  assert.equal(await page.locator("#helpDialog .help-steps li").count(), 4);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#helpDialog[open]").count(), 0);

  // 3. Live study controls (Furigana, Romaji, Audio) & palette persistence
  assert.equal(await page.locator("#lessonSections rt").first().isVisible(), true);
  await page.click("#furiganaQuickToggle");
  assert.equal(await page.locator("#lessonSections rt").first().isVisible(), false);
  await page.click("#furiganaQuickToggle");
  assert.equal(await page.locator("#lessonSections rt").first().isVisible(), true);

  assert.equal(await page.locator("#lessonSections .study-romaji").first().isVisible(), false);
  await page.click("#romajiQuickToggle");
  assert.equal(await page.locator("#lessonSections .study-romaji").first().isVisible(), true);

  await page.click(".study-palette > summary");
  await page.click('[data-palette="sakura"]');
  const initialTheme = await page.getAttribute("html", "data-theme");
  await page.click("#themeButton");
  const toggledTheme = await page.getAttribute("html", "data-theme");
  assert.notEqual(toggledTheme, initialTheme);

  // 4. Reader options, translation reveal toggles, and dependent gloss availability
  await page.click("#readerOptionsPanel > summary");
  await page.selectOption("#readingSizeSelect", "large");
  assert.equal(await page.getAttribute("#lessonArticle", "data-reading-size"), "large");

  const firstSceneEn = page.locator(".koza-scene .koza-en").first();
  assert.equal(await firstSceneEn.isVisible(), true);
  await page.uncheck("#showTranslationsToggle");
  assert.equal(await page.locator("#literalGlossToggle").isDisabled(), true);
  assert.equal(await firstSceneEn.isVisible(), false);

  const revealBtn = page.locator(".koza-scene .koza-reveal-translations").first();
  assert.equal(await revealBtn.isVisible(), true);
  await revealBtn.click();
  assert.equal(await firstSceneEn.isVisible(), true);
  await page.check("#showTranslationsToggle");
  assert.equal(await page.locator("#literalGlossToggle").isDisabled(), false);

  // 5. Interactive mini-checks & reset
  const firstCheck = page.locator(".koza-check-card").first();
  await firstCheck.locator(".koza-choice-btn").first().click();
  assert.equal(await firstCheck.locator(".koza-check-feedback").isVisible(), true);
  assert.match(await page.locator("#checksStatus").textContent(), /^1 of 4 answered/);
  await page.click("#resetChecksButton");
  assert.equal(await firstCheck.locator(".koza-check-feedback").isVisible(), false);

  // 6. Ordered progress tracking, stage-scoped sidebar, kana shape comparison, search, & History popstate
  assert.equal(
    await page.locator("#stageStrip .koza-stage-card-meta").count(),
    0,
    "Stage card user progress meta is hidden when signed out",
  );
  // Verify Lesson 1 renders both its unique hero story banner and scene banner
  assert.equal(await page.locator("#lessonHook .koza-hero-banner img").count(), 1);
  assert.equal(await page.locator(".koza-scene .koza-scene-banner img").count(), 1);
  const heroLoaded = await page.evaluate(() => {
    const img = document.querySelector("#lessonHook .koza-hero-banner img");
    return Boolean(img && img.complete && img.naturalWidth > 0);
  });
  assert.equal(heroLoaded, true, "Lesson 1 hero banner image should load cleanly");
  assert.equal(await page.locator("#progressSummaryText").textContent(), "0 of 210 ready lessons completed");
  assert.equal(
    await page.locator("#curriculumNav .koza-lesson-item-btn").count(),
    12,
    "Sidebar only displays lessons for the active stage (Stage 1 · Zero), not all 210 lessons at once",
  );
  await page.click("#markCompleteButton");
  assert.equal(await page.locator("#progressSummaryText").textContent(), "1 of 210 ready lessons completed");
  assert.equal(await page.locator("#lessonCompletedBadge").isVisible(), true);
  assert.match(await page.locator("#continueLessonButton").textContent(), /Continue Lesson 2/);

  await page.click("#nextLessonButton");
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("2."));
  assert.match(page.url(), /lesson=hiragana-part-1/);

  // Verify interactive Kana SVG visual mnemonic grid & Side-by-side / Overlapped toggle
  const firstKanaGrid = page.locator(".koza-kana-grid-block").first();
  assert.equal(await firstKanaGrid.getAttribute("data-kana-view"), "side-by-side");
  assert.equal(await firstKanaGrid.locator(".koza-kana-svg").count(), 5);
  await firstKanaGrid.locator('[data-kana-view-btn="overlap"]').click();
  assert.equal(await firstKanaGrid.getAttribute("data-kana-view"), "overlap");
  await firstKanaGrid.locator('[data-kana-view-btn="side-by-side"]').click();
  assert.equal(await firstKanaGrid.getAttribute("data-kana-view"), "side-by-side");

  await page.goBack();
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("1."));

  // Switch stages via stage strip -> only N5's 28 lessons appear in the sidebar
  await page.click('#stageStrip [data-stage-select="n5"]');
  assert.equal(await page.locator("#curriculumNav .koza-lesson-item-btn").count(), 28);
  await page.click('[data-lesson-slug="polite-verbs-refusing-karaoke"]');
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("14."));
  assert.equal(await page.locator("#nextLessonButton").isVisible(), true);
  assert.equal(await page.locator("#prevLessonButton").isVisible(), true);

  // Search across all lessons for keigo and open published N2 Lesson 113
  await page.fill("#lessonSearchInput", "keigo");
  assert.ok((await page.locator("#curriculumNav .koza-lesson-item-btn").count()) >= 4);
  await page.click('[data-lesson-slug="surviving-conference-room-keigo"]');
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("113."));
  assert.equal(await page.locator("#lessonArticle").isVisible(), true);
  assert.match(await page.locator("#lessonTitle").textContent(), /^113\. Surviving the Conference Room/);
  await page.click("#clearSearchButton");
  assert.equal(
    await page.locator("#curriculumNav .koza-lesson-item-btn").count(),
    44,
    "Clearing search returns to the active lesson's stage (JLPT N2 · 44 lessons)",
  );

  // Switch to Stage 4 (N3) via sidebar stage tab -> 38 lessons
  await page.click('#sidebarStageTabs [data-stage-select="n3"]');
  assert.equal(await page.locator("#curriculumNav .koza-lesson-item-btn").count(), 38);

  // Switch to Stage 6 (N1) via sidebar stage tab and open the published series finale (Lesson 210)
  await page.click('#sidebarStageTabs [data-stage-select="n1"]');
  assert.equal(await page.locator("#curriculumNav .koza-lesson-item-btn").count(), 54);
  await page.click('[data-lesson-slug="last-pour-kissaten-kohaku"]');
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("210."));
  assert.equal(await page.locator("#lessonArticle").isVisible(), true);
  assert.equal(await page.locator("#nextLessonButton").isVisible(), false);
  assert.equal(await page.locator("#prevLessonButton").isVisible(), true);

  // 7. Unknown lesson slug recovery
  await page.goto(`${origin}/koza.html?lesson=unknown-slug`);
  await page.locator("#lessonErrorState").waitFor();
  assert.equal(await page.locator("#lessonErrorState").isVisible(), true);
  await page.click("#fallbackLessonOneButton");
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("1."));

  // Verify all sidebar lesson titles are left-aligned along the exact same left edge
  const titleAlignment = await page.evaluate(() => {
    const titles = [...document.querySelectorAll(".koza-lesson-list .koza-lesson-item-title")];
    const lefts = titles.map((el) => Math.round(el.getBoundingClientRect().left));
    const aligns = titles.map((el) => getComputedStyle(el).textAlign);
    return {
      count: titles.length,
      minLeft: Math.min(...lefts),
      maxLeft: Math.max(...lefts),
      allLeftAligned: aligns.every((value) => value === "left" || value === "start"),
    };
  });
  assert.ok(titleAlignment.count >= 12);
  assert.equal(titleAlignment.allLeftAligned, true, "Lesson list titles must be left-aligned");
  assert.ok(
    titleAlignment.maxLeft - titleAlignment.minLeft <= 1,
    `Lesson list titles must share one left edge (got ${titleAlignment.minLeft}..${titleAlignment.maxLeft})`,
  );

  // 8. Interface language switching preserves Japanese & story content
  const langTrigger = page.locator(".study-language > summary");
  await langTrigger.click();
  await page.locator(".study-language").getByRole("button", { name: "Español", exact: true }).click();
  assert.equal(await page.title(), "Lecciones de japonés con historias | NihongoToolkit");
  assert.match(await page.locator("#vocabHeading").textContent(), /Vocabulario/);
  assert.match(await page.locator("#lessonTitle").textContent(), /^1\. Three Scripts/, "Story prose remains intact");

  // 9. Mobile responsive layout check (no horizontal overflow, collapsed drawer & bounded mobile list)
  for (const width of [320, 375, 390]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
      true,
      `No horizontal overflow at ${width}px`,
    );
  }

  // On mobile, curriculum drawer auto-collapses so #lessonArticle is right below a compact bar
  assert.equal(await page.locator("#curriculumDrawer").evaluate((el) => el.open), false);
  const collapsedSidebarHeight = await page.locator(".koza-sidebar").evaluate((el) => el.getBoundingClientRect().height);
  assert.ok(
    collapsedSidebarHeight < 90,
    `Collapsed mobile sidebar should stay compact (got ${Math.round(collapsedSidebarHeight)}px)`,
  );

  // Even when opened on a large stage (N1 · 54 lessons), the mobile list scrolls inside a bounded container
  await page.click('#stageStrip [data-stage-select="n1"]');
  assert.equal(await page.locator("#curriculumDrawer").evaluate((el) => el.open), true);
  const expandedNavBox = await page.locator("#curriculumNav").evaluate((el) => ({
    height: el.getBoundingClientRect().height,
    scrollHeight: el.scrollHeight,
  }));
  assert.ok(
    expandedNavBox.height <= 420 && expandedNavBox.scrollHeight > expandedNavBox.height,
    `Mobile lesson list should scroll internally without pushing #lessonArticle off-screen (got height=${Math.round(expandedNavBox.height)}px, scrollHeight=${Math.round(expandedNavBox.scrollHeight)}px)`,
  );

  // Selecting a lesson on mobile collapses the drawer again
  await page.click('#stageStrip [data-stage-select="zero"]');
  await page.click('[data-lesson-slug="hiragana-part-1"]');
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("2."));
  assert.equal(await page.locator("#curriculumDrawer").evaluate((el) => el.open), false);

  assert.deepEqual(errors, [], "No uncaught page errors");

  // 10. Verify DISABLED_PAGES=koza replaces page cleanly in production build
  tempOut = await mkdtemp(join(tmpdir(), "nihon-koza-disabled-"));
  const prevDisabled = process.env.DISABLED_PAGES;
  try {
    process.env.DISABLED_PAGES = "koza";
    await build({ root, logLevel: "error", build: { outDir: tempOut } });
    const disabledHtml = await readFile(join(tempOut, "koza.html"), "utf8");
    assert.match(disabledHtml, /currently unavailable/);
    assert.doesNotMatch(disabledHtml, /src="\.\/src\/koza\.js"/);
  } finally {
    if (prevDisabled === undefined) delete process.env.DISABLED_PAGES;
    else process.env.DISABLED_PAGES = prevDisabled;
  }

  console.log("Kōza lessons browser checks passed.");
} finally {
  await browser?.close();
  await vite?.close();
  if (tempOut) await rm(tempOut, { recursive: true, force: true });
}
