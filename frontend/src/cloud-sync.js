// @ts-check

import { API_BASE } from "./api.js";
import {
  applyRemoteStudyItems,
  clearAllStudyStorage,
  getAllRawStudyRecords,
  getEphemeralSessionRecords,
  getStudyMeta,
  getStudyProgressSummary,
  setStudyMeta,
  setStudyPersistenceActive,
  subscribeStudyStore,
} from "./study-store.js";

const PENDING_LOGIN_ITEMS_KEY = "nihon:pending-login-items";

const DRIVE_ORIGIN =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_GOOGLE_DRIVE_API_ORIGIN) || "https://www.googleapis.com";
const DRIVE_FILES_URL = `${DRIVE_ORIGIN}/drive/v3/files`;
const DRIVE_UPLOAD_URL = `${DRIVE_ORIGIN}/upload/drive/v3/files`;
const SYNC_FILENAME = "nihon-study-sync-v1.json.gz";

const AUTH_META_KEY = "sync_auth";
const SYNC_STATE_META_KEY = "sync_state";
const DEBOUNCE_SYNC_MS = 2500;
const REFRESH_BUFFER_MS = 90_000;

/**
 * @typedef {{
 *   signedIn: boolean,
 *   user: { email: string, name: string, picture: string } | null,
 *   status: "idle" | "syncing" | "synced" | "offline" | "error",
 *   lastSyncedAt: number | null,
 *   errorMessage: string,
 *   summary: { totalCount: number, savedCount: number, missedCount: number, byTool: Record<string, number> }
 * }} CloudSyncState
 */

/** @type {{ sealedSession: string, user: { email: string, name: string, picture: string } } | null} */
let persistedAuth = null;
let memoryAccessToken = "";
let memoryAccessExpiresAt = 0;
/** @type {ReturnType<typeof setTimeout> | null} */
let refreshTimer = null;
/** @type {ReturnType<typeof setTimeout> | null} */
let debounceTimer = null;
/** @type {Promise<string> | null} */
let inflightTokenPromise = null;
/** @type {Promise<boolean> | null} */
let inflightSyncPromise = null;
let syncQueuedAfterInflight = false;
let initialized = false;
/** @type {Promise<void> | null} */
let initPromise = null;

/** @type {CloudSyncState} */
let state = {
  signedIn: false,
  user: null,
  status: "idle",
  lastSyncedAt: null,
  errorMessage: "",
  summary: { totalCount: 0, savedCount: 0, missedCount: 0, byTool: {} },
};

/** @type {Set<(snapshot: CloudSyncState) => void>} */
const stateListeners = new Set();

const authChannel =
  typeof window !== "undefined" && typeof BroadcastChannel === "function"
    ? new BroadcastChannel("nihon-cloud-sync-v1")
    : null;

/**
 * @param {string} value
 */
function decodeBase64UrlText(value) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

/**
 * @param {string} code
 */
function friendlyOAuthError(code) {
  switch (code) {
    case "unconfigured":
      return "Google sign-in is not configured on this server yet. Your progress is still saved in this browser.";
    case "cancelled":
      return "Google sign-in was canceled. Your progress remains saved in this browser.";
    case "missing_drive_scope":
      return "Google Drive app-data access is required to sync progress. Sign in again and grant Drive permission.";
    case "expired_state":
    case "invalid_state":
      return "Your sign-in link expired. Try signing in with Google again.";
    default:
      return "Could not complete Google sign-in right now. Your progress remains saved in this browser.";
  }
}

function emitState() {
  const snapshot = getCloudSyncState();
  for (const listener of stateListeners) {
    try {
      listener(snapshot);
    } catch (error) {
      console.warn("Cloud sync state listener failed.", error);
    }
  }
  if (typeof document !== "undefined" && typeof CustomEvent === "function") {
    document.dispatchEvent(new CustomEvent("nihon:cloud-sync-state", { detail: snapshot }));
  }
}

/**
 * @param {Partial<CloudSyncState>} patch
 */
function updateState(patch) {
  state = { ...state, ...patch };
  emitState();
}

async function refreshSummary() {
  try {
    const summary = await getStudyProgressSummary();
    updateState({ summary });
  } catch (error) {
    console.warn("Could not read local study summary.", error);
  }
}

/**
 * @returns {CloudSyncState}
 */
export function getCloudSyncState() {
  return {
    ...state,
    user: state.user ? { ...state.user } : null,
    summary: { ...state.summary, byTool: { ...state.summary.byTool } },
  };
}

/**
 * @param {(snapshot: CloudSyncState) => void} listener
 */
export function subscribeCloudSync(listener) {
  stateListeners.add(listener);
  listener(getCloudSyncState());
  return () => {
    stateListeners.delete(listener);
  };
}

function scheduleProactiveRefresh() {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  if (!persistedAuth || !memoryAccessExpiresAt) return;
  const delay = Math.max(15_000, memoryAccessExpiresAt - Date.now() - REFRESH_BUFFER_MS);
  refreshTimer = setTimeout(() => {
    refreshTimer = null;
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    void ensureAccessToken().catch(() => {});
  }, delay);
}

/**
 * Consume `#nihon_sync=...` or `#nihon_sync_error=...` from OAuth callback redirect and clean URL.
 */
async function consumeLocationAuthFragment() {
  if (typeof window === "undefined" || !window.location.hash) return null;
  const rawHash = window.location.hash.slice(1);
  if (!rawHash.startsWith("nihon_sync=") && !rawHash.startsWith("nihon_sync_error=")) return null;

  const cleanUrl = `${window.location.pathname}${window.location.search}`;
  try {
    window.history.replaceState(window.history.state, "", cleanUrl);
  } catch {}

  let pendingLoginItems = [];
  try {
    const rawPending = sessionStorage.getItem(PENDING_LOGIN_ITEMS_KEY);
    sessionStorage.removeItem(PENDING_LOGIN_ITEMS_KEY);
    if (rawPending) {
      const parsedPending = JSON.parse(rawPending);
      if (
        Array.isArray(parsedPending?.items) &&
        typeof parsedPending.savedAt === "number" &&
        Date.now() - parsedPending.savedAt < 10 * 60 * 1000
      ) {
        pendingLoginItems = parsedPending.items;
      }
    }
  } catch {}

  if (rawHash.startsWith("nihon_sync_error=")) {
    const errorCode = decodeURIComponent(rawHash.slice("nihon_sync_error=".length));
    return { errorMessage: friendlyOAuthError(errorCode) };
  }

  try {
    const encoded = rawHash.slice("nihon_sync=".length);
    const parsed = JSON.parse(decodeBase64UrlText(encoded));
    if (typeof parsed?.sealedSession !== "string" || !parsed.sealedSession) {
      throw new Error("Missing session payload.");
    }
    const user = {
      email: typeof parsed.user?.email === "string" ? parsed.user.email : "",
      name: typeof parsed.user?.name === "string" ? parsed.user.name : "",
      picture: typeof parsed.user?.picture === "string" ? parsed.user.picture : "",
    };
    persistedAuth = { sealedSession: parsed.sealedSession, user };
    setStudyPersistenceActive(true);
    await setStudyMeta(AUTH_META_KEY, persistedAuth);
    if (pendingLoginItems.length > 0) {
      await applyRemoteStudyItems(pendingLoginItems);
      const prevSync = (await getStudyMeta(SYNC_STATE_META_KEY)) || {};
      await setStudyMeta(SYNC_STATE_META_KEY, { ...prevSync, dirty: true });
    }
    if (typeof parsed.accessToken === "string" && parsed.accessToken) {
      const expiresIn = typeof parsed.expiresIn === "number" && parsed.expiresIn > 0 ? parsed.expiresIn : 3599;
      memoryAccessToken = parsed.accessToken;
      memoryAccessExpiresAt = Date.now() + expiresIn * 1000;
      scheduleProactiveRefresh();
    }
    authChannel?.postMessage({ type: "auth-changed" });
    return { loggedInJustNow: true };
  } catch (error) {
    console.warn("Could not process Google login handoff.", error);
    return { errorMessage: friendlyOAuthError("oauth_failed") };
  }
}

/**
 * Silently obtain or refresh a Google Drive `access_token` via the Worker's encrypted refresh session.
 * Never prompts the user unless the refresh token was explicitly revoked in their Google account.
 *
 * @param {{ forceRefresh?: boolean }} [options]
 */
export async function ensureAccessToken({ forceRefresh = false } = {}) {
  if (!persistedAuth) throw new Error("Not signed in.");
  if (!forceRefresh && memoryAccessToken && Date.now() < memoryAccessExpiresAt - REFRESH_BUFFER_MS) {
    return memoryAccessToken;
  }
  if (inflightTokenPromise) return inflightTokenPromise;

  inflightTokenPromise = (async () => {
    const headers = { Accept: "application/json" };
    if (persistedAuth?.sealedSession) {
      headers.Authorization = `Bearer ${persistedAuth.sealedSession}`;
    }
    const response = await fetch(`${API_BASE}/api/auth/google/token`, {
      method: "POST",
      credentials: "include",
      headers,
    });
    if (!response.ok) {
      let payload = null;
      try {
        payload = await response.json();
      } catch {}
      if (response.status === 401 && payload?.code === "reauth_required") {
        memoryAccessToken = "";
        memoryAccessExpiresAt = 0;
        persistedAuth = null;
        setStudyPersistenceActive(false);
        await clearAllStudyStorage({ notify: true });
        authChannel?.postMessage({ type: "auth-changed" });
        updateState({
          signedIn: false,
          user: null,
          status: "error",
          errorMessage: "Your Google session expired. Sign in again to resume cloud sync.",
        });
      }
      throw new Error(payload?.error || "Could not refresh Google sync session.");
    }
    const payload = await response.json();
    if (typeof payload?.accessToken !== "string" || !payload.accessToken) {
      throw new Error("Invalid token response.");
    }
    const expiresIn = typeof payload.expiresIn === "number" && payload.expiresIn > 0 ? payload.expiresIn : 3599;
    memoryAccessToken = payload.accessToken;
    memoryAccessExpiresAt = Date.now() + expiresIn * 1000;
    if (persistedAuth) {
      const nextUser = payload.user?.email ? payload.user : persistedAuth.user;
      const nextSealed =
        typeof payload.sealedSession === "string" && payload.sealedSession
          ? payload.sealedSession
          : persistedAuth.sealedSession;
      if (nextSealed !== persistedAuth.sealedSession || nextUser.email !== persistedAuth.user.email) {
        persistedAuth = { sealedSession: nextSealed, user: nextUser };
        await setStudyMeta(AUTH_META_KEY, persistedAuth);
      }
      updateState({ signedIn: true, user: persistedAuth.user });
    }
    scheduleProactiveRefresh();
    return memoryAccessToken;
  })().finally(() => {
    inflightTokenPromise = null;
  });

  return inflightTokenPromise;
}

/**
 * Compress JSON text with browser `CompressionStream("gzip")` when available.
 * @param {string} jsonText
 * @returns {Promise<{ bytes: Uint8Array, contentType: string }>}
 */
async function encodeSyncPayload(jsonText) {
  const rawBytes = new TextEncoder().encode(jsonText);
  if (typeof CompressionStream === "function") {
    try {
      const stream = new Blob([rawBytes]).stream().pipeThrough(new CompressionStream("gzip"));
      const buffer = await new Response(stream).arrayBuffer();
      return { bytes: new Uint8Array(buffer), contentType: "application/gzip" };
    } catch {}
  }
  return { bytes: rawBytes, contentType: "application/json" };
}

/**
 * Decompress gzipped or plain JSON bytes from Google Drive.
 * @param {ArrayBuffer} buffer
 */
async function decodeSyncPayload(buffer) {
  const bytes = new Uint8Array(buffer);
  if (bytes.byteLength === 0) return { items: [] };
  if (bytes.byteLength >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b && typeof DecompressionStream === "function") {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    const text = await new Response(stream).text();
    return JSON.parse(text);
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

/**
 * Perform an authenticated fetch to Google Drive API, automatically refreshing on 401 once.
 * @param {string} url
 * @param {RequestInit} [init]
 */
async function driveFetch(url, init = {}) {
  let token = await ensureAccessToken();
  const makeRequest = (bearer) => {
    const headers = new Headers(init.headers || {});
    headers.set("Authorization", `Bearer ${bearer}`);
    return fetch(url, { ...init, headers });
  };
  let response = await makeRequest(token);
  if (response.status === 401 && persistedAuth) {
    token = await ensureAccessToken({ forceRefresh: true });
    response = await makeRequest(token);
  }
  return response;
}

async function listDriveSyncFiles() {
  const params = new URLSearchParams({
    spaces: "appDataFolder",
    q: `name = '${SYNC_FILENAME}' and trashed = false`,
    fields: "files(id,name,version,modifiedTime)",
    pageSize: "10",
  });
  const response = await driveFetch(`${DRIVE_FILES_URL}?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Drive list failed (${response.status})`);
  }
  const data = await response.json();
  return Array.isArray(data?.files) ? data.files : [];
}

/**
 * @param {string} fileId
 */
async function downloadDriveFile(fileId) {
  const response = await driveFetch(`${DRIVE_FILES_URL}/${encodeURIComponent(fileId)}?alt=media`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Drive download failed (${response.status})`);
  const buffer = await response.arrayBuffer();
  return decodeSyncPayload(buffer);
}

/**
 * @param {string | null} existingFileId
 * @param {Record<string, any>[]} items
 */
async function uploadDriveSyncFile(existingFileId, items) {
  const jsonText = JSON.stringify({
    version: 1,
    app: "nihongo-toolkit",
    exportedAt: Date.now(),
    items,
  });
  const { bytes, contentType } = await encodeSyncPayload(jsonText);

  if (existingFileId) {
    const patchUrl = `${DRIVE_UPLOAD_URL}/${encodeURIComponent(existingFileId)}?uploadType=media&fields=id,version,modifiedTime`;
    const patchRes = await driveFetch(patchUrl, {
      method: "PATCH",
      headers: { "Content-Type": contentType },
      body: new Blob([/** @type {any} */ (bytes)]),
    });
    if (patchRes.ok) {
      return patchRes.json();
    }
    if (patchRes.status !== 404) {
      throw new Error(`Drive update failed (${patchRes.status})`);
    }
  }

  const boundary = `nihon_sync_${crypto.randomUUID().replace(/-/g, "")}`;
  const metadata = JSON.stringify({
    name: SYNC_FILENAME,
    parents: ["appDataFolder"],
    mimeType: contentType,
  });
  const preamble = new TextEncoder().encode(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${metadata}\r\n--${boundary}\r\nContent-Type: ${contentType}\r\n\r\n`,
  );
  const epilogue = new TextEncoder().encode(`\r\n--${boundary}--`);
  const body = new Uint8Array(preamble.byteLength + bytes.byteLength + epilogue.byteLength);
  body.set(preamble, 0);
  body.set(bytes, preamble.byteLength);
  body.set(epilogue, preamble.byteLength + bytes.byteLength);

  const createRes = await driveFetch(`${DRIVE_UPLOAD_URL}?uploadType=multipart&fields=id,version,modifiedTime`, {
    method: "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body: new Blob([/** @type {any} */ (body)]),
  });
  if (!createRes.ok) {
    throw new Error(`Drive create failed (${createRes.status})`);
  }
  return createRes.json();
}

/**
 * @param {string} fileId
 */
async function deleteDuplicateDriveFile(fileId) {
  try {
    await driveFetch(`${DRIVE_FILES_URL}/${encodeURIComponent(fileId)}`, { method: "DELETE" });
  } catch {}
}

/**
 * Synchronize local IndexedDB study records with Google Drive `appDataFolder` automatically.
 */
export async function syncWithGoogleDrive() {
  if (!persistedAuth) return false;
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    updateState({ status: "offline", errorMessage: "" });
    return false;
  }
  if (inflightSyncPromise) {
    syncQueuedAfterInflight = true;
    return inflightSyncPromise;
  }

  inflightSyncPromise = (async () => {
    updateState({ status: "syncing", errorMessage: "" });
    try {
      const prevSyncMeta = (await getStudyMeta(SYNC_STATE_META_KEY)) || {};
      const files = await listDriveSyncFiles();

      /** @type {unknown[]} */
      let remoteItems = [];
      /** @type {string | null} */
      let primaryFileId = files[0]?.id || null;
      const duplicateIds = files
        .slice(1)
        .map((f) => f.id)
        .filter(Boolean);

      for (const file of files) {
        if (!file?.id) continue;
        const payload = await downloadDriveFile(file.id);
        if (Array.isArray(payload?.items)) {
          remoteItems = remoteItems.concat(payload.items);
        }
      }

      const mergeResult = await applyRemoteStudyItems(remoteItems);
      const shouldUpload =
        !primaryFileId || duplicateIds.length > 0 || Boolean(prevSyncMeta.dirty) || mergeResult.remoteNeedsPush;

      if (shouldUpload) {
        const localNow = await getAllRawStudyRecords();
        const finalSnapshot = applySnapshotOrder(localNow);
        const uploaded = await uploadDriveSyncFile(primaryFileId, finalSnapshot);
        primaryFileId = uploaded?.id || primaryFileId;
        for (const dupId of duplicateIds) {
          if (dupId !== primaryFileId) await deleteDuplicateDriveFile(dupId);
        }
      }

      const syncedAt = Date.now();
      await setStudyMeta(SYNC_STATE_META_KEY, {
        driveFileId: primaryFileId,
        lastSyncedAt: syncedAt,
        dirty: false,
      });
      await refreshSummary();
      updateState({
        signedIn: Boolean(persistedAuth),
        user: persistedAuth?.user || null,
        status: "synced",
        lastSyncedAt: syncedAt,
        errorMessage: "",
      });
      authChannel?.postMessage({ type: "sync-completed", lastSyncedAt: syncedAt });
      return true;
    } catch (error) {
      console.warn("Cloud sync failed.", error);
      if (!persistedAuth) return false;
      const offline = typeof navigator !== "undefined" && navigator.onLine === false;
      updateState({
        status: offline ? "offline" : "error",
        errorMessage: offline
          ? ""
          : "Could not sync with Google Drive right now. Your progress is safe in this browser and will sync automatically.",
      });
      return false;
    }
  })().finally(() => {
    inflightSyncPromise = null;
    if (syncQueuedAfterInflight && persistedAuth) {
      syncQueuedAfterInflight = false;
      scheduleDebouncedSync();
    }
  });

  return inflightSyncPromise;
}

/**
 * @param {Record<string, any>[]} records
 */
function applySnapshotOrder(records) {
  return [...records]
    .sort((a, b) => {
      if (a.active !== b.active) return a.active ? -1 : 1;
      return b.updatedAt - a.updatedAt;
    })
    .slice(0, 10000);
}

function scheduleDebouncedSync() {
  if (!persistedAuth) return;
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    debounceTimer = null;
    void syncWithGoogleDrive();
  }, DEBOUNCE_SYNC_MS);
}

/**
 * Start the Google OAuth login flow and return to the current page automatically.
 */
export function startGoogleSignIn() {
  if (typeof window === "undefined") return;
  try {
    document.dispatchEvent(new CustomEvent("nihon:before-google-signin"));
    const items = getEphemeralSessionRecords();
    if (items.length > 0) {
      sessionStorage.setItem(PENDING_LOGIN_ITEMS_KEY, JSON.stringify({ savedAt: Date.now(), items }));
    } else {
      sessionStorage.removeItem(PENDING_LOGIN_ITEMS_KEY);
    }
  } catch {}
  const returnUrl = new URL(window.location.href);
  returnUrl.hash = "";
  const loginUrl = new URL(`${API_BASE}/api/auth/google/login`);
  loginUrl.searchParams.set("return_to", returnUrl.toString());
  window.location.assign(loginUrl.toString());
}

/**
 * Sign out of Google Drive sync and clear local persisted study cache so guest mode is clean.
 */
export async function signOutGoogleSync() {
  if (debounceTimer) {
    clearTimeout(debounceTimer);
    debounceTimer = null;
  }
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  const previousSealed = persistedAuth?.sealedSession || "";
  persistedAuth = null;
  memoryAccessToken = "";
  memoryAccessExpiresAt = 0;
  setStudyPersistenceActive(false);
  await clearAllStudyStorage({ notify: true });
  updateState({
    signedIn: false,
    user: null,
    status: "idle",
    lastSyncedAt: null,
    errorMessage: "",
    summary: { totalCount: 0, savedCount: 0, missedCount: 0, byTool: {} },
  });
  authChannel?.postMessage({ type: "auth-changed" });

  try {
    const headers = { Accept: "application/json" };
    if (previousSealed) headers.Authorization = `Bearer ${previousSealed}`;
    await fetch(`${API_BASE}/api/auth/google/logout`, {
      method: "POST",
      credentials: "include",
      headers,
    });
  } catch {}
}

/**
 * Initialize local progress summary, OAuth callback handoff, and automatic background Drive sync.
 */
export function initializeCloudSync() {
  if (initialized && initPromise) return initPromise;
  initialized = true;

  initPromise = (async () => {
    const handoff = await consumeLocationAuthFragment();
    if (!persistedAuth) {
      const savedAuth = await getStudyMeta(AUTH_META_KEY);
      if (savedAuth && typeof savedAuth.sealedSession === "string" && savedAuth.sealedSession) {
        persistedAuth = savedAuth;
      }
    }
    setStudyPersistenceActive(Boolean(persistedAuth));
    if (!persistedAuth) {
      await clearAllStudyStorage({ notify: false });
    }
    const syncMeta = (await getStudyMeta(SYNC_STATE_META_KEY)) || {};
    const summary = await getStudyProgressSummary();

    updateState({
      signedIn: Boolean(persistedAuth),
      user: persistedAuth?.user || null,
      status: persistedAuth ? "idle" : "idle",
      lastSyncedAt: typeof syncMeta.lastSyncedAt === "number" ? syncMeta.lastSyncedAt : null,
      errorMessage: handoff?.errorMessage || "",
      summary,
    });

    subscribeStudyStore(({ source }) => {
      void refreshSummary();
      if (source === "local" && persistedAuth) {
        scheduleDebouncedSync();
      }
    });

    if (authChannel) {
      authChannel.addEventListener("message", async (event) => {
        const msg = event?.data;
        if (!msg) return;
        if (msg.type === "auth-changed") {
          const latest = await getStudyMeta(AUTH_META_KEY);
          persistedAuth = latest && typeof latest.sealedSession === "string" ? latest : null;
          setStudyPersistenceActive(Boolean(persistedAuth));
          if (!persistedAuth) {
            memoryAccessToken = "";
            memoryAccessExpiresAt = 0;
          }
          await refreshSummary();
          updateState({
            signedIn: Boolean(persistedAuth),
            user: persistedAuth?.user || null,
            status: persistedAuth ? "synced" : "idle",
            errorMessage: "",
          });
        } else if (msg.type === "sync-completed") {
          await refreshSummary();
          if (persistedAuth) {
            updateState({ status: "synced", lastSyncedAt: msg.lastSyncedAt || Date.now(), errorMessage: "" });
          }
        }
      });
    }

    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        if (persistedAuth) void syncWithGoogleDrive();
      });
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && persistedAuth) {
          void syncWithGoogleDrive();
        }
      });
    }

    if (persistedAuth) {
      void syncWithGoogleDrive();
    }
  })();

  return initPromise;
}
