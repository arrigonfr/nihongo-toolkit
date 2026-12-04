import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { formatFurigana } from "../src/furigana.js";
import {
  CURRICULUM,
  estimateLessonLength,
  findLessonMeta,
  LESSON_STAGES,
  lessonsForStage,
  loadLessonBySlug,
  PUBLISHED_LESSONS,
  searchCurriculum,
} from "../src/lessons/curriculum.js";
import { getKanaMnemonic, HIRAGANA_CHARS, KATAKANA_CHARS } from "../src/lessons/kana-mnemonics.js";

const frontendRoot = fileURLToPath(new URL("..", import.meta.url));
const stageOrder = LESSON_STAGES.map((stage) => stage.id);

function stripMarkup(markup) {
  return String(markup).replace(/\{([^{}|]+)\|[^{}]+\}/g, "$1");
}

function assertValidMarkup(jp, markup, context) {
  assert.ok(typeof jp === "string" && jp.length > 0, `${context}: non-empty jp`);
  assert.ok(typeof markup === "string" && markup.length > 0, `${context}: non-empty markup`);
  assert.equal(stripMarkup(markup), jp, `${context}: furigana markup surface matches jp`);
  const leftoverBraces = markup.replace(/\{[^{}|]+\|[^{}]+\}/g, "");
  assert.doesNotMatch(leftoverBraces, /[{}]/, `${context}: balanced furigana braces`);
  const formatted = formatFurigana(markup);
  assert.ok(formatted.length >= jp.length, `${context}: formatFurigana produces output`);
}

test("curriculum is strictly ordered from Zero to JLPT N1 across 6 complete stages (210 lessons)", () => {
  assert.equal(CURRICULUM.length, 210);
  assert.equal(LESSON_STAGES.length, 6);
  assert.equal(lessonsForStage("zero").length, 12);
  assert.equal(lessonsForStage("n5").length, 28);
  assert.equal(lessonsForStage("n4").length, 34);
  assert.equal(lessonsForStage("n3").length, 38);
  assert.equal(lessonsForStage("n2").length, 44);
  assert.equal(lessonsForStage("n1").length, 54);
  let lastStageIndex = 0;
  const slugs = new Set();
  CURRICULUM.forEach((lesson, idx) => {
    assert.equal(lesson.number, idx + 1, "Lesson numbers increment sequentially from 1");
    assert.ok(!slugs.has(lesson.slug), `Unique slug: ${lesson.slug}`);
    slugs.add(lesson.slug);
    const stageIdx = stageOrder.indexOf(lesson.stage);
    assert.ok(stageIdx >= lastStageIndex, `Lesson ${lesson.number} stays in non-decreasing stage order`);
    lastStageIndex = stageIdx;
    assert.deepEqual(findLessonMeta(lesson.slug), lesson);
  });
  assert.equal(lastStageIndex, stageOrder.length - 1, "Curriculum reaches the final N1 stage");
  for (const stage of LESSON_STAGES) {
    assert.ok(lessonsForStage(stage.id).length >= 2, `Stage ${stage.id} has ordered lessons`);
  }
  assert.equal(findLessonMeta("nonexistent-lesson"), null);
  assert.ok(searchCurriculum("keigo").some((item) => item.slug === "surviving-conference-room-keigo"));
  assert.ok(searchCurriculum("210").some((item) => item.number === 210));
  assert.deepEqual(searchCurriculum("   "), []);
});

test("all 46 hiragana and 46 katakana have SVG mnemonics and appear across the four kana lessons", async () => {
  assert.equal(HIRAGANA_CHARS.length, 46);
  assert.equal(KATAKANA_CHARS.length, 46);
  for (const ch of [...HIRAGANA_CHARS, ...KATAKANA_CHARS]) {
    const m = getKanaMnemonic(ch);
    assert.ok(m, `Mnemonic exists for ${ch}`);
    assert.match(m.svg, /^<svg\b[\s\S]+<\/svg>$/, `Valid SVG illustration for ${ch}`);
    assert.ok(m.romaji && m.cue && m.story, `Complete metadata for ${ch}`);
  }
  const seen = new Set();
  for (const slug of ["hiragana-part-1", "hiragana-part-2", "katakana-part-1", "katakana-part-2"]) {
    const loaded = await loadLessonBySlug(slug);
    assert.ok(loaded?.content, `Loaded ${slug}`);
    for (const section of loaded.content.sections) {
      for (const block of section.blocks) {
        if (block.type === "kanaGrid") {
          for (const ch of block.chars) seen.add(ch);
        }
      }
    }
  }
  for (const ch of [...HIRAGANA_CHARS, ...KATAKANA_CHARS]) {
    assert.ok(seen.has(ch), `Kana ${ch} is taught inside a kanaGrid lesson block`);
  }
});

test("published lessons load as complete 10-20 minute narratives and roadmap entries resolve cleanly", async () => {
  assert.equal(PUBLISHED_LESSONS.length, 210);
  assert.equal(
    lessonsForStage("zero").every((lesson) => lesson.available),
    true,
    "All 12 Stage 1 (Zero) lessons are published",
  );
  assert.equal(
    lessonsForStage("n5").every((lesson) => lesson.available),
    true,
    "All 28 Stage 2 (JLPT N5) lessons are published",
  );
  assert.equal(
    lessonsForStage("n4").every((lesson) => lesson.available),
    true,
    "All 34 Stage 3 (JLPT N4) lessons are published",
  );
  assert.equal(
    lessonsForStage("n3").every((lesson) => lesson.available),
    true,
    "All 38 Stage 4 (JLPT N3) lessons are published",
  );
  assert.equal(
    lessonsForStage("n2").every((lesson) => lesson.available),
    true,
    "All 44 Stage 5 (JLPT N2) lessons are published",
  );
  assert.equal(
    lessonsForStage("n1").every((lesson) => lesson.available),
    true,
    "All 54 Stage 6 (JLPT N1) lessons are published",
  );
  for (const meta of CURRICULUM) {
    const loaded = await loadLessonBySlug(meta.slug);
    assert.ok(loaded, `Loaded ${meta.slug}`);
    if (!meta.available) {
      assert.equal(loaded.content, null, `Planned roadmap entry ${meta.slug} resolves with null content`);
      assert.ok(meta.summary.length >= 40 && meta.focusPoints.length >= 3);
      continue;
    }
    assert.equal(loaded.content.slug, meta.slug);

    const { content } = loaded;
    const length = estimateLessonLength(content);
    assert.ok(
      length.words >= 1350,
      `Lesson ${meta.number} (${meta.slug}) has substantial 10-20 min prose (${length.words} words)`,
    );
    assert.ok(
      length.minutes >= 10 && length.minutes <= 20,
      `Lesson ${meta.number} (${meta.slug}) estimates 10-20 min (${length.minutes} min)`,
    );

    assert.ok(content.sections.length >= 4, `Lesson ${meta.number}: at least 4 narrative sections`);
    let scenes = 0;
    let pitfalls = 0;
    for (const section of content.sections) {
      assert.ok(section.id && section.heading, `Lesson ${meta.number}: section id and heading`);
      for (const block of section.blocks) {
        if (block.type === "prose") {
          assert.ok(block.paragraphs.length >= 1, `Lesson ${meta.number}: prose has paragraphs`);
        } else if (block.type === "examples") {
          assert.ok(block.items.length >= 2, `Lesson ${meta.number}: examples block has items`);
          for (const item of block.items) {
            assertValidMarkup(item.jp, item.markup, `${meta.slug} example "${item.jp}"`);
            assert.ok(item.en, `${meta.slug} example translation`);
          }
        } else if (block.type === "scene") {
          scenes++;
          assert.ok(block.lines.length >= 3, `Lesson ${meta.number}: scene "${block.title}" has dialogue turns`);
          for (const line of block.lines) {
            assertValidMarkup(line.jp, line.markup, `${meta.slug} scene line "${line.jp}"`);
            assert.ok(line.speaker && line.en, `${meta.slug} scene speaker and translation`);
          }
        } else if (block.type === "pitfall") {
          pitfalls++;
          assertValidMarkup(block.wrong.jp, block.wrong.markup, `${meta.slug} pitfall wrong`);
          assertValidMarkup(block.right.jp, block.right.markup, `${meta.slug} pitfall right`);
          assert.ok(block.explanation, `${meta.slug} pitfall explanation`);
        }
      }
    }
    assert.ok(scenes >= 2, `Lesson ${meta.number}: includes at least 2 dialogue scenes`);
    assert.ok(pitfalls >= 1, `Lesson ${meta.number}: includes at least 1 comedic pitfall block`);
    assert.ok(content.vocabulary.length >= 8, `Lesson ${meta.number}: includes at least 8 vocabulary entries`);
    assert.equal(content.miniChecks.length, 4, `Lesson ${meta.number}: includes 4 mini-checks`);

    for (const check of content.miniChecks) {
      assert.equal(check.choices.length, 4, `${meta.slug} check ${check.id} has 4 choices`);
      assert.ok(
        Number.isInteger(check.answerIndex) && check.answerIndex >= 0 && check.answerIndex < 4,
        `${meta.slug} check ${check.id} has valid answerIndex`,
      );
      if (check.contextJp) {
        assertValidMarkup(
          check.contextJp,
          check.contextMarkup || check.contextJp,
          `${meta.slug} check ${check.id} context`,
        );
      }
    }

    assert.ok(content.practiceTools.length >= 2, `Lesson ${meta.number}: links to NihongoToolkit practice tools`);
    for (const tool of content.practiceTools) {
      assert.ok(
        existsSync(`${frontendRoot}/${tool.file}`),
        `${meta.slug}: linked practice tool ${tool.file} exists`,
      );
    }
  }
});
