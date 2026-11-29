import { getAppearance } from "./appearance.js";
import { getCloudSyncState, initializeCloudSync } from "./cloud-sync.js";
import { confirmAction } from "./confirm-dialog.js";
import { legacyRoutes, pageFile } from "./routes.js";
import { getStudyPreferences } from "./study-controls.js";
import {
  clearToolSettingsRecord,
  getSavedToolSettingsRecord,
  saveToolSettingsRecord,
  subscribeStudyStore,
} from "./study-store.js";

const EXCLUDED_SELECT_IDS = new Set([
  "colorThemeSelect",
  "manualType",
  "answerChoice",
  "counter-table",
  "catalogue-group",
]);
const EXCLUDED_INPUT_IDS = new Set([
  "wordInput",
  "answerInput",
  "query",
  "lookupInput",
  "manualWord",
  "manualReading",
  "guideQuery",
]);

function currentToolSlug() {
  const file = pageFile(location.pathname);
  const canonical = legacyRoutes[file] || file;
  return canonical.replace(/\.html$/, "") || "index";
}

function settingsControls() {
  return [
    ...document.querySelectorAll(
      'select[id], input[type="checkbox"][id], input[type="number"][id], input[type="hidden"][id="setting-mode"]',
    ),
  ].filter((node) => {
    if (!node.id) return false;
    if (node.tagName === "SELECT" && EXCLUDED_SELECT_IDS.has(node.id)) return false;
    if (EXCLUDED_INPUT_IDS.has(node.id)) return false;
    if (node.closest(".game-export-dialog, .study-confirm-dialog, .study-help-dialog")) return false;
    return true;
  });
}

function capturePageSettings() {
  /** @type {Record<string, boolean | string | number>} */
  const controls = {};
  for (const node of settingsControls()) {
    if (node.type === "checkbox") {
      controls[node.id] = Boolean(node.checked);
    } else if (node.type === "number") {
      if (node.value !== "" && Number.isFinite(node.valueAsNumber) && (!node.checkValidity || node.checkValidity())) {
        controls[node.id] = node.valueAsNumber;
      }
    } else {
      controls[node.id] = String(node.value);
    }
  }
  const activePill = document.querySelector(
    '#modePills button[aria-pressed="true"][data-mode], .cw-mode-pills button[aria-pressed="true"][data-mode]',
  );
  if (activePill?.dataset.mode) {
    controls.__modePill = activePill.dataset.mode;
  }
  return { controls };
}

let restoringSettings = false;
let initialRestoreCompleted = false;
let userChangedPageSettings = false;
/** @type {ReturnType<typeof setTimeout> | null} */
let autoSaveTimer = null;

function applyPageSettings(saved) {
  if (!saved || typeof saved !== "object") return;
  const controls = saved.controls && typeof saved.controls === "object" ? saved.controls : null;
  if (!controls) return;

  restoringSettings = true;
  try {
    if (typeof controls.__modePill === "string") {
      const pill = document.querySelector(
        `#modePills [data-mode="${CSS.escape(controls.__modePill)}"], .cw-mode-pills [data-mode="${CSS.escape(controls.__modePill)}"]`,
      );
      if (pill && pill.getAttribute("aria-pressed") !== "true") {
        pill.click();
      }
    }

    for (const [id, rawValue] of Object.entries(controls)) {
      if (id === "__modePill") continue;
      const node = document.getElementById(id);
      if (!node) continue;
      if (node.type === "checkbox") {
        if (typeof rawValue !== "boolean" || node.checked === rawValue) continue;
        node.checked = rawValue;
        node.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (node instanceof HTMLInputElement && node.type === "number") {
        const num = Number(rawValue);
        if (!Number.isInteger(num)) continue;
        if (node.min !== "" && num < Number(node.min)) continue;
        if (node.max !== "" && num > Number(node.max)) continue;
        if (node.value === String(num)) continue;
        node.value = String(num);
        node.dispatchEvent(new Event("input", { bubbles: true }));
        node.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (node.tagName === "SELECT") {
        const strValue = String(rawValue);
        const hasOption = [...node.options].some((opt) => opt.value === strValue);
        if (!hasOption) {
          if (node.dataset.list || node.dataset.levelChoices || node.dataset.chips || node.chipsApi) {
            node.add(new Option(strValue, strValue));
          } else {
            continue;
          }
        }
        if (node.value === strValue) {
          node.chipsApi?.sync();
          continue;
        }
        node.value = strValue;
        node.chipsApi?.sync();
        node.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (node.type === "hidden" && typeof rawValue === "string") {
        const modeBtn = document.querySelector(`#modePills [data-mode="${CSS.escape(rawValue)}"]`);
        if (modeBtn) modeBtn.click();
      }
    }
  } finally {
    restoringSettings = false;
  }
}

async function restoreSavedToolSettings() {
  if (!getCloudSyncState().signedIn) return;
  const slug = currentToolSlug();
  const saved = await getSavedToolSettingsRecord(slug);
  if (saved) applyPageSettings(saved);
}

function scheduleAutoSaveSettings() {
  if (restoringSettings) return;
  userChangedPageSettings = true;
  if (!initialRestoreCompleted || !getCloudSyncState().signedIn) return;
  if (autoSaveTimer) clearTimeout(autoSaveTimer);
  autoSaveTimer = setTimeout(() => {
    autoSaveTimer = null;
    if (!getCloudSyncState().signedIn) return;
    const controls = settingsControls();
    if (!controls.length) return;
    const invalid = controls.find(
      (node) => node instanceof HTMLInputElement && node.type === "number" && !node.disabled && !node.checkValidity(),
    );
    if (invalid) return;
    void saveToolSettingsRecord(currentToolSlug(), capturePageSettings());
  }, 150);
}

document.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  if (target.closest(".game-export-dialog, .study-confirm-dialog, .study-help-dialog, .study-appearance")) return;
  if (settingsControls().includes(target)) {
    scheduleAutoSaveSettings();
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || target.type !== "number") return;
  if (settingsControls().includes(target) && target.checkValidity()) {
    scheduleAutoSaveSettings();
  }
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;
  if (target.closest("#modePills [data-mode], .cw-mode-pills [data-mode]")) {
    scheduleAutoSaveSettings();
  }
});

document.addEventListener("nihon:before-google-signin", () => {
  if (!userChangedPageSettings) return;
  const controls = settingsControls();
  if (controls.length > 0) {
    void saveToolSettingsRecord(currentToolSlug(), capturePageSettings());
  }
  void saveToolSettingsRecord("shared", { ...getAppearance(), ...getStudyPreferences() });
});

async function reset() {
  if (!(await confirmAction("Reset every setting on this page to its default value?", { confirmLabel: "Reset" })))
    return;
  if (getCloudSyncState().signedIn) {
    await clearToolSettingsRecord(currentToolSlug());
  }
  location.reload();
}

function attach(panel) {
  if (panel.querySelector(".reset-defaults, .reset-defaults-button")) return;
  const slot = panel.querySelector("[data-reset-slot]");
  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "button reset-defaults-button";
  resetBtn.textContent = "Reset to defaults";
  resetBtn.addEventListener("click", reset);

  if (slot) {
    if (slot.dataset.resetSlot !== "button") {
      slot.classList.add("reset-defaults", "reset-defaults-inline");
    }
    slot.append(resetBtn);
    return;
  }
  const row = document.createElement("div");
  row.className = "reset-defaults";
  row.dataset.i18nScope = "";
  row.append(resetBtn);
  panel.append(row);
}

const scan = () =>
  document.querySelectorAll("details#settingsPanel, details#settingsDrawer, details#settings").forEach(attach);
new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
scan();

subscribeStudyStore(({ tools, source }) => {
  if (source !== "local" && tools.includes(currentToolSlug())) {
    void restoreSavedToolSettings();
  }
});

void initializeCloudSync().then(async () => {
  await restoreSavedToolSettings();
  initialRestoreCompleted = true;
});
