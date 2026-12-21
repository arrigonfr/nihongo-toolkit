import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";
import sharp from "sharp";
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
import { renderLessonInline, renderLessonText } from "../src/lessons/inline-format.js";
import { getSectionMedia, LESSON_MEDIA } from "../src/lessons/lesson-media.js";
import { lessonConjugationTables } from "../src/lessons/conjugation-tables.js";
import { buildCheckpointMaterial, CHECKPOINT_GROUPS, CHECKPOINT_INVENTORY, PILOT_CHECKPOINT } from "../src/lessons/checkpoint-content.js";
import { readingNotesFor, READING_KANJI_BY_LEVEL } from "../src/lessons/reading-notes.js";
import { READING_PRACTICES } from "../src/lessons/reading-practice.js";
import { LESSON_WRAP_UPS } from "../src/lessons/wrap-ups.js";
import {
  hashSource,
  loadKozaLocale,
  localizeKanaMnemonic,
  localizeLessonContent,
  resolveText,
} from "../src/lessons/i18n/index.js";
import { alignFuriganaRuby } from "../src/furigana.js";

const frontendRoot = fileURLToPath(new URL("..", import.meta.url));
const stageOrder = LESSON_STAGES.map((stage) => stage.id);
const MAX_IMAGE_HASH_DISTANCE = 5;

async function differenceHash(image) {
  const pixels = await sharp(image).resize(9, 8, { fit: "fill" }).greyscale().raw().toBuffer();
  let hash = 0n;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      hash = (hash << 1n) | BigInt(pixels[y * 9 + x] > pixels[y * 9 + x + 1]);
    }
  }
  return hash;
}

function hashDistance(left, right) {
  let bits = left ^ right;
  let distance = 0;
  while (bits) {
    distance++;
    bits &= bits - 1n;
  }
  return distance;
}

test("perceptual image hashes stay close for minor visual changes", async () => {
  const image = (center) => Buffer.from(
    `<svg width="64" height="64"><rect width="64" height="64" fill="#222"/><circle cx="${center}" cy="32" r="12" fill="#eee"/></svg>`,
  );
  const first = await differenceHash(image(24));
  const slightlyChanged = await differenceHash(image(25));
  assert.ok(hashDistance(first, slightlyChanged) <= MAX_IMAGE_HASH_DISTANCE);
});

test("authored wrap-ups summarize every lesson without its story", () => {
  for (const meta of PUBLISHED_LESSONS) {
    const text = LESSON_WRAP_UPS[meta.slug];
    assert.ok(text?.trim(), meta.slug);
    assert.doesNotMatch(text, /\b(?:Leo|Mika|Mochi|Kohaku|next lesson)\b/i, meta.slug);
  }
  assert.match(LESSON_WRAP_UPS["hiragana-part-1"], /し.*ち.*つ/);
  assert.match(LESSON_WRAP_UPS["polite-verbs-refusing-karaoke"], /ませんでした/);
  assert.match(LESSON_WRAP_UPS["swiss-army-knife-te-form"], /行って/);
  assert.match(LESSON_WRAP_UPS["last-pour-kissaten-kohaku"], /register/i);
  for (const slug of Object.keys(LESSON_WRAP_UPS)) {
    assert.ok(findLessonMeta(slug), slug);
  }
});

test("pointing lesson illustrations belong to their teaching sections", async () => {
  const { content } = await loadLessonBySlug("pointing-olympics-kosoado");
  for (const [id, index] of [
    ["kosoado-radar", 0],
    ["kono-sono-ano-dono", 0],
    ["kono-sono-ano-dono", 1],
    ["koko-soko-asoko-kochira", 0],
    ["ordering-kudasai-ni-suru", 0],
  ]) {
    assert.ok(content.sections.find((section) => section.id === id)?.blocks[index]);
    const media = getSectionMedia(content.slug, id, index);
    assert.ok(media?.alt && media.caption);
    assert.ok(existsSync(`${frontendRoot}/public${media.src}`), media.src);
  }
  assert.equal(getSectionMedia(content.slug, "missing", 0), null);
  assert.equal(getSectionMedia(content.slug, "kono-sono-ano-dono", 2), null);
});

test("all published teaching sections have unique artwork", async () => {
  const lessons = CURRICULUM;
  assert.equal(lessons.filter((meta) => meta.stage === "zero").length, 12);
  assert.equal(lessons.filter((meta) => meta.stage === "n5").length, 28);
  assert.equal(lessons.filter((meta) => meta.stage === "n4").length, 34);
  assert.equal(lessons.filter((meta) => meta.stage === "n3").length, 38);
  assert.equal(lessons.filter((meta) => meta.stage === "n2").length, 44);
  assert.equal(lessons.filter((meta) => meta.stage === "n1").length, 54);
  const sources = new Set();
  for (const meta of lessons) {
    const { content } = await loadLessonBySlug(meta.slug);
    for (const section of content.sections) {
      assert.ok(section.blocks[0], `${meta.slug}: ${section.id} has an opening block`);
      const media = getSectionMedia(meta.slug, section.id, 0);
      assert.ok(media?.alt?.trim() && media.caption?.trim(), `${meta.slug}: ${section.id} has accessible media text`);
      assert.ok(existsSync(`${frontendRoot}/public${media.src}`), media.src);
      assert.ok(!sources.has(media.src), `${meta.slug}: ${section.id} has a unique illustration`);
      sources.add(media.src);
    }
  }
});

test("lesson illustrations are referenced once and have distinct file contents and appearance", async () => {
  const directory = `${frontendRoot}/public/koza-scenes`;
  const sources = new Set();
  const digests = new Map();
  const visualHashes = [];
  for (const [slug, entry] of Object.entries(LESSON_MEDIA)) {
    const illustrations = [
      entry.hero,
      ...Object.values(entry.scenes ?? {}),
      ...Object.values(entry.sections ?? {}).flatMap((blocks) => Object.values(blocks)),
    ].filter(Boolean);
    for (const illustration of illustrations) {
      assert.ok(illustration.src.startsWith("/koza-scenes/"), `${slug}: invalid illustration path`);
      const name = illustration.src.slice("/koza-scenes/".length);
      assert.ok(!sources.has(name), `${slug}: ${name} is referenced more than once`);
      sources.add(name);
      const image = readFileSync(`${directory}/${name}`);
      const digest = createHash("sha256").update(image).digest("hex");
      assert.ok(!digests.has(digest), `${name} duplicates ${digests.get(digest)}`);
      digests.set(digest, name);
      const visualHash = await differenceHash(image);
      for (const [otherName, otherHash] of visualHashes) {
        const distance = hashDistance(visualHash, otherHash);
        assert.ok(
          distance > MAX_IMAGE_HASH_DISTANCE,
          `${name} visually duplicates ${otherName} (difference hash distance ${distance}/64)`,
        );
      }
      visualHashes.push([name, visualHash]);
    }
  }
  assert.deepEqual(readdirSync(directory).sort(), [...sources].sort(), "all Kōza scene assets must be referenced");
});

test("reading practices cover grammar groups with original, annotated dialogues and translations", () => {
  const groups = CHECKPOINT_GROUPS.filter((group) => group.start >= 10);
  assert.deepEqual(Object.keys(READING_PRACTICES), groups.map((group) => group.id));
  const dialogues = new Set();
  for (const group of groups) {
    const passages = READING_PRACTICES[group.id];
    assert.equal(passages.length, 2, group.id);
    for (const passage of passages) {
      assert.ok(passage.title && passage.lines.length >= 3, group.id);
      const dialogue = passage.lines.map((line) => line.markup).join("");
      assert.ok(!dialogues.has(dialogue), group.id);
      dialogues.add(dialogue);
      for (const line of passage.lines) {
        assert.ok(line.en && /[ぁ-んァ-ン]/u.test(line.markup), group.id);
        const plain = line.markup.replace(/\{([^{}|]+)\|([^{}]+)\}/g, (_, word, reading) => {
          assert.match(alignFuriganaRuby(word, reading), /<ruby>/, `${group.id}: ${word}`);
          return "";
        });
        assert.doesNotMatch(plain, /[{}|]|\p{Script=Han}/u, `${group.id}: ${line.markup}`);
      }
    }
  }
  for (const [id, pattern] of [
    ["13-14", /ませんでした/],
    ["50-52", /たら/],
    ["113-115", /いたしかねます/],
    ["157-158", /べからず/],
  ]) {
    assert.match(READING_PRACTICES[id].flatMap((passage) => passage.lines).map((line) => line.markup).join(""), pattern);
  }
});

test("revised reading passages practice their lesson targets and preserve the intended translations", async () => {
  const checks = [
    ["82-84", 1, 1, /人気.*わけ/, /must be popular/],
    ["87-89", 0, 2, /つい/, /found myself/],
    ["133-136", 1, 1, /買.*わないことには.*できません/, /can't cook unless/],
    ["166-169", 1, 1, /ためしがありません/, /never come home late without/],
    ["206-210", 0, 1, /出会.*えるとは.*思.*いませんでした/, /never thought/],
  ];
  for (const [id, passageIndex, lineIndex, grammar, meaning] of checks) {
    const line = READING_PRACTICES[id][passageIndex].lines[lineIndex];
    assert.match(line.markup, grammar, id);
    assert.match(line.en, meaning, id);
  }
  const localizedMeanings = {
    es: [/debe de ser popular/, /sin pensarlo/, /no podemos cocinar si no compramos/, /nunca ha llegado tarde.*sin avisar/, /Nunca pensé/],
    pt: [/deve ser popular/, /sem pensar/, /não podemos cozinhar se não comprarmos/, /nunca chegou tarde.*sem avisar/, /Nunca imaginei/],
  };
  for (const [locale, meanings] of Object.entries(localizedMeanings)) {
    const bundle = await loadKozaLocale(locale);
    for (const [index, [id, passageIndex, lineIndex]] of checks.entries()) {
      assert.match(bundle.readingPractices[id][passageIndex].lines[lineIndex], meanings[index], `${locale}: ${id}`);
    }
  }
});

test("reading notes distinguish sourced character estimates from word estimates", () => {
  const rows = readFileSync(new URL("../kanji/catalogue.jsonl", import.meta.url), "utf8")
    .trim().split("\n").slice(1).map(JSON.parse);
  const catalogue = new Map(rows.map((row) => [row.character, row.jlpt]));
  const noteLevels = new Map(Object.entries(READING_KANJI_BY_LEVEL)
    .flatMap(([level, characters]) => [...characters].map((character) => [character, Number(level)])));
  for (const [character, level] of noteLevels) {
    assert.equal(level, catalogue.get(character), character);
  }
  for (const group of CHECKPOINT_GROUPS.filter((item) => item.start >= 10)) {
    for (const [index, passage] of READING_PRACTICES[group.id].entries()) {
      const text = passage.lines.map((line) => line.markup.replace(/\{([^{}|]+)\|[^{}]+\}/g, "$1")).join("");
      const stage = group.stage === "zero" ? 6 : Number(group.stage.slice(1));
      const expected = [...new Set([...text])]
        .filter((character) => catalogue.get(character) && catalogue.get(character) < stage)
        .map((character) => ({ character, level: catalogue.get(character) }));
      const notes = readingNotesFor(group.id, group.stage, index, passage);
      assert.deepEqual(notes.kanji, expected, `${group.id}, passage ${index + 1}`);
      for (const item of notes.vocabulary) {
        assert.ok(item.level < stage && item.word && item.reading && item.en && item.es && item.pt, group.id);
      }
    }
  }
  const rain = READING_PRACTICES["26-29"][0];
  assert.match(rain.lines.map((line) => line.markup).join(""), /\{傘\|かさ\}/);
  assert.ok(readingNotesFor("26-29", "n5", 0, rain).kanji.some((item) => item.character === "傘" && item.level === 1));
  const menu = readingNotesFor("26-29", "n5", 1, READING_PRACTICES["26-29"][1]).vocabulary;
  assert.ok(menu.some((item) => item.word === "メニュー" && item.level === 2 && item.es === "menú" && item.pt === "cardápio"));
});

test("beginner checkpoint reviews the lesson vocabulary and provides answerable practice", async () => {
  const lesson = await loadLessonBySlug(PILOT_CHECKPOINT.afterLesson);
  assert.equal(lesson.meta.number, 14);
  for (const word of PILOT_CHECKPOINT.words) {
    assert.ok(lesson.content.vocabulary.some((item) => item.word === word.word));
  }
  assert.deepEqual(new Set(PILOT_CHECKPOINT.questions.map((question) => question.category)), new Set(["Grammar", "Vocabulary", "Kanji"]));
  for (const question of PILOT_CHECKPOINT.questions) {
    assert.ok(question.answerIndex >= 0 && question.answerIndex < question.choices.length);
    assert.equal(new Set(question.choices).size, question.choices.length);
    assert.ok(question.explanation);
  }
});

test("topic reviews cover every lesson with coherent vocabulary and retryable questions", async () => {
  let next = 1;
  const words = new Set();
  const characters = new Set();
  assert.deepEqual(Object.keys(CHECKPOINT_INVENTORY), CHECKPOINT_GROUPS.map((group) => group.id));
  const catalogue = new Map(readFileSync(new URL("../kanji/catalogue.jsonl", import.meta.url), "utf8")
    .trim().split("\n").slice(1).map(JSON.parse).map((row) => [row.character, row.jlpt]));
  for (const group of CHECKPOINT_GROUPS) {
    assert.equal(group.start, next, `no gap before ${group.id}`);
    assert.equal(CURRICULUM[group.start - 1].stage, group.stage);
    assert.equal(CURRICULUM[group.end - 1].stage, group.stage);
    const lessons = await Promise.all(CURRICULUM.slice(group.start - 1, group.end).map((meta) => loadLessonBySlug(meta.slug)));
    const material = buildCheckpointMaterial(group, lessons.map((lesson) => lesson.content));
    const inventory = CHECKPOINT_INVENTORY[group.id];
    assert.ok(material.vocabulary.some((item) => item.word === group.anchor), group.id);
    assert.equal(material.vocabulary.length, inventory.words.length);
    assert.deepEqual(material.kanji.map((item) => item.character), inventory.characters);
    for (const item of inventory.words) {
      assert.ok(!words.has(item.word), `${group.id}: repeated ${item.word}`);
      words.add(item.word);
      if (group.stage === "zero") {
        assert.match(item.word, /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u);
      } else {
        assert.equal(item.level, Number(group.stage.slice(1)), `${group.id}: ${item.word}`);
      }
    }
    if (group.stage === "zero") assert.equal(material.kanji.length, 0, group.id);
    else assert.ok(material.kanji.length, `${group.id}: no level-matched kanji`);
    for (const item of material.kanji) {
      assert.ok(!characters.has(item.character), `${group.id}: repeated ${item.character}`);
      assert.equal(catalogue.get(item.character), Number(group.stage.slice(1)), `${group.id}: ${item.character}`);
      characters.add(item.character);
    }
    assert.equal(material.questions.filter((question) => question.id.startsWith("lesson-")).length, lessons.length);
    for (const question of material.questions) {
      assert.ok(question.answerIndex >= 0 && question.answerIndex < question.choices.length, `${group.id}: ${question.id}`);
      assert.equal(new Set(question.choices).size, question.choices.length, `${group.id}: ${question.id}`);
      assert.ok(question.explanation, `${group.id}: ${question.id}`);
    }
    const readingQuestion = material.questions.find((question) => question.id === "vocabulary");
    assert.ok(!readingQuestion.prompt.includes(readingQuestion.choices[readingQuestion.answerIndex]), `${group.id}: prompt does not reveal the answer`);
    for (const [index, item] of material.kanji.entries()) {
      const question = material.questions.find((entry) => entry.id === (index === 0 ? "kanji" : `kanji-${index}`));
      const example = material.vocabulary.find((word) => word.word.includes(item.character));
      assert.ok(example, group.id);
      assert.ok(question.prompt.startsWith(`Which character appears in ${example.reading} (“`), group.id);
      assert.ok(!question.prompt.includes(item.character), `${group.id}: kanji prompt does not reveal the answer`);
      assert.equal(question.choices[question.answerIndex], item.character, group.id);
      assert.ok(question.explanation.includes(example.word), group.id);
      assert.ok(question.choices.filter((_, choiceIndex) => choiceIndex !== question.answerIndex).every((choice) => !example.word.includes(choice)), group.id);
      assert.ok(material.vocabulary.some((word) => word.word.includes(item.character)), group.id);
    }
    next = group.end + 1;
  }
  assert.equal(next, CURRICULUM.length + 1);
  assert.ok(Object.values(CHECKPOINT_INVENTORY).some((item) => item.characters.length > 3));
});

test("curated checkpoint vocabulary remains available in each localized lesson", async () => {
  for (const locale of ["es", "pt"]) {
    const bundle = await loadKozaLocale(locale);
    for (const group of CHECKPOINT_GROUPS) {
      const loaded = await Promise.all(CURRICULUM.slice(group.start - 1, group.end).map((meta) => loadLessonBySlug(meta.slug)));
      const lessons = loaded.map(({ content }) => localizeLessonContent(content, bundle, locale).content);
      const material = buildCheckpointMaterial(group, lessons);
      assert.deepEqual(material.vocabulary.map((item) => item.word), CHECKPOINT_INVENTORY[group.id].words.map((item) => item.word), `${locale}: ${group.id}`);
      assert.ok(material.vocabulary.every((item) => item.meaning), `${locale}: ${group.id}`);
    }
  }
});

test("lesson conjugation tables show the taught paradigms and irregular forms", () => {
  const [polite] = lessonConjugationTables("polite-verbs-refusing-karaoke", "four-masu-tenses");
  assert.deepEqual(polite.rows[0].cells.map((cell) => cell.word), ["食べます", "食べません", "食べました", "食べませんでした"]);
  const [ii] = lessonConjugationTables("two-adjectives-judgmental-cat", "impostors-and-ii");
  assert.deepEqual(ii.rows[1].cells.map((cell) => cell.word), ["よかった", "よくなかった", "よかったです", "よくなかったです"]);
  const [te] = lessonConjugationTables("swiss-army-knife-te-form", "building-te-form");
  const forms = Object.fromEntries(te.rows.map((row) => [row.example.word, row.cells[0].word]));
  assert.equal(forms.行く, "行って");
  assert.equal(forms.書く, "書いて");
  assert.equal(forms.来る, "来て");
  const [, mixed] = lessonConjugationTables("casual-speech-without-dueling-boss", "four-plain-forms");
  assert.deepEqual(mixed.rows.at(-1).cells.map((cell) => cell.word), ["雨だった", "雨ではなかった", "雨でした", "雨ではありませんでした"]);
  assert.deepEqual(lessonConjugationTables("polite-verbs-refusing-karaoke", "three-verb-tribes"), []);
});

test("additional formation lessons show the relevant forms and irregular examples", async () => {
  const cases = [
    ["i-am-not-an-iced-coffee", "polite-negatives-janai-desu", "学生", "学生ではありません"],
    ["adjectives-adverbs-becoming", "adjectives-to-adverbs", "いい", "よく"],
    ["adjectives-adverbs-becoming", "chaining-adjectives", "静か", "静かで"],
    ["cat-on-the-counter-iru-aru", "iru-vs-aru", "ある", "ない"],
    ["requests-permission-and-rules", "requests-te-and-naide", "来る", "来ないでください"],
    ["still-eating-or-already-married", "three-jobs-of-teiru", "行く", "行っていませんでした"],
    ["prepared-states-and-without-doing", "without-doing-naide", "する", "しないで"],
    ["wants-and-intentions", "want-to-do-tai", "飲む", "飲みたくなかったです"],
    ["experiences-abilities-tari", "ta-form-and-experience", "行く", "行った"],
    ["experiences-abilities-tari", "representative-actions-tari", "書く", "書いたり"],
    ["casual-speech-without-dueling-boss", "past-continuous-te-ita", "食べる", "食べていた"],
    ["potential-verbs-can-do", "potential-conjugation", "する", "できませんでした"],
    ["conditionals-to-and-ba", "hypothetical-ba", "いい", "よくなければ"],
    ["conditionals-tara-and-nara", "all-purpose-tara", "雨", "雨ではなかったら"],
    ["volitional-and-plans", "volitional-conjugation", "来る", "来よう"],
    ["passive-voice-n4", "passive-conjugation", "飲む", "飲まれなかった"],
    ["causative-and-causative-passive-n4", "causative-conjugation", "する", "させる"],
    ["causative-and-causative-passive-n4", "causative-passive-saserareru", "飲む", "飲まされる"],
    ["adjectives-adverbs-becoming", "too-much-sugiru", "よすぎる", "よすぎませんでした"],
    ["adjectives-adverbs-becoming", "becoming-naru", "よくなる", "よくなりました"],
    ["polite-prefixes-and-how-to", "verb-stem-plus-kata", "来る", "来方"],
    ["prepared-states-and-without-doing", "prepared-state-te-aru", "書いてある", "書いてなかった"],
    ["wants-and-intentions", "want-a-thing-ga-hoshii", "食べたがる", "食べたがりました"],
    ["must-do-and-friendly-advice", "obligation-must-do", "する", "しなくてもいいです"],
    ["explaining-yourself-ndesu", "how-to-attach-ndesu", "雨", "雨なんです"],
    ["explaining-yourself-ndesu", "how-to-attach-ndesu", "静か", "静かではなかったんです"],
    ["noun-modifiers-relative-clauses", "adjective-to-noun-sa", "いい", "よさ"],
    ["easy-hard-yasui-nikui-zurai", "yasui-easy-and-prone", "飲みやすい", "飲みやすくなかったです"],
    ["easy-hard-yasui-nikui-zurai", "nikui-objective-difficulty", "行きにくい", "行きにくかった"],
    ["easy-hard-yasui-nikui-zurai", "zurai-emotional-physical-friction", "食べづらい", "食べづらくない"],
    ["asking-favors-te-hoshii", "wanting-others-te-hoshii", "来てほしい", "来てほしかった"],
    ["conditionals-to-and-ba", "hypothetical-ba", "静か", "静かでなければ"],
    ["conditionals-tara-and-nara", "contextual-nara", "静か", "静かなら"],
    ["trying-prepping-regret", "try-and-see-te-miru", "飲んでみる", "飲んでみました"],
    ["trying-prepping-regret", "prep-ahead-te-oku", "行っておく", "行っておかなかった"],
    ["trying-prepping-regret", "regret-completion-te-shimau", "飲んでしまう", "飲んでしまいました"],
    ["making-changes-and-mama", "making-changes-ku-suru-ni-suru", "静かにする", "静かにしませんでした"],
    ["starting-continuing-finishing", "hajimeru-vs-dasu", "食べ始める", "食べ始めなかった"],
    ["starting-continuing-finishing", "hajimeru-vs-dasu", "食べ出す", "食べ出しました"],
    ["starting-continuing-finishing", "tsuzukeru-continuing", "勉強し続ける", "勉強し続けません"],
    ["starting-continuing-finishing", "owaru-finishing-completely", "読み終わる", "読み終わった"],
    ["purpose-and-necessity", "formal-obligation-nakereba", "来る", "来なければなりません"],
    ["commands-nasai-and-na", "firm-guidance-nasai", "来る", "来なさい"],
    ["commands-nasai-and-na", "firm-guidance-nasai", "来る", "来るな"],
    ["two-faces-of-souda", "visual-appearance-souda", "よさそう", "よさそうでした"],
    ["seems-like-youda-mitai-rashii", "external-hearsay-and-typicality-rashii", "春らしい", "春らしくない"],
    ["senses-noticing-and-garu", "third-person-garu-and-gari", "寒がる", "寒がらなかった"],
    ["first-steps-honorific-keigo", "golden-rule-of-keigo", "いらっしゃる", "いらっしゃいました"],
    ["first-steps-honorific-keigo", "productive-o-ni-naru", "お読みになる", "お読みになりました"],
    ["first-steps-humble-keigo", "humble-itashimasu", "いたす", "いたしました"],
    ["without-doing-zuni-irarenai", "without-doing-zuni", "する", "せずに"],
    ["tendencies-darake-gachi-ppoi", "ppoi-and-teki", "忘れっぽい", "忘れっぽかった"],
    ["compound-verbs-part-1", "jumbo-ramen-and-proposal-scene", "食べ切る", "食べ切らなかった"],
    ["compound-verbs-part-1", "kiru-and-kirenai", "食べ切る", "食べ切れなかった"],
    ["compound-verbs-part-2", "mystery-novel-scene", "信じがたい", "信じがたかった"],
    ["surviving-conference-room-keigo", "tamae-superior-command", "する", "したまえ"],
    ["respectful-humble-baito-keigo", "productive-keigo-templates", "お持ちする", "お持ちしました"],
    ["cushion-words-business-emails", "kanenai-risk-warning", "言いかねる", "言いかねない"],
    ["classic-negatives-zaru-o-enai", "classical-nu-and-nebanaranai", "する", "せぬ"],
    ["classic-negatives-zaru-o-enai", "zaru-o-enai-no-choice", "来る", "来ざるを得ない"],
    ["will-not-and-cannot-afford-n2", "mai-and-youka-maika", "飲む", "飲むまい"],
    ["possible-impossible-eru-kkonai", "eru-uru-and-enai", "あり得る", "あり得ませんでした"],
    ["written-conjunctions-news", "renyoukei-chaining", "行く", "行き"],
    ["classical-prohibitions-bekarazu", "bekarazu-bekarazaru", "する", "するべからざる"],
    ["beku-and-ngatameni-n1", "beku-ngatameni", "する", "せんがために"],
    ["cannot-leave-undone-okanai", "zuniha-okanai-temiseru", "する", "せずにはおかない"],
    ["forced-by-fate-yoginaku", "hame-shimatsu-zujimai", "する", "せずじまい"],
    ["not-even-dani-sura-taritomo", "zutomo-moshinaide", "する", "せずとも"],
    ["no-matter-youga-youto", "paired-extremes-izureni", "する", "するまい"],
    ["vivid-similes-nbakarini", "n1-197-nbakarini-tobakarini", "する", "せんばかりに"],
  ];
  for (const [slug, sectionId, example, expected] of cases) {
    const lesson = await loadLessonBySlug(slug);
    assert.ok(lesson.content.sections.some((section) => section.id === sectionId), `${slug}: section exists`);
    const tables = lessonConjugationTables(slug, sectionId);
    assert.ok(tables.some((table) => table.rows.some((row) =>
      row.example.word === example && row.cells.some((cell) => cell.word === expected)
    )), `${slug}: ${example} includes ${expected}`);
  }
});

test("lesson emphasis is styled, nested, and escaped without swallowing unmatched markers", () => {
  assert.equal(
    renderLessonInline("Use **`は`** and *not* <script> & `を`."),
    'Use <strong class="koza-inline-strong"><span class="koza-inline-term">は</span></strong> and <em class="koza-inline-emphasis">not</em> &lt;script&gt; &amp; <span class="koza-inline-term">を</span>.',
  );
  assert.equal(renderLessonInline("Unclosed **marker and `term"), "Unclosed **marker and `term");
});

test("lesson text renders authored lists and nested examples without splitting ordinary prose", () => {
  assert.equal(
    renderLessonText("Intro:\n1. **First**\n   • `例` <example>\n   • Another\n2. Second\nClosing sentence."),
    '<p>Intro:</p><ol class="koza-text-list"><li value="1"><strong class="koza-inline-strong">First</strong><ul class="koza-text-list"><li><span class="koza-inline-term">例</span> &lt;example&gt;</li><li>Another</li></ul></li><li value="2">Second</li></ol><p>Closing sentence.</p>',
  );
  assert.equal(renderLessonText("A, B, and C are examples."), "<p>A, B, and C are examples.</p>");
});

test("Kōza locale catalogs cover stages, cast, 92 kana cards, and all 210 published lessons with zero fallback", async () => {
  const coveredSlugs = CURRICULUM.map((meta) => meta.slug);
  assert.equal(coveredSlugs.length, 210);
  for (const locale of ["es", "pt"]) {
    const bundle = await loadKozaLocale(locale);
    assert.ok(bundle, locale);
    assert.equal(Object.keys(bundle.stages).length, LESSON_STAGES.length, `${locale} stages`);
    for (const ch of [...HIRAGANA_CHARS, ...KATAKANA_CHARS]) {
      const loc = localizeKanaMnemonic(getKanaMnemonic(ch), bundle, locale);
      assert.equal(loc._lang, locale, `${locale} kana ${ch}`);
      assert.equal(loc._fallback, false, `${locale} kana ${ch} fallback`);
      assert.ok(loc.cue && loc.story, `${locale} kana ${ch} text`);
    }
    for (const slug of coveredSlugs) {
      const { content } = await loadLessonBySlug(slug);
      const res = localizeLessonContent(content, bundle, locale);
      assert.equal(res.fallback, false, `${locale} ${slug} zero English fallback`);
      assert.equal(res.lang, locale, `${locale} ${slug} lang`);
      assert.equal(res.content.slug, content.slug);
      assert.deepEqual(
        res.content.miniChecks.map((c) => c.answerIndex),
        content.miniChecks.map((c) => c.answerIndex),
        `${locale} ${slug} answerIndex preserved`,
      );
      assert.deepEqual(
        res.content.vocabulary.map((v) => v.word),
        content.vocabulary.map((v) => v.word),
        `${locale} ${slug} Japanese vocab preserved`,
      );
    }
  }
  const stale = resolveText("Original", { text: "Viejo", sourceHash: hashSource("Different") }, "es");
  assert.equal(stale.fallback, true);
  assert.equal(stale.stale, true);
  assert.equal(stale.lang, "en");
});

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
