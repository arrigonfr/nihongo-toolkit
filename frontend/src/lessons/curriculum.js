// @ts-check

import { getKanaMnemonic } from "./kana-mnemonics.js";

/**
 * @typedef {{
 *   type: "prose",
 *   paragraphs: string[],
 * }} ProseBlock
 *
 * @typedef {{
 *   type: "examples",
 *   title?: string,
 *   items: Array<{
 *     jp: string,
 *     markup: string,
 *     en: string,
 *     literal?: string,
 *     note?: string,
 *   }>,
 * }} ExamplesBlock
 *
 * @typedef {{
 *   type: "scene",
 *   title: string,
 *   location: string,
 *   lines: Array<{
 *     speaker: string,
 *     role?: string,
 *     jp: string,
 *     markup: string,
 *     en: string,
 *     literal?: string,
 *   }>,
 *   punchline?: string,
 * }} SceneBlock
 *
 * @typedef {{
 *   type: "pitfall",
 *   title: string,
 *   wrong: { jp: string, markup: string, literal: string },
 *   right: { jp: string, markup: string, en: string },
 *   explanation: string,
 * }} PitfallBlock
 *
 * @typedef {{
 *   type: "callout",
 *   kind: "tip" | "culture" | "pattern",
 *   title: string,
 *   body: string,
 * }} CalloutBlock
 *
 * @typedef {{
 *   type: "kanaGrid",
 *   title: string,
 *   subtitle?: string,
 *   chars: string[],
 * }} KanaGridBlock
 *
 * @typedef {ProseBlock | ExamplesBlock | SceneBlock | PitfallBlock | CalloutBlock | KanaGridBlock} LessonBlock
 *
 * @typedef {{
 *   id: string,
 *   heading: string,
 *   blocks: LessonBlock[],
 * }} LessonSection
 *
 * @typedef {{
 *   word: string,
 *   reading: string,
 *   meaning: string,
 *   note?: string,
 * }} LessonVocabItem
 *
 * @typedef {{
 *   id: string,
 *   prompt: string,
 *   contextJp?: string,
 *   contextMarkup?: string,
 *   choices: string[],
 *   answerIndex: number,
 *   explanation: string,
 * }} LessonMiniCheck
 *
 * @typedef {{
 *   file: string,
 *   name: string,
 *   action: string,
 *   reason: string,
 * }} LessonPracticeTool
 *
 * @typedef {{
 *   slug: string,
 *   hook: { setting: string, text: string },
 *   sections: LessonSection[],
 *   vocabulary: LessonVocabItem[],
 *   miniChecks: LessonMiniCheck[],
 *   takeaway: string,
 *   practiceTools: LessonPracticeTool[],
 * }} LessonContent
 *
 * @typedef {"zero" | "n5" | "n4" | "n3" | "n2" | "n1"} StageId
 *
 * @typedef {{
 *   id: StageId,
 *   number: number,
 *   shortLabel: string,
 *   label: string,
 *   badge: string,
 *   description: string,
 * }} LessonStage
 *
 * @typedef {{
 *   number: number,
 *   slug: string,
 *   stage: StageId,
 *   levelBadge: string,
 *   title: string,
 *   subtitle: string,
 *   summary: string,
 *   readingMinutes: number,
 *   focusPoints: string[],
 *   available: boolean,
 * }} LessonMeta
 */

export const LESSON_CAST = [
  {
    id: "leo",
    name: "Leo",
    japanese: "レオ",
    role: "Newcomer in Kichijōji",
    bio: "Arrived in Tokyo with one crumpled notebook, heroic optimism, and a gift for saying almost the right Japanese word at the worst possible moment.",
  },
  {
    id: "mika",
    name: "Mika",
    japanese: "美香",
    reading: "みか",
    role: "Neighbor & Deadpan Rescuer",
    bio: "Leo's neighbor and coworker who translates both his grammar emergencies and the unspoken social weather of Tokyo.",
  },
  {
    id: "kenji",
    name: "Kenji-san",
    japanese: "健司さん",
    reading: "けんじさん",
    role: "Master of Kissaten Kohaku",
    bio: "Runs the neighborhood retro café, pours meticulous siphon coffee, and treats particle mistakes like minor mysteries worth solving over toast.",
  },
  {
    id: "takahashi",
    name: "Buchō Takahashi",
    japanese: "高橋部長",
    reading: "たかはしぶちょう",
    role: "Department Manager",
    bio: "Calm, impeccably polite, and the reason Leo eventually learns why casual plain forms do not belong in Monday morning meetings.",
  },
  {
    id: "mochi",
    name: "Mochi",
    japanese: "もち",
    role: "Neighborhood Calico Cat",
    bio: "Local royalty who naps outside Kissaten Kohaku and stars as the unrepentant culprit in half of Leo's adjective and passive-voice stories.",
  },
];

/** @type {LessonStage[]} */
export const LESSON_STAGES = [
  {
    id: "zero",
    number: 1,
    shortLabel: "First Footing",
    label: "Stage 1 · First Footing",
    badge: "Zero",
    description:
      "Sounds, mora rhythm, the three writing scripts, and your very first complete Japanese sentences without textbook panic.",
  },
  {
    id: "n5",
    number: 2,
    shortLabel: "Daily Survival",
    label: "Stage 2 · Daily Survival",
    badge: "JLPT N5",
    description:
      "Core particles, polite verbs, numbers and time, adjectives, counters, comparisons, and the Swiss-army-knife て-form.",
  },
  {
    id: "n4",
    number: 3,
    shortLabel: "Everyday Momentum",
    label: "Stage 3 · Everyday Momentum",
    badge: "JLPT N4",
    description:
      "Plain speech, embedded clauses, potentials, directional favors, the four 'ifs', transitive pairs, and real-speed contractions.",
  },
  {
    id: "n3",
    number: 4,
    shortLabel: "Real-World Texture",
    label: "Stage 4 · Real-World Texture",
    badge: "JLPT N3",
    description:
      "Passive drama, causatives, regretful 〜てしまう, evidentiality, explanatory んだ, trailing clauses, and compound verbs.",
  },
  {
    id: "n2",
    number: 5,
    shortLabel: "Social Precision",
    label: "Stage 5 · Social Precision",
    badge: "JLPT N2",
    description:
      "Respectful and humble keigo, workplace cushion phrases, formal framing, written news style, mimetic precision, and indirectness.",
  },
  {
    id: "n1",
    number: 6,
    shortLabel: "Literary Echoes",
    label: "Stage 6 · Literary Echoes",
    badge: "JLPT N1",
    description:
      "Classical Japanese fossils in modern speech, rhetorical contrast, four-character idioms, and reading native essays and fiction.",
  },
];

/** @type {LessonMeta[]} */
const RAW_CURRICULUM = [
  // ── Stage 1 · First Footing (Zero) ──────────────────────────────────────────
  {
    number: 1,
    slug: "three-scripts-convenience-store",
    stage: "zero",
    levelBadge: "Zero",
    title: "Three Scripts Walk Into a Convenience Store",
    subtitle: "Mora rhythm, long vowels, and why Japanese uses Hiragana, Katakana, and Kanji at the same time",
    summary:
      "Leo tries to buy a rice ball at 7:00 a.m. and discovers why Japanese needs three scripts, beat-based pronunciation, and careful vowel length so nobody confuses an aunt with a grandmother.",
    readingMinutes: 14,
    focusPoints: ["Hiragana, Katakana & Kanji roles", "Mora beats, っ & ん", "Long vowels & first survival phrases"],
    available: true,
  },
  {
    number: 2,
    slug: "hiragana-part-1",
    stage: "zero",
    levelBadge: "Zero",
    title: "Hiragana Part 1: Vowels to the N-Row (あ–の)",
    subtitle: "Visual shape mnemonics for the first 25 hiragana characters and reading your first real words",
    summary:
      "Over morning coffee at Kissaten Kohaku, Leo learns あ through の using side-by-side and overlapped shape drawings—and reads すし, ねこ, いぬ, and さかな before his cup cools.",
    readingMinutes: 15,
    focusPoints: [
      "Vowels (あ–お), K-row (か–こ) & S-row (さ–そ)",
      "T-row (た–と) & N-row (な–の)",
      "Side-by-side & overlapped visual mnemonics + first words",
    ],
    available: true,
  },
  {
    number: 3,
    slug: "hiragana-part-2",
    stage: "zero",
    levelBadge: "Zero",
    title: "Hiragana Part 2: H-Row to ん & The Lookalike Lineup (は–ん)",
    subtitle: "Visual mnemonics for the final 21 hiragana and curing the ぬ/め, わ/れ/ね, and る/ろ lookalikes",
    summary:
      "On a bench in Inokashira Park, Leo finishes all 46 hiragana with interactive shape overlays and conquers the famous lookalike triplets by spotting their giveaway tails.",
    readingMinutes: 15,
    focusPoints: [
      "H-row (は–ほ), M-row (ま–も) & Y-row (や–よ)",
      "R-row (ら–ろ) & W/N-row (わ・を・ん)",
      "Lookalike cure: ぬ vs. め, わ vs. れ vs. ね & る vs. ろ",
    ],
    available: true,
  },
  {
    number: 4,
    slug: "katakana-part-1",
    stage: "zero",
    levelBadge: "Zero",
    title: "Katakana Part 1: Sharp Angles & Hiragana Twins (ア–ノ)",
    subtitle: "Visual mnemonics for the first 25 katakana characters, leveraging familiar hiragana shapes",
    summary:
      "Strolling through Kichijōji's Sunroad arcade, Leo discovers half of katakana are hiragana twins after a sharp geometric haircut—and starts reading real signs like ケーキ, タクシー, and ノート.",
    readingMinutes: 15,
    focusPoints: [
      "Katakana vowels (ア–オ), K-row (カ–コ) & S-row (サ–ソ)",
      "T-row (タ–ト) & N-row (ナ–ノ)",
      "Hiragana twins (カ/か, キ/き, セ/せ) & arcade sign reading",
    ],
    available: true,
  },
  {
    number: 5,
    slug: "katakana-part-2",
    stage: "zero",
    levelBadge: "Zero",
    title: "Katakana Part 2: H-Row to ン & The シ/ツ · ソ/ン Showdown (ハ–ン)",
    subtitle: "Visual mnemonics for the final 21 katakana plus the stroke-direction trick that cures シ/ツ & ソ/ン",
    summary:
      "Back at Kissaten Kohaku, Leo completes all 92 base kana and learns the left-wall-up vs. top-ceiling-down rule that permanently separates シ/ツ and ソ/ン.",
    readingMinutes: 15,
    focusPoints: [
      "H-row (ハ–ホ), M-row (マ–モ) & Y-row (ヤ–ヨ)",
      "R-row (ラ–ロ) & W/N-row (ワ・ヲ・ン)",
      "Permanent cure for シ vs. ツ & ソ vs. ン",
    ],
    available: true,
  },
  {
    number: 2,
    slug: "kana-mechanics-and-loanwords",
    stage: "zero",
    levelBadge: "Zero",
    title: "Dakuten, Small Glides & Katakana Loanword Magic",
    subtitle: "Voiced marks (゛/゜), small ゃ・ゅ・ょ combinations, particle readings (は・へ・を), and Katakana logic",
    summary:
      "Decoding a Tokyo café menu shows Leo how two tiny dots turn か into が, how small ゃ・ゅ・ょ glide cleanly, and why 'smartphone' becomes スマホ while 'part-time job' becomes バイト.",
    readingMinutes: 14,
    focusPoints: [
      "Dakuten (゛) & handakuten (゜) voicing pairs",
      "Yōon glides (きゃ・しゅ・ちょ) & particle reading quirks (は・へ・を)",
      "Katakana long vowel bar (ー) & everyday loanword patterns",
    ],
    available: true,
  },
  {
    number: 3,
    slug: "pitch-accent-and-devoicing",
    stage: "zero",
    levelBadge: "Zero",
    title: "Pitch Accent & Whispered Vowels: Why です Sounds Like 'Des'",
    subtitle: "High/low pitch drops (はし・あめ) and vowel devoicing (です・すき・しました) without overthinking it",
    summary:
      "Why does Leo's textbook pronunciation sound slightly robotic to Kenji-san? A playful café sound-check introduces Japanese pitch accent and whispered vowels so real speech clicks right away.",
    readingMinutes: 13,
    focusPoints: [
      "Pitch accent vs. English stress (はし chopsticks vs. bridge, あめ rain vs. candy)",
      "Vowel devoicing in です, すき, しました & ひと",
      "Training your ear early without memorizing pitch tables",
    ],
    available: true,
  },
  {
    number: 4,
    slug: "how-kanji-actually-work",
    stage: "zero",
    levelBadge: "Zero",
    title: "How Kanji Actually Work (Without Memorizing 2,000 Random Drawings)",
    subtitle: "Radicals as meaning clues, phonetic components, on'yomi vs. kun'yomi, and okurigana",
    summary:
      "Staring at a wall of station signs, Leo discovers that kanji aren't arbitrary doodles — they're built from reusable meaning and sound pieces that make reading easier, not harder.",
    readingMinutes: 15,
    focusPoints: [
      "Radicals (meaning clues like 氵 in 海・泳・洗) & phonetic clues",
      "On'yomi (compound readings) vs. kun'yomi (standalone Japanese words)",
      "Okurigana endings & how to look up unfamiliar kanji quickly",
    ],
    available: true,
  },
  {
    number: 5,
    slug: "typing-japanese-ime-survival",
    stage: "zero",
    levelBadge: "Zero",
    title: "Typing Japanese & Surviving Your First IME",
    subtitle: "Mastering romaji-to-kana input (nn, xtsu, wo, ー), kanji conversion, and reading aids",
    summary:
      "Trying to text Mika 'I'm at the station' sends Leo into a hilarious autocomplete spiral — until he learns the simple IME rules that make typing Japanese on any keyboard effortless.",
    readingMinutes: 12,
    focusPoints: [
      "Key IME rules: nn for ん, doubled consonants / xtsu for っ, wo for を",
      "Small kana (xa / xya), Katakana dash (ー) & Spacebar kanji conversion",
      "Using Furigana, Romaji & dictionary tools while practicing",
    ],
    available: true,
  },
  {
    number: 6,
    slug: "greetings-introductions-suffixes",
    stage: "zero",
    levelBadge: "Zero",
    title: "Bowing Without Headbutting: Greetings, Introductions & 〜さん",
    subtitle: "はじめまして, よろしくお願いします, daily rituals (いただきます・ただいま), and name suffixes",
    summary:
      "On his first morning meeting neighbors in Kichijōji, Leo learns why よろしくお願いします does ten jobs at once — and why you never, ever attach 〜さん to your own name.",
    readingMinutes: 14,
    focusPoints: [
      "Self-introductions: はじめまして & よろしくお願いします",
      "Time-of-day greetings & home/meal rituals (いただきます・いってきます・ただいま)",
      "Name suffixes (〜さん・〜くん・〜ちゃん・〜先生) & polite distance",
    ],
    available: true,
  },
  {
    number: 7,
    slug: "i-am-not-an-iced-coffee",
    stage: "zero",
    levelBadge: "Zero",
    title: "I Am Not an Iced Coffee",
    subtitle: "X は Y です, polite negatives, questions with か, and the famous Japanese 'eel sentence'",
    summary:
      "At Kissaten Kohaku, Leo announces 'I am an iced coffee' with total confidence — and learns why は marks topics rather than strict equals signs, plus how Japanese drops pronouns cleanly.",
    readingMinutes: 14,
    focusPoints: [
      "Topic marker は + です / じゃないです",
      "Questions with か, も & noun linker の",
      "Pronoun dropping & context",
    ],
    available: true,
  },
  {
    number: 8,
    slug: "japanese-sentence-architecture",
    stage: "zero",
    levelBadge: "Zero",
    title: "Verb-at-the-End: Japanese Sentence Architecture & Particles as Nametags",
    subtitle: "SOV word order, why tense and negation live at the end, and how particles free up word order",
    summary:
      "Before diving into JLPT N5, Mika sketches a one-page blueprint of how Japanese sentences work — turning 'Japanese is backwards!' into an intuitive nametag system.",
    readingMinutes: 13,
    focusPoints: [
      "Subject–Object–Verb order & why you always listen to the very end",
      "Particles as movable nametags (who, what, where, when)",
      "How politeness, tense & negation stack cleanly at the predicate",
    ],
    available: true,
  },

  // ── Stage 2 · Daily Survival (JLPT N5) ──────────────────────────────────────
  {
    number: 3,
    slug: "great-wa-vs-ga-muffin-trial",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "The Great は vs. が Muffin Trial",
    subtitle: "Untangling は, が, を, に, で, and へ through a neighborhood café whodunit",
    summary:
      "Somebody ate the last matcha muffin at Kissaten Kohaku. Solving the crime turns out to be the clearest possible way to feel the difference between spotlight が, stage-setting は, and action particles.",
    readingMinutes: 16,
    focusPoints: ["Spotlight が vs. topic は", "Direct object を", "Location & target: に, で, and へ"],
    available: true,
  },
  {
    number: 4,
    slug: "polite-verbs-refusing-karaoke",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Polite Verbs & the Art of Refusing Karaoke Gently",
    subtitle: "Ichidan vs. Godan verbs, -ます tenses, invitations, and graceful Japanese 'maybe next time'",
    summary:
      "Leo gets invited to a three-hour office karaoke marathon on a Tuesday night and must master Japanese verb groups, polite tenses, invitations, and the magic of ちょっと… before midnight.",
    readingMinutes: 15,
    focusPoints: [
      "Ichidan, Godan & irregular verbs",
      "-ます / -ません / -ました / -ませんでした",
      "Invitations (-ませんか / -ましょう) & polite refusals",
    ],
    available: true,
  },
  {
    number: 5,
    slug: "pointing-olympics-kosoado",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "The Pointing Olympics: これ, それ, あれ & Ordering",
    subtitle: "The こ・そ・あ・ど distance grid, asking for things with をください, and deciding with にする",
    summary:
      "At a Kichijōji bakery counter, Leo maps out Japanese's four-part pointing radar and learns how をください and にする turn pointing into smooth ordering.",
    readingMinutes: 14,
    focusPoints: [
      "これ / それ / あれ / どれ & この / その / あの / どの",
      "ここ / そこ / あそこ / どこ & polite こちら",
      "Ordering & deciding: 〜をください & 〜にする",
    ],
    available: true,
  },
  {
    number: 6,
    slug: "asking-the-right-question",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Asking the Right Question: どんな, どうして & どうやって",
    subtitle: "Core N5 question words, asking 'what kind', 'why', 'by what means', and 'how about?'",
    summary:
      "Lost between two exits at Kichijōji Station, Leo learns the difference between どう, どんな, どうして, and どうやって — plus how はどうですか opens friendly suggestions.",
    readingMinutes: 14,
    focusPoints: [
      "Question words: 何・だれ・どこ・いつ・いくら",
      "どんな (what kind), どうして (why) & どうやって (how)",
      "Asking opinions & suggesting: 〜はどうですか",
    ],
    available: true,
  },
  {
    number: 7,
    slug: "anyone-anything-nowhere",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Anyone, Anything, Nowhere: Indefinites with か & も",
    subtitle: "Turning question words into 'someone', 'something', 'nobody', and 'nowhere'",
    summary:
      "Searching a quiet arcade for a lost glove teaches Leo how attaching か or も to a question word unlocks the entire indefinite pronoun system without memorizing new words.",
    readingMinutes: 13,
    focusPoints: [
      "Someone / something / somewhere: だれか・なにか・どこか・いつか",
      "Nobody / nothing / nowhere: だれも・なにも・どこにも (+ negative)",
      "Particle placement with indefinite pronouns",
    ],
    available: true,
  },
  {
    number: 8,
    slug: "clocks-calendars-time",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Clocks, Calendars & Why Four O'Clock Is Suspicious",
    subtitle: "Telling time, dates, days of the week, and setting ranges with から and まで",
    summary:
      "Trying to meet Mika for ramen at 4:00 p.m. on the fourth of the month teaches Leo why Japanese numbers shift readings around time and dates — and how から〜まで frames every schedule.",
    readingMinutes: 14,
    focusPoints: [
      "Clock time (〜時・〜分・半) & irregular readings (よじ・しちじ・くじ)",
      "Days of the week & calendar dates (ついたち〜とおか)",
      "Starting & ending points: から (from) and まで (until / as far as)",
    ],
    available: true,
  },
  {
    number: 9,
    slug: "always-sometimes-frequency",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Always, Sometimes, Hardly Ever: Frequency & Duration",
    subtitle: "Frequency adverbs (いつも・あまり・ぜんぜん), ごろ vs. ぐらい, and expressing routines",
    summary:
      "Comparing Leo's ambitious gym resolutions with his actual weekly habits clarifies いつも, よく, ときどき, negative-paired あまり/ぜんぜん, approximate ごろ vs. ぐらい, and 週に二回.",
    readingMinutes: 14,
    focusPoints: [
      "Frequency adverbs: いつも・たいてい・よく・ときどき",
      "Negative-paired adverbs: あまり〜ない & ぜんぜん〜ない",
      "Approximate time ごろ vs. duration ぐらい (どのくらい) & 週に二回",
    ],
    available: true,
  },
  {
    number: 10,
    slug: "two-adjectives-judgmental-cat",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Two Kinds of Adjectives & One Judgmental Cat",
    subtitle: "い-adjectives, な-adjectives, impostor きれい, irregular いい, and とても",
    summary:
      "Describing Mochi the calico cat exposes every beginner adjective trap at once — why きれい and 有名 are secretly な-adjectives, why いい mutates into よくない, and how とても boosts descriptions.",
    readingMinutes: 15,
    focusPoints: [
      "い-adjectives & な-adjectives (present, negative, past, past negative)",
      "Impostor な-adjectives (きれい・有名・嫌い) & irregular いい",
      "Intensifying descriptions: とても・すごく・ちょっと・すこし",
    ],
    available: true,
  },
  {
    number: 11,
    slug: "adjectives-adverbs-becoming",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Adjectives on the Move: Adverbs, Chaining, なる & すぎる",
    subtitle: "Adverbs (早く・静かに), chaining adjectives (〜くて・〜で), becoming (なる), and too much (すぎる)",
    summary:
      "Walking through Inokashira Park as autumn turns cold — and ordering curry that is way too spicy — shows how Japanese turns adjectives into adverbs, chains them, and expresses change and excess.",
    readingMinutes: 15,
    focusPoints: [
      "Adjectives as adverbs: い → く (早く) & な → に (静かに)",
      "Chaining adjectives: 〜くて (安くておいしい) & 〜で (静かで便利)",
      "Change with なる (〜くなる / 〜になる) & excess with すぎる",
    ],
    available: true,
  },
  {
    number: 12,
    slug: "cat-on-the-counter-iru-aru",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "There's a Cat on the Counter: があります & がいます",
    subtitle: "Animate vs. inanimate existence and pinpointing places with spatial position nouns",
    summary:
      "Leo hunts for his missing apartment keys across Kissaten Kohaku and learns why living creatures take がいます, objects and events take があります, and how Japanese stacks 上, 下, 前, 後ろ, 中, and 隣.",
    readingMinutes: 14,
    focusPoints: [
      "Existence: がいます (living things) vs. があります (objects & events)",
      "Location frame: [Place] に [Thing] があります / がいます",
      "Position nouns: 上・下・前・後ろ・中・外・隣・近く・間",
    ],
    available: true,
  },
  {
    number: 13,
    slug: "lists-choices-and-limits",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Lists, Choices & Limits: と, や, か〜か & だけ",
    subtitle: "Connecting nouns cleanly with exhaustive と, open-ended や, 'or' か〜か, and 'only' だけ",
    summary:
      "Packing snacks for a park picnic reveals why Japanese uses different connectors for a complete list (と), a sample list (や〜など), an either-or choice (か〜か), and an exact limit (だけ).",
    readingMinutes: 13,
    focusPoints: ["Complete lists & 'with': と", "Open-ended lists: や (〜など)", "Choices (か〜か) & limits (だけ)"],
    available: true,
  },
  {
    number: 14,
    slug: "counters-without-tears",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Why Pencils and Cats Refuse to Share a Number",
    subtitle: "Native Japanese counters (ひとつ〜とお) and the essential everyday counter families",
    summary:
      "Ordering two coffees, three tickets, and one suspiciously heavy melon introduces Leo to Japanese counters — plus the small-っ and voiced sound shifts that make いっぽん and さんぼん roll off the tongue.",
    readingMinutes: 15,
    focusPoints: [
      "Universal native counters (ひとつ〜とお)",
      "Core counters: 人, 本, 枚, 匹, 杯, 個, 冊, 台, 階, 歳",
      "Sound changes (euphony) & adverbial counter placement",
    ],
    available: true,
  },
  {
    number: 15,
    slug: "polite-prefixes-and-how-to",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Polite Prefixes & How to Do Things (お/ご & 〜方)",
    subtitle: "When to add お or ご to nouns, and turning any verb into 'how to do X' with 方 (かた)",
    summary:
      "Why is tea お茶 and family ご家族, and how do you ask 'how do you read this kanji?' without a long sentence? Kenji-san teaches Leo two ultra-useful word-building shortcuts.",
    readingMinutes: 13,
    focusPoints: [
      "Polite noun prefixes: native お (お茶・お金) vs. Sino-Japanese ご (ご家族・ご住所)",
      "How to do something: V(ます-stem) + 方 (読み方・食べ方・使い方)",
      "Natural everyday expressions using お / ご and 〜方",
    ],
    available: true,
  },
  {
    number: 16,
    slug: "swiss-army-knife-te-form",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "The Swiss Army Knife Called て-Form",
    subtitle: "Building the て-form across every verb group, chaining actions, てから, それから & そして",
    summary:
      "One Saturday morning errand run in Kichijōji demystifies the famous て-form sound changes (plus 行く → 行って) and shows how to narrate a sequence of events smoothly.",
    readingMinutes: 16,
    focusPoints: [
      "て-form conjugation rules across Ichidan, Godan & irregular verbs",
      "Chaining sequential actions (Vて、Vて) & 'after doing' (〜てから)",
      "Story connectors: それから (and then) & そして (and / thus)",
    ],
    available: true,
  },
  {
    number: 17,
    slug: "requests-permission-and-rules",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Please Do, Please Don't, May I? Requests & Rules",
    subtitle: "てください, ないでください, てもいいです, てはいけない, and spoken ちゃいけない",
    summary:
      "Visiting a historic shrine and a quirky local museum puts Leo through every polite request, permission check, and strict 'do not touch' rule — including the casual spoken contraction ちゃいけない.",
    readingMinutes: 15,
    focusPoints: [
      "Polite requests: 〜てください & negative 〜ないでください",
      "Asking & granting permission: 〜てもいいですか / 〜てもいいです",
      "Prohibition: 〜てはいけません & spoken ちゃいけない / じゃいけない",
    ],
    available: true,
  },
  {
    number: 18,
    slug: "still-eating-or-already-married",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Still Eating or Already Married? ている, もう & まだ",
    subtitle: "Ongoing actions vs. resulting states with ている, plus already (もう) and not yet (まだ〜ていません)",
    summary:
      "Why does 結婚している mean 'is married' rather than 'is currently walking down the aisle'? Mika untangles continuous vs. state-result ている alongside もう and まだ〜ていません.",
    readingMinutes: 15,
    focusPoints: [
      "Ongoing actions, habits & resulting states in 〜ている",
      "Key state verbs: 知っている・住んでいる・結婚している・着ている",
      "Already (もう〜ました) vs. still / not yet (まだ / まだ〜ていません)",
    ],
    available: true,
  },
  {
    number: 19,
    slug: "prepared-states-and-without-doing",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "It's Already Set Up: 〜てある & Without Doing 〜ないで",
    subtitle: "Describing deliberately prepared states (てある) and doing one thing without doing another (ないで)",
    summary:
      "Arriving at a surprise birthday setup at Kissaten Kohaku shows why 'the table has been set' uses 〜てある (not 〜ている) — and why leaving home without an umbrella uses 〜ないで.",
    readingMinutes: 14,
    focusPoints: [
      "Intentional resulting state: transitive verb + 〜てある",
      "Contrast: 〜てある (prepared on purpose) vs. 〜ている",
      "Doing B without doing A: V(ない-form) + で",
    ],
    available: true,
  },
  {
    number: 20,
    slug: "likes-skills-and-nominalizing",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Likes, Skills & Turning Verbs Into Nouns (のが好き・上手・下手)",
    subtitle: "Talking about hobbies, strengths, and weak spots with のが好き, のが上手, and のが下手",
    summary:
      "At an office welcome dinner, Leo learns why Japanese marks what you like or do well with が — and how wrapping a plain verb in の lets you talk about cooking, singing, or terrible drawing.",
    readingMinutes: 14,
    focusPoints: [
      "好き・嫌い・上手・下手・わかる・できる with が",
      "Nominalizing verbs: 〜のが好き / 〜のが上手 / 〜のが下手",
      "Using の and こと to turn actions into subjects and topics",
    ],
    available: true,
  },
  {
    number: 21,
    slug: "wants-and-intentions",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Wants & Weekend Plans (たい・がほしい・つもり)",
    subtitle:
      "Expressing what you want to do (たい), what you want to own (がほしい), and what you plan to do (つもり)",
    summary:
      "Window-shopping along Sunroad Shopping Street clarifies why wanting a new camera uses がほしい, wanting to travel uses たい, and committing to a weekend plan uses つもり.",
    readingMinutes: 14,
    focusPoints: [
      "Want to do: V(ます-stem) + たい (conjugates like an い-adjective)",
      "Want something: [Noun] がほしい & third-person 〜たがる",
      "Plans & intentions: V(dictionary / ない) + つもりです",
    ],
    available: true,
  },
  {
    number: 22,
    slug: "going-out-purpose-nagara",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Going Out to Eat, Walking While Talking (に行く・ながら)",
    subtitle: "Purpose of movement (Vます + に行く), simultaneous actions (ながら), and movement を",
    summary:
      "Heading across town to see a movie while sipping iced tea teaches Leo three compact N5 motion patterns: going somewhere for a purpose, multitasking with ながら, and walking through a park with を.",
    readingMinutes: 14,
    focusPoints: [
      "Purpose of movement: V(ます-stem) + に行く / 来る / 帰る",
      "Simultaneous actions: V(ます-stem) + ながら",
      "Traversal & departure with を (公園を歩く・電車を降りる)",
    ],
    available: true,
  },
  {
    number: 23,
    slug: "comparing-everything-kichijoji",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Faster, Better, Best: Comparing Everything in Kichijōji",
    subtitle: "は〜より, より〜ほうが, どちら, crowning champions with 一番, and の中で一番",
    summary:
      "A heated café debate over soba vs. udon and Inokashira Park in spring vs. autumn gives Leo the complete Japanese comparison toolkit — without ever needing '-er' or '-est' endings.",
    readingMinutes: 14,
    focusPoints: [
      "A は B より〜です & B より A のほうが〜です",
      "Asking between two choices: A と B と どちらが〜ですか",
      "Superlatives: 一番 & [Group] の中で [A] が一番〜です",
    ],
    available: true,
  },
  {
    number: 24,
    slug: "experiences-abilities-tari",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Have You Ever? Experiences, Abilities & Weekend Lists",
    subtitle: "Dictionary form & た-form in action: 〜ことができる, 〜たことがある, and 〜たり〜たりする",
    summary:
      "Swapping travel stories at Kissaten Kohaku introduces Leo to his first dictionary-form and た-form patterns — talking about abilities, past experiences, and representative weekend activities.",
    readingMinutes: 15,
    focusPoints: [
      "Past experience: V(た-form) + ことがある",
      "Representative actions: 〜たり〜たりする",
      "Ability with dictionary form: V(dictionary) + ことができる",
    ],
    available: true,
  },
  {
    number: 25,
    slug: "before-after-when-toki",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Before, After & When: 前に, あとで & とき",
    subtitle: "Anchoring events with 前に and あとで, and why 行くとき vs. 行ったとき shifts where you stand",
    summary:
      "Buying a souvenir before boarding the train vs. after arriving in Kyoto reveals one of Japanese's cleverest N5 distinctions: how verb tense inside とき shifts whether an action happens before or after.",
    readingMinutes: 15,
    focusPoints: [
      "Before doing: V(dictionary) / Nの + 前に",
      "After doing: V(た-form) / Nの + あとで",
      "When: とき with present vs. past verbs, adjectives & nouns",
    ],
    available: true,
  },
  {
    number: 26,
    slug: "because-but-and-however",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Because, But & However: から, ので, けど & しかし",
    subtitle: "Giving reasons (から vs. ので) and connecting contrasts (けど, けれども, でも, しかし)",
    summary:
      "Explaining why he arrived seven minutes late to a Sunday picnic teaches Leo when to choose direct から vs. softer ので, and how けど, けれども, でも, and formal しかし differ in tone.",
    readingMinutes: 15,
    focusPoints: [
      "Reasons: subjective から vs. softer, objective ので",
      "Clause contrast: casual けど vs. polite けれども / が",
      "Sentence-starting 'but': conversational でも vs. formal しかし",
    ],
    available: true,
  },
  {
    number: 27,
    slug: "must-do-and-friendly-advice",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Must Do, Don't Have To & Friendly Advice",
    subtitle: "Obligation (ないといけない・なくてはいけない・なくてはならない・なくちゃ), なくてもいい, and ほうがいい",
    summary:
      "When Leo catches a mild cold and insists on going to work anyway, Mika and Kenji-san walk him through every Japanese way to say 'you must', 'you don't have to', and 'you'd better rest.'",
    readingMinutes: 16,
    focusPoints: [
      "Obligation variants: ないといけない・なくてはいけない・なくてはならない",
      "Spoken contraction なくちゃ & no-obligation なくてもいい",
      "Friendly advice: 〜たほうがいい / 〜ないほうがいい",
    ],
    available: true,
  },
  {
    number: 28,
    slug: "sentence-endings-and-guesses",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Tone & Soft Guesses: ね, よ, なあ & でしょう・だろう",
    subtitle: "Coloring your voice with sentence-ending particles and expressing 'probably / right?'",
    summary:
      "Watching rain clouds gather over Inokashira Park shows how tiny endings transform flat textbook sentences into warm, human Japanese — checking agreement with ね, sharing info with よ, musing with なあ, and guessing with でしょう / だろう.",
    readingMinutes: 14,
    focusPoints: [
      "Sentence-ending particles: ね (agreement), よ (new info), なあ (reflection)",
      "Polite supposition & confirmation: でしょう",
      "Plain supposition: だろう",
    ],
    available: true,
  },
  {
    number: 29,
    slug: "explaining-yourself-ndesu",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Why Three Umbrellas? Explaining with んです & のです",
    subtitle: "Giving background context, asking what happened, and sounding natural instead of blunt",
    summary:
      "When Leo walks into Kissaten Kohaku carrying three umbrellas on a sunny afternoon, everyone asks どうしたんですか — unlocking how んです and formal のです link sentences to shared context.",
    readingMinutes: 14,
    focusPoints: [
      "Explanatory framing: spoken んです vs. formal のです",
      "Asking for explanations: どうしたんですか / どうして〜んですか",
      "Explaining reasons & softening requests naturally",
    ],
    available: true,
  },
  {
    number: 30,
    slug: "souvenirs-gifts-n5",
    stage: "n5",
    levelBadge: "JLPT N5",
    title: "Souvenirs, Gifts & First Polite Exchanges (あげる・もらう・くれる)",
    subtitle: "Basic object giving & receiving with に / から and Japanese omiyage etiquette",
    summary:
      "Returning from his first weekend trip with a box of matcha cookies, Leo learns the three directional verbs for giving and receiving objects — capping off JLPT N5 and bridging into Stage 3 (N4).",
    readingMinutes: 14,
    focusPoints: [
      "Giving objects outward: あげる (with に)",
      "Receiving objects: もらう (with に / から)",
      "Someone giving to you: くれる & omiyage etiquette",
    ],
    available: true,
  },

  // ── Stage 3 · Everyday Momentum (JLPT N4) ───────────────────────────────────
  {
    number: 31,
    slug: "casual-speech-without-dueling-boss",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Casual Speech Without Challenging Your Boss to a Duel",
    subtitle: "Plain forms (-る, -ない, -た, -なかった), past continuous ていた, and うち vs. そと register",
    summary:
      "Inspired by anime, Leo tests casual Japanese in the office breakroom with unforgettable results — then learns how to build all four plain forms cleanly and when switching out of です/ます builds warmth instead of panic.",
    readingMinutes: 16,
    focusPoints: [
      "Plain present, negative (-ない), past (-た) & past negative",
      "Past continuous / past state: 〜ていた",
      "Social register: うち (in-group) vs. そと (out-group)",
    ],
    available: true,
  },
  {
    number: 32,
    slug: "casual-questions-and-wondering",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Casual Questions, Confirmation & Wondering Out Loud",
    subtitle: "Seeking agreement with じゃないか / ではないか and musing with かな, かしら & かい",
    summary:
      "Sitting at a neighborhood yakitori counter with Mika shows how casual Japanese invites agreement (じゃないか), asks gentle yes/no questions (かい), and thinks out loud (かな / かしら).",
    readingMinutes: 14,
    focusPoints: [
      "Confirmation & 'let's': じゃないか / ではないか",
      "Wondering out loud: かな & feminine かしら",
      "Soft casual yes/no question marker: かい",
    ],
    available: true,
  },
  {
    number: 33,
    slug: "sentences-inside-sentences",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Sentences Inside Sentences: Quoting & Whether or Not",
    subtitle: "Embedding plain clauses inside と思う, と聞いた, かどうか, and cleft emphasis のは〜だ",
    summary:
      "Trying to figure out whether a legendary ramen shop is actually open on Tuesdays teaches Leo how Japanese nests thoughts, hearsay, and yes/no doubts cleanly inside larger sentences.",
    readingMinutes: 16,
    focusPoints: [
      "Quoting thoughts & hearing: 〜と思う & 〜と聞いた",
      "Embedded yes/no questions: 〜かどうか (whether or not)",
      "Spotlight emphasis: 〜のは〜だ ('the one who / reason is...')",
    ],
    available: true,
  },
  {
    number: 34,
    slug: "called-named-to-iu",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Called, Named & Putting Words in Quotes (という・って)",
    subtitle: "Introducing names and concepts with という, ということ, と言われている, と言ってもいい, and って",
    summary:
      "Explaining an unfamiliar local festival dish to a visiting friend unlocks the entire という family — from 'a café called Kohaku' to 'it is said that...' and casual spoken って.",
    readingMinutes: 15,
    focusPoints: [
      "Naming & defining: 〜という & casual 〜って",
      "Turning a clause into a fact/meaning: 〜ということ",
      "General sayings & hedging: 〜と言われている & 〜と言ってもいい",
    ],
    available: true,
  },
  {
    number: 35,
    slug: "noun-modifiers-relative-clauses",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Noun Modifiers: Describing Before the Noun",
    subtitle: "Plain-form relative clauses (昨日買った本), materials with から作る, and adjective-to-noun さ",
    summary:
      "Leo tries to say 'the umbrella I forgot at the station yesterday' and discovers Japanese stacks entire mini-sentences directly in front of a noun — plus how さ turns adjectives like 高い into nouns like 高さ.",
    readingMinutes: 15,
    focusPoints: [
      "Plain-form relative clauses (昨日買った本・母が作ったカレー)",
      "Materials & origin: 〜から作る / 〜で作る",
      "Turning adjectives into nouns: 〜さ (高さ・楽しさ・難しさ)",
    ],
    available: true,
  },
  {
    number: 36,
    slug: "potential-verbs-can-do",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "What You Can (and Cannot) Do: Potential Verbs",
    subtitle: "Potential conjugation (られる / -える), particle が, and 見える / 聞こえる vs. potential",
    summary:
      "Signing up for a neighborhood cooking class teaches Leo how to say what he can read, eat, and cook — plus why 'I can see Mount Fuji from here' uses 見える instead of 見られる.",
    readingMinutes: 15,
    focusPoints: [
      "Potential conjugation: Ichidan られる, Godan -える, できる・こられる",
      "Marking the object with が in potential sentences",
      "Spontaneous perception (見える・聞こえる) vs. potential",
    ],
    available: true,
  },
  {
    number: 37,
    slug: "easy-hard-yasui-nikui-zurai",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Easy, Hard & Awkward to Do (やすい・にくい・づらい)",
    subtitle: "Attaching やすい, にくい, and づらい to verb stems to describe ease, difficulty, and emotional friction",
    summary:
      "Testing three different fountain pens and an awkwardly heavy suitcase shows why にくい describes objective difficulty while づらい captures physical or emotional discomfort ('hard to say no').",
    readingMinutes: 14,
    focusPoints: [
      "Easy or prone to: V(ます-stem) + やすい",
      "Difficult or unlikely to: V(ます-stem) + にくい",
      "Physically or emotionally tough to: V(ます-stem) + づらい",
    ],
    available: true,
  },
  {
    number: 38,
    slug: "umbrellas-favors-social-gravity",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Umbrellas & Favors: てあげる, てくれる & てもらう",
    subtitle: "Tracking direction and gratitude in Japanese favors — and why てあげる can sound patronizing",
    summary:
      "A sudden Tokyo downpour leaves three people sharing two umbrellas, turning directional favors (てくれる vs. てもらう vs. てあげる / casual てやる) into crystal-clear common sense.",
    readingMinutes: 17,
    focusPoints: [
      "Doing a favor for someone: 〜てあげる & casual 〜てやる",
      "Someone doing a favor for you: 〜てくれる",
      "Receiving a favor / having someone do X: 〜てもらう",
    ],
    available: true,
  },
  {
    number: 39,
    slug: "asking-favors-te-hoshii",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Asking Favors, Wanting Others to Act & Expressing Feelings",
    subtitle: "Polite ていただけませんか, wanting someone else to do X (てほしい), てすみません & てよかった",
    summary:
      "Coordinating an apartment move with friends shows how to ask polite favors (ていただけませんか), express what you want someone else to do (てほしい), apologize (てすみません), and express relief (てよかった).",
    readingMinutes: 15,
    focusPoints: [
      "Polite favor requests: 〜ていただけませんか / 〜てくれませんか",
      "Wanting someone else to act: 〜てほしい / 〜ないでほしい",
      "Emotional て-clauses: 〜てすみません & 〜てよかった",
    ],
    available: true,
  },
  {
    number: 40,
    slug: "conditionals-to-and-ba",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Conditionals Part 1: Automatic と, Hypothetical ば & 場合は",
    subtitle: "Natural cause-and-effect with と, general hypotheticals with ば, and formal 'in the case of' 場合は",
    summary:
      "Navigating a quirky Tokyo vending machine and emergency evacuation signs shows why automatic results take と, general 'if' rules take ば, and official instructions use 場合は.",
    readingMinutes: 16,
    focusPoints: [
      "Automatic consequence & directions: 〜と",
      "Hypothetical condition conjugation & usage: 〜ば",
      "In the event / case that: 〜場合は",
    ],
    available: true,
  },
  {
    number: 41,
    slug: "conditionals-tara-and-nara",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Conditionals Part 2: Flexible たら & Contextual なら",
    subtitle: "All-purpose たら, topic-picking なら, giving suggestions (たらどう), and asking advice (たらいいですか)",
    summary:
      "Planning dinner and train transfers with Mika reveals why たら is the everyday Swiss-army-knife 'if/when', how なら responds to what someone just said, and how たらどう / たらいいですか handle advice.",
    readingMinutes: 16,
    focusPoints: [
      "Situational & temporal 'if / when': 〜たら",
      "Contextual response 'if that's the case': 〜なら",
      "Advice & asking guidance: 〜たらどう & 〜たらいいですか",
    ],
    available: true,
  },
  {
    number: 42,
    slug: "even-if-temo-noni",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Even If & Despite Everything (ても・のに・それでも)",
    subtitle: "Concession with ても, frustrated surprise with のに, resilient それでも, and contrastive は〜が…は",
    summary:
      "Waiting in line for a sold-out seasonal tart in the rain teaches Leo the emotional difference between 'even if I wait' (ても), 'even though I waited!' (のに), and 'even so, I'm coming back' (それでも).",
    readingMinutes: 15,
    focusPoints: [
      "Even if / even though: 〜ても",
      "Unexpected or frustrated contrast: 〜のに",
      "Resilient 'even so' (それでも) & parallel contrast (は〜が…は)",
    ],
    available: true,
  },
  {
    number: 43,
    slug: "volitional-and-plans",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Volitional Form & Thinking of Doing (意向形・ようと思う・予定だ)",
    subtitle:
      "Building the volitional form (行こう・食べよう), voicing intentions (ようと思う), and firm schedules (予定だ)",
    summary:
      "Planning a weekend hike up Mount Takao shows how casual 'let's go!' (行こう) doubles as the engine for 'I'm thinking of going' (行こうと思う) — versus a booked itinerary (予定だ).",
    readingMinutes: 15,
    focusPoints: [
      "Volitional form conjugation (意向形: 行こう・食べよう・しよう・こよう)",
      "Tentative intention: 〜ようと思う / 〜ようと思っている",
      "Scheduled plans: 〜予定だ / 〜予定です",
    ],
    available: true,
  },
  {
    number: 44,
    slug: "trying-prepping-regret",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Trying Out, Prepping Ahead & Oops Moments (てみる・ておく・てしまう)",
    subtitle:
      "Testing with てみる, advance prep with ておく, and accidental regret or completion with てしまう / ちゃう",
    summary:
      "Hosting his first dinner in a tiny Tokyo apartment has Leo tasting a mystery sauce (てみる), chilling drinks in advance (ておく), and accidentally burning the garlic bread (てしまう / ちゃう).",
    readingMinutes: 16,
    focusPoints: [
      "Trying something to see what happens: 〜てみる",
      "Doing in advance / leaving as-is: 〜ておく (spoken 〜とく)",
      "Accidental regret or clean completion: 〜てしまう (spoken 〜ちゃう)",
    ],
    available: true,
  },
  {
    number: 45,
    slug: "transitive-intransitive-teapot",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Who Broke the Teapot? Transitive vs. Intransitive Pairs",
    subtitle: "Paired verbs (開ける/開く, 壊す/壊れる, つける/つく) and choosing action vs. spontaneous state",
    summary:
      "A mysterious cracked teapot at Kissaten Kohaku becomes a masterclass in Japanese agency — when to blame someone with を + transitive verb, and when to describe what simply happened with が + intransitive verb.",
    readingMinutes: 16,
    focusPoints: [
      "Core transitive (他動詞) vs. intransitive (自動詞) verb pairs",
      "Agent + を (someone did it) vs. subject + が (it happened)",
      "Combining intransitive verbs with 〜ている for resulting states",
    ],
    available: true,
  },
  {
    number: 46,
    slug: "making-changes-and-mama",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Making Changes & Leaving Things As They Are (くする・にする・まま)",
    subtitle: "Deliberately changing states with くする / にする, unchanged states with まま, and causal て / で",
    summary:
      "Falling asleep with the lights still on (電気をつけたまま) and tidying up his desk (きれいにする) shows how Japanese distinguishes active changes from states left untouched.",
    readingMinutes: 14,
    focusPoints: [
      "Making something X: い-adj くする & な-adj/N にする",
      "Leaving a state unchanged: 〜まま (つけたまま・そのまま)",
      "Soft cause/reason with 〜て / 〜で (聞いて安心した)",
    ],
    available: true,
  },
  {
    number: 47,
    slug: "gradual-shifts-te-kuru-iku",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Gradual Shifts & Moving Through Time (ようになる・てくる・ていく)",
    subtitle: "Coming to be able to (ようになる), making an effort (ようにする), and trends with てくる / ていく",
    summary:
      "Leo resolves to become a morning jogger. Tracking his progress over a month reveals how Japanese expresses gradual change (ようになる), conscious effort (ようにする), and changes approaching or receding in time (てくる / ていく).",
    readingMinutes: 16,
    focusPoints: [
      "Gradual shift / new ability: 〜ようになる",
      "Conscious effort / habit: 〜ようにする",
      "Directional change & motion through time: 〜てくる & 〜ていく",
    ],
    available: true,
  },
  {
    number: 48,
    slug: "decisions-koto-ni-suru-naru-n4",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Decisions Made by You vs. Fate (ことにする・ことになる・ことがある)",
    subtitle: "Personal choices (ことにする), external decisions (ことになる), and occasional habits (ことがある)",
    summary:
      "Signing an apartment lease renewal shows why Japanese separates choices you made yourself (ことにした) from external rules or outcomes (ことになった) — plus saying 'there are times when...' with ことがある.",
    readingMinutes: 15,
    focusPoints: [
      "Personal decision: V(dictionary / ない) + ことにする",
      "External outcome / rule: 〜ことになる / 〜ことになっている",
      "Occasional events: V(dictionary / ない) + ことがある",
    ],
    available: true,
  },
  {
    number: 49,
    slug: "starting-continuing-finishing",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Starting, Continuing & Finishing Actions (始める・続ける・終わる・出す)",
    subtitle: "Snapping phase verbs onto verb stems to show when actions begin, burst out, persist, or end",
    summary:
      "Caught in a sudden Kichijōji rainstorm (雨が降り出す), Leo discovers how four helper verbs snap onto any ます-stem to track the exact lifecycle of an action.",
    readingMinutes: 14,
    focusPoints: [
      "Beginning: 〜始める (gradual start) vs. 〜出す (sudden burst)",
      "Continuing: 〜続ける",
      "Finishing completely: 〜終わる",
    ],
    available: true,
  },
  {
    number: 50,
    slug: "timing-tokoro-bakari-madeni",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Right Now, Just Finished & Deadlines (ところ・たばかり・までに)",
    subtitle:
      "Pinpointing exact moments with ところ, recent completions with たばかり / さっき, and deadlines with までに",
    summary:
      "Trying to beat a 5:00 p.m. post-office cutoff (五時までに) while Mika calls right as he's stepping out the door (出るところ) makes N4's precision time markers unforgettable.",
    readingMinutes: 16,
    focusPoints: [
      "Exact moment: 〜ところ (about to), 〜ているところ (mid-action), 〜たところ (just finished)",
      "Feels recent: 〜たばかり & 'just a moment ago' さっき",
      "Deadlines: 〜までに ('by' a time, vs. まで 'until')",
    ],
    available: true,
  },
  {
    number: 51,
    slug: "while-during-aida-okini",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "While, During & Repeating at Intervals (間・間に・おきに)",
    subtitle: "Distinguishing continuous 間 from punctuated 間に, plus recurring intervals with おきに",
    summary:
      "Riding a train that arrives every ten minutes (十分おきに) and dozing off while Mika reads (寝ている間に) clarifies why one tiny particle に transforms 間.",
    readingMinutes: 14,
    focusPoints: [
      "Throughout the whole span: 〜間 (あいだ)",
      "Happening at one point during a span: 〜間に (あいだに)",
      "Regular intervals: 〜おきに (every X minutes / days)",
    ],
    available: true,
  },
  {
    number: 52,
    slug: "purpose-and-necessity",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Purpose, Necessity & Formal Obligation (のに・必要がある・なければ)",
    subtitle: "Stating usefulness/purpose with のに, need with が必要 / 必要がある, and formal なければならない",
    summary:
      "Applying for a Japanese library card and budgeting for a weekend trip shows how のに means 'in order to / for' when paired with usefulness, alongside が必要, 必要がある, and formal なければならない.",
    readingMinutes: 15,
    focusPoints: [
      "Purpose / usefulness: V(dictionary) + のに (使う・便利だ・時間がかかる)",
      "Need & necessity: 〜が必要 & 〜必要がある",
      "Formal obligation: 〜なければいけない / 〜なければならない",
    ],
    available: true,
  },
  {
    number: 53,
    slug: "commands-nasai-and-na",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Commands: Firm Politeness & Blunt Don'ts (なさい・な)",
    subtitle: "Using なさい for firm guidance (teachers, parents, exams) and prohibitive な for urgent warnings",
    summary:
      "Seeing test instructions (答えなさい) and a construction sign (入るな!) teaches Leo when Japanese skips てください for direct commands — and how not to accidentally scold a stranger.",
    readingMinutes: 13,
    focusPoints: [
      "Firm instruction: V(ます-stem) + なさい",
      "Blunt prohibition / warning: V(dictionary) + な",
      "Register check: comparing なさい / な with てください / ないでください",
    ],
    available: true,
  },
  {
    number: 54,
    slug: "possibility-certainty-hazu",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Possibility, Certainty & Expectations (かもしれない・きっと・はず)",
    subtitle:
      "Measuring confidence from 'maybe' (かもしれない) to 'surely' (きっと) and logical 'should be' (はずだ / はずがない)",
    summary:
      "Guessing whether Buchō Takahashi liked Leo's draft slides walks through the full Japanese certainty meter — from cautious かもしれない to logical はずだ and confident はずがない.",
    readingMinutes: 15,
    focusPoints: [
      "Possibility & strong confidence: 〜かもしれない & きっと",
      "Logical expectation: 〜はずだ ('it should be...')",
      "Logical impossibility: 〜はずがない ('there's no way...')",
    ],
    available: true,
  },
  {
    number: 55,
    slug: "two-faces-of-souda",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Looks Like vs. I Heard: The Two Faces of そうだ",
    subtitle:
      "How attachment changes everything — visual appearance (おいしそうだ・そうに) vs. hearsay (おいしいそうだ)",
    summary:
      "One extra character decides whether a bakery's melonpan 'looks delicious' or 'I heard it's delicious.' Leo learns both そうだ patterns side by side so he never mixes them up.",
    readingMinutes: 15,
    focusPoints: [
      "Visual appearance: stem + そうだ / そうな / そうに (おいしそう・降りそう)",
      "Hearsay: plain form + そうだ ('I heard that...')",
      "Key traps: いい → よさそう & ない → なさそう",
    ],
    available: true,
  },
  {
    number: 56,
    slug: "seems-like-youda-mitai-rashii",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Seems Like, Resembles & Apparently (ようだ・みたいだ・らしい)",
    subtitle:
      "Direct-evidence deduction (ようだ / みたいだ), similes (ような / みたいな), and external hearsay/typicality (らしい)",
    summary:
      "Spotting wet umbrellas outside Kissaten Kohaku (雨が降っているみたいだ) vs. reading a weather alert (台風が来るらしい) makes ようだ, みたいだ, and らしい click intuitively.",
    readingMinutes: 16,
    focusPoints: [
      "Deduction & simile: ようだ / ような / ように",
      "Conversational equivalent: みたいだ / みたいな / みたいに",
      "External basis & typicality: らしい ('apparently' / 'just like X')",
    ],
    available: true,
  },
  {
    number: 57,
    slug: "senses-noticing-and-garu",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Senses, Noticing & Reading Others (がする・に見える・に気がつく・がる)",
    subtitle:
      "Reporting smells/sounds (がする), visual impressions (に見える), realizations (に気がつく), and third-person feelings (がる・がり)",
    summary:
      "Smelling fresh coffee down the block (いいにおいがする), noticing Mochi's glare (に気がつく), and talking about someone else being cold (寒がっている / 寒がり) unlocks Japanese's sensory toolkit.",
    readingMinutes: 15,
    focusPoints: [
      "Sensory perception: [Smell / Sound / Taste] がする & 〜に見える",
      "Realizing / noticing: 〜に気がつく",
      "Externalizing others' feelings: 〜がる / 〜がっている & personality 〜がり",
    ],
    available: true,
  },
  {
    number: 58,
    slug: "stacking-reasons-shi-toka",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Stacking Reasons, Sample Lists & Casual Options (し・それに・とか・でも)",
    subtitle:
      "Building persuasive lists with し and それに, casual examples with とか〜とか / など, and 'or something' でも",
    summary:
      "Convincing Mika to visit a new bookshop — 'it's close, it's quiet, and besides, they have coffee!' — shows how し, それに, とか〜とか, など, または, and casual でも weave natural conversation.",
    readingMinutes: 15,
    focusPoints: [
      "Stacking reasons & adding points: 〜し & それに",
      "Casual examples & alternatives: 〜とか〜とか, 〜など & formal または",
      "Casual suggestion '...or something': [Noun] でも",
    ],
    available: true,
  },
  {
    number: 59,
    slug: "limits-and-nuanced-adverbs",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Nothing But, Just By & Not Easily (ばかり・だけで・も・なかなか)",
    subtitle: "Nuancing quantity and effort with ばかり, だけで, emphatic も, なかなか〜ない, and そんなに",
    summary:
      "From eating 'nothing but ramen' (ラーメンばかり) to waiting 'as many as two hours' (二時間も) while the bus 'just won't come' (なかなか来ない), Leo learns the adverbs that add real attitude.",
    readingMinutes: 15,
    focusPoints: [
      "Nothing but (ばかり) & just by doing (だけで)",
      "Surprising quantity: [Number] も ('as many as...')",
      "Struggling / degree: なかなか〜ない & そんなに (〜ない)",
    ],
    available: true,
  },
  {
    number: 60,
    slug: "expressive-adverbs-yatto-sasuga",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Finally, Suddenly, As Expected! (やっと・急に・さすが・ぜひ)",
    subtitle: "Four high-impact adverbs that add relief, surprise, genuine praise, and warm enthusiasm",
    summary:
      "Finally passing a tough practice quiz (やっと), surviving a sudden downpour (急に), praising Kenji-san's coffee (さすが!), and inviting friends over (ぜひ!) brings N4 speech to life.",
    readingMinutes: 13,
    focusPoints: [
      "Relief after effort: やっと (at last / barely)",
      "Sudden change: 急に (suddenly / abruptly)",
      "Praise & enthusiasm: さすが (as expected!) & ぜひ (by all means)",
    ],
    available: true,
  },
  {
    number: 61,
    slug: "passive-voice-n4",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Caught in the Rain: Introduction to Passive Voice (受身形)",
    subtitle:
      "Building the passive form (-られる / -される), direct passive, and Japanese's everyday 'suffering passive'",
    summary:
      "Getting rained on without an umbrella (雨に降られた) and having his seat taken on the Chūō Line introduces Leo to Japanese passive verbs and why Japanese uses them for personal inconvenience.",
    readingMinutes: 16,
    focusPoints: [
      "Passive conjugation across Ichidan, Godan & irregular verbs",
      "Direct passive (ほめられる・作られる)",
      "Adversative / 'suffering' passive basics (雨に降られた・踏まれた)",
    ],
    available: true,
  },
  {
    number: 62,
    slug: "causative-and-causative-passive-n4",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "Making, Letting & Being Made to Do It (させる・させてください・させられる)",
    subtitle:
      "Causative conjugation (make vs. let), polite permission (させてください), and causative-passive (させられる)",
    summary:
      "Volunteering to organize the office summer barbecue puts Leo on both ends of the causative — politely asking 'let me handle it' (させてください) and groaning about being made to carry charcoal (運ばせられた).",
    readingMinutes: 17,
    focusPoints: [
      "Causative form (させる): 'make someone do' vs. 'let someone do'",
      "Polite permission request: 〜させてください",
      "Causative-passive (させられる): 'to be made to do'",
    ],
    available: true,
  },
  {
    number: 63,
    slug: "first-steps-honorific-keigo",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "First Steps Into Keigo: Honorifics (いらっしゃる・なさる・お〜になる)",
    subtitle: "Elevating the listener's actions with いらっしゃる, なさる, お〜になる, and お〜ください",
    summary:
      "Welcoming an important guest to the office teaches Leo the four core honorific expressions you hear everywhere in Tokyo — from train announcements (お乗りください) to meeting rooms (いらっしゃる).",
    readingMinutes: 15,
    focusPoints: [
      "Core honorific verbs: いらっしゃる (be/come/go) & なさる (do)",
      "Productive honorific frame: お + V(ます-stem) + になる",
      "Polite honorific request: お + V(ます-stem) + ください",
    ],
    available: true,
  },
  {
    number: 64,
    slug: "first-steps-humble-keigo",
    stage: "n4",
    levelBadge: "JLPT N4",
    title: "First Steps Into Keigo: Polite & Humble Speech (ございます・いたします)",
    subtitle: "Recognizing ございます, でございます, and humble いたします in shops, hotels, and workplace greetings",
    summary:
      "Checking into a Kyoto ryokan and introducing himself to a client unlocks why staff say ございます and いたします — giving Leo a smooth bridge from N4 into N3 and full N2 keigo.",
    readingMinutes: 15,
    focusPoints: [
      "Ultra-polite existence & copula: ございます & でございます",
      "Humble 'to do': いたします (humble equivalent of する)",
      "Everyday polite phrases: ありがとうございます・失礼いたします",
    ],
    available: true,
  },

  // ── Stage 4 · Real-World Texture (JLPT N3) ──────────────────────────────────
  {
    number: 65,
    slug: "speaking-of-and-defining-n3",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Speaking Of & Defining What You Mean (と言えば・というのは)",
    subtitle: "Associating ideas with と言えば / と言うと and defining or reporting with というのは & ということだ",
    summary:
      "Chatting about seasonal snacks at Kissaten Kohaku shows how Japanese pivots topics smoothly ('speaking of autumn...' — 秋と言えば) and explains unfamiliar terms cleanly (というのは / ということだ).",
    readingMinutes: 15,
    focusPoints: [
      "Speaking of / associations: 〜と言えば & 〜と言うと",
      "Defining & clarifying: 〜というのは",
      "Reporting & rephrasing: 〜ということだ ('I heard' / 'that means')",
    ],
    available: true,
  },
  {
    number: 66,
    slug: "summarizing-tsumari-sunawachi",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "In Short, For Example & By the Way (つまり・例えば・ところで)",
    subtitle: "Structuring conversations and essays with つまり, すなわち, 例えば, さて, and ところで",
    summary:
      "Recapping a tangled office meeting for Mika introduces the five discourse signposts that turn long Japanese paragraphs into crisp, easy-to-follow storytelling.",
    readingMinutes: 14,
    focusPoints: [
      "Summarizing & rephrasing: つまり (in short) & formal すなわち (namely)",
      "Giving examples: 例えば",
      "Shifting gears: さて (well then) & ところで (by the way)",
    ],
    available: true,
  },
  {
    number: 67,
    slug: "should-and-regret-beki-baii",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Should Have, Could Have, Ought To (べきだ・ばいい・ばよかった)",
    subtitle:
      "Moral duty with べきだ / べきではない, practical advice with ばいい, and hindsight regret with ばよかった / ば〜のに",
    summary:
      "Forgetting to bring a jacket to a breezy evening baseball game gives Leo the full Japanese scale from 'you ought to' (べきだ) to 'I should have!' (ばよかった / ば〜のに).",
    readingMinutes: 16,
    focusPoints: [
      "Duty & strong advice: 〜べきだ / 〜べきではない",
      "Practical suggestion: 〜ばいい ('all you need to do is...')",
      "Hindsight & regret: 〜ばよかった & 〜ば〜のに",
    ],
    available: true,
  },
  {
    number: 68,
    slug: "wishes-and-effort-toii-youtosuru",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Hopes, Attempts & Refusing to Try (といい・ようとする・つもりだった)",
    subtitle:
      "Wishing with といい / たらいい, attempting vs. refusing (ようとする / ようとしない), and past intentions (つもりだった)",
    summary:
      "Trying to coax Mochi into a vet carrier — while Mochi refuses to budge (動こうとしない) — brings Japanese hopes, attempts, and unfulfilled intentions to life.",
    readingMinutes: 15,
    focusPoints: [
      "Wishing & hoping: 〜といい / 〜たらいい",
      "Attempting (〜ようとする) vs. refusing to try (〜ようとしない)",
      "Unfulfilled or mindset intentions: 〜つもりだった & 〜つもりで",
    ],
    available: true,
  },
  {
    number: 69,
    slug: "rules-and-prerequisites-n3",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "House Rules, No Need & Must Do First (ことになっている・てからでないと)",
    subtitle:
      "Stating rules (ことになっている・こと), reassuring (ことはない), and strict prerequisites (ないと・てからでないと)",
    summary:
      "Reading the posted rules at a neighborhood sentō (public bath) teaches Leo written rule endings (こと), established customs (ことになっている), and why you must wash first (洗ってからでないと).",
    readingMinutes: 15,
    focusPoints: [
      "Established rules & notices: 〜ことになっている & written 〜こと",
      "No need to worry: 〜ことはない",
      "Urgent 'must' (〜ないと) & prerequisites (〜てからでないと)",
    ],
    available: true,
  },
  {
    number: 70,
    slug: "no-choice-no-point-n3",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "No Choice, No Point & No Time For This! (しかない・場合じゃない・ても始まらない)",
    subtitle: "Resignation and urgency with しかない, ている場合じゃない, ても始まらない, and てもしょうがない",
    summary:
      "Missing the last express train before a deadline sparks a mini-crisis where worrying is pointless (心配しても始まらない), relaxing is out of the question (休んでいる場合じゃない), and walking is the only choice (歩くしかない).",
    readingMinutes: 15,
    focusPoints: [
      "Only option left: 〜しかない",
      "Wrong moment: 〜ている場合じゃない",
      "Futile effort: 〜ても始まらない & 〜てもしょうがない / てもしかたがない",
    ],
    available: true,
  },
  {
    number: 71,
    slug: "it-doesnt-matter-and-tesumu",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "It's Fine, It's Enough & Just Take a Look (ても構わない・て済む・てごらん)",
    subtitle:
      "Granting casual permission (ても構わない), getting away lightly (て済む), gentle prompts (てごらん), and precautions (てはいけないから)",
    summary:
      "Spilling a drop of coffee on an old menu — and escaping with just an apology (謝って済んだ) — shows how N3 softens permission, relief, and preventative care.",
    readingMinutes: 14,
    focusPoints: [
      "Don't mind / it's fine if: 〜ても構わない",
      "Resolved / gotten away with: 〜て済む (〜ずに済む)",
      "Gentle 'try it' (〜てごらん) & precaution (〜てはいけないから)",
    ],
    available: true,
  },
  {
    number: 72,
    slug: "without-doing-zuni-irarenai",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Without Doing & Can't Help It (ずに・ずにはいられない・てしょうがない)",
    subtitle:
      "Formal 'without doing' (ずに), irresistible urges (ずにはいられない), and overwhelming feelings (てしょうがない)",
    summary:
      "Walking past a freshly baked taiyaki stand without stopping (買わずに) proves impossible — Leo simply can't help buying one (買わずにはいられない) because he is unbearably hungry (お腹がすいてしょうがない).",
    readingMinutes: 15,
    focusPoints: [
      "Written/formal 'without doing': 〜ずに (する → せずに)",
      "Can't help but do/feel: 〜ずにはいられない",
      "Unbearably / extremely: 〜てしょうがない & 〜てしかたがない",
    ],
    available: true,
  },
  {
    number: 73,
    slug: "expectations-logic-wake-hazu",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Logic, No Wonder & Excuses (わけだ・わけではない・わけがない・わけにはいかない)",
    subtitle:
      "Unlocking the entire わけ family for conclusions, partial negation, impossibility, and social constraints",
    summary:
      "When Leo realizes why the café is packed on a Tuesday ('no wonder!' — わけだ) and explains 'it's not that I dislike natto' (嫌いなわけではない), all four わけ patterns click together.",
    readingMinutes: 16,
    focusPoints: [
      "Logical conclusion / 'no wonder': 〜わけだ",
      "Partial negation ('not necessarily / it doesn't mean'): 〜わけではない",
      "Impossibility (〜わけがない) & social constraint (〜わけにはいかない)",
    ],
    available: true,
  },
  {
    number: 74,
    slug: "not-necessarily-and-limits-n3",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Not Necessarily, Not Impossible & Unlikely (とは限らない・ないことはない・ようがない)",
    subtitle: "Nuanced possibility and impossibility with とは限らない, ないことはない, ようがない, and そうもない",
    summary:
      "Debating whether an expensive umbrella is worth buying ('expensive doesn't always mean sturdy' — とは限らない) shows how N3 avoids blunt absolutes.",
    readingMinutes: 15,
    focusPoints: [
      "Not always true: 〜とは限らない",
      "Double-negative possibility: 〜ないことはない ('it's not that I can't...')",
      "No way to do (〜ようがない) & very unlikely (〜そうもない / そうにない)",
    ],
    available: true,
  },
  {
    number: 75,
    slug: "never-rarely-and-masaka",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Never, Rarely & No Way! (決して・めったに・とても〜ない・まさか)",
    subtitle:
      "Strong negative adverbs (決して, めったに, とても〜ない), casual dismissal (別に〜ない), and disbelief (まさか)",
    summary:
      "Hearing a wild office rumor ('no way!' — まさか) and promising never to forget a client's name again (決して忘れません) introduces five high-frequency negative intensifiers.",
    readingMinutes: 15,
    focusPoints: [
      "Never (決して〜ない) & seldom (めったに〜ない)",
      "Cannot possibly: とても〜ない",
      "Casual 'not really' (別に〜ない) & disbelief (まさか)",
    ],
    available: true,
  },
  {
    number: 76,
    slug: "certainty-and-gut-feelings-n3",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "No Doubt, Certainly & Gut Feelings (に違いない・確かに・ような気がする・とみえる)",
    subtitle:
      "Degrees of conviction from firm に違いない and 確かに to cautious もしかしたら, ような気がする, and とみえる",
    summary:
      "Playing amateur detective over a mysteriously locked café door showcases how Japanese separates ironclad conviction (に違いない) from a quiet hunch (ような気がする).",
    readingMinutes: 16,
    focusPoints: [
      "Strong conviction & concession: 〜に違いない & 確かに",
      "Hunches & possibilities: もしかしたら & 〜ような気がする",
      "Visual/observational seeming: 〜ように見える & 〜とみえる / とみえて",
    ],
    available: true,
  },
  {
    number: 77,
    slug: "cause-okage-sei-kotokara",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Thanks To, Blame It On & From That Fact (おかげで・せいで・ことから・なぜなら)",
    subtitle:
      "Assigning credit (おかげで), blame (せいで), naming/inference causes (ことから), and formal reasons (なぜなら・そのために)",
    summary:
      "Passing a presentation thanks to Mika's notes (おかげで) after nearly missing the train because of a broken alarm (せいで) makes positive vs. negative cause effortless.",
    readingMinutes: 15,
    focusPoints: [
      "Credit (〜おかげで) vs. blame (〜せいで)",
      "Inference / origin of a name: 〜ことから",
      "Formal reason connectors: なぜなら & そのために",
    ],
    available: true,
  },
  {
    number: 78,
    slug: "purpose-tame-youni-niwa",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "In Order To & Upon Doing (ために・ように・には・上で)",
    subtitle: "Choosing between controllable ために, goal-oriented ように, 'in order to' には, and prerequisite 上で",
    summary:
      "Studying Japanese in order to read novels (読めるように) vs. saving money in order to travel (旅行するために) finally settles the classic ために vs. ように puzzle — plus formal には and 上で.",
    readingMinutes: 16,
    focusPoints: [
      "Controllable purpose/benefit (〜ために) vs. state/potential goal (〜ように)",
      "What it takes to achieve X: 〜には",
      "Upon / after doing & in doing: 〜上で",
    ],
    available: true,
  },
  {
    number: 79,
    slug: "so-much-that-amari-kekka",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "So Much That... & In the End (あまり・あまりにも・結果・結局・ついに)",
    subtitle: "Extreme cause with あまり / あまりにも and wrapping up outcomes with 結果, 結局, and ついに",
    summary:
      "Getting so nervous before a speech that he forgets his own joke (緊張のあまり) — and still landing a laugh in the end (結局 / ついに) — ties cause and resolution together.",
    readingMinutes: 15,
    focusPoints: [
      "So much that / excessively: 〜あまり & あまりにも",
      "Outcome of sustained effort: 〜た結果",
      "After all / finally: 結局 & dramatic ついに",
    ],
    available: true,
  },
  {
    number: 80,
    slug: "timing-uchini-saichuu-tochuu",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Before It Cools, Mid-Action & On the Way (うちに・最中に・途中で・際に)",
    subtitle:
      "Catching fleeting windows (うちに), awkward interruptions (最中に), mid-journey events (途中で), and formal occasions (際に)",
    summary:
      "Eating toast before it gets cold (冷めないうちに), getting a phone call mid-shower (最中に), and running into Kenji-san on the way to the station (途中で) brings N3 timing to life.",
    readingMinutes: 16,
    focusPoints: [
      "While / before a state changes: 〜うちに & 〜ないうちに",
      "Right in the middle of (often interrupted): 〜最中に",
      "On the way / mid-process (途中で / 途中に) & formal 'when' (際に)",
    ],
    available: true,
  },
  {
    number: 81,
    slug: "instant-totan-tehajimete",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "The Moment It Happened & Freshly Made (たとたん・てはじめて・ぶりに・たて)",
    subtitle:
      "Instant reactions (たとたん), delayed realizations (てはじめて), first time in ages (ぶりに), and freshly made (たて)",
    summary:
      "Stepping outside only for rain to pour the exact instant he closes his umbrella (たとたん), tasting freshly baked bread (焼きたて), and seeing an old friend for the first time in three years (三年ぶりに).",
    readingMinutes: 16,
    focusPoints: [
      "The exact instant (unexpected): 〜たとたん",
      "Only after X did I realize: 〜てはじめて",
      "First time in X (〜ぶりに), freshly done (〜たて), すでに & しばらく",
    ],
    available: true,
  },
  {
    number: 82,
    slug: "frequency-tabi-goto-tsuide",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Every Time, Throughout & While You're At It (たびに・ごとに・中・ついでに・ずつ)",
    subtitle:
      "Repetition (たびに・ごとに), spans (中), two-birds-one-stone errands (ついでに), all at once (一度に), and apiece (ずつ)",
    summary:
      "Dropping off a letter while heading to the grocery store (ついでに) and learning Japanese two pages at a time (二ページずつ) instead of all at once (一度に).",
    readingMinutes: 16,
    focusPoints: [
      "Every time (〜たびに) vs. regular intervals/each (〜ごとに)",
      "During / throughout: 〜中 (ちゅう vs. じゅう)",
      "While at it (〜ついでに), all at once (一度に) & apiece (〜ずつ)",
    ],
    available: true,
  },
  {
    number: 83,
    slug: "proportion-ba-hodo-tsurete",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "The More, The More: Parallel Change (ば〜ほど・につれて・にしたがって・一方だ)",
    subtitle: "Proportional change with ば〜ほど, につれて, にしたがって, と共に, and one-way trends with 一方だ",
    summary:
      "Notice how the more you practice Japanese, the more fun it gets (練習すればするほど) — while Tokyo summers seem to keep getting hotter and hotter (暑くなる一方だ).",
    readingMinutes: 16,
    focusPoints: [
      "The more A, the more B: 〜ば〜ほど",
      "Gradual parallel change: 〜につれて, 〜にしたがって & 〜と共に",
      "One-way ongoing trend: 〜一方だ",
    ],
    available: true,
  },
  {
    number: 84,
    slug: "hypotheticals-toshitara-saeba",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "What If & If Only (とすれば・としたら・もしも〜たら・さえ〜ば)",
    subtitle:
      "Framing hypothetical scenarios (としたら / とすれば / とすると・もしも〜たら) and single minimum conditions (さえ・さえ〜ば)",
    summary:
      "Playing 'what if you won a free ticket anywhere in Japan?' over siphon coffee shows how としたら sets up thought experiments and さえ〜ば states the one thing you really need.",
    readingMinutes: 15,
    focusPoints: [
      "Assuming / supposing: 〜としたら・〜とすれば・〜とすると",
      "Emphatic hypothetical: もしも〜たら",
      "'Even' (〜さえ) & 'if only / as long as' (〜さえ〜ば)",
    ],
    available: true,
  },
  {
    number: 85,
    slug: "no-matter-what-temo-tatte",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "No Matter How Hard I Try (どんなに・いくら・たとえ〜ても・たって・どうしても)",
    subtitle:
      "Unconditional concession with どんなに〜ても, いくら〜ても, たとえ〜ても, casual たって, and stubborn どうしても",
    summary:
      "No matter how early Leo sets his alarm (いくら早く起きても), he somehow always forgets his commuter pass (どうしても) — mastering all five ways Japanese says 'no matter what.'",
    readingMinutes: 15,
    focusPoints: [
      "No matter how much: どんなに〜ても & いくら〜ても",
      "Even if (hypothetical extreme): たとえ〜ても & casual 〜たって",
      "No matter what / simply can't help: どうしても",
    ],
    available: true,
  },
  {
    number: 86,
    slug: "contrast-warini-kuseni-nishitewa",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Considering, Yet & Judgmental くせに (割に・にしては・くせに・ながらも・にしても)",
    subtitle: "Unexpected contrast with 割に, にしては, critical くせに, formal ながらも, and concessive にしても",
    summary:
      "Praising a tiny shop that tastes incredible for its price (安い割に) while side-eyeing a coworker who gives sleep advice despite staying up till 3 a.m. (くせに).",
    readingMinutes: 16,
    focusPoints: [
      "Unexpected for its level: 〜割に vs. 〜にしては",
      "Critical 'even though': 〜くせに",
      "Formal 'although' (〜ながらも) & 'even granting that' (〜にしても)",
    ],
    available: true,
  },
  {
    number: 87,
    slug: "contrast-tokoroga-toittemo",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "However, Plot Twists & Contrary To (ところが・といっても・ことは〜が・に反して)",
    subtitle:
      "Storytelling twists (ところが), qualifying statements (といっても・ことは〜が), casual だけど, and に反して",
    summary:
      "Leo declares 'I can cook!' — though by cooking he mostly means boiling ramen (料理ができるといっても) — and learns the plot-twist power of ところが and に反して.",
    readingMinutes: 15,
    focusPoints: [
      "Unexpected plot twist: ところが & contrary to expectations: 〜に反して",
      "Qualifying a claim: 〜といっても & 〜ことは〜が",
      "Conversational contrast / soft lead-in: だけど",
    ],
    available: true,
  },
  {
    number: 88,
    slug: "alternatives-kawarini-mushiro",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Instead Of, Rather Than & Or Else (代わりに・にかわって・というより・むしろ・それとも)",
    subtitle:
      "Substitutes and trade-offs (代わりに・にかわって), reframing (というより・むしろ), and binary questions (それとも)",
    summary:
      "Covering a shift on behalf of a sick teammate (にかわって) in exchange for lunch (代わりに), and deciding whether a cafe is 'cozy, or rather eccentric' (というより / むしろ).",
    readingMinutes: 15,
    focusPoints: [
      "Instead of / in return for (〜代わりに) & on behalf of (〜にかわって / にかわり)",
      "Reframing: 〜というより ('rather than') & むしろ ('rather / if anything')",
      "Choosing between alternatives in questions: それとも",
    ],
    available: true,
  },
  {
    number: 89,
    slug: "escalation-dakedenaku-mochiron",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Not Only A, But Also B (だけでなく・ばかりでなく・上に・はもちろん・も〜ば〜も)",
    subtitle: "Stacking praise or complaints with だけでなく, ばかりでなく, 上に, はもちろん, も〜ば〜も, and さらに",
    summary:
      "Raving about Kissaten Kohaku — 'not only is the coffee great, the toast is thick, and furthermore Mochi greets you at the door!' — puts all six N3 escalation tools into play.",
    readingMinutes: 16,
    focusPoints: [
      "Not only... but also: 〜だけでなく, 〜ばかりでなく & 〜上に",
      "Goes without saying: 〜はもちろん",
      "Both A and B (〜も〜ば〜も) & furthermore (さらに)",
    ],
    available: true,
  },
  {
    number: 90,
    slug: "extent-hodo-kurai-kurabete",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "To the Extent That & Compared To (ほど・ほど〜ない・くらい・に比べて・よりも)",
    subtitle:
      "Dramatic degree (ほど・くらい), negative comparisons (ほど〜ない), formal に比べて, よりも, and 'as much as' だけ",
    summary:
      "Laughing so hard his stomach hurts (お腹が痛くなるほど) and admitting nothing beats homemade curry (母のカレーほどおいしいものはない) unlocks Japanese extent and comparison.",
    readingMinutes: 16,
    focusPoints: [
      "Degree / extent: 〜ほど & 〜くらい / ぐらい & 'as much as' 〜だけ",
      "Not as X as Y: 〜ほど〜ない",
      "Comparing formally: 〜に比べて & emphatic 〜よりも",
    ],
    available: true,
  },
  {
    number: 91,
    slug: "scope-koso-kiri-seizei",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Precisely, Since Then & At Best (こそ・きり・数量+は・せいぜい・なるべく)",
    subtitle:
      "Pinpoint emphasis (こそ), 'since / only' (きり), minimums (数量+は), upper caps (せいぜい), and なるべく",
    summary:
      "Saying 'this year for sure!' (今年こそ), noticing a borrowed book hasn't returned since May (貸したきり), and estimating a budget of 'at least 3,000 yen, at most 5,000' (三千円は / せいぜい).",
    readingMinutes: 15,
    focusPoints: [
      "Emphatic focus ('precisely / for sure'): 〜こそ",
      "Only / unchanged since: 〜きり",
      "At least ([Number]+は), at most (せいぜい) & as much as possible (なるべく)",
    ],
    available: true,
  },
  {
    number: 92,
    slug: "framing-nitsuite-nitotte-taishite",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Regarding, For & Towards (について・に関して・にとって・に対して・として)",
    subtitle:
      "Framing topics (について・に関して), perspectives (にとって), targets/contrasts (に対して), and roles (として)",
    summary:
      "Preparing a presentation 'about remote work' (について / に関して) from the standpoint of new hires (にとって) in his role as project coordinator (として).",
    readingMinutes: 16,
    focusPoints: [
      "About / regarding: 〜について & formal 〜に関する / に関して",
      "From someone's standpoint: 〜にとって",
      "Towards / in contrast with (〜に対して) & in the role of (〜として)",
    ],
    available: true,
  },
  {
    number: 93,
    slug: "sources-niyoruto-niyotte-tsujite",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "According To, By Means Of & Through (によると・によって・を通じて・において)",
    subtitle:
      "Citing sources (によると / によれば), cause/means/variation (によって / による), mediums (を通じて / を通して), and formal settings (において)",
    summary:
      "Reading a feature article on Japanese coffee culture ('according to the survey...' — によると, 'varying by region' — 地域によって, 'through local cafés' — を通じて) demystifies four N3 workhorses.",
    readingMinutes: 16,
    focusPoints: [
      "Citing sources: 〜によると / 〜によれば",
      "Means, cause, authorship & variation: 〜によって / 〜による",
      "Through / throughout (〜を通じて / を通して) & formal setting (〜において / における)",
    ],
    available: true,
  },
  {
    number: 94,
    slug: "focus-chuushin-hajime-betsu",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Centered On, Starting With & Aside From (を中心に・をはじめ・は別として・にかけて)",
    subtitle:
      "Highlighting focal points (を中心に), representative examples (をはじめ), exceptions (は別として), fame (は〜で有名), and spans (から〜にかけて)",
    summary:
      "Planning a Tokyo guidebook page — 'centered on Kichijōji' (を中心に), 'starting with Inokashira Park' (をはじめ), 'famous for cafés' (で有名), and 'from March through April' (から〜にかけて).",
    readingMinutes: 15,
    focusPoints: [
      "Focused on (〜を中心に) & starting with (〜をはじめ)",
      "Setting aside (〜は別として) & famous for (〜は〜で有名)",
      "Across a span / area: 〜から〜にかけて & 〜にかけて",
    ],
    available: true,
  },
  {
    number: 95,
    slug: "manner-toorini-komete-furi",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Just As Shown, Heartfelt & Pretending (とおりに・を込めて・ふりをする・まるで・に慣れる)",
    subtitle:
      "Following models (とおりに), pouring feeling in (を込めて), faking it (ふりをする), vivid similes (まるで), and getting used to (に慣れる)",
    summary:
      "Folding origami 'exactly as shown in the diagram' (図のとおりに), pretending he totally understands a fast joke (わかったふりをする), and finally getting used to rush-hour transfers (に慣れる).",
    readingMinutes: 15,
    focusPoints: [
      "Just as / in the same way: 〜とおりに",
      "Filled with feeling (〜を込めて) & vivid 'just like' (まるで〜ようだ)",
      "Pretending (〜ふりをする) & getting used to (〜に慣れる)",
    ],
    available: true,
  },
  {
    number: 96,
    slug: "tendencies-darake-gachi-ppoi",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Covered In, Tending To & -ish (だらけ・がち・気味・っぽい・的)",
    subtitle:
      "Five expressive N3 suffixes for messy abundance (だらけ), habits (がち), slight symptoms (気味), -ish traits (っぽい), and -like adjectives (的)",
    summary:
      "Returning from a rainy hike covered in mud (泥だらけ), feeling a touch of a cold (風邪気味), and realizing his notebook is full of childish doodles (子供っぽい / 間違いだらけ).",
    readingMinutes: 16,
    focusPoints: [
      "Covered in / full of (undesirable): 〜だらけ",
      "Prone to (〜がち) vs. slightly feeling (〜気味)",
      "-ish / seems like (〜っぽい) & turning nouns into な-adjectives (〜的)",
    ],
    available: true,
  },
  {
    number: 97,
    slug: "suitability-muke-muki-ppanashi",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Aimed At vs. Suitable For (向け・向き) & Left Unchecked (っぱなし・てばかりいる)",
    subtitle:
      "Distinguishing 向け from 向き, leaving things undone with っぱなし, and complaining with ばかりで / てばかりいる",
    summary:
      "Shopping for a textbook 'designed for beginners' (初心者向け) vs. a café 'suitable for studying' (勉強向き) — while Mika scolds Leo for leaving the fridge open (開けっぱなし) and playing games nonstop (てばかりいる).",
    readingMinutes: 15,
    focusPoints: [
      "Designed for (〜向け) vs. naturally suited for (〜向き)",
      "Left in an unfinished/on state: 〜っぱなし",
      "Doing nothing but (critical): 〜ばかりで & 〜てばかりいる",
    ],
    available: true,
  },
  {
    number: 98,
    slug: "compound-verbs-part-1",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Compound Verbs Part 1: Finishing, Redoing & Together (切る・上げる・直す・合う)",
    subtitle: "Snapping 切る, 切れない, 上げる, 直す, and 合う onto verb stems for instant precision",
    summary:
      "Finishing a giant bowl of ramen to the last drop (食べ切る), rewriting a messy email (書き直す), and talking things out together (話し合う) — no separate vocab memorization required.",
    readingMinutes: 15,
    focusPoints: [
      "Complete to the end (〜切る) vs. too much to finish (〜切れない)",
      "Bring to completion / polish up: 〜上げる (作り上げる・書き上げる)",
      "Redo (〜直す) & mutual action together (〜合う)",
    ],
    available: true,
  },
  {
    number: 99,
    slug: "compound-verbs-part-2",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Compound Verbs Part 2: Deep Into, Half-Done & Hard To (込む・かける・通す・がたい)",
    subtitle:
      "Expressing depth (込む), interrupted/half-done actions (かける), seeing through (通す), and psychological difficulty (がたい)",
    summary:
      "Staring at a half-read novel (読みかけの本) while deep in thought (考え込む), sticking with a promise to the end (やり通す), and hearing a story that's hard to believe (信じがたい).",
    readingMinutes: 15,
    focusPoints: [
      "Move inside / do deeply: 〜込む (考え込む・飛び込む)",
      "Half-done / on the verge of: 〜かける (食べかけ・言いかけた)",
      "See through to the end (〜通す) & hard to do (〜がたい)",
    ],
    available: true,
  },
  {
    number: 100,
    slug: "intent-wazato-wazawaza-tsui",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "On Purpose, Out of Your Way & Oops (わざと・わざわざ・つい・ふと)",
    subtitle:
      "Four tiny adverbs that reveal whether an action was deliberate, extra-thoughtful, accidental, or spontaneous",
    summary:
      "Did Mochi knock over the pen on purpose (わざと)? Did Kenji-san go out of his way to save a muffin (わざわざ)? Why did Leo accidentally buy two desserts (つい) after a sudden thought (ふと)?",
    readingMinutes: 14,
    focusPoints: [
      "On purpose (わざと) vs. going out of one's way (わざわざ)",
      "Unintentionally / couldn't resist: つい",
      "Suddenly / spontaneously occurring to you: ふと",
    ],
    available: true,
  },
  {
    number: 101,
    slug: "spoken-nuance-tamono-kke",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Nostalgia, Memory Checks & Soft Questions (たものだ・っけ・んだって・のでしょうか)",
    subtitle:
      "Reminiscing (たものだ), checking fuzzy memory (っけ), casual hearsay (んだって), confirmation じゃない, and polite のでしょうか",
    summary:
      "Over evening coffee, Kenji-san reminisces about old Kichijōji (よく行ったものだ) while Leo tries to remember a coworker's birthday ('what day was it again?' — 何日だっけ？).",
    readingMinutes: 15,
    focusPoints: [
      "Nostalgic 'used to': 〜たものだ",
      "Checking memory (〜っけ) & casual hearsay (〜んだって)",
      "Surprise/confirmation じゃない & polite wondering 〜のでしょうか",
    ],
    available: true,
  },
  {
    number: 102,
    slug: "vagueness-nanka-ittai-nakanaka",
    stage: "n3",
    levelBadge: "JLPT N3",
    title: "Downplaying, Vagueness & Exasperation (なんか・か何か・一体・なかなか)",
    subtitle:
      "Casual hedging with なんか / なんて / など and か何か, emphatic 'what on earth' 一体, and positive なかなか",
    summary:
      "Brushing off a compliment with modesty ('someone like me...' — 私なんか), suggesting 'coffee or something' (コーヒーか何か), and realizing なかなか without ない actually means 'pretty impressive!'",
    readingMinutes: 14,
    focusPoints: [
      "Examples, modesty & downplaying: なんか / なんて / など & 〜か何か",
      "Exasperated emphasis ('what on earth?!'): 一体",
      "Positive なかなか ('quite / surprisingly good') vs. negative なかなか〜ない",
    ],
    available: true,
  },

  // ── Stage 5 · Social Precision (JLPT N2) ────────────────────────────────────
  {
    number: 103,
    slug: "surviving-conference-room-keigo",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Surviving the Conference Room: The Elevator Model of Keigo",
    subtitle: "Mapping ウチ vs. ソト, polite requests with お〜願う, and formal superior command たまえ",
    summary:
      "Before his first major client presentation with Buchō Takahashi, Leo learns the single mental model that makes all keigo logical: it isn't about sounding fancy — it's about whose elevator goes up and whose goes down.",
    readingMinutes: 17,
    focusPoints: [
      "The 3 pillars: 丁寧語 (polite), 尊敬語 (respectful), 謙譲語 (humble) & ウチ/ソト",
      "Formal request frame: お〜願う ('could you please...')",
      "Recognizing literary/superior command: V(ます-stem) + たまえ",
    ],
    available: true,
  },
  {
    number: 104,
    slug: "respectful-humble-baito-keigo",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Respectful Verbs, Humble Verbs & Baito-Keigo Blunders",
    subtitle: "Core irregular keigo pairs, お〜になる / お〜する, and why double keigo backfires",
    summary:
      "Leo practices greeting clients without accidentally praising his own email or serving 'the coffee-sama' — mastering いらっしゃる / 伺う, おっしゃる / 申す, ご覧になる / 拝見する, and productive keigo templates.",
    readingMinutes: 17,
    focusPoints: [
      "Essential irregular respectful & humble verb pairs",
      "Productive patterns: お〜になる, お〜する & 〜ていただく",
      "Spotting & avoiding 二重敬語 (double keigo) and baito-keigo",
    ],
    available: true,
  },
  {
    number: 105,
    slug: "cushion-words-business-emails",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Cushion Words, Emails & Diplomatic 'No' (かねる・かねない)",
    subtitle: "クッション言葉, Japanese email architecture, polite inability かねる, and risk warning かねない",
    summary:
      "Drafting a real client follow-up email with Mika shows how a two-second cushion plus かねる ('unable to accommodate') turns a blunt refusal into smooth professional Japanese — while かねない warns of real risks.",
    readingMinutes: 16,
    focusPoints: [
      "Cushion phrases (恐れ入りますが・お手数ですが) & business email structure",
      "Polite refusal / inability: 〜かねる (いたしかねます・わかりかねます)",
      "Unwanted possibility / risk: 〜かねない ('might very well...')",
    ],
    available: true,
  },
  {
    number: 106,
    slug: "classic-negatives-zaru-o-enai",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Classical Echoes of Obligation (ぬ・ねばならない・ざるを得ない・よりほかない)",
    subtitle: "Traditional negative ぬ, formal duty ねばならない, and inescapable choices ざるを得ない / よりほかない",
    summary:
      "Reading an official building notice and a tough project memo shows how classical negative ぬ survives in modern N2 speech whenever a speaker has no choice left.",
    readingMinutes: 16,
    focusPoints: [
      "Traditional negative verb ending: 〜ぬ (知らぬ・思わぬ)",
      "Formal obligation: 〜ねばならない",
      "Having no choice but to: 〜ざるを得ない & 〜よりほかない",
    ],
    available: true,
  },
  {
    number: 107,
    slug: "will-not-and-cannot-afford-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Will Not, Torn Between & Cannot Afford To (まい・てはいられない・てはならない)",
    subtitle:
      "Resolute refusal まい, hesitation ようか〜まいか, urgency てはいられない, and formal prohibition てはならない",
    summary:
      "Vowing never to pull another all-nighter (二度と徹夜するまい) while torn between taking a taxi or walking (乗ろうか乗るまいか) brings N2 resolve and urgency to life.",
    readingMinutes: 16,
    focusPoints: [
      "Strong negative intent / probability (〜まい) & hesitation (〜ようか〜まいか)",
      "Cannot afford to keep doing: 〜てはいられない & 〜てばかりはいられない",
      "Formal prohibition / moral rule: 〜てはならない",
    ],
    available: true,
  },
  {
    number: 108,
    slug: "cant-help-it-naranai-tamaranai",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Can't Help It, Dying To & Seeing It Through (てならない・てたまらない・ないではいられない)",
    subtitle:
      "Uncontrollable feelings (てならない・てたまらない), irresistible urges (ないではいられない), and grit (抜く)",
    summary:
      "Waiting for exam results — dying of curiosity (気になってたまらない) and unable to stop smiling (笑わないではいられない) after pushing through a tough month (頑張り抜く).",
    readingMinutes: 15,
    focusPoints: [
      "Overwhelmingly / can't help feeling: 〜てならない & 〜てたまらない",
      "Cannot refrain from doing: 〜ないではいられない",
      "Seeing something through to the very end: 〜抜く (やり抜く・考え抜く)",
    ],
    available: true,
  },
  {
    number: 109,
    slug: "getting-by-without-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Getting By Without & Cutting Out (なくて済む・ずに済む・ことなく・抜きで)",
    subtitle:
      "Avoiding hassle (なくて済む・ずに済む), never once doing (ことなく), leaving out (抜きで), and disregarding (もかまわず)",
    summary:
      "Fixing a printer jam without calling IT (呼ばずに済んだ), skipping formal introductions (挨拶抜きで), and watching Mochi nap on the keyboard without caring a bit (もかまわず).",
    readingMinutes: 15,
    focusPoints: [
      "Getting by without doing: 〜なくて済む & 〜ずに済む",
      "Without doing even once: 〜ことなく",
      "Leaving out (〜抜きにして / 抜きで) & without caring (〜もかまわず)",
    ],
    available: true,
  },
  {
    number: 110,
    slug: "possible-impossible-eru-kkonai",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Possible, Unthinkable & No Chance! (得る・得ない・っこない・なくはない)",
    subtitle: "Formal possibility (得る / 得ない), emphatic colloquial impossibility (っこない), and hedged なくはない",
    summary:
      "Debating whether a train delay could happen in clear weather ('it's possible' — あり得る vs. 'no way!' — あり得ない / できるっこない) clarifies N2's possibility spectrum.",
    readingMinutes: 15,
    focusPoints: [
      "Formal possibility & impossibility: 〜得る (える / うる) & 〜得ない (えない)",
      "Emphatic spoken 'no chance of': 〜っこない",
      "Softened double negative: 〜なくはない / 〜なくもない",
    ],
    available: true,
  },
  {
    number: 111,
    slug: "strong-negatives-mattaku-rokuni",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Not One Bit & Hardly Properly (ちっとも・全く・少しも・ろくに・として〜ない)",
    subtitle:
      "Emphatic negatives (ちっとも・全く・少しも・何も〜ない), insufficient effort (ろくに〜ない), and not even one (として〜ない)",
    summary:
      "Trying to assemble flat-pack furniture without properly reading the manual (ろくに読まないで) while the wobbly shelf refuses to budge even a millimeter (ちっとも・少しも).",
    readingMinutes: 15,
    focusPoints: [
      "Not at all: ちっとも〜ない, 全く〜ない, 少しも〜ない & 何も〜ない",
      "Not properly / barely: ろくに〜ない",
      "Not even a single one: [Counter] として〜ない",
    ],
    available: true,
  },
  {
    number: 112,
    slug: "merely-and-far-from-dokoroka",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Nothing More Than & Far From It (に過ぎない・でしかない・のみ・どころか)",
    subtitle: "Minimizing claims (に過ぎない・でしかない・のみ) vs. dramatic contrast (どころか・どころではない)",
    summary:
      "Correcting a rumor that Leo is fluent ('I'm merely a beginner' — 初心者に過ぎない) and laughing at a vacation plan when he's buried in deadlines ('far from traveling, I can't even sleep!' — どころではない).",
    readingMinutes: 15,
    focusPoints: [
      "Merely / no more than: 〜に過ぎない, 〜でしかない & formal 〜のみ",
      "Far from A, actually B: 〜どころか",
      "No time/place for / anything but: 〜どころではない",
    ],
    available: true,
  },
  {
    number: 113,
    slug: "mono-family-part-1",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "The もの Family Part 1: Wisdom, Feelings & Excuses",
    subtitle:
      "General truths & emotion (ものだ), strong 'shouldn't' (ものではない), deep feeling (ものがある), and excuses (もの / ものだから)",
    summary:
      "Over late-night siphon coffee, Kenji-san shares old-school wisdom ('time flies' — 早いものだ; 'you shouldn't lie' — ものではない) while Leo makes polite excuses with ものだから.",
    readingMinutes: 16,
    focusPoints: [
      "General truth, emotion & memories (〜ものだ) vs. moral 'shouldn't' (〜ものではない)",
      "Deep impression ('there is something truly...'): 〜ものがある",
      "Explanatory excuse: casual 〜もの / もん & polite 〜ものだから",
    ],
    available: true,
  },
  {
    number: 114,
    slug: "mono-family-part-2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "The もの Family Part 2: As If, If Only & Although",
    subtitle:
      "Emphatic denial (ものか / もんか), daring hypothetical (ものなら), formal 'although' (ものの), and というものだ / ではない",
    summary:
      "Swearing 'as if I'd ever eat that ghost-pepper ramen again!' (食べるものか!) and discovering how written essays soften contrast with ものの and nuance claims with というものではない.",
    readingMinutes: 16,
    focusPoints: [
      "Emphatic 'there's no way!': 〜ものか / 〜もんか",
      "If one could / if you dare (〜ものなら) & formal 'although' (〜ものの)",
      "That's what X really is (〜というものだ) vs. no guarantee (〜というものではない)",
    ],
    available: true,
  },
  {
    number: 115,
    slug: "koto-family-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "The こと Family: Advice, Exclamation & Doesn't Mean",
    subtitle:
      "Direct advice (ことだ), character-based 'because' (ことだから), emotion (ことか・ことに・幸いなことに), and ことにはならない",
    summary:
      "Because it's Mika we're talking about (美香さんのことだから), she's already ten minutes early — and fortunately (幸いなことに), she saved Leo a window seat.",
    readingMinutes: 16,
    focusPoints: [
      "Core advice (〜ことだ) & character-based reason (〜ことだから)",
      "Exclamation (どんなに〜ことか) & emotional framing (〜ことに / 幸いなことに)",
      "Just because X doesn't mean Y: 〜ことにはならない",
    ],
    available: true,
  },
  {
    number: 116,
    slug: "certainty-and-natural-touzen",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "No Doubt & Only Natural (に決まっている・に相違ない・も当然だ・のももっともだ)",
    subtitle:
      "Strong certainty (に決まっている・に相違ない・にほかならない) and inevitable common sense (も当然だ・て当然だ・のももっともだ)",
    summary:
      "When Leo forgets to charge his phone all weekend, Mika isn't surprised it died ('of course it did!' — 切れて当然だ / 切れるに決まっている) — mastering six N2 certainty frames.",
    readingMinutes: 16,
    focusPoints: [
      "Certainty: 〜に決まっている (spoken), 〜に相違ない (formal) & 〜にほかならない ('nothing other than')",
      "Only natural / as a matter of course: 〜も当然だ & 〜て当然だ",
      "Understandable / no wonder: 〜のももっともだ",
    ],
    available: true,
  },
  {
    number: 117,
    slug: "judging-from-kara-miruto",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Judging From What I See (から言うと・から見ると・からすると・からして・ところを見ると)",
    subtitle: "Evaluating evidence and viewpoints using the five から〜 and ところを見ると frames",
    summary:
      "Judging from the line down the block (行列からすると) and even from the smell alone (匂いからして), the new bakery in Kichijōji is already a hit.",
    readingMinutes: 15,
    focusPoints: [
      "In terms of / from the viewpoint of: 〜から言うと & 〜から見ると",
      "Judging from clues: 〜からすると / からすれば & 〜ところを見ると",
      "Even judging from one small detail: 〜からして",
    ],
    available: true,
  },
  {
    number: 118,
    slug: "perspective-nishitara-jou",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "From Their Viewpoint & In Terms Of (にしたら・の上では・上・と考えられる・ふうに)",
    subtitle:
      "Stepping into someone's shoes (にしたら / にすれば), formal scope (の上では・上), objective と考えられる, and manner (ふうに)",
    summary:
      "Looking at a company policy 'from a newcomer's perspective' (新人にすれば) vs. 'on paper / legally' (法律上 / 計算の上では) gives Leo crisp analytical phrasing.",
    readingMinutes: 16,
    focusPoints: [
      "From someone's perspective: 〜にしたら / 〜にすれば",
      "In terms of / on the level of: 〜の上では & 〜上 (じょう)",
      "Objective inference (〜と考えられる) & manner (〜ふうに / 〜というふうに)",
    ],
    available: true,
  },
  {
    number: 119,
    slug: "apparently-and-fear-osore",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Apparently, In Danger Of & As If (どうやら・恐らく・恐れがある・げ・かのように)",
    subtitle:
      "Nuanced speculation (どうやら・恐らく・とかで), formal warnings (恐れがある), emotional げ, and vivid かのように",
    summary:
      "Watching a typhoon forecast ('there is a risk of heavy rain' — 大雨の恐れがある) while Mochi stares out the window looking oddly lonely (寂しげに) as if predicting the storm (かのように).",
    readingMinutes: 16,
    focusPoints: [
      "Speculation & hearsay: どうやら, 恐らく & casual 〜とか（で）",
      "Formal risk warning: 〜恐れがある",
      "Appears to feel (〜げ) & vivid 'as if' (〜かのように)",
    ],
    available: true,
  },
  {
    number: 120,
    slug: "precisely-because-dakeni",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Precisely Because & As Expected (だけに・だけあって・だけのことはある・からこそ・てこそ)",
    subtitle: "Highlighting earned results and deep reasons with the だけ and こそ emphasis families",
    summary:
      "Tasting Kenji-san's 30-year specialty blend — 'precisely because he roasts it himself, it's extraordinary' (だけあって / だけのことはある) — and why trying hard yourself makes victory sweeter (努力してこそ).",
    readingMinutes: 16,
    focusPoints: [
      "As expected of / earned reputation: 〜だけあって & 〜だけのことはある",
      "All the more because: 〜だけに",
      "Precisely because (〜からこそ) & only after doing (〜てこそ)",
    ],
    available: true,
  },
  {
    number: 121,
    slug: "worth-it-kai-sekkaku-semete",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Worth the Effort, Better Than Nothing & At Least (甲斐がある・だけましだ・せっかく・せめて)",
    subtitle: "Weighing effort and silver linings with 甲斐がある, だけましだ, まだしも, せっかく, せめて, and だけは",
    summary:
      "Hiking two hours in mist to catch five minutes of sunrise — 'still worth the climb!' (登った甲斐がある), 'at least it didn't rain' (だけましだ / せめて), and appreciating special effort (せっかく).",
    readingMinutes: 16,
    focusPoints: [
      "Worth the effort (〜甲斐がある) & doing all one can (〜だけは)",
      "Silver linings: 〜だけましだ & 〜ならまだしも",
      "Special effort / don't waste it (せっかく) & modest 'at least' (せめて)",
    ],
    available: true,
  },
  {
    number: 122,
    slug: "now-that-ijouwa-karaniwa",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Now That We've Committed (以上は・からには・上は・それなら)",
    subtitle: "Expressing firm resolve and logical follow-through from an established premise",
    summary:
      "Once Leo signs up for the neighborhood half-marathon ('now that I've entered, I'm finishing it!' — 申し込んだからには / 以上は / 上は), backing out is off the table.",
    readingMinutes: 14,
    focusPoints: [
      "Strong commitment from a premise: 〜以上は & 〜からには",
      "Formal 'now that / since': 〜上は",
      "Logical pivot in conversation: それなら ('if that's the case...')",
    ],
    available: true,
  },
  {
    number: 123,
    slug: "unless-and-bad-if-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Unless, As Long As & If You Keep Doing That (ないことには・限り・ようでは・ていては)",
    subtitle:
      "Strict conditions (ないことには〜ない・限り), ominous 'if' warnings (ようでは・ていては), and repetitive ては",
    summary:
      "Debugging a stubborn problem teaches Leo why 'unless you try, you won't know' (やってみないことにはわからない) and 'if you keep skipping sleep like that...' (寝ないでいては / そんなようでは).",
    readingMinutes: 16,
    focusPoints: [
      "Unless (〜ないことには〜ない) & as long as / as far as (〜限り)",
      "Ominous condition: 〜ようでは & 〜ていては",
      "Habitual/conditional 〜ては / では & alternating 〜ては〜ては",
    ],
    available: true,
  },
  {
    number: 124,
    slug: "whether-or-nishiro-toshitemo",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Whether A or B & Even Assuming (にせよ・にしろ・にしても・としても・とも)",
    subtitle: "Covering all possibilities with にせよ / にしろ, にしても〜にしても, としても, and literary とも",
    summary:
      "Planning an outdoor picnic where 'whether it's sunny or cloudy' (晴れにしろ曇りにしろ) and 'even assuming it rains' (雨が降るとしても), the team still has a backup café.",
    readingMinutes: 15,
    focusPoints: [
      "Even if / whether or: 〜にせよ / 〜にしろ & 〜にしろ〜にしろ",
      "Regardless of whether A or B: 〜にしても〜にしても",
      "Even assuming (〜としても) & emphatic 'even if' (〜とも)",
    ],
    available: true,
  },
  {
    number: 125,
    slug: "regardless-and-excluding-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Regardless Of, Excluding & Setting Aside (に関わらず・を問わず・を除いて・はともかく)",
    subtitle:
      "Sweeping rules (に関わらず・を問わず), formal contrast (にも関わらず), exceptions (を除いて・以外), and はともかく",
    summary:
      "Reading a Kichijōji community art-contest flyer — 'open regardless of age or experience' (年齢を問わず / に関わらず), 'excluding Mondays' (月曜を除いて), 'setting aside prizes...' (賞品はともかく).",
    readingMinutes: 16,
    focusPoints: [
      "Regardless of (〜に関わらず・〜を問わず) & despite (〜にも関わらず)",
      "Excluding / except for: 〜を除いて & 〜以外",
      "Setting aside for now: 〜はともかく",
    ],
    available: true,
  },
  {
    number: 126,
    slug: "kagiru-family-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Nothing Beats & Of All Days! (に限る・に限って・に限らず・に越したことはない)",
    subtitle: "Mastering the 限る family plus 'nothing is better than' に越したことはない",
    summary:
      "Why does it always rain on the exact day you forget your umbrella (傘を忘れた日に限って!), and why does nothing beat hot ramen in winter (冬はラーメンに限る / 備えるに越したことはない)?",
    readingMinutes: 15,
    focusPoints: [
      "Nothing is better than: 〜に限る & 〜に越したことはない",
      "Of all times / uniquely: 〜に限って",
      "Not limited to / not only: 〜に限らず",
    ],
    available: true,
  },
  {
    number: 127,
    slug: "just-because-and-tedemo",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Just Because & Going So Far As To (からと言って・くせして・てでも・てまで・だって)",
    subtitle:
      "Challenging assumptions (からと言って), sharp criticism (くせして), extreme determination (てでも・てまで), and casual だって",
    summary:
      "Arguing with a friend who skipped dinner just to buy a limited figurine (食事を抜いてまで) — 'just because it's rare doesn't mean you should starve!' (珍しいからと言って).",
    readingMinutes: 15,
    focusPoints: [
      "Just because X doesn't mean Y (〜からと言って) & casual 'because / even' (だって)",
      "Sharp colloquial 'even though': 〜くせして",
      "Even if I have to (〜てでも) & going so far as to (〜てまで)",
    ],
    available: true,
  },
  {
    number: 128,
    slug: "on-the-other-hand-hanmen",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "On the Other Hand & On the Contrary (一方で・反面・逆に・かえって・もっとも)",
    subtitle:
      "Balancing pros and cons (一方で・反面), reversals (逆に・かえって), and qualifying concessions (もっとも・それなのに・それにしても)",
    summary:
      "Weighing the convenience of living near the station against the train noise (便利な反面 / 一方で) — and discovering how trying too hard to relax can actually make you more tense (かえって).",
    readingMinutes: 16,
    focusPoints: [
      "Two sides of the coin: 〜一方で & 〜反面",
      "Reversal & irony: 逆に & かえって ('on the contrary / all the more')",
      "Qualification & contrast: もっとも, それなのに & それにしても",
    ],
    available: true,
  },
  {
    number: 129,
    slug: "not-only-formal-bakari-ka",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Not Only A, But Also B — Formal Style (ばかりか・のみならず・はもとより)",
    subtitle: "Elevating 'not only... but also' for essays, speeches, and persuasive writing",
    summary:
      "Writing a glowing review of Kissaten Kohaku — 'not only locals, but even visitors from Kyoto drop by' (地元のみならず / ばかりか / はもとより) — clarifies three formal escalation pillars.",
    readingMinutes: 14,
    focusPoints: [
      "Not only... but also (often surprising): 〜ばかりか",
      "Formal written 'not only': 〜のみならず",
      "Goes without saying / from the start: 〜はもとより",
    ],
    available: true,
  },
  {
    number: 130,
    slug: "moreover-and-on-top-of-that",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Moreover & To Make Matters Worse (に加えて・おまけに・その上・しかも・なお)",
    subtitle: "Stacking extra facts, lucky bonuses, or compounding disasters in speech and formal prose",
    summary:
      "Leo's Monday morning snowballs: his alarm failed, the train stalled, and on top of that (おまけに / その上 / しかも / に加えて) he brought two different shoes — plus formal notice addenda with なお.",
    readingMinutes: 15,
    focusPoints: [
      "In addition to (〜に加えて) & formal 'furthermore / note that' (なお)",
      "Stacking points: その上 & しかも",
      "As a bonus / to make matters worse: おまけに",
    ],
    available: true,
  },
  {
    number: 131,
    slug: "formal-framing-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Formal Framing: Debates, Basis & Guidance (をめぐって・に関わる・に基づいて・をもとに・に沿って・の下で)",
    subtitle: "Anchoring formal discussions around debates, sources, rules, and mentorship",
    summary:
      "Reading a neighborhood park redevelopment notice ('debate surrounding the plaza' — 広場をめぐって, 'based on resident feedback' — に基づいて / をもとに, 'following guidelines' — に沿って).",
    readingMinutes: 16,
    focusPoints: [
      "Surrounding a debate (〜をめぐって) & affecting/relating to (〜に関わる)",
      "Based on facts/rules (〜に基づいて) vs. inspired by source material (〜をもとに)",
      "Along / in line with (〜に沿って) & under the guidance/condition of (〜の下で)",
    ],
    available: true,
  },
  {
    number: 132,
    slug: "depending-on-oujite-shidai",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Depending On, In Response To & As You Please (に応じて・に応えて・に向かって・次第で・ままに)",
    subtitle:
      "Adapting to conditions (に応じて・次第で), answering expectations (に応えて), facing goals (に向かって), and yielding (ままに)",
    summary:
      "Kenji-san adjusts his roast 'depending on the season' (季節に応じて) in response to regulars' requests (要望に応えて), proving the flavor depends on effort (努力次第で).",
    readingMinutes: 15,
    focusPoints: [
      "Depending on / matching (〜に応じて) vs. determined by (〜次第で)",
      "In response to expectations/demands (〜に応えて) & heading towards (〜に向かって)",
      "Just as / letting things carry you: 〜ままに",
    ],
    available: true,
  },
  {
    number: 133,
    slug: "occasion-and-span-saishite",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "On the Occasion Of, Prior To & Spanning (に際して・にあたって・に先立ち・にわたって・にて)",
    subtitle: "Formal event framing for ceremonies, announcements, multi-day spans, and official notices",
    summary:
      "Reading a formal invitation to a three-day Kichijōji festival ('prior to opening' — 開会に先立ち, 'spanning three days' — 三日間にわたって, 'at the civic hall' — 市民会館にて, 'from 10:00' — 十時より).",
    readingMinutes: 16,
    focusPoints: [
      "On the occasion of: 〜に際して & 〜にあたって",
      "Prior to (〜に先立ち) & spanning across time/space (〜にわたって)",
      "Formal location/means particle (〜にて) & formal 'from' (〜より)",
    ],
    available: true,
  },
  {
    number: 134,
    slug: "turning-points-kikkake-ageku",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Turning Points & After All That (をきっかけに・を契機に・あげく・末に)",
    subtitle: "Catalysts that spark change (をきっかけに・を契機に) and long-built endings (あげく・末に)",
    summary:
      "How adopting a stray cat sparked Leo's love for his neighborhood (をきっかけに) — and how three hours of agonizing over a menu ended in ordering plain toast (迷ったあげく / 考えた末に).",
    readingMinutes: 15,
    focusPoints: [
      "Trigger / turning point: がきっかけで / をきっかけに & formal を契機に",
      "Negative/ironic end after much effort: 〜あげく (に)",
      "Hard-won or final outcome after a long process: 〜末に",
    ],
    available: true,
  },
  {
    number: 135,
    slug: "cause-bakarini-seika-nitsuki",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Simply Because, Perhaps Because & Official Cause (ばかりに・せいか・につき)",
    subtitle: "Regretful single causes (ばかりに), uncertain hunches (せいか), and crisp sign-board Japanese (につき)",
    summary:
      "Missing a flight simply because he forgot one stamp (忘れたばかりに), feeling sleepy perhaps because of the rain (雨のせいか), and reading signs that say 'Closed due to renovations' (改装中につき).",
    readingMinutes: 14,
    focusPoints: [
      "Regretful sole cause ('simply because...'): 〜ばかりに",
      "Tentative negative/neutral cause ('maybe because...'): 〜せいか",
      "Formal notice 'due to' & 'per unit': 〜につき",
    ],
    available: true,
  },
  {
    number: 136,
    slug: "trends-tomonatte-tsutsuaru",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Ongoing Trends & Shifting Landscapes (に伴って・つつある・次第に・ばかりだ・つつ)",
    subtitle:
      "Tracking gradual change (に伴って・次第に・つつある), worsening slides (ばかりだ), and formal 'while / despite' (つつ)",
    summary:
      "Observing how Kichijōji is steadily modernizing (変わりつつある) alongside rising tourism (に伴って), while Leo admits he keeps forgetting kanji even while knowing he should review (知りつつ).",
    readingMinutes: 16,
    focusPoints: [
      "Accompanying change (〜に伴って) & gradually (次第に)",
      "In the process of changing (〜つつある) vs. worsening trend (〜ばかりだ)",
      "Formal 'while doing' & 'although': 〜つつ",
    ],
    available: true,
  },
  {
    number: 137,
    slug: "no-sooner-than-n2",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "No Sooner Than & Immediately Upon (か〜ないかのうちに・かと思ったら・次第・と同時に・直ちに)",
    subtitle: "Capturing split-second chains, rapid reversals, and formal 'as soon as' action",
    summary:
      "No sooner does Leo step out of the station than a sudden shower hits (出たか出ないかのうちに), and the moment the clouds clear (かと思ったら) the sun blazes — plus formal 次第, と同時に, and 直ちに.",
    readingMinutes: 16,
    focusPoints: [
      "No sooner than / just as: 〜か〜ないかのうちに & 〜かと思ったら",
      "Formal 'as soon as': V(ます-stem) + 次第",
      "Simultaneously (〜と同時に) & immediately (直ちに)",
    ],
    available: true,
  },
  {
    number: 138,
    slug: "timing-tokorodatta-teirai",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Close Calls, Right When & Ever Since (ところだった・ところに・もう少しで・て以来・中を・につけ)",
    subtitle:
      "Near misses (もう少しで〜ところだった), untimely interruptions (ところに), 'ever since' (て以来), and triggers (につけ)",
    summary:
      "Nearly dropping a tray of coffee cups (もう少しで落とすところだった), getting a call right as he sat down (座ったところに), and thinking of home whenever autumn arrives (秋になるにつけ).",
    readingMinutes: 16,
    focusPoints: [
      "Close call: もう少しで〜ところだった",
      "Just at the moment (〜ところに) & in the midst of (〜中を / 中では)",
      "Ever since (〜て以来) & whenever / whether (〜につけ)",
    ],
    available: true,
  },
  {
    number: 139,
    slug: "time-adverbs-tokkuni-iyoiyo",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Long Ago, Before Long & In One Go (とっくに・やがて・いよいよ・再び・一気に・いきなり)",
    subtitle: "Six vivid N2 time and pace adverbs that make narratives move like cinema",
    summary:
      "Realizing the last train left ages ago (とっくに), watching a long-awaited festival finally begin (いよいよ), and finishing a thriller novel in one sitting (一気に).",
    readingMinutes: 14,
    focusPoints: [
      "Long ago (とっくに), before long (やがて) & at last (いよいよ)",
      "Once more (再び)",
      "In one go (一気に) & abruptly without warning (いきなり)",
    ],
    available: true,
  },
  {
    number: 140,
    slug: "degree-ijouni-wazukani-yohodo",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Beyond, At Least, Barely & Tremendously (以上に・少なくとも・わずかに・よほど・ばかり)",
    subtitle:
      "Calibrating quantity and intensity with 以上に, 少なくとも, わずかに, よほど / よっぽど, and approximate ばかり",
    summary:
      "Discovering that a hike was far tougher than expected (予想以上に / よほど), with barely five minutes to spare (わずかに) and at least ten blisters (少なくとも).",
    readingMinutes: 14,
    focusPoints: [
      "More than / beyond (〜以上に) & to a huge degree (よほど / よっぽど)",
      "At least (少なくとも) & slightly / barely (わずかに)",
      "Formal approximate quantity: [Number] ばかり",
    ],
    available: true,
  },
  {
    number: 141,
    slug: "stance-ichiou-douse-hatashite",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "More or Less, Anyhow & Sure Enough (一応・どうせ・果たして・いわゆる)",
    subtitle:
      "Four attitude-packed N2 adverbs for tentative prep (一応), resignation (どうせ), suspense (果たして), and labels (いわゆる)",
    summary:
      "Bringing a spare jacket 'just in case' (一応), fighting off 'why bother anyway' pessimism (どうせ), and wondering 'will it really work?' (果たして) on launch day.",
    readingMinutes: 14,
    focusPoints: [
      "Tentatively / just in case: 一応 (いちおう)",
      "Resigned 'anyhow / in any case': どうせ",
      "Suspense / 'sure enough' (果たして) & 'the so-called' (いわゆる)",
    ],
    available: true,
  },
  {
    number: 142,
    slug: "discourse-yousuruni-chinamini",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "To Sum Up, Incidentally & Come to Think Of It (要するに・ということは・ちなみに・そう言えば)",
    subtitle:
      "Steering conversations and presentations with 要するに, ということは, ちなみに, そう言えば, そうすると, and ようではないか",
    summary:
      "Leading a wrap-up meeting where Leo distills a 40-minute debate ('in short...' — 要するに), adds a handy aside (ちなみに), and rallies the team with formal ようではないか.",
    readingMinutes: 15,
    focusPoints: [
      "Summing up & concluding: 要するに & ということは",
      "Asides & transitions: ちなみに, そう言えば & そうすると",
      "Formal rally 'let us...': 〜ようではないか",
    ],
    available: true,
  },
  {
    number: 143,
    slug: "listing-oyobi-aruiwa-yarayara",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Formal Connectors & Chaotic Lists (及び・あるいは・といった・やら〜やら)",
    subtitle:
      "Formal 'and / or' (及び・あるいは), illustrative 'such as' (といった), and overwhelmed lists (やら〜やら)",
    summary:
      "Contrasting crisp contract language ('name and address' — 氏名及び住所, 'or' — あるいは) with Leo's frantic moving day ('boxes and bills and whatnot!' — やら〜やら).",
    readingMinutes: 14,
    focusPoints: [
      "Formal 'and' (及び) & 'or / perhaps' (あるいは)",
      "Illustrative grouping 'such as': 〜といった",
      "Overwhelmed / mixed listing: 〜やら〜やら",
    ],
    available: true,
  },
  {
    number: 144,
    slug: "written-conjunctions-news",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Written Conjunctions & Decoding Japanese News",
    subtitle: "連用形 (ます-stem) chaining, 〜であり / 〜であって, and noun-ending headlines (体言止め)",
    summary:
      "Leo opens a Japanese newspaper on the Chūō Line and discovers why written Japanese drops て-forms for crisp ます-stems and packs entire stories into twelve-kanji headlines.",
    readingMinutes: 16,
    focusPoints: [
      "Formal stem chaining (連用形) in articles & essays",
      "Formal copula chaining: 〜であり / 〜であって",
      "Newspaper compression & noun-ending headlines (体言止め)",
    ],
    available: true,
  },
  {
    number: 145,
    slug: "onomatopoeia-mimetic-precision",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Onomatopoeia Beyond Sound Effects (Mimetic Precision)",
    subtitle: "Using 擬態語 (gitaigo) for moods, textures, and motion like a native speaker",
    summary:
      "Why does Japanese have separate words for sleeping deeply (ぐっすり), feeling mentally foggy (もやもや), and bumping into someone unexpectedly (ばったり)? A rainy walk unlocks the sound-symbolism code.",
    readingMinutes: 16,
    focusPoints: [
      "Voicing & rhythm symbolism (さらさら vs. ざらざら)",
      "Everyday states & emotions: すっきり・もやもや・うっかり・ばったり",
      "Grammar slots: と adverbs, する verbs & の adjectives",
    ],
    available: true,
  },
  {
    number: 146,
    slug: "pragmatics-indirectness-irony",
    stage: "n2",
    levelBadge: "JLPT N2",
    title: "Pragmatics of Indirectness, Silence & Irony",
    subtitle: "Reading 建前 vs. 本音, hedging disagreement, and surviving polite Tokyo subtext",
    summary:
      "When a neighbor compliments Leo's 'very energetic' late-night guitar practice, Mika intervenes to decode how Japanese politeness, hedging (〜というか), and strategic silence work in real life.",
    readingMinutes: 16,
    focusPoints: [
      "Hedging & reframing: 〜というか・〜といえば・〜わけじゃないけど",
      "Recognizing indirect refusals & polite warnings",
      "Balancing 建前 (social harmony) and 本音 (true intent)",
    ],
    available: true,
  },

  // ── Stage 6 · Literary Echoes (JLPT N1) ─────────────────────────────────────
  {
    number: 147,
    slug: "classical-prohibitions-bekarazu",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Classical Prohibitions & Moral Standing (べからず・まじき・たるもの)",
    subtitle:
      "Formal bans (べからず), unworthy acts (まじき), rightful expectations (てしかるべきだ), and dignified roles (たるもの)",
    summary:
      "Spotting a classic 'Do not enter' park plaque (入るべからず) opens the door to N1's classical grammar fossils — crisp rules of conduct and dignified expectations.",
    readingMinutes: 16,
    focusPoints: [
      "Classical prohibition: 〜べからず / 〜べからざる",
      "Unacceptable for one's role: 〜まじき & 〜たるもの / たる",
      "Rightful / appropriate expectation: 〜てしかるべきだ",
    ],
    available: true,
  },
  {
    number: 148,
    slug: "beku-and-ngatameni-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Bound to Happen & High Purpose (べく・べくして・べくもない・んがために)",
    subtitle: "Formal purpose (べく・んがために), inevitable destiny (べくして), and impossibility (べくもない)",
    summary:
      "Reading a biography of a master coffee roaster shows how the classical べく family conveys soaring purpose, inevitable triumph (勝つべくして勝った), and utter impossibility.",
    readingMinutes: 16,
    focusPoints: [
      "Formal 'in order to': 〜べく & emphatic 〜んがために",
      "Inevitable natural course: 〜べくして",
      "Cannot possibly be: 〜べくもない",
    ],
    available: true,
  },
  {
    number: 149,
    slug: "irresistible-emotion-kinjienai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Can't Help It & Can't Bear It (を禁じ得ない・に忍びない・てやまない・て敵わない)",
    subtitle:
      "Formal emotional intensity (を禁じ得ない・に忍びない・てやまない), unbearable て敵わない, and 思いをする",
    summary:
      "Watching an emotional farewell speech at the office demonstrates how N1 elevates raw human feelings — 'unable to suppress tears' (涙を禁じ得ない) and 'wishing endlessly' (願ってやまない).",
    readingMinutes: 16,
    focusPoints: [
      "Cannot help feeling (〜を禁じ得ない) & cannot bear to (〜に忍びない)",
      "Endless deep feeling (〜てやまない) & unbearable (〜て敵わない)",
      "Experiencing a feeling: 〜思いをする",
    ],
    available: true,
  },
  {
    number: 150,
    slug: "cannot-leave-undone-okanai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Will Definitely & Won't End With Just That (ずにはおかない・ずには済まない・てみせる)",
    subtitle:
      "Unstoppable resolve (ずにはおかない・てみせる) and inescapable consequences (ずには済まない・では済まない・て済むことではない)",
    summary:
      "When a software bug hits production right before a holiday, 'sorry won't cut it' (謝って済むことではない / では済まない) — Leo vows 'I'll fix it, just watch!' (直してみせる).",
    readingMinutes: 16,
    focusPoints: [
      "Will inevitably / certainly do (〜ずにはおかない / ないではおかない) & fierce resolve (〜てみせる)",
      "Must / cannot get away without doing: 〜ずには済まない / ないでは済まない",
      "Won't end with just X: 〜では済まない & 〜て済むことではない",
    ],
    available: true,
  },
  {
    number: 151,
    slug: "forced-by-fate-yoginaku",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Forced By Circumstances & Stuck With It (を余儀なくされる・羽目になる・始末だ・ずじまい)",
    subtitle:
      "Formal compulsion (を余儀なくされる), unfortunate predicaments (羽目になる・始末だ), and never getting around to it (ずじまい)",
    summary:
      "A typhoon forces a festival cancellation (中止を余儀なくされる), leaves Leo stuck guarding ten boxes of bentō (羽目になる), and ends with his Kyoto trip never happening at all (行かずじまい).",
    readingMinutes: 16,
    focusPoints: [
      "Forced by circumstances: 〜を余儀なくされる",
      "Ending up stuck (〜羽目になる) & regrettable end result (〜始末だ)",
      "Ended up never doing: 〜ずじまい",
    ],
    available: true,
  },
  {
    number: 152,
    slug: "not-even-dani-sura-taritomo",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Not Even a Single Second (だに・すら・たりとも・ずとも・もしないで)",
    subtitle:
      "Dramatic minimum emphasis (だに・すら・たりとも), 'even without' (ずとも), and 'without even' (もしないで)",
    summary:
      "From 'never even dreamed of it' (想像だにしなかった) to 'not even one minute to waste' (一分たりとも), these compact N1 particles sharpen every extreme.",
    readingMinutes: 15,
    focusPoints: [
      "Not even (〜だに / だにしない) & emphatic 'even' (〜すら / ですら)",
      "Not even the smallest unit: [Minimal unit] たりとも〜ない",
      "Even without doing (〜ずとも) & without even doing (〜もしないで)",
    ],
    available: true,
  },
  {
    number: 153,
    slug: "indispensable-nakushitewa",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Indispensable & Without Doing (なくしては・ことなしに・なしに・あっての)",
    subtitle:
      "What something cannot exist without (なくしては・あっての), formal 'without' (ことなしに・なしに), and precaution (ことのないように)",
    summary:
      "Kenji-san insists Kissaten Kohaku exists only because of its regulars (常連客あっての店) and could never run without fresh beans (なくしては成り立たない).",
    readingMinutes: 15,
    focusPoints: [
      "Cannot exist without (〜なくしては) & owes everything to (〜あっての)",
      "Formal 'without doing / without': 〜ことなしに & 〜なしに / なしで",
      "Careful prevention ('so as not to'): 〜ことのないように",
    ],
    available: true,
  },
  {
    number: 154,
    slug: "no-way-to-subeganai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "No Means Left & Impossible Even If I Tried (術がない・ようにも〜ない・どうにも〜ない)",
    subtitle:
      "Utter helplessness (術がない・ようにも〜ない・どうにも〜ない・てもどうにもならない) and unrealistic goals (には無理がある)",
    summary:
      "Locked out of his apartment with his spare key inside, Leo has no way to open the door (開ける術がない) and couldn't climb the balcony even if he wanted to (登ろうにも登れない).",
    readingMinutes: 16,
    focusPoints: [
      "No way / means left: 〜術がない",
      "Even if I wanted to, I couldn't: 〜ようにも〜ない",
      "Helplessness (どうにも〜ない・てもどうにもならない) & unrealistic (〜には無理がある)",
    ],
    available: true,
  },
  {
    number: 155,
    slug: "no-need-mademonai-ataranai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "No Need To & Formal Permission (までもない・には当たらない・には及ばない・ても差し支えない)",
    subtitle:
      "Unnecessary fuss (までもない・には当たらない・には及ばない・ほどのことではない), formal 'okay' (ても差し支えない), and ただ〜のみだ",
    summary:
      "Reassuring a panicked colleague — 'it's nothing worth apologizing over' (謝るほどのことではない / 驚くには当たらない / 心配には及ばない) — masters N1's calm, understated register.",
    readingMinutes: 16,
    focusPoints: [
      "No need to go so far as: 〜までもない / までもなく & 〜ほどのことではない",
      "Unwarranted / unnecessary: 〜には当たらない & 〜には及ばない",
      "Formal permission (〜ても差し支えない) & 'all we can do is' (ただ〜のみだ)",
    ],
    available: true,
  },
  {
    number: 156,
    slug: "worthy-of-nitaru-niatai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Worthy Of, Bearable & Easy to Imagine (に足る・に値する・に耐える・に難くない)",
    subtitle:
      "Evaluating merit and endurance with に足る / に足らない, に値する, に耐える / に耐えない, and に難くない",
    summary:
      "Reviewing a restaurant that's truly 'worthy of praise' (賞賛に値する) vs. a terrible sequel 'unbearable to watch' (見るに耐えない) and 'not worth discussing' (取るに足らない).",
    readingMinutes: 16,
    focusPoints: [
      "Worthy / unworthy of: 〜に足る / に足りる & 〜に足らない / に足りない",
      "Deserving of merit: 〜に値する",
      "Able / unable to bear (〜に耐える / に耐えない) & easy to imagine (〜に難くない)",
    ],
    available: true,
  },
  {
    number: 157,
    slug: "hedged-possibility-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Not Entirely Impossible & Wistful Hopes (ないものでもない・ないとも限らない・と言えなくもない)",
    subtitle:
      "Cautious double negatives (ないものでもない・ないとも限らない・と言えなくもない), wistful ないものか, and 可能性がある",
    summary:
      "In a classic Japanese debate, nobody says 'yes' bluntly — they say 'it's not that it couldn't be called a success' (成功と言えなくもない) and 'isn't there some way...?' (ないものだろうか).",
    readingMinutes: 15,
    focusPoints: [
      "Cautious possibility: 〜ないものでもない & 〜ないとも限らない",
      "Hedged agreement: 〜と言えなくもない",
      "Wistful 'can't we...?' (〜ないものか / ないものだろうか) & 可能性がある",
    ],
    available: true,
  },
  {
    number: 158,
    slug: "emphatic-denial-yashinai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Not in the Least & Never Once (でも何でもない・やしない・ためしがない・うちに入らない)",
    subtitle:
      "Flat-out dismissal (でも何でもない・うちに入らない・まるっきり), colloquial やしない, and 'has never once happened' (ためしがない)",
    summary:
      "Dismissing a 10-minute walk as 'hardly even exercise' (運動のうちに入らない) and teasing Leo that he's never once arrived early (早く来たためしがない / 来やしない).",
    readingMinutes: 15,
    focusPoints: [
      "Not at all / nothing like that: 〜でも何でもない / 〜くも何ともない & まるっきり",
      "Strong spoken negative: 〜やしない",
      "Never once happened (〜ためしがない) & doesn't even count as (〜うちに入らない)",
    ],
    available: true,
  },
  {
    number: 159,
    slug: "rhetorical-certainty-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "What Else Could It Be? Rhetorical Force (でなくてなんだろう・ではあるまいか・にもほどがある)",
    subtitle:
      "Rhetorical assertions (でなくてなんだろう・ではあるまいか), sharp rebukes (ではあるまいし), and 'going too far' (にもほどがある)",
    summary:
      "Calling out a coworker's absurd excuse — 'you're not a child!' (子供ではあるまいし), 'there's a limit to being late!' (遅刻するにもほどがある) — masters N1's rhetorical punch.",
    readingMinutes: 15,
    focusPoints: [
      "Rhetorical certainty: 〜でなくてなんだろう ('what else could it be?')",
      "Literary 'isn't it...?': 〜ではあるまいか",
      "Sharp contrast (〜ではあるまいし) & 'too far!' (〜にもほどがある)",
    ],
    available: true,
  },
  {
    number: 160,
    slug: "utmost-extremes-kiwamaru",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Utmost Extremes (極まる・極まりない・の至り・の極み・限りだ)",
    subtitle:
      "Formal superlatives of emotion and evaluation — from deep gratitude (光栄の至り) to sheer rudeness (失礼極まりない)",
    summary:
      "Contrasting an award-ceremony speech ('utmost honor' — 光栄の至り / 嬉しい限りだ) with an angry editorial ('utterly reckless' — 危険極まりない / 愚の極み).",
    readingMinutes: 15,
    focusPoints: [
      "Utterly / extremely: 〜極まる & 〜極まりない",
      "The height / peak of: 〜の至り & 〜の極み",
      "Feeling strongly to the utmost: 〜限りだ",
    ],
    available: true,
  },
  {
    number: 161,
    slug: "intensifiers-konouenai",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Beyond Words & Endless (ことこの上ない・といったらない・のなんのって・切りがない)",
    subtitle:
      "Expressive peaks from formal ことこの上ない to lively spoken のなんのって, といったらない, なんという, and 切りがない",
    summary:
      "Describing the view from Mount Fuji at dawn — 'so breathtaking words can't capture it!' (美しいのなんのって / 美しいといったらない / なんという景色) — and listing reasons endlessly (切りがない).",
    readingMinutes: 15,
    focusPoints: [
      "Nothing surpasses: 〜ことこの上ない / この上ない / この上なく",
      "Spoken & emphatic extremes: 〜といったらない & 〜のなんのって",
      "Exclamation (なんという / なんと / なんて) & 'no end to' (切りがない)",
    ],
    available: true,
  },
  {
    number: 162,
    slug: "unique-and-unmatched-naradewa",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "One of a Kind & Unmatched (ならでは・きっての・をおいて〜ない・にも増して)",
    subtitle:
      "Praising singular excellence with ならでは, きっての, をおいて〜ない, にも増して, and とは比べものにならない",
    summary:
      "Praising Kichijōji's unique autumn charm (吉祥寺ならでは), calling Kenji-san the finest roaster in town (町きっての名人 / 健司さんをおいてほかにいない), and comparing beyond measure.",
    readingMinutes: 16,
    focusPoints: [
      "Unique to X (〜ならでは) & the very greatest in a group (〜きっての)",
      "No one/nothing else besides X: 〜をおいて〜ない",
      "Even more than before (〜にも増して) & incomparable (〜とは比べものにならない)",
    ],
    available: true,
  },
  {
    number: 163,
    slug: "universal-concession-deare",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Whoever, Whatever & Any Kind Of (であれ・いかなる・いかに・はどうであれ)",
    subtitle:
      "Sweeping formal concessions with であれ / であろうと, であれ〜であれ, いかなる, いかに, and はどうであれ",
    summary:
      "Reading a museum charter — 'no matter what the reason' (いかなる理由であれ), 'however difficult it may be' (いかに困難であろうと), 'whatever the result' (結果はどうであれ).",
    readingMinutes: 16,
    focusPoints: [
      "Whoever / whatever / even: 〜であれ / 〜であろうと & 〜であれ〜であれ",
      "Formal 'any / whatever' (いかなる) & 'how / however' (いかに)",
      "Whatever X may be: 〜はどうであれ",
    ],
    available: true,
  },
  {
    number: 164,
    slug: "no-matter-youga-youto",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Whether You Do or Don't (ようが・ようと・ようと〜まいと・いずれにしても)",
    subtitle: "Volitional-based unconditional concessions and wrapping up with いずれにしても / いずれにしろ",
    summary:
      "No matter what anyone says (誰が何と言おうと), whether it rains or shines (降ろうが降るまいが), either way (いずれにしても) the weekend concert goes on.",
    readingMinutes: 15,
    focusPoints: [
      "Even if / no matter how: 〜ようが / 〜ようと",
      "Paired extremes: 〜ようが〜ようが & 〜ようと〜まいと / 〜ようが〜まいが",
      "In any case / either way: いずれにしても / いずれにしろ / いずれにせよ",
    ],
    available: true,
  },
  {
    number: 165,
    slug: "formal-concession-towaie",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Be That As It May & Even Supposing (とはいえ・といえども・とて・たところで・にしたところで)",
    subtitle: "Nuanced written concessions granting a point before pivoting to the real argument",
    summary:
      "Reading an essay on remote work — 'although spring has arrived, mornings stay chilly' (春とはいえ), 'even a veteran makes mistakes' (プロといえども), 'even if you rush now...' (急いだところで).",
    readingMinutes: 16,
    focusPoints: [
      "Although / be that as it may (〜とはいえ) & formal 'even though' (〜といえども)",
      "Literary 'even / even if': 〜とて",
      "Even if (futile result): 〜たところで & 〜にしたところで / としたところで",
    ],
    available: true,
  },
  {
    number: 166,
    slug: "partial-concession-kosoare",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Conceding One Point Only (こそあれ・こそすれ・こそ〜が・ないまでも・ところを)",
    subtitle: "Subtle 'X may be true, yet...' structures and apologetic/concessive ところを",
    summary:
      "Thanking a busy client for meeting ('even though you are busy...' — お忙しいところを) and praising a modest restaurant ('though not fancy, it's unforgettable' — 豪華ではないまでも / 派手さこそあれ).",
    readingMinutes: 16,
    focusPoints: [
      "Emphatic concession: 〜こそあれ, 〜こそすれ & 〜こそ「〜が・けれど」",
      "Even if not quite X: 〜ないまでも",
      "Although / at a moment when: 〜ところを",
    ],
    available: true,
  },
  {
    number: 167,
    slug: "defiance-oyosoni-oshite",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "In Defiance Of & Pushing Past (をよそに・をものともせずに・を顧みず・を押して)",
    subtitle: "Dramatic narrative verbs for brushing off worry, danger, illness, or opposition",
    summary:
      "A marathon runner pushing past injury (怪我を押して) in defiance of the storm (嵐をものともせずに), oblivious to everyone's worries (心配をよそに / 危険を顧みず).",
    readingMinutes: 15,
    focusPoints: [
      "Ignoring others' concern/views: 〜をよそに",
      "Defying hardship/danger: 〜をものともせずに & 〜を顧みず / も顧みず",
      "Pushing through opposition/illness: 〜を押して / を押し切って",
    ],
    available: true,
  },
  {
    number: 168,
    slug: "setting-aside-sateoki",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Setting Aside, Ignoring & In Vain (はさておき・はそっちのけで・ならいざしらず・甲斐もなく)",
    subtitle:
      "Brushing aside side issues (はさておき), neglecting duties (そっちのけで), contrasting exceptions (ならいざしらず), and wasted effort (甲斐もなく)",
    summary:
      "Setting jokes aside (冗談はさておき), Leo gets so absorbed in a puzzle he ignores his dinner (食事をそっちのけで) — 'a kid I could understand, but...' (子供ならいざしらず).",
    readingMinutes: 15,
    focusPoints: [
      "Setting aside for now (〜はさておき) & neglecting for something else (〜は/をそっちのけで)",
      "Maybe for X, but not Y: 〜ならいざしらず / 〜はいざしらず",
      "Despite efforts / in vain: 〜甲斐もなく",
    ],
    available: true,
  },
  {
    number: 169,
    slug: "striking-contrasts-hikikae",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Total Reversals & 'Rather Than' (に引き換え・とは打って変わって・ほうがましだ・くらいなら)",
    subtitle:
      "Sharp contrasts (に引き換え・とは打って変わって), reluctant preferences (ほうがましだ・くらいなら), and mirrored flaws (が〜なら〜も〜だ)",
    summary:
      "In stark contrast to yesterday's storm (昨日とは打って変わって), today is crisp blue sky — and Leo swears he'd rather walk an hour than ride a packed train (乗るくらいなら歩いたほうがましだ).",
    readingMinutes: 16,
    focusPoints: [
      "In stark contrast to: 〜に引き換え & 〜とは打って変わって / 打って変わり",
      "Lesser of two evils: 〜くらいなら〜ほうがましだ",
      "Mirrored criticism ('like father, like son'): 〜が/も〜なら、〜も〜だ",
    ],
    available: true,
  },
  {
    number: 170,
    slug: "instant-triggers-yainaya",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "The Split Second It Happened (や否や・が早いか・なり・と見るや・とみると)",
    subtitle: "Five literary 'the instant X happened, Y erupted' structures for vivid storytelling",
    summary:
      "Narrating Mochi's lightning raid the exact instant a tuna can clicks open (開けるや否や / 開けるが早いか / 開けるなり / 缶と見るや) makes all five triggers effortless to tell apart.",
    readingMinutes: 16,
    focusPoints: [
      "Immediate succession: 〜や否や, 〜が早いか & 〜なり",
      "Instant reaction upon seeing/realizing: 〜と見るや & 〜とみると",
      "Subtle differences in tense, subject & literary tone",
    ],
    available: true,
  },
  {
    number: 171,
    slug: "unintended-triggers-sobakara",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Forgetting Immediately & Plot Twists (そばから・た弾みに・かと思いきや・とっさに)",
    subtitle:
      "Frustrating undoings (そばから), accidental chain reactions (た弾みに / た拍子に), fake-outs (かと思いきや), and reflexes (とっさに)",
    summary:
      "Forgetting kanji as fast as he writes them (覚えるそばから忘れる), slipping the moment he turns (振り返った拍子に), and thinking he's safe — or so he thought! (かと思いきや).",
    readingMinutes: 15,
    focusPoints: [
      "Undone as soon as done: 〜そばから",
      "Accidental trigger by momentum: 〜た弾みに / 〜た拍子に",
      "Surprise reversal (〜かと思いきや) & split-second reflex (とっさに)",
    ],
    available: true,
  },
  {
    number: 172,
    slug: "milestones-osakaini-kawakiri",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Watersheds, Kickoffs & Final Curtains (を境に・を皮切りに・を機に・を限りに・てからというもの)",
    subtitle: "Marking before-and-after turning points, chain-reaction launches, and lasting shifts",
    summary:
      "From a historic typhoon that reshaped the river (を境に) to a Kyoto pop-up that kicked off a nationwide tour (を皮切りに) and Kenji-san retiring an old mug (今日を限りに).",
    readingMinutes: 16,
    focusPoints: [
      "Major turning point / boundary: 〜を境に & 〜を機に",
      "Starting a chain of events: 〜を皮切りに",
      "Final cutoff (〜を限りに) & lasting change since (〜てからというもの)",
    ],
    available: true,
  },
  {
    number: 173,
    slug: "time-frames-ohikaete-katsute",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Ahead Of, Having Passed Through & Once Upon a Time (を控えて・を経て・折に・かつて・もはや)",
    subtitle:
      "Formal narrative timelines — preparing ahead of events, journeys through stages, and shifts from past to present",
    summary:
      "With the JLPT exam right ahead (試験を控えて), after months of study (数か月を経て), Leo reflects on how he once couldn't read a single sign (かつて) and is no longer afraid (もはや).",
    readingMinutes: 16,
    focusPoints: [
      "Right ahead of an event (〜を控えて) & after going through (〜を経て)",
      "Formal 'on the occasion of' (〜折に) & beforehand (あらかじめ)",
      "Once / formerly (かつて) vs. already / no longer (もはや)",
    ],
    available: true,
  },
  {
    number: 174,
    slug: "dual-actions-katawara-gatera",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Two Roles & Double-Purpose Errands (かたわら・かたがた・がてら・を兼ねて・ながらに)",
    subtitle:
      "Balancing side pursuits (かたわら), combining errands formally (かたがた・がてら・を兼ねて), and unchanged states (ながらに)",
    summary:
      "Running a café while writing essays on the side (経営するかたわら), taking a walk while picking up milk (散歩がてら), and hosting dinner that doubles as a farewell party (送別会を兼ねて).",
    readingMinutes: 16,
    focusPoints: [
      "Doing B on the side of main role A: 〜かたわら",
      "Combining two purposes: 〜がてら, formal 〜かたがた & 〜を兼ねて",
      "Remaining as-is / from birth: 〜ながらに / 〜ながらの",
    ],
    available: true,
  },
  {
    number: 175,
    slug: "point-of-no-return-tarasaigo",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Point of No Return & Counterfactuals (たら最後・ばそれまでだ・さもないと・たら〜ところだ)",
    subtitle:
      "Irreversible slips (たら最後・ばそれまでだ), stern warnings (さもないと・ても知らない), and 'would have been' (たら〜ところだ)",
    summary:
      "Once you tell Mika a secret, it's over — no, wait, once you tell the office chatterbox (話したが最後 / ばそれまでだ), and had she not stepped in, Leo would have missed the deadline (たら〜ところだった).",
    readingMinutes: 16,
    focusPoints: [
      "Point of no return: 〜たら最後 / たが最後 & 〜ばそれまでだ / たらそれまでだ",
      "Warnings: さもないと ('otherwise') & 〜ても知らない ('don't blame me!')",
      "Nuanced たら: 〜たら〜たで & counterfactual 〜たら〜ところだ",
    ],
    available: true,
  },
  {
    number: 176,
    slug: "thresholds-tonaruto-toareba",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "When It Comes To & In Their Hands (となると・とあれば・にかかっては・にかかっている)",
    subtitle:
      "High-stakes shifts (となると / となれば・とあれば), unmatched skill (にかかっては), and hinging on one factor (にかかっている)",
    summary:
      "When it comes to a free trip to Hokkaido (となると / とあれば), everyone volunteers — and in Kenji-san's hands (健司さんにかかれば), even cheap supermarket beans taste magical.",
    readingMinutes: 15,
    focusPoints: [
      "When it comes to / if it's for that: 〜となると / となれば & 〜とあれば",
      "Once handled by X, everything changes: 〜にかかっては / にかかったら / にかかると / かかれば",
      "Depending / hinging on: 〜にかかっている",
    ],
    available: true,
  },
  {
    number: 177,
    slug: "depending-on-ikan-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Depending On & Regardless Of — Formal Style (いかんだ・いかんにかかわらず・によらず・ようによっては)",
    subtitle: "High-register dependence and neutrality using いかん, によらず, and ようによっては",
    summary:
      "Decoding official announcements: 'depending on weather conditions' (天候いかんによっては), 'regardless of outcome' (結果のいかんを問わず / によらず), and 'depending on how you phrase it' (言いようによっては).",
    readingMinutes: 15,
    focusPoints: [
      "Depending on: 〜いかんだ / いかんでは / いかんによっては",
      "Regardless of: 〜いかんにかかわらず / いかんによらず / いかんをとわず & 〜によらず",
      "Depending on how one does it: 〜ようによっては / ようでは",
    ],
    available: true,
  },
  {
    number: 178,
    slug: "formal-cause-yueni-toatte",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Formal & Literary Cause (ゆえに・とあって・こととて・ばこそ・もので)",
    subtitle:
      "Distinguishing grand cause (ゆえに), special-occasion cause (とあって), humble excuse (こととて), sole reason (ばこそ), and soft もので",
    summary:
      "Why a bakery sold out by 9 a.m. ('being a special holiday...' — 祝日とあって) vs. a heartfelt note ('precisely because I care' — 思えばこそ) and classical ゆえに.",
    readingMinutes: 16,
    focusPoints: [
      "Formal/literary cause: 〜ゆえに & humble/old-fashioned 〜こととて",
      "Special situation cause: 〜とあって",
      "Only because (〜ばこそ) & soft explanatory reason (〜もので)",
    ],
    available: true,
  },
  {
    number: 179,
    slug: "pretexts-and-layered-causes",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Layered Causes, Pretexts & Opportunism (こともあって・と相まって・にかこつけて・にかまけて・をいいことに)",
    subtitle:
      "Combined factors (こともあって・と相まって・ときている) vs. sneaky excuses (にかこつけて・にかまけて・をいいことに)",
    summary:
      "Using a business trip as a pretext to visit Kyoto ramen shops (出張にかこつけて), neglecting emails while absorbed in a game (にかまけて), and taking advantage of a quiet office (をいいことに).",
    readingMinutes: 16,
    focusPoints: [
      "Combined causes: 〜こともあって, 〜と相まって & colloquial 〜ときている",
      "Using as a pretext (〜にかこつけて) & too absorbed in (〜にかまけて)",
      "Taking unfair advantage of: 〜をいいことに",
    ],
    available: true,
  },
  {
    number: 180,
    slug: "appearances-and-regret-temae",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Saving Face, Wishful Regret & Pretending (手前・だろうに・ものを・たつもりはない・たことにする)",
    subtitle:
      "Social obligation before others (手前), wistful regret (だろうに・ものを), denying intent (たつもりはない), and 'let's pretend' (たことにする)",
    summary:
      "Having boasted in front of everyone (みんなの手前), Leo can't back down now — even though he'd have loved a quiet nap (だろうに / ものを) and 'let's pretend that never happened' (なかったことにしよう).",
    readingMinutes: 16,
    focusPoints: [
      "Because of appearances / standpoint: 〜手前",
      "Wistful regret / 'if only...': 〜だろうに & 〜ものを",
      "Didn't mean to (〜たつもりはない) & treating as if (〜たことにする / たことになる)",
    ],
    available: true,
  },
  {
    number: 181,
    slug: "legal-and-policy-framing-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "In Light Of, Based On & On the Premise Of (を踏まえて・に即して・に則って・に照らして・を前提として)",
    subtitle: "Precision analytical framing for business strategy, law, journalism, and academic essays",
    summary:
      "Reviewing a project proposal 'taking past data into account' (を踏まえて), 'in keeping with reality' (現実に即して), 'in light of regulations' (規定に照らして / に則って), and 'on the premise of' (を前提として).",
    readingMinutes: 16,
    focusPoints: [
      "Taking into account (〜を踏まえて) & on the assumption of (〜を前提として)",
      "In keeping with (〜に即して), following rules (〜に則って) & in light of (〜に照らして)",
      "Associated with / surrounding stories: 〜にまつわる",
    ],
    available: true,
  },
  {
    number: 182,
    slug: "itaru-family-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Reaching the Point: The 至る Family & Pioneering (に至る・に至るまで・に至っては・に先駆けて)",
    subtitle: "Mastering all four 至る structures alongside pioneering に先駆けて and situational にあって",
    summary:
      "Tracing how a small indie bookstore led to a neighborhood revival (に至る), covering everything down to handmade bookmarks (に至るまで), ahead of the whole city (に先駆けて).",
    readingMinutes: 16,
    focusPoints: [
      "Leading to / culminating in (〜に至る / に至った) & all the way down to (〜に至るまで)",
      "Even when it reached that point (〜に至っても) & singling out an extreme (〜に至っては)",
      "Pioneering ahead of others (〜に先駆けて) & in a special situation (〜にあって)",
    ],
    available: true,
  },
  {
    number: 183,
    slug: "status-and-means-omotte",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "By Means Of, Even for a Pro & Of All People (をもって・にして・ときたら・ともあろうものが・としたことが)",
    subtitle:
      "Ceremonial をもって, remarkable thresholds (にして), and exasperated disbelief (ときたら・ともあろうものが・としたことが)",
    summary:
      "Buchō Takahashi closes a ceremony ('with this, we conclude' — 以上をもちまして), then laughs at himself for forgetting his glasses ('me, of all people!' — 私としたことが / ともあろうものが).",
    readingMinutes: 16,
    focusPoints: [
      "Formal means / formal time cutoff: 〜をもって / 〜をもちまして",
      "Even at that level / only at that point: 〜にして",
      "Exasperation: 〜ときたら, 〜ともあろうものが & 〜としたことが",
    ],
    available: true,
  },
  {
    number: 184,
    slug: "formal-assumptions-monotosuru",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Formal Rules, Consensus & Expert Opinion (ものとする・ものと思われる・とされる・に言わせれば)",
    subtitle:
      "Official stipulations (ものとする・ものとして), news consensus (ものと思われる・とされる), and 'if you ask X' (に言わせれば)",
    summary:
      "Comparing crisp contract clauses ('it shall be assumed...' — ものとする), news broadcasts ('it is believed that...' — ものと見られる / とされる), and Mika's blunt take ('if you ask me...' — 私に言わせれば).",
    readingMinutes: 16,
    focusPoints: [
      "Official stipulation / presumption: 〜ものとする & 〜ものとして",
      "Formal news consensus: 〜ものと思われる / ものと見られる & 〜とされる",
      "From someone's critical/expert view: 〜に言わせれば",
    ],
    available: true,
  },
  {
    number: 185,
    slug: "escalation-waoroka-todomarazu",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Let Alone, Beyond & Both (はおろか・にとどまらず・に限ったことではない・もさることながら)",
    subtitle: "High-register escalation and paired identity with でもあり〜でもある",
    summary:
      "Describing a hectic week where Leo had no time for hobbies, let alone sleep (趣味はおろか), while noting that stress isn't limited to Tokyo (東京に限ったことではない / にとどまらず).",
    readingMinutes: 15,
    focusPoints: [
      "Let alone / needless to say: 〜はおろか",
      "Not limited to: 〜にとどまらず & 〜に限ったことではない",
      "Not only A (good/true), even more B (〜もさることながら) & dual role (〜でもあり〜でもある)",
    ],
    available: true,
  },
  {
    number: 186,
    slug: "totality-kotogotoku-mamire",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Every Single One, Town-Wide & Covered In (という・ことごとく・ぐるみ・ずくめ・まみれ)",
    subtitle: "Expressing totality and saturation across people, places, and messy adventures",
    summary:
      "A town-wide summer festival (町ぐるみ) where every single lantern glows (提灯という提灯), ending in a lucky streak (いいことずくめ) — after getting covered in flour (粉まみれ).",
    readingMinutes: 15,
    focusPoints: [
      "Every single one without exception ([N] という [N]) & completely (ことごとく)",
      "Whole group together: 〜ぐるみ (家族ぐるみ・町ぐるみ)",
      "Nothing but (〜ずくめ) vs. physically smeared/covered in (〜まみれ)",
    ],
    available: true,
  },
  {
    number: 187,
    slug: "vivid-similes-nbakarini",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "As If to Burst & Classical Similes (んばかりに・とばかりに・ごとき・も同然だ・さも・いかにも)",
    subtitle: "Bringing scenes to life with dramatic N1 comparison and 'as if' expressions",
    summary:
      "Mochi staring at the fridge as if to say 'feed me now' (とばかりに), rain pouring as if a bucket flipped (ごとき), and Leo beaming as if he'd won the Nobel Prize (んばかりに / さも / いかにも).",
    readingMinutes: 16,
    focusPoints: [
      "As if about to (〜んばかりに) & as if to say (〜とばかりに)",
      "Classical 'like / as if' (〜ごとき / ごとく / ごとし) & 'virtually identical to' (〜も同然だ)",
      "Truly / just like: さも & いかにも",
    ],
    available: true,
  },
  {
    number: 188,
    slug: "seeming-suffixes-biru-buru",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Putting On Airs & Literary Nuance (びる・ぶる・じみた・めく・がましい・嫌いがある)",
    subtitle:
      "Six subtle N1 suffixes for acting grown-up, sounding pretentious, feeling spring-like, or slipping into bad habits",
    summary:
      "Contrasting a cozy antique-looking café (古びた) on a spring-like morning (春めく) with an acquaintance acting like a wine expert (通ぶる) in a slightly pushy way (押し付けがましい / 嫌いがある).",
    readingMinutes: 16,
    focusPoints: [
      "Looking/feeling like (〜びる・〜めく) vs. tainted/oddly like (〜じみた)",
      "Putting on airs / pretending to be: 〜ぶる (知ったかぶる・大人ぶる)",
      "Somewhat presumptuous (〜がましい) & unfavorable tendency (〜嫌いがある)",
    ],
    available: true,
  },
  {
    number: 189,
    slug: "action-suffixes-makuru-sokonau",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Relentless Energy & Missed Chances (まくる・尽くす・放題・そびれる・損なう・に〜を重ねて)",
    subtitle: "Dynamic verb suffixes for non-stop action, total exhaustion, free rein, and slipping up",
    summary:
      "Eating all-you-can-eat dumplings (食べ放題), snapping photos nonstop (撮りまくる), exhausting every topic (語り尽くす), and missing the chance to ask for a receipt (言いそびれる / 損なう).",
    readingMinutes: 16,
    focusPoints: [
      "Nonstop (〜まくる), totally exhaust (〜尽くす) & unlimited (〜放題)",
      "Miss the chance to (〜そびれる) & fail / mess up (〜損なう / 損ねる / 損じる)",
      "Success through repeated effort: 〜に〜を重ねて",
    ],
    available: true,
  },
  {
    number: 190,
    slug: "paired-patterns-toii-tsutsu",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Symmetry & Rhythm: Paired Patterns (といい〜といい・といわず〜といわず・なり〜なり・つ〜つ・かれ〜かれ)",
    subtitle: "Balanced Japanese rhetoric for praising multiple angles, sweeping scope, and push-and-pull motion",
    summary:
      "Praising Kissaten Kohaku ('both the aroma and the music!' — 香りといい音楽といい), a neck-and-neck race (抜きつ抜かれつ), and 'sooner or later' (遅かれ早かれ).",
    readingMinutes: 16,
    focusPoints: [
      "Both A and B (〜といい〜といい) & sweeping 'not just A or B, everywhere' (〜といわず〜といわず)",
      "Suggesting options (〜なり〜なり) & formal additive に ('and / in addition')",
      "Opposing rhythm (〜つ〜つ) & paired extremes (〜かれ〜かれ)",
    ],
    available: true,
  },
  {
    number: 191,
    slug: "complaining-lists-danodano",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Venting Lists & Total Uncertainty (だの〜だの・わ〜わで・やれ〜やれ・のやら・とも〜とも)",
    subtitle: "Expressive spoken lists of complaints/chaos and shrugging 'who knows?' constructions",
    summary:
      "Venting about a wild week ('it's too hot, it's too crowded!' — 暑いのなんの / 暑いわ混むわで / やれ会議だやれ締切だ) while unsure whether to laugh or cry (笑うとも泣くとも / のやら).",
    readingMinutes: 16,
    focusPoints: [
      "Complaining / overwhelmed lists: 〜だの〜だの, 〜わ〜わで & やれ〜やれ",
      "Uncertainty & wondering: 〜のやら / ものやら / ことやら & 〜のやら〜のやら",
      "Unable to judge either way: 〜とも〜とも",
    ],
    available: true,
  },
  {
    number: 192,
    slug: "hedging-kainaka-oyoso",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Whether or Not, Or Rather & Roughly (か否か・もしくは・というか〜というか・というところだ・およそ)",
    subtitle:
      "Formal binary questions (か否か), legal 'or' (もしくは), conversational reframing (というか〜というか), and estimates (というところだ・およそ)",
    summary:
      "Debating whether a project will succeed or not (成功するか否か), describing a quirky painting ('modern, or rather chaotic' — というか〜というか), and estimating 'roughly an hour at most' (というところだ).",
    readingMinutes: 15,
    focusPoints: [
      "Formal 'whether or not' (〜か否か) & formal 'or / otherwise' (もしくは)",
      "Searching for the right word: 〜というか〜というか",
      "Rough estimate / at most (〜というところだ / といったところだ) & roughly/utterly (およそ)",
    ],
    available: true,
  },
  {
    number: 193,
    slug: "measure-narini-nami-karaaru",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "In Your Own Way, On Par & Impressive Scale (なりに・並み・ぶり・からある・なりとも・くらいのものだ)",
    subtitle:
      "Measuring quality, style, and scale — from modest 'in my own way' (なりに) to huge 'over 10 meters!' (からある)",
    summary:
      "Doing his best in his own way (私なりに), admiring Kenji-san's pouring style (淹れっぷり), and marveling at an ancient cedar tree over 30 meters tall (三十メートルからある).",
    readingMinutes: 16,
    focusPoints: [
      "In one's own way (〜なりに / なりの), on par with (〜並み) & manner/style (〜ぶり / っぷり)",
      "Impressive minimum scale: 〜からある / からする / からの",
      "Modest minimum (〜なりとも) & emphatic 'only' (〜くらいのものだ)",
    ],
    available: true,
  },
  {
    number: 194,
    slug: "stance-adverbs-aete-annojou",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Daring To, To the End & Just As Expected (敢えて・あくまでも・案の定・さぞ・とりわけ)",
    subtitle:
      "Five high-impact N1 adverbs for bold choices, persistence, predicted twists, empathy, and standout focus",
    summary:
      "Daring to order the mystery chef's special (敢えて), insisting on paying his share to the end (あくまでも), watching it rain just as feared (案の定), and feeling for a tired friend (さぞ).",
    readingMinutes: 15,
    focusPoints: [
      "Deliberately / daring to (敢えて) & persistently / strictly (あくまでも)",
      "Just as one expected (案の定) & surely / I can imagine (さぞ)",
      "Especially / above all: とりわけ",
    ],
    available: true,
  },
  {
    number: 195,
    slug: "nuance-adverbs-tomonaku-nanishiro",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Without Thinking, Apt To & That's All (ともなく・ともすれば・何しろ・までだ・というもの)",
    subtitle:
      "Subtle literary adverbs for drifting attention, tendencies, 'after all', simple resignation, and spans of time",
    summary:
      "Gazing out the train window without thinking (見るともなく), noticing how busy days tend to blur together (ともすれば), and shrugging 'if it fails, I'll just try again' (やり直すまでだ).",
    readingMinutes: 15,
    focusPoints: [
      "Unconsciously / casually (〜ともなく / ともなしに) & apt to (ともすれば)",
      "After all / as you know (何しろ) & simple resolve (〜までだ / までのことだ)",
      "Continuous span of time: [Duration] というもの",
    ],
    available: true,
  },
  {
    number: 196,
    slug: "wrapup-toiuwakeda-towa",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "So That's Why & To Think That! (というわけだ・というわけではない・とは)",
    subtitle:
      "Wrapping up logical explanations (というわけだ / というわけではない) and expressing genuine surprise (とは)",
    summary:
      "Finding out Mochi is actually 14 years old ('to think he's that old!' — 十四歳とは!) and connecting the dots on Kenji-san's secret coffee recipe (というわけだ).",
    readingMinutes: 14,
    focusPoints: [
      "Summarizing logic: 〜というわけだ ('so that means / that's why')",
      "Nuanced disclaimer: 〜というわけではない ('it's not that...')",
      "Emotional surprise at a fact: 〜とは",
    ],
    available: true,
  },
  {
    number: 197,
    slug: "expressive-endings-sa-wa-zo",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Expressive Sentence Endings in Fiction & Speech (さ・わ・ぞ・ぜ・ってば・ったら)",
    subtitle: "Understanding voice, character, and emotion in novels, manga, and real-life banter",
    summary:
      "Reading a Japanese novel aloud reveals how sentence-ending particles instantly paint character voice — breezy さ, soft/emphatic わ, bold ぞ / ぜ, and exasperated ってば / ったら.",
    readingMinutes: 14,
    focusPoints: [
      "Casual assertion (さ) & feminine/softened emphasis (わ)",
      "Forceful/masculine emphasis: ぞ & ぜ",
      "Impatient 'I told you already!': 〜ってば & 〜ったら",
    ],
    available: true,
  },
  {
    number: 198,
    slug: "yojijukugo-metaphorical-verbs",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Four-Character Idioms (四字熟語) & Metaphorical Verbs",
    subtitle: "High-frequency 四字熟語 and figurative compounds that pack paragraphs into four kanji",
    summary:
      "Why say 'trying things repeatedly and learning from mistakes' when 試行錯誤 does it in four characters? Leo learns the idioms and figurative verbs that actually appear in modern speech and essays.",
    readingMinutes: 16,
    focusPoints: [
      "Everyday 四字熟語: 試行錯誤・臨機応変・一石二鳥・自業自得",
      "Figurative idioms with body parts (目が回る・腹が立つ・手を抜く)",
      "Recognizing idiom register in conversation vs. prose",
    ],
    available: true,
  },
  {
    number: 199,
    slug: "reading-essays-fiction-n1",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Reading Essays, Editorials & Fiction Without a Crutch",
    subtitle: "Untangling long nested sentences, shifting voices (だ/である vs. です/ます), and subtext",
    summary:
      "Sitting in Inokashira Park with a paperback essay collection, Leo practices the structural X-ray method for reading 80-character Japanese sentences smoothly from left to right without translating backward.",
    readingMinutes: 18,
    focusPoints: [
      "Left-to-right parsing of deeply nested relative clauses",
      "Tracking omitted subjects across multi-sentence paragraphs",
      "Rhetorical voice shifts (である vs. です/ます) & author stance",
    ],
    available: true,
  },
  {
    number: 200,
    slug: "last-pour-kissaten-kohaku",
    stage: "n1",
    levelBadge: "JLPT N1",
    title: "Last Pour at Kissaten Kohaku: Thinking in Japanese",
    subtitle: "Series finale — reading native prose aloud, blending every register, and living in the language",
    summary:
      "One year after his first panicked convenience-store rice ball, Leo sits at Kissaten Kohaku with Mika, Kenji-san, and Mochi — reading an unadapted essay aloud and reflecting on how every lesson fits into one living language.",
    readingMinutes: 18,
    focusPoints: [
      "Full-register fluency: shifting seamlessly from casual to keigo to literary",
      "Sustaining native reading & listening immersion after N1",
      "Closing the Kichijōji story arc",
    ],
    available: true,
  },
];

// Source numbers are legacy IDs; published lesson numbers follow array order.
/** @type {LessonMeta[]} */
export const CURRICULUM = RAW_CURRICULUM.map((lesson, index) => ({ ...lesson, number: index + 1 }));

export const PUBLISHED_LESSONS = CURRICULUM.filter((lesson) => lesson.available);

/**
 * Return all lessons belonging to a given stage.
 * @param {StageId} stageId
 * @returns {LessonMeta[]}
 */
export function lessonsForStage(stageId) {
  return CURRICULUM.filter((lesson) => lesson.stage === stageId);
}

/**
 * Search lessons across the full curriculum by number, title, subtitle, summary, stage, or focus point.
 * @param {string} rawQuery
 * @returns {LessonMeta[]}
 */
export function searchCurriculum(rawQuery) {
  const query = String(rawQuery || "")
    .trim()
    .toLowerCase();
  if (!query) return [];
  const terms = query.split(/\s+/).filter(Boolean);
  return CURRICULUM.filter((lesson) => {
    const haystack = [
      String(lesson.number),
      `lesson ${lesson.number}`,
      lesson.stage,
      lesson.levelBadge,
      lesson.title,
      lesson.subtitle,
      lesson.summary,
      ...lesson.focusPoints,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

/** @type {Record<string, () => Promise<{ LESSONS: Record<string, LessonContent> }>>} */
const LESSON_CHUNK_LOADERS = {
  "zero-kana": () => import("./lessons-zero-kana.js"),
  "zero-a": () => import("./lessons-zero-a.js"),
  "zero-b": () => import("./lessons-zero-b.js"),
  "stage-1-2": () => import("./lessons-stage-1-2.js"),
  "n5-a": () => import("./lessons-n5-a.js"),
  "n5-b": () => import("./lessons-n5-b.js"),
  "n5-c": () => import("./lessons-n5-c.js"),
  "n5-d": () => import("./lessons-n5-d.js"),
  "n5-e": () => import("./lessons-n5-e.js"),
  "n5-f": () => import("./lessons-n5-f.js"),
  "n5-g": () => import("./lessons-n5-g.js"),
  "n4-a": () => import("./lessons-n4-a.js"),
  "n4-b": () => import("./lessons-n4-b.js"),
  "n4-c": () => import("./lessons-n4-c.js"),
  "n4-d": () => import("./lessons-n4-d.js"),
  "n4-e": () => import("./lessons-n4-e.js"),
  "n4-f": () => import("./lessons-n4-f.js"),
  "n4-g": () => import("./lessons-n4-g.js"),
  "n4-h": () => import("./lessons-n4-h.js"),
  "n3-a": () => import("./lessons-n3-a.js"),
  "n3-b": () => import("./lessons-n3-b.js"),
  "n3-c": () => import("./lessons-n3-c.js"),
  "n3-d": () => import("./lessons-n3-d.js"),
  "n3-e": () => import("./lessons-n3-e.js"),
  "n3-f": () => import("./lessons-n3-f.js"),
  "n3-g": () => import("./lessons-n3-g.js"),
  "n3-h": () => import("./lessons-n3-h.js"),
  "n3-i": () => import("./lessons-n3-i.js"),
  "n2-a": () => import("./lessons-n2-a.js"),
  "n2-b": () => import("./lessons-n2-b.js"),
  "n2-c": () => import("./lessons-n2-c.js"),
  "n2-d": () => import("./lessons-n2-d.js"),
  "n2-e": () => import("./lessons-n2-e.js"),
  "n2-f": () => import("./lessons-n2-f.js"),
  "n2-g": () => import("./lessons-n2-g.js"),
  "n2-h": () => import("./lessons-n2-h.js"),
  "n2-i": () => import("./lessons-n2-i.js"),
  "n2-j": () => import("./lessons-n2-j.js"),
  "n2-k": () => import("./lessons-n2-k.js"),
  "n1-a": () => import("./lessons-n1-a.js"),
  "n1-b": () => import("./lessons-n1-b.js"),
  "n1-c": () => import("./lessons-n1-c.js"),
  "n1-d": () => import("./lessons-n1-d.js"),
  "n1-e": () => import("./lessons-n1-e.js"),
  "n1-f": () => import("./lessons-n1-f.js"),
  "n1-g": () => import("./lessons-n1-g.js"),
  "n1-h": () => import("./lessons-n1-h.js"),
  "n1-i": () => import("./lessons-n1-i.js"),
  "n1-j": () => import("./lessons-n1-j.js"),
  "n1-k": () => import("./lessons-n1-k.js"),
  "n1-l": () => import("./lessons-n1-l.js"),
  "n1-m": () => import("./lessons-n1-m.js"),
  "n1-n": () => import("./lessons-n1-n.js"),
};

/** @type {Record<string, keyof typeof LESSON_CHUNK_LOADERS>} */
const SLUG_TO_CHUNK = {
  "three-scripts-convenience-store": "stage-1-2",
  "hiragana-part-1": "zero-kana",
  "hiragana-part-2": "zero-kana",
  "katakana-part-1": "zero-kana",
  "katakana-part-2": "zero-kana",
  "kana-mechanics-and-loanwords": "zero-a",
  "pitch-accent-and-devoicing": "zero-a",
  "how-kanji-actually-work": "zero-a",
  "typing-japanese-ime-survival": "zero-b",
  "greetings-introductions-suffixes": "zero-b",
  "i-am-not-an-iced-coffee": "stage-1-2",
  "japanese-sentence-architecture": "zero-b",
  "great-wa-vs-ga-muffin-trial": "stage-1-2",
  "polite-verbs-refusing-karaoke": "stage-1-2",
  "pointing-olympics-kosoado": "n5-a",
  "asking-the-right-question": "n5-a",
  "anyone-anything-nowhere": "n5-a",
  "clocks-calendars-time": "n5-b",
  "always-sometimes-frequency": "n5-b",
  "two-adjectives-judgmental-cat": "n5-b",
  "adjectives-adverbs-becoming": "n5-c",
  "cat-on-the-counter-iru-aru": "n5-c",
  "lists-choices-and-limits": "n5-c",
  "counters-without-tears": "n5-c",
  "polite-prefixes-and-how-to": "n5-d",
  "swiss-army-knife-te-form": "n5-d",
  "requests-permission-and-rules": "n5-d",
  "still-eating-or-already-married": "n5-d",
  "prepared-states-and-without-doing": "n5-e",
  "likes-skills-and-nominalizing": "n5-e",
  "wants-and-intentions": "n5-e",
  "going-out-purpose-nagara": "n5-e",
  "comparing-everything-kichijoji": "n5-f",
  "experiences-abilities-tari": "n5-f",
  "before-after-when-toki": "n5-f",
  "because-but-and-however": "n5-f",
  "must-do-and-friendly-advice": "n5-g",
  "sentence-endings-and-guesses": "n5-g",
  "explaining-yourself-ndesu": "n5-g",
  "souvenirs-gifts-n5": "n5-g",
  "casual-speech-without-dueling-boss": "n4-a",
  "casual-questions-and-wondering": "n4-a",
  "sentences-inside-sentences": "n4-a",
  "called-named-to-iu": "n4-a",
  "noun-modifiers-relative-clauses": "n4-b",
  "potential-verbs-can-do": "n4-b",
  "easy-hard-yasui-nikui-zurai": "n4-b",
  "umbrellas-favors-social-gravity": "n4-b",
  "asking-favors-te-hoshii": "n4-c",
  "conditionals-to-and-ba": "n4-c",
  "conditionals-tara-and-nara": "n4-c",
  "even-if-temo-noni": "n4-c",
  "volitional-and-plans": "n4-d",
  "trying-prepping-regret": "n4-d",
  "transitive-intransitive-teapot": "n4-d",
  "making-changes-and-mama": "n4-d",
  "gradual-shifts-te-kuru-iku": "n4-e",
  "decisions-koto-ni-suru-naru-n4": "n4-e",
  "starting-continuing-finishing": "n4-e",
  "timing-tokoro-bakari-madeni": "n4-e",
  "while-during-aida-okini": "n4-f",
  "purpose-and-necessity": "n4-f",
  "commands-nasai-and-na": "n4-f",
  "possibility-certainty-hazu": "n4-f",
  "two-faces-of-souda": "n4-g",
  "seems-like-youda-mitai-rashii": "n4-g",
  "senses-noticing-and-garu": "n4-g",
  "stacking-reasons-shi-toka": "n4-g",
  "limits-and-nuanced-adverbs": "n4-g",
  "expressive-adverbs-yatto-sasuga": "n4-h",
  "passive-voice-n4": "n4-h",
  "causative-and-causative-passive-n4": "n4-h",
  "first-steps-honorific-keigo": "n4-h",
  "first-steps-humble-keigo": "n4-h",
  "speaking-of-and-defining-n3": "n3-a",
  "summarizing-tsumari-sunawachi": "n3-a",
  "should-and-regret-beki-baii": "n3-a",
  "wishes-and-effort-toii-youtosuru": "n3-a",
  "rules-and-prerequisites-n3": "n3-b",
  "no-choice-no-point-n3": "n3-b",
  "it-doesnt-matter-and-tesumu": "n3-b",
  "without-doing-zuni-irarenai": "n3-b",
  "expectations-logic-wake-hazu": "n3-c",
  "not-necessarily-and-limits-n3": "n3-c",
  "never-rarely-and-masaka": "n3-c",
  "certainty-and-gut-feelings-n3": "n3-c",
  "cause-okage-sei-kotokara": "n3-d",
  "purpose-tame-youni-niwa": "n3-d",
  "so-much-that-amari-kekka": "n3-d",
  "timing-uchini-saichuu-tochuu": "n3-d",
  "instant-totan-tehajimete": "n3-e",
  "frequency-tabi-goto-tsuide": "n3-e",
  "proportion-ba-hodo-tsurete": "n3-e",
  "hypotheticals-toshitara-saeba": "n3-e",
  "no-matter-what-temo-tatte": "n3-f",
  "contrast-warini-kuseni-nishitewa": "n3-f",
  "contrast-tokoroga-toittemo": "n3-f",
  "alternatives-kawarini-mushiro": "n3-f",
  "escalation-dakedenaku-mochiron": "n3-g",
  "extent-hodo-kurai-kurabete": "n3-g",
  "scope-koso-kiri-seizei": "n3-g",
  "framing-nitsuite-nitotte-taishite": "n3-g",
  "sources-niyoruto-niyotte-tsujite": "n3-h",
  "focus-chuushin-hajime-betsu": "n3-h",
  "manner-toorini-komete-furi": "n3-h",
  "tendencies-darake-gachi-ppoi": "n3-h",
  "suitability-muke-muki-ppanashi": "n3-h",
  "compound-verbs-part-1": "n3-i",
  "compound-verbs-part-2": "n3-i",
  "intent-wazato-wazawaza-tsui": "n3-i",
  "spoken-nuance-tamono-kke": "n3-i",
  "vagueness-nanka-ittai-nakanaka": "n3-i",
  "surviving-conference-room-keigo": "n2-a",
  "respectful-humble-baito-keigo": "n2-a",
  "cushion-words-business-emails": "n2-a",
  "classic-negatives-zaru-o-enai": "n2-a",
  "will-not-and-cannot-afford-n2": "n2-b",
  "cant-help-it-naranai-tamaranai": "n2-b",
  "getting-by-without-n2": "n2-b",
  "possible-impossible-eru-kkonai": "n2-b",
  "strong-negatives-mattaku-rokuni": "n2-c",
  "merely-and-far-from-dokoroka": "n2-c",
  "mono-family-part-1": "n2-c",
  "mono-family-part-2": "n2-c",
  "koto-family-n2": "n2-d",
  "certainty-and-natural-touzen": "n2-d",
  "judging-from-kara-miruto": "n2-d",
  "perspective-nishitara-jou": "n2-d",
  "apparently-and-fear-osore": "n2-e",
  "precisely-because-dakeni": "n2-e",
  "worth-it-kai-sekkaku-semete": "n2-e",
  "now-that-ijouwa-karaniwa": "n2-e",
  "unless-and-bad-if-n2": "n2-f",
  "whether-or-nishiro-toshitemo": "n2-f",
  "regardless-and-excluding-n2": "n2-f",
  "kagiru-family-n2": "n2-f",
  "just-because-and-tedemo": "n2-g",
  "on-the-other-hand-hanmen": "n2-g",
  "not-only-formal-bakari-ka": "n2-g",
  "moreover-and-on-top-of-that": "n2-g",
  "formal-framing-n2": "n2-h",
  "depending-on-oujite-shidai": "n2-h",
  "occasion-and-span-saishite": "n2-h",
  "turning-points-kikkake-ageku": "n2-h",
  "cause-bakarini-seika-nitsuki": "n2-i",
  "trends-tomonatte-tsutsuaru": "n2-i",
  "no-sooner-than-n2": "n2-i",
  "timing-tokorodatta-teirai": "n2-i",
  "time-adverbs-tokkuni-iyoiyo": "n2-j",
  "degree-ijouni-wazukani-yohodo": "n2-j",
  "stance-ichiou-douse-hatashite": "n2-j",
  "discourse-yousuruni-chinamini": "n2-j",
  "listing-oyobi-aruiwa-yarayara": "n2-k",
  "written-conjunctions-news": "n2-k",
  "onomatopoeia-mimetic-precision": "n2-k",
  "pragmatics-indirectness-irony": "n2-k",
  "classical-prohibitions-bekarazu": "n1-a",
  "beku-and-ngatameni-n1": "n1-a",
  "irresistible-emotion-kinjienai": "n1-a",
  "cannot-leave-undone-okanai": "n1-a",
  "forced-by-fate-yoginaku": "n1-b",
  "not-even-dani-sura-taritomo": "n1-b",
  "indispensable-nakushitewa": "n1-b",
  "no-way-to-subeganai": "n1-b",
  "no-need-mademonai-ataranai": "n1-c",
  "worthy-of-nitaru-niatai": "n1-c",
  "hedged-possibility-n1": "n1-c",
  "emphatic-denial-yashinai": "n1-c",
  "rhetorical-certainty-n1": "n1-d",
  "utmost-extremes-kiwamaru": "n1-d",
  "intensifiers-konouenai": "n1-d",
  "unique-and-unmatched-naradewa": "n1-d",
  "universal-concession-deare": "n1-e",
  "no-matter-youga-youto": "n1-e",
  "formal-concession-towaie": "n1-e",
  "partial-concession-kosoare": "n1-e",
  "defiance-oyosoni-oshite": "n1-f",
  "setting-aside-sateoki": "n1-f",
  "striking-contrasts-hikikae": "n1-f",
  "instant-triggers-yainaya": "n1-f",
  "unintended-triggers-sobakara": "n1-g",
  "milestones-osakaini-kawakiri": "n1-g",
  "time-frames-ohikaete-katsute": "n1-g",
  "dual-actions-katawara-gatera": "n1-g",
  "point-of-no-return-tarasaigo": "n1-h",
  "thresholds-tonaruto-toareba": "n1-h",
  "depending-on-ikan-n1": "n1-h",
  "formal-cause-yueni-toatte": "n1-h",
  "pretexts-and-layered-causes": "n1-i",
  "appearances-and-regret-temae": "n1-i",
  "legal-and-policy-framing-n1": "n1-i",
  "itaru-family-n1": "n1-i",
  "status-and-means-omotte": "n1-j",
  "formal-assumptions-monotosuru": "n1-j",
  "escalation-waoroka-todomarazu": "n1-j",
  "totality-kotogotoku-mamire": "n1-j",
  "vivid-similes-nbakarini": "n1-k",
  "seeming-suffixes-biru-buru": "n1-k",
  "action-suffixes-makuru-sokonau": "n1-k",
  "paired-patterns-toii-tsutsu": "n1-k",
  "complaining-lists-danodano": "n1-l",
  "hedging-kainaka-oyoso": "n1-l",
  "measure-narini-nami-karaaru": "n1-l",
  "stance-adverbs-aete-annojou": "n1-l",
  "nuance-adverbs-tomonaku-nanishiro": "n1-m",
  "wrapup-toiuwakeda-towa": "n1-m",
  "expressive-endings-sa-wa-zo": "n1-m",
  "yojijukugo-metaphorical-verbs": "n1-m",
  "reading-essays-fiction-n1": "n1-n",
  "last-pour-kissaten-kohaku": "n1-n",
};

/** @type {Map<string, Promise<Record<string, LessonContent>>>} */
const chunkCache = new Map();

/**
 * Load a static lesson chunk module with memoization.
 * @param {string} chunkKey
 * @returns {Promise<Record<string, LessonContent>>}
 */
function loadChunk(chunkKey) {
  let pending = chunkCache.get(chunkKey);
  if (!pending) {
    const loader = LESSON_CHUNK_LOADERS[chunkKey];
    if (!loader) return Promise.reject(new Error(`Unknown lesson chunk: ${chunkKey}`));
    pending = loader()
      .then((mod) => mod.LESSONS)
      .catch((error) => {
        chunkCache.delete(chunkKey);
        throw error;
      });
    chunkCache.set(chunkKey, pending);
  }
  return pending;
}

/**
 * Find lesson metadata by slug.
 * @param {string | null | undefined} slug
 * @returns {LessonMeta | null}
 */
export function findLessonMeta(slug) {
  if (!slug) return null;
  const normalized = String(slug).trim().toLowerCase();
  return CURRICULUM.find((entry) => entry.slug === normalized) || null;
}

/**
 * Load full lesson content for a curriculum slug.
 * Returns `{ meta, content: null }` when the slug is a planned roadmap entry.
 * @param {string} slug
 * @returns {Promise<{ meta: LessonMeta, content: LessonContent | null } | null>}
 */
export async function loadLessonBySlug(slug) {
  const meta = findLessonMeta(slug);
  if (!meta) return null;
  if (!meta.available) return { meta, content: null };
  const chunkKey = SLUG_TO_CHUNK[meta.slug];
  if (!chunkKey) throw new Error(`No chunk registered for published lesson "${meta.slug}".`);
  const group = await loadChunk(chunkKey);
  const content = group?.[meta.slug];
  if (!content) throw new Error(`Lesson content missing for "${meta.slug}".`);
  return { meta, content };
}

/**
 * Estimate English + Japanese reading time in minutes from a LessonContent payload.
 * @param {LessonContent} content
 * @returns {{ words: number, minutes: number }}
 */
export function estimateLessonLength(content) {
  const segments = [content.hook.setting, content.hook.text, content.takeaway];
  for (const section of content.sections) {
    segments.push(section.heading);
    for (const block of section.blocks) {
      if (block.type === "prose") segments.push(...block.paragraphs);
      else if (block.type === "callout") segments.push(block.title, block.body);
      else if (block.type === "pitfall") {
        segments.push(
          block.title,
          block.wrong.jp,
          block.wrong.literal,
          block.right.jp,
          block.right.en,
          block.explanation,
        );
      } else if (block.type === "examples") {
        if (block.title) segments.push(block.title);
        for (const item of block.items) segments.push(item.jp, item.en, item.literal || "", item.note || "");
      } else if (block.type === "scene") {
        segments.push(block.title, block.location, block.punchline || "");
        for (const line of block.lines) segments.push(line.speaker, line.jp, line.en, line.literal || "");
      } else if (block.type === "kanaGrid") {
        segments.push(block.title, block.subtitle || "");
        for (const ch of block.chars) {
          const m = getKanaMnemonic(ch);
          if (m) segments.push(m.kana, m.romaji, m.cue, m.story);
        }
      }
    }
  }
  for (const item of content.vocabulary) segments.push(item.word, item.meaning, item.note || "");
  for (const check of content.miniChecks) segments.push(check.prompt, ...check.choices, check.explanation);
  const text = segments.join(" ");
  const englishWords = (text.match(/[A-Za-z0-9'-]+/g) || []).length;
  const japaneseChars = (text.match(/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/gu) || []).length;
  // Pausing to read, listen to Japanese examples, and answer checks averages ~165 English words/min + ~90 JP chars/min.
  const effectiveWords = englishWords + Math.round(japaneseChars * 0.65);
  const minutes = Math.max(10, Math.min(20, Math.round(effectiveWords / 160)));
  return { words: englishWords, minutes };
}
