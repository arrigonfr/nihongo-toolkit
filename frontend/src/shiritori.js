import { escapeHTML as escape, setHTML } from "./html.js";
import { mountSessionAccessibility } from "./session-accessibility.js";
import { createSessionView } from "./session-view.js";
import "./shiritori.css";
import { bind, toKana } from "wanakana";
import {
  assistAllowed,
  connection,
  DEFAULT_RULES,
  isKanji,
  kana,
  kanjiChain,
  morae,
  parseRules,
  READING_ENDING_RULE,
  requiredStart,
  scoreWord,
  startOptions,
  validateWord,
  wordEndingError,
} from "../../backend/src/shiritori-rules.js";
import { fetchJSON } from "./api.js";
import { confirmAction } from "./confirm-dialog.js";
import { createSeededRandom } from "./crossword-engine.js";
import { mountSentenceExamples } from "./examples.js";
import { mountGameExport } from "./game-export.js";
import { applyJapaneseFont, isFontSetting } from "./japanese-fonts.js";
import { setSettingAvailability } from "./settings-panel.js";
import { isRestoringSettings } from "./settings-reset.js";
import { modes, renderShiritoriShell } from "./shiritori-shell.js";
import {
  audioHTML,
  bindAutomaticAudio,
  japaneseHTML,
  mountStudyControls,
  readingsHTML,
  speakJapanese,
  study,
} from "./study-controls.js";
import { bindToolBucket } from "./study-store.js";

const startOptionList = (word, rules) => {
  const o = startOptions(word, rules);
  return [...o.kana, ...o.kanji];
};
/** @returns {any} */
const $ = (id) => document.getElementById(id);
const settingsKey = "nihon:shiritori-settings-v1";
const progressKey = "nihon:shiritori-progress-v1";
const defaults = {
  ...DEFAULT_RULES,
  opponent: "computer",
  players: 2,
  fontSize: "normal",
  font: "Noto Sans JP",
  contrast: false,
  translations: false,
};
let settings = { ...defaults };
let progress = { known: [], review: [] };
const restoreError = "";
function validateSettings(value) {
  parseRules(value);
  for (const [key, options] of Object.entries({
    opponent: ["computer", "local"],
    fontSize: ["normal", "large", "larger"],
    font: { includes: isFontSetting },
  })) {
    if (key in value && !options.includes(value[key])) throw new Error(`Invalid ${key} preference.`);
  }
  if ("translations" in value && typeof value.translations !== "boolean")
    throw new Error("Invalid translations preference.");
  if ("players" in value && (!Number.isInteger(value.players) || value.players < 1 || value.players > 6))
    throw new Error("Choose one to six local players.");
}
try {
  localStorage.removeItem(settingsKey);
  localStorage.removeItem(progressKey);
} catch {}
let game = null;
let generation = 0;
let detailGeneration = 0;
let detailWord = null;
let busy = false;
let timerHandle;
let selected = null;
let checkedText = "";
let candidates = [];
let recentStarters = [];
try {
  const saved = JSON.parse(sessionStorage.getItem("nihon:shiritori-starters") || "[]");
  if (Array.isArray(saved) && saved.every((id) => typeof id === "string")) recentStarters = saved.slice(-12);
} catch (error) {
  console.warn("Could not restore recent opening words.", error);
}
const exampleCache = new Map();
const info = (message, error = false) => {
  $("feedback").textContent = message;
  $("feedback").dataset.error = String(error);
};
function shiritoriReviewEntries(items) {
  return (items || [])
    .filter((item) => item && typeof item.word === "string" && typeof item.reading === "string")
    .map((item) => ({
      itemKey: `${item.word}|${item.reading}`,
      term: item.word,
      reading: item.reading,
      meaning: typeof item.meaning === "string" ? item.meaning : "",
      data: item,
    }));
}
let shiritoriReviewBucket = null;
function persist(key, value) {
  if (key === progressKey && shiritoriReviewBucket) {
    void shiritoriReviewBucket.save(shiritoriReviewEntries(value?.review));
  }
  return true;
}
renderShiritoriShell($("shiritoriRoot"));
bindAutomaticAudio($("automaticAudio"));
void bindToolBucket({
  tool: "shiritori",
  bucket: "saved",
  hasLocalStorageValue: false,
  currentEntries: shiritoriReviewEntries(progress.review),
  onHydrate: (records) => {
    const restored = records
      .map((rec) => rec.data)
      .filter((item) => item && typeof item.word === "string" && typeof item.reading === "string");
    progress = { ...progress, review: restored };
    if ($("reviewCount")) $("reviewCount").textContent = progress.review.length;
  },
}).then((bucket) => {
  shiritoriReviewBucket = bucket;
});

mountStudyControls();
bind($("wordInput"), { IMEMode: true });
const settingsForm = $("settingsForm");
const settingsPanel = $("settingsPanel");
const quickSettings = document.createElement("fieldset");
quickSettings.className = "shiritori-quick-settings";
const quickLegend = document.createElement("legend");
quickLegend.textContent = "Quick setup";
const quickGrid = document.createElement("div");
quickGrid.className = "settings-grid ui-panel";
quickGrid.append($("setting-opponent").closest(".setting"), $("setting-players").closest(".setting"));
quickSettings.append(quickLegend, quickGrid);
settingsPanel.before(settingsForm);
settingsPanel.querySelector(".settings-body").prepend(...settingsForm.childNodes);
const settingsSummary = document.createElement("p");
settingsSummary.className = "shiritori-settings-summary small";
settingsSummary.dataset.i18nScope = "";
settingsForm.append(quickSettings, settingsSummary, settingsPanel);
mountSessionAccessibility($("accessibilityButton"), $("setting-font").closest("fieldset"), () => {
  saveSettings();
  applyAccessibility();
});

function updateSettingsSummary() {
  const rules = parseRules(settings);
  const opponent =
    settings.opponent === "computer"
      ? "vs computer"
      : settings.players === 1
        ? "solo"
        : `${settings.players} local players`;
  const timer = rules.mode === "timed" ? ` · ${rules.timer}s per turn` : "";
  const hints = rules.mode === "relaxed" ? "unlimited" : rules.hints ? `${rules.hintLimit} per player` : "disabled";
  const reveals =
    rules.mode === "relaxed" ? "unlimited" : rules.reveal ? `${rules.revealLimit} per player` : "disabled";
  settingsSummary.textContent = `${modes[rules.mode]} · ${opponent}${timer} · Hints: ${hints} · Reveals: ${reveals}`;
}
function applyAccessibility() {
  const display = settings;
  applyJapaneseFont(display.font, String(generation));
  document.documentElement.dataset.contrast = String(display.contrast);
  document.documentElement.style.setProperty(
    "--scale",
    String({ normal: 1, large: 1.15, larger: 1.3 }[display.fontSize] || 1),
  );
}
applyAccessibility();
function syncModePills() {
  for (const pill of document.querySelectorAll("#modePills .mode-pill"))
    pill.setAttribute("aria-pressed", String(pill.dataset.mode === $("setting-mode").value));
}
function populateSettings() {
  for (const node of document.querySelectorAll("[data-setting]")) {
    const key = node.dataset.setting;
    const value = settings[key];
    if (node.type === "checkbox") node.checked = value;
    else node.value = String(value);
  }
  syncModePills();
  syncAvailability();
  $("settingsError").hidden = true;
}
function syncAvailability() {
  const mode = $("setting-mode").value;
  const forcedHints = mode === "relaxed";
  const reasons = {
    players: $("setting-opponent").value !== "local" ? "Choose local players." : "",
    timer: mode !== "timed" ? "Used in Timed mode." : "",
    hints: forcedHints ? "This mode allows unlimited hints." : "",
    hintLimit: forcedHints
      ? "This mode allows unlimited hints."
      : !$("setting-hints").checked
        ? "Allow Hints to set a limit."
        : "",
    reveal: mode === "relaxed" ? "Relaxed mode allows unlimited reveals." : "",
    revealLimit:
      mode === "relaxed"
        ? "Relaxed mode allows unlimited reveals."
        : !$("setting-reveal").checked
          ? "Allow Reveal Answer to set a limit."
          : "",
    voicing: mode === "kanji" ? "Kana voicing does not affect kanji connections." : "",
  };
  for (const control of document.querySelectorAll("[data-setting]")) {
    const key = control.dataset.setting;
    if (key === "mode") continue;
    setSettingAvailability(control, reasons[key] || "");
  }
}
function showSettingsError(message) {
  $("settingsError").hidden = false;
  $("settingsError").textContent = message;
}
function saveSettings() {
  startError();
  syncAvailability();
  if (!$("settingsForm").checkValidity()) {
    showSettingsError("Enter valid values before these settings can be saved.");
    settingsSummary.textContent = "Fix invalid settings before starting.";
    return;
  }
  const next = { ...settings };
  for (const node of document.querySelectorAll("[data-setting]")) {
    const key = node.dataset.setting;
    if ((node.disabled || node.closest("fieldset")?.disabled) && !isRestoringSettings()) continue;
    next[key] =
      node.type === "checkbox" ? node.checked : typeof defaults[key] === "number" ? Number(node.value) : node.value;
  }
  try {
    validateSettings(next);
  } catch (error) {
    showSettingsError(error.message);
    return;
  }
  settings = next;
  updateSettingsSummary();
  applyAccessibility();
  renderChain();
  if (!game) render();
  $("settingsError").hidden = true;
}
$("modePills").addEventListener("click", (event) => {
  const pill = event.target.closest(".mode-pill");
  if (!pill) return;
  $("setting-mode").value = pill.dataset.mode;
  syncModePills();
  saveSettings();
});
$("settingsForm").addEventListener("change", () => saveSettings());
$("settingsForm").addEventListener("input", (event) => {
  if (event.target.type === "number") saveSettings();
});
$("settingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  saveSettings();
});
populateSettings();
updateSettingsSummary();
$("helpButton").addEventListener("click", () => $("helpDialog").showModal());
document
  .querySelectorAll("[data-close]")
  .forEach((button) => button.addEventListener("click", () => button.closest("dialog").close()));

async function api(path, params = {}) {
  const query = Object.fromEntries(
    Object.entries(params).map(([key, value]) => [key, typeof value === "string" ? value : JSON.stringify(value)]),
  );
  return fetchJSON(path, {
    params: query,
    timeoutMs: 15000,
    fallbackError: "The dictionary is unavailable. Please retry.",
  });
}
async function roundWords(query = "") {
  const randomOpening = !query && !game.chain.length;
  const params = {
    rules: game.rules,
    ...(query
      ? { q: query, examples: "0" }
      : {
          ...(game.chain.length ? { prev: { word: game.chain.at(-1).word, reading: game.chain.at(-1).reading } } : {}),
          used: randomOpening ? recentStarters : game.chain.map((w) => w.id),
          ...(randomOpening ? { random: "1" } : {}),
        }),
  };
  const data = await api("/api/shiritori/words", params);
  if (randomOpening && !data.items.length && recentStarters.length) {
    return (await api("/api/shiritori/words", { ...params, used: [] })).items;
  }
  return data.items;
}
const humanTurn = () => Boolean(game?.active && !game.players[game.turn].computer);
function enableControls() {
  const playable = humanTurn() && !busy;
  for (const id of ["wordInput", "playWord"]) $(id).disabled = !playable;
  const player = game?.players[game.turn];
  $("hintButton").disabled = !playable || !assistAllowed(game.rules, player, "hint");
  $("revealButton").disabled = !playable || !assistAllowed(game.rules, player, "reveal");
  $("hintButton").textContent =
    game?.active && game.rules.hints && game.rules.mode !== "relaxed"
      ? `Hint · ${Math.max(0, game.rules.hintLimit - player.hints)} left`
      : "Hint";
  $("revealButton").textContent =
    game?.active && game.rules.reveal && game.rules.mode !== "relaxed"
      ? `Reveal Answer · ${Math.max(0, game.rules.revealLimit - player.reveals)} left`
      : "Reveal Answer";
  $("passButton").disabled = !playable;
  $("newGame").disabled = busy;
  $("stopGame").hidden = !game?.active;
}
function render() {
  const rules = game?.rules || parseRules(settings);
  const players = game?.settings || settings;
  $("modeBadge").textContent =
    `${modes[rules.mode]} · ${players.opponent === "computer" ? "vs. computer" : players.players === 1 ? "solo practice" : `${players.players} local players`}`;
  $("newGame").textContent = game ? "New game →" : "Start game →";
  $("reviewCount").textContent = progress.review.length;
  const restrictedEndings = kanjiChain(rules);
  $("ruleSummary").textContent =
    `${kanjiChain(rules) ? "Reuse the final kanji or kanji compound" : "Reuse the last syllable or more, or the final kanji / compound"}. No repeated words. ${restrictedEndings ? READING_ENDING_RULE : "Words ending in ん / ン are not accepted."}`;
  $("entryNote").textContent =
    `Romaji converts to kana as you type. You can also use a Japanese keyboard.${restrictedEndings ? ` ${READING_ENDING_RULE}` : ""}`;
  const stats = game?.stats || { words: 0, unique: new Set(), hints: 0, revealed: 0, longest: 0 };
  setHTML(
    $("stats"),
    [
      [stats.words, "Words played"],
      [stats.longest, "Longest chain"],
      [stats.unique.size, "Unique words"],
      [stats.hints, "Hints used"],
      [stats.revealed, "Words revealed"],
      [game?.chain.length || 0, "Chain length"],
    ]
      .map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`)
      .join(""),
  );
  if (game) {
    setHTML(
      $("scores"),
      game.players
        .map(
          (player, i) =>
            `<div class="score-row ${game.active && game.turn === i ? "active" : ""}" data-player="${i % 6}"><span data-i18n-scope><i class="swatch" aria-hidden="true"></i>${game.active && game.turn === i ? "→ " : ""}${escape(player.name)}</span><strong>${player.score} <span class="small" data-i18n-scope>pts</span></strong></div>`,
        )
        .join(""),
    );
    const previous = game.chain.at(-1);
    if (previous) {
      setHTML($("previousWord"), japaneseHTML(previous.word, previous.reading));
      $("previousReading").textContent = `${previous.reading} · ${previous.meaning.split(";")[0]}`;
      setHTML(
        $("startOptions"),
        startOptionList(previous, game.rules)
          .map(
            ({ text, size }) =>
              `<li><span>${escape(text)}</span>${game.rules.bonus && size > 1 ? `<small>+${(size - 1) * 5}</small>` : ""}</li>`,
          )
          .join(""),
      );
    }
    const player = game.players[game.turn];
    const turnText = player.computer
      ? "Computer is thinking…"
      : player.name === "You"
        ? "Your turn"
        : `${player.name}’s turn`;
    $("turnLabel").textContent = game.active ? turnText : "Round complete";
    $("bonusLabel").textContent =
      game.bonusKana && game.active
        ? `Bonus kana: ${game.bonusKana} · include it for +15 points`
        : `N5 → 10 pts · N1 → 50 pts${game.rules.bonus ? " · extra overlap +5" : ""}`;
  }
  enableControls();
}
const sharedChars = (previous, word) => {
  if (game && kanjiChain(game.rules)) {
    const before = [...previous.word];
    const after = [...word.word];
    for (let n = Math.min(before.length, after.length - 1); n > 0; n--)
      if (before.slice(-n).join("") === after.slice(0, n).join("")) return n;
    return 0;
  }
  const before = kana(previous.reading);
  const after = kana(word.reading);
  for (let n = Math.min(before.length, after.length - 1); n > 0; n--) if (before.endsWith(after.slice(0, n))) return n;
  return 0;
};
function renderChain() {
  const chain = game?.chain || [];
  $("chainCount").textContent = `${chain.length} words`;
  $("chainEmpty").hidden = Boolean(chain.length);
  const laneEnd = [0, 0];
  let column = 0;
  let end = 0;
  const blocks = chain.map((word, i) => {
    const shown = (w) => (kanjiChain(game.rules) ? w.word : w.reading);
    const length = [...shown(word)].length;
    const lane = i % 2;
    if (i) column += [...shown(chain[i - 1])].length - sharedChars(chain[i - 1], word);
    column = Math.max(column, laneEnd[lane]);
    laneEnd[lane] = column + length;
    end = Math.max(end, column + length);
    const color = word.playerIndex === undefined ? "starter" : word.playerIndex % 6;
    const meaning = `${word.word !== word.reading ? `${word.word} · ` : ""}${word.meaning.split(";")[0]}`;
    const score = word.points
      ? `+${word.points.total}${word.overlap?.text ? ` · ↔ ${escape(word.overlap.text)}` : ""}`
      : "Opening word";
    const detail = word.points ? `${escape(word.player)} · ${score}` : score;
    const gloss = settings.translations
      ? `<span class="chain-gloss" title="${escape(meaning)}">${escape(meaning)}</span>`
      : "";
    return `<li class="lane-${lane}" data-player="${color}" style="--col:${column};--len:${length}"><button type="button" data-word-index="${i}" aria-label="Explore ${escape(word.word)}, ${escape(word.reading)}, ${detail}">${kanjiChain(game.rules) ? `<span class="chain-furi" lang="ja">${escape(word.reading)}</span>` : ""}<span class="chain-word" lang="ja">${escape(shown(word))}</span><span class="chain-meta" data-i18n-scope>${score}</span></button>${gloss}</li>`;
  });
  $("chain").style.setProperty("--cols", end);
  $("chain").classList.toggle("with-gloss", Boolean(settings.translations));
  $("chain").classList.toggle("kanji-chain", Boolean(game && kanjiChain(game.rules)));
  setHTML($("chain"), blocks.join(""));
  $("chain").scrollLeft = $("chain").scrollWidth;
}
function deadlineTick() {
  if (!game?.active || !game.deadline) return;
  const remaining = Math.max(0, Math.ceil((game.deadline - Date.now()) / 1000));
  $("timer").textContent = `${remaining}s`;
  $("timer").classList.toggle("urgent", remaining <= 5);
  if (remaining === 0) finish("time ran out", `${game.players[game.turn].name} ran out of time.`, game.turn);
}
function expired() {
  deadlineTick();
  return !game?.active;
}
function resetEntry() {
  selected = null;
  checkedText = "";
  candidates = [];
  $("wordInput").value = "";
  $("choices").replaceChildren();
  $("hintPanel").hidden = true;
  $("hintPanel").textContent = "";
}
function startError(message = "") {
  $("startError").hidden = !message;
  $("startError").textContent = message;
}
async function startGame() {
  if (!settingsForm.checkValidity()) {
    settingsPanel.open = true;
    startError("Fix invalid settings before starting.");
    settingsForm.reportValidity();
    return;
  }
  if (
    game?.active &&
    !(await confirmAction(
      "End this round and start a new game? Current round statistics will reset. Saved words remain in your notebook.",
      { confirmLabel: "New game" },
    ))
  )
    return;
  let rules;
  startError();
  try {
    rules = parseRules(settings);
  } catch (error) {
    startError(error.message);
    return;
  }
  const token = ++generation;
  sessionView.start();
  const doneLoading = beginLoading($("newGame"), $("previousWord").closest(".card"));
  clearInterval(timerHandle);
  game = {
    rules,
    settings: { ...settings },
    active: false,
    turn: 0,
    chain: [],
    bonusKana: "",
    deadline: 0,
    hintStep: 0,
    rng: createSeededRandom(`${Date.now()}-${Math.random()}`),
    knownBefore: new Set(progress.known),
    players:
      settings.opponent === "computer"
        ? [
            { name: "You", score: 0, hints: 0, reveals: 0 },
            { name: "Computer", score: 0, hints: 0, reveals: 0, computer: true },
          ]
        : Array.from({ length: settings.players }, (_, i) => ({
            name: `Player ${i + 1}`,
            score: 0,
            hints: 0,
            reveals: 0,
          })),
    stats: { words: 0, unique: new Set(), longest: 0, hints: 0, revealed: 0, missed: {} },
  };
  applyAccessibility();
  if (rules.mode === "beginner" && !study.furigana) $("furiganaQuickToggle").click();
  resetEntry();
  detailGeneration++;
  detailWord = null;
  setHTML($("detailBody"), "<span data-i18n-scope>Your word notebook will appear here.</span>");
  $("results").hidden = true;
  $("retryComputer").hidden = true;
  $("previousWord").textContent = "…";
  $("previousReading").textContent = "";
  $("startOptions").replaceChildren();
  busy = true;
  render();
  renderChain();
  info("Finding your opening word…");
  try {
    const words = await roundWords();
    if (generation !== token) return;
    if (!words.length) throw new Error("No playable words match these settings. Try another game mode.");
    const offset = Math.floor(game.rng() * words.length);
    let starter;
    let following;
    for (let i = 0; i < words.length; i++) {
      const candidate = words[(offset + i) % words.length];
      game.chain = [{ ...candidate, player: "Starter" }];
      following = await nextWords();
      if (generation !== token) return;
      if (following.length) {
        starter = candidate;
        break;
      }
    }
    if (!starter) {
      game.chain = [];
      throw new Error("No playable opening pair was found for these rules. Try another game mode.");
    }
    game.stats.longest = 1;
    recentStarters = [...recentStarters.filter((id) => id !== starter.id), starter.id].slice(-12);
    try {
      sessionStorage.setItem("nihon:shiritori-starters", JSON.stringify(recentStarters));
    } catch (error) {
      console.warn("Could not save recent opening words.", error);
    }
    game.active = true;
    busy = false;
    $("settingsPanel").open = false;
    renderChain();
    showWord(starter);
    if ($("automaticAudio").checked) speakJapanese(starter.reading);
    beginTurn(following);
    info(`Your opening word is ${starter.word} (${starter.reading}). Continue with ${requiredStart(starter, rules)}.`);
  } catch (error) {
    if (generation !== token) return;
    game.active = false;
    busy = false;
    render();
    info("");
    sessionView.setup();
    startError(error.message);
  } finally {
    await doneLoading();
  }
}
function beginTurn(preloaded = null) {
  resetEntry();
  game.hintStep = 0;
  game.nextWords = preloaded;
  game.bonusKana =
    game.rules.bonusKana && game.stats.words % 3 === 2
      ? [..."あいうえおかきくけこさしすせそ"][Math.floor(game.rng() * 15)]
      : "";
  game.deadline = game.rules.mode === "timed" ? Date.now() + game.rules.timer * 1000 : 0;
  clearInterval(timerHandle);
  $("timer").classList.remove("urgent");
  $("timer").textContent = game.deadline ? `${game.rules.timer}s` : "No timer";
  if (game.deadline) timerHandle = setInterval(deadlineTick, 200);
  render();
  if (restoreError) info(restoreError, true);
  if (game.players[game.turn].computer) computerTurn();
  else prepareHumanTurn();
}
async function nextWords() {
  if (game.nextWords) return game.nextWords;
  const words = await roundWords();
  return words.filter((word) => {
    const result = validateWord(word, game.chain.at(-1), game.chain, game.rules);
    return result.ok;
  });
}
async function prepareHumanTurn() {
  const token = generation;
  const doneLoading = beginLoading([$("playWord"), $("hintButton"), $("revealButton")], $("choices"));
  busy = true;
  enableControls();
  try {
    const words = await nextWords();
    if (generation !== token || expired()) return;
    game.nextWords = words;
    if (!words.length) {
      finish(
        "no available continuation",
        `No unused dictionary word matches ${requiredStart(game.chain.at(-1), game.rules)} and the active rules. The chain ends without a loser. Try broader filters for the next game.`,
        null,
      );
      return;
    }
    busy = false;
    enableControls();
    $("wordInput").focus();
    if (game.rules.mode === "beginner") assist(false, true);
  } catch (error) {
    if (generation !== token) return;
    busy = false;
    enableControls();
    info(`${error.message} You can still try a word or retry with Hint.`, true);
  } finally {
    await doneLoading();
  }
}
async function computerTurn() {
  if (!game?.active || !game.players[game.turn].computer || busy) return;
  const token = generation;
  const doneLoading = beginLoading($("retryComputer"), $("choices"));
  busy = true;
  $("retryComputer").hidden = true;
  render();
  try {
    const words = await nextWords();
    if (generation !== token || expired()) return;
    if (!words.length) {
      finish(
        "no available continuation",
        `The computer has no unused dictionary word matching ${requiredStart(game.chain.at(-1), game.rules)} and the active rules.`,
        game.turn,
      );
      return;
    }
    const word = words[Math.floor(game.rng() * words.length)];
    busy = false;
    accept(word);
  } catch (error) {
    if (generation !== token) return;
    finish(
      "dictionary unavailable",
      `${error.message} The round ended because the computer's next word could not be loaded. No winner or loser is declared.`,
      null,
    );
  } finally {
    await doneLoading();
  }
}
function reject(result) {
  info(`${result.reason}: ${result.message}`, true);
  const start = requiredStart(game.chain.at(-1), game.rules);
  game.stats.missed[start] = (game.stats.missed[start] || 0) + 1;
  if (game.rules.mode === "sudden" || (game.rules.mode === "relaxed" && result.reason === "invalid connection"))
    finish(result.reason, result.message, game.turn);
}
function resolveWord(word) {
  const result = validateWord(word, game.chain.at(-1), game.chain, game.rules);
  if (!result.ok) {
    reject(result);
    return;
  }
  accept(word, result);
}
async function submit() {
  if (!humanTurn() || busy || expired()) return;
  const text = toKana($("wordInput").value.trim(), { IMEMode: false }).normalize("NFKC");
  $("wordInput").value = text;
  if (!text) {
    info("Enter a word first.", true);
    return;
  }
  const endingError = wordEndingError(text, game.rules);
  if (endingError) {
    reject({ reason: "vocabulary rule", message: `${endingError} Choose a different word.` });
    return;
  }
  if (!/^[\p{Script=Han}ぁ-ゖァ-ヶー]+$/u.test(text) || /[をヲ]/.test(text)) {
    reject({
      reason: "vocabulary rule",
      message: "Use a Japanese dictionary word without spaces, punctuation, を or ヲ.",
    });
    return;
  }
  if (selected && checkedText === text) {
    resolveWord(selected);
    return;
  }
  const token = generation;
  const doneLoading = beginLoading($("playWord"), $("choices"));
  busy = true;
  enableControls();
  info("Checking the dictionary…");
  try {
    candidates = await roundWords(text);
    if (generation !== token || expired()) return;
    checkedText = text;
    if (candidates.length && kanjiChain(game.rules)) {
      candidates = candidates.filter((word) => [...word.word].every(isKanji));
      if (!candidates.length) {
        reject({ reason: "vocabulary rule", message: "Kanji chains only accept words written entirely in kanji." });
        return;
      }
    }
    if (!candidates.length) {
      reject({
        reason: "not in accepted vocabulary",
        message:
          "No exact dictionary spelling or reading was found, including the enabled fallback. Check your spelling.",
      });
      return;
    }
    const legal = candidates.filter((word) => validateWord(word, game.chain.at(-1), game.chain, game.rules).ok);
    if (!legal.length) {
      const { ok, ...result } = validateWord(candidates[0], game.chain.at(-1), game.chain, game.rules);
      reject(result);
      return;
    }
    candidates = legal;
    const requiresConfirmation = candidates.length > 1 || (kanjiChain(game.rules) && ![...text].some(isKanji));
    if (requiresConfirmation) {
      setHTML(
        $("choices"),
        `<p class="small" data-i18n-scope>Pick the spelling and reading you mean; it is played right away.</p>${candidates.map((word, i) => `<button type="button" data-choice="${i}"><strong lang="ja">${escape(word.word)}</strong> · ${escape(word.reading)}<br><span class="small">${escape(word.meaning)} · ${word.level ? `N${word.level}` : "Unrated"}</span></button>`).join("")}`,
      );
      info("Choose the dictionary entry below to play it.");
    } else {
      selected = candidates[0];
      resolveWord(selected);
    }
  } catch (error) {
    if (generation === token) info(error.message, true);
  } finally {
    await doneLoading();
    if (generation === token) {
      busy = false;
      enableControls();
      if (humanTurn()) $("wordInput").focus();
      else if (game?.active) computerTurn();
    }
  }
}
function accept(word, result = validateWord(word, game.chain.at(-1), game.chain, game.rules)) {
  if (!game.active || !result.ok) return;
  generation++;
  busy = false;
  const player = game.players[game.turn];
  const points = scoreWord(word, game.chain.at(-1), game.rules, game.bonusKana);
  const played = { ...word, player: player.name, points };
  played.overlap = connection(word, game.chain.at(-1), game.rules);
  played.playerIndex = game.turn;
  game.chain.push(played);
  player.score += points.total;
  game.stats.words++;
  game.stats.unique.add(word.id);
  game.stats.longest = game.chain.length;
  if (!progress.known.includes(word.id)) {
    progress.known.push(word.id);
    persist(progressKey, progress);
  }
  renderChain();
  showWord(played);
  if ($("automaticAudio").checked) speakJapanese(word.reading);
  info(
    `${word.word} · ${word.reading} — ${word.meaning.split(";")[0]}. +${points.total} points (base ${points.base}${points.overlapBonus ? ` + overlap ${points.overlapBonus}` : ""}${points.kanaBonus ? " + bonus kana 15" : ""}${points.marathonBonus ? " + Marathon 5" : ""}).`,
  );
  game.passes = 0;
  advanceTurn();
}
// Give the player time to hear the word just played before the computer answers.
function advanceTurn(preloaded = null) {
  game.turn = (game.turn + 1) % game.players.length;
  if (!game.players[game.turn].computer) {
    beginTurn(preloaded);
    return;
  }
  const token = generation;
  busy = true;
  enableControls();
  setTimeout(() => {
    if (generation !== token || !game?.active) return;
    busy = false;
    beginTurn(preloaded);
  }, 2200);
}
function pass() {
  if (!humanTurn() || busy || expired()) return;
  const player = game.players[game.turn];
  game.passes = (game.passes || 0) + 1;
  if (game.passes >= game.players.length) {
    finish("everyone passed", "Nobody could continue the chain, so the round ends without a loser.", null);
    return;
  }
  const preloaded = game.nextWords;
  info(
    `${player.name} passed. ${game.players[(game.turn + 1) % game.players.length].name} continues from the same word.`,
  );
  advanceTurn(preloaded);
}
async function assist(reveal, automatic = false) {
  if (!humanTurn() || busy || expired()) return;
  const player = game.players[game.turn];
  if (!assistAllowed(game.rules, player, reveal ? "reveal" : "hint")) return;
  const token = generation;
  const doneLoading = beginLoading([$("hintButton"), $("revealButton")], $("choices"));
  busy = true;
  enableControls();
  try {
    const words = await nextWords();
    if (generation !== token || expired()) return;
    game.nextWords = words;
    if (!words.length) {
      finish(
        "no available continuation",
        `No unused dictionary word matches ${requiredStart(game.chain.at(-1), game.rules)} and the active rules. The chain ends without a loser. Try broader filters for the next game.`,
        null,
      );
      return;
    }
    const word = words[0];
    $("hintPanel").hidden = false;
    if (reveal) {
      game.stats.revealed++;
      player.reveals++;
      $("hintPanel").textContent = `${word.word} · ${word.reading} — ${word.meaning}`;
      $("wordInput").value = word.word;
      checkedText = $("wordInput").value;
      selected = word;
      $("choices").replaceChildren();
    } else {
      player.hints++;
      game.stats.hints++;
      const letters = [...word.reading];
      const partial = letters
        .map((c, i) => (i === 0 || (i === letters.length - 1 && letters.length > 2) ? c : "_"))
        .join(" ");
      const messages = [
        `First kana: ${word.reading[0]}`,
        `A possible word has ${morae(word.reading)} morae.`,
        `Hidden reading: ${partial}`,
      ];
      $("hintPanel").textContent =
        `${automatic ? "Beginner hint · " : ""}${messages[game.hintStep++ % messages.length]}`;
    }
    render();
  } catch (error) {
    if (generation === token) info(error.message, true);
  } finally {
    await doneLoading();
    if (generation === token) {
      busy = false;
      enableControls();
      if (humanTurn()) $("wordInput").focus();
    }
  }
}
function finish(reason, explanation, loser = null) {
  if (!game?.active) return;
  game.active = false;
  generation++;
  busy = false;
  game.deadline = 0;
  info("Round complete — see the results below.");
  clearInterval(timerHandle);
  $("timer").textContent = "Round ended";
  $("choices").replaceChildren();
  $("retryComputer").hidden = true;
  const title =
    loser === null
      ? "A chain worth remembering"
      : game.players.length === 1
        ? "Round lost"
        : game.players[loser].computer
          ? "You win!"
          : `${game.players[loser].name} ${game.players[loser].name === "You" ? "lose" : "loses"}`;
  const winners =
    loser === null
      ? ""
      : game.players
          .filter((_, i) => i !== loser)
          .map((p) => p.name)
          .join(", ");
  const discoveries = game.chain.filter((word, i, list) => list.findIndex((item) => item.id === word.id) === i);
  const missed = Object.entries(game.stats.missed)
    .sort((a, b) => b[1] - a[1])
    .map(([k, count]) => `${escape(k)} (${count})`)
    .join(" · ");
  setHTML(
    $("results"),
    `<span class="eyebrow" data-i18n-scope>${escape(reason)}</span><h2 data-i18n-scope>${title}</h2><p data-i18n-scope>${escape(explanation)}${winners ? ` Winner${game.players.length > 2 ? "s" : ""}: ${escape(winners)}.` : ""}</p><p class="small" data-i18n-scope>${game.stats.words} words played · ${game.stats.unique.size} unique words · longest chain ${game.stats.longest}<br>${game.stats.hints} hints · ${game.stats.revealed} reveals${missed ? `<br>Starting kana to practice: ${missed}` : ""}</p><h3 data-i18n-scope>Words in this round</h3><p class="small" data-i18n-scope>${discoveries.length ? "Tap a word to revisit it and save it for later." : "No words were played this round."}</p><div class="discovery-list">${discoveries.map((word) => `<button type="button" data-player="${word.playerIndex === undefined ? "starter" : word.playerIndex % 6}" data-word-index="${game.chain.indexOf(word)}"><strong>${escape(word.word)}</strong>${escape(word.reading)}<br><span class="small">${escape(word.meaning.split(";")[0])}</span></button>`).join("")}</div>`,
  );
  mountGameExport($("results"), () => ({
    title: "Shiritori",
    filename: "shiritori",
    chain: discoveries.map((word) => ({ ...word, meaning: word.meaning.split(";")[0] })),
  }));
  $("results").hidden = false;
  render();
  sessionView.finish();
  $("results").focus();
}

async function showWord(word) {
  detailWord = word;
  const token = ++detailGeneration;
  setHTML(
    $("detailBody"),
    `<div class="detail-word">${japaneseHTML(word.word, word.reading)}${audioHTML(word.reading)}</div><div class="detail-reading" lang="ja">${escape(word.reading)} ${audioHTML(word.reading)}</div><div class="detail-tags"><span class="tag" data-i18n>${word.level ? `N${word.level}` : "Unrated"}</span><span class="tag" data-i18n>${morae(word.reading)} morae</span><span class="tag">${escape(word.partOfSpeech || "Part of speech unavailable")}</span></div><p>${escape(word.meaning)}</p><div class="kanji-buttons">${[...new Set([...word.word].filter(isKanji))].map((character) => `<button type="button" data-kanji="${character}" aria-label="Explore kanji ${character}">${character}</button>`).join("")}</div><div id="wordExample" class="small">Loading an example…</div><button type="button" id="saveWord" data-i18n-scope>＋ Save to review</button><p class="small" style="margin-top:12px">${escape(word.source)} · <a href="https://www.edrdg.org/edrdg/licence.html" target="_blank" rel="noopener" data-i18n-scope>Dictionary credits</a></p>`,
  );
  $("saveWord").addEventListener("click", () => {
    if (!progress.review.some((item) => item.word === word.word && item.reading === word.reading)) {
      progress.review.push({
        ...word,
        examples: exampleCache.get(`${word.word}:${word.reading}`) || word.examples || [],
      });
      persist(progressKey, progress);
    }
    $("saveWord").textContent = "✓ Saved to review";
    render();
  });
  const key = `${word.word}:${word.reading}`;
  const initial =
    exampleCache.get(key) ||
    word.examples?.filter((e) => e.japanese?.includes(word.word) || e.japanese?.includes(word.reading));
  const examples = await mountSentenceExamples($("wordExample"), word.word, initial);
  if (detailGeneration === token && examples.length) exampleCache.set(key, examples);
}
let kanjiRequest = 0;
async function showKanji(character, button) {
  const token = ++kanjiRequest;
  $("kanjiTitle").textContent = `${character} · Kanji details`;
  setHTML($("kanjiBody"), "<span data-i18n-scope>Loading kanji…</span>");
  if (!$("kanjiDialog").open) $("kanjiDialog").showModal();
  const doneLoading = beginLoading(button, $("kanjiBody"), "Looking up kanji…", { captureTrigger: false });
  try {
    const word = await api(`/api/kanji/${encodeURIComponent(character)}`);
    if (token !== kanjiRequest) return;
    setHTML(
      $("kanjiBody"),
      `<div class="detail-word" lang="ja">${escape(character)}</div><p>${escape(word.meanings.join("; "))}</p><h3 data-i18n-scope>On’yomi</h3><p>${readingsHTML(word.on_readings) || "No on’yomi listed."}</p><h3 data-i18n-scope>Kun’yomi</h3><p>${readingsHTML(word.kun_readings) || "No kun’yomi listed."}</p><h3 data-i18n-scope>Example words</h3>${word.examples.map((item) => `<p>${japaneseHTML(item.word, item.reading)} ${audioHTML(item.reading)}<br><span class="small">${escape(item.meanings.join("; "))}</span></p>`).join("") || "<p data-i18n-scope>No examples available.</p>"}`,
    );
  } catch (error) {
    if (token === kanjiRequest) $("kanjiBody").textContent = error.message;
  } finally {
    await doneLoading();
  }
}
function renderReview() {
  setHTML(
    $("reviewBody"),
    progress.review.length
      ? `<p class="small" data-i18n-scope>Saved on this browser. Export or import your list in Settings.</p>${progress.review.map((word, i) => `<div class="score-row"><span>${japaneseHTML(word.word, word.reading)}${audioHTML(word.reading)}<br><span class="small">${escape(word.meaning)}</span></span><button type="button" data-remove-review="${i}" aria-label="Remove ${escape(word.word)} from review" data-i18n-scope>Remove</button></div>`).join("")}`
      : "<p data-i18n-scope>No saved words yet. Play a word, then choose Save to review in the word notebook.</p>",
  );
}
$("reviewButton").addEventListener("click", () => {
  renderReview();
  $("reviewDialog").showModal();
});
$("reviewBody").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-review]");
  if (!button) return;
  progress.review.splice(Number(button.dataset.removeReview), 1);
  persist(progressKey, progress);
  renderReview();
  render();
});
$("exportReview").addEventListener("click", () => {
  const date = new Date();
  const stamp = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const blob = new Blob([JSON.stringify({ version: 1, words: progress.review }, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `shiritori-review-${stamp}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$("importReview").addEventListener("click", () => $("reviewFile").click());
$("reviewFile").addEventListener("change", async () => {
  const file = $("reviewFile").files[0];
  if (!file) return;
  try {
    if (file.size > 5_000_000) throw new Error("Review files must be smaller than 5 MB.");
    const data = JSON.parse(await file.text());
    if (
      data.version !== 1 ||
      !Array.isArray(data.words) ||
      data.words.length > 5000 ||
      data.words.some(
        (w) =>
          !w ||
          !["word", "reading", "meaning"].every(
            (key) =>
              typeof w[key] === "string" && w[key].length > 0 && w[key].length <= (key === "meaning" ? 5000 : 100),
          ) ||
          !/^[ぁ-ゖー]+$/.test(kana(w.reading)),
      )
    )
      throw new Error("Invalid review file. Import a Shiritori review export with valid words, readings and meanings.");
    const merged = [...progress.review];
    for (const word of data.words)
      if (!merged.some((w) => w.word === word.word && w.reading === word.reading)) {
        merged.push({
          word: word.word,
          reading: word.reading,
          meaning: word.meaning,
          source: typeof word.source === "string" ? word.source : "Imported review",
        });
      }
    progress.review = merged;
    persist(progressKey, progress);
    render();
    showSettingsError(`Imported ${data.words.length} entries (duplicates merged).`);
  } catch (error) {
    showSettingsError(error.message);
  }
  $("reviewFile").value = "";
});
$("resetProgress").addEventListener("click", async () => {
  if (game?.active) {
    showSettingsError("End the current round before resetting progress.");
    return;
  }
  if (
    !(await confirmAction("Clear all discoveries and saved review words on this browser?", {
      confirmLabel: "Delete progress",
    }))
  )
    return;
  progress = { known: [], review: [] };
  persist(progressKey, progress);
  render();
  showSettingsError("Progress reset.");
});
const sessionView = createSessionView({
  settings: $("settingsPanel"),
  setupContainer: settingsForm,
  openOnSetup: false,
  replay: () => {
    void startGame();
  },
  start: $("newGame"),
  results: $("results"),
  footer: true,
  play: [$("previousWord").closest(".card"), $("modeBadge")],
  keepResults: [$("chain").closest("section"), document.querySelector(".sidebar")],
});
$("newGame").addEventListener("click", startGame);
$("stopGame").addEventListener("click", () =>
  finish("round stopped", "You ended this round. No winner or loser is declared.", null),
);
$("wordForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.isComposing) submit();
});
$("wordInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.isComposing || event.keyCode === 229)) event.preventDefault();
});
$("wordInput").addEventListener("input", () => {
  selected = null;
  checkedText = "";
  $("choices").replaceChildren();
});
$("hintButton").addEventListener("click", () => assist(false));
$("passButton").addEventListener("click", pass);
$("revealButton").addEventListener("click", () => assist(true));
$("retryComputer").addEventListener("click", () => {
  if (game.rules.mode === "timed") {
    game.deadline = Date.now() + game.rules.timer * 1000;
    timerHandle = setInterval(deadlineTick, 200);
  }
  computerTurn();
});
$("choices").addEventListener("click", (event) => {
  const button = event.target.closest("[data-choice]");
  if (!button || !humanTurn() || expired()) return;
  selected = candidates[Number(button.dataset.choice)];
  $("choices").replaceChildren();
  resolveWord(selected);
  if (humanTurn()) $("wordInput").focus();
});
function exploreWord(event) {
  const button = event.target.closest("[data-word-index]");
  if (!button || !game) return;
  const word = game.chain[Number(button.dataset.wordIndex)];
  if (event.type !== "click" && detailWord === word) return;
  showWord(word);
}
for (const id of ["chain", "results"]) {
  $(id).addEventListener("click", exploreWord);
  $(id).addEventListener("focusin", exploreWord);
  $(id).addEventListener("pointerover", (event) => {
    if (event.pointerType === "mouse") exploreWord(event);
  });
}
$("detailBody").addEventListener("click", (event) => {
  const button = event.target.closest("[data-kanji]");
  if (button) showKanji(button.dataset.kanji, button);
});
window.addEventListener("pagehide", () => {
  generation++;
  detailGeneration++;
  clearInterval(timerHandle);
});
document.addEventListener("visibilitychange", deadlineTick);
render();

import { beginLoading } from "./request-loading.js";
