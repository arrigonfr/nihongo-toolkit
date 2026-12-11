import assert from "node:assert/strict";
import { request } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { pathToFileURL } from "node:url";

const root = "/Users/frarrieche/Falabella/External/Helpers/nihon";
const dir = "/Users/frarrieche/.copilot/session-state/09aab26a-37c8-4aee-8b75-13556bdadc37/files";
const stamp = "2026-12-11-1215";
const baselinePath = `${dir}/nihon-before-next-5000-translation-${stamp}.sqlite`;
const stagePath = `${dir}/nihon-next-5000-translation-stage-${stamp}.sqlite`;
const localPath = `${root}/backend/data/nihon.sqlite`;
const {
  translationItems, translationItem, translationStatus, translationWriter,
  translateGemmaPrompt, splitModelOutput, checkTranslation
} = await import(pathToFileURL(`${root}/backend/scripts/translation-lib.js`));
const target = 2500;
const source = "ollama:translategemma:4b@c49d986b0764";
const mode = process.argv[2];
if (process.argv.length !== 3 || !["es", "pt", "check", "apply"].includes(mode)) {
  throw new Error("Expected es, pt, check or apply");
}

const baseline = new DatabaseSync(baselinePath, { readOnly: true });
const stage = new DatabaseSync(stagePath, { readOnly: !["es", "pt"].includes(mode) });
try {
  for (const [label, db] of [["baseline", baseline], ["stage", stage]]) {
    assert.equal(db.prepare("PRAGMA quick_check").get().quick_check, "ok", `${label} integrity`);
  }
  if (mode === "es" || mode === "pt") {
    const lang = mode;
    const tags = await fetch("http://127.0.0.1:11434/api/tags", { signal: AbortSignal.timeout(10000) });
    if (!tags.ok) throw new Error(`Ollama tags HTTP ${tags.status}`);
    const model = (await tags.json()).models?.find((item) => item.name === "translategemma:4b");
    if (`ollama:translategemma:4b@${model?.digest?.slice(0, 12)}` !== source) {
      throw new Error("Unexpected model digest");
    }

    const ids = (db) => new Set(db.prepare(
      "SELECT item_id FROM content_translations WHERE kind=? AND lang=?"
    ).all("sense", lang).map((row) => row.item_id));
    const before = ids(baseline);
    const existing = ids(stage);
    let saved = [...existing].filter((id) => !before.has(id)).length;
    assert.ok(saved <= target);

    let frontier = 0;
    let rank = 0;
    for (const item of translationItems(baseline, "sense")) {
      if (before.has(item.item_id)) frontier = ++rank;
      else rank++;
    }
    assert.ok(frontier > 0);

    const queue = [];
    rank = 0;
    for (const item of translationItems(baseline, "sense")) {
      if (++rank > frontier && !existing.has(item.item_id)) queue.push(item);
      if (queue.length === 3300) break;
    }
    console.log(JSON.stringify({ lang, frontier, saved, queued: queue.length }));

    function generate(prompt) {
      const body = JSON.stringify({
        model: "translategemma:4b", prompt, stream: false, keep_alive: "30m",
        options: { temperature: 0, num_ctx: 2048, num_predict: 512 }
      });
      return new Promise((resolve, reject) => {
        const req = request("http://127.0.0.1:11434/api/generate", {
          method: "POST", headers: { "content-type": "application/json" }
        }, (res) => {
          let text = "";
          res.setEncoding("utf8").on("data", (chunk) => { text += chunk; });
          res.on("error", reject);
          res.on("end", () => {
            if (res.statusCode !== 200) return reject(new Error(`Ollama HTTP ${res.statusCode}: ${text}`));
            try {
              const output = JSON.parse(text).response;
              if (typeof output !== "string") throw new Error("Missing model response");
              resolve(output);
            } catch (error) {
              reject(error);
            }
          });
        });
        req.setTimeout(600000, () => req.destroy(new Error("Ollama request timeout")));
        req.on("error", reject).end(body);
      });
    }

    async function attempt(item, english) {
      return splitModelOutput(item, await generate(translateGemmaPrompt(item, lang, english)), english)
        ?? { issue: "gloss count mismatch" };
    }

    function checked(item, value) {
      if (!Array.isArray(value)) return value;
      try {
        return checkTranslation(item, value);
      } catch (error) {
        if (error instanceof Error && error.message.startsWith(`${item.kind} ${item.item_id}:`)) {
          return { issue: "invalid output" };
        }
        throw error;
      }
    }

    async function translate(item) {
      let result = item.english.some((gloss) => gloss.includes(";"))
        ? { issue: "gloss contains semicolon" }
        : checked(item, await attempt(item, item.english));
      if (result.issue) {
        const values = [];
        for (const gloss of item.english) {
          const part = await attempt(item, [gloss]);
          if (!Array.isArray(part)) {
            values.length = 0;
            break;
          }
          values.push(part[0]);
        }
        if (values.length) result = checked(item, values);
      }
      return result;
    }

    const write = translationWriter(stage);
    const issues = {};
    let next = 0;
    let processed = 0;
    let fatal;
    const started = Date.now();
    async function worker() {
      while (!fatal && saved < target && next < queue.length) {
        const item = queue[next++];
        try {
          const result = await translate(item);
          if (fatal) return;
          if (result.issue) issues[result.issue] = (issues[result.issue] ?? 0) + 1;
          else if (saved < target) {
            assert.ok(!existing.has(item.item_id));
            assert.equal(write({
              item, lang, value: result.value, method: "machine", source,
              attribution: {
                translatedFrom: "en", provider: source,
                ...(item.attribution ? { sourceAttribution: item.attribution } : {})
              }
            }), 1);
            existing.add(item.item_id);
            saved++;
          }
          processed++;
          if (processed % 250 === 0 || saved === target) {
            console.log(JSON.stringify({
              lang, processed, saved, issues,
              rate: Number((processed / ((Date.now() - started) / 1000)).toFixed(2))
            }));
          }
        } catch (error) {
          fatal ??= error;
        }
      }
    }

    await Promise.all([worker(), worker()]);
    if (fatal) throw fatal;
    assert.equal(saved, target, `Unable to reach ${lang} target`);
    console.log(JSON.stringify({ lang, finalSaved: saved, processed, issues }));
  } else {
    const current = new DatabaseSync(localPath, { readOnly: mode === "check" });
    try {
      assert.equal(current.prepare("PRAGMA quick_check").get().quick_check, "ok");
      const key = (lang, id) => JSON.stringify([lang, id]);
      const before = new Set(baseline.prepare(
        "SELECT lang,item_id FROM content_translations WHERE kind=?"
      ).all("sense").map((row) => key(row.lang, row.item_id)));
      const candidates = new Map();
      for (const row of stage.prepare(
        "SELECT * FROM content_translations WHERE kind=? AND method=?"
      ).iterate("sense", "machine")) {
        const rowKey = key(row.lang, row.item_id);
        if (before.has(rowKey)) continue;
        assert.ok(["es", "pt"].includes(row.lang));
        assert.equal(row.source, source);
        const attribution = JSON.parse(row.attribution);
        assert.equal(attribution.translatedFrom, "en");
        assert.equal(attribution.provider, source);
        candidates.set(rowKey, row);
      }

      const selected = { es: [], pt: [] };
      for (const item of translationItems(baseline, "sense")) {
        for (const lang of ["es", "pt"]) {
          const row = candidates.get(key(lang, item.item_id));
          if (!row) continue;
          assert.equal(row.source_hash, item.source_hash);
          const result = checkTranslation(item, JSON.parse(row.value));
          assert.equal(result.issue, null);
          assert.equal(JSON.stringify(result.value), row.value);
          selected[lang].push(row);
        }
      }
      assert.equal(candidates.size, target * 2);
      for (const lang of ["es", "pt"]) assert.equal(selected[lang].length, target);
      console.log(JSON.stringify({
        staged: { es: selected.es.length, pt: selected.pt.length },
        apply: mode === "apply"
      }));

      if (mode === "apply") {
        current.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=10000");
        current.prepare("ATTACH DATABASE ? AS baseline").run(baselinePath);
        current.exec("BEGIN IMMEDIATE");
        try {
          const join = "c.kind=b.kind AND c.item_id=b.item_id AND c.lang=b.lang";
          for (const [table, columns] of [
            ["content_translations", [
              "source_hash", "value", "method", "source", "license", "attribution", "updated_at"
            ]],
            ["content_translation_reviews", [
              "source_hash", "value_hash", "status", "reviewer_type", "reviewer", "reviewed_at", "note"
            ]]
          ]) {
            const changed = columns.map((col) => `c.${col} IS NOT b.${col}`).join(" OR ");
            assert.equal(current.prepare(`SELECT count(*) n FROM baseline.${table} b
              LEFT JOIN main.${table} c ON ${join}
              WHERE c.kind IS NULL OR ${changed}`).get().n, 0, `${table} baseline changed`);
            assert.equal(current.prepare(`SELECT count(*) n FROM main.${table} c
              LEFT JOIN baseline.${table} b ON ${join}
              WHERE b.kind IS NULL`).get().n, 0, `${table} has unexpected additions`);
          }

          const find = current.prepare(
            "SELECT 1 FROM content_translations WHERE kind=? AND item_id=? AND lang=?"
          );
          const findReview = current.prepare(
            "SELECT 1 FROM content_translation_reviews WHERE kind=? AND item_id=? AND lang=?"
          );
          const write = translationWriter(current);
          for (const lang of ["es", "pt"]) {
            for (const row of selected[lang]) {
              assert.equal(find.get("sense", row.item_id, lang), undefined);
              assert.equal(findReview.get("sense", row.item_id, lang), undefined);
              const item = translationItem(current, "sense", row.item_id);
              assert.ok(item);
              assert.equal(item.source_hash, row.source_hash);
              const result = checkTranslation(item, JSON.parse(row.value));
              assert.equal(result.issue, null);
              assert.equal(write({
                item, lang, value: result.value, method: "machine", source: row.source,
                license: row.license, attribution: JSON.parse(row.attribution)
              }), 1);
            }
          }
          current.exec("COMMIT");
        } catch (error) {
          current.exec("ROLLBACK");
          throw error;
        }
        console.log(JSON.stringify({
          added: { es: target, pt: target },
          integrity: current.prepare("PRAGMA quick_check").get().quick_check,
          coverage: Object.fromEntries(["es", "pt"].map((lang) => [
            lang, translationStatus(current, "sense", lang).counts
          ]))
        }));
      }
    } finally {
      current.close();
    }
  }
} finally {
  stage.close();
  baseline.close();
}
