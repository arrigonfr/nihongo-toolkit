// @ts-check

import { fetchJSON } from "../api.js";
import { escapeHTML, setHTML } from "../html.js";
import { audioHTML, japaneseHTML, readingsHTML, sentenceHTML } from "../study-controls.js";
import { bindToolBucket } from "../study-store.js";
import {
  buildCheckpointMaterial,
  CHECKPOINT_GROUPS,
  checkpointKanaReading,
  singleCheckpointWord,
} from "./checkpoint-content.js";
import { CURRICULUM, loadLessonBySlug } from "./curriculum.js";
import { loadKozaLocale, localizeLessonContent } from "./i18n/index.js";
import { renderLessonInline } from "./inline-format.js";
import { readingNotesFor } from "./reading-notes.js";
import { readingPracticeFor } from "./reading-practice.js";

/** @typedef {typeof CHECKPOINT_GROUPS[number]} CheckpointGroup */
/** @typedef {import("./curriculum.js").LessonContent} LessonContent */
/** @typedef {import("./checkpoint-content.js").CheckpointQuestion} Question */

/**
 * @param {HTMLElement} container
 * @param {{onNavigate: (target: {lesson?: string, checkpoint?: string}) => void, onProgress: () => void}} options
 */
export function mountLessonCheckpoint(container, { onNavigate, onProgress }) {
  let generation = 0;
  /** @type {AbortController | null} */
  let controller = null;
  /** @type {CheckpointGroup | null} */
  let activeGroup = null;
  /** @type {"study" | "quiz" | "reading" | null} */
  let activeType = null;
  /** @type {Map<string, number>} */
  let answers = new Map();
  /** @type {Question[]} */
  let questions = [];
  /** @type {Map<string, {itemKey: string, term?: string, data?: Record<string, unknown>}>} */
  let entries = new Map();
  /** @type {Set<string>} */
  const pending = new Set();
  let legacyCompleted = false;
  let legacyError = false;
  let progressError = false;
  let saving = false;
  /** @type {Awaited<ReturnType<typeof bindToolBucket>> | null} */
  let bucket = null;

  /** @param {CheckpointGroup} group */
  const isCompleted = (group) =>
    entries.has(group.id) || pending.has(group.id) || (group.id === "13-14" && legacyCompleted);

  async function bindProgress() {
    try {
      bucket = await bindToolBucket({
        tool: "koza-checkpoints",
        bucket: "known",
        hasLocalStorageValue: false,
        currentEntries: [...entries.values()],
        onHydrate: (records) => {
          entries = new Map(
            records.map((record) => [
              record.itemKey,
              {
                itemKey: record.itemKey,
                term: record.term,
                ...(record.data ? { data: record.data } : {}),
              },
            ]),
          );
          updateStatus();
          onProgress();
        },
      });
      progressError = false;
      if (pending.size) await saveProgress();
      else updateStatus();
    } catch (error) {
      console.error("Could not load checkpoint progress:", error);
      progressError = true;
      updateStatus();
    }
  }
  void bindProgress();
  async function bindLegacyProgress() {
    try {
      await bindToolBucket({
        tool: "koza-checkpoint-after-14",
        bucket: "known",
        hasLocalStorageValue: false,
        currentEntries: [],
        onHydrate: (records) => {
          legacyCompleted = records.some((record) => record.itemKey === "after-14");
          updateStatus();
          onProgress();
        },
      });
      legacyError = false;
    } catch (error) {
      console.error("Could not load earlier checkpoint progress:", error);
      legacyError = true;
    }
    updateStatus();
  }
  void bindLegacyProgress();

  async function saveProgress() {
    if (!bucket || saving || !pending.size) return;
    saving = true;
    const savingIds = [...pending];
    for (const id of savingIds) {
      entries.set(id, { itemKey: id, term: `Lessons ${id} quiz` });
    }
    try {
      await bucket.save([...entries.values()]);
      for (const id of savingIds) pending.delete(id);
      progressError = false;
    } catch (error) {
      console.error("Could not save checkpoint progress:", error);
      progressError = true;
    }
    saving = false;
    updateStatus();
    onProgress();
    if (!progressError && pending.size) void saveProgress();
  }

  function updateStatus() {
    const status = container.querySelector("[data-checkpoint-status]");
    if (!status || !activeGroup) return;
    const locale = document.documentElement.dataset.interfaceLanguage || "en";
    const ui = CP_UI[locale] || CP_UI.en;
    if (progressError || legacyError) {
      setHTML(
        status,
        `${escapeHTML(ui.progressError)} <button type="button" class="koza-btn koza-btn-small" data-checkpoint-save-retry>${escapeHTML(ui.retryProgress)}</button>`,
      );
      return;
    }
    const correct = questions.filter((question) => answers.get(question.id) === question.answerIndex).length;
    status.textContent = isCompleted(activeGroup)
      ? ui.quizCompleted(correct, questions.length)
      : ui.quizProgress(correct, questions.length);
  }

  function hide() {
    generation++;
    controller?.abort();
    controller = null;
    activeGroup = null;
    activeType = null;
    answers = new Map();
    questions = [];
    container.hidden = true;
    setHTML(container, "");
  }

  const CP_UI = {
    en: {
      studyTitle: "Vocabulary & kanji study",
      quizTitle: "Practice quiz",
      readingTitle: "Reading practice",
      lessonsRange: (a, b) => `Lessons ${a}–${b}`,
      lessonNum: (n) => `Lesson ${n}`,
      coreVocab: "Core vocabulary & expressions",
      coreVocabNote:
        "Lesson vocabulary and related dictionary words. JLPT levels are community study estimates, not official classifications.",
      supplemental: "Related dictionary word",
      supplementalFallback: "Related dictionary definitions are in English.",
      kanjiExampleCue: (word) => `Remember this character in ${word}.`,
      kanjiCues: "Kanji memory cues",
      kanjiCuesNote:
        "Readings vary by word. These original memory cues are imagined associations, not character histories.",
      meanings: "Meanings:",
      noneListed: "None listed",
      memoryCue: "Memory cue:",
      englishFallback: "Review content is in English.",
      readingFallback: "Translations are in English.",
      readingNotes: "Vocabulary and kanji notes",
      readingNotesSource:
        "These selected words and individual kanji have higher study estimates than this stage. Estimates are not official JLPT levels, and word and kanji levels can differ.",
      readingWords: "Words",
      readingKanji: "Individual kanji",
      sourcesNote:
        "Lesson vocabulary is supplemented by OpenJLPT dictionary words and study estimates; kanji data is from KANJIDIC.",
      sourcesLink: "Sources and licenses",
      practiceAndReview: "Practice and review",
      correct: "Correct!",
      notQuite: "Not quite. Try another answer.",
      vocabCategory: "Vocabulary",
      lessonReview: (n) => `Lesson ${n} review`,
      progressError: "Progress could not be loaded or saved.",
      retryProgress: "Retry progress",
      quizCompleted: (c, t) => `Quiz completed. ${c} of ${t} correct in this attempt.`,
      quizProgress: (c, t) => `${c} of ${t} correct. You can retry any answer.`,
    },
    es: {
      studyTitle: "Estudio de vocabulario y kanji",
      quizTitle: "Cuestionario de práctica",
      readingTitle: "Práctica de lectura",
      lessonsRange: (a, b) => `Lecciones ${a}–${b}`,
      lessonNum: (n) => `Lección ${n}`,
      coreVocab: "Vocabulario y expresiones clave",
      coreVocabNote:
        "Vocabulario de las lecciones y palabras relacionadas del diccionario. Los niveles JLPT son estimaciones de estudio, no clasificaciones oficiales.",
      supplemental: "Palabra relacionada del diccionario",
      supplementalFallback: "Las definiciones del diccionario están en inglés.",
      kanjiExampleCue: (word) => `Recuerda este carácter en ${word}.`,
      kanjiCues: "Pistas de memoria para kanji",
      kanjiCuesNote: "Las lecturas varían según la palabra. Estas pistas son asociaciones imaginadas, no etimologías.",
      meanings: "Significados:",
      noneListed: "Ninguna registrada",
      memoryCue: "Pista de memoria:",
      englishFallback: "El contenido del repaso está en inglés.",
      readingFallback: "Las traducciones están en inglés.",
      readingNotes: "Notas de vocabulario y kanji",
      readingNotesSource:
        "Estas palabras y kanji individuales tienen estimaciones de estudio superiores a esta etapa. No son niveles oficiales del JLPT y el nivel de una palabra puede diferir del de sus kanji.",
      readingWords: "Palabras",
      readingKanji: "Kanji individuales",
      sourcesNote:
        "El vocabulario de las lecciones se complementa con palabras y estimaciones de OpenJLPT; los datos de kanji provienen de KANJIDIC.",
      sourcesLink: "Fuentes y licencias",
      practiceAndReview: "Práctica y repaso",
      correct: "¡Correcto!",
      notQuite: "Casi. Prueba otra respuesta.",
      vocabCategory: "Vocabulario",
      lessonReview: (n) => `Repaso de la Lección ${n}`,
      progressError: "No se pudo cargar o guardar el progreso.",
      retryProgress: "Reintentar progreso",
      quizCompleted: (c, t) => `Cuestionario completado. ${c} de ${t} correctas en este intento.`,
      quizProgress: (c, t) => `${c} de ${t} correctas. Puedes volver a intentar cualquier respuesta.`,
    },
    pt: {
      studyTitle: "Estudo de vocabulário e kanji",
      quizTitle: "Questionário de prática",
      readingTitle: "Prática de leitura",
      lessonsRange: (a, b) => `Lições ${a}–${b}`,
      lessonNum: (n) => `Lição ${n}`,
      coreVocab: "Vocabulário e expressões essenciais",
      coreVocabNote:
        "Vocabulário das lições e palavras relacionadas do dicionário. Os níveis JLPT são estimativas de estudo, não classificações oficiais.",
      supplemental: "Palavra relacionada do dicionário",
      supplementalFallback: "As definições do dicionário estão em inglês.",
      kanjiExampleCue: (word) => `Lembre este caractere em ${word}.`,
      kanjiCues: "Pistas de memória para kanji",
      kanjiCuesNote: "As leituras variam conforme a palavra. Estas pistas são associações imaginadas, não etimologias.",
      meanings: "Significados:",
      noneListed: "Nenhuma registrada",
      memoryCue: "Pista de memória:",
      englishFallback: "O conteúdo da revisão está em inglês.",
      readingFallback: "As traduções estão em inglês.",
      readingNotes: "Notas de vocabulário e kanji",
      readingNotesSource:
        "Estas palavras e kanji individuais têm estimativas de estudo superiores a esta etapa. Não são níveis oficiais do JLPT e o nível de uma palavra pode ser diferente do de seus kanji.",
      readingWords: "Palavras",
      readingKanji: "Kanji individuais",
      sourcesNote:
        "O vocabulário das lições é complementado com palavras e estimativas do OpenJLPT; os dados de kanji vêm do KANJIDIC.",
      sourcesLink: "Fontes e licenças",
      practiceAndReview: "Prática e revisão",
      correct: "Correto!",
      notQuite: "Quase. Tente outra resposta.",
      vocabCategory: "Vocabulário",
      lessonReview: (n) => `Revisão da Lição ${n}`,
      progressError: "Não foi possível carregar ou salvar o progresso.",
      retryProgress: "Tentar progresso novamente",
      quizCompleted: (c, t) => `Questionário concluído. ${c} de ${t} corretas nesta tentativa.`,
      quizProgress: (c, t) => `${c} de ${t} corretas. Você pode tentar qualquer resposta novamente.`,
    },
  };

  document.addEventListener("nihon:language-change", () => {
    if (activeGroup && activeType && !container.hidden) {
      void show(activeGroup, activeType);
    }
  });

  /** @param {CheckpointGroup} group @param {"study" | "quiz" | "reading"} type */
  async function show(group, type) {
    hide();
    activeGroup = group;
    activeType = type;
    container.hidden = false;
    const request = ++generation;
    controller = new AbortController();
    const signal = controller.signal;
    const locale = document.documentElement.dataset.interfaceLanguage || "en";
    const ui = CP_UI[locale] || CP_UI.en;
    const bundle = await loadKozaLocale(locale);
    if (request !== generation) return;
    const title = type === "study" ? ui.studyTitle : type === "quiz" ? ui.quizTitle : ui.readingTitle;
    const hasLocalizedReading = Boolean(bundle?.readingPractices?.[group.id]);
    const hasLocalizedLessons = locale === "en" || group.end <= 210;
    const showFallbackNote = locale !== "en" && (type === "reading" ? !hasLocalizedReading : !hasLocalizedLessons);
    setHTML(
      container,
      `<header class="koza-article-header">
      <div class="koza-meta-top"><span class="koza-pill">${escapeHTML(title)}</span>
      <span class="koza-pill">${escapeHTML(ui.lessonsRange(group.start, group.end))}</span></div>
      <h2 tabindex="-1" data-checkpoint-title>${escapeHTML(title)}</h2>
      <p class="koza-subtitle"><span>${escapeHTML(ui.lessonsRange(group.start, group.end))}.</span>${showFallbackNote ? ` <span>${escapeHTML(type === "reading" ? ui.readingFallback : ui.englishFallback)}</span>` : ""}</p>
    </header><div data-checkpoint-body lang="${escapeHTML(showFallbackNote ? "en" : locale)}"><p role="status" data-i18n-scope>Loading review…</p></div>`,
    );
    try {
      if (type === "reading") {
        const passages = readingPracticeFor(group.id);
        if (!passages) throw new Error(`Missing reading practice for ${group.id}.`);
        const locPassages = bundle?.readingPractices?.[group.id] || null;
        const body = /** @type {HTMLElement} */ (container.querySelector("[data-checkpoint-body]"));
        const next = CURRICULUM[group.end];
        const noteLocale = locale === "es" || locale === "pt" ? locale : "en";
        setHTML(
          body,
          `<section class="koza-section">
          ${passages
            .map(
              (passage, passageIndex) => `<article class="koza-reading-passage">
            <h3 lang="ja">${escapeHTML(passage.title)}</h3>
            ${passage.lines
              .map((line, lineIndex) => {
                const text = line.markup.replace(/\{([^{}|]+)\|[^{}]+\}/g, "$1");
                const translationId = `reading-translation-${passageIndex}-${lineIndex}`;
                const locLine = locPassages?.[passageIndex]?.lines?.[lineIndex];
                const lineText = locLine || line.en;
                const lineLang = locLine ? locale : "en";
                return `<div class="koza-reading-line">
                <div class="koza-jp-row">${sentenceHTML(text, line.markup)}
                  <button type="button" class="koza-reading-reveal" data-reading-reveal aria-expanded="false" aria-controls="${translationId}">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                    <span class="koza-sr-only koza-reveal-show" data-i18n-scope>Show translation</span><span class="koza-sr-only koza-reveal-hide" data-i18n-scope>Hide translation</span>
                  </button>
                </div>
                <p id="${translationId}" class="koza-reading-translation" lang="${escapeHTML(lineLang)}" hidden>${escapeHTML(lineText)}</p>
              </div>`;
              })
              .join("")}
            ${(() => {
              const notes = readingNotesFor(group.id, group.stage, passageIndex, passage);
              if (!notes.vocabulary.length && !notes.kanji.length) return "";
              return `<details class="koza-reading-notes" lang="${noteLocale}">
                <summary>${escapeHTML(ui.readingNotes)}</summary>
                <p>${escapeHTML(ui.readingNotesSource)} <a href="./data-sources">${escapeHTML(ui.sourcesLink)}</a>.</p>
                ${notes.vocabulary.length ? `<p><strong>${escapeHTML(ui.readingWords)}:</strong> ${notes.vocabulary.map((item) => `${japaneseHTML(item.word, item.reading)} — ${escapeHTML(item[noteLocale])} (N${item.level})`).join("; ")}</p>` : ""}
                ${notes.kanji.length ? `<p><strong>${escapeHTML(ui.readingKanji)}:</strong> ${notes.kanji.map((item) => `<span lang="ja">${escapeHTML(item.character)}</span> (N${item.level})`).join(", ")}</p>` : ""}
              </details>`;
            })()}
          </article>`,
            )
            .join("")}
        </section><footer class="koza-lesson-footer"><nav class="koza-pager" aria-label="Review navigation">
          <button type="button" class="koza-pager-btn" data-i18n-scope data-checkpoint-go="${group.id}-quiz">← Practice quiz</button>
          ${next ? `<button type="button" class="koza-pager-btn koza-pager-next" data-checkpoint-lesson="${escapeHTML(next.slug)}">${escapeHTML(ui.lessonNum(next.number))} →</button>` : ""}
        </nav></footer>`,
        );
        return;
      }
      const loaded = await Promise.all(
        CURRICULUM.slice(group.start - 1, group.end).map((meta) => loadLessonBySlug(meta.slug)),
      );
      if (request !== generation) return;
      if (loaded.some((lesson) => !lesson?.content)) throw new Error("A lesson is unavailable.");
      const localizedLessons = loaded.map(
        (lesson) => localizeLessonContent(/** @type {LessonContent} */ (lesson.content), bundle, locale).content,
      );
      const material = buildCheckpointMaterial(group, localizedLessons, locale);
      if (locale !== "en") {
        material.questions = material.questions.map((q) => {
          const pq = q.id.startsWith("pilot-") ? bundle?.pilotQuestions?.[q.id.replace(/^pilot-/, "")] : null;
          if (pq) {
            return {
              ...q,
              category: pq.category || q.category,
              prompt: pq.prompt || q.prompt,
              explanation: pq.explanation || q.explanation,
            };
          }
          let { category, prompt, explanation } = q;
          if (category === "Vocabulary") category = ui.vocabCategory;
          const lessonRev = /^Lesson (\d+) review$/.exec(category);
          if (lessonRev) category = ui.lessonReview(lessonRev[1]);
          if (locale === "es") {
            prompt = prompt
              .replace(/^Which word means “(.+)”\?$/, "¿Qué palabra significa «$1»?")
              .replace(/^Which reading belongs to (.+)\?$/, "¿Qué lectura corresponde a $1?")
              .replace(/^Which character appears in (.+) \(“(.+)”\)\?$/, "¿Qué carácter aparece en $1 («$2»)?");
            explanation = explanation
              .replace(/^(.+) is read (.+): (.+)\.$/, "$1 se lee $2: $3.")
              .replace(/^(.+) appears in (.+)\.$/, "$1 aparece en $2.");
          } else if (locale === "pt") {
            prompt = prompt
              .replace(/^Which word means “(.+)”\?$/, "Qual palavra significa «$1»?")
              .replace(/^Which reading belongs to (.+)\?$/, "Qual leitura pertence a $1?")
              .replace(/^Which character appears in (.+) \(“(.+)”\)\?$/, "Qual caractere aparece em $1 («$2»)?");
            explanation = explanation
              .replace(/^(.+) is read (.+): (.+)\.$/, "$1 lê-se $2: $3.")
              .replace(/^(.+) appears in (.+)\.$/, "$1 aparece em $2.");
          }
          return { ...q, category, prompt, explanation };
        });
      }
      if (bundle?.checkpointKanjiCues) {
        material.kanji = material.kanji.map((k) => ({
          ...k,
          mnemonic: bundle.checkpointKanjiCues[k.character] || "",
        }));
      }
      let kanjiRecords = [];
      if (type === "study" && material.kanji.length) {
        const payload = await fetchJSON("/api/kanji/bulk", {
          params: {
            character: material.kanji.map((item) => item.character),
            ...(locale !== "en" ? { translations: "1" } : {}),
          },
          signal,
        });
        if (request !== generation) return;
        if (!Array.isArray(payload.items)) throw new Error("Invalid kanji response.");
        kanjiRecords = material.kanji.map((item) => {
          const record = payload.items.find((entry) => entry.kanji === item.character);
          if (
            !record ||
            !Array.isArray(record.meanings) ||
            !record.meanings.length ||
            !Array.isArray(record.on_readings) ||
            !Array.isArray(record.kun_readings)
          ) {
            throw new Error(`Missing dictionary data for ${item.character}.`);
          }
          return { ...item, record };
        });
      }
      if (request !== generation) return;
      const body = /** @type {HTMLElement} */ (container.querySelector("[data-checkpoint-body]"));
      questions = material.questions;
      const hasUntranslatedSupplemental =
        locale !== "en" && material.vocabulary.some((item) => item.supplemental && item.meaningLang === "en");
      const study = `<section class="koza-section"><h3>${escapeHTML(ui.coreVocab)}</h3>
        <p>${escapeHTML(ui.coreVocabNote)}</p>
        ${hasUntranslatedSupplemental ? `<p>${escapeHTML(ui.supplementalFallback)}</p>` : ""}
        <div class="koza-vocab-grid">${material.vocabulary
          .map(
            (item) => `<div class="koza-vocab-card">
          <div class="koza-vocab-term"><span>${
            singleCheckpointWord.test(item.word) && checkpointKanaReading.test(item.reading)
              ? japaneseHTML(item.word, item.reading)
              : `<span lang="ja">${escapeHTML(item.word)}</span>`
          }</span>
            ${singleCheckpointWord.test(item.word) ? audioHTML(item.word) : ""}</div>
          <span class="koza-vocab-meaning" lang="${escapeHTML(item.meaningLang || locale)}">${renderLessonInline(item.meaning)}</span>
          ${item.note ? `<p class="koza-vocab-note">${renderLessonInline(item.note)}</p>` : ""}
          <p class="koza-vocab-note">${escapeHTML(item.supplemental ? ui.supplemental : ui.lessonNum(item.lessonNumber))}</p>
        </div>`,
          )
          .join("")}</div></section>
        ${
          kanjiRecords.length
            ? `<section class="koza-section"><h3>${escapeHTML(ui.kanjiCues)}</h3>
          <p>${escapeHTML(ui.kanjiCuesNote)}</p>
          <div class="koza-vocab-grid">${kanjiRecords
            .map(({ character, mnemonic, record }) => {
              const locMeanings =
                locale !== "en"
                  ? record.meanings_by_language?.[locale] ||
                    record.translations?.[locale]?.meanings ||
                    record.translations?.[locale]?.definitions
                  : null;
              const shownMeanings = Array.isArray(locMeanings) && locMeanings.length ? locMeanings : record.meanings;
              const meaningsLang = Array.isArray(locMeanings) && locMeanings.length ? locale : "en";
              const example = material.vocabulary.find((word) => word.word.includes(character));
              if (!example) throw new Error(`Missing kanji example for ${character}.`);
              return `<div class="koza-vocab-card">
            <div class="koza-vocab-term"><span lang="ja">${escapeHTML(character)}</span></div>
            <p><strong>${escapeHTML(ui.meanings)}</strong> <span lang="${escapeHTML(meaningsLang)}">${escapeHTML(shownMeanings.join(", "))}</span></p>
            <div class="koza-memory-readings"><strong>On:</strong> ${record.on_readings.length ? readingsHTML(record.on_readings) : escapeHTML(ui.noneListed)}</div>
            <div class="koza-memory-readings"><strong>Kun:</strong> ${record.kun_readings.length ? readingsHTML(record.kun_readings) : escapeHTML(ui.noneListed)}</div>
            <p><strong>${escapeHTML(ui.memoryCue)}</strong> ${escapeHTML(mnemonic || ui.kanjiExampleCue(example.word))}</p>
          </div>`;
            })
            .join("")}</div></section>`
            : ""
        }
        <p class="koza-muted">${escapeHTML(ui.sourcesNote)} <a href="./data-sources">${escapeHTML(ui.sourcesLink)}</a>.</p>`;
      const quiz = `<section class="koza-section"><h3>${escapeHTML(ui.practiceAndReview)}</h3>
        ${hasUntranslatedSupplemental ? `<p>${escapeHTML(ui.supplementalFallback)}</p>` : ""}
        <p role="status" aria-live="polite" data-checkpoint-status data-i18n-scope></p>
        <div class="koza-checks-list">${questions
          .map(
            (question, index) => `<div class="koza-check-card" data-checkpoint-question="${escapeHTML(question.id)}">
          <p class="koza-check-prompt">${escapeHTML(question.category)} · ${renderLessonInline(question.prompt)}</p>
          ${question.contextJp ? `<div class="koza-check-context">${sentenceHTML(question.contextJp, question.contextMarkup || question.contextJp)}</div>` : ""}
          <div class="koza-check-choices" role="group" aria-label="${escapeHTML(`Choices for question ${index + 1}`)}">
            ${question.choices.map((choice, choiceIndex) => `<button type="button" class="koza-choice-btn" data-checkpoint-choice="${escapeHTML(question.id)}" data-choice-index="${choiceIndex}" aria-pressed="false">${question.readings ? japaneseHTML(choice, question.readings[choiceIndex]) : renderLessonInline(choice)}</button>`).join("")}
          </div><p class="koza-check-feedback" data-checkpoint-feedback role="status" hidden></p>
        </div>`,
          )
          .join("")}</div></section>`;
      const next = CURRICULUM[group.end];
      setHTML(
        body,
        `${type === "study" ? study : quiz}
        <footer class="koza-lesson-footer"><nav class="koza-pager" aria-label="Review navigation">
          <button type="button" class="koza-pager-btn" data-checkpoint-lesson="${escapeHTML(CURRICULUM[group.end - 1].slug)}">← ${escapeHTML(ui.lessonNum(group.end))}</button>
          ${
            type === "study"
              ? `<button type="button" class="koza-pager-btn koza-pager-next" data-i18n-scope data-checkpoint-go="${group.id}-quiz">Practice quiz →</button>`
              : `<button type="button" class="koza-pager-btn" data-i18n-scope data-checkpoint-go="${group.id}-study">← Study</button>
              ${readingPracticeFor(group.id) ? `<button type="button" class="koza-pager-btn koza-pager-next" data-i18n-scope data-checkpoint-go="${group.id}-reading">Reading practice →</button>` : next ? `<button type="button" class="koza-pager-btn koza-pager-next" data-checkpoint-lesson="${escapeHTML(next.slug)}">${escapeHTML(ui.lessonNum(next.number))} →</button>` : ""}`
          }
        </nav></footer>`,
      );
      updateStatus();
    } catch (error) {
      if (request !== generation || signal.aborted) return;
      console.error("Could not load checkpoint:", error);
      const body = container.querySelector("[data-checkpoint-body]");
      if (body)
        setHTML(
          body,
          '<p role="alert" data-i18n-scope>This review could not be loaded. Please try again.</p><button type="button" class="koza-btn" data-i18n-scope data-checkpoint-retry>Retry review</button>',
        );
    }
  }

  container.addEventListener("click", (event) => {
    const target = /** @type {HTMLElement | null} */ (event.target);
    const reveal = /** @type {HTMLButtonElement | null} */ (target?.closest("[data-reading-reveal]"));
    if (reveal) {
      const translation = reveal.closest(".koza-reading-line")?.querySelector(".koza-reading-translation");
      if (translation instanceof HTMLElement) {
        translation.hidden = !translation.hidden;
        reveal.setAttribute("aria-expanded", String(!translation.hidden));
      }
      return;
    }
    const go = /** @type {HTMLElement | null} */ (target?.closest("[data-checkpoint-go]"));
    const lesson = /** @type {HTMLElement | null} */ (target?.closest("[data-checkpoint-lesson]"));
    if (go?.dataset.checkpointGo) return onNavigate({ checkpoint: go.dataset.checkpointGo });
    if (lesson?.dataset.checkpointLesson) return onNavigate({ lesson: lesson.dataset.checkpointLesson });
    if (target?.closest("[data-checkpoint-retry]") && activeGroup && activeType) {
      void show(activeGroup, activeType);
      return;
    }
    if (target?.closest("[data-checkpoint-save-retry]")) {
      if (legacyError) void bindLegacyProgress();
      if (!bucket) void bindProgress();
      else if (pending.size) void saveProgress();
      return;
    }
    const button = /** @type {HTMLButtonElement | null} */ (target?.closest("[data-checkpoint-choice]"));
    if (!button || !activeGroup) return;
    const question = questions.find((item) => item.id === button.dataset.checkpointChoice);
    const index = Number(button.dataset.choiceIndex);
    if (!question || !Number.isInteger(index) || index < 0 || index >= question.choices.length) return;
    answers.set(question.id, index);
    const card = button.closest("[data-checkpoint-question]");
    if (!card) return;
    for (const choice of card.querySelectorAll("[data-checkpoint-choice]")) {
      choice.removeAttribute("data-state");
      choice.setAttribute("aria-pressed", String(choice === button));
    }
    const correct = index === question.answerIndex;
    button.dataset.state = correct ? "correct" : "wrong";
    const feedback = /** @type {HTMLElement} */ (card.querySelector("[data-checkpoint-feedback]"));
    feedback.hidden = false;
    feedback.dataset.correct = String(correct);
    const activeUi = CP_UI[document.documentElement.dataset.interfaceLanguage || "en"] || CP_UI.en;
    setHTML(
      feedback,
      `<strong>${correct ? activeUi.correct : activeUi.notQuite}</strong> ${renderLessonInline(question.explanation)}`,
    );
    if (!isCompleted(activeGroup) && questions.every((item) => answers.get(item.id) === item.answerIndex)) {
      pending.add(activeGroup.id);
      void saveProgress();
      onProgress();
    }
    updateStatus();
  });

  return { show, hide, isCompleted };
}
