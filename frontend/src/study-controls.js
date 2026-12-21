import "./study-controls.css";
import { escapeHTML as escape } from "./html.js";
import "./tool-intro.css";
import "./settings-panel.css";
import "./settings-reset.js";
import "./select-controls.css";
import "./ui-kit.css";
import "./navigation.js";
import { getAppearance, mountAppearance } from "./appearance.js";
import { audioIcon } from "./audio-icon.js";
import { getCloudSyncState, initializeCloudSync, subscribeCloudSync } from "./cloud-sync.js";
import { alignFuriganaRuby, formatFurigana } from "./furigana.js";
import { readGuestSettings, writeGuestSettings } from "./guest-settings.js";
import { mountFontControls } from "./japanese-fonts.js";
import { japaneseVoice } from "./japanese-voice.js";
import { mountLevelControls } from "./jlpt-levels.js";
import { cancelLocalSpeech, speakLocalJapanese } from "./local-speech.js";
import { romanizeKana } from "./romanize.js";
import { getSavedToolSettingsRecord, saveToolSettingsRecord, subscribeStudyStore } from "./study-store.js";
import { mountToolHelp } from "./tool-help.js";

const legacyKey = "nihon:study-controls-v1";
export const study = { audio: true, furigana: true, romaji: false };
let speechGeneration = 0;
let activeController = null;
try {
  localStorage.removeItem(legacyKey);
} catch {}

export function getStudyPreferences() {
  return { ...study };
}

export function setStudyPreferences(update) {
  if (activeController) {
    activeController.setPreferences(update);
    return;
  }
  for (const name of Object.keys(study)) {
    if (typeof update?.[name] === "boolean") study[name] = update[name];
  }
}

export function japaneseHTML(word, reading = "", base = word) {
  return `<span class="study-japanese" lang="ja">${alignFuriganaRuby(word, reading, base)}</span>${reading ? `<span class="study-romaji">${escape(romanizeKana(reading))}</span>` : ""}`;
}
export function audioHTML(text) {
  return `<button type="button" class="study-audio" data-study-speak="${escape(text)}" aria-label="Pronounce ${escape(text)}">${audioIcon}</button>`;
}
export function readingsHTML(readings = []) {
  return readings
    .map((reading) => {
      const spoken = reading.replace(/[.-]/g, "");
      return `<span class="study-reading"><span lang="ja">${escape(reading)}</span><span class="study-romaji">(${escape(romanizeKana(spoken))})</span>${audioHTML(spoken)}</span>`;
    })
    .join(" ");
}
export function speakJapanese(text, { manual = false } = {}) {
  if ((!study.audio && !manual) || !text) return;
  const voice = japaneseVoice(window.speechSynthesis?.getVoices() || []);
  if (!voice || !window.SpeechSynthesisUtterance) {
    void speakLocalJapanese(text);
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ja-JP";
  utterance.voice = voice;
  const generation = speechGeneration;
  utterance.onerror = (error) => {
    if (
      (study.audio || manual) &&
      generation === speechGeneration &&
      !["interrupted", "canceled"].includes(error.error)
    ) {
      console.warn("Japanese device voice failed; trying Japanese synthesis.", error);
      void speakLocalJapanese(text);
    }
  };
  window.speechSynthesis.speak(utterance);
}

export function stopJapaneseSpeech() {
  speechGeneration++;
  window.speechSynthesis?.cancel();
  cancelLocalSpeech();
}

export function bindAutomaticAudio(control) {
  control.addEventListener("change", () => {
    if (!control.checked) stopJapaneseSpeech();
  });
}

export function mountSupport() {
  const intro = document.querySelector(".intro, .cw-intro");
  if (!intro || intro.classList.contains("study-intro")) return;
  const content = document.createElement("div");
  content.className = "study-intro-content";
  content.append(...intro.childNodes);
  intro.append(content);
  intro.classList.add("study-intro", "tool-intro");
}
export function sentenceHTML(text, markup, { audio = true } = {}) {
  const reading = markup?.replace(/\{[^{}|]+\|([^{}]+)\}/g, "$1");
  return `<span class="study-japanese" lang="ja">${markup ? formatFurigana(markup) : escape(text)}</span>${reading ? `<span class="study-romaji">${escape(romanizeKana(reading))}</span>` : ""}${audio ? audioHTML(text) : ""}`;
}
export function mountStudyControls({
  furigana = true,
  romaji = true,
  help = undefined,
  openSettings = true,
  onChange = (_study) => {},
} = {}) {
  mountSupport();
  mountFontControls();
  mountLevelControls();
  window.speechSynthesis?.getVoices();
  const header = document.querySelector("header");
  const theme = document.querySelector("#themeButton, #themeCycleBtn");
  header.classList.add("study-header");
  header.classList.add("study-embedded");
  for (const panel of document.querySelectorAll(
    "details#settingsPanel, details#settingsDrawer, details:has(> #settings)",
  ))
    panel.open = openSettings;
  const toolbar = document.createElement("div");
  toolbar.className = "study-toolbar";
  toolbar.setAttribute("role", "group");
  toolbar.setAttribute("aria-label", "Reading options");
  toolbar.hidden = !furigana && !romaji;
  const caption = document.createElement("span");
  caption.className = "study-toolbar-label";
  caption.textContent = "Reading";
  toolbar.append(caption);
  for (const [name, visible] of Object.entries({ furigana, romaji })) {
    const button = document.createElement("button");
    button.type = "button";
    button.id = `${name}QuickToggle`;
    button.hidden = !visible;
    button.append(document.createTextNode(name === "furigana" ? "Furigana" : "Romaji"));
    const state = document.createElement("span");
    state.className = "study-toolbar-state";
    state.setAttribute("aria-hidden", "true");
    button.append(state);
    button.addEventListener("click", () => {
      study[name] = !study[name];
      refresh();
      onChange(study);
      if (getCloudSyncState().signedIn) {
        void saveToolSettingsRecord("shared", { ...getAppearance(), ...study });
      } else {
        writeGuestSettings("shared", { ...readGuestSettings("shared"), ...study });
      }
    });
    toolbar.append(button);
  }
  document.querySelector(".intro, .cw-intro").after(toolbar);
  mountAppearance(header, theme);
  mountToolHelp(help);
  function refresh() {
    for (const name of ["furigana", "romaji"]) {
      document.documentElement.dataset[`study${name[0].toUpperCase()}${name.slice(1)}`] = String(study[name]);
      const button = toolbar.querySelector(`#${name}QuickToggle`);
      button.querySelector(".study-toolbar-state").textContent = study[name] ? "On" : "Off";
      button.title = `${study[name] ? "Disable" : "Enable"} ${name}`;
      button.setAttribute("aria-pressed", String(study[name]));
    }
  }
  async function syncSavedSharedStudy(reset = false) {
    const signedIn = getCloudSyncState().signedIn;
    const saved = signedIn
      ? await getSavedToolSettingsRecord("shared")
      : readGuestSettings("shared");
    if (getCloudSyncState().signedIn !== signedIn) return;
    let changed = false;
    for (const name of ["furigana", "romaji"]) {
      const value = typeof saved?.[name] === "boolean" ? saved[name] : reset ? name === "furigana" : study[name];
      if (study[name] !== value) {
        study[name] = value;
        changed = true;
      }
    }
    if (changed) {
      refresh();
      onChange(study);
    }
  }
  subscribeStudyStore(({ tools, source }) => {
    if (source !== "local" && tools.includes("shared")) {
      void syncSavedSharedStudy();
    }
  });
  let signedIn = getCloudSyncState().signedIn;
  subscribeCloudSync((state) => {
    if (state.signedIn === signedIn) return;
    signedIn = state.signedIn;
    void syncSavedSharedStudy(true);
  });
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-study-speak]");
    if (!button) return;
    speakJapanese(button.dataset.studySpeak, { manual: true });
  });
  refresh();
  void initializeCloudSync().then(() => syncSavedSharedStudy());
  window.addEventListener("storage", (event) => {
    if (!getCloudSyncState().signedIn && event.key === "nihon:guest-settings:shared") void syncSavedSharedStudy();
  });
  window.addEventListener("pagehide", () => {
    stopJapaneseSpeech();
  });
  const controller = {
    setPreferences(update) {
      for (const name of Object.keys(study)) if (typeof update[name] === "boolean") study[name] = update[name];
      refresh();
      onChange(study);
    },
  };
  activeController = controller;
  return controller;
}
