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
import { renderLessonInline } from "./inline-format.js";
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
    if (progressError || legacyError) {
      setHTML(
        status,
        'Progress could not be loaded or saved. <button type="button" class="koza-btn koza-btn-small" data-checkpoint-save-retry>Retry progress</button>',
      );
      return;
    }
    const correct = questions.filter((question) => answers.get(question.id) === question.answerIndex).length;
    status.textContent = isCompleted(activeGroup)
      ? `Quiz completed. ${correct} of ${questions.length} correct in this attempt.`
      : `${correct} of ${questions.length} correct. You can retry any answer.`;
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

  /** @param {CheckpointGroup} group @param {"study" | "quiz" | "reading"} type */
  async function show(group, type) {
    hide();
    activeGroup = group;
    activeType = type;
    container.hidden = false;
    const request = ++generation;
    controller = new AbortController();
    const signal = controller.signal;
    const title =
      type === "study" ? "Vocabulary & kanji study" : type === "quiz" ? "Practice quiz" : "Reading practice";
    setHTML(
      container,
      `<header class="koza-article-header">
      <div class="koza-meta-top"><span class="koza-pill">${escapeHTML(title)}</span>
      <span class="koza-pill" data-i18n-scope>Lessons ${group.start}–${group.end}</span></div>
      <h2 tabindex="-1" data-checkpoint-title data-i18n-scope>${escapeHTML(title)}</h2>
      <p class="koza-subtitle"><span data-i18n-scope>Lessons ${group.start}–${group.end}.</span> <span data-i18n-scope>${type === "reading" ? "Translations are in English." : "Review content is in English."}</span></p>
    </header><div data-checkpoint-body lang="en"><p role="status" data-i18n-scope>Loading review…</p></div>`,
    );
    try {
      if (type === "reading") {
        const passages = readingPracticeFor(group.id);
        if (!passages) throw new Error(`Missing reading practice for ${group.id}.`);
        const body = /** @type {HTMLElement} */ (container.querySelector("[data-checkpoint-body]"));
        const next = CURRICULUM[group.end];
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
                return `<div class="koza-reading-line">
                <div class="koza-jp-row">${sentenceHTML(text, line.markup)}
                  <button type="button" class="koza-reading-reveal" data-reading-reveal aria-expanded="false" aria-controls="${translationId}">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>
                    <span class="koza-sr-only koza-reveal-show" data-i18n-scope>Show translation</span><span class="koza-sr-only koza-reveal-hide" data-i18n-scope>Hide translation</span>
                  </button>
                </div>
                <p id="${translationId}" class="koza-reading-translation" lang="en" hidden>${escapeHTML(line.en)}</p>
              </div>`;
              })
              .join("")}
          </article>`,
            )
            .join("")}
        </section><footer class="koza-lesson-footer"><nav class="koza-pager" aria-label="Review navigation">
          <button type="button" class="koza-pager-btn" data-i18n-scope data-checkpoint-go="${group.id}-quiz">← Practice quiz</button>
          ${next ? `<button type="button" class="koza-pager-btn koza-pager-next" data-i18n-scope data-checkpoint-lesson="${escapeHTML(next.slug)}">Lesson ${next.number} →</button>` : ""}
        </nav></footer>`,
        );
        return;
      }
      const loaded = await Promise.all(
        CURRICULUM.slice(group.start - 1, group.end).map((meta) => loadLessonBySlug(meta.slug)),
      );
      if (request !== generation) return;
      if (loaded.some((lesson) => !lesson?.content)) throw new Error("A lesson is unavailable.");
      const material = buildCheckpointMaterial(
        group,
        loaded.map((lesson) => /** @type {LessonContent} */ (lesson.content)),
      );
      let kanjiRecords = [];
      if (type === "study" && material.kanji.length) {
        const payload = await fetchJSON("/api/kanji/bulk", {
          params: { character: material.kanji.map((item) => item.character) },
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
      const study = `<section class="koza-section"><h3>Core vocabulary & expressions</h3>
        <p>Selected from these lessons; a word can have other meanings and readings.</p>
        <div class="koza-vocab-grid">${material.vocabulary
          .map(
            (item) => `<div class="koza-vocab-card">
          <div class="koza-vocab-term"><span>${
            singleCheckpointWord.test(item.word) && checkpointKanaReading.test(item.reading)
              ? japaneseHTML(item.word, item.reading)
              : `<span lang="ja">${escapeHTML(item.word)}</span>`
          }</span>
            ${singleCheckpointWord.test(item.word) ? audioHTML(item.word) : ""}</div>
          <span class="koza-vocab-meaning">${renderLessonInline(item.meaning)}</span>
          ${item.note ? `<p class="koza-vocab-note">${renderLessonInline(item.note)}</p>` : ""}
          <p class="koza-vocab-note">Lesson ${item.lessonNumber}</p>
        </div>`,
          )
          .join("")}</div></section>
        ${
          kanjiRecords.length
            ? `<section class="koza-section"><h3>Kanji memory cues</h3>
          <p>Readings vary by word. These original memory cues are imagined associations, not character histories.</p>
          <div class="koza-vocab-grid">${kanjiRecords
            .map(
              ({ character, mnemonic, record }) => `<div class="koza-vocab-card">
            <div class="koza-vocab-term"><span lang="ja">${escapeHTML(character)}</span></div>
            <p><strong>Meanings:</strong> ${escapeHTML(record.meanings.join(", "))}</p>
            <div class="koza-memory-readings"><strong>On:</strong> ${record.on_readings.length ? readingsHTML(record.on_readings) : "None listed"}</div>
            <div class="koza-memory-readings"><strong>Kun:</strong> ${record.kun_readings.length ? readingsHTML(record.kun_readings) : "None listed"}</div>
            <p><strong>Memory cue:</strong> ${escapeHTML(mnemonic)}</p>
          </div>`,
            )
            .join("")}</div></section>`
            : ""
        }
        <p class="koza-muted">Vocabulary is from the lessons; kanji data is from KANJIDIC. <a href="./data-sources.html">Sources and licenses</a>.</p>`;
      const quiz = `<section class="koza-section"><h3>Practice and review</h3>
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
          <button type="button" class="koza-pager-btn" data-i18n-scope data-checkpoint-lesson="${escapeHTML(CURRICULUM[group.end - 1].slug)}">← Lesson ${group.end}</button>
          ${
            type === "study"
              ? `<button type="button" class="koza-pager-btn koza-pager-next" data-i18n-scope data-checkpoint-go="${group.id}-quiz">Practice quiz →</button>`
              : `<button type="button" class="koza-pager-btn" data-i18n-scope data-checkpoint-go="${group.id}-study">← Study</button>
              ${readingPracticeFor(group.id) ? `<button type="button" class="koza-pager-btn koza-pager-next" data-i18n-scope data-checkpoint-go="${group.id}-reading">Reading practice →</button>` : next ? `<button type="button" class="koza-pager-btn koza-pager-next" data-i18n-scope data-checkpoint-lesson="${escapeHTML(next.slug)}">Lesson ${next.number} →</button>` : ""}`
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
    setHTML(
      feedback,
      `<strong>${correct ? "Correct!" : "Not quite. Try another answer."}</strong> ${renderLessonInline(question.explanation)}`,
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
