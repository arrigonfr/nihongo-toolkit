import assert from "node:assert/strict";
import test from "node:test";
import {
  applyRemoteStudyItems,
  getActiveStudyItems,
   getStudyProgressSummary,
  mergeStudyRecords,
  recordToolMisses,
  resetFallbackStudyStoreForTests,
  syncToolCollection,
  TOMBSTONE_TTL_MS,
} from "../src/study-store.js";

test("per-tool study store tracks saved and missed items, tombstones removals, and merges across devices", async () => {
  resetFallbackStudyStoreForTests();

  // Save two words in Katsuyo
  await syncToolCollection("katsuyo", "saved", [
    { itemKey: "食べる|たべる|ichidan", term: "食べる", reading: "たべる", data: { word: "食べる", reading: "たべる", type: "ichidan" } },
    { itemKey: "走る|はしる|godan", term: "走る", reading: "はしる", data: { word: "走る", reading: "はしる", type: "godan" } },
  ]);

  // Record missed words in Goi and Kanji Kuizu independently
  await recordToolMisses("goi", [
    { itemKey: "約束|やくそく", term: "約束", reading: "やくそく", meaning: "promise" },
    { itemKey: "約束|やくそく", term: "約束", reading: "やくそく", meaning: "promise" },
  ]);
  await syncToolCollection("kanji-kuizu", "missed", [
    { itemKey: "食", term: "食", meaning: "eat", data: { kanji: "食", meaning: "eat" } },
  ]);

  const summary = await getStudyProgressSummary();
  assert.equal(summary.savedCount, 2);
  assert.equal(summary.missedCount, 2);
  assert.deepEqual(summary.byTool, { katsuyo: 2, goi: 1, "kanji-kuizu": 1 });

  const goiMisses = await getActiveStudyItems({ tool: "goi", bucket: "missed" });
  assert.equal(goiMisses.length, 1);
  assert.equal(goiMisses[0].misses, 2, "Repeated misses increment the miss count");

  // Removing 走る from Katsuyo produces a newer tombstone so another device won't resurrect it
  const beforeRemoval = (await getActiveStudyItems({ tool: "katsuyo", bucket: "saved" })).find((i) => i.term === "走る");
  await syncToolCollection("katsuyo", "saved", [
    { itemKey: "食べる|たべる|ichidan", term: "食べる", reading: "たべる", data: { word: "食べる", reading: "たべる", type: "ichidan" } },
  ]);
  const katsuyoAfter = await getActiveStudyItems({ tool: "katsuyo", bucket: "saved" });
  assert.deepEqual(katsuyoAfter.map((i) => i.term), ["食べる"]);

  // Merge remote items from a second device:
  // - Stale active 走る (older updatedAt) loses to local removal tombstone
  // - Newer remote item in Eawase is added locally
  const remoteSnapshot = [
    {
      id: "katsuyo:saved:走る|はしる|godan",
      tool: "katsuyo",
      bucket: "saved",
      itemKey: "走る|はしる|godan",
      term: "走る",
      active: true,
      updatedAt: beforeRemoval.updatedAt - 10,
    },
    {
      id: "eawase:missed:水|みず",
      tool: "eawase",
      bucket: "missed",
      itemKey: "水|みず",
      term: "水",
      reading: "みず",
      meaning: "water",
      active: true,
      updatedAt: Date.now() + 500,
    },
  ];

  const mergeResult = await applyRemoteStudyItems(remoteSnapshot);
  assert.deepEqual(mergeResult.changedTools, ["eawase"]);
  assert.equal(mergeResult.remoteNeedsPush, true, "Local items not on remote trigger an upload");
  assert.deepEqual((await getActiveStudyItems({ tool: "katsuyo", bucket: "saved" })).map((i) => i.term), ["食べる"]);
  assert.deepEqual((await getActiveStudyItems({ tool: "eawase", bucket: "missed" })).map((i) => i.term), ["水"]);
});

test("mergeStudyRecords prunes tombstones older than 60 days", () => {
  const now = 1_800_000_000_000;
  const expiredTombstone = {
    id: "goi:missed:古い|ふるい",
    tool: "goi",
    bucket: "missed",
    itemKey: "古い|ふるい",
    term: "古い",
    active: false,
    updatedAt: now - TOMBSTONE_TTL_MS - 1000,
  };
  const recentTombstone = {
    id: "goi:missed:新しい|あたらしい",
    tool: "goi",
    bucket: "missed",
    itemKey: "新しい|あたらしい",
    term: "新しい",
    active: false,
    updatedAt: now - 5000,
  };
  const result = mergeStudyRecords([expiredTombstone], [recentTombstone], now);
  assert.deepEqual(result.localDeletes, ["goi:missed:古い|ふるい"]);
  assert.deepEqual(result.merged.map((r) => r.id), ["goi:missed:新しい|あたらしい"]);
});
