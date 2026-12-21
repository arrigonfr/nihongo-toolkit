import { DatabaseSync } from "node:sqlite";
import { writeFile, readFile } from "node:fs/promises";
import { englishGlosses, sourceHash } from "../backend/src/content-translations.js";
import { CURRICULUM, loadLessonBySlug } from "../frontend/src/lessons/curriculum.js";

// Exact dictionary spellings from the lessons and examples, plus related
// supplements. 仲良し reinforces the 親しい仲 example in lessons 123–125.
// Zero entries use the authored kana form.
const selections = {
  "1-3": "あい いえ すし かさ ねこ いぬ さかな くつ はな ほし やま かわ",
  "4-6": "アイス ケーキ タクシー テニス ノート ラーメン シャツ ホテル カメラ パン かぎ",
  "7-9": "はし=箸 あめ=雨 みず=水 はつおん=発音 カフェ",
  "10-12": "はじめまして こちらこそ おはようございます いただきます ただいま",
  "13-14": "食べる 飲む 行く 誰 会社 図書館",
  "15-17": "これ それ あれ いつ いくら どうして 店 人",
  "18-19": "半 いつも よく 毎朝 時間",
  "20-21": "なる 辛い 寒い 難しい 甘い 高い",
  "22-25": "隣 近く 一緒に お皿 妹 銀行",
  "26-29": "それから もう まだ 並べる 砂糖 階段 友達",
  "30-32": "海 映画館 音楽 写真 料理 上手",
  "33-34": "登る どちら 冬 春 秋 大きい",
  "35-37": "着く でも しかし 寝る 前",
  "38-40": "返す 使う 天気 持つ",
  "41-44": "調べる 正しい 神社 思う 普通",
  "45-47": "乾く 見つける 見える 聞こえる 美術館",
  "48-49": "役に立つ 手伝う 運ぶ 連絡",
  "50-52": "乗り換える 地震 もし 景色 場合",
  "53-54": "予定 焼く 戻る 寄る 今度",
  "55-56": "布団 壊す 壊れる 割れる 直る 安心",
  "57-59": "習慣 途中 続ける 始める 変わる",
  "60-61": "さっき 包む 留守 過ぎる 送る",
  "62-64": "選ぶ 危険 通る 返事 必要",
  "65-67": "雲 台風 におい 気",
  "68-70": "それに または やっと ぜひ 試験",
  "71-72": "ほめる 建てる 招待 踏む",
  "73-74": "いらっしゃる なさる 召し上がる 参る 申す 会議",
  "75-76": "栄養 時期 つまり さて ところで 地方",
  "77-78": "記念 間違い 正直 確認 健康",
  "79-81": "許可 悩む 服装 書類 文句",
  "82-84": "記事 情報 我慢 普段 人気",
  "85-86": "まさか 噂 恩 遅刻 集中",
  "87-89": "結局 緊張 協力 成功 結果",
  "90-92": "一度に 最中 突然 海外 発車",
  "93-95": "物価 上達 どうしても 気温 発展",
  "96-98": "ところが だけど それとも 清潔 苦手",
  "99-101": "内容 豊富 雰囲気 予算",
  "102-104": "混雑 改善 管理 地域 調査",
  "105-107": "翼 不思議 不足 具体",
  "108-109": "構成 話し合う 通す 表現 部分",
  "110-112": "わざと ふと いたずら 当時 一体 範囲",
  "113-115": "敬語 撮影 資料 日程 期限",
  "116-119": "名作 体制 見直す 出張 対策 停止",
  "120-122": "快晴 見出し 素人 目安 平日",
  "123-125": "月日 響く 応援 日当たり 仲良し",
  "126-129": "売れ行き 相違 姿勢 接近",
  "130-132": "せめて 格別 悔しい 四季 名物",
  "133-136": "険しい 屋外 特定 国籍 祝日",
  "137-140": "解散 それなのに 弱点 通勤 線路",
  "141-144": "方針 膨らむ 作成 公式 当日",
  "145-148": "普及 夕立 周辺 深まる 防止",
  "149-151": "油断 一応 どうせ とっくに いよいよ",
  "152-154": "氏名 問い合わせ 手続き 夜間 整備 看板",
  "155-156": "すっきり うっかり ふわふわ おしゃれ 古典 乾杯",
  "157-158": "軽率 正当 妥協 行為 点検",
  "159-162": "弁償 損失 放置 廃棄 悪化",
  "163-165": "成り立つ 復旧 真相 品質 非難 企画",
  "166-169": "脚本 余地 頑丈 英雄 根本",
  "170-172": "心強い 調和 象徴 完璧 個性",
  "173-176": "無断 生身 対面 未定 情熱 負担 挑戦",
  "177-179": "顧みる 練る 几帳面 不況 業績",
  "180-183": "受け止める 契機 かつて 手遅れ 公演",
  "184-187": "台無し 受け継ぐ 審査 交渉 励ます",
  "188-190": "誠実 指摘 不在 出費 取材",
  "191-194": "実態 規約 上陸 前提 改定",
  "195-198": "貫禄 昇進 禁物 世代 傾ける",
  "199-201": "尽くす 損なう 到達 伴う 体力",
  "202-205": "並み 敢えて 案の定 さぞ とりわけ 無難 ゆとり",
  "206-210": "実質 取り組む 迅速 成果 読者",
};

const glossOrder = {
  文句: [1, 0],
  予算: [1, 0],
  作成: [1, 2],
  いよいよ: [3, 0],
};
const db = new DatabaseSync("backend/data/nihon.sqlite", { readOnly: true });
const lookup = db.prepare("SELECT word_id, word, reading, jlpt, meanings FROM vocabulary WHERE word = ? AND jlpt = ? ORDER BY reading, id");
const wordLookup = db.prepare("SELECT jmdict_id, senses FROM words WHERE id = ?");
const hasTranslations = Boolean(
  db.prepare("SELECT 1 FROM sqlite_master WHERE type = 'table' AND name = 'content_translations'").get(),
);
const senseTranslationLookup = hasTranslations
  ? db.prepare("SELECT lang, value, source_hash FROM content_translations WHERE kind = 'sense' AND item_id = ?")
  : null;
const kanjiLookup = db.prepare("SELECT jlpt, jlpt_source FROM kanjis WHERE character = ?");
const output = {};
const usedWords = new Set();
const usedKanji = new Set();

async function supplementalTranslations(wordId, word) {
  if (!senseTranslationLookup || wordId == null) return undefined;
  const wordRow = wordLookup.get(wordId);
  if (!wordRow) return undefined;
  const senses = JSON.parse(wordRow.senses);
  const byLang = { es: [], pt: [] };
  for (let index = 0; index < senses.length; index++) {
    const english = englishGlosses(senses[index]);
    if (!english.length) continue;
    const rows = senseTranslationLookup.all(`${wordRow.jmdict_id}:${index}`);
    if (!rows.length) continue;
    const expectedHash = await sourceHash(english);
    for (const row of rows) {
      if ((row.lang !== "es" && row.lang !== "pt") || row.source_hash !== expectedHash) continue;
      for (const gloss of JSON.parse(row.value)) {
        if (gloss && !byLang[row.lang].includes(gloss)) byLang[row.lang].push(gloss);
      }
    }
  }
  const translations = {};
  for (const lang of ["es", "pt"]) {
    const list = byLang[lang];
    if (!list.length) continue;
    const ordered = glossOrder[word]?.map((i) => list[i]).filter(Boolean);
    const chosen = ordered?.length ? ordered : list.slice(0, 3);
    if (chosen.length) translations[lang] = chosen.join("; ");
  }
  return Object.keys(translations).length ? translations : undefined;
}
try {
  const revisionsRow = db.prepare("SELECT value FROM metadata WHERE key = ?").get("revisions");
  if (!revisionsRow) throw new Error("Dictionary revision metadata is missing");
  const revisions = JSON.parse(revisionsRow.value);
  if (revisions.openJlptRevision !== "0d1d3410bec90bd4098a7c72de820543cb4f707c" ||
      revisions.dictionaryRelease !== "3.6.2+20261019180022") {
    throw new Error("The imported dictionary revision does not match the checkpoint source");
  }
  let next = 1;
  for (const [id, selection] of Object.entries(selections)) {
    const [start, end] = id.split("-").map(Number);
    if (start !== next || !CURRICULUM[end - 1] || CURRICULUM[start - 1].stage !== CURRICULUM[end - 1].stage) {
      throw new Error(`Invalid checkpoint range ${id}`);
    }
    const group = { id, start, end, stage: CURRICULUM[start - 1].stage };
    next = end + 1;
    const lessons = await Promise.all(CURRICULUM.slice(group.start - 1, group.end).map((meta) => loadLessonBySlug(meta.slug)));
    const words = [];
    for (const token of selection.split(" ")) {
      const [word, original = word] = token.split("=");
      if (usedWords.has(word)) throw new Error(`${group.id}: repeated word ${word}`);
      usedWords.add(word);
      const authored = lessons.flatMap(({ content }, index) =>
        content.vocabulary.filter((item) => item.word === original)
          .map((item) => ({ ...item, lessonNumber: group.start + index })),
      );
      if (group.stage === "zero") {
        const item = authored.find((entry) => entry.reading === word);
        if (!item) throw new Error(`${group.id}: no authored kana for ${token}`);
        words.push({ word, reading: word, lessonNumber: item.lessonNumber, original });
        continue;
      }
      const level = Number(group.stage.slice(1));
      const matches = lookup.all(word, level);
      if (!matches.length) throw new Error(`${group.id}: ${word} has no N${level} estimate`);
      const item = authored.find((entry) => matches.some((row) => row.reading === entry.reading));
      const row = item ? matches.find((entry) => entry.reading === item.reading) : matches[0];
      const meanings = JSON.parse(row.meanings);
      if (!meanings.length) throw new Error(`${group.id}: ${word} has no meaning`);
      const selectedMeanings = glossOrder[word]?.map((index) => meanings[index]) || meanings.slice(0, 3);
      if (selectedMeanings.some((meaning) => !meaning)) throw new Error(`${group.id}: missing selected meaning for ${word}`);
      const translations = item ? undefined : await supplementalTranslations(row.word_id, word);
      words.push({
        word,
        reading: row.reading,
        level,
        ...(item
          ? { lessonNumber: item.lessonNumber }
          : { meaning: selectedMeanings.join("; "), ...(translations ? { translations } : {}) }),
      });
    }
    const characters = [...new Set(words.flatMap((item) => [...item.word]))]
      .filter((character) => {
        if (group.stage === "zero" || usedKanji.has(character)) return false;
        const record = kanjiLookup.get(character);
        return record?.jlpt === Number(group.stage.slice(1)) &&
          ["OpenJLPT / Waller", "OpenJLPT supplementary estimate"].includes(record.jlpt_source);
      });
    if (group.stage !== "zero" && !characters.length) {
      throw new Error(`${group.id}: no unused, sourced N${group.stage.slice(1)} kanji`);
    }
    for (const character of characters) usedKanji.add(character);
    output[group.id] = { words, characters };
  }
  if (next !== CURRICULUM.length + 1) throw new Error("Checkpoint selections do not cover the curriculum");
} finally {
  db.close();
}

const json = `${JSON.stringify(output, null, 2)}\n`;
const path = new URL("../frontend/src/lessons/checkpoint-inventory.json", import.meta.url);
if (process.argv.includes("--check")) {
  if (await readFile(path, "utf8") !== json) throw new Error("Checkpoint inventory differs from the sourced selection");
} else {
  await writeFile(path, json);
}
