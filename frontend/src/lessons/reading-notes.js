// @ts-check

// OpenJLPT / Waller study estimates from dictionary import 0d1d3410bec90bd4098a7c72de820543cb4f707c.
// Character estimates are independent of the level assigned to a whole word.
export const READING_KANJI_BY_LEVEL = {
  1: "企修傘催及基尾弁張弾応挑援携撮斐暑栗案沿焦玄甲節結緊至訳詳謝豆踏躍鍵頑駄鶴",
  2: "介則喫営域季届布希帯復快担札机栄池泥混準焼片短硬祭禁符簡紹絡練羽荷菓賞踊郵雲香齢",
  3: "予付伝例便信値備働光全内冷初加助努勝単参反取受可合否喜回園報増変夢好定実客寄寒寝局席引当彼得必忘忙性息想感慣成戦戻所打折招拶挨探支散昔昨景晴暗曲更最望期末杯果格構様機欠次歯民決活消済満熱猫産申番登皆直相確窓箱約続緒置能落葉要規訪認説調談議負財資越込迎途連進遅過達違適選部都配関降限難静靴願飛鳴",
  4: "主事京仕代以会住作使借元公写冬切別力勉古台味員問図地場多夜始字安家少屋工帰店度強待心思急意手持教文料新方旅族早明映昼曜有朝業楽止歩注海物理用田町画発目真着知研私秋空立紙終習考者自色花茶言計試買質走近送通週道重開青音風飲館駅験",
  5: "一三上中二五人今休何先入出分前北十午半友名四土外大天女子学小山年後日時書月本来毎気無生聞行見話語読誰車金長間雨電食高",
};

/** @typedef {{word: string, reading: string, level: number, en: string, es: string, pt: string}} ReadingVocabularyNote */

/**
 * @param {string} word
 * @param {string} reading
 * @param {number} level
 * @param {string} en
 * @param {string} es
 * @param {string} pt
 * @returns {ReadingVocabularyNote}
 */
const note = (word, reading, level, en, es, pt) => ({ word, reading, level, en, es, pt });

/** @type {Record<string, ReadingVocabularyNote[][]>} */
const vocabularyNotes = {
  "18-19": [[], [note("たいてい", "たいてい", 4, "usually", "normalmente", "geralmente")]],
  "20-21": [[], [note("ゆっくり", "ゆっくり", 3, "slowly", "despacio", "devagar")]],
  "26-29": [
    [],
    [
      note("メニュー", "メニュー", 2, "menu", "menú", "cardápio"),
      note("注文", "ちゅうもん", 3, "order", "pedido", "pedido"),
      note(
        "あわてる",
        "あわてる",
        2,
        "to rush or become flustered",
        "apresurarse o ponerse nervioso",
        "apressar-se ou ficar nervoso",
      ),
      note("選ぶ", "えらぶ", 4, "to choose", "elegir", "escolher"),
    ],
  ],
  "35-37": [[], [note("試験", "しけん", 4, "exam", "examen", "prova")]],
  "38-40": [
    [],
    [
      note("すてき", "すてき", 3, "lovely", "precioso", "adorável"),
      note("くれる", "くれる", 4, "to give to me or us", "darme o darnos", "dar para mim ou para nós"),
    ],
  ],
  "45-47": [[], [note("弁当", "べんとう", 3, "packed lunch", "almuerzo preparado", "marmita")]],
  "53-54": [[], [note("焦がす", "こがす", 2, "to burn or scorch", "quemar", "queimar")]],
  "55-56": [
    [note("そのまま", "そのまま", 3, "as it is", "tal como está", "como está")],
    [note("ランプ", "ランプ", 1, "lamp", "lámpara", "lâmpada")],
  ],
  "57-59": [[], [note("まとめる", "まとめる", 2, "to gather or pack", "reunir o empacar", "juntar ou arrumar")]],
  "62-64": [[note("カード", "カード", 3, "card", "tarjeta", "cartão")], []],
  "71-72": [[], [note("豆", "まめ", 3, "beans", "granos", "grãos")]],
  "73-74": [[], [note("挨拶", "あいさつ", 3, "greeting", "saludo", "cumprimento")]],
  "77-78": [[], [note("曲", "きょく", 1, "piece of music", "pieza musical", "peça musical")]],
  "82-84": [[], [note("混む", "こむ", 1, "to be crowded", "estar lleno de gente", "estar lotado")]],
  "87-89": [[], [note("混む", "こむ", 1, "to be crowded", "estar congestionado", "estar congestionado")]],
  "90-92": [[note("冷める", "さめる", 2, "to cool down", "enfriarse", "esfriar")], []],
  "99-101": [[], [note("感想", "かんそう", 2, "impressions", "impresiones", "impressões")]],
  "105-107": [
    [note("込める", "こめる", 1, "to put feeling into", "poner sentimiento en", "colocar sentimento em")],
    [],
  ],
  "108-109": [
    [],
    [note("企画", "きかく", 1, "planning or proposal", "planificación o propuesta", "planejamento ou proposta")],
  ],
  "110-112": [
    [],
    [note("わざわざ", "わざわざ", 1, "going out of one's way", "tomarse la molestia", "fazer questão de ir")],
  ],
  "123-125": [[], [note("挑戦", "ちょうせん", 1, "challenge or attempt", "desafío o intento", "desafio ou tentativa")]],
  "130-132": [[note("自信", "じしん", 1, "confidence", "confianza en uno mismo", "autoconfiança")], []],
  "149-151": [
    [],
    [
      note("予想", "よそう", 1, "expectation", "expectativa", "expectativa"),
      note("混む", "こむ", 1, "to be crowded", "estar lleno de gente", "estar lotado"),
    ],
  ],
};

const kanjiLevels = new Map(
  Object.entries(READING_KANJI_BY_LEVEL).flatMap(([level, characters]) =>
    [...characters].map((character) => [character, Number(level)]),
  ),
);

/**
 * @param {string} groupId
 * @param {import("./curriculum.js").StageId} stage
 * @param {number} passageIndex
 * @param {{lines: Array<{markup: string}>}} passage
 */
export function readingNotesFor(groupId, stage, passageIndex, passage) {
  const stageLevel = stage === "zero" ? 6 : Number(stage.slice(1));
  const text = passage.lines.map((line) => line.markup.replace(/\{([^{}|]+)\|[^{}]+\}/g, "$1")).join("");
  const kanji = [...new Set([...text])]
    .map((character) => ({ character, level: kanjiLevels.get(character) }))
    .filter((item) => item.level !== undefined && item.level < stageLevel);
  return { vocabulary: vocabularyNotes[groupId]?.[passageIndex] || [], kanji };
}
