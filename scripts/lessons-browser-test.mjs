import { toggleTheme } from "./tool-page.mjs";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { build, createServer as createVite } from "vite";
import { chromium } from "playwright";
import { CURRICULUM, loadLessonBySlug } from "../frontend/src/lessons/curriculum.js";
import { lessonConjugationTables } from "../frontend/src/lessons/conjugation-tables.js";
import { CHECKPOINT_GROUPS, CHECKPOINT_INVENTORY } from "../frontend/src/lessons/checkpoint-content.js";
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
  await raw.addInitScript(() => {
    window.__spoken = [];
    window.SpeechSynthesisUtterance = class {
      constructor(text) { this.text = text; }
    };
    Object.defineProperty(window, "speechSynthesis", { value: {
      getVoices: () => [{ lang: "ja-JP", name: "Japanese" }],
      speak: (utterance) => window.__spoken.push(utterance.text),
      cancel: () => {},
    } });
  });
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
  assert.equal(await page.locator("#audioQuickToggle").count(), 0);
  assert.equal(await page.locator("#furiganaQuickToggle").isVisible(), true);
  assert.equal(await page.locator("#romajiQuickToggle").isVisible(), true);
  assert.equal(await page.locator("header .study-toolbar").count(), 0);
  assert.equal(await page.locator("#lessonWrapUpSection").isVisible(), true);
  assert.equal(await page.locator("#wrapUpLanguageNote").isVisible(), false);
  assert.match(await page.locator("#lessonWrapUpText").textContent(), /hiragana.*katakana.*kanji/i);
  assert.equal(await page.locator("#lessonWrapUpSection").evaluate((section) => section.nextElementSibling.id), "lessonVocabSection");
  assert.equal(await page.locator('#lessonToc [href="#lessonWrapUpSection"]').count(), 1);
  assert.equal(await page.locator("#lessonTakeawaySection").isVisible(), true);
  await page.locator('#lessonToc [href="#lessonWrapUpSection"]').click();
  assert.equal(await page.locator("#wrapUpHeading").evaluate((heading) => document.activeElement === heading), true);
  await page.locator("#lessonChecksSection").scrollIntoViewIfNeeded();
  const readingBar = await page.locator(".study-toolbar").boundingBox();
  assert.ok(readingBar.y >= 0 && readingBar.y + readingBar.height <= 900, "Reading controls remain visible in a long lesson");

  await page.click("#helpButton");
  assert.equal(await page.locator("#helpDialog[open]").count(), 1);
  assert.match(await page.locator("#helpDialog").textContent(), /15-minute|lecciones ordenadas|lições ordenadas/i);
  await page.click("#helpDialog summary");
  assert.equal(await page.locator("#helpDialog .help-steps li").count(), 4);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#helpDialog[open]").count(), 0);

  // 3. Manual audio, live reading controls and palette
  await page.evaluate(async () => {
    const controls = await import("/src/study-controls.js");
    controls.setStudyPreferences({ audio: false });
  });
  assert.deepEqual(await page.evaluate(() => window.__spoken), []);
  const lessonAudio = page.locator("#lessonSections .study-audio").first();
  assert.equal(await lessonAudio.isVisible(), true);
  const spokenLesson = await lessonAudio.getAttribute("data-study-speak");
  await lessonAudio.click();
  assert.deepEqual(await page.evaluate(() => window.__spoken), [spokenLesson]);
  assert.equal(await page.evaluate(async () => (await import("/src/study-controls.js")).getStudyPreferences().audio), false);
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
  await toggleTheme(page);
  const toggledTheme = await page.getAttribute("html", "data-theme");
  assert.notEqual(toggledTheme, initialTheme);

  // 4. Reader options, translation reveal toggles, and dependent gloss availability
  await page.click("#readerOptionsPanel > summary");
  assert.equal(await page.locator("#readerSettingsBody .settings-section").count(), 2);
  assert.equal(await page.locator("#readerSettingsBody .font-field .font-picker .font-chip").count(), 4);
  assert.equal(await page.locator("#readerSettingsBody .font-field #showTranslationsToggle").count(), 0);
  assert.equal(await page.locator("#readerSettingsBody .font-field #literalGlossToggle").count(), 0);
  for (const [width, columns] of [[1280, 4], [768, 2], [320, 1]]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.locator("#lessonWrapUpSection").evaluate((section) => section.scrollWidth <= section.clientWidth + 1), true);
    const layout = await page.locator("#readerSettingsBody .font-picker").evaluate((grid) => {
      const rect = grid.getBoundingClientRect();
      const cards = [...grid.querySelectorAll(".font-chip")].map((card) => card.getBoundingClientRect());
      return {
        columns: getComputedStyle(grid).gridTemplateColumns.split(" ").length,
        fits: cards.every((card) => card.left >= rect.left - 1 && card.right <= rect.right + 1),
      };
    });
    assert.equal(layout.columns, columns, `${width}px font columns`);
    assert.equal(layout.fits, true, `${width}px font cards fit their group`);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('.font-picker [data-value="Sawarabi Mincho"]').click();
  await page.locator('.font-picker [data-value="Noto Sans JP"]').click();
  assert.equal(await page.inputValue("#fontChoice"), "Sawarabi Mincho");
  assert.equal(await page.getAttribute("html", "data-japanese-font"), "Sawarabi Mincho");
  await page.locator('.font-picker [data-value="Noto Sans JP"]').click();
  await page.locator('.font-picker [data-value="Sawarabi Mincho"]').click();
  assert.equal(await page.inputValue("#fontChoice"), "Noto Sans JP");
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
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const groups = await page.locator(".koza-check-choices").evaluateAll((elements) =>
      elements.map((group) => [...group.querySelectorAll(".koza-choice-btn")].map((button) => {
        const { top, bottom, left, right, width } = button.getBoundingClientRect();
        return { top, bottom, left, right, width };
      })),
    );
    assert.equal(groups.length, 4);
    for (const choices of groups) {
      assert.equal(choices.length, 4);
      assert.ok(choices.every((choice) => choice.width > 0 && choice.left >= 0 && choice.right <= width));
      for (let i = 1; i < choices.length; i++) {
        assert.ok(choices[i].top >= choices[i - 1].bottom, `Choices stack vertically at ${width}px`);
        assert.ok(Math.abs(choices[i].left - choices[0].left) < 1, `Choices align at ${width}px`);
      }
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 });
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
  assert.match(await page.locator("#lessonWrapUpText").textContent(), /し.*ち.*つ/);

  const kanaCheck = page.locator('[data-check-id="hk1-q1"]');
  assert.match(await kanaCheck.locator(".koza-check-prompt").textContent(), /Which three syllables/);
  const kanaChoices = await kanaCheck.locator(".koza-choice-btn").allTextContents();
  assert.equal(kanaChoices.length, 4);
  for (const choice of kanaChoices) assert.equal((choice.match(/[ぁ-ん]/g) || []).length, 3);
  await kanaCheck.locator('[data-choice-index="0"]').click();
  assert.match(await kanaCheck.locator(".koza-check-feedback").textContent(), /Not quite/);
  await kanaCheck.locator('[data-choice-index="1"]').click();
  assert.match(await kanaCheck.locator(".koza-check-feedback").textContent(), /Spot on!/);
  await page.click("#resetChecksButton");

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
  assert.match(await page.locator("#lessonWrapUpText").textContent(), /ませんでした/);
  assert.equal(await page.locator("#nextLessonButton").isVisible(), true);
  assert.equal(await page.locator("#prevLessonButton").isVisible(), true);
  const politeTable = page.locator("#section-four-masu-tenses .koza-conjugation");
  assert.equal(await politeTable.locator("tbody tr").count(), 5);
  assert.equal(await politeTable.locator('tbody tr:first-child [data-study-speak="食べます"]').count(), 1);
  assert.equal(await politeTable.locator(".study-romaji").first().isVisible(), true);
  assert.equal(await politeTable.locator("rt").first().isVisible(), true);
  await page.click("#furiganaQuickToggle");
  assert.equal(await politeTable.locator("rt").first().isVisible(), false);
  await page.click("#furiganaQuickToggle");
  assert.equal(await politeTable.locator(".study-audio").first().isVisible(), true);
  const formAudio = politeTable.locator(".study-audio").first();
  const spokenBeforeForm = await page.evaluate(() => [...window.__spoken]);
  await formAudio.focus();
  await page.keyboard.press("Enter");
  assert.deepEqual(await page.evaluate(() => window.__spoken), [...spokenBeforeForm, await formAudio.getAttribute("data-study-speak")]);
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const showRomaji of [true, false]) {
      if ((await page.getAttribute("html", "data-study-romaji")) !== String(showRomaji)) await page.click("#romajiQuickToggle");
      const forms = await politeTable.locator(".koza-conjugation-form").evaluateAll((elements) => elements.map((element) => {
        const cell = element.closest("td").getBoundingClientRect();
        const text = element.querySelector(".study-japanese").getBoundingClientRect().toJSON();
        const button = element.querySelector(".study-audio").getBoundingClientRect().toJSON();
        return { cellLeft: cell.left, cellRight: cell.right, text, button };
      }));
      for (const { cellLeft, cellRight, text, button } of forms) {
        assert.ok(text.left >= cellLeft && button.right <= cellRight, `${width}px conjugation fits its cell`);
        assert.ok(button.left >= text.right && button.top < text.bottom && button.bottom > text.top, `${width}px conjugation audio stays beside its text`);
        assert.ok(button.width >= 44 && button.height >= 44, "Conjugation audio remains touch-friendly");
      }
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.click("#romajiQuickToggle");
  for (const palette of ["sakura", "sumi"]) {
    if (!(await page.locator(".study-palette").evaluate((el) => el.open))) await page.click(".study-palette > summary");
    await page.click(`[data-palette="${palette}"]`);
    for (const theme of ["light", "dark"]) {
      if ((await page.getAttribute("html", "data-theme")) !== theme) await toggleTheme(page);
      const contrast = await politeTable.locator("thead th").first().evaluate((el) => {
        const style = getComputedStyle(el);
        const luminance = (color) => {
          const channels = color.match(/[\d.]+/g).slice(0, 3).map((value) => Number(value) / 255);
          const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
          return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
        };
        const values = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
        return (values[0] + 0.05) / (values[1] + 0.05);
      });
      assert.ok(contrast >= 4.5, `${palette} ${theme} table heading contrast: ${contrast}`);
    }
  }
  await page.setViewportSize({ width: 320, height: 900 });
  const tableScroll = politeTable.locator(".koza-conjugation-scroll");
  assert.equal(await politeTable.locator(".koza-conjugation-hint").isVisible(), true);
  assert.equal(await tableScroll.evaluate((el) => el.scrollWidth > el.clientWidth), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  await tableScroll.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForFunction(() => document.querySelector("#section-four-masu-tenses .koza-conjugation-scroll").scrollLeft > 0);
  await page.setViewportSize({ width: 1280, height: 900 });

  // Search across all lessons for keigo and open published N2 Lesson 113
  await page.fill("#lessonSearchInput", "keigo");
  assert.ok((await page.locator("#curriculumNav .koza-lesson-item-btn").count()) >= 4);
  await page.click('[data-lesson-slug="surviving-conference-room-keigo"]');
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("113."));
  assert.equal(await page.locator("#lessonArticle").isVisible(), true);
  assert.match(await page.locator("#lessonTitle").textContent(), /^113\. Surviving the Conference Room/);
  assert.match(await page.locator("#lessonWrapUpText").textContent(), /丁寧語.*尊敬語.*謙譲語/);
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
  assert.equal(await page.locator("#lessonWrapUpSection").isVisible(), true);
  assert.match(await page.locator("#lessonWrapUpText").textContent(), /register/i);
  assert.equal(await page.locator('#lessonToc [href="#lessonWrapUpSection"]').count(), 1);
  assert.equal(await page.locator("#nextLessonButton").isVisible(), true);
  assert.match(await page.locator("#nextLessonLabel").textContent(), /Vocabulary/);
  assert.equal(await page.locator("#prevLessonButton").isVisible(), true);
  const finaleCallout = page.locator("#lessonSections .koza-callout").last();
  assert.equal(await finaleCallout.locator(".koza-callout-title").textContent(), "Series Finale Milestone: 210 / 210 Complete!");
  assert.deepEqual(await finaleCallout.locator("ul.koza-text-list > li").allTextContents(), [
    "Stage 1 (Zero): 12 / 12 · Stage 2 (N5): 28 / 28 · Stage 3 (N4): 34 / 34",
    "Stage 4 (N3): 38 / 38 · Stage 5 (N2): 44 / 44 · Stage 6 (N1): 54 / 54",
    "Next step: Pick up a real Japanese book, cue up a podcast, and live in the language!",
  ]);

  // Verify every N4 through N1 lesson banner.
  for (const lesson of [
    { number: 41, slug: "casual-speech-without-dueling-boss", src: "/koza-scenes/l041-casual-breakroom.webp" },
    { number: 42, slug: "casual-questions-and-wondering", src: "/koza-scenes/l042-yakitori-wondering.webp" },
    { number: 43, slug: "sentences-inside-sentences", src: "/koza-scenes/l043-ramen-closed.webp" },
    { number: 44, slug: "called-named-to-iu", src: "/koza-scenes/l044-festival-takoyaki.webp" },
    { number: 45, slug: "noun-modifiers-relative-clauses", src: "/koza-scenes/l045-umbrella-lostfound.webp" },
    { number: 46, slug: "potential-verbs-can-do", src: "/koza-scenes/l046-cooking-tamagoyaki.webp" },
    { number: 47, slug: "easy-hard-yasui-nikui-zurai", src: "/koza-scenes/l047-fountain-pens.webp" },
    { number: 48, slug: "umbrellas-favors-social-gravity", src: "/koza-scenes/l048-rain-umbrellas.webp" },
    { number: 49, slug: "asking-favors-te-hoshii", src: "/koza-scenes/l049-moving-day-favors.webp" },
    { number: 50, slug: "conditionals-to-and-ba", src: "/koza-scenes/l050-corn-soup-conditionals.webp" },
    { number: 51, slug: "conditionals-tara-and-nara", src: "/koza-scenes/l051-tara-nara-platform.webp" },
    { number: 52, slug: "even-if-temo-noni", src: "/koza-scenes/l052-soldout-tart.webp" },
    { number: 53, slug: "volitional-and-plans", src: "/koza-scenes/l053-takao-map.webp" },
    { number: 54, slug: "trying-prepping-regret", src: "/koza-scenes/l054-charred-bread.webp" },
    { number: 55, slug: "transitive-intransitive-teapot", src: "/koza-scenes/l055-broken-teapot.webp" },
    { number: 56, slug: "making-changes-and-mama", src: "/koza-scenes/l056-lamp-left-on.webp" },
    { number: 57, slug: "gradual-shifts-te-kuru-iku", src: "/koza-scenes/l057-morning-jog.webp" },
    { number: 58, slug: "decisions-koto-ni-suru-naru-n4", src: "/koza-scenes/l058-lease-hanko.webp" },
    { number: 59, slug: "starting-continuing-finishing", src: "/koza-scenes/l059-rain-burst.webp" },
    { number: 60, slug: "timing-tokoro-bakari-madeni", src: "/koza-scenes/l060-post-office-deadline.webp" },
    { number: 61, slug: "while-during-aida-okini", src: "/koza-scenes/l061-train-intervals.webp" },
    { number: 62, slug: "purpose-and-necessity", src: "/koza-scenes/l062-library-necessity.webp" },
    { number: 63, slug: "commands-nasai-and-na", src: "/koza-scenes/l063-exam-commands.webp" },
    { number: 64, slug: "possibility-certainty-hazu", src: "/koza-scenes/l064-office-inbox.webp" },
    { number: 65, slug: "two-faces-of-souda", src: "/koza-scenes/l065-melon-pan-soudah.webp" },
    { number: 66, slug: "seems-like-youda-mitai-rashii", src: "/koza-scenes/l066-rain-report-evidence.webp" },
    { number: 67, slug: "senses-noticing-and-garu", src: "/koza-scenes/l067-sensory-coffee.webp" },
    { number: 68, slug: "stacking-reasons-shi-toka", src: "/koza-scenes/l068-bookshop-cafe.webp" },
    { number: 69, slug: "limits-and-nuanced-adverbs", src: "/koza-scenes/l069-ramen-bus-stop.webp" },
    { number: 70, slug: "expressive-adverbs-yatto-sasuga", src: "/koza-scenes/l070-passed-exam.webp" },
    { number: 71, slug: "passive-voice-n4", src: "/koza-scenes/l071-rain-passive.webp" },
    { number: 72, slug: "causative-and-causative-passive-n4", src: "/koza-scenes/l072-bbq-causative.webp" },
    { number: 73, slug: "first-steps-honorific-keigo", src: "/koza-scenes/l073-honorific-client.webp" },
    { number: 74, slug: "first-steps-humble-keigo", src: "/koza-scenes/l074-ryokan-humble-keigo.webp" },
    { number: 75, slug: "speaking-of-and-defining-n3", src: "/koza-scenes/l075-autumn-sweets.webp" },
    { number: 76, slug: "summarizing-tsumari-sunawachi", src: "/koza-scenes/l076-meeting-recap.webp" },
    { number: 77, slug: "should-and-regret-beki-baii", src: "/koza-scenes/l077-baseball-jacket.webp" },
    { number: 78, slug: "wishes-and-effort-toii-youtosuru", src: "/koza-scenes/l078-mochi-vet-carrier.webp" },
    { number: 79, slug: "rules-and-prerequisites-n3", src: "/koza-scenes/l079-sento-rules.webp" },
    { number: 80, slug: "no-choice-no-point-n3", src: "/koza-scenes/l080-last-train.webp" },
    { number: 81, slug: "it-doesnt-matter-and-tesumu", src: "/koza-scenes/l081-spilled-coffee.webp" },
    { number: 82, slug: "without-doing-zuni-irarenai", src: "/koza-scenes/l082-taiyaki-temptation.webp" },
    { number: 83, slug: "expectations-logic-wake-hazu", src: "/koza-scenes/l083-crowded-cafe.webp" },
    { number: 84, slug: "not-necessarily-and-limits-n3", src: "/koza-scenes/l084-umbrella-comparison.webp" },
    { number: 85, slug: "never-rarely-and-masaka", src: "/koza-scenes/l085-office-rumor.webp" },
    { number: 86, slug: "certainty-and-gut-feelings-n3", src: "/koza-scenes/l086-locked-cafe.webp" },
    { number: 87, slug: "cause-okage-sei-kotokara", src: "/koza-scenes/l087-presentation-notes.webp" },
    { number: 88, slug: "purpose-tame-youni-niwa", src: "/koza-scenes/l088-bookshop-study.webp" },
    { number: 89, slug: "so-much-that-amari-kekka", src: "/koza-scenes/l089-nervous-toast.webp" },
    { number: 90, slug: "timing-uchini-saichuu-tochuu", src: "/koza-scenes/l090-morning-toast.webp" },
    { number: 91, slug: "instant-totan-tehajimete", src: "/koza-scenes/l091-sudden-shower.webp" },
    { number: 92, slug: "frequency-tabi-goto-tsuide", src: "/koza-scenes/l092-errands-letter.webp" },
    { number: 93, slug: "proportion-ba-hodo-tsurete", src: "/koza-scenes/l093-rooftop-stairs.webp" },
    { number: 94, slug: "hypotheticals-toshitara-saeba", src: "/koza-scenes/l094-coffee-travel-dreams.webp" },
    { number: 95, slug: "no-matter-what-temo-tatte", src: "/koza-scenes/l095-missing-pass.webp" },
    { number: 96, slug: "contrast-warini-kuseni-nishitewa", src: "/koza-scenes/l096-curry-counter.webp" },
    { number: 97, slug: "contrast-tokoroga-toittemo", src: "/koza-scenes/l097-ramen-feast.webp" },
    { number: 98, slug: "alternatives-kawarini-mushiro", src: "/koza-scenes/l098-covering-shift.webp" },
    { number: 99, slug: "escalation-dakedenaku-mochiron", src: "/koza-scenes/l099-cafe-tour.webp" },
    { number: 100, slug: "extent-hodo-kurai-kurabete", src: "/koza-scenes/l100-curry-laughter.webp" },
    { number: 101, slug: "scope-koso-kiri-seizei", src: "/koza-scenes/l101-books-and-budget.webp" },
    { number: 102, slug: "framing-nitsuite-nitotte-taishite", src: "/koza-scenes/l102-remote-work.webp" },
    { number: 103, slug: "sources-niyoruto-niyotte-tsujite", src: "/koza-scenes/l103-coffee-magazine.webp" },
    { number: 104, slug: "focus-chuushin-hajime-betsu", src: "/koza-scenes/l104-kichijoji-guide.webp" },
    { number: 105, slug: "manner-toorini-komete-furi", src: "/koza-scenes/l105-origami-workshop.webp" },
    { number: 106, slug: "tendencies-darake-gachi-ppoi", src: "/koza-scenes/l106-muddy-hike.webp" },
    { number: 107, slug: "suitability-muke-muki-ppanashi", src: "/koza-scenes/l107-bookstore-choice.webp" },
    { number: 108, slug: "compound-verbs-part-1", src: "/koza-scenes/l108-jumbo-ramen.webp" },
    { number: 109, slug: "compound-verbs-part-2", src: "/koza-scenes/l109-rainy-novel.webp" },
    { number: 110, slug: "intent-wazato-wazawaza-tsui", src: "/koza-scenes/l110-mochi-pen.webp" },
    { number: 111, slug: "spoken-nuance-tamono-kke", src: "/koza-scenes/l111-photo-album.webp" },
    { number: 112, slug: "vagueness-nanka-ittai-nakanaka", src: "/koza-scenes/l112-n3-celebration.webp" },
    { number: 113, slug: "surviving-conference-room-keigo", src: "/koza-scenes/l113-conference-rehearsal.webp" },
    { number: 114, slug: "respectful-humble-baito-keigo", src: "/koza-scenes/l114-keigo-coffee.webp" },
    { number: 115, slug: "cushion-words-business-emails", src: "/koza-scenes/l115-client-email.webp" },
    { number: 116, slug: "classic-negatives-zaru-o-enai", src: "/koza-scenes/l116-elevator-notice.webp" },
    { number: 117, slug: "will-not-and-cannot-afford-n2", src: "/koza-scenes/l117-taxi-or-walk.webp" },
    { number: 118, slug: "cant-help-it-naranai-tamaranai", src: "/koza-scenes/l118-exam-results.webp" },
    { number: 119, slug: "getting-by-without-n2", src: "/koza-scenes/l119-printer-jam.webp" },
    { number: 120, slug: "possible-impossible-eru-kkonai", src: "/koza-scenes/l120-train-delay.webp" },
    { number: 121, slug: "strong-negatives-mattaku-rokuni", src: "/koza-scenes/l121-flat-pack-shelf.webp" },
    { number: 122, slug: "merely-and-far-from-dokoroka", src: "/koza-scenes/l122-office-deadlines.webp" },
    { number: 123, slug: "mono-family-part-1", src: "/koza-scenes/l123-late-night-wisdom.webp" },
    { number: 124, slug: "mono-family-part-2", src: "/koza-scenes/l124-spicy-ramen.webp" },
    { number: 125, slug: "koto-family-n2", src: "/koza-scenes/l125-window-seat.webp" },
    { number: 126, slug: "certainty-and-natural-touzen", src: "/koza-scenes/l126-dead-phone.webp" },
    { number: 127, slug: "judging-from-kara-miruto", src: "/koza-scenes/l127-bakery-queue.webp" },
    { number: 128, slug: "perspective-nishitara-jou", src: "/koza-scenes/l128-remote-work-policy.webp" },
    { number: 129, slug: "apparently-and-fear-osore", src: "/koza-scenes/l129-typhoon-forecast.webp" },
    { number: 130, slug: "precisely-because-dakeni", src: "/koza-scenes/l130-anniversary-coffee.webp" },
    { number: 131, slug: "worth-it-kai-sekkaku-semete", src: "/koza-scenes/l131-takao-sunrise.webp" },
    { number: 132, slug: "now-that-ijouwa-karaniwa", src: "/koza-scenes/l132-half-marathon.webp" },
    { number: 133, slug: "unless-and-bad-if-n2", src: "/koza-scenes/l133-late-night-debugging.webp" },
    { number: 134, slug: "whether-or-nishiro-toshitemo", src: "/koza-scenes/l134-picnic-backup.webp" },
    { number: 135, slug: "regardless-and-excluding-n2", src: "/koza-scenes/l135-art-contest.webp" },
    { number: 136, slug: "kagiru-family-n2", src: "/koza-scenes/l136-forgotten-umbrella.webp" },
    { number: 137, slug: "just-because-and-tedemo", src: "/koza-scenes/l137-figurine-or-dinner.webp" },
    { number: 138, slug: "on-the-other-hand-hanmen", src: "/koza-scenes/l138-apartment-listings.webp" },
    { number: 139, slug: "not-only-formal-bakari-ka", src: "/koza-scenes/l139-cafe-review.webp" },
    { number: 140, slug: "moreover-and-on-top-of-that", src: "/koza-scenes/l140-mismatched-shoes.webp" },
    { number: 141, slug: "formal-framing-n2", src: "/koza-scenes/l141-park-redevelopment.webp" },
    { number: 142, slug: "depending-on-oujite-shidai", src: "/koza-scenes/l142-seasonal-roast.webp" },
    { number: 143, slug: "occasion-and-span-saishite", src: "/koza-scenes/l143-festival-invitation.webp" },
    { number: 144, slug: "turning-points-kikkake-ageku", src: "/koza-scenes/l144-neighborhood-memories.webp" },
    { number: 145, slug: "cause-bakarini-seika-nitsuki", src: "/koza-scenes/l145-missed-flight.webp" },
    { number: 146, slug: "trends-tomonatte-tsutsuaru", src: "/koza-scenes/l146-changing-kichijoji.webp" },
    { number: 147, slug: "no-sooner-than-n2", src: "/koza-scenes/l147-station-cloudburst.webp" },
    { number: 148, slug: "timing-tokorodatta-teirai", src: "/koza-scenes/l148-coffee-tray.webp" },
    { number: 149, slug: "time-adverbs-tokkuni-iyoiyo", src: "/koza-scenes/l149-last-train-festival.webp" },
    { number: 150, slug: "degree-ijouni-wazukani-yohodo", src: "/koza-scenes/l150-difficult-hike.webp" },
    { number: 151, slug: "stance-ichiou-douse-hatashite", src: "/koza-scenes/l151-launch-day.webp" },
    { number: 152, slug: "discourse-yousuruni-chinamini", src: "/koza-scenes/l152-meeting-wrap-up.webp" },
    { number: 153, slug: "listing-oyobi-aruiwa-yarayara", src: "/koza-scenes/l153-moving-contract.webp" },
    { number: 154, slug: "written-conjunctions-news", src: "/koza-scenes/l154-train-newspaper.webp" },
    { number: 155, slug: "onomatopoeia-mimetic-precision", src: "/koza-scenes/l155-rainy-park.webp" },
    { number: 156, slug: "pragmatics-indirectness-irony", src: "/koza-scenes/l156-neighbor-guitar.webp" },
    { number: 157, slug: "classical-prohibitions-bekarazu", src: "/koza-scenes/l157-park-plaque.webp" },
    { number: 158, slug: "beku-and-ngatameni-n1", src: "/koza-scenes/l158-roaster-biography.webp" },
    { number: 159, slug: "irresistible-emotion-kinjienai", src: "/koza-scenes/l159-farewell-speech.webp" },
    { number: 160, slug: "cannot-leave-undone-okanai", src: "/koza-scenes/l160-production-bug.webp" },
    { number: 161, slug: "forced-by-fate-yoginaku", src: "/koza-scenes/l161-typhoon-bento.webp" },
    { number: 162, slug: "not-even-dani-sura-taritomo", src: "/koza-scenes/l162-deadline-war-room.webp" },
    { number: 163, slug: "indispensable-nakushitewa", src: "/koza-scenes/l163-cafe-anniversary.webp" },
    { number: 164, slug: "no-way-to-subeganai", src: "/koza-scenes/l164-locked-out.webp" },
    { number: 165, slug: "no-need-mademonai-ataranai", src: "/koza-scenes/l165-intern-reassurance.webp" },
    { number: 166, slug: "worthy-of-nitaru-niatai", src: "/koza-scenes/l166-ramen-review.webp" },
    { number: 167, slug: "hedged-possibility-n1", src: "/koza-scenes/l167-strategy-debate.webp" },
    { number: 168, slug: "emphatic-denial-yashinai", src: "/koza-scenes/l168-park-jog.webp" },
    { number: 169, slug: "rhetorical-certainty-n1", src: "/koza-scenes/l169-late-coworker.webp" },
    { number: 170, slug: "utmost-extremes-kiwamaru", src: "/koza-scenes/l170-design-award.webp" },
    { number: 171, slug: "intensifiers-konouenai", src: "/koza-scenes/l171-fuji-sunrise.webp" },
    { number: 172, slug: "unique-and-unmatched-naradewa", src: "/koza-scenes/l172-autumn-street-fair.webp" },
    { number: 173, slug: "universal-concession-deare", src: "/koza-scenes/l173-museum-charter.webp" },
    { number: 174, slug: "no-matter-youga-youto", src: "/koza-scenes/l174-park-concert.webp" },
    { number: 175, slug: "formal-concession-towaie", src: "/koza-scenes/l175-chilly-spring.webp" },
    { number: 176, slug: "partial-concession-kosoare", src: "/koza-scenes/l176-neighborhood-bistro.webp" },
    { number: 177, slug: "defiance-oyosoni-oshite", src: "/koza-scenes/l177-marathon-finish.webp" },
    { number: 178, slug: "setting-aside-sateoki", src: "/koza-scenes/l178-jigsaw-dinner.webp" },
    { number: 179, slug: "striking-contrasts-hikikae", src: "/koza-scenes/l179-crowded-train.webp" },
    { number: 180, slug: "instant-triggers-yainaya", src: "/koza-scenes/l180-mochi-tuna.webp" },
    { number: 181, slug: "unintended-triggers-sobakara", src: "/koza-scenes/l181-kanji-flashcards.webp" },
    { number: 182, slug: "milestones-osakaini-kawakiri", src: "/koza-scenes/l182-retired-mug.webp" },
    { number: 183, slug: "time-frames-ohikaete-katsute", src: "/koza-scenes/l183-riverside-exam.webp" },
    { number: 184, slug: "dual-actions-katawara-gatera", src: "/koza-scenes/l184-roaster-essay.webp" },
    { number: 185, slug: "point-of-no-return-tarasaigo", src: "/koza-scenes/l185-birthday-secret.webp" },
    { number: 186, slug: "thresholds-tonaruto-toareba", src: "/koza-scenes/l186-hokkaido-trip.webp" },
    { number: 187, slug: "depending-on-ikan-n1", src: "/koza-scenes/l187-festival-notice.webp" },
    { number: 188, slug: "formal-cause-yueni-toatte", src: "/koza-scenes/l188-sold-out-bakery.webp" },
    { number: 189, slug: "pretexts-and-layered-causes", src: "/koza-scenes/l189-kyoto-ramen-stamps.webp" },
    { number: 190, slug: "appearances-and-regret-temae", src: "/koza-scenes/l190-ten-kilometer-boast.webp" },
    { number: 191, slug: "legal-and-policy-framing-n1", src: "/koza-scenes/l191-policy-proposal.webp" },
    { number: 192, slug: "itaru-family-n1", src: "/koza-scenes/l192-bookstore-revival.webp" },
    { number: 193, slug: "status-and-means-omotte", src: "/koza-scenes/l193-awards-ceremony.webp" },
    { number: 194, slug: "formal-assumptions-monotosuru", src: "/koza-scenes/l194-contract-and-news.webp" },
    { number: 195, slug: "escalation-waoroka-todomarazu", src: "/koza-scenes/l195-busy-week.webp" },
    { number: 196, slug: "totality-kotogotoku-mamire", src: "/koza-scenes/l196-festival-takoyaki.webp" },
    { number: 197, slug: "vivid-similes-nbakarini", src: "/koza-scenes/l197-mochi-fridge.webp" },
    { number: 198, slug: "seeming-suffixes-biru-buru", src: "/koza-scenes/l198-antique-cafe.webp" },
    { number: 199, slug: "action-suffixes-makuru-sokonau", src: "/koza-scenes/l199-gyoza-feast.webp" },
    { number: 200, slug: "paired-patterns-toii-tsutsu", src: "/koza-scenes/l200-lesson-200-coffee.webp" },
    { number: 201, slug: "complaining-lists-danodano", src: "/koza-scenes/l201-izakaya-unwind.webp" },
    { number: 202, slug: "hedging-kainaka-oyoso", src: "/koza-scenes/l202-neon-sculpture.webp" },
    { number: 203, slug: "measure-narini-nami-karaaru", src: "/koza-scenes/l203-ancient-cedar.webp" },
    { number: 204, slug: "stance-adverbs-aete-annojou", src: "/koza-scenes/l204-chefs-special.webp" },
    { number: 205, slug: "nuance-adverbs-tomonaku-nanishiro", src: "/koza-scenes/l205-evening-train.webp" },
    { number: 206, slug: "wrapup-toiuwakeda-towa", src: "/koza-scenes/l206-coffee-secret.webp" },
    { number: 207, slug: "expressive-endings-sa-wa-zo", src: "/koza-scenes/l207-novel-aloud.webp" },
    { number: 208, slug: "yojijukugo-metaphorical-verbs", src: "/koza-scenes/l208-launch-reflection.webp" },
    { number: 209, slug: "reading-essays-fiction-n1", src: "/koza-scenes/l209-park-essays.webp" },
    { number: 210, slug: "last-pour-kissaten-kohaku", src: "/koza-scenes/l210-last-pour.webp" },
  ]) {
    await page.goto(`${origin}/koza.html?lesson=${lesson.slug}`);
    await page.waitForFunction(
      (expectedTitle) => document.getElementById("lessonTitle")?.textContent?.startsWith(expectedTitle),
      `${lesson.number}.`,
    );
    await page.locator("#lessonHook .koza-hero-banner img").scrollIntoViewIfNeeded();
    await page.waitForFunction((expectedSrc) => {
      const img = document.querySelector("#lessonHook .koza-hero-banner img");
      return img instanceof HTMLImageElement && img.getAttribute("src") === expectedSrc && img.complete && img.naturalWidth > 0;
    }, lesson.src);
  }

  // Reviews are unnumbered curriculum entries and preserve lesson navigation.
  await page.goto(`${origin}/koza.html?lesson=hiragana-part-2`);
  await page.locator("#nextLessonLabel").waitFor();
  await page.click("#nextLessonButton");
  await page.waitForURL(/checkpoint=1-3-study/);
  await page.click('[data-checkpoint-go="1-3-quiz"]');
  await page.waitForURL(/checkpoint=1-3-quiz/);
  assert.match(await page.locator('[data-checkpoint-question="vocabulary"] .koza-check-prompt').textContent(), /love/i);
  await page.locator("#lessonCheckpoint [data-checkpoint-lesson]").last().click();
  await page.waitForURL(/lesson=/);
  await page.goto(`${origin}/koza.html?lesson=hiragana-part-1`);
  await page.locator("#lessonSections .koza-pitfall").first().waitFor();
  assert.equal(await page.locator("#lessonSections .koza-pitfall").first().locator("[data-study-speak]").count(), 0);
  let failCheckpoint = true;
  let emptyCheckpoint = false;
  let slowCheckpoint = false;
  let unblockCheckpoint;
  let notifyCheckpoint;
  await raw.route("**/api/kanji/bulk?*", async (route) => {
    if (slowCheckpoint) {
      notifyCheckpoint();
      await new Promise((resolve) => { unblockCheckpoint = resolve; });
    }
    if (failCheckpoint) {
      await route.fulfill({ status: 503, json: { error: "Unavailable" } });
      return;
    }
    const characters = new URL(route.request().url()).searchParams.getAll("character");
    const known = {
      "食": { meanings: ["eat", "food"], on_readings: ["ショク", "ジキ"], kun_readings: ["く.う", "く.らう", "た.べる", "は.む"] },
      "飲": { meanings: ["drink"], on_readings: ["イン", "オン"], kun_readings: ["の.む", "-の.み"] },
      "行": { meanings: ["go"], on_readings: ["コウ", "ギョウ", "アン"], kun_readings: ["い.く", "ゆ.く", "-ゆ.き", "-ゆき", "-い.き", "-いき", "おこな.う"] },
    };
    await route.fulfill({ json: { items: emptyCheckpoint ? [] : characters.map((kanji) => ({
      kanji, ...(known[kanji] || { meanings: ["test meaning"], on_readings: ["オン"], kun_readings: ["よ.む"] }),
    })) } });
  });
  await page.goto(`${origin}/koza.html?lesson=polite-verbs-refusing-karaoke`);
  await page.locator('[data-checkpoint-entry="13-14-study"]').waitFor();
  await page.evaluate(async () => (await import("/src/study-controls.js")).setStudyPreferences({ audio: false }));
  assert.deepEqual(await page.evaluate(() => window.__spoken), []);
  assert.equal(await page.locator("#lessonCheckpoint").isVisible(), false);
  assert.equal(await page.locator("#curriculumNav .koza-lesson-item-btn").count(), 28);
  const studyEntry = page.locator('[data-checkpoint-entry="13-14-study"]');
  const quizEntry = page.locator('[data-checkpoint-entry="13-14-quiz"]');
  const readingEntry = page.locator('[data-checkpoint-entry="13-14-reading"]');
  for (const palette of ["sakura", "sumi"]) {
    if (!(await page.locator(".study-palette").evaluate((el) => el.open))) await page.click(".study-palette > summary");
    await page.click(`[data-palette="${palette}"]`);
    for (const theme of ["light", "dark"]) {
      if ((await page.getAttribute("html", "data-theme")) !== theme) await toggleTheme(page);
      await page.waitForTimeout(200);
      assert.notEqual(await studyEntry.evaluate((el) => getComputedStyle(el).backgroundColor), await quizEntry.evaluate((el) => getComputedStyle(el).backgroundColor), `${palette} ${theme} review types use distinct colors`);
      assert.notEqual(await readingEntry.evaluate((el) => getComputedStyle(el).backgroundColor), await quizEntry.evaluate((el) => getComputedStyle(el).backgroundColor));
      assert.notEqual(await readingEntry.evaluate((el) => getComputedStyle(el).backgroundColor), await studyEntry.evaluate((el) => getComputedStyle(el).backgroundColor));
    }
  }
  await studyEntry.focus();
  await page.keyboard.press("Enter");
  await page.locator("#lessonCheckpoint [role=alert]").waitFor();
  assert.match(page.url(), /checkpoint=13-14-study/);
  failCheckpoint = false;
  emptyCheckpoint = true;
  await page.click("#lessonCheckpoint [data-checkpoint-retry]");
  await page.locator("#lessonCheckpoint [role=alert]").waitFor();
  assert.match(await page.locator("#lessonCheckpoint [role=alert]").textContent(), /could not be loaded/i);
  emptyCheckpoint = false;
  await page.click("#lessonCheckpoint [data-checkpoint-retry]");
  await page.locator("#lessonCheckpoint .koza-vocab-card").first().waitFor();
  assert.match(await page.locator("#lessonCheckpoint").textContent(), /to eat/);
  assert.match(await page.locator("#lessonCheckpoint").textContent(), /not character histories/);
  assert.ok(await page.locator("#lessonCheckpoint [data-study-speak]").count() > 0);
  const memoryCards = page.locator("#lessonCheckpoint .koza-section").filter({ has: page.getByRole("heading", { name: "Kanji memory cues" }) });
  for (const width of [1280, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const showRomaji of [true, false]) {
      if ((await page.getAttribute("html", "data-study-romaji")) !== String(showRomaji)) await page.click("#romajiQuickToggle");
      const layout = await memoryCards.locator(".koza-vocab-card").evaluateAll((cards) => cards.map((card) => ({
        paragraphs: [...card.querySelectorAll("p")].map((p) => getComputedStyle(p).textAlign),
        sections: [...card.querySelectorAll(".koza-memory-readings, .koza-memory-readings + p")].map((section) => ({
          gap: section.querySelector("strong").getBoundingClientRect().top - section.previousElementSibling.getBoundingClientRect().bottom,
          borderWidth: parseFloat(getComputedStyle(section).borderTopWidth),
          borderStyle: getComputedStyle(section).borderTopStyle,
        })),
        readings: [...card.querySelectorAll(".study-reading")].map((reading) => {
          const bounds = reading.getBoundingClientRect().toJSON();
          const cardBounds = card.getBoundingClientRect().toJSON();
          const text = reading.querySelector('[lang="ja"]').getBoundingClientRect().toJSON();
          const romaji = reading.querySelector(".study-romaji").getBoundingClientRect().toJSON();
          const audio = reading.querySelector(".study-audio");
          const button = audio.getBoundingClientRect().toJSON();
          const iconRange = document.createRange();
          iconRange.selectNodeContents(audio);
          const icon = iconRange.getBoundingClientRect().toJSON();
          return { bounds, cardBounds, text, romaji, button, icon };
        }),
      })));
      for (const card of layout) {
        assert.ok(card.paragraphs.every((alignment) => alignment === "start" || alignment === "left"));
        assert.equal(card.sections.length, 3);
        assert.ok(card.sections.every(({ gap, borderWidth, borderStyle }) => gap >= 20 && borderWidth >= 1 && borderStyle === "solid"), `${width}px memory cue sections have visible dividers and spacing`);
        for (const { bounds, cardBounds, text, romaji, button, icon } of card.readings) {
          assert.ok(bounds.left >= cardBounds.left && bounds.right <= cardBounds.right, `${width}px kanji reading fits its card`);
          assert.ok(button.left >= text.right && button.top < text.bottom && button.bottom > text.top, `${width}px reading audio stays beside its text`);
          assert.ok(Math.abs((text.top + text.height / 2) - (icon.top + icon.height / 2)) <= 2, `${width}px reading audio icon is vertically centered on its Japanese text`);
          if (showRomaji) assert.ok(romaji.top - text.bottom >= 0 && romaji.top - text.bottom <= 4, `${width}px romaji stays close to its reading`);
          assert.ok(button.width >= 44 && button.height >= 44, "Kanji audio remains touch-friendly");
        }
      }
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
    }
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.click("#romajiQuickToggle");
  const kanjiAudio = memoryCards.locator(".study-reading .study-audio").first();
  await kanjiAudio.focus();
  await page.keyboard.press("Enter");
  assert.deepEqual(await page.evaluate(() => window.__spoken), [await kanjiAudio.getAttribute("data-study-speak")]);
  await page.evaluate(() => { window.__spoken = []; });
  const checkpointAudio = page.locator("#lessonCheckpoint [data-study-speak]").first();
  const spokenCheckpoint = await checkpointAudio.getAttribute("data-study-speak");
  await checkpointAudio.click();
  assert.deepEqual(await page.evaluate(() => window.__spoken), [spokenCheckpoint]);
  const checkpointRuby = page.locator("#lessonCheckpoint rt").first();
  await page.click("#furiganaQuickToggle");
  assert.equal(await checkpointRuby.isVisible(), false);
  await page.click("#furiganaQuickToggle");
  assert.equal(await checkpointRuby.isVisible(), true);
  await page.click('[data-checkpoint-go="13-14-quiz"]');
  await page.locator("#lessonCheckpoint [data-checkpoint-question]").first().waitFor();
  assert.equal(await quizEntry.getAttribute("aria-current"), "true");
  const particle = page.locator('[data-checkpoint-question="pilot-particle"]');
  await particle.locator('[data-choice-index="0"]').click();
  assert.match(await particle.locator("[data-checkpoint-feedback]").textContent(), /Not quite/);
  await particle.locator('[data-choice-index="1"]').click();
  assert.match(await particle.locator("[data-checkpoint-feedback]").textContent(), /Correct/);
  await page.locator('[data-checkpoint-question="pilot-grammar"] [data-choice-index="2"]').click();
  await page.locator('[data-checkpoint-question="vocabulary"] [data-choice-index="1"]').click();
  for (const index of CHECKPOINT_INVENTORY["13-14"].characters.keys()) {
    const id = index === 0 ? "kanji" : `kanji-${index}`;
    await page.locator(`[data-checkpoint-question="${id}"] [data-choice-index="2"]`).click();
  }
  await page.locator('[data-checkpoint-question="pilot-vocabulary"] [data-choice-index="1"]').click();
  await page.locator('[data-checkpoint-question="pilot-kanji"] [data-choice-index="2"]').click();
  for (const number of [13, 14]) {
    const lesson = await loadLessonBySlug(CURRICULUM[number - 1].slug);
    await page.locator(`[data-checkpoint-question="lesson-${number}"] [data-choice-index="${lesson.content.miniChecks[0].answerIndex}"]`).click();
  }
  const pilotQuestionCount = 1 + CHECKPOINT_INVENTORY["13-14"].characters.length + 2 + 4;
  assert.match(await page.locator("[data-checkpoint-status]").textContent(), new RegExp(`completed.*${pilotQuestionCount} of ${pilotQuestionCount}`, "i"));
  assert.equal(await page.locator("#lessonCompletedBadge").isVisible(), false);
  const choiceReading = page.locator('[data-checkpoint-question="pilot-grammar"] rt').first();
  assert.equal(await choiceReading.isVisible(), true);
  const choiceRomaji = page.locator('[data-checkpoint-question="pilot-grammar"] .study-romaji').first();
  const romajiWasVisible = await choiceRomaji.isVisible();
  await page.click("#romajiQuickToggle");
  assert.equal(await choiceRomaji.isVisible(), !romajiWasVisible);
  await page.click("#romajiQuickToggle");
  await page.setViewportSize({ width: 320, height: 844 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('[data-checkpoint-go="13-14-reading"]').click();
  assert.match(page.url(), /checkpoint=13-14-reading/);
  assert.equal(await readingEntry.getAttribute("aria-current"), "true");
  assert.equal(await page.locator(".koza-reading-passage").count(), 2);
  const readingNotes = page.locator(".koza-reading-notes").first();
  assert.equal(await readingNotes.getAttribute("open"), null);
  await readingNotes.locator("summary").focus();
  await page.keyboard.press("Enter");
  assert.equal(await readingNotes.locator("p").first().isVisible(), true);
  assert.match(await readingNotes.textContent(), /Individual kanji.*朝.*N4/s);
  await page.keyboard.press("Enter");
  assert.equal(await readingNotes.locator("p").first().isVisible(), false);
  const translations = page.locator(".koza-reading-translation");
  const readingReveal = page.locator("[data-reading-reveal]").first();
  assert.equal(await translations.first().isVisible(), false);
  assert.equal(await readingReveal.getAttribute("aria-expanded"), "false");
  assert.equal(await readingReveal.getAttribute("aria-controls"), await translations.first().getAttribute("id"));
  assert.equal(await readingReveal.evaluate((button) => button.previousElementSibling?.classList.contains("study-audio")), true);
  await readingReveal.focus();
  await page.keyboard.press("Enter");
  assert.equal(await readingReveal.getAttribute("aria-expanded"), "true");
  assert.equal(await translations.first().isVisible(), true);
  assert.equal(await translations.nth(1).isVisible(), false);
  await page.keyboard.press("Space");
  assert.equal(await readingReveal.getAttribute("aria-expanded"), "false");
  assert.equal(await translations.first().isVisible(), false);
  const readingRuby = page.locator(".koza-reading-passage rt").first();
  await page.click("#furiganaQuickToggle");
  assert.equal(await readingRuby.isVisible(), false);
  await page.click("#furiganaQuickToggle");
  assert.equal(await readingRuby.isVisible(), true);
  const readingAudio = page.locator(".koza-reading-passage .study-audio").first();
  const spokenBeforeReading = await page.evaluate(() => [...window.__spoken]);
  assert.deepEqual(spokenBeforeReading, [spokenCheckpoint]);
  assert.equal(await page.evaluate(async () => (await import("/src/study-controls.js")).getStudyPreferences().audio), false);
  assert.equal(await readingAudio.isVisible(), true);
  await readingAudio.click();
  assert.deepEqual(await page.evaluate(() => window.__spoken), [
    ...spokenBeforeReading,
    await readingAudio.getAttribute("data-study-speak"),
  ]);
  assert.equal(await readingReveal.isVisible(), true);
  await readingReveal.click();
  assert.equal(await translations.first().isVisible(), true);
  await readingReveal.click();
  const readingRomaji = page.locator(".koza-reading-passage .study-romaji").first();
  const readingRomajiVisible = await readingRomaji.isVisible();
  await page.click("#romajiQuickToggle");
  assert.equal(await readingRomaji.isVisible(), !readingRomajiVisible);
  await page.click("#romajiQuickToggle");
  await page.setViewportSize({ width: 320, height: 844 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('[data-checkpoint-lesson]').last().click();
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("15."));
  assert.equal(await page.locator("#lessonCheckpoint").isVisible(), false);
  await raw.goBack();
  assert.equal(await page.locator(".koza-reading-passage").count(), 2);
  await raw.goBack();
  await page.locator("[data-checkpoint-status]").waitFor();
  assert.match(await page.locator("[data-checkpoint-status]").textContent(), new RegExp(`completed.*0 of ${pilotQuestionCount}`, "i"));
  await page.reload();
  await page.locator("[data-checkpoint-status]").waitFor();
  assert.match(await page.locator("[data-checkpoint-status]").textContent(), new RegExp(`0 of ${pilotQuestionCount} correct`, "i"));
  assert.doesNotMatch(await page.locator("[data-checkpoint-status]").textContent(), /completed/i);
  await page.fill("#lessonSearchInput", "reading");
  assert.equal(await page.locator('[data-checkpoint-entry="13-14-reading"]').count(), 1);
  assert.equal(await page.locator('[data-checkpoint-entry="1-3-reading"]').count(), 0);
  await page.click("#clearSearchButton");
  for (const [id, target, translation] of [
    ["133-136", "買わないことには", "can't cook unless"],
    ["166-169", "ためしがありません", "never come home late without"],
    ["206-210", "出会えるとは", "never thought"],
  ]) {
    await page.goto(`${origin}/koza.html?checkpoint=${id}-reading`);
    const line = page.locator(".koza-reading-line").filter({ has: page.locator(`[data-study-speak*="${target}"]`) });
    await line.waitFor();
    await line.locator("[data-reading-reveal]").click();
    assert.match(await line.locator(".koza-reading-translation").textContent(), new RegExp(translation, "i"));
    assert.equal(await line.locator(".koza-reading-translation").isVisible(), true);
  }
  await page.goto(`${origin}/koza.html?checkpoint=206-210-quiz`);
  await page.locator('[data-checkpoint-question="lesson-210"]').waitFor();
  assert.equal(await page.locator('[data-checkpoint-entry="206-210-quiz"]').getAttribute("aria-current"), "true");
  slowCheckpoint = true;
  const started = new Promise((resolve) => { notifyCheckpoint = resolve; });
  await page.goto(`${origin}/koza.html?checkpoint=13-14-study`);
  await started;
  await page.locator('[data-checkpoint-entry="13-14-quiz"]').click();
  await page.locator('[data-checkpoint-question="lesson-14"]').waitFor();
  unblockCheckpoint();
  await page.waitForTimeout(100);
  assert.equal(await page.locator("#lessonCheckpoint h3").first().textContent(), "Practice and review");
  slowCheckpoint = false;
  for (const group of CHECKPOINT_GROUPS) {
    await page.goto(`${origin}/koza.html?checkpoint=${group.id}-study`);
    await page.locator("#lessonCheckpoint .koza-vocab-card").first().waitFor();
    assert.ok(await page.locator("#lessonCheckpoint [data-study-speak]").evaluateAll(
      (buttons, anchor) => buttons.some((button) => button.getAttribute("data-study-speak") === anchor),
      group.anchor,
    ), `${group.id}: anchor renders`);
    if (CHECKPOINT_INVENTORY[group.id].characters.length) assert.match(await page.locator("#lessonCheckpoint").textContent(), /Memory cue:/);
    if (group.id === "123-125") {
      await page.locator(".study-language > summary").click();
      await page.locator(".study-language").getByRole("button", { name: "Español", exact: true }).click();
      await page.waitForFunction(() => document.querySelector("#lessonCheckpoint")?.textContent?.includes("Las definiciones del diccionario están en inglés"));
      assert.match(await page.locator("#lessonCheckpoint").textContent(), /Palabra relacionada del diccionario/);
      assert.ok(await page.locator('#lessonCheckpoint .koza-vocab-meaning[lang="en"]').count() > 0);
      assert.match(await page.locator("#lessonCheckpoint").textContent(), /Recuerda este carácter en/);
    }
    await page.goto(`${origin}/koza.html?checkpoint=${group.id}-quiz`);
    await page.locator("#lessonCheckpoint [data-checkpoint-question]").first().waitFor();
    assert.ok(await page.locator("#lessonCheckpoint [data-checkpoint-question]").count() >= group.end - group.start + 2, `${group.id}: vocabulary and lesson checks render`);
    if (group.start >= 10) {
      await page.goto(`${origin}/koza.html?checkpoint=${group.id}-reading`);
      assert.equal(await page.locator(".koza-reading-passage").count(), 2, group.id);
      assert.equal(await page.locator(".koza-reading-translation:not([hidden])").count(), 0, group.id);
    }
  }
  await raw.unroute("**/api/kanji/bulk?*");

  // 7. Unknown lesson slug recovery
  await page.goto(`${origin}/koza.html?lesson=unknown-slug`);
  await page.locator("#lessonErrorState").waitFor();
  assert.equal(await page.locator("#lessonErrorState").isVisible(), true);
  await page.click("#fallbackLessonOneButton");
  await page.waitForFunction(() => document.getElementById("lessonTitle")?.textContent?.startsWith("1."));

  // Authored emphasis and lists render throughout the reader, including nested examples.
  await page.goto(`${origin}/koza.html?lesson=pointing-olympics-kosoado`);
  await page.locator("#section-kosoado-radar").waitFor();
  const radar = page.locator("#section-kosoado-radar .koza-prose");
  assert.equal(await radar.locator(":scope > ul > li").count(), 4);
  assert.equal(await radar.locator(".koza-inline-strong").first().isVisible(), true);
  assert.equal(await radar.locator(".koza-inline-term").first().isVisible(), true);
  assert.doesNotMatch(await page.locator("#lessonArticle").innerText(), /\*\*|`/);
  for (const [section, index, caption] of [
    ["kosoado-radar", 0, /これ.*tongs.*それ.*bread/],
    ["kono-sono-ano-dono", 0, /これはおいしいです.*このパンはおいしいです.*same place/],
    ["kono-sono-ano-dono", 1, /あれ.*あのパン.*どれ.*どのパン/],
    ["koko-soko-asoko-kochira", 0, /ここ.*そこ.*あそこ.*こちらへどうぞ/],
    ["ordering-kudasai-ni-suru", 0, /カレーパンにします.*カレーパンをください/],
  ]) {
    const figure = page.locator(`#section-${section} .koza-section-banner`).nth(index);
    const image = figure.locator("img");
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((img) => img.decode());
    assert.ok(await image.getAttribute("alt"));
    assert.ok(await image.evaluate((img) => img.naturalWidth > 0));
    assert.match(await figure.locator("figcaption").innerText(), caption);
  }
  assert.equal(await page.locator("#section-kono-sono-ano-dono .koza-pitfall + .koza-section-banner").count(), 1);
  assert.equal(await page.locator(".koza-section-banner").count(), 5);
  await page.setViewportSize({ width: 320, height: 844 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  for (const figure of await page.locator(".koza-section-banner").all()) {
    assert.ok(await figure.isVisible());
    assert.ok(await figure.evaluate((el) => el.getBoundingClientRect().width <= window.innerWidth));
  }
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const palette of ["sakura", "sumi"]) {
    if (!(await page.locator(".study-palette").evaluate((el) => el.open))) await page.click(".study-palette > summary");
    await page.click(`[data-palette="${palette}"]`);
    for (const theme of ["light", "dark"]) {
      if ((await page.getAttribute("html", "data-theme")) !== theme) await toggleTheme(page);
      const contrast = await radar.locator(".koza-inline-term").first().evaluate((el) => {
        const style = getComputedStyle(el);
        const luminance = (color) => {
          const channels = color.match(/[\d.]+/g).slice(0, 3).map((value) => Number(value) / 255);
          const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
          return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
        };
        const values = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
        return (values[0] + 0.05) / (values[1] + 0.05);
      });
      assert.ok(contrast >= 4.5, `${palette} ${theme} term contrast: ${contrast}`);
      const captionContrast = await page.locator(".koza-section-banner figcaption").first().evaluate((el) => {
        const luminance = (color) => {
          const channels = color.match(/[\d.]+/g).slice(0, 3).map((value) => Number(value) / 255);
          const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
          return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
        };
        const values = [luminance(getComputedStyle(el).color), luminance(getComputedStyle(el.parentElement).backgroundColor)].sort((a, b) => b - a);
        return (values[0] + 0.05) / (values[1] + 0.05);
      });
      assert.ok(captionContrast >= 4.5, `${palette} ${theme} caption contrast: ${captionContrast}`);
    }
  }

  for (const meta of CURRICULUM) {
    await page.goto(`${origin}/koza.html?lesson=${meta.slug}`);
    await page.locator("#lessonTitle").waitFor();
    const { content } = await loadLessonBySlug(meta.slug);
    for (const section of content.sections) {
      const figures = page.locator(`#section-${section.id} .koza-section-banner`);
      assert.ok(await figures.count() > 0, `${meta.slug}/${section.id}: teaching section renders an illustration`);
      for (const figure of await figures.all()) {
        const image = figure.locator("img");
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((img) => img.decode());
        assert.ok(await image.getAttribute("alt"), `${meta.slug}/${section.id}: illustration has alt text`);
        assert.ok(await image.evaluate((img) => img.naturalWidth > 0), `${meta.slug}/${section.id}: illustration loads`);
        assert.ok(await figure.locator("figcaption").innerText(), `${meta.slug}/${section.id}: illustration has a caption`);
      }
    }
  }

  await page.goto(`${origin}/koza.html?lesson=volitional-and-plans`);
  await page.locator("#section-volitional-conjugation").waitFor();
  const switches = page.locator("#section-volitional-conjugation .koza-prose > ol");
  assert.equal(await switches.locator(":scope > li").count(), 3);
  assert.equal(await switches.locator(":scope > li:first-child > ul > li").count(), 6);
  assert.ok(await page.locator(".koza-callout > ul > li").count() > 0);
  await page.setViewportSize({ width: 320, height: 844 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(`${origin}/koza.html`);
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

  // 8. Interface language switching localizes content while preserving Japanese
  const langTrigger = page.locator(".study-language > summary");
  await langTrigger.click();
  await page.locator(".study-language").getByRole("button", { name: "Español", exact: true }).click();
  await page.waitForFunction(() => document.getElementById("lessonWrapUpText")?.textContent?.includes("El japonés combina"));
  assert.equal(await page.title(), "Lecciones de japonés con historias | Nihongo Toolkit");
  assert.match(await page.locator("#vocabHeading").textContent(), /Vocabulario/);
  assert.equal(await page.locator("#wrapUpHeading").textContent(), "Para concluir");
  assert.equal(await page.locator('#lessonToc [href="#lessonWrapUpSection"]').textContent(), "Para concluir");
  assert.equal(await page.locator("#wrapUpLanguageNote").isVisible(), false);
  assert.match(await page.locator("#lessonWrapUpText").textContent(), /El japonés combina.*hiragana.*katakana.*kanji/i);
  assert.match(await page.locator("#lessonTitle").textContent(), /^1\. Tres escrituras/);
  await page.goto(`${origin}/koza.html?checkpoint=1-3-study`);
  await page.locator("#lessonCheckpoint [data-checkpoint-title]").waitFor();
  await page.locator(".study-language > summary").click();
  await page.locator(".study-language").getByRole("button", { name: "Español", exact: true }).click();
  await page.waitForFunction(() => document.querySelector("#lessonCheckpoint")?.textContent?.includes("Vocabulario y expresiones clave"));
  assert.doesNotMatch(await page.locator("#lessonCheckpoint").textContent(), /contenido del repaso está en inglés/);
  assert.match(await page.locator("#lessonCheckpoint").textContent(), /amor/);
  assert.match(await page.locator("#lessonCheckpoint [data-checkpoint-title]").textContent(), /Estudio de vocabulario y kanji/);
  assert.match(await page.locator('[data-checkpoint-entry="1-3-study"]').textContent(), /Lecciones 1–3/);
  await page.locator('[data-checkpoint-go="1-3-quiz"]').click();
  await page.waitForFunction(() => document.querySelector("[data-checkpoint-status]")?.textContent?.includes("0 de 4 correctas"));
  await page.goto(`${origin}/koza.html?checkpoint=13-14-reading`);
  await page.locator(".study-language > summary").click();
  await page.locator(".study-language").getByRole("button", { name: "Español", exact: true }).click();
  await page.waitForFunction(() => document.querySelector("#lessonCheckpoint")?.textContent?.includes("¿Qué comiste en la mañana?"));
  assert.doesNotMatch(await page.locator("#lessonCheckpoint").textContent(), /Las traducciones están en inglés/);
  assert.match(await page.locator("[data-checkpoint-title]").textContent(), /Práctica de lectura/);
  const translatedReveal = page.getByRole("button", { name: "Mostrar traducción" }).first();
  await translatedReveal.click();
  assert.equal(await page.getByRole("button", { name: "Ocultar traducción" }).count(), 1);
  assert.equal(await page.locator(".koza-reading-translation").first().isVisible(), true);
  assert.match(await page.locator(".koza-reading-translation").first().textContent(), /¿Qué comiste en la mañana\?/);
  assert.match(await page.locator(".koza-reading-notes summary").first().textContent(), /Notas de vocabulario y kanji/);
  assert.match(await page.locator(".koza-reading-passage [lang=ja]").first().textContent(), /あさごはん/);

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

  for (const [slug, selector, expected] of [
    ["two-adjectives-judgmental-cat", "#section-impostors-and-ii", "よくなかった"],
    ["swiss-army-knife-te-form", "#section-building-te-form", "行って"],
    ["casual-speech-without-dueling-boss", "#section-four-plain-forms", "雨ではありませんでした"],
    ["still-eating-or-already-married", "#section-three-jobs-of-teiru", "行っていませんでした"],
    ["conditionals-tara-and-nara", "#section-all-purpose-tara", "雨ではなかったら"],
    ["causative-and-causative-passive-n4", "#section-causative-passive-saserareru", "飲まされる"],
    ["commands-nasai-and-na", "#section-firm-guidance-nasai", "来るな"],
    ["respectful-humble-baito-keigo", "#section-productive-keigo-templates", "お持ちしました"],
    ["classic-negatives-zaru-o-enai", "#section-zaru-o-enai-no-choice", "せざるを得ない"],
    ["vivid-similes-nbakarini", "#section-n1-197-nbakarini-tobakarini", "せんばかりに"],
  ]) {
    await page.goto(`${origin}/koza.html?lesson=${slug}`);
    await page.locator(`${selector} .koza-conjugation table`).first().waitFor();
    assert.equal(await page.locator(`${selector} .koza-conjugation`).last().locator(`[data-study-speak="${expected}"]`).count(), 1);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true);
  }

  for (const meta of CURRICULUM) {
    const { content } = await loadLessonBySlug(meta.slug);
    const sections = content.sections
      .map((section) => ({ id: section.id, count: lessonConjugationTables(meta.slug, section.id).length }))
      .filter((section) => section.count);
    if (!sections.length) continue;
    await page.goto(`${origin}/koza.html?lesson=${meta.slug}`);
    await page.locator(`#section-${sections[0].id} .koza-conjugation table`).first().waitFor();
    for (const section of sections) {
      assert.equal(
        await page.locator(`#section-${section.id} .koza-conjugation table`).count(),
        section.count,
        `${meta.slug}: all tables render in ${section.id}`,
      );
    }
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1),
      true,
      `${meta.slug}: no mobile page overflow`,
    );
  }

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
