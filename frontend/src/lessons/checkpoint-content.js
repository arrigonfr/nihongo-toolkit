// @ts-check

import inventoryData from "./checkpoint-inventory.json" with { type: "json" };
import { CURRICULUM } from "./curriculum.js";

/** @type {Record<string, {words: Array<{word: string, reading: string, level?: number, lessonNumber?: number, original?: string, meaning?: string, translations?: Record<string, string>}>, characters: string[]}>} */
export const CHECKPOINT_INVENTORY = inventoryData;

export const PILOT_CHECKPOINT = {
  id: "after-14",
  afterLesson: "polite-verbs-refusing-karaoke",
  words: [
    { word: "食べる", reading: "たべる" },
    { word: "飲む", reading: "のむ" },
    { word: "行く", reading: "いく" },
  ],
  kanji: [
    { character: "食", mnemonic: "Picture a covered bowl of food: lift the lid before you eat." },
    { character: "飲", mnemonic: "Picture food on one side and an open mouth on the other, ready for a drink." },
    { character: "行", mnemonic: "Picture crossing paths at an intersection: choose a direction and go." },
  ],
  questions: [
    {
      id: "particle",
      category: "Grammar",
      prompt: "Which particle marks 誰 as the unknown subject in ‘Who will come?’",
      choices: ["は", "が", "を"],
      readings: ["", "", ""],
      answerIndex: 1,
      explanation: "誰が来ますか asks who will come: が marks the unknown subject.",
    },
    {
      id: "grammar",
      category: "Grammar",
      prompt: "Which form means ‘did not drink’ politely?",
      choices: ["飲みます", "飲みました", "飲みませんでした"],
      readings: ["のみます", "のみました", "のみませんでした"],
      answerIndex: 2,
      explanation: "飲み is the stem; ませんでした makes the polite past negative.",
    },
    {
      id: "vocabulary",
      category: "Vocabulary",
      prompt: "Which word means ‘to eat’?",
      choices: ["行く", "食べる", "飲む"],
      readings: ["いく", "たべる", "のむ"],
      answerIndex: 1,
      explanation: "食べる (たべる) means to eat; 飲む means to drink.",
    },
    {
      id: "kanji",
      category: "Kanji",
      prompt: "Which kanji appears in のむ (“to drink”)?",
      choices: ["食", "行", "飲"],
      readings: ["", "", ""],
      answerIndex: 2,
      explanation: "飲 appears in 飲む, read のむ. The kana む completes this word.",
    },
  ],
};

// Retain the original lesson anchors and imaginative character cues; the
// featured words and their quiz anchors now come from the sourced inventory.
const groups = [
  [3, "あい"],
  [6, "アイス"],
  [9, "雨", "雨", "Picture raindrops caught beneath the roof of 雨."],
  [12, "私", "私", "Picture a private label saying 私 on your own bag: it belongs to me."],
  [14, "食べる", "食", "Picture a covered bowl of food: lift the lid before you eat."],
  [17, "店", "店", "Imagine a shop sign hanging under a little roof at 店."],
  [19, "半", "半", "Imagine slicing a clock face through the middle: 半 an hour."],
  [21, "早く", "早", "Picture the sun 日 rising over an alarm clock for an early start."],
  [25, "隣", "隣", "Imagine knocking on the wall between your home and the neighbor at 隣."],
  [29, "行って", "行", "Picture crossing paths at an intersection: choose a direction and go."],
  [32, "趣味", "趣", "Picture a hobby ticket marked 趣: your interests get you moving."],
  [34, "季節", "季", "Imagine a season calendar changing its page beneath the character 季."],
  [37, "新幹線", "新", "Picture a brand-new 新 train shining at the platform."],
  [40, "顔色", "顔", "Picture a face peeking out from behind the character 顔."],
  [44, "普通形", "普", "Picture an everyday outfit with a 普 label: nothing formal today."],
  [47, "駅員", "駅", "Picture a station sign marked 駅 above the ticket gates."],
  [49, "土砂降り", "土", "Imagine rain pounding the earth 土 until the ground is muddy."],
  [52, "小銭", "銭", "Picture little coins spilling out of the character 銭."],
  [54, "頂上", "頂", "Imagine a flag marked 頂 planted on the mountain summit."],
  [56, "急須", "須", "Picture the character 須 stamped on the lid of a teapot."],
  [59, "習慣", "習", "Imagine 習 written on a calendar you practice with every day."],
  [61, "届く", "届", "Picture a delivery box with 届 on its label arriving at your door."],
  [64, "確認する", "確", "Imagine a big check mark over 確 after you confirm a detail."],
  [67, "値段", "値", "Picture a price tag hanging from 値 in a shop window."],
  [70, "古本屋", "古", "Imagine an old book with 古 printed on its worn cover."],
  [72, "満員電車", "満", "Picture 満 on the sign of a train so full nobody else can squeeze in."],
  [74, "尊敬語", "尊", "Imagine a respectful bow beneath a sign marked 尊."],
  [76, "旬", "旬", "Picture a market stall with 旬 glowing above the season's best fruit."],
  [78, "謝る", "謝", "Picture a handwritten apology with a large 謝 at the top."],
  [81, "銭湯", "湯", "Imagine 湯 floating in a cloud of steam over the bath."],
  [84, "我慢する", "我", "Picture yourself holding a treat at arm's length: 我 must resist."],
  [86, "集中する", "集", "Picture scattered thoughts gathering into 集 at the center of your desk."],
  [89, "寝不足", "寝", "Imagine 寝 tucked under a blanket, asking you for more sleep."],
  [92, "冷める", "冷", "Picture a steaming cup beside 冷 as the steam slowly disappears."],
  [95, "上達", "達", "Imagine 達 on a milestone you pass as your skill improves."],
  [98, "悪気", "悪", "Picture 悪 on a warning sign for bad intentions, not an honest mistake."],
  [101, "絶品", "品", "Imagine a chef presenting one remarkable dish on a plate marked 品."],
  [104, "在宅勤務", "宅", "Picture a laptop inside a house labeled 宅: work from home."],
  [107, "千羽鶴", "鶴", "Imagine a paper crane unfolding from the character 鶴."],
  [109, "試作品", "試", "Picture a prototype with a 試 sticker: this is a trial run."],
  [112, "本音", "音", "Picture 音 as the sound of the honest thought finally spoken aloud."],
  [115, "敬語", "敬", "Imagine 敬 written on a polite invitation you offer with a bow."],
  [119, "不具合", "具", "Picture a broken tool under a 具 sign when something malfunctions."],
  [122, "快晴", "晴", "Picture a clear sun shining above a weather card marked 晴."],
  [125, "別腹", "腹", "Imagine a second dessert stomach labeled 腹 making room for cake."],
  [129, "熱意", "熱", "Picture 熱 glowing like a hot coal of enthusiasm."],
  [132, "老舗", "老", "Imagine an old shopkeeper polishing a sign marked 老 at a long-established shop."],
  [136, "見落とし", "見", "Picture an important detail slipping past the eye in 見."],
  [140, "絶版", "版", "Imagine a book's last printed page stamped 版 before it goes out of print."],
  [144, "議論", "議", "Picture two speech bubbles meeting at 議 during a debate."],
  [148, "改装", "改", "Imagine a shop changing its sign to 改 while renovations are underway."],
  [151, "終電", "終", "Picture 終 lighting up as the last train leaves for the night."],
  [154, "最優先", "優", "Imagine 優 at the front of a queue marked top priority."],
  [156, "本音", "本", "Picture 本 on a sealed envelope holding your real feelings."],
  [158, "立て札", "札", "Imagine a wooden notice 札 planted upright by a path."],
  [162, "新天地", "新", "Picture 新 on the gate to a completely new chapter of life."],
  [165, "痛感する", "痛", "Imagine 痛 as a sharp reminder that makes a lesson sink in."],
  [169, "賞賛", "賞", "Picture applause raining down on a prize marked 賞."],
  [172, "光栄の至り", "光", "Picture 光 shining on a stage during a moment of great honor."],
  [176, "無断", "無", "Imagine a permission slip marked 無 because no permission was given."],
  [179, "寝食", "寝", "Picture 寝 tucked under a blanket, ready for sleep."],
  [183, "殺到する", "到", "Picture a crowd rushing toward a finish line labeled 到."],
  [187, "昔ながらの", "昔", "Picture 昔 on an old photograph of a tradition still alive today."],
  [190, "完売", "完", "Imagine the last item sold and a 完 stamp on the empty shelf."],
  [194, "を前提として", "前", "Picture 前 placed before an argument: the premise comes first."],
  [198, "逆境", "逆", "Imagine a strong headwind pushing against 逆 during hardship."],
  [201, "尽くす", "尽", "Picture an empty box labeled 尽 after every last possibility has been used."],
  [205, "斬新", "新", "Imagine 新 bursting out of a box with a striking new idea."],
  [210, "秘訣", "秘", "Picture a secret recipe locked behind a door marked 秘."],
];

/** @type {Array<{id: string, start: number, end: number, stage: import("./curriculum.js").StageId, anchor: string}>} */
export const CHECKPOINT_GROUPS = groups.map(([end], index) => {
  const start = index ? Number(groups[index - 1][0]) + 1 : 1;
  const last = Number(end);
  const id = `${start}-${last}`;
  const anchor = CHECKPOINT_INVENTORY[id]?.words[0]?.word;
  if (!anchor) throw new Error(`Missing checkpoint anchor for lessons ${id}.`);
  return {
    id,
    start,
    end: last,
    stage: CURRICULUM[start - 1].stage,
    anchor,
  };
});

// Shared cues may recur when a later lesson revisits the same character.
const additionalKanjiCues = {
  電: "Imagine 電 lighting up like an electric sign during a storm.",
  気: "Picture 気 floating through the air as the feeling in a room.",
  病: "Picture 病 on a bed where someone rests while feeling ill.",
  院: "Imagine 院 over the entrance to a hospital.",
  漢: "Picture 漢 on a bridge connecting Japanese writing with Chinese characters.",
  字: "Imagine a child carefully tracing the character 字 beneath a roof.",
  箸: "Picture a pair of chopsticks 箸 resting across a rice bowl.",
  橋: "Imagine 橋 as a sign at the entrance to a bridge over a river.",
  願: "Picture a wish 願 written on a small card and held up hopefully.",
  会: "Imagine friends meeting beneath a sign marked 会.",
  社: "Picture a company entrance with 社 on its nameplate.",
  員: "Imagine 員 printed on an employee's name badge.",
  誰: "Picture a silhouette with 誰 on its badge: who is it?",
  何: "Imagine a question mark hanging from 何 whenever you ask what.",
  時: "Picture a clock with 時 in the middle, marking the time.",
  分: "Imagine 分 on a clock face divided into minutes.",
  高: "Picture a tall tower with 高 at its highest point.",
  安: "Imagine 安 on a price tag that makes your wallet feel at ease.",
  古: "Picture 古 on the cover of a well-loved old book.",
  上: "Imagine an arrow above a line pointing up at 上.",
  下: "Imagine an arrow below a line pointing down at 下.",
  買: "Picture a shopping basket with 買 on the checkout tag.",
  待: "Imagine 待 on a bench where you wait for a friend.",
  帰: "Picture 帰 glowing on the front door when you return home.",
  飲: "Picture an open mouth waiting beside a glass: time for a drink.",
  好: "Imagine 好 on a heart-shaped sticker for something you like.",
  嫌: "Picture 嫌 on a face turning away from something disliked.",
  手: "Imagine 手 drawn on the palm of a waving hand.",
  一: "Picture one straight brushstroke: 一.",
  度: "Imagine a counter marked 度 clicking once for each occurrence.",
  前: "Picture 前 on the first sign in a line: it comes before the others.",
  後: "Imagine 後 at the back of a queue, after everyone else.",
  通: "Picture 通 on a path that goes through a gate.",
  形: "Imagine different shapes cut out around a card marked 形.",
  口: "Picture 口 as a little square mouth opening to speak.",
  思: "Imagine a thought bubble rising over the character 思.",
  長: "Picture 長 stretched across a very long ribbon.",
  重: "Imagine 重 stamped on a box too heavy to lift easily.",
  大: "Picture 大 standing with arms spread wide to show something big.",
  場: "Imagine 場 on a sign marking the place where an event happens.",
  合: "Picture two puzzle pieces meeting under 合.",
  開: "Imagine 開 written on double doors swinging open.",
  閉: "Picture 閉 on the same doors as they close.",
  始: "Imagine 始 on the starting line of a race.",
  出: "Picture 出 above an exit as someone steps outside.",
  続: "Imagine a long ribbon labeled 続 continuing beyond the page.",
  間: "Picture a gap between two doors, with 間 marking the space between.",
  必: "Imagine 必 on a checklist beside something you must do.",
  要: "Picture 要 on the one item you cannot leave off your packing list.",
  選: "Imagine several doors and a finger pointing at 選 to choose one.",
  音: "Picture musical notes sounding out from 音.",
  見: "Imagine a large eye beside 見, watching closely.",
  急: "Picture 急 on a flashing sign telling you to hurry.",
  受: "Imagine 受 on an open pair of hands ready to receive a parcel.",
  身: "Picture 身 as a label on the outline of a person's body.",
  雨: "Picture raindrops caught beneath the roof of 雨.",
  敬: "Imagine 敬 written on a polite invitation offered with a bow.",
  語: "Picture 語 on a speech bubble full of words.",
  言: "Imagine 言 emerging from a mouth in a speech bubble.",
  例: "Picture one example labeled 例 on a teacher's board.",
  限: "Imagine 限 on a fence marking the limit of a path.",
  決: "Picture a decision button stamped 決 after you make up your mind.",
  違: "Imagine two paths separating at a sign marked 違: they differ.",
  確: "Picture a check mark above 確 once a detail is confirmed.",
  結: "Imagine 結 tying the end of a story together like a knot.",
  果: "Picture the fruit 果 at the end of an effort: its result.",
  中: "Imagine 中 as an arrow through the middle of a box.",
  途: "Picture 途 on a road sign while you are still on the way.",
  割: "Imagine 割 on a pie cut into shares for comparison.",
  反: "Picture 反 on an arrow pointing back in the opposite direction.",
  代: "Imagine a substitute carrying a sign marked 代 in someone's place.",
  関: "Picture 関 on a link connecting two related ideas.",
  心: "Imagine 心 as a heart keeping an important thought close.",
  込: "Picture 込 on a doorway as people crowd into a room.",
  味: "Imagine 味 on a spoon just before tasting a meal.",
  向: "Picture 向 on an arrow pointing toward its intended audience.",
  切: "Imagine 切 on a pair of scissors cutting through paper.",
  伺: "Picture 伺 on a polite visitor's card as they ask or call.",
  得: "Imagine 得 on a prize you have managed to obtain.",
  済: "Picture 済 stamped on a task after it is finished.",
  抜: "Imagine 抜 on a drawer as you pull one item out.",
  少: "Picture 少 beside a tiny spoonful: only a little.",
  全: "Imagine 全 written across a box containing the whole set.",
  過: "Picture 過 on a sign as you go past the stopping point.",
  相: "Imagine 相 on a mirror where two sides face one another.",
  以: "Picture 以 on a starting marker from which you compare a range.",
  問: "Imagine 問 on a classroom door with a question waiting inside.",
  越: "Picture 越 on a fence as someone climbs over it.",
  方: "Imagine 方 on an arrow that shows which direction or way to take.",
  論: "Picture 論 on a table surrounded by people discussing an argument.",
  装: "Imagine 装 on a shopfront while workers fit its new exterior.",
  休: "Picture 休 leaning against a tree for a break.",
  幕: "Imagine 幕 printed on a theater curtain as it rises.",
  先: "Picture 先 on the runner at the front of a line.",
  建: "Imagine 建 on a blueprint for something being built.",
  立: "Picture 立 on a sign standing upright beside a path.",
  欠: "Imagine 欠 on an empty space where something is missing.",
  禁: "Picture 禁 on a clear sign telling you something is prohibited.",
  忍: "Imagine 忍 on a small shield that helps you endure.",
  成: "Picture 成 on a finished model that finally holds together.",
  感: "Imagine 感 on a heart that registers a strong feeling.",
  足: "Picture 足 on a footprint as someone takes a step.",
  賛: "Imagine 賛 on a round of applause for something praised.",
  栄: "Picture 栄 shining on a certificate of honor.",
  至: "Imagine 至 on a destination sign reached at last.",
  断: "Picture 断 across a line where a decision cuts it off.",
  水: "Imagine 水 splashing from a fountain.",
  顧: "Picture 顧 on a rear-view mirror as you look back.",
  押: "Imagine 押 on a button you push firmly.",
  寝: "Picture 寝 tucked under a blanket, ready for sleep.",
  寄: "Imagine 寄 on a sign as two friends draw closer together.",
  提: "Picture 提 on a tray carrying an idea offered for discussion.",
  即: "Imagine 即 on a template that fits the situation exactly.",
  春: "Picture 春 on the first blossom of spring.",
  放: "Imagine 放 on a gate swinging open to let something go.",
  題: "Picture 題 at the top of a page naming its topic.",
  否: "Imagine 否 on the no side of a yes-or-no choice.",
  並: "Picture 並 on two objects lined up side by side.",
  試: "Picture 試 on a prototype sticker: this is a trial run.",
  錯: "Imagine 錯 on a maze of crossed paths during trial and error.",
  誤: "Picture 誤 beside a crossed-out typo that needs correction.",
};

export const singleCheckpointWord = /^[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u;
export const checkpointKanaReading = /^[\p{Script=Hiragana}\p{Script=Katakana}ー]+$/u;
const kanjiCharacter = /\p{Script=Han}/u;

/** @typedef {{id: string, category: string, prompt: string, choices: string[], answerIndex: number, explanation: string, contextJp?: string, contextMarkup?: string, readings?: string[]}} CheckpointQuestion */

/** @type {Map<string, string>} */
const authoredKanjiCues = new Map(Object.entries(additionalKanjiCues));
for (const [, , character, mnemonic] of groups) {
  if (character && mnemonic) authoredKanjiCues.set(String(character), String(mnemonic));
}
for (const { character, mnemonic } of PILOT_CHECKPOINT.kanji) authoredKanjiCues.set(character, mnemonic);

/**
 * Select the curated vocabulary and checks alongside reading and character exercises.
 * @param {typeof CHECKPOINT_GROUPS[number]} group
 * @param {import("./curriculum.js").LessonContent[]} lessons
 * @param {string} [locale]
 */
export function buildCheckpointMaterial(group, lessons, locale = "en") {
  const allWords = lessons.flatMap((lesson, index) =>
    lesson.vocabulary.map((item) => ({ ...item, lessonNumber: group.start + index })),
  );
  const inventory = CHECKPOINT_INVENTORY[group.id];
  if (!inventory?.words.length) throw new Error(`Missing checkpoint inventory for lessons ${group.id}.`);
  /** @type {Array<import("./curriculum.js").LessonVocabItem & {lessonNumber?: number, supplemental: boolean, meaningLang?: string}>} */
  const vocabulary = inventory.words.map((selected) => {
    if (selected.lessonNumber !== undefined) {
      const lesson = lessons[selected.lessonNumber - group.start];
      const item = lesson?.vocabulary.find(
        (entry) => entry.word === (selected.original || selected.word) && entry.reading === selected.reading,
      );
      if (!item) throw new Error(`Missing checkpoint vocabulary ${selected.word} for lessons ${group.id}.`);
      return {
        ...item,
        word: selected.word,
        lessonNumber: selected.lessonNumber,
        supplemental: false,
        meaningLang: locale,
      };
    }
    if (!selected.meaning) throw new Error(`Missing supplemental meaning for ${selected.word}.`);
    const localizedMeaning = locale !== "en" ? selected.translations?.[locale] : null;
    return {
      word: selected.word,
      reading: selected.reading,
      meaning: localizedMeaning || selected.meaning,
      supplemental: true,
      meaningLang: localizedMeaning ? locale : "en",
    };
  });
  const anchor = vocabulary[0];
  const kanjiItems = inventory.characters.map((character) => ({
    character,
    mnemonic: authoredKanjiCues.get(character) || "",
  }));
  const otherReadings = [
    ...new Set(
      allWords
        .filter(
          (item) =>
            singleCheckpointWord.test(item.word) &&
            checkpointKanaReading.test(item.reading) &&
            item.reading !== anchor.reading,
        )
        .map((item) => item.reading),
    ),
  ].slice(0, 2);
  if (otherReadings.length < 2) throw new Error(`Not enough readings for lessons ${group.id}.`);
  /** @type {CheckpointQuestion[]} */
  const questions = [
    {
      id: "vocabulary",
      category: "Vocabulary",
      prompt:
        anchor.word === anchor.reading
          ? `Which word means “${anchor.meaning}”?`
          : `Which reading belongs to ${anchor.word}?`,
      choices: [otherReadings[0], anchor.reading, otherReadings[1]],
      answerIndex: 1,
      explanation: `${anchor.word} is read ${anchor.reading}: ${anchor.meaning}.`,
    },
  ];
  for (const [index, item] of kanjiItems.entries()) {
    const example = vocabulary.find((word) => word.word.includes(item.character));
    if (!example) throw new Error(`Missing kanji example for lessons ${group.id}.`);
    const distractors = [
      ...new Set(
        allWords.flatMap((word) =>
          [...word.word].filter((character) => kanjiCharacter.test(character) && !example.word.includes(character)),
        ),
      ),
    ].slice(0, 2);
    if (distractors.length < 2) throw new Error(`Not enough kanji for lessons ${group.id}.`);
    const cueMeaning = example.meaning.includes(item.character)
      ? example.meaning.replace(/\s*\([^)]*\)/g, "").trim()
      : example.meaning;
    questions.push({
      id: index === 0 ? "kanji" : `kanji-${index}`,
      category: "Kanji",
      prompt: `Which character appears in ${example.reading} (“${cueMeaning}”)?`,
      choices: [distractors[0], distractors[1], item.character],
      answerIndex: 2,
      explanation: `${item.character} appears in ${example.word} (${example.reading}: ${example.meaning}).`,
    });
  }
  for (const [index, lesson] of lessons.entries()) {
    const check = lesson.miniChecks[0];
    if (!check || check.answerIndex < 0 || check.answerIndex >= check.choices.length) {
      throw new Error(`Missing lesson check for lesson ${group.start + index}.`);
    }
    questions.push({ ...check, id: `lesson-${group.start + index}`, category: `Lesson ${group.start + index} review` });
  }
  if (group.id === "13-14") {
    questions.push(...PILOT_CHECKPOINT.questions.map((question) => ({ ...question, id: `pilot-${question.id}` })));
  }
  return { vocabulary, questions, kanji: kanjiItems };
}
