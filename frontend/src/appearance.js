import { escapeHTML, setHTML } from "./html.js";
import "./appearance.css";
import { mountAnalyticsConsent } from "./analytics-consent.js";
import {
  getCloudSyncState,
  initializeCloudSync,
  signOutGoogleSync,
  startGoogleSignIn,
  subscribeCloudSync,
} from "./cloud-sync.js";
import { translateInterface } from "./interface-i18n.js";
import { readGuestSettings, writeGuestSettings } from "./guest-settings.js";
import { getSavedToolSettingsRecord, saveToolSettingsRecord, subscribeStudyStore } from "./study-store.js";
import { createSupportButton } from "./support.js";

const key = "nihon:appearance-v1";
const languageKey = "nihon:language-v1";
export const colorThemes = {
  matcha: "Matcha",
  sakura: "Sakura",
  ocean: "Ocean",
  wisteria: "Wisteria",
  amber: "Amber",
  sumi: "Sumi",
};
export const interfaceLanguages = { en: "English", es: "Español", pt: "Português" };
// Hidden until study content is fully translated; saved choices are kept but not applied.
export const languageSelectionEnabled = import.meta.env.VITE_LANGUAGE_SELECTION === "true";
const languageLabels = { en: "Interface language", es: "Idioma de la interfaz", pt: "Idioma da interface" };
const languageFlags = {
  en: '<path fill="#fff" d="M0 0h24v16H0z"/><path stroke="#b31942" stroke-width="1.23" d="M0 .62h24M0 3.08h24M0 5.54h24M0 8h24M0 10.46h24M0 12.92h24M0 15.38h24"/><path fill="#0a3161" d="M0 0h10v8.62H0z"/><path stroke="#fff" stroke-linecap="round" stroke-dasharray=".1 1.65" d="M1.5 2h7M1.5 4.3h7M1.5 6.6h7"/>',
  es: '<path fill="#aa151b" d="M0 0h24v16H0z"/><path fill="#f1bf00" d="M0 4h24v8H0z"/><path fill="#aa151b" d="M5 6h4v3a2 2 0 0 1-4 0z"/><path fill="#fff" d="M5.5 7h1v2h-1zm2 0h1v2h-1z"/>',
  pt: '<path fill="#009b3a" d="M0 0h24v16H0z"/><path fill="#ffdf00" d="m12 2 10 6-10 6L2 8z"/><circle cx="12" cy="8" r="3.5" fill="#002776"/><path fill="none" stroke="#fff" stroke-width=".8" d="M8.6 7.3a8 8 0 0 1 6.4 2.3"/>',
};
const media = window.matchMedia("(prefers-color-scheme: dark)");
const defaultPreference = { palette: "sumi", mode: "dark" };
let preference = { ...defaultPreference };
let language = "en";
let initialized = false;
let storageNoticeTimer;

function showStorageNotice(message) {
  let banner = document.querySelector(".study-storage-notice");
  if (!banner) {
    banner = document.createElement("div");
    banner.className = "study-storage-notice";
    banner.setAttribute("role", "status");
    banner.setAttribute("aria-live", "polite");
    const text = document.createElement("span");
    const close = document.createElement("button");
    close.type = "button";
    close.className = "study-storage-notice-close";
    close.setAttribute("aria-label", "Dismiss notice");
    close.textContent = "×";
    close.addEventListener("click", () => {
      banner.hidden = true;
    });
    banner.append(text, close);
    document.body.append(banner);
  }
  banner.firstElementChild.textContent = message;
  banner.hidden = false;
  clearTimeout(storageNoticeTimer);
  storageNoticeTimer = setTimeout(() => {
    banner.hidden = true;
  }, 8000);
}

function browserLanguage() {
  if (!languageSelectionEnabled) return "en";
  for (const candidate of navigator.languages || [navigator.language]) {
    const code = candidate.split("-")[0].toLowerCase();
    if (Object.hasOwn(interfaceLanguages, code)) return code;
  }
  return "en";
}

function renderLanguage() {
  document.documentElement.dataset.interfaceLanguage = language;
  const picker = document.querySelector(".study-language");
  if (picker) {
    const summary = picker.querySelector("summary");
    const label = `${languageLabels[language]}: ${interfaceLanguages[language]}`;
    summary.lang = language;
    summary.setAttribute("aria-label", label);
    summary.title = label;
    setHTML(summary, flagIcon(language));
    const group = picker.querySelector("[role=group]");
    group.lang = language;
    group.setAttribute("aria-label", languageLabels[language]);
    for (const button of picker.querySelectorAll("[data-language]")) {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    }
  }
  document.dispatchEvent(new CustomEvent("nihon:language-change", { detail: language }));
}

function flagIcon(code) {
  return `<svg class="study-language-flag" viewBox="0 0 24 16" aria-hidden="true">${languageFlags[code]}</svg>`;
}

export function setInterfaceLanguage(value) {
  if (!Object.hasOwn(interfaceLanguages, value)) throw new Error("Unknown interface language.");
  if (!languageSelectionEnabled) throw new Error("Interface language selection is disabled.");
  language = value;
  renderLanguage();
  try {
    localStorage.setItem(languageKey, language);
  } catch (error) {
    console.warn("Could not save interface language preference.", error);
    showStorageNotice(
      translateInterface("This language preference could not be saved. It may not carry over to your other tools."),
    );
  }
}

function render() {
  const root = document.documentElement;
  const mode = preference.mode === "system" ? (media.matches ? "dark" : "light") : preference.mode;
  root.dataset.colorTheme = preference.palette;
  root.dataset.theme = mode;
  const toggle = document.querySelector("#themeButton, #themeCycleBtn");
  if (toggle) {
    toggle.dataset.mode = mode;
    toggle.setAttribute("aria-pressed", String(mode === "dark"));
    toggle.setAttribute("aria-label", `Switch to ${mode === "dark" ? "light" : "dark"} mode`);
    toggle.title = toggle.getAttribute("aria-label");
  }
  const selector = document.getElementById("colorThemeSelect");
  if (selector) selector.value = preference.palette;
  for (const button of document.querySelectorAll("[data-palette]"))
    button.setAttribute("aria-pressed", String(button.dataset.palette === preference.palette));
  const appearance = document.getElementById("setting-appearance");
  if (appearance) appearance.value = preference.mode;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = getComputedStyle(root).getPropertyValue("--page").trim();
}

async function persistSharedSettingsFromAppearance() {
  if (!getCloudSyncState().signedIn) return;
  const existing = (await getSavedToolSettingsRecord("shared")) || {};
  await saveToolSettingsRecord("shared", { ...existing, ...preference });
}

export function setAppearance(update, { persistCache = true, fromSync = false } = {}) {
  if (update.palette && !(update.palette in colorThemes)) throw new Error("Unknown color theme.");
  if (update.mode && !["system", "light", "dark"].includes(update.mode)) throw new Error("Unknown appearance mode.");
  preference = { ...preference, ...update };
  render();
  if (persistCache && getCloudSyncState().signedIn) {
    try {
      localStorage.setItem(key, JSON.stringify(preference));
    } catch (error) {
      console.warn("Could not cache appearance preferences.", error);
    }
    if (!fromSync) {
      void persistSharedSettingsFromAppearance();
    }
  } else if (persistCache && !fromSync) {
    writeGuestSettings("shared", { ...readGuestSettings("shared"), ...preference });
  }
}

export function getAppearance() {
  return { ...preference };
}

async function syncSavedSharedAppearance(reset = false) {
  if (!getCloudSyncState().signedIn) {
    try {
      localStorage.removeItem(key);
    } catch {}
    const saved = readGuestSettings("shared");
    const next = reset ? { ...defaultPreference } : {};
    if (typeof saved?.palette === "string" && saved.palette in colorThemes) next.palette = saved.palette;
    if (typeof saved?.mode === "string" && ["system", "light", "dark"].includes(saved.mode)) next.mode = saved.mode;
    if (Object.keys(next).length) setAppearance(next, { persistCache: false, fromSync: true });
    return;
  }
  const saved = await getSavedToolSettingsRecord("shared");
  if (!getCloudSyncState().signedIn) return;
  const next = reset ? { ...defaultPreference } : {};
  if (typeof saved?.palette === "string" && saved.palette in colorThemes) next.palette = saved.palette;
  if (typeof saved?.mode === "string" && ["system", "light", "dark"].includes(saved.mode)) next.mode = saved.mode;
  if (Object.keys(next).length > 0) {
    setAppearance(next, { persistCache: true, fromSync: true });
  }
}

export function initializeAppearance() {
  if (initialized) return;
  initialized = true;
  // Reset any legacy logged-out appearance storage unless a signed-in session restores it.
  preference = { ...defaultPreference };
  try {
    const savedLanguage = languageSelectionEnabled ? localStorage.getItem(languageKey) : null;
    language = Object.hasOwn(interfaceLanguages, savedLanguage) ? savedLanguage : browserLanguage();
  } catch (error) {
    console.warn("Could not restore interface language preference.", error);
    language = browserLanguage();
  }
  media.addEventListener("change", render);
  window.addEventListener("storage", (event) => {
    if (!getCloudSyncState().signedIn && event.key === "nihon:guest-settings:shared") {
      void syncSavedSharedAppearance();
    }
    if (languageSelectionEnabled && (event.key === languageKey || event.key === null)) {
      try {
        language = Object.hasOwn(interfaceLanguages, event.newValue) ? event.newValue : browserLanguage();
        renderLanguage();
      } catch (error) {
        console.warn("Could not synchronize interface language preference.", error);
      }
    }
  });
  subscribeStudyStore(({ tools, source }) => {
    if (source !== "local" && tools.includes("shared")) {
      void syncSavedSharedAppearance();
    }
  });
  let signedIn = getCloudSyncState().signedIn;
  subscribeCloudSync((state) => {
    if (state.signedIn === signedIn) return;
    signedIn = state.signedIn;
    void syncSavedSharedAppearance(true);
  });
  render();
  renderLanguage();
}

function bindPicker(picker, optionSelector, onSelect) {
  const summary = picker.querySelector("summary");
  function close() {
    picker.open = false;
    summary.focus();
  }
  picker.addEventListener("click", (event) => {
    const option = event.target.closest(optionSelector);
    if (!option) return;
    onSelect(option);
    close();
  });
  document.addEventListener("click", (event) => {
    if (!picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && picker.open) close();
  });
}

const googleBadgeIcon =
  '<svg class="study-sync-google-icon" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"/><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.83.86-3.04.86-2.34 0-4.33-1.58-5.04-3.71H.96v2.33A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.96 10.71A5.41 5.41 0 0 1 3.68 9c0-.59.1-1.17.28-1.71V4.96H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.04l3-2.33z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.59C13.46.89 11.43 0 9 0A9 9 0 0 0 .96 4.96l3 2.33C4.67 5.16 6.66 3.58 9 3.58z"/></svg>';
const syncCloudIcon =
  '<svg class="study-sync-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.3 8.1a4 4 0 0 1-.8 10.9Z"/><path d="m9.5 13.5 2.5-2.5 2.5 2.5"/><path d="M12 11v5"/></svg>';

function createSyncPicker() {
  const picker = document.createElement("details");
  picker.className = "study-sync";
  picker.dataset.syncState = "signed-out";
  setHTML(
    picker,
    `<summary data-i18n-attr aria-label="Save progress with Google" title="Save progress with Google"><span class="study-sync-knob" aria-hidden="true">${syncCloudIcon}</span><span class="study-sync-dot" aria-hidden="true"></span></summary>
    <div class="study-sync-panel" data-i18n-scope>
      <strong class="study-sync-heading">Save your progress</strong>
      <p class="study-sync-account" hidden></p>
      <p class="study-sync-copy">Without signing in, settings are saved on this device; words and study progress last only while you stay on the page. Sign in with Google to sync your settings and progress to your own Google Drive. Guest and account settings remain separate.</p>
      <p class="study-sync-privacy">Signing in uses an encrypted session cookie and accesses only NihongoToolkit's app-data folder. <a href="/data-sources#privacy">Cookie &amp; cloud details</a></p>
      <p class="study-sync-counts" hidden></p>
      <p class="study-sync-error" role="alert" hidden></p>
      <button type="button" class="study-sync-action study-sync-signin" id="googleSignInButton">${googleBadgeIcon}<span>Sign in with Google</span></button>
      <button type="button" class="study-sync-action study-sync-signout" id="googleSignOutButton" hidden>Sign out</button>
    </div>`,
  );

  const summary = picker.querySelector("summary");
  const knob = picker.querySelector(".study-sync-knob");
  const heading = picker.querySelector(".study-sync-heading");
  const account = picker.querySelector(".study-sync-account");
  const copy = picker.querySelector(".study-sync-copy");
  const counts = picker.querySelector(".study-sync-counts");
  const errorEl = picker.querySelector(".study-sync-error");
  const signInBtn = picker.querySelector("#googleSignInButton");
  const signOutBtn = picker.querySelector("#googleSignOutButton");

  function closePicker() {
    picker.open = false;
    summary.focus();
  }

  document.addEventListener("click", (event) => {
    if (event.target instanceof Node && !picker.contains(event.target)) picker.open = false;
  });
  picker.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && picker.open) closePicker();
  });

  signInBtn.addEventListener("click", () => {
    startGoogleSignIn();
  });

  signOutBtn.addEventListener("click", async () => {
    signOutBtn.disabled = true;
    try {
      try {
        localStorage.removeItem(key);
      } catch {}
      await signOutGoogleSync();
      picker.open = false;
    } finally {
      signOutBtn.disabled = false;
    }
  });

  let shownInitialError = "";
  const applySnapshot = (snapshot) => {
    const { signedIn, user, status, errorMessage, summary: progressSummary } = snapshot;
    picker.dataset.syncState = signedIn ? status || "synced" : "signed-out";

    if (signedIn) {
      const displayIdentity = user?.email || user?.name || "Google account";
      const initial = (user?.name || user?.email || "G").trim().charAt(0).toUpperCase();
      setHTML(knob, `<span class="study-sync-initial">${escapeHTML(initial)}</span>`);
      const label =
        status === "syncing"
          ? "Syncing progress with Google Drive"
          : status === "error"
            ? "Cloud sync paused — click for details"
            : "Cloud sync active";
      summary.setAttribute("aria-label", translateInterface(label));
      summary.title = `${translateInterface(label)} (${displayIdentity})`;
      heading.textContent = translateInterface(
        status === "syncing"
          ? "Syncing progress…"
          : status === "offline"
            ? "Offline — saved in browser"
            : "Cloud sync active",
      );
      account.textContent = displayIdentity;
      account.hidden = false;
      copy.textContent = translateInterface(
        "Your saved words, missed terms, and preferred settings sync automatically to your Google Drive app folder.",
      );
      signInBtn.hidden = true;
      signOutBtn.hidden = false;
    } else {
      setHTML(knob, syncCloudIcon);
      const label = translateInterface("Save progress with Google");
      summary.setAttribute("aria-label", label);
      summary.title = label;
      heading.textContent = translateInterface("Save your progress");
      account.textContent = "";
      account.hidden = true;
      copy.textContent = translateInterface(
        "Without signing in, settings are saved on this device; words and study progress last only while you stay on the page. Sign in with Google to sync your settings and progress to your own Google Drive. Guest and account settings remain separate.",
      );
      signInBtn.hidden = false;
      signOutBtn.hidden = true;
    }

    const total = progressSummary?.totalCount || 0;
    if (total > 0) {
      counts.hidden = false;
      counts.textContent = signedIn
        ? total === 1
          ? translateInterface("1 study item synced")
          : translateInterface(`${total} study items synced`)
        : total === 1
          ? translateInterface("1 study item in this session")
          : translateInterface(`${total} study items in this session`);
    } else {
      counts.hidden = true;
      counts.textContent = "";
    }

    if (errorMessage) {
      errorEl.hidden = false;
      errorEl.textContent = translateInterface(errorMessage);
      if (errorMessage !== shownInitialError) {
        shownInitialError = errorMessage;
        showStorageNotice(translateInterface(errorMessage));
      }
    } else {
      errorEl.hidden = true;
      errorEl.textContent = "";
    }
  };

  subscribeCloudSync(applySnapshot);
  document.addEventListener("nihon:language-change", () => {
    void initializeCloudSync().then(() => {
      // Re-apply localized labels when interface language changes.
      const unsubscribe = subscribeCloudSync((snap) => applySnapshot(snap));
      unsubscribe();
    });
  });
  void initializeCloudSync().then(() => syncSavedSharedAppearance());
  return picker;
}

export function mountAppearance(header, toggle) {
  initializeAppearance();
  const navigation = document.querySelector(".navigation");
  if (navigation) header.prepend(navigation);
  const controls = document.createElement("div");
  controls.className = "study-appearance";
  if (languageSelectionEnabled) {
    const languagePicker = document.createElement("details");
    languagePicker.className = "study-language";
    setHTML(
      languagePicker,
      `<summary></summary><div class="study-language-options" role="group">${Object.entries(interfaceLanguages)
        .map(
          ([code, name]) =>
            `<button type="button" data-language="${code}" lang="${code}" aria-label="${name}" title="${name}">${flagIcon(code)}</button>`,
        )
        .join("")}</div>`,
    );
    bindPicker(languagePicker, "[data-language]", (option) => setInterfaceLanguage(option.dataset.language));
    controls.append(languagePicker);
  }
  controls.append(createSyncPicker());
  const label = document.createElement("details");
  label.className = "study-palette";
  setHTML(
    label,
    `<summary aria-label="Appearance" title="Appearance"><span class="study-palette-dot" aria-hidden="true"></span></summary>
    <select id="colorThemeSelect" aria-label="Color theme" hidden>${Object.entries(colorThemes)
      .map(([value, name]) => `<option value="${value}">${name}</option>`)
      .join("")}</select>
    <div class="study-palette-panel"><div class="study-palette-options" role="group" aria-label="Color theme">${Object.entries(
      colorThemes,
    )
      .map(
        ([value, name]) =>
          `<button type="button" data-palette="${value}" aria-label="${name}" title="${name}" aria-pressed="false"><span class="study-palette-dot" aria-hidden="true"></span></button>`,
      )
      .join("")}</div></div>`,
  );
  label.querySelector("select").addEventListener("change", (event) => setAppearance({ palette: event.target.value }));
  bindPicker(label, "[data-palette]", (option) => setAppearance({ palette: option.dataset.palette }));
  controls.append(label);
  if (toggle) {
    toggle.classList.add("study-theme");
    setHTML(toggle, '<span class="theme-switch-knob" aria-hidden="true"></span>');
    toggle.addEventListener("click", () => {
      setAppearance({ mode: document.documentElement.dataset.theme === "dark" ? "light" : "dark" });
      label.open = false;
      label.querySelector("summary").focus();
    });
    label.querySelector(".study-palette-panel").append(toggle);
  }
  controls.append(createSupportButton());
  header.append(controls);
  render();
  renderLanguage();
  mountAnalyticsConsent();
}
