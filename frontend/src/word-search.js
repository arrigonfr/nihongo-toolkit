import { setHTML } from "./html.js";
import { createSessionView } from "./session-view.js";
import "./word-search.css";
import { fetchItems, fetchJSON } from "./api.js";
import { mountChips } from "./chips.js";
import { pillSelect } from "./choice-controls.js";
import { confirmAction } from "./confirm-dialog.js";
import { escape, mountSentenceExamples } from "./examples.js";
import { mountGameExport } from "./game-export.js";
import { applyJapaneseFont } from "./japanese-fonts.js";
import { selectedLevels } from "./jlpt-levels.js";
import { beginLoading } from "./request-loading.js";
import { mountSessionAccessibility } from "./session-accessibility.js";
import { setSettingAvailability } from "./settings-panel.js";
import { isRestoringSettings } from "./settings-reset.js";
import { rememberControls } from "./settings-storage.js";
import {
  audioHTML,
  bindAutomaticAudio,
  japaneseHTML,
  mountStudyControls,
  readingsHTML,
  speakJapanese,
} from "./study-controls.js";
import { bindToolBucket } from "./study-store.js";
import {
  DEFAULTS,
  effectiveSettings,
  generateWordSearch,
  LISTS,
  listStyles,
  localDay,
  MODES,
  matchSelection,
  readingOf,
  resolveReviewWords,
  reviewImport,
  straightPath,
  validateSettings,
  wordKey,
} from "./word-search-engine.js";
import {
  directionLabels,
  directionNames,
  renderWordSearchSettingsForm,
  renderWordSearchShell,
} from "./word-search-shell.js";

/** @returns {any} */
const $ = (id) => document.getElementById(id);
const storageKey = "nihon:word-search-v1";
const emptyProgress = () => ({ known: [], review: [], recent: [], completed: 0 });
let settings = { ...DEFAULTS },
  progress = emptyProgress(),
  restoreError = "",
  customSize = false;
try {
  localStorage.removeItem(storageKey);
} catch {}
let game = null,
  busy = false,
  round = 1,
  timerHandle,
  anchor = null,
  preview = [],
  wrong = [];
let pointer = null,
  detailKey = null,
  detailRequest = 0,
  highlight = [],
  feedbackTimer;
const pools = new Map(),
  kanjiCache = new Map();

renderWordSearchShell($("wordSearchRoot"), settings.directions);
bindAutomaticAudio($("automaticAudio"));

function showStartError(text) {
  $("toolbarError").textContent = $("startError").textContent = text;
}
function inform(message, error = false) {
  $("notice").textContent = message;
  $("notice").dataset.error = String(error);
  if (error && !game) showStartError(message);
}
function wordSearchStudyEntries(list) {
  return (list || []).map((item) => ({
    itemKey: wordKey(item),
    term: item.word,
    reading: readingOf(item),
    meaning: item.meaning || "",
    data: compact(item),
  }));
}
let wordSearchReviewBucket = null;
let wordSearchKnownBucket = null;
function persist() {
  if (wordSearchReviewBucket) void wordSearchReviewBucket.save(wordSearchStudyEntries(progress.review));
  if (wordSearchKnownBucket) void wordSearchKnownBucket.save(wordSearchStudyEntries(progress.known));
  return true;
}
void bindToolBucket({
  tool: "kotoba-sagashi",
  bucket: "missed",
  hasLocalStorageValue: false,
  currentEntries: wordSearchStudyEntries(progress.review),
  onHydrate: (records) => {
    try {
      const words = records.map((rec) => rec.data).filter(Boolean);
      reviewImport({ version: 1, tool: "nihon-word-search", words });
      progress = { ...progress, review: words };
      if ($("reviewCount")) updateLifetime();
    } catch {}
  },
}).then((bucket) => {
  wordSearchReviewBucket = bucket;
});
void bindToolBucket({
  tool: "kotoba-sagashi",
  bucket: "known",
  hasLocalStorageValue: false,
  currentEntries: wordSearchStudyEntries(progress.known),
  onHydrate: (records) => {
    try {
      const words = records.map((rec) => rec.data).filter(Boolean);
      reviewImport({ version: 1, tool: "nihon-word-search", words });
      progress = { ...progress, known: words };
    } catch {}
  },
}).then((bucket) => {
  wordSearchKnownBucket = bucket;
});
function compact(item) {
  return {
    word: item.word,
    reading: readingOf(item),
    meaning: item.meaning,
    partOfSpeech: item.partOfSpeech || "",
    level: item.level,
  };
}
function addWord(list, item) {
  if (!list.some((word) => wordKey(word) === wordKey(item))) list.push(compact(item));
  if (list.length > 5000) list.shift();
}
renderWordSearchSettingsForm($("settingsForm"));
const listRegular = Object.keys(LISTS).filter((key) => key !== "hidden");
mountChips($("setting-script"), {
  multiple: true,
  allValue: "both",
  fieldClass: "wide",
  options: [
    { value: "kana", label: "Kana" },
    { value: "kanji", label: "Kanji" },
  ],
});
mountChips($("setting-list"), {
  multiple: true,
  exclusive: "hidden",
  exclusiveLabel: "Hidden",
  fieldClass: "wide",
  options: [...listRegular.map((value) => ({ value, label: LISTS[value] })), { value: "hidden", label: "Hidden" }],
  decode: (value) => listStyles(value),
  encode: (values) =>
    values.includes("hidden") ? "hidden" : listRegular.filter((value) => values.includes(value)).join(","),
});
const syncModePills = pillSelect(
  $("setting-mode"),
  {
    classic: "Find words at your own pace.",
    quick: "An 8 × 8 puzzle with five words.",
    review: "Revisit found and missed words from your notebook.",
    timed: "Find all words before the countdown ends.",
    marathon: "Solve progressively larger puzzles.",
    sudden: "Stay within the selected mistake limit.",
  },
  [
    { label: "Standard", values: ["classic", "quick", "review"] },
    { label: "Challenge", values: ["timed", "marathon", "sudden"] },
  ],
);

function syncSettings() {
  for (const input of document.querySelectorAll("[data-setting]")) {
    const key = input.dataset.setting;
    const value = settings[key];
    if (input.type === "checkbox") input.checked = value;
    else input.value = value;
  }
  syncModePills();
  for (const id of ["setting-script", "setting-list"]) $(id).chipsApi.sync();
  $("sizePreset").value = !customSize && [8, 10, 12, 15, 20].includes(settings.size) ? String(settings.size) : "custom";
  $("setting-size").closest("label").hidden = $("sizePreset").value !== "custom";
  syncAvailability();
}
function syncAvailability() {
  const value = (key) => $("setting-" + key).value;
  const mode = value("mode");
  const styles = listStyles(value("list"));
  const reasons = {
    size:
      mode === "quick"
        ? "Quick uses an 8 by 8 grid."
        : $("sizePreset").value !== "custom"
          ? "Choose a custom grid size."
          : "",
    meanings: !styles.includes("japanese") ? "Used with the Japanese clue style." : "",
    timer: mode === "timed" ? "Timed mode always uses a countdown." : "",
    seconds: !(mode === "timed" || $("setting-timer").checked) ? "Enable the countdown timer." : "",
    mistakes: mode !== "sudden" ? "Used in Sudden Death." : "",
    rounds: mode !== "marathon" ? "Used in Marathon." : "",
    hintLimit: value("hints") !== "limited" ? "Choose limited hints." : "",
    revealLimit: value("reveals") !== "limited" ? "Choose limited reveals." : "",
  };
  for (const input of document.querySelectorAll("[data-setting]")) {
    const key = input.dataset.setting;
    setSettingAvailability(input, reasons[key]);
  }
  for (const key of ["seconds", "mistakes", "rounds"]) {
    $("setting-" + key).closest("label, .setting").hidden = Boolean(reasons[key]);
  }
  $("setting-mistakes").closest(".settings-section").hidden = Boolean(reasons.mistakes && reasons.rounds);
  setSettingAvailability($("sizePreset"), mode === "quick" ? "Grid size is set by this mode." : "");
}
function updateDisplay() {
  const display = settings;
  applyJapaneseFont(display.font, game?.started ?? "settings");
  document.documentElement.style.setProperty("--cell-font", `${display.fontSize}px`);
  document.documentElement.dataset.contrast = String(display.contrast);
  document.documentElement.dataset.animate = String(display.animation);
}
mountStudyControls({
  onChange: () => {
    renderList();
  },
});
const settingsForm = $("settingsForm");
const settingsPanel = $("settingsPanel");
const quickSettings = document.createElement("fieldset");
quickSettings.className = "word-search-quick-settings";
const quickLegend = document.createElement("legend");
quickLegend.textContent = "Quick setup";
const quickGrid = document.createElement("div");
quickGrid.className = "settings-grid ui-panel";
quickGrid.append(
  $("setting-level").closest(".chips-field"),
  $("sizePreset").closest(".setting"),
  $("setting-size").closest(".setting"),
);
quickSettings.append(quickLegend, quickGrid);
settingsPanel.before(settingsForm);
settingsPanel.querySelector(".settings-body").append(...settingsForm.childNodes);
const settingsSummary = document.createElement("p");
settingsSummary.className = "word-search-settings-summary small";
settingsSummary.dataset.i18nScope = "";
settingsForm.append(quickSettings, settingsSummary, settingsPanel);
mountSessionAccessibility($("accessibilityButton"), $("setting-font").closest("fieldset"), () => {
  saveSettings();
  updateDisplay();
});
function updateSettingsSummary() {
  const rules = effectiveSettings(settings);
  const level =
    rules.level === "all"
      ? "All levels"
      : rules.level === "none"
        ? "No levels selected"
        : `JLPT ${selectedLevels(rules.level)
            .map((value) => `N${value}`)
            .join(", ")}`;
  const limits = [
    rules.timer && `${rules.seconds}s limit`,
    rules.mode === "sudden" && `${rules.mistakes} mistake${rules.mistakes === 1 ? "" : "s"} max`,
    rules.mode === "marathon" && `${rules.rounds} rounds`,
  ].filter(Boolean);
  settingsSummary.textContent = `${MODES[rules.mode]} · ${level} · ${rules.size} × ${rules.size} · ${rules.count} words${limits.map((limit) => ` · ${limit}`).join("")}`;
}
// Chip titles are labels, which the shared help layer turns into tooltips: swap them for plain text.
for (const id of ["setting-mode", "setting-level", "setting-font"]) {
  let host = $(id).closest("label, .chips-field");
  if (!host) continue;
  if (host.matches("label")) {
    const div = document.createElement("div");
    div.className = host.className;
    div.append(...host.childNodes);
    host.replaceWith(div);
    host = div;
  }
  const title = host.querySelector(":scope > .chips-title, :scope > span:not(.setting-availability)");
  if (!title) continue;
  const plain = document.createElement("span");
  plain.className = title.className.replace("study-setting-name", "").trim() || "chips-title";
  plain.textContent = title.textContent;
  title.replaceWith(plain);
}
$("settingsForm").addEventListener("click", (event) => {
  const name = event.target.closest?.(".setting.check > .setting-name");
  if (name) name.previousElementSibling.click();
});
syncSettings();
updateSettingsSummary();
updateDisplay();
rememberControls("nihon:word-search-controls-v1", ["hintType"], (message) => inform(message, true));
$("sizePreset").onchange = () => {
  const custom = $("sizePreset").value === "custom";
  customSize = custom;
  $("setting-size").closest("label").hidden = !custom;
  if (!custom) $("setting-size").value = $("sizePreset").value;
};
$("settingsForm").addEventListener("change", () => {
  saveSettings();
  showStartError("");
});
$("settingsForm").addEventListener("input", (event) => {
  if (event.target.type === "number") saveSettings();
});
function saveSettings() {
  syncAvailability();
  if (!$("settingsForm").checkValidity()) {
    $("settingsError").textContent = "Enter valid values before these settings can be saved.";
    settingsSummary.textContent = "Fix invalid settings before starting.";
    return;
  }
  const next = { ...settings };
  for (const input of document.querySelectorAll("[data-setting]")) {
    if (
      input.disabled &&
      !isRestoringSettings() &&
      !(input.dataset.setting === "size" && !$("sizePreset").disabled && $("sizePreset").value !== "custom")
    )
      continue;
    const key = input.dataset.setting;
    if (!(key in DEFAULTS)) continue;
    next[key] =
      typeof DEFAULTS[key] === "boolean"
        ? input.checked
        : typeof DEFAULTS[key] === "number"
          ? Number(input.value)
          : input.value;
  }
  try {
    settings = validateSettings(next);
    updateSettingsSummary();
    updateDisplay();
    if (!persist()) return;
    $("settingsError").textContent = "";
    if (!game) $("directionLabel").textContent = directionLabels[settings.directions];
  } catch (error) {
    $("settingsError").textContent = error.message;
  }
}
$("settingsForm").onsubmit = (event) => {
  event.preventDefault();
  saveSettings();
};
document.querySelectorAll("[data-close]").forEach((button) => {
  button.onclick = () => button.closest("dialog").close();
});

function updateLifetime() {
  $("reviewCount").textContent = progress.review.length;
}
const sessionView = createSessionView({
  settings: $("settingsPanel"),
  setupContainer: settingsForm,
  openOnSetup: false,
  replay: () => {
    void startGame();
  },
  start: $("startButton"),
  results: $("results"),
  footer: true,
  play: [
    document.querySelector(".board-card"),
    document.querySelector(".layout aside"),
    $("wordList").closest("section"),
    $("modeBadge"),
    $("notice"),
  ],
});
async function startGame(nextRound = false) {
  if (busy) return;
  if (!nextRound && !$("settingsForm").checkValidity()) {
    settingsPanel.open = true;
    showStartError("Fix invalid settings before starting.");
    $("settingsForm").reportValidity();
    return;
  }
  if (game && !game.ended) {
    const choice = await confirmAction("End this round and create another puzzle?", { review: true });
    if (!choice) return;
    finish(false, "Round ended", choice === "save");
  }
  busy = true;
  sessionView.start();
  const doneLoading = beginLoading([$("startButton"), $("nextRound")], $("grid").parentElement);
  $("startButton").disabled = true;
  if ($("nextRound")) $("nextRound").disabled = true;
  showStartError("");
  inform("Gathering words and making a little room for discovery…");
  const next = nextRound ? round + 1 : 1;
  try {
    const baseSettings = { ...(nextRound ? game.baseSettings : settings) };
    const rules = effectiveSettings(baseSettings, next);
    let puzzle;
    {
      let pool;
      if (!pools.has(rules.level))
        pools.set(rules.level, await fetchItems("/api/word-search/vocabulary", { level: rules.level }));
      if (rules.mode === "review") {
        const saved = [...progress.known, ...progress.review];
        if (!saved.length)
          throw new Error("Your review pool is empty. Find some words or import a review notebook first.");
        pool = resolveReviewWords(saved, pools.get(rules.level));
        if (!pool.length)
          throw new Error(
            "No saved review words could be verified in the selected dictionary dataset. Choose different levels or save new words.",
          );
      } else {
        pool = pools.get(rules.level);
      }
      puzzle = generateWordSearch(pool, rules, {
        seed: `${Date.now()}:${Math.random()}`,
        recent: progress.recent,
      });
    }
    round = next;
    game = {
      puzzle,
      rules,
      baseSettings,
      started: Date.now(),
      found: [],
      paths: [],
      revealed: [],
      hints: 0,
      attempts: 0,
      correct: 0,
      ended: false,
      won: false,
      newWords: [],
      stopped: null,
    };
    updateDisplay();
    progress.recent = [...progress.recent, ...puzzle.entries.map((entry) => entry.key)].slice(-160);
    clearInterval(timerHandle);
    clearTimeout(feedbackTimer);
    anchor = null;
    pointer = null;
    preview = [];
    wrong = [];
    highlight = [];
    detailKey = null;
    detailRequest++;
    setHTML(
      $("wordDetails"),
      `<p class="small">Find a word to explore its reading, meaning, example sentences, and kanji here.</p>`,
    );
    $("results").hidden = true;
    $("startButton").textContent = "New puzzle ↗";
    $("exportPuzzle").hidden = false;
    $("settingsPanel").open = false;
    renderBoard();
    renderList();
    updateStats();
    persist();
    updateLifetime();
    timerHandle = setInterval(tick, 250);
    inform("Your puzzle is ready. Find your first word.");
  } catch (error) {
    sessionView.setup();
    console.error("Word Search generation failed.", error);
    inform("", false);
    showStartError(error.message);
  } finally {
    await doneLoading();
    busy = false;
    $("startButton").disabled = false;
    if ($("nextRound")) $("nextRound").disabled = false;
  }
}
function elapsed() {
  return game ? (game.stopped ?? Math.floor((Date.now() - game.started) / 1000)) : 0;
}
const timeText = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
function tick() {
  if (!game || game.ended) return;
  updateClock();
  if (game.rules.timer && elapsed() >= game.rules.seconds) finish(false, "Time is up");
}
function updateClock() {
  $("timerLabel").textContent = game.rules.timer ? "Time left" : "Time taken";
  $("timer").textContent = timeText(game.rules.timer ? Math.max(0, game.rules.seconds - elapsed()) : elapsed());
}
function active() {
  if (!game || game.ended || busy) return false;
  if (game.rules.timer && elapsed() >= game.rules.seconds) {
    finish(false, "Time is up");
    return false;
  }
  return true;
}
function renderBoard() {
  const { puzzle, rules } = game;
  $("emptyBoard").hidden = true;
  $("grid").style.setProperty("--size", puzzle.size);
  $("grid").setAttribute("aria-rowcount", puzzle.size);
  $("grid").setAttribute("aria-colcount", puzzle.size);
  setHTML(
    $("grid"),
    Array.from(
      { length: puzzle.size },
      (_, row) =>
        `<div class="grid-row" role="row">${puzzle.grid
          .slice(row * puzzle.size, (row + 1) * puzzle.size)
          .map(
            (character, col) =>
              `<button type="button" role="gridcell" data-cell="${row * puzzle.size + col}" tabindex="${row === 0 && col === 0 ? 0 : -1}" aria-label="Row ${row + 1}, column ${col + 1}: ${escape(character)}" lang="ja">${escape(character)}</button>`,
          )
          .join("")}</div>`,
    ).join(""),
  );
  $("puzzleTitle").textContent =
    `${puzzle.size} × ${puzzle.size} · ${rules.level === "all" ? "All levels" : `N${rules.level.replace("-", "–N")}`} · ${rules.script === "both" ? "Mixed script" : rules.script === "kana" ? "Kana" : "Kanji"}`;
  $("modeBadge").textContent =
    `${MODES[rules.mode]}${rules.mode === "marathon" ? ` · Round ${round} / ${rules.rounds}` : ""}`;
  $("directionLabel").textContent = directionLabels[puzzle.directions];
  $("selectionStatus").textContent = "Select the first character, then follow the word.";
  paintGrid();
}
mountGameExport(
  $("grid").parentElement,
  () => {
    if (!game?.puzzle) return null;
    const { puzzle } = game;
    const answers = new Set(puzzle.entries.flatMap((entry) => entry.cells));
    return {
      title: "Kotoba Sagashi",
      filename: "kotoba-sagashi",
      grid: Array.from({ length: puzzle.size }, (_, row) =>
        puzzle.grid
          .slice(row * puzzle.size, (row + 1) * puzzle.size)
          .map((text, col) => ({ text, highlight: answers.has(row * puzzle.size + col) })),
      ),
      lines: puzzle.entries.map((entry, index) => ({
        text: `${index + 1}. ${entry.meaning}`,
        answer: `${index + 1}. ${entry.meaning} — ${entry.answer}`,
      })),
    };
  },
  { button: $("exportPuzzle") },
);
function paintGrid() {
  if (!game) return;
  const foundCells = new Set(game.paths.flat());
  const revealedCells = new Set(
    game.puzzle.entries.filter((entry) => game.revealed.includes(entry.key)).flatMap((entry) => entry.cells),
  );
  for (const cell of $("grid").querySelectorAll("[data-cell]")) {
    const index = Number(cell.dataset.cell);
    cell.classList.toggle("found", foundCells.has(index));
    cell.classList.toggle("revealed", revealedCells.has(index));
    cell.classList.toggle("selecting", preview.includes(index));
    cell.classList.toggle("anchor", anchor === index);
    cell.classList.toggle("wrong", wrong.includes(index));
    cell.classList.toggle("hint-area", highlight.includes(index));
    cell.setAttribute("aria-selected", String(preview.includes(index)));
    cell.setAttribute("aria-disabled", String(game.ended));
  }
}
function renderList() {
  if (!game) return;
  const { rules, puzzle } = game;
  $("wordCount").textContent = `${puzzle.entries.length} words`;
  const styles = listStyles(rules.list),
    has = (style) => styles.includes(style);
  $("listNote").textContent = has("hidden")
    ? "Memory mode: use hints to discover words. Only found words appear below."
    : "Find each word. Select a found word to explore it.";
  setHTML(
    $("wordList"),
    puzzle.entries
      .map((entry, index) => {
        const found = game.found.includes(entry.key),
          revealed = game.revealed.includes(entry.key);
        if (has("hidden") && !found) return "";
        const parts = [];
        if (found || has("japanese")) parts.push(japaneseHTML(entry.answer, readingOf(entry)));
        if (!found) {
          if (has("english")) parts.push(escape(entry.meaning));
          if (has("clue")) parts.push(`${escape(entry.partOfSpeech || "Word")}: ${escape(entry.meaning)}`);
          if (has("first") && !has("japanese"))
            parts.push(`<span lang="ja">${escape([...readingOf(entry)][0])}…</span>`);
        }
        const label =
          parts.length > 1 ? parts.map((part) => `<span class="word-clue">${part}</span>`).join("") : parts[0] || "";
        const english =
          found || (rules.meanings && has("japanese") && !has("english") && !has("clue"))
            ? `<span class="word-meaning">${escape(entry.meaning)}</span>`
            : "";
        return `<li class="${found ? "is-found" : ""} ${revealed ? "is-revealed" : ""}"><button type="button" data-word="${index}" ${!found ? "disabled" : ""} class="${has("japanese") ? "with-reading" : ""}"><span class="word-check" aria-hidden="true">${found ? (revealed ? "↗" : "✓") : String(index + 1).padStart(2, "0")}</span><span class="word-label">${label}${english}${found ? `<span class="word-status" data-i18n-scope>${revealed ? "Revealed · saved for review" : "Found · explore word"}</span>` : ""}</span></button></li>`;
      })
      .join(""),
  );
}
function available(type) {
  if (!game || game.ended) return false;
  const option = game.rules[type];
  const used = type === "hints" ? game.hints : game.revealed.length;
  return (
    option === "unlimited" ||
    (option === "limited" && used < game.rules[type === "hints" ? "hintLimit" : "revealLimit"])
  );
}
function updateStats() {
  if (!game) return;
  $("progressText").textContent =
    `${game.found.length} of ${game.puzzle.entries.length} words found${game.rules.mode === "sudden" ? ` · ${Math.max(0, game.rules.mistakes - (game.attempts - game.correct))} lives` : ""}`;
  $("progress").max = game.puzzle.entries.length;
  $("progress").value = game.found.length;
  $("hintButton").disabled = !available("hints");
  $("revealButton").disabled = !available("reveals");
  $("endButton").disabled = game.ended;
  $("hintButton").textContent =
    `✧ Hint${game.rules.hints === "limited" ? ` (${Math.max(0, game.rules.hintLimit - game.hints)})` : ""}`;
  $("revealButton").textContent =
    `Reveal word${game.rules.reveals === "limited" ? ` (${Math.max(0, game.rules.revealLimit - game.revealed.length)})` : ""}`;
  updateClock();
}
function markFound(entry, path, reveal = false) {
  game.found.push(entry.key);
  game.paths.push(path);
  if (reveal) {
    game.revealed.push(entry.key);
    addWord(progress.review, entry);
  } else {
    if (!progress.known.some((item) => wordKey(item) === entry.key)) game.newWords.push(entry.key);
    addWord(progress.known, entry);
  }
  anchor = null;
  preview = [];
  wrong = [];
  $("selectionStatus").textContent = `${reveal ? "Revealed" : "Found"}: ${entry.answer} · ${entry.meaning}`;
  renderList();
  paintGrid();
  updateStats();
  inspectWord(entry);
  if (!reveal && $("automaticAudio").checked) speakJapanese(readingOf(entry));
  if (game.found.length === game.puzzle.entries.length) finish(true, "Every word, discovered.");
  persist();
  updateLifetime();
}
function submitSelection(start, end) {
  if (!active()) return;
  clearTimeout(feedbackTimer);
  wrong = [];
  highlight = [];
  const result = matchSelection(game.puzzle, start, end, game.found);
  anchor = null;
  preview = [];
  if (!result.duplicate) game.attempts++;
  if (result.entry) {
    game.correct++;
    markFound(result.entry, result.path);
  } else {
    $("selectionStatus").textContent = result.error;
    wrong = straightPath(start, end, game.puzzle.size);
    if (!wrong.length) wrong = [start, end];
    paintGrid();
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      wrong = [];
      paintGrid();
    }, 750);
    if (game.rules.mode === "sudden" && game.attempts - game.correct >= game.rules.mistakes)
      finish(false, "No lives remaining");
    updateStats();
    persist();
  }
}
function focusCell(index) {
  const cell = $("grid").querySelector(`[data-cell="${index}"]`);
  if (!cell) return;
  $("grid")
    .querySelectorAll('[tabindex="0"]')
    .forEach((item) => {
      item.tabIndex = -1;
    });
  cell.tabIndex = 0;
  cell.focus({ preventScroll: true });
}
function cellAt(event) {
  const cell = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-cell]");
  return cell && $("grid").contains(cell) ? Number(cell.dataset.cell) : null;
}
$("grid").addEventListener("pointerdown", (event) => {
  if (!active() || !event.isPrimary || event.button !== 0) return;
  const cell = event.target.closest("[data-cell]");
  if (!cell) return;
  event.preventDefault();
  const index = Number(cell.dataset.cell);
  pointer = { id: event.pointerId, start: index, last: index, hadAnchor: anchor !== null, moved: false };
  if (anchor === null) anchor = index;
  preview = straightPath(anchor, index, game.puzzle.size);
  focusCell(index);
  paintGrid();
  $("grid").setPointerCapture(event.pointerId);
});
$("grid").addEventListener("pointermove", (event) => {
  if (!pointer || pointer.id !== event.pointerId) return;
  const index = cellAt(event);
  if (index === null) return;
  pointer.last = index;
  pointer.moved ||= index !== pointer.start;
  preview = straightPath(anchor, index, game.puzzle.size);
  paintGrid();
});
$("grid").addEventListener("pointerup", (event) => {
  if (!pointer || pointer.id !== event.pointerId) return;
  const current = pointer,
    index = cellAt(event);
  pointer = null;
  if ($("grid").hasPointerCapture(event.pointerId)) $("grid").releasePointerCapture(event.pointerId);
  if (index === null) {
    anchor = null;
    preview = [];
    paintGrid();
    return;
  }
  if (current.hadAnchor || current.moved || index !== current.start) submitSelection(anchor, index);
  else
    $("selectionStatus").textContent =
      `Start selected: ${game.puzzle.grid[anchor]}. Choose the last character; select this cell again for a one-character word.`;
});
$("grid").addEventListener("pointercancel", () => {
  pointer = null;
  anchor = null;
  preview = [];
  paintGrid();
});
$("grid").addEventListener("click", (event) => {
  const cell = event.target.closest("[data-cell]");
  if (event.detail !== 0 || !cell || !active()) return;
  const index = Number(cell.dataset.cell);
  if (anchor === null) {
    anchor = index;
    preview = [index];
    paintGrid();
    $("selectionStatus").textContent = "Start selected. Activate the last character.";
  } else submitSelection(anchor, index);
});
$("grid").addEventListener("keydown", (event) => {
  const cell = event.target.closest("[data-cell]");
  if (!cell || !active()) return;
  let index = Number(cell.dataset.cell);
  const size = game.puzzle.size;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
    event.preventDefault();
    const row = Math.floor(index / size),
      col = index % size;
    if (event.key === "ArrowUp" && row > 0) index -= size;
    if (event.key === "ArrowDown" && row < size - 1) index += size;
    if (event.key === "ArrowLeft" && col > 0) index--;
    if (event.key === "ArrowRight" && col < size - 1) index++;
    if (event.key === "Home") index = row * size;
    if (event.key === "End") index = (row + 1) * size - 1;
    focusCell(index);
    if (anchor !== null) {
      preview = straightPath(anchor, index, size);
      paintGrid();
    }
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (anchor === null) {
      anchor = index;
      preview = [index];
      paintGrid();
      $("selectionStatus").textContent = "Start selected. Move to the last character and press Enter or Space.";
    } else submitSelection(anchor, index);
  } else if (event.key === "Escape") {
    event.preventDefault();
    anchor = null;
    preview = [];
    paintGrid();
    $("selectionStatus").textContent = "Selection cancelled.";
  }
});
$("hintButton").onclick = () => {
  if (!active() || !available("hints")) return;
  clearTimeout(feedbackTimer);
  wrong = [];
  highlight = [];
  const entry = game.puzzle.entries.find((item) => !game.found.includes(item.key));
  if (!entry) return;
  game.hints++;
  const kind = $("hintType").value;
  const label = `Hint for word ${game.puzzle.entries.indexOf(entry) + 1}: `;
  const messages = {
    first: `starts with ${[...entry.answer][0]}`,
    direction: `runs ${directionNames[entry.direction.join(",")]}`,
    length: `${[...entry.answer].length} characters`,
    meaning: entry.meaning,
    area: "look in the outlined area",
  };
  const hintLabel = document.createElement("span");
  hintLabel.textContent = label;
  const hint = document.createElement("span");
  if (kind === "meaning") hint.dataset.i18nStudy = "";
  hint.textContent = messages[kind];
  $("selectionStatus").replaceChildren(hintLabel, hint);
  if (kind === "area") {
    const size = game.puzzle.size,
      cell = entry.cells[Math.floor(entry.cells.length / 2)];
    const row = Math.floor(cell / size),
      col = cell % size;
    highlight = game.puzzle.grid.flatMap((_, i) =>
      Math.abs(Math.floor(i / size) - row) <= 2 && Math.abs((i % size) - col) <= 2 ? [i] : [],
    );
    paintGrid();
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => {
      highlight = [];
      paintGrid();
    }, 2200);
  }
  paintGrid();
  persist();
  updateStats();
};
$("revealButton").onclick = () => {
  if (!active() || !available("reveals")) return;
  const entry = game.puzzle.entries.find((item) => !game.found.includes(item.key));
  if (entry) markFound(entry, entry.cells, true);
};
function finish(won, title, save = true) {
  if (!game || game.ended) return;
  game.stopped = elapsed();
  game.ended = true;
  game.won = won;
  clearInterval(timerHandle);
  anchor = null;
  pointer = null;
  preview = [];
  game.discarded = !save;
  if (save)
    for (const entry of game.puzzle.entries) if (!game.found.includes(entry.key)) addWord(progress.review, entry);
  if (won) {
    progress.completed++;
  }
  persist();
  updateStats();
  updateLifetime();
  paintGrid();
  renderResults(title);
}
function renderResults(title) {
  const missed = game.puzzle.entries.filter(
    (entry) => !game.found.includes(entry.key) || game.revealed.includes(entry.key),
  );
  const fresh = game.puzzle.entries.filter((entry) => game.newWords.includes(entry.key));
  $("results").hidden = false;
  setHTML(
    $("results"),
    `<span class="eyebrow" data-i18n-scope>${game.won ? "A little practice, a lasting discovery" : "Every attempt is practice"}</span><h2 data-i18n-scope>${escape(title)}</h2>
    <div class="result-stats" data-i18n-scope><div><strong>${timeText(elapsed())}</strong><span>Time taken</span></div><div><strong>${game.hints}</strong><span>Hints used</span></div><div><strong>${game.revealed.length}</strong><span>Revealed</span></div><div><strong>${game.attempts ? Math.round((game.correct / game.attempts) * 100) + "%" : "—"}</strong><span>Accuracy</span></div></div>
    <p class="small" data-i18n-scope>Accuracy counts correct manual selections / all manual attempts. Reveals do not earn accuracy credit. Duplicate selections are ignored.</p>
    <p><strong data-i18n-scope>New discoveries:</strong> ${fresh.length ? fresh.map((entry) => escape(entry.answer)).join(" · ") : "<span data-i18n-scope>No new words this round.</span>"}</p>
    <p><strong data-i18n-scope>${game.discarded ? "Unfinished items discarded" : "Saved for review"}:</strong> ${game.discarded ? "<span data-i18n-scope>Previously saved history is unchanged.</span>" : missed.length ? missed.map((entry) => escape(entry.answer)).join(" · ") : "<span data-i18n-scope>No missed or revealed words.</span>"}</p>
    ${game.rules.mode === "marathon" && game.won && round < game.rules.rounds ? '<button id="nextRound" type="button" class="primary" data-i18n-scope>Next round →</button>' : ""}
    ${game.rules.mode === "marathon" && game.won && round === game.rules.rounds ? "<p data-i18n-scope>Marathon complete. Well done!</p>" : ""}`,
  );
  if ($("nextRound")) $("nextRound").onclick = () => startGame(true);
  sessionView.finish();
  $("results").focus({ preventScroll: true });
}
$("endButton").onclick = async () => {
  if (!active()) return;
  const choice = await confirmAction("End this round?", { review: true });
  if (choice && active()) finish(false, "Round ended", choice === "save");
};
$("startButton").onclick = () => startGame();
$("wordList").onclick = (event) => {
  const button = event.target.closest("[data-word]");
  if (button && !button.disabled) inspectWord(game.puzzle.entries[Number(button.dataset.word)]);
};
function inspectWord(entry) {
  detailKey = entry.key;
  const kanji = [...new Set([...entry.word].filter((character) => /\p{Script=Han}/u.test(character)))];
  setHTML(
    $("wordDetails"),
    `<div class="detail-word">${japaneseHTML(entry.word, readingOf(entry))}${audioHTML(readingOf(entry))}</div>
    <p lang="ja" class="detail-reading">${escape(readingOf(entry))}</p><p>${escape(entry.meaning)}</p><span class="tag">N${entry.level} · ${escape(entry.partOfSpeech || "Part of speech unavailable")}</span>
    <button id="saveWord" type="button" data-i18n-scope>${progress.review.some((item) => wordKey(item) === entry.key) ? "✓ Saved for review" : "+ Save for review"}</button>
    ${kanji.length ? `<p class="small" data-i18n-scope>Explore a kanji · hover, focus, or tap</p><div class="kanji-buttons">${kanji.map((character) => `<button type="button" lang="ja" data-kanji="${escape(character)}">${escape(character)}</button>`).join("")}</div><div id="kanjiPreview" class="small" aria-live="polite"></div>` : ""}
    <h3 data-i18n-scope>In context</h3><div id="wordExamples"></div>`,
  );
  $("saveWord").onclick = () => {
    addWord(progress.review, entry);
    persist();
    updateLifetime();
    $("saveWord").textContent = "✓ Saved for review";
  };
  mountSentenceExamples($("wordExamples"), entry.word);
}
async function fetchKanji(character) {
  if (kanjiCache.has(character)) return kanjiCache.get(character);
  const result = await fetchJSON(`/api/kanji/${encodeURIComponent(character)}`, {
    timeoutMs: 10000,
    fallbackError: "Kanji details are unavailable. Tap the kanji to retry.",
  });
  const words = await fetchJSON(`/api/kanji/${encodeURIComponent(character)}/words`, {
    params: { limit: 4 },
    timeoutMs: 10000,
    fallbackError: "Kanji example words are unavailable. Tap the kanji to retry.",
  });
  const value = { ...result, examples: words.items || [] };
  kanjiCache.set(character, value);
  return value;
}
async function showKanji(character, modal, button) {
  const token = ++detailRequest,
    key = detailKey;
  if (modal) {
    setHTML($("kanjiContent"), "<span data-i18n-scope>Looking up this kanji…</span>");
    if (!$("kanjiDialog").open) $("kanjiDialog").showModal();
  } else if ($("kanjiPreview")) setHTML($("kanjiPreview"), "<span data-i18n-scope>Looking up this kanji…</span>");
  const doneLoading = beginLoading(button, modal ? $("kanjiContent") : $("kanjiPreview"), "Looking up kanji…", {
    captureTrigger: false,
  });
  try {
    const result = await fetchKanji(character);
    if (token !== detailRequest || key !== detailKey) return;
    const markup = `<strong class="kanji-glyph" lang="ja">${escape(character)}</strong><p>${(result.meanings || []).map(escape).join("; ")}</p>
      <p><strong data-i18n-scope>On’yomi</strong> ${readingsHTML(result.on_readings || []) || "Not listed"}</p><p><strong data-i18n-scope>Kun’yomi</strong> ${readingsHTML(result.kun_readings || []) || "Not listed"}</p>
      <h3 data-i18n-scope>Example words</h3>${
        result.examples
          .map((item) => {
            const spelling = item.japanese?.[0] || {};
            return `<p>${japaneseHTML(spelling.word || spelling.reading || "", spelling.reading || "")} — ${escape(item.senses?.[0]?.english_definitions?.join("; ") || "")}</p>`;
          })
          .join("") || "<p data-i18n-scope>No example words available.</p>"
      }`;
    const target = modal ? $("kanjiContent") : $("kanjiPreview");
    if (target) setHTML(target, markup);
  } catch (error) {
    console.error("Kanji lookup failed.", error);
    if (token === detailRequest) {
      const target = modal ? $("kanjiContent") : $("kanjiPreview");
      if (target) target.textContent = error.message;
    }
  } finally {
    await doneLoading();
  }
}
$("wordDetails").addEventListener("click", (event) => {
  const button = event.target.closest("[data-kanji]");
  if (button) showKanji(button.dataset.kanji, true, button);
});
$("wordDetails").addEventListener("pointerover", (event) => {
  const button = event.target.closest("[data-kanji]");
  if (button && event.pointerType === "mouse" && !button.contains(event.relatedTarget))
    showKanji(button.dataset.kanji, false);
});
$("wordDetails").addEventListener("focusin", (event) => {
  const button = event.target.closest("[data-kanji]");
  if (button) showKanji(button.dataset.kanji, false);
});

function renderReview() {
  setHTML(
    $("reviewList"),
    progress.review.length
      ? progress.review
          .map(
            (entry, index) =>
              `<div class="review-entry"><div>${japaneseHTML(entry.word, readingOf(entry))}<span class="word-meaning">${escape(entry.meaning)}</span></div><button type="button" data-remove="${index}" aria-label="Remove ${escape(entry.word)} from review" data-i18n-scope>Remove</button></div>`,
          )
          .join("")
      : "<p data-i18n-scope>Your notebook is empty. Saved, missed, and revealed words will appear here.</p>",
  );
}
$("reviewButton").onclick = () => {
  renderReview();
  $("reviewNotice").textContent = "";
  $("reviewDialog").showModal();
};
$("reviewList").onclick = (event) => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  progress.review.splice(Number(button.dataset.remove), 1);
  persist();
  renderReview();
  updateLifetime();
};
$("exportReview").onclick = () => {
  const blob = new Blob([JSON.stringify({ version: 1, tool: "nihon-word-search", words: progress.review }, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob),
    link = document.createElement("a");
  link.href = url;
  link.download = `nihon-word-search-review-${localDay()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
$("importReview").onclick = () => $("reviewFile").click();
$("reviewFile").onchange = async () => {
  const file = $("reviewFile").files[0];
  if (!file) return;
  try {
    if (file.size > 5_000_000) throw new Error("Review files must be smaller than 5 MB.");
    const words = reviewImport(JSON.parse(await file.text()));
    const merged = new Map([...progress.review, ...words].map((item) => [wordKey(item), item]));
    if (merged.size > 5000) throw new Error("The combined notebook would exceed 5,000 words.");
    progress.review = [...merged.values()];
    persist();
    renderReview();
    updateLifetime();
    $("reviewNotice").textContent = `Imported ${words.length} words; duplicate words were merged.`;
  } catch (error) {
    $("reviewNotice").textContent = `Import failed: ${error.message}`;
  } finally {
    $("reviewFile").value = "";
  }
};
$("resetProgress").onclick = async () => {
  if (game && !game.ended) {
    $("reviewNotice").textContent = "End the current round before resetting progress.";
    return;
  }
  if (
    !(await confirmAction("Delete all Word Search discoveries and review words on this browser?", {
      confirmLabel: "Delete progress",
    }))
  )
    return;
  progress = emptyProgress();
  game = null;
  persist();
  updateLifetime();
  renderReview();
  $("results").hidden = true;
  $("grid").replaceChildren();
  $("emptyBoard").hidden = false;
  $("wordList").replaceChildren();
  $("exportPuzzle").hidden = true;
  $("wordDetails").textContent = "Find a word to start a new notebook.";
  $("progress").value = 0;
  $("progressText").textContent = "Create a puzzle to begin";
  $("wordCount").textContent = "0 words";
  $("timer").textContent = "—";
  $("reviewNotice").textContent = "Progress reset.";
};
window.addEventListener("pagehide", () => {
  persist();
  clearInterval(timerHandle);
});
document.addEventListener("visibilitychange", () => {
  if (game && !game.ended) {
    tick();
    persist();
  }
});
updateLifetime();
if (restoreError) inform(restoreError, true);
else persist();
