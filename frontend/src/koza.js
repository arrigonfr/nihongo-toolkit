// @ts-check

import { getCloudSyncState, subscribeCloudSync } from "./cloud-sync.js";
import { escapeHTML, setHTML } from "./html.js";
import { applyJapaneseFont, isFontSetting } from "./japanese-fonts.js";
import { mountLessonCheckpoint } from "./lessons/checkpoint.js";
import { CHECKPOINT_GROUPS } from "./lessons/checkpoint-content.js";
import { lessonConjugationTables } from "./lessons/conjugation-tables.js";
import {
  CURRICULUM,
  estimateLessonLength,
  findLessonMeta,
  LESSON_CAST,
  LESSON_STAGES,
  lessonsForStage,
  loadLessonBySlug,
  PUBLISHED_LESSONS,
  searchCurriculum,
} from "./lessons/curriculum.js";
import {
  loadKozaLocale,
  localizeCastMember,
  localizeConjugationTable,
  localizeKanaMnemonic,
  localizeLessonContent,
  localizeLessonMeta,
  localizeMedia,
  localizeStage,
  localizeWrapUp,
} from "./lessons/i18n/index.js";
import { renderLessonInline, renderLessonText } from "./lessons/inline-format.js";
import { getKanaMnemonic } from "./lessons/kana-mnemonics.js";
import { getLessonHeroMedia, getSceneMedia, getSectionMedia } from "./lessons/lesson-media.js";
import { readingPracticeFor } from "./lessons/reading-practice.js";
import { LESSON_WRAP_UPS } from "./lessons/wrap-ups.js";
import { publicPath } from "./routes.js";
import { groupSettings, setSettingAvailability } from "./settings-panel.js";
import { rememberControls } from "./settings-storage.js";
import { audioHTML, japaneseHTML, mountStudyControls, sentenceHTML } from "./study-controls.js";
import { bindToolBucket } from "./study-store.js";

(() => {
  /** @template {HTMLElement} T @param {string} id @returns {T} */
  const byId = (id) => /** @type {T} */ (document.getElementById(id));

  const readingSizeSelect = /** @type {HTMLSelectElement} */ (byId("readingSizeSelect"));
  const showTranslationsToggle = /** @type {HTMLInputElement} */ (byId("showTranslationsToggle"));
  const literalGlossToggle = /** @type {HTMLInputElement} */ (byId("literalGlossToggle"));
  const fontChoice = /** @type {HTMLSelectElement} */ (byId("fontChoice"));
  const settingsStorageError = byId("settingsStorageError");

  const progressSummaryText = byId("progressSummaryText");
  const progressStageHint = byId("progressStageHint");
  const progressFill = byId("progressFill");
  const continueLessonButton = /** @type {HTMLButtonElement} */ (byId("continueLessonButton"));
  const stageStrip = byId("stageStrip");
  const castGrid = byId("castGrid");

  const curriculumDrawer = /** @type {HTMLDetailsElement} */ (byId("curriculumDrawer"));
  const curriculumDrawerTitle = byId("curriculumDrawerTitle");
  const curriculumCountLabel = byId("curriculumCountLabel");
  const sidebarStageTabs = byId("sidebarStageTabs");
  const lessonSearchInput = /** @type {HTMLInputElement} */ (byId("lessonSearchInput"));
  const clearSearchButton = /** @type {HTMLButtonElement} */ (byId("clearSearchButton"));
  const activeStageDescription = byId("activeStageDescription");
  const curriculumNav = byId("curriculumNav");
  const stagePagerRow = byId("stagePagerRow");
  const prevStageButton = /** @type {HTMLButtonElement} */ (byId("prevStageButton"));
  const nextStageButton = /** @type {HTMLButtonElement} */ (byId("nextStageButton"));

  const lessonLoadingState = byId("lessonLoadingState");
  const lessonErrorState = byId("lessonErrorState");
  const lessonErrorMessage = byId("lessonErrorMessage");
  const retryLessonButton = /** @type {HTMLButtonElement} */ (byId("retryLessonButton"));
  const fallbackLessonOneButton = /** @type {HTMLButtonElement} */ (byId("fallbackLessonOneButton"));
  const lessonPlannedState = byId("lessonPlannedState");
  const plannedPositionBadge = byId("plannedPositionBadge");
  const plannedLevelBadge = byId("plannedLevelBadge");
  const plannedTitle = byId("plannedTitle");
  const plannedSubtitle = byId("plannedSubtitle");
  const plannedSummary = byId("plannedSummary");
  const plannedFocusList = byId("plannedFocusList");
  const plannedOpenAvailableButton = /** @type {HTMLButtonElement} */ (byId("plannedOpenAvailableButton"));
  const plannedPrevButton = /** @type {HTMLButtonElement} */ (byId("plannedPrevButton"));
  const plannedNextButton = /** @type {HTMLButtonElement} */ (byId("plannedNextButton"));

  const lessonArticle = byId("lessonArticle");
  const lessonPositionBadge = byId("lessonPositionBadge");
  const lessonLevelBadge = byId("lessonLevelBadge");
  const lessonTimeBadge = byId("lessonTimeBadge");
  const lessonCompletedBadge = byId("lessonCompletedBadge");
  const lessonTitle = byId("lessonTitle");
  const lessonSubtitle = byId("lessonSubtitle");
  const lessonFocusList = byId("lessonFocusList");
  const lessonToc = byId("lessonToc");
  const lessonHook = byId("lessonHook");
  const lessonSections = byId("lessonSections");
  const lessonWrapUpSection = byId("lessonWrapUpSection");
  const wrapUpLanguageNote = byId("wrapUpLanguageNote");
  const lessonWrapUpText = byId("lessonWrapUpText");
  const lessonVocabGrid = byId("lessonVocabGrid");
  const resetChecksButton = /** @type {HTMLButtonElement} */ (byId("resetChecksButton"));
  const checksStatus = byId("checksStatus");
  const lessonChecksList = byId("lessonChecksList");
  const lessonTakeawayText = byId("lessonTakeawayText");
  const checkpointArticle = byId("lessonCheckpoint");

  const markCompleteButton = /** @type {HTMLButtonElement} */ (byId("markCompleteButton"));
  const completionNote = byId("completionNote");
  const prevLessonButton = /** @type {HTMLButtonElement} */ (byId("prevLessonButton"));
  const prevLessonLabel = byId("prevLessonLabel");
  const nextLessonButton = /** @type {HTMLButtonElement} */ (byId("nextLessonButton"));
  const nextLessonLabel = byId("nextLessonLabel");
  const lessonToolsGrid = byId("lessonToolsGrid");

  groupSettings(byId("readerSettingsBody"), [
    ["Reading layout", ["readingSizeSelect", "fontChoice"]],
    ["Translations", ["showTranslationsToggle", "literalGlossToggle"]],
  ]);

  mountStudyControls({
    furigana: true,
    romaji: true,
  });

  const KOZA_UI = {
    en: {
      lessonOf: (n, total) => `Lesson ${n} of ${total}`,
      minRead: (m) => `${m} min read`,
      literal: "Literal:",
      showTranslations: "Show translations",
      hideTranslations: "Hide translations",
      sideBySide: "Side by side",
      overlapped: "Overlapped",
      markComplete: "Mark lesson complete",
      completedUnread: "Completed ✓ — mark unread",
      checksPrompt: "Answer each quick question to test what you just read.",
      checksProgress: (a, t, c) => `${a} of ${t} answered · ${c} correct`,
      spotOn: "Spot on!",
      notQuite: "Not quite —",
      nextLesson: "Next lesson →",
      nextReview: "Next review →",
      vocabKanjiStudy: "Vocabulary & kanji study",
      temptingMistake: "Tempting mistake",
      naturalJapanese: "Natural Japanese",
      scrollForms: "Scroll horizontally to see all forms.",
      typeAndExample: "Type and example",
      progressSummary: (done, total) => `${done} of ${total} ready lessons completed`,
      progressAllDone: (ready, full) =>
        `All ${ready} ready lessons completed · ${full}-lesson Zero → JLPT N1 curriculum.`,
      progressOrdered: (full, ready) => `${full}-lesson ordered curriculum from Zero to JLPT N1 (${ready} ready now).`,
      progressUpNext: (stageLabel, full) => `Up next: ${stageLabel} · ${full} lessons total`,
      startLessonOne: "Start Lesson 1 →",
      continueLesson: (n) => `Continue Lesson ${n} →`,
      reviewLessonOne: (title) => `Review Lesson 1: ${title} →`,
      lessonCount: (n) => `${n} ${n === 1 ? "lesson" : "lessons"}`,
      matchCount: (n) => `${n} ${n === 1 ? "match" : "matches"}`,
      searchResults: "Search results",
    },
    es: {
      lessonOf: (n, total) => `Lección ${n} de ${total}`,
      minRead: (m) => `${m} min de lectura`,
      literal: "Literal:",
      showTranslations: "Mostrar traducciones",
      hideTranslations: "Ocultar traducciones",
      sideBySide: "Lado a lado",
      overlapped: "Superpuesto",
      markComplete: "Marcar lección como completada",
      completedUnread: "Completada ✓ — marcar como no leída",
      checksPrompt: "Responde cada pregunta rápida para comprobar lo que acabas de leer.",
      checksProgress: (a, t, c) => `${a} de ${t} respondidas · ${c} correctas`,
      spotOn: "¡Exacto!",
      notQuite: "Casi —",
      nextLesson: "Siguiente lección →",
      nextReview: "Siguiente repaso →",
      vocabKanjiStudy: "Estudio de vocabulario y kanji",
      temptingMistake: "Error tentador",
      naturalJapanese: "Japonés natural",
      scrollForms: "Desliza horizontalmente para ver todas las formas.",
      typeAndExample: "Tipo y ejemplo",
      progressSummary: (done, total) => `${done} de ${total} lecciones listas completadas`,
      progressAllDone: (ready, full) =>
        `Las ${ready} lecciones listas completadas · Plan de ${full} lecciones de Cero a JLPT N1.`,
      progressOrdered: (full, ready) => `Plan ordenado de ${full} lecciones de Cero a JLPT N1 (${ready} listas ahora).`,
      progressUpNext: (stageLabel, full) => `Siguiente: ${stageLabel} · ${full} lecciones en total`,
      startLessonOne: "Comenzar Lección 1 →",
      continueLesson: (n) => `Continuar Lección ${n} →`,
      reviewLessonOne: (title) => `Repasar Lección 1: ${title} →`,
      lessonCount: (n) => `${n} ${n === 1 ? "lección" : "lecciones"}`,
      matchCount: (n) => `${n} ${n === 1 ? "resultado" : "resultados"}`,
      searchResults: "Resultados de búsqueda",
    },
    pt: {
      lessonOf: (n, total) => `Lição ${n} de ${total}`,
      minRead: (m) => `${m} min de leitura`,
      literal: "Literal:",
      showTranslations: "Mostrar traduções",
      hideTranslations: "Ocultar traduções",
      sideBySide: "Lado a lado",
      overlapped: "Sobreposto",
      markComplete: "Marcar lição como concluída",
      completedUnread: "Concluída ✓ — marcar como não lida",
      checksPrompt: "Responda a cada pergunta rápida para testar o que acabou de ler.",
      checksProgress: (a, t, c) => `${a} de ${t} respondidas · ${c} corretas`,
      spotOn: "Na mosca!",
      notQuite: "Quase —",
      nextLesson: "Próxima lição →",
      nextReview: "Próxima revisão →",
      vocabKanjiStudy: "Estudo de vocabulário e kanji",
      temptingMistake: "Erro tentador",
      naturalJapanese: "Japonês natural",
      scrollForms: "Role horizontalmente para ver todas as formas.",
      typeAndExample: "Tipo e exemplo",
      progressSummary: (done, total) => `${done} de ${total} lições prontas concluídas`,
      progressAllDone: (ready, full) =>
        `Todas as ${ready} lições prontas concluídas · Trilha de ${full} lições do Zero ao JLPT N1.`,
      progressOrdered: (full, ready) =>
        `Trilha ordenada de ${full} lições do Zero ao JLPT N1 (${ready} prontas agora).`,
      progressUpNext: (stageLabel, full) => `A seguir: ${stageLabel} · ${full} lições no total`,
      startLessonOne: "Começar Lição 1 →",
      continueLesson: (n) => `Continuar Lição ${n} →`,
      reviewLessonOne: (title) => `Revisar Lição 1: ${title} →`,
      lessonCount: (n) => `${n} ${n === 1 ? "lição" : "lições"}`,
      matchCount: (n) => `${n} ${n === 1 ? "resultado" : "resultados"}`,
      searchResults: "Resultados da busca",
    },
  };
  const uiText = () => KOZA_UI[activeLocale] || KOZA_UI.en;

  let activeLocale = document.documentElement.dataset.interfaceLanguage || "en";
  /** @type {import("./lessons/i18n/index.js").KozaLocaleBundle | null} */
  let activeLocaleBundle = null;
  /** @type {import("./lessons/curriculum.js").LessonMeta | null} */
  let currentRawMeta = null;
  /** @type {import("./lessons/curriculum.js").LessonContent | null} */
  let currentRawContent = null;

  async function syncKozaLocale() {
    const nextLocale = document.documentElement.dataset.interfaceLanguage || "en";
    activeLocale = nextLocale;
    activeLocaleBundle = await loadKozaLocale(nextLocale);
    if (activeLocale !== nextLocale) return;
    renderCast();
    renderOverview();
    renderCurriculumNav();
    if (currentRawMeta && currentRawContent && !activeCheckpoint) {
      renderLesson(currentRawMeta, currentRawContent);
    }
  }
  document.addEventListener("nihon:language-change", () => {
    void syncKozaLocale();
  });

  /** @param {string} message */
  function showStorageError(message) {
    settingsStorageError.textContent = message;
    settingsStorageError.hidden = !message;
  }

  rememberControls(
    "nihon:koza-settings-v1",
    ["readingSizeSelect", "showTranslationsToggle", "literalGlossToggle", "fontChoice"],
    showStorageError,
  );

  /** @type {Set<string>} */
  let completedSlugs = new Set();
  /** @type {{ save: (entries: Array<{ itemKey: string, term?: string, data?: Record<string, unknown> }>) => Promise<void> } | null} */
  let knownStudyBucket = null;
  let activeSlug = CURRICULUM[0].slug;
  /** @type {string | null} */
  let activeCheckpoint = null;
  /** @type {import("./lessons/curriculum.js").StageId} */
  let selectedStage = CURRICULUM[0].stage;
  let searchQuery = "";
  let activeRequestId = 0;
  /** @type {import("./lessons/curriculum.js").LessonContent | null} */
  let currentContent = null;
  /** @type {Map<string, number>} */
  let currentCheckAnswers = new Map();
  const checkpoint = mountLessonCheckpoint(checkpointArticle, {
    onNavigate: (target) => {
      if (target.lesson) void openLesson(target.lesson, { focusHeading: true });
      else if (target.checkpoint) void openCheckpoint(target.checkpoint, { focusHeading: true });
    },
    onProgress: () => renderCurriculumNav(),
  });

  function validCompletedSlug(slug) {
    return typeof slug === "string" && PUBLISHED_LESSONS.some((item) => item.slug === slug);
  }

  function completedToStudyEntries() {
    return PUBLISHED_LESSONS.filter((item) => completedSlugs.has(item.slug)).map((item) => ({
      itemKey: item.slug,
      term: item.title,
      data: { slug: item.slug, number: item.number },
    }));
  }

  function persistCompleted() {
    if (knownStudyBucket) {
      void knownStudyBucket.save(completedToStudyEntries());
    }
  }

  void bindToolBucket({
    tool: "koza",
    bucket: "known",
    hasLocalStorageValue: false,
    currentEntries: completedToStudyEntries(),
    onHydrate: (records) => {
      completedSlugs = new Set(
        records.map((rec) => String(rec?.itemKey || rec?.data?.slug || "")).filter(validCompletedSlug),
      );
      renderOverview();
      renderCurriculumNav();
      syncActiveCompletionUI();
    },
  }).then((bucket) => {
    knownStudyBucket = bucket;
  });

  function renderCast() {
    setHTML(
      castGrid,
      LESSON_CAST.map((rawMember) => {
        const member = localizeCastMember(rawMember, activeLocaleBundle, activeLocale);
        return `<div class="koza-cast-card">
          <div class="koza-cast-head">
            <strong>${escapeHTML(member.name)}</strong>
            <span>${japaneseHTML(member.japanese, member.reading || "")}</span>
          </div>
          <span class="koza-cast-role">${escapeHTML(member.role)}</span>
          <p class="koza-cast-bio">${escapeHTML(member.bio)}</p>
        </div>`;
      }).join(""),
    );
  }

  function nextRecommendedMeta() {
    return PUBLISHED_LESSONS.find((lesson) => !completedSlugs.has(lesson.slug)) || PUBLISHED_LESSONS[0];
  }

  function renderOverview() {
    const done = completedSlugs.size;
    const readyTotal = PUBLISHED_LESSONS.length;
    const fullTotal = CURRICULUM.length;
    const percent = readyTotal ? Math.round((done / readyTotal) * 100) : 0;
    progressSummaryText.textContent = uiText().progressSummary(done, readyTotal);
    progressFill.style.width = `${percent}%`;
    const recommended = nextRecommendedMeta();
    const stageInfo = LESSON_STAGES.find((stage) => stage.id === recommended.stage);
    if (done === readyTotal) {
      progressStageHint.textContent = uiText().progressAllDone(readyTotal, fullTotal);
      const firstLocalized = localizeLessonMeta(PUBLISHED_LESSONS[0], activeLocaleBundle, activeLocale);
      continueLessonButton.textContent = uiText().reviewLessonOne(firstLocalized.title);
    } else if (done === 0) {
      progressStageHint.textContent = uiText().progressOrdered(fullTotal, readyTotal);
      continueLessonButton.textContent = uiText().startLessonOne;
    } else {
      const locStageInfo = stageInfo ? localizeStage(stageInfo, activeLocaleBundle, activeLocale) : null;
      progressStageHint.textContent = uiText().progressUpNext(locStageInfo ? locStageInfo.label : "", fullTotal);
      continueLessonButton.textContent = uiText().continueLesson(recommended.number);
    }
    continueLessonButton.dataset.targetSlug = recommended.slug;
    renderStageControls();
  }

  let isSignedIn = getCloudSyncState().signedIn;

  function renderStageControls() {
    const isSearching = Boolean(searchQuery.trim());
    setHTML(
      stageStrip,
      LESSON_STAGES.map((rawStage) => {
        const stage = localizeStage(rawStage, activeLocaleBundle, activeLocale);
        const items = lessonsForStage(stage.id);
        const doneCount = items.filter((item) => completedSlugs.has(item.slug)).length;
        const firstNum = items[0]?.number ?? 0;
        const lastNum = items.at(-1)?.number ?? 0;
        const rangeLabel = `L${firstNum}–${lastNum}`;
        const metaMarkup = isSignedIn
          ? `<span class="koza-stage-card-meta">${escapeHTML(`${doneCount}/${items.length} done`)}</span>`
          : "";
        const pressed = !isSearching && selectedStage === stage.id;
        return `<button
          type="button"
          class="koza-stage-card"
          data-stage-select="${escapeHTML(stage.id)}"
          aria-pressed="${String(pressed)}"
        >
          <span class="koza-stage-card-top">
            <span class="koza-stage-card-badge">${escapeHTML(stage.badge)}</span>
            <span class="koza-stage-card-range">${escapeHTML(rangeLabel)}</span>
          </span>
          <span class="koza-stage-card-name">${escapeHTML(stage.shortLabel)}</span>
          ${metaMarkup}
        </button>`;
      }).join(""),
    );

    setHTML(
      sidebarStageTabs,
      LESSON_STAGES.map((rawStage) => {
        const stage = localizeStage(rawStage, activeLocaleBundle, activeLocale);
        const pressed = !isSearching && selectedStage === stage.id;
        const shortBadge = stage.badge.replace(/^JLPT\s+/, "");
        return `<button
          type="button"
          class="koza-stage-tab"
          data-stage-select="${escapeHTML(stage.id)}"
          aria-pressed="${String(pressed)}"
          aria-label="${escapeHTML(`${stage.label} (${stage.badge})`)}"
        >${escapeHTML(shortBadge)}</button>`;
      }).join(""),
    );
  }

  /** @param {import("./lessons/curriculum.js").LessonMeta} rawLesson @param {boolean} showStageBadge */
  function renderLessonListItem(rawLesson, showStageBadge) {
    const lesson = localizeLessonMeta(rawLesson, activeLocaleBundle, activeLocale);
    const isCurrent = !activeCheckpoint && lesson.slug === activeSlug;
    const isDone = completedSlugs.has(lesson.slug);
    const numberLabel = isDone ? "✓" : String(lesson.number).padStart(2, "0");
    const ariaStatus = !lesson.available ? " (roadmap preview)" : isDone ? " (completed)" : "";
    const statusMeta = lesson.available
      ? `<span>${escapeHTML(`${lesson.readingMinutes} min`)}</span>`
      : `<span class="koza-roadmap-tag" data-i18n-scope>Roadmap</span>`;
    const badgePart = showStageBadge ? `<span>${escapeHTML(lesson.levelBadge)}</span><span>·</span>` : "";
    return `<li>
      <button
        type="button"
        class="koza-lesson-item-btn"
        data-lesson-slug="${escapeHTML(lesson.slug)}"
        data-completed="${String(isDone)}"
        data-available="${String(lesson.available)}"
        aria-current="${isCurrent ? "true" : "false"}"
        aria-label="${escapeHTML(`Lesson ${lesson.number}: ${lesson.title}${ariaStatus}`)}"
      >
        <span class="koza-lesson-num" aria-hidden="true">${escapeHTML(numberLabel)}</span>
        <span class="koza-lesson-item-body">
          <span class="koza-lesson-item-title">${escapeHTML(`${lesson.number}. ${lesson.title}`)}</span>
          <span class="koza-lesson-item-meta">
            ${badgePart}
            ${statusMeta}
          </span>
        </span>
      </button>
    </li>`;
  }

  /** @param {typeof CHECKPOINT_GROUPS[number]} group @param {"study" | "quiz" | "reading"} type */
  function renderCheckpointListItem(group, type) {
    const id = `${group.id}-${type}`;
    const title = type === "study" ? "Vocabulary & kanji" : type === "quiz" ? "Practice quiz" : "Reading practice";
    const completed = type === "quiz" && checkpoint.isCompleted(group);
    return `<li><button type="button" class="koza-checkpoint-item" data-checkpoint-entry="${escapeHTML(id)}"
      data-kind="${type}" aria-current="${String(activeCheckpoint === id)}">
      <span class="koza-checkpoint-icon" aria-hidden="true">${type === "study" ? "文" : type === "quiz" ? "✓" : "読"}</span>
      <span class="koza-lesson-item-body"><span class="koza-lesson-item-title" data-i18n-scope>${escapeHTML(title)}</span>
      <span class="koza-lesson-item-meta"><span data-i18n-scope>Lessons ${group.start}–${group.end}</span>${completed ? '<span aria-hidden="true">·</span><span data-i18n-scope>Completed</span>' : ""}</span></span>
    </button></li>`;
  }

  /** @param {import("./lessons/curriculum.js").LessonMeta[]} items @param {boolean} showStageBadge */
  function renderCurriculumItems(items, showStageBadge) {
    return items
      .map((lesson) => {
        const group = CHECKPOINT_GROUPS.find((item) => item.end === lesson.number);
        return (
          renderLessonListItem(lesson, showStageBadge) +
          (group
            ? renderCheckpointListItem(group, "study") +
              renderCheckpointListItem(group, "quiz") +
              (readingPracticeFor(group.id) ? renderCheckpointListItem(group, "reading") : "")
            : "")
        );
      })
      .join("");
  }

  function renderCurriculumNav() {
    renderStageControls();
    const trimmed = searchQuery.trim();
    clearSearchButton.hidden = !trimmed;

    if (trimmed) {
      const matches = searchCurriculum(trimmed);
      const query = trimmed.toLocaleLowerCase();
      const matchingGroups = CHECKPOINT_GROUPS.filter(
        (group) =>
          matches.some((lesson) => lesson.number >= group.start && lesson.number <= group.end) ||
          `vocabulary kanji study practice quiz ${readingPracticeFor(group.id) ? "reading stories dialogue" : ""} ${group.start}-${group.end} ${group.anchor}`
            .toLocaleLowerCase()
            .includes(query),
      );
      const resultCount =
        matches.length + matchingGroups.reduce((count, group) => count + 2 + (readingPracticeFor(group.id) ? 1 : 0), 0);
      curriculumDrawerTitle.textContent = uiText().searchResults;
      curriculumCountLabel.textContent = uiText().matchCount(resultCount);
      activeStageDescription.textContent = "";
      activeStageDescription.hidden = true;
      stagePagerRow.hidden = true;

      if (!resultCount) {
        setHTML(
          curriculumNav,
          `<p class="koza-search-empty" data-i18n-scope>No lessons or reviews match “${escapeHTML(trimmed)}”. Try a topic like particle, keigo, て, or a lesson number (1–${CURRICULUM.length}).</p>`,
        );
        return;
      }

      const results = [
        ...matches.map((lesson) => ({ order: lesson.number, html: renderLessonListItem(lesson, true) })),
        ...matchingGroups.map((group) => ({
          order: group.end + 0.5,
          html:
            renderCheckpointListItem(group, "study") +
            renderCheckpointListItem(group, "quiz") +
            (readingPracticeFor(group.id) ? renderCheckpointListItem(group, "reading") : ""),
        })),
      ].sort((a, b) => a.order - b.order);
      setHTML(curriculumNav, `<ul class="koza-lesson-list">${results.map((result) => result.html).join("")}</ul>`);
      return;
    }

    const stageIdx = Math.max(
      0,
      LESSON_STAGES.findIndex((stage) => stage.id === selectedStage),
    );
    const stage = localizeStage(LESSON_STAGES[stageIdx], activeLocaleBundle, activeLocale);
    const items = lessonsForStage(stage.id);
    curriculumDrawerTitle.textContent = `${stage.label} (${stage.badge})`;
    curriculumCountLabel.textContent = uiText().lessonCount(items.length);
    activeStageDescription.textContent = stage.description;
    activeStageDescription.hidden = false;

    setHTML(curriculumNav, `<ul class="koza-lesson-list">${renderCurriculumItems(items, false)}</ul>`);

    const prevStage = LESSON_STAGES[stageIdx - 1] || null;
    const nextStage = LESSON_STAGES[stageIdx + 1] || null;
    stagePagerRow.hidden = false;
    prevStageButton.hidden = !prevStage;
    if (prevStage) {
      prevStageButton.dataset.stageSelect = prevStage.id;
      prevStageButton.textContent = `← ${prevStage.badge}`;
    }
    nextStageButton.hidden = !nextStage;
    if (nextStage) {
      nextStageButton.dataset.stageSelect = nextStage.id;
      nextStageButton.textContent = `${nextStage.badge} →`;
    }
  }

  /** @param {import("./lessons/curriculum.js").StageId} stageId */
  function selectStage(stageId, { openDrawer = false } = {}) {
    if (!LESSON_STAGES.some((stage) => stage.id === stageId)) return;
    selectedStage = stageId;
    if (searchQuery) {
      searchQuery = "";
      lessonSearchInput.value = "";
    }
    if (openDrawer) curriculumDrawer.open = true;
    renderCurriculumNav();
  }

  function applyReaderSettings() {
    showStorageError("");
    const readingSize = ["standard", "relaxed", "large"].includes(readingSizeSelect.value)
      ? readingSizeSelect.value
      : "relaxed";
    lessonArticle.dataset.readingSize = readingSize;
    checkpointArticle.dataset.readingSize = readingSize;

    const showTranslations = Boolean(showTranslationsToggle.checked);
    setSettingAvailability(
      literalGlossToggle,
      showTranslations ? "" : "Enable Show English translations to display literal word-by-word glosses automatically.",
    );
    lessonArticle.dataset.showTranslations = String(showTranslations);
    lessonArticle.dataset.showGloss = String(showTranslations && Boolean(literalGlossToggle.checked));

    if (isFontSetting(fontChoice.value)) {
      applyJapaneseFont(fontChoice.value, "koza");
    }
    renderCurriculumNav();
  }

  function renderLessonSentence(text, markup) {
    return sentenceHTML(text, markup, { audio: !/[a-z]/.test(text) });
  }

  /** @param {import("./lessons/curriculum.js").LessonBlock} block @param {string} key */
  function renderBlock(block, key) {
    if (block.type === "prose") {
      return `<div class="koza-prose">${block.paragraphs.map(renderLessonText).join("")}</div>`;
    }
    if (block.type === "callout") {
      return `<aside class="koza-callout" data-kind="${escapeHTML(block.kind)}">
        <h4 class="koza-callout-title">${renderLessonInline(block.title)}</h4>
        ${renderLessonText(block.body)}
      </aside>`;
    }
    if (block.type === "pitfall") {
      return `<div class="koza-pitfall">
        <h4 class="koza-pitfall-title">${renderLessonInline(block.title)}</h4>
        <div class="koza-pitfall-grid">
          <div class="koza-pitfall-box koza-pitfall-wrong">
            <span class="koza-pitfall-label">${escapeHTML(uiText().temptingMistake)}</span>
            <div class="koza-jp-row">${renderLessonSentence(block.wrong.jp, block.wrong.markup)}</div>
            <p class="koza-en">${renderLessonInline(block.wrong.literal)}</p>
          </div>
          <div class="koza-pitfall-box koza-pitfall-right">
            <span class="koza-pitfall-label">${escapeHTML(uiText().naturalJapanese)}</span>
            <div class="koza-jp-row">${renderLessonSentence(block.right.jp, block.right.markup)}</div>
            <p class="koza-en">${renderLessonInline(block.right.en)}</p>
          </div>
        </div>
        <p class="koza-pitfall-explanation">${renderLessonInline(block.explanation)}</p>
      </div>`;
    }
    if (block.type === "examples") {
      const heading = block.title ? `<h4 class="koza-examples-title">${renderLessonInline(block.title)}</h4>` : "";
      const cards = block.items
        .map(
          (item) => `<div class="koza-example-card">
            <div class="koza-jp-row">${renderLessonSentence(item.jp, item.markup)}</div>
            ${item.literal ? `<p class="koza-literal">Literal: ${renderLessonInline(item.literal)}</p>` : ""}
            <p class="koza-en">${renderLessonInline(item.en)}</p>
            ${item.note ? `<p class="koza-example-note">${renderLessonInline(item.note)}</p>` : ""}
          </div>`,
        )
        .join("");
      return `<div class="koza-examples" data-block-key="${escapeHTML(key)}">
        <div class="koza-block-top">
          <div>${heading}</div>
          <button type="button" class="koza-btn koza-btn-small koza-reveal-translations" data-toggle-reveal="${escapeHTML(key)}" aria-pressed="false">${escapeHTML(uiText().showTranslations)}</button>
        </div>
        <div class="koza-example-list">${cards}</div>
      </div>`;
    }
    if (block.type === "scene") {
      const rawSceneMedia = getSceneMedia(activeSlug, block.title);
      const sceneMedia = rawSceneMedia
        ? localizeMedia(rawSceneMedia, `${activeSlug}.scene.${block.title}`, activeLocaleBundle, activeLocale)
        : null;
      const sceneBannerMarkup = sceneMedia
        ? `<figure class="koza-scene-banner">
            <img src="${escapeHTML(sceneMedia.src)}" alt="${escapeHTML(sceneMedia.alt)}" loading="lazy" decoding="async" width="864" height="576" />
            ${sceneMedia.caption ? `<figcaption>${escapeHTML(sceneMedia.caption)}</figcaption>` : ""}
          </figure>`
        : "";
      const lines = block.lines
        .map(
          (line) => `<div class="koza-dialogue-line">
            <div class="koza-speaker-row">
              <span class="koza-speaker">${escapeHTML(line.speaker)}</span>
              ${line.role ? `<span class="koza-speaker-role">· ${escapeHTML(line.role)}</span>` : ""}
            </div>
            <div class="koza-jp-row">${renderLessonSentence(line.jp, line.markup)}</div>
            ${line.literal ? `<p class="koza-literal">Literal: ${renderLessonInline(line.literal)}</p>` : ""}
            <p class="koza-en">${renderLessonInline(line.en)}</p>
          </div>`,
        )
        .join("");
      return `<div class="koza-scene" data-block-key="${escapeHTML(key)}">
        <div class="koza-block-top">
          <div>
            <h4 class="koza-scene-title">${renderLessonInline(block.title)}</h4>
            <span class="koza-scene-location">${renderLessonInline(block.location)}</span>
          </div>
          <button type="button" class="koza-btn koza-btn-small koza-reveal-translations" data-toggle-reveal="${escapeHTML(key)}" aria-pressed="false">${escapeHTML(uiText().showTranslations)}</button>
        </div>
        ${sceneBannerMarkup}
        <div class="koza-scene-lines">${lines}</div>
        ${block.punchline ? `<p class="koza-punchline">${renderLessonInline(block.punchline)}</p>` : ""}
      </div>`;
    }
    if (block.type === "kanaGrid") {
      const cards = block.chars
        .map((ch) => {
          const item = localizeKanaMnemonic(getKanaMnemonic(ch), activeLocaleBundle, activeLocale);
          if (!item) return "";
          return `<div class="koza-kana-card" lang="${escapeHTML(item._lang || "en")}">
            <div class="koza-kana-card-top">
              <span class="koza-kana-romaji">${escapeHTML(item.romaji)}</span>
              ${audioHTML(item.kana)}
            </div>
            <div class="koza-kana-stage">
              <span class="koza-kana-glyph" lang="ja">${escapeHTML(item.kana)}</span>
              <span class="koza-kana-art">${item.svg}</span>
            </div>
            <strong class="koza-kana-cue">${escapeHTML(item.cue)}</strong>
            <p class="koza-kana-story">${escapeHTML(item.story)}</p>
          </div>`;
        })
        .join("");
      return `<div class="koza-kana-grid-block" data-block-key="${escapeHTML(key)}" data-kana-view="side-by-side">
        <div class="koza-block-top">
          <div>
            <h4 class="koza-kana-grid-title">${escapeHTML(block.title)}</h4>
            ${block.subtitle ? `<span class="koza-scene-location">${escapeHTML(block.subtitle)}</span>` : ""}
          </div>
          <div class="koza-kana-mode-toggle" role="group" aria-label="Shape comparison view" data-i18n-scope>
            <button type="button" class="koza-btn koza-btn-small" data-kana-view-btn="side-by-side" aria-pressed="true">${escapeHTML(uiText().sideBySide)}</button>
            <button type="button" class="koza-btn koza-btn-small" data-kana-view-btn="overlap" aria-pressed="false">${escapeHTML(uiText().overlapped)}</button>
          </div>
        </div>
        <div class="koza-kana-cards">${cards}</div>
      </div>`;
    }
    return "";
  }

  function updateChecksStatus() {
    if (!currentContent) return;
    const total = currentContent.miniChecks.length;
    const answered = currentCheckAnswers.size;
    resetChecksButton.hidden = answered === 0;
    if (answered === 0) {
      checksStatus.textContent = uiText().checksPrompt;
      return;
    }
    let correct = 0;
    for (const check of currentContent.miniChecks) {
      if (currentCheckAnswers.get(check.id) === check.answerIndex) correct++;
    }
    checksStatus.textContent = uiText().checksProgress(answered, total, correct);
  }

  /** @param {import("./lessons/curriculum.js").LessonContent} content */
  function renderChecks(content) {
    currentCheckAnswers = new Map();
    const cardsMarkup = content.miniChecks
      .map(
        (check, idx) => `<div class="koza-check-card" data-check-id="${escapeHTML(check.id)}">
          <p class="koza-check-prompt">${idx + 1}. ${renderLessonInline(check.prompt)}</p>
          ${
            check.contextJp
              ? `<div class="koza-check-context">${renderLessonSentence(check.contextJp, check.contextMarkup || check.contextJp)}</div>`
              : ""
          }
          <div class="koza-check-choices" role="group" aria-label="${escapeHTML(`Choices for question ${idx + 1}`)}">
            ${check.choices
              .map(
                (choice, choiceIdx) => `<button
                  type="button"
                  class="koza-choice-btn"
                  data-check-choice="${escapeHTML(check.id)}"
                  data-choice-index="${choiceIdx}"
                >${renderLessonInline(choice)}</button>`,
              )
              .join("")}
          </div>
          <p class="koza-check-feedback" id="feedback-${escapeHTML(check.id)}" hidden></p>
        </div>`,
      )
      .join("");
    setHTML(lessonChecksList, cardsMarkup);
    updateChecksStatus();
  }

  function syncActiveCompletionUI() {
    const isDone = completedSlugs.has(activeSlug);
    lessonCompletedBadge.hidden = !isDone;
    markCompleteButton.setAttribute("aria-pressed", String(isDone));
    markCompleteButton.textContent = isDone ? uiText().completedUnread : uiText().markComplete;
    markCompleteButton.classList.toggle("koza-btn-primary", !isDone);
  }

  /**
   * @param {import("./lessons/curriculum.js").LessonMeta} rawMeta
   * @param {import("./lessons/curriculum.js").LessonContent} rawContent
   */
  function renderLesson(rawMeta, rawContent) {
    currentRawMeta = rawMeta;
    currentRawContent = rawContent;
    const meta = localizeLessonMeta(rawMeta, activeLocaleBundle, activeLocale);
    const localized = localizeLessonContent(rawContent, activeLocaleBundle, activeLocale);
    const content = localized.content;
    const rawWrapUp = LESSON_WRAP_UPS[meta.slug];
    if (!rawWrapUp) throw new Error(`Missing wrap-up for lesson: ${meta.slug}`);
    const wrapUpResult = localizeWrapUp(meta.slug, rawWrapUp, activeLocaleBundle, activeLocale);
    const wrapUp = wrapUpResult.text;
    wrapUpLanguageNote.hidden = !wrapUpResult.fallback;
    lessonWrapUpText.lang = wrapUpResult.lang;
    lessonArticle.lang = localized.lang;
    currentContent = content;
    const estimate = estimateLessonLength(content);
    const readMinutes = meta.readingMinutes || estimate.minutes;

    lessonPositionBadge.textContent = uiText().lessonOf(meta.number, CURRICULUM.length);
    lessonLevelBadge.textContent = meta.levelBadge;
    lessonTimeBadge.textContent = uiText().minRead(readMinutes);
    lessonTitle.textContent = `${meta.number}. ${meta.title}`;
    lessonSubtitle.textContent = meta.subtitle;

    setHTML(lessonFocusList, meta.focusPoints.map((point) => `<li>${escapeHTML(point)}</li>`).join(""));

    setHTML(
      lessonToc,
      `<span class="koza-toc-label" data-i18n-scope>In this lesson:</span>${content.sections
        .map(
          (section) =>
            `<a href="#section-${escapeHTML(section.id)}" data-section-jump="section-${escapeHTML(section.id)}">${renderLessonInline(section.heading)}</a>`,
        )
        .join(
          "",
        )}<a href="#lessonWrapUpSection" data-section-jump="lessonWrapUpSection" data-i18n-scope>Wrapping it up</a><a href="#lessonVocabSection" data-section-jump="lessonVocabSection" data-i18n-scope>Vocabulary</a><a href="#lessonChecksSection" data-section-jump="lessonChecksSection" data-i18n-scope>Quick check</a>`,
    );

    const rawHeroMedia = getLessonHeroMedia(meta.slug);
    const heroMedia = rawHeroMedia
      ? localizeMedia(rawHeroMedia, `${meta.slug}.hero`, activeLocaleBundle, activeLocale)
      : null;
    const heroBannerMarkup = heroMedia
      ? `<figure class="koza-hero-banner">
          <img src="${escapeHTML(heroMedia.src)}" alt="${escapeHTML(heroMedia.alt)}" loading="eager" decoding="async" width="864" height="576" />
          ${heroMedia.caption ? `<figcaption>${escapeHTML(heroMedia.caption)}</figcaption>` : ""}
        </figure>`
      : "";
    setHTML(
      lessonHook,
      `${heroBannerMarkup}<span class="koza-hook-setting">${renderLessonInline(content.hook.setting)}</span><p>${renderLessonInline(content.hook.text)}</p>`,
    );

    setHTML(
      lessonSections,
      content.sections
        .map((section, sIdx) => {
          return `<section class="koza-section" id="section-${escapeHTML(section.id)}" aria-labelledby="heading-${escapeHTML(section.id)}">
            <h3 id="heading-${escapeHTML(section.id)}">${renderLessonInline(section.heading)}</h3>
            ${section.blocks
              .map((block, bIdx) => {
                const rawMedia = getSectionMedia(meta.slug, section.id, bIdx);
                const media = rawMedia
                  ? localizeMedia(
                      rawMedia,
                      `${meta.slug}.section.${section.id}:${bIdx}`,
                      activeLocaleBundle,
                      activeLocale,
                    )
                  : null;
                const banner = media
                  ? `<figure class="koza-scene-banner koza-section-banner">
                    <img src="${escapeHTML(media.src)}" alt="${escapeHTML(media.alt)}" loading="lazy" decoding="async" width="864" height="576" />
                    ${media.caption ? `<figcaption>${escapeHTML(media.caption)}</figcaption>` : ""}
                  </figure>`
                  : "";
                return renderBlock(block, `${sIdx}-${bIdx}`) + banner;
              })
              .join("")}
            ${lessonConjugationTables(meta.slug, section.id)
              .map((rawTable) => {
                const table = localizeConjugationTable(rawTable, activeLocaleBundle, activeLocale);
                return `
              <div class="koza-conjugation">
                <h4>${escapeHTML(table.title)}</h4>
                <p>${escapeHTML(table.note)}</p>
                ${table.columns.length > 1 ? `<p class="koza-conjugation-hint">${escapeHTML(uiText().scrollForms)}</p>` : ""}
                <div class="koza-conjugation-scroll" role="region" aria-label="${escapeHTML(table.title)}" tabindex="0">
                  <table${table.columns.length === 1 ? ' class="koza-conjugation-compact"' : ""}>
                    <caption class="koza-sr-only">${escapeHTML(table.title)}</caption>
                    <thead><tr><th scope="col">${escapeHTML(uiText().typeAndExample)}</th>${table.columns.map((column) => `<th scope="col">${escapeHTML(column)}</th>`).join("")}</tr></thead>
                    <tbody>${table.rows
                      .map(
                        (row) => `<tr>
                      <th scope="row"><span>${escapeHTML(row.label)}</span>${japaneseHTML(row.example.word, row.example.reading)}</th>
                      ${row.cells.map((cell) => `<td><span class="koza-conjugation-form">${japaneseHTML(cell.word, cell.reading)}${audioHTML(cell.word)}</span></td>`).join("")}
                    </tr>`,
                      )
                      .join("")}</tbody>
                  </table>
                </div>
              </div>`;
              })
              .join("")}
          </section>`;
        })
        .join(""),
    );

    lessonWrapUpSection.hidden = false;
    setHTML(lessonWrapUpText, renderLessonText(wrapUp));

    setHTML(
      lessonVocabGrid,
      content.vocabulary
        .map(
          (item) => `<div class="koza-vocab-card">
            <div class="koza-vocab-term">
              <span>${japaneseHTML(item.word, item.reading)}</span>
              ${audioHTML(item.reading || item.word)}
            </div>
            <span class="koza-vocab-meaning">${renderLessonInline(item.meaning)}</span>
            ${item.note ? `<p class="koza-vocab-note">${renderLessonInline(item.note)}</p>` : ""}
          </div>`,
        )
        .join(""),
    );

    renderChecks(content);
    setHTML(lessonTakeawayText, renderLessonInline(content.takeaway));
    completionNote.textContent = "";
    syncActiveCompletionUI();

    const rawPrevMeta = CURRICULUM[meta.number - 2] || null;
    const rawNextMeta = CURRICULUM[meta.number] || null;
    const prevMeta = rawPrevMeta ? localizeLessonMeta(rawPrevMeta, activeLocaleBundle, activeLocale) : null;
    const nextMeta = rawNextMeta ? localizeLessonMeta(rawNextMeta, activeLocaleBundle, activeLocale) : null;
    const nextCheckpoint = CHECKPOINT_GROUPS.find((group) => group.end === meta.number);
    prevLessonButton.hidden = !prevMeta;
    if (prevMeta) {
      prevLessonButton.dataset.targetSlug = prevMeta.slug;
      prevLessonLabel.textContent = `${prevMeta.number}. ${prevMeta.title}`;
    }
    nextLessonButton.hidden = !nextMeta && !nextCheckpoint;
    nextLessonButton.querySelector("small").textContent = nextCheckpoint ? uiText().nextReview : uiText().nextLesson;
    if (nextCheckpoint) {
      nextLessonButton.dataset.targetCheckpoint = `${nextCheckpoint.id}-study`;
      delete nextLessonButton.dataset.targetSlug;
      nextLessonLabel.textContent = uiText().vocabKanjiStudy;
    } else if (nextMeta) {
      delete nextLessonButton.dataset.targetCheckpoint;
      nextLessonButton.dataset.targetSlug = nextMeta.slug;
      nextLessonLabel.textContent = `${nextMeta.number}. ${nextMeta.title}`;
    }

    setHTML(
      lessonToolsGrid,
      content.practiceTools
        .map((tool) => {
          const iconSlug = tool.file.replace(/\.html$/, "");
          const href = `./${publicPath(tool.file)}`;
          return `<a class="koza-tool-card" href="${escapeHTML(href)}">
            <span class="koza-tool-card-top">
              <img src="/tool-icons/${escapeHTML(iconSlug)}.webp" alt="" width="24" height="24">
              <strong>${escapeHTML(tool.name)}</strong>
            </span>
            <span class="koza-tool-action">${escapeHTML(tool.action)} →</span>
            <p class="koza-tool-reason">${renderLessonInline(tool.reason)}</p>
          </a>`;
        })
        .join(""),
    );
  }

  /**
   * @param {string} requestedSlug
   * @param {{ updateHistory?: "push" | "replace" | "none", focusHeading?: boolean }} [options]
   */
  async function openLesson(requestedSlug, { updateHistory = "push", focusHeading = false } = {}) {
    const requestId = ++activeRequestId;
    checkpoint.hide();
    activeCheckpoint = null;
    const meta = findLessonMeta(requestedSlug);

    if (!meta) {
      lessonLoadingState.hidden = true;
      lessonArticle.hidden = true;
      lessonPlannedState.hidden = true;
      lessonErrorState.hidden = false;
      retryLessonButton.hidden = true;
      lessonErrorMessage.textContent = `Could not find a lesson matching "${requestedSlug}". Choose any ordered lesson from the curriculum or start from Lesson 1.`;
      return;
    }

    activeSlug = meta.slug;
    selectedStage = meta.stage;
    renderCurriculumNav();

    if (updateHistory !== "none") {
      const url = new URL(location.href);
      url.searchParams.delete("checkpoint");
      if (meta.number === 1 && !url.searchParams.has("lesson") && updateHistory === "replace") {
        // Keep clean /koza URL on initial default entry unless explicitly requested.
      } else {
        url.searchParams.set("lesson", meta.slug);
        if (updateHistory === "push") history.pushState({ lesson: meta.slug }, "", url);
        else history.replaceState({ lesson: meta.slug }, "", url);
      }
    }

    lessonErrorState.hidden = true;
    lessonPlannedState.hidden = true;
    lessonLoadingState.hidden = false;

    try {
      const currentLocale = document.documentElement.dataset.interfaceLanguage || "en";
      if (currentLocale !== "en" && activeLocaleBundle?.locale !== currentLocale) {
        activeLocale = currentLocale;
        activeLocaleBundle = await loadKozaLocale(currentLocale);
      }
      const loaded = await loadLessonBySlug(meta.slug);
      if (requestId !== activeRequestId || !loaded) return;
      lessonLoadingState.hidden = true;
      if (!loaded.content) {
        lessonArticle.hidden = true;
        lessonPlannedState.hidden = false;
        plannedPositionBadge.textContent = `Lesson ${meta.number} of ${CURRICULUM.length}`;
        plannedLevelBadge.textContent = meta.levelBadge;
        plannedTitle.textContent = `${meta.number}. ${meta.title}`;
        plannedSubtitle.textContent = meta.subtitle;
        plannedSummary.textContent = meta.summary;
        setHTML(plannedFocusList, meta.focusPoints.map((point) => `<li>${escapeHTML(point)}</li>`).join(""));
        const prevMeta = CURRICULUM[meta.number - 2] || null;
        const nextMeta = CURRICULUM[meta.number] || null;
        plannedPrevButton.hidden = !prevMeta;
        if (prevMeta) {
          plannedPrevButton.dataset.targetSlug = prevMeta.slug;
          plannedPrevButton.textContent = `← Lesson ${prevMeta.number}`;
        }
        plannedNextButton.hidden = !nextMeta;
        if (nextMeta) {
          plannedNextButton.dataset.targetSlug = nextMeta.slug;
          plannedNextButton.textContent = `Lesson ${nextMeta.number} →`;
        }
        if (window.matchMedia("(max-width: 960px)").matches && focusHeading) {
          curriculumDrawer.open = false;
        }
        if (focusHeading) {
          lessonPlannedState.scrollIntoView({ behavior: "smooth", block: "start" });
          plannedTitle.focus({ preventScroll: true });
        }
        return;
      }
      lessonArticle.hidden = false;
      renderLesson(loaded.meta, loaded.content);
      if (window.matchMedia("(max-width: 960px)").matches && focusHeading) {
        curriculumDrawer.open = false;
      }
      if (focusHeading) {
        lessonArticle.scrollIntoView({ behavior: "smooth", block: "start" });
        lessonTitle.focus({ preventScroll: true });
      }
    } catch (error) {
      if (requestId !== activeRequestId) return;
      console.error("Failed to load lesson:", error);
      lessonLoadingState.hidden = true;
      lessonArticle.hidden = true;
      lessonPlannedState.hidden = true;
      lessonErrorState.hidden = false;
      retryLessonButton.hidden = false;
      retryLessonButton.dataset.retrySlug = meta.slug;
      lessonErrorMessage.textContent = "This lesson could not be loaded right now. Please try again.";
    }
  }

  /**
   * @param {string} id
   * @param {{updateHistory?: "push" | "replace" | "none", focusHeading?: boolean}} [options]
   */
  async function openCheckpoint(id, { updateHistory = "push", focusHeading = false } = {}) {
    const type = id.endsWith("-study")
      ? "study"
      : id.endsWith("-quiz")
        ? "quiz"
        : id.endsWith("-reading")
          ? "reading"
          : null;
    const group = type ? CHECKPOINT_GROUPS.find((item) => `${item.id}-${type}` === id) : null;
    ++activeRequestId;
    checkpoint.hide();
    activeCheckpoint = null;
    lessonLoadingState.hidden = true;
    lessonArticle.hidden = true;
    lessonPlannedState.hidden = true;
    if (!group || !type || (type === "reading" && !readingPracticeFor(group.id))) {
      lessonErrorState.hidden = false;
      retryLessonButton.hidden = true;
      lessonErrorMessage.textContent = "This review could not be found. Choose a lesson or review from the curriculum.";
      return;
    }
    activeCheckpoint = id;
    activeSlug = CURRICULUM[group.end - 1].slug;
    selectedStage = group.stage;
    lessonErrorState.hidden = true;
    if (updateHistory !== "none") {
      const url = new URL(location.href);
      url.searchParams.delete("lesson");
      url.searchParams.set("checkpoint", id);
      if (updateHistory === "push") history.pushState({ checkpoint: id }, "", url);
      else history.replaceState({ checkpoint: id }, "", url);
    }
    renderCurriculumNav();
    const showing = checkpoint.show(group, type);
    if (window.matchMedia("(max-width: 960px)").matches && focusHeading) curriculumDrawer.open = false;
    if (focusHeading) {
      checkpointArticle.scrollIntoView({ behavior: "smooth", block: "start" });
      checkpointArticle.querySelector("h2")?.focus({ preventScroll: true });
    }
    await showing;
  }

  // Event listeners
  for (const control of [readingSizeSelect, showTranslationsToggle, literalGlossToggle, fontChoice]) {
    control.addEventListener("change", applyReaderSettings);
  }

  /** @param {Event} event @param {boolean} openDrawer */
  function handleStageClick(event, openDrawer) {
    const target = /** @type {HTMLElement | null} */ (event.target);
    const btn = target?.closest("[data-stage-select]");
    if (!btn) return;
    const stageId = /** @type {import("./lessons/curriculum.js").StageId | null} */ (
      btn.getAttribute("data-stage-select")
    );
    if (stageId) selectStage(stageId, { openDrawer });
  }

  stageStrip.addEventListener("click", (event) => handleStageClick(event, true));
  sidebarStageTabs.addEventListener("click", (event) => handleStageClick(event, false));
  stagePagerRow.addEventListener("click", (event) => handleStageClick(event, false));

  lessonSearchInput.addEventListener("input", () => {
    searchQuery = lessonSearchInput.value;
    renderCurriculumNav();
  });

  clearSearchButton.addEventListener("click", () => {
    searchQuery = "";
    lessonSearchInput.value = "";
    renderCurriculumNav();
    lessonSearchInput.focus();
  });

  plannedPrevButton.addEventListener("click", () => {
    const slug = plannedPrevButton.dataset.targetSlug;
    if (slug) void openLesson(slug, { updateHistory: "push", focusHeading: true });
  });

  plannedNextButton.addEventListener("click", () => {
    const slug = plannedNextButton.dataset.targetSlug;
    if (slug) void openLesson(slug, { updateHistory: "push", focusHeading: true });
  });

  curriculumNav.addEventListener("click", (event) => {
    const target = /** @type {HTMLElement | null} */ (event.target);
    const checkpointButton = /** @type {HTMLElement | null} */ (target?.closest("[data-checkpoint-entry]"));
    if (checkpointButton?.dataset.checkpointEntry) {
      void openCheckpoint(checkpointButton.dataset.checkpointEntry, { focusHeading: true });
      return;
    }
    const btn = target?.closest("[data-lesson-slug]");
    if (!btn) return;
    const slug = btn.getAttribute("data-lesson-slug");
    if (slug) void openLesson(slug, { updateHistory: "push", focusHeading: true });
  });

  continueLessonButton.addEventListener("click", () => {
    const slug = continueLessonButton.dataset.targetSlug || CURRICULUM[0].slug;
    void openLesson(slug, { updateHistory: "push", focusHeading: true });
  });

  prevLessonButton.addEventListener("click", () => {
    const slug = prevLessonButton.dataset.targetSlug;
    if (slug) void openLesson(slug, { updateHistory: "push", focusHeading: true });
  });

  nextLessonButton.addEventListener("click", () => {
    const checkpointId = nextLessonButton.dataset.targetCheckpoint;
    if (checkpointId) {
      void openCheckpoint(checkpointId, { focusHeading: true });
      return;
    }
    const slug = nextLessonButton.dataset.targetSlug;
    if (slug) void openLesson(slug, { updateHistory: "push", focusHeading: true });
  });

  retryLessonButton.addEventListener("click", () => {
    const slug = retryLessonButton.dataset.retrySlug || activeSlug;
    void openLesson(slug, { updateHistory: "none", focusHeading: true });
  });

  fallbackLessonOneButton.addEventListener("click", () => {
    void openLesson(PUBLISHED_LESSONS[0].slug, { updateHistory: "replace", focusHeading: true });
  });

  plannedOpenAvailableButton.addEventListener("click", () => {
    const recommended = nextRecommendedMeta();
    void openLesson(recommended.slug, { updateHistory: "push", focusHeading: true });
  });

  markCompleteButton.addEventListener("click", () => {
    if (completedSlugs.has(activeSlug)) {
      completedSlugs.delete(activeSlug);
      completionNote.textContent = "Marked as unread.";
    } else {
      completedSlugs.add(activeSlug);
      const pubIdx = PUBLISHED_LESSONS.findIndex((item) => item.slug === activeSlug);
      const nextMeta = pubIdx >= 0 && pubIdx + 1 < PUBLISHED_LESSONS.length ? PUBLISHED_LESSONS[pubIdx + 1] : null;
      const review = CHECKPOINT_GROUPS.find((group) => group.end === findLessonMeta(activeSlug)?.number);
      completionNote.textContent = review
        ? "Saved! Continue to the vocabulary and kanji review."
        : nextMeta
          ? `Saved! Ready for Lesson ${nextMeta.number}: ${nextMeta.title}.`
          : "Congratulations — you completed all lessons!";
    }
    persistCompleted();
    renderOverview();
    renderCurriculumNav();
    syncActiveCompletionUI();
  });

  lessonToc.addEventListener("click", (event) => {
    const target = /** @type {HTMLElement | null} */ (event.target);
    const link = /** @type {HTMLAnchorElement | null} */ (target?.closest("[data-section-jump]"));
    if (!link) return;
    event.preventDefault();
    const id = link.dataset.sectionJump;
    const section = id ? document.getElementById(id) : null;
    if (!section) return;
    const heading = section.querySelector("h3") || section;
    heading.setAttribute("tabindex", "-1");
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    heading.focus({ preventScroll: true });
  });

  lessonSections.addEventListener("click", (event) => {
    const target = /** @type {HTMLElement | null} */ (event.target);
    const viewBtn = /** @type {HTMLButtonElement | null} */ (target?.closest("[data-kana-view-btn]"));
    if (viewBtn) {
      const gridBlock = viewBtn.closest(".koza-kana-grid-block");
      const mode = viewBtn.dataset.kanaViewBtn;
      if (gridBlock && (mode === "side-by-side" || mode === "overlap")) {
        gridBlock.setAttribute("data-kana-view", mode);
        for (const btn of gridBlock.querySelectorAll("[data-kana-view-btn]")) {
          btn.setAttribute("aria-pressed", String(btn.getAttribute("data-kana-view-btn") === mode));
        }
      }
      return;
    }
    const revealBtn = /** @type {HTMLButtonElement | null} */ (target?.closest("[data-toggle-reveal]"));
    if (!revealBtn) return;
    const container = revealBtn.closest("[data-block-key]");
    if (!container) return;
    const nextRevealed = container.getAttribute("data-revealed") !== "true";
    container.setAttribute("data-revealed", String(nextRevealed));
    revealBtn.setAttribute("aria-pressed", String(nextRevealed));
    revealBtn.textContent = nextRevealed ? uiText().hideTranslations : uiText().showTranslations;
  });

  lessonChecksList.addEventListener("click", (event) => {
    if (!currentContent) return;
    const target = /** @type {HTMLElement | null} */ (event.target);
    const choiceBtn = /** @type {HTMLButtonElement | null} */ (target?.closest("[data-check-choice]"));
    if (!choiceBtn) return;
    const checkId = choiceBtn.dataset.checkChoice || "";
    const choiceIndex = Number(choiceBtn.dataset.choiceIndex);
    const check = currentContent.miniChecks.find((item) => item.id === checkId);
    if (!check || !Number.isInteger(choiceIndex)) return;

    currentCheckAnswers.set(checkId, choiceIndex);
    const card = choiceBtn.closest("[data-check-id]");
    if (card) {
      for (const btn of card.querySelectorAll("[data-check-choice]")) {
        const idx = Number(btn.getAttribute("data-choice-index"));
        btn.removeAttribute("data-state");
        if (idx === check.answerIndex) btn.setAttribute("data-state", "correct");
        else if (idx === choiceIndex) btn.setAttribute("data-state", "wrong");
      }
    }
    const feedback = document.getElementById(`feedback-${checkId}`);
    if (feedback) {
      const isCorrect = choiceIndex === check.answerIndex;
      feedback.hidden = false;
      feedback.dataset.correct = String(isCorrect);
      setHTML(
        feedback,
        `<strong>${isCorrect ? uiText().spotOn : uiText().notQuite}</strong> ${renderLessonInline(check.explanation)}`,
      );
    }
    updateChecksStatus();
  });

  resetChecksButton.addEventListener("click", () => {
    if (currentContent) renderChecks(currentContent);
  });

  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(location.search);
    const requestedCheckpoint = params.get("checkpoint");
    if (requestedCheckpoint) void openCheckpoint(requestedCheckpoint, { updateHistory: "none" });
    else void openLesson(params.get("lesson") || CURRICULUM[0].slug, { updateHistory: "none", focusHeading: false });
  });

  // Keep curriculum drawer collapsed on mobile and expanded on desktop across resizes
  const mobileLayoutQuery = window.matchMedia("(max-width: 960px)");
  const syncDrawerForViewport = () => {
    curriculumDrawer.open = !mobileLayoutQuery.matches;
  };
  syncDrawerForViewport();
  mobileLayoutQuery.addEventListener("change", syncDrawerForViewport);

  subscribeCloudSync((snapshot) => {
    const nextSignedIn = Boolean(snapshot.signedIn);
    if (nextSignedIn !== isSignedIn) {
      isSignedIn = nextSignedIn;
      renderStageControls();
    }
  });

  // Initial boot
  renderCast();
  renderOverview();
  applyReaderSettings();
  void syncKozaLocale();
  const initialParams = new URLSearchParams(location.search);
  const initialCheckpoint = initialParams.get("checkpoint");
  if (initialCheckpoint) void openCheckpoint(initialCheckpoint, { updateHistory: "replace" });
  else
    void openLesson(initialParams.get("lesson") || CURRICULUM[0].slug, {
      updateHistory: "replace",
      focusHeading: false,
    });
})();
