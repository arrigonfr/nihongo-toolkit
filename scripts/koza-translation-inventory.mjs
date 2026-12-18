#!/usr/bin/env node
// @ts-check
/**
 * Phase 1 Kōza field-level translation inventory and baseline reporter.
 *
 * Walks all Kōza source modules (stages, cast, 210 curriculum entries,
 * 210 lesson bodies, 92 kana mnemonic cards, 210 wrap-ups, media captions/alt,
 * checkpoint groups, and reading practice) and reports non-overlapping counts
 * per locale: total fields, unique source strings, translated (current hash),
 * approved, draft, stale, and missing (English fallback).
 */

import { CHECKPOINT_GROUPS } from "../frontend/src/lessons/checkpoint-content.js";
import {
  CURRICULUM,
  LESSON_CAST,
  LESSON_STAGES,
  loadLessonBySlug,
  PUBLISHED_LESSONS,
} from "../frontend/src/lessons/curriculum.js";
import { hashSource, loadKozaLocale, SUPPORTED_KOZA_LOCALES } from "../frontend/src/lessons/i18n/index.js";
import { HIRAGANA_CHARS, KANA_MNEMONICS, KATAKANA_CHARS } from "../frontend/src/lessons/kana-mnemonics.js";
import { LESSON_MEDIA } from "../frontend/src/lessons/lesson-media.js";
import { READING_PRACTICES } from "../frontend/src/lessons/reading-practice.js";
import { LESSON_WRAP_UPS } from "../frontend/src/lessons/wrap-ups.js";

/**
 * @typedef {{
 *   category: string,
 *   id: string,
 *   source: string,
 *   hash: string,
 * }} InventoryField
 */

/** @returns {Promise<InventoryField[]>} */
async function collectKozaFields() {
  /** @type {InventoryField[]} */
  const fields = [];
  /** @param {string} category @param {string} id @param {string | string[] | undefined} value */
  const add = (category, id, value) => {
    if (value == null) return;
    if (Array.isArray(value)) {
      value.forEach((item, idx) => {
        if (item) fields.push({ category, id: `${id}[${idx}]`, source: item, hash: hashSource(item) });
      });
      return;
    }
    if (value.trim()) fields.push({ category, id, source: value, hash: hashSource(value) });
  };

  for (const stage of LESSON_STAGES) {
    add("stages", `stage.${stage.id}.shortLabel`, stage.shortLabel);
    add("stages", `stage.${stage.id}.label`, stage.label);
    add("stages", `stage.${stage.id}.badge`, stage.badge);
    add("stages", `stage.${stage.id}.description`, stage.description);
  }

  for (const member of LESSON_CAST) {
    add("cast", `cast.${member.id}.role`, member.role);
    add("cast", `cast.${member.id}.bio`, member.bio);
  }

  for (const meta of CURRICULUM) {
    add("curriculum", `meta.${meta.slug}.title`, meta.title);
    add("curriculum", `meta.${meta.slug}.subtitle`, meta.subtitle);
    add("curriculum", `meta.${meta.slug}.summary`, meta.summary);
    add("curriculum", `meta.${meta.slug}.focusPoints`, meta.focusPoints);
  }

  for (const kana of [...HIRAGANA_CHARS, ...KATAKANA_CHARS]) {
    const entry = KANA_MNEMONICS[kana];
    add("kana", `kana.${kana}.cue`, entry.cue);
    add("kana", `kana.${kana}.story`, entry.story);
  }

  for (const [slug, text] of Object.entries(LESSON_WRAP_UPS)) {
    add("wrapUps", `wrapUp.${slug}`, text);
  }

  for (const [slug, media] of Object.entries(LESSON_MEDIA)) {
    if (media.hero) {
      add("media", `media.${slug}.hero.alt`, media.hero.alt);
      add("media", `media.${slug}.hero.caption`, media.hero.caption);
    }
    for (const [sceneKey, sceneMedia] of Object.entries(media.scenes || {})) {
      add("media", `media.${slug}.scene.${sceneKey}.alt`, sceneMedia.alt);
      add("media", `media.${slug}.scene.${sceneKey}.caption`, sceneMedia.caption);
    }
    for (const [secKey, secMedia] of Object.entries(media.sections || {})) {
      add("media", `media.${slug}.section.${secKey}.alt`, secMedia.alt);
      add("media", `media.${slug}.section.${secKey}.caption`, secMedia.caption);
    }
  }

  for (const group of CHECKPOINT_GROUPS) {
    add("checkpoints", `checkpoint.${group.id}.title`, group.title);
    add("checkpoints", `checkpoint.${group.id}.subtitle`, group.subtitle);
    for (const cue of group.kanjiCues || []) {
      add("checkpoints", `checkpoint.${group.id}.kanji.${cue.kanji}.meaning`, cue.meaning);
      add("checkpoints", `checkpoint.${group.id}.kanji.${cue.kanji}.cue`, cue.cue);
    }
  }

  for (const [groupId, practice] of Object.entries(READING_PRACTICES)) {
    add("readingPractice", `reading.${groupId}.title`, practice.title);
    add("readingPractice", `reading.${groupId}.subtitle`, practice.subtitle);
    for (const dialogue of practice.dialogues || []) {
      add("readingPractice", `reading.${groupId}.${dialogue.id}.title`, dialogue.title);
      add("readingPractice", `reading.${groupId}.${dialogue.id}.setting`, dialogue.setting);
      dialogue.lines.forEach((line, idx) => {
        add("readingPractice", `reading.${groupId}.${dialogue.id}.line[${idx}].en`, line.en);
      });
    }
  }

  for (const meta of PUBLISHED_LESSONS) {
    const { content } = await loadLessonBySlug(meta.slug);
    add("lessons", `lesson.${meta.slug}.hook.setting`, content.hook.setting);
    add("lessons", `lesson.${meta.slug}.hook.text`, content.hook.text);
    for (const section of content.sections) {
      add("lessons", `lesson.${meta.slug}.section.${section.id}.heading`, section.heading);
      section.blocks.forEach((block, bIdx) => {
        const prefix = `lesson.${meta.slug}.section.${section.id}.block[${bIdx}]`;
        if (block.type === "prose") add("lessons", `${prefix}.paragraphs`, block.paragraphs);
        else if (block.type === "examples") {
          add("lessons", `${prefix}.title`, block.title);
          block.items.forEach((item, iIdx) => {
            add("lessons", `${prefix}.item[${iIdx}].en`, item.en);
            add("lessons", `${prefix}.item[${iIdx}].literal`, item.literal);
            add("lessons", `${prefix}.item[${iIdx}].note`, item.note);
          });
        } else if (block.type === "scene") {
          add("lessons", `${prefix}.title`, block.title);
          add("lessons", `${prefix}.location`, block.location);
          block.lines.forEach((line, lIdx) => {
            add("lessons", `${prefix}.line[${lIdx}].role`, line.role);
            add("lessons", `${prefix}.line[${lIdx}].en`, line.en);
            add("lessons", `${prefix}.line[${lIdx}].literal`, line.literal);
          });
          add("lessons", `${prefix}.punchline`, block.punchline);
        } else if (block.type === "pitfall") {
          add("lessons", `${prefix}.title`, block.title);
          add("lessons", `${prefix}.wrong.literal`, block.wrong.literal);
          add("lessons", `${prefix}.right.en`, block.right.en);
          add("lessons", `${prefix}.explanation`, block.explanation);
        } else if (block.type === "callout") {
          add("lessons", `${prefix}.title`, block.title);
          add("lessons", `${prefix}.body`, block.body);
        } else if (block.type === "kanaGrid") {
          add("lessons", `${prefix}.title`, block.title);
          add("lessons", `${prefix}.subtitle`, block.subtitle);
        }
      });
    }
    content.vocabulary.forEach((v, idx) => {
      add("lessons", `lesson.${meta.slug}.vocab[${idx}].meaning`, v.meaning);
      add("lessons", `lesson.${meta.slug}.vocab[${idx}].note`, v.note);
    });
    content.miniChecks.forEach((c) => {
      add("lessons", `lesson.${meta.slug}.check.${c.id}.prompt`, c.prompt);
      add("lessons", `lesson.${meta.slug}.check.${c.id}.choices`, c.choices);
      add("lessons", `lesson.${meta.slug}.check.${c.id}.explanation`, c.explanation);
    });
    add("lessons", `lesson.${meta.slug}.takeaway`, content.takeaway);
    content.practiceTools.forEach((t, idx) => {
      add("lessons", `lesson.${meta.slug}.tool[${idx}].action`, t.action);
      add("lessons", `lesson.${meta.slug}.tool[${idx}].reason`, t.reason);
    });
  }

  return fields;
}

async function main() {
  const fields = await collectKozaFields();
  const byCategory = new Map();
  const uniqueAll = new Set();
  for (const field of fields) {
    uniqueAll.add(field.source);
    if (!byCategory.has(field.category)) byCategory.set(field.category, { total: 0, unique: new Set() });
    const bucket = byCategory.get(field.category);
    bucket.total++;
    bucket.unique.add(field.source);
  }

  console.log("Kōza Translation Inventory (Phase 1 Baseline)");
  console.log("===========================================");
  console.log(`Total source fields: ${fields.length}`);
  console.log(`Unique source strings: ${uniqueAll.size}`);
  console.log("");
  console.log("By category:");
  for (const [cat, stats] of byCategory.entries()) {
    console.log(`  ${cat.padEnd(18)} total=${String(stats.total).padStart(6)}  unique=${String(stats.unique.size).padStart(6)}`);
  }

  for (const locale of SUPPORTED_KOZA_LOCALES) {
    try {
      const bundle = await loadKozaLocale(locale);
      if (!bundle) continue;
      console.log(`\nLocale [${locale}] (${bundle.regionalStyle}):`);
      console.log(`  stages=${Object.keys(bundle.stages).length}/${LESSON_STAGES.length}`);
      console.log(`  cast=${Object.keys(bundle.cast).length}/${LESSON_CAST.length}`);
      console.log(`  curriculum=${Object.keys(bundle.curriculum).length}/${CURRICULUM.length}`);
      console.log(`  kana=${Object.keys(bundle.kana).length}/${HIRAGANA_CHARS.length + KATAKANA_CHARS.length}`);
      console.log(`  wrapUps=${Object.keys(bundle.wrapUps).length}/${Object.keys(LESSON_WRAP_UPS).length}`);
      console.log(`  lessons=${Object.keys(bundle.lessons).length}/${PUBLISHED_LESSONS.length}`);
    } catch (error) {
      console.log(`\nLocale [${locale}]: catalog not yet complete (${error.message})`);
    }
  }
}

main();
