// @ts-check

const DB_NAME = "nihon-study-v1";
const DB_VERSION = 1;
const ITEMS_STORE = "items";
const META_STORE = "meta";
export const TOMBSTONE_TTL_MS = 60 * 24 * 60 * 60 * 1000;
export const MAX_STUDY_ITEMS = 10000;

const VALID_BUCKETS = new Set(["saved", "missed", "known", "settings"]);
const VALID_TOOL_RE = /^[a-z0-9-]{2,40}$/;

/** @type {Promise<IDBDatabase | null> | null} */
let dbPromise = null;
let lastIssuedTimestamp = 0;
/** @type {boolean | null} */
let persistenceOverride = null;

/** In-memory stores used while signed out (ephemeral guest mode) or when IndexedDB is unavailable. */
const fallbackItems = new Map();
const fallbackMeta = new Map();

/** @type {Set<(detail: { tools: string[], source: "local" | "remote" | "tab" }) => void>} */
const listeners = new Set();

const channel =
  typeof window !== "undefined" && typeof BroadcastChannel === "function"
    ? new BroadcastChannel("nihon-study-store-v1")
    : null;

if (channel) {
  channel.addEventListener("message", (event) => {
    const data = event?.data;
    if (data?.type !== "study-updated" || !Array.isArray(data.tools)) return;
    notifyListeners(data.tools, "tab", false);
  });
}

/**
 * Monotonic millisecond timestamp so rapid sequential updates (including removals in tests)
 * always produce a strictly newer `updatedAt`.
 * @param {number} [minPrevious]
 */
export function nextStudyTimestamp(minPrevious = 0) {
  const candidate = Math.max(Date.now(), lastIssuedTimestamp + 1, minPrevious + 1);
  lastIssuedTimestamp = candidate;
  return candidate;
}

/**
 * @param {string[]} tools
 * @param {"local" | "remote" | "tab"} source
 * @param {boolean} [broadcast]
 */
function notifyListeners(tools, source, broadcast = true) {
  const uniqueTools = [...new Set(tools.filter(Boolean))];
  if (broadcast && channel && uniqueTools.length > 0) {
    try {
      channel.postMessage({ type: "study-updated", tools: uniqueTools, source });
    } catch {}
  }
  for (const listener of listeners) {
    try {
      listener({ tools: uniqueTools, source });
    } catch (error) {
      console.warn("Study store listener failed.", error);
    }
  }
  if (typeof document !== "undefined" && typeof CustomEvent === "function") {
    document.dispatchEvent(new CustomEvent("nihon:study-store-change", { detail: { tools: uniqueTools, source } }));
  }
}

/**
 * @param {(detail: { tools: string[], source: "local" | "remote" | "tab" }) => void} callback
 */
export function subscribeStudyStore(callback) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function openStudyDb() {
  if (typeof indexedDB === "undefined" || !indexedDB) return Promise.resolve(null);
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(ITEMS_STORE)) {
          const store = db.createObjectStore(ITEMS_STORE, { keyPath: "id" });
          store.createIndex("by_tool", "tool", { unique: false });
          store.createIndex("by_updated", "updatedAt", { unique: false });
        }
        if (!db.objectStoreNames.contains(META_STORE)) {
          db.createObjectStore(META_STORE, { keyPath: "key" });
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };
      request.onerror = () => {
        console.warn("Could not open IndexedDB study store; using in-memory fallback.", request.error);
        dbPromise = null;
        resolve(null);
      };
      request.onblocked = () => {
        resolve(null);
      };
    } catch (error) {
      console.warn("IndexedDB unavailable; using in-memory fallback.", error);
      dbPromise = null;
      resolve(null);
    }
  });
  return dbPromise;
}

/**
 * @param {string} tool
 * @param {"saved" | "missed" | "known"} bucket
 * @param {string} itemKey
 */
export function makeStudyItemId(tool, bucket, itemKey) {
  return `${tool}:${bucket}:${itemKey}`;
}

/**
 * @param {any} raw
 * @returns {Record<string, any> | null}
 */
export function normalizeStudyRecord(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const tool = typeof raw.tool === "string" ? raw.tool.trim() : "";
  const bucket = typeof raw.bucket === "string" ? raw.bucket.trim() : "";
  const itemKey = typeof raw.itemKey === "string" ? raw.itemKey.trim() : "";
  if (!VALID_TOOL_RE.test(tool) || !VALID_BUCKETS.has(bucket) || !itemKey || itemKey.length > 300) return null;
  const id = makeStudyItemId(tool, bucket, itemKey);
  const updatedAt = Number(raw.updatedAt);
  if (!Number.isFinite(updatedAt) || updatedAt <= 0) return null;
  const active = Boolean(raw.active);
  const term = typeof raw.term === "string" ? raw.term.slice(0, 200) : itemKey.slice(0, 200);
  const reading = typeof raw.reading === "string" ? raw.reading.slice(0, 200) : "";
  const meaning = typeof raw.meaning === "string" ? raw.meaning.slice(0, 400) : "";
  const misses =
    Number.isInteger(raw.misses) && raw.misses >= 0
      ? Math.min(raw.misses, 99999)
      : bucket === "missed" && active
        ? 1
        : 0;
  let data = null;
  if (raw.data && typeof raw.data === "object" && !Array.isArray(raw.data)) {
    const serialized = JSON.stringify(raw.data);
    if (serialized.length <= 4000) data = JSON.parse(serialized);
  }
  return {
    id,
    tool,
    bucket,
    itemKey,
    term,
    ...(reading ? { reading } : {}),
    ...(meaning ? { meaning } : {}),
    ...(misses > 0 ? { misses } : {}),
    ...(data ? { data } : {}),
    active,
    updatedAt: Math.floor(updatedAt),
  };
}

/**
 * @param {Record<string, any>} a
 * @param {Record<string, any>} b
 */
function sameRecordContent(a, b) {
  return (
    a.active === b.active &&
    a.term === b.term &&
    (a.reading || "") === (b.reading || "") &&
    (a.meaning || "") === (b.meaning || "") &&
    (a.misses || 0) === (b.misses || 0) &&
    JSON.stringify(a.data || null) === JSON.stringify(b.data || null)
  );
}

/**
 * Explicitly set whether IndexedDB persistence is active (true when signed in with Google, false when signed out).
 * @param {boolean | null} enabled
 */
export function setStudyPersistenceActive(enabled) {
  persistenceOverride = enabled;
}

/**
 * Returns true only when the user has an active Google sync session (or in Node unit tests without `window`).
 */
async function canPersistItemsToIndexedDb() {
  if (typeof window === "undefined") return false;
  if (persistenceOverride !== null) return persistenceOverride;
  if (window.location.hash.startsWith("#nihon_sync=")) return true;
  const savedAuth = await getStudyMeta("sync_auth");
  return Boolean(savedAuth && typeof savedAuth.sealedSession === "string" && savedAuth.sealedSession);
}

/**
 * @returns {Promise<Record<string, any>[]>}
 */
export async function getAllRawStudyRecords() {
  if (!(await canPersistItemsToIndexedDb())) return [...fallbackItems.values()];
  const db = await openStudyDb();
  if (!db) return [...fallbackItems.values()];
  return new Promise((resolve, reject) => {
    const tx = db.transaction(ITEMS_STORE, "readonly");
    const request = tx.objectStore(ITEMS_STORE).getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * @param {string} tool
 * @returns {Promise<Record<string, any>[]>}
 */
async function getRawRecordsForTool(tool) {
  if (!(await canPersistItemsToIndexedDb())) {
    return [...fallbackItems.values()].filter((item) => item.tool === tool);
  }
  const db = await openStudyDb();
  if (!db) return [...fallbackItems.values()].filter((item) => item.tool === tool);
  return new Promise((resolve, reject) => {
    const tx = db.transaction(ITEMS_STORE, "readonly");
    const index = tx.objectStore(ITEMS_STORE).index("by_tool");
    const request = index.getAll(tool);
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

/**
 * @param {Record<string, any>[]} puts
 * @param {string[]} [deletes]
 */
async function writeRawRecords(puts, deletes = []) {
  if (!puts.length && !deletes.length) return;
  if (!(await canPersistItemsToIndexedDb())) {
    for (const id of deletes) fallbackItems.delete(id);
    for (const record of puts) fallbackItems.set(record.id, record);
    return;
  }
  const db = await openStudyDb();
  if (!db) {
    for (const id of deletes) fallbackItems.delete(id);
    for (const record of puts) fallbackItems.set(record.id, record);
    return;
  }
  await new Promise((resolve, reject) => {
    const tx = db.transaction(ITEMS_STORE, "readwrite");
    const store = tx.objectStore(ITEMS_STORE);
    for (const id of deletes) store.delete(id);
    for (const record of puts) store.put(record);
    tx.oncomplete = () => resolve(undefined);
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted."));
  });
}

/**
 * Return current ephemeral in-memory records (used to bridge active-page items across the OAuth redirect).
 */
export function getEphemeralSessionRecords() {
  return [...fallbackItems.values()];
}

/**
 * Wipe all persisted IndexedDB study items, metadata, and in-memory session records (called on Sign out
 * and to ensure clean guest mode).
 */
export async function clearAllStudyStorage({ notify = true } = {}) {
  const affectedTools = new Set([...fallbackItems.values()].map((r) => r.tool));
  fallbackItems.clear();
  fallbackMeta.clear();
  const db = await openStudyDb();
  if (db) {
    const existing = await new Promise((resolve) => {
      const tx = db.transaction(ITEMS_STORE, "readonly");
      const req = tx.objectStore(ITEMS_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
    for (const item of existing) {
      if (item?.tool) affectedTools.add(item.tool);
    }
    await new Promise((resolve) => {
      const tx = db.transaction([ITEMS_STORE, META_STORE], "readwrite");
      tx.objectStore(ITEMS_STORE).clear();
      tx.objectStore(META_STORE).clear();
      tx.oncomplete = () => resolve(undefined);
      tx.onerror = () => resolve(undefined);
      tx.onabort = () => resolve(undefined);
    });
  }
  if (notify && affectedTools.size > 0) {
    notifyListeners([...affectedTools], "remote");
  }
}

/**
 * @param {string} key
 * @returns {Promise<any>}
 */
export async function getStudyMeta(key) {
  const db = await openStudyDb();
  if (!db) return fallbackMeta.get(key) ?? null;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(META_STORE, "readonly");
    const request = tx.objectStore(META_STORE).get(key);
    request.onsuccess = () => resolve(request.result?.value ?? null);
    request.onerror = () => reject(request.error);
  });
}

/**
 * @param {string} key
 * @param {unknown} value
 */
export async function setStudyMeta(key, value) {
  const db = await openStudyDb();
  if (!db) {
    if (value === null || value === undefined) fallbackMeta.delete(key);
    else fallbackMeta.set(key, { key, value });
    return;
  }
  await new Promise((resolve, reject) => {
    const tx = db.transaction(META_STORE, "readwrite");
    const store = tx.objectStore(META_STORE);
    if (value === null || value === undefined) store.delete(key);
    else store.put({ key, value });
    tx.oncomplete = () => resolve(undefined);
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Get active study items, optionally filtered by `tool` and/or `bucket`.
 * By default excludes `"settings"` configuration records unless `bucket === "settings"` is requested.
 * @param {{ tool?: string, bucket?: "saved" | "missed" | "known" | "settings" }} [filter]
 */
export async function getActiveStudyItems(filter = {}) {
  const raw = filter.tool ? await getRawRecordsForTool(filter.tool) : await getAllRawStudyRecords();
  return raw
    .filter((item) => item?.active && (filter.bucket ? item.bucket === filter.bucket : item.bucket !== "settings"))
    .sort((a, b) => a.updatedAt - b.updatedAt);
}

/**
 * Synchronize a tool's active collection (`saved`, `missed`, or `known`) into IndexedDB.
 * Added/changed entries get updated timestamps; removed entries become soft tombstones so
 * deletions propagate across synced devices cleanly.
 *
 * @param {string} tool
 * @param {"saved" | "missed" | "known" | "settings"} bucket
 * @param {Array<{ itemKey: string, term?: string, reading?: string, meaning?: string, misses?: number, data?: Record<string, unknown> }>} entries
 */
export async function syncToolCollection(tool, bucket, entries) {
  const existing = (await getRawRecordsForTool(tool)).filter((item) => item.bucket === bucket);
  const byKey = new Map(existing.map((item) => [item.itemKey, item]));
  const seenKeys = new Set();
  /** @type {Record<string, any>[]} */
  const puts = [];

  for (const entry of entries) {
    const itemKey = String(entry?.itemKey || "").trim();
    if (!itemKey || seenKeys.has(itemKey)) continue;
    seenKeys.add(itemKey);
    const prev = byKey.get(itemKey);
    const candidate = normalizeStudyRecord({
      tool,
      bucket,
      itemKey,
      term: entry.term || itemKey,
      reading: entry.reading || "",
      meaning: entry.meaning || "",
      misses: entry.misses,
      data: entry.data,
      active: true,
      updatedAt: prev ? prev.updatedAt : nextStudyTimestamp(),
    });
    if (!candidate) continue;
    if (!prev || !sameRecordContent(prev, candidate)) {
      candidate.updatedAt = nextStudyTimestamp(prev?.updatedAt || 0);
      puts.push(candidate);
    }
  }

  for (const prev of existing) {
    if (prev.active && !seenKeys.has(prev.itemKey)) {
      puts.push({
        ...prev,
        active: false,
        updatedAt: nextStudyTimestamp(prev.updatedAt),
      });
    }
  }

  if (puts.length > 0) {
    await writeRawRecords(puts);
    await markSyncDirty();
    notifyListeners([tool], "local");
  }
  return puts.length;
}

/**
 * Append/increment missed study items for round-based tools (e.g. Goi, Kana, Yomi, Imi, Pazuru).
 * @param {string} tool
 * @param {Array<{ itemKey: string, term: string, reading?: string, meaning?: string, data?: Record<string, unknown> }>} missedEntries
 */
export async function recordToolMisses(tool, missedEntries) {
  if (!Array.isArray(missedEntries) || missedEntries.length === 0) return 0;
  const existing = (await getRawRecordsForTool(tool)).filter((item) => item.bucket === "missed");
  const byKey = new Map(existing.map((item) => [item.itemKey, item]));
  /** @type {Record<string, any>[]} */
  const puts = [];

  /** @type {Map<string, { entry: typeof missedEntries[number], count: number }>} */
  const grouped = new Map();
  for (const entry of missedEntries) {
    const itemKey = String(entry?.itemKey || "").trim();
    if (!itemKey) continue;
    const prevGroup = grouped.get(itemKey);
    if (prevGroup) prevGroup.count += 1;
    else grouped.set(itemKey, { entry, count: 1 });
  }

  for (const [itemKey, { entry, count }] of grouped.entries()) {
    const prev = byKey.get(itemKey);
    const prevMisses = prev?.active && Number.isInteger(prev.misses) ? prev.misses : 0;
    const record = normalizeStudyRecord({
      tool,
      bucket: "missed",
      itemKey,
      term: entry.term || itemKey,
      reading: entry.reading || prev?.reading || "",
      meaning: entry.meaning || prev?.meaning || "",
      misses: prevMisses + count,
      data: entry.data || prev?.data || undefined,
      active: true,
      updatedAt: nextStudyTimestamp(prev?.updatedAt || 0),
    });
    if (record) puts.push(record);
  }

  if (puts.length > 0) {
    await writeRawRecords(puts);
    await markSyncDirty();
    notifyListeners([tool], "local");
  }
  return puts.length;
}

/**
 * Deterministic per-item timestamp merge between local and remote study items.
 * @param {Record<string, any>[]} localRaw
 * @param {unknown[]} remoteRaw
 * @param {number} [now]
 */
export function mergeStudyRecords(localRaw, remoteRaw, now = Date.now()) {
  const cutoff = now - TOMBSTONE_TTL_MS;
  /** @type {Map<string, Record<string, any>>} */
  const localMap = new Map();
  /** @type {string[]} */
  const expiredLocalIds = [];

  for (const item of localRaw || []) {
    const clean = normalizeStudyRecord(item);
    if (!clean) continue;
    if (!clean.active && clean.updatedAt < cutoff) {
      expiredLocalIds.push(clean.id);
      continue;
    }
    localMap.set(clean.id, clean);
  }

  /** @type {Map<string, Record<string, any>>} */
  const remoteMap = new Map();
  for (const item of Array.isArray(remoteRaw) ? remoteRaw : []) {
    const clean = normalizeStudyRecord(item);
    if (!clean) continue;
    if (!clean.active && clean.updatedAt < cutoff) continue;
    const prev = remoteMap.get(clean.id);
    if (!prev || clean.updatedAt > prev.updatedAt) remoteMap.set(clean.id, clean);
  }

  const allIds = new Set([...localMap.keys(), ...remoteMap.keys()]);
  /** @type {Record<string, any>[]} */
  const merged = [];
  /** @type {Record<string, any>[]} */
  const localPuts = [];
  /** @type {Set<string>} */
  const changedTools = new Set();
  let remoteNeedsPush = false;

  for (const id of allIds) {
    const local = localMap.get(id);
    const remote = remoteMap.get(id);
    if (local && !remote) {
      merged.push(local);
      remoteNeedsPush = true;
    } else if (!local && remote) {
      merged.push(remote);
      localPuts.push(remote);
      changedTools.add(remote.tool);
    } else if (local && remote) {
      if (remote.updatedAt > local.updatedAt) {
        merged.push(remote);
        localPuts.push(remote);
        changedTools.add(remote.tool);
      } else if (local.updatedAt > remote.updatedAt) {
        merged.push(local);
        remoteNeedsPush = true;
      } else if (local.active !== remote.active) {
        const winner = !local.active ? local : remote;
        merged.push(winner);
        if (winner === remote) {
          localPuts.push(remote);
          changedTools.add(remote.tool);
        } else {
          remoteNeedsPush = true;
        }
      } else {
        merged.push(local);
      }
    }
  }

  merged.sort((a, b) => {
    if (a.active !== b.active) return a.active ? -1 : 1;
    return b.updatedAt - a.updatedAt;
  });
  const capped = merged.slice(0, MAX_STUDY_ITEMS);
  if (merged.length > MAX_STUDY_ITEMS) {
    const keptIds = new Set(capped.map((item) => item.id));
    for (const id of localMap.keys()) {
      if (!keptIds.has(id)) expiredLocalIds.push(id);
    }
  }

  return {
    merged: capped,
    localPuts,
    localDeletes: expiredLocalIds,
    changedTools: [...changedTools],
    remoteNeedsPush,
  };
}

/**
 * Apply remote payload items into IndexedDB and return the merged snapshot for pushing if needed.
 * @param {unknown[]} remoteItems
 */
export async function applyRemoteStudyItems(remoteItems) {
  const localRaw = await getAllRawStudyRecords();
  const result = mergeStudyRecords(localRaw, remoteItems);
  if (result.localPuts.length > 0 || result.localDeletes.length > 0) {
    await writeRawRecords(result.localPuts, result.localDeletes);
  }
  if (result.changedTools.length > 0) {
    notifyListeners(result.changedTools, "remote");
  }
  return result;
}

async function markSyncDirty() {
  if (!(await canPersistItemsToIndexedDb())) return;
  const current = (await getStudyMeta("sync_state")) || {};
  await setStudyMeta("sync_state", { ...current, dirty: true });
}

/**
 * Summarize active study items stored locally for display in the sync status popover.
 */
export async function getStudyProgressSummary() {
  const active = await getActiveStudyItems();
  let savedCount = 0;
  let missedCount = 0;
  /** @type {Record<string, number>} */
  const byTool = {};
  for (const item of active) {
    if (item.bucket === "saved" || item.bucket === "known") savedCount++;
    else if (item.bucket === "missed") missedCount++;
    byTool[item.tool] = (byTool[item.tool] || 0) + 1;
  }
  return {
    totalCount: active.length,
    savedCount,
    missedCount,
    byTool,
  };
}

/**
 * Reconcile a tool's local in-memory bucket with IndexedDB on startup, preserving both:
 * 1) Legacy or externally seeded `localStorage` entries (migrated into IndexedDB), and
 * 2) Newer/remote-synced IndexedDB entries (hydrated back into the tool).
 *
 * @param {{
 *   tool: string,
 *   bucket: "saved" | "missed" | "known",
 *   hasLocalStorageValue: boolean,
 *   currentEntries: Array<{ itemKey: string, term?: string, reading?: string, meaning?: string, misses?: number, data?: Record<string, unknown> }>,
 *   onHydrate: (records: Record<string, any>[]) => void
 * }} options
 */
export async function bindToolBucket({ tool, bucket, hasLocalStorageValue, currentEntries, onHydrate }) {
  const mirrorKey = `mirror:${tool}:${bucket}`;
  const serializeKeys = (entries) => JSON.stringify(entries.map((e) => [e.itemKey, e.misses || 0, e.data || null]));

  const currentFingerprint = serializeKeys(currentEntries);
  const meta = (await getStudyMeta(mirrorKey)) || null;
  const idbActive = await getActiveStudyItems({ tool, bucket });

  if (hasLocalStorageValue && (!meta || meta.fingerprint !== currentFingerprint)) {
    // External/initial localStorage data exists that hasn't been mirrored yet:
    // if IndexedDB already has remote items, merge local additions without wiping remote ones;
    // if meta existed before, localStorage was explicitly edited, so sync exact collection.
    if (!meta && idbActive.length > 0) {
      /** @type {Map<string, { itemKey: string, term?: string, reading?: string, meaning?: string, misses?: number, data?: Record<string, unknown> }>} */
      const mergedByKey = new Map(
        idbActive.map((rec) => [
          rec.itemKey,
          {
            itemKey: rec.itemKey,
            term: rec.term,
            reading: rec.reading,
            meaning: rec.meaning,
            misses: rec.misses,
            data: rec.data,
          },
        ]),
      );
      for (const entry of currentEntries) {
        if (!mergedByKey.has(entry.itemKey)) mergedByKey.set(entry.itemKey, entry);
      }
      const combined = [...mergedByKey.values()];
      await syncToolCollection(tool, bucket, combined);
      const updatedActive = await getActiveStudyItems({ tool, bucket });
      await setStudyMeta(mirrorKey, { fingerprint: serializeKeys(combined) });
      onHydrate(updatedActive);
    } else {
      await syncToolCollection(tool, bucket, currentEntries);
      await setStudyMeta(mirrorKey, { fingerprint: currentFingerprint });
    }
  } else if (idbActive.length > 0 || (meta && currentEntries.length > 0)) {
    const idbAsEntries = idbActive.map((rec) => ({
      itemKey: rec.itemKey,
      misses: rec.misses || 0,
      data: rec.data || null,
    }));
    const idbFingerprint = serializeKeys(idbAsEntries);
    if (idbFingerprint !== currentFingerprint) {
      await setStudyMeta(mirrorKey, { fingerprint: idbFingerprint });
      onHydrate(idbActive);
    }
  }

  subscribeStudyStore(async ({ tools, source }) => {
    if (source === "local" || !tools.includes(tool)) return;
    const latest = await getActiveStudyItems({ tool, bucket });
    const latestFingerprint = serializeKeys(
      latest.map((rec) => ({ itemKey: rec.itemKey, misses: rec.misses || 0, data: rec.data || null })),
    );
    await setStudyMeta(mirrorKey, { fingerprint: latestFingerprint });
    onHydrate(latest);
  });

  return {
    /**
     * @param {Array<{ itemKey: string, term?: string, reading?: string, meaning?: string, misses?: number, data?: Record<string, unknown> }>} nextEntries
     */
    async save(nextEntries) {
      await syncToolCollection(tool, bucket, nextEntries);
      await setStudyMeta(mirrorKey, { fingerprint: serializeKeys(nextEntries) });
    },
  };
}

/**
 * Save a tool's user-chosen settings (for logged-in users) so they sync via IndexedDB + Google Drive.
 * @param {string} tool
 * @param {Record<string, unknown>} settingsData
 */
export async function saveToolSettingsRecord(tool, settingsData) {
  await syncToolCollection(tool, "settings", [{ itemKey: "preferences", term: tool, data: settingsData }]);
}

/**
 * Clear saved settings for a tool (tombstoned so reset-to-defaults propagates across synced devices).
 * @param {string} tool
 */
export async function clearToolSettingsRecord(tool) {
  await syncToolCollection(tool, "settings", []);
}

/**
 * Read saved settings for a tool from IndexedDB, or `null` if none are saved.
 * @param {string} tool
 * @returns {Promise<Record<string, any> | null>}
 */
export async function getSavedToolSettingsRecord(tool) {
  const items = await getActiveStudyItems({ tool, bucket: "settings" });
  const latest = items.at(-1);
  return latest?.data && typeof latest.data === "object" ? latest.data : null;
}

/**
 * Reset in-memory fallback state (for unit tests).
 */
export function resetFallbackStudyStoreForTests() {
  fallbackItems.clear();
  fallbackMeta.clear();
  lastIssuedTimestamp = 0;
  persistenceOverride = null;
}
