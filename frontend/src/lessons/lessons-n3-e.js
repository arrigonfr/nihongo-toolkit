// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "instant-totan-tehajimete": {
    slug: "instant-totan-tehajimete",
    hook: {
      setting: "Sunday afternoon · Stepping out of Kichijōji's Sunroad arcade right as a sudden spring shower hits",
      text: "The universe has impeccable comedic timing. The *exact millisecond* Leo folds his umbrella and declares the rain over—**`傘を閉じたとたん`**—the sky opens up like a tipped bucket! Ducking into a warm neighborhood bakery, he bites into a **freshly baked** melon-pan (**`焼きたてのメロンパン`**), spots an old university friend for the **first time in three years** (**`三年ぶりに`**), and realizes something profound: **only after moving abroad** (**`海外に住んでみてはじめて`**) do you truly appreciate how cozy a rainy Sunday bakery feels. Welcome to JLPT N3's sharpest time-snap toolkit: **`たとたん`**, **`てはじめて`**, **`ぶりに`**, **`たて`**, plus sleek adverbs **`すでに`** and **`しばらく`**!",
    },
    sections: [
      {
        id: "totan-exact-instant",
        heading: "1. The Exact Instant (Usually a Plot Twist!): 〜たとたん（に）",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When Event B happens the **exact split-second** Event A finishes—and Event B is **surprising, sudden, or outside the speaker's control**—Japanese reaches for **`Vた + とたん（に）`** ('the very moment / no sooner had… than…').",
              "Picture Leo standing up too fast and feeling dizzy (`立ち上がったとたんに、めまいがした`), opening the window and getting blasted by a gust of wind (`窓を開けたとたん、強い風が入ってきた`), or closing his umbrella only for the rain to resume (`傘を閉じたとたん、また雨が降り出した`).",
              "Remember the **two ironclad JLPT N3 rules** for **`たとたん`**: (1) The verb before `とたん` MUST be in **past plain form (`Vた`)**—never dictionary form or `ている`. (2) The second half MUST be an **unplanned, non-volitional event**—never a deliberate plan, request, or command! (`家に帰ったとたん、すぐ勉強しましょう` is ungrammatical—use `〜たらすぐ` for intentional actions!)",
            ],
          },
          {
            type: "examples",
            title: "Split-Second Plot Twists With 〜たとたん",
            items: [
              {
                jp: "電車を降りたとたんに、急などしゃ降りが始まった。",
                markup: "{電車|でんしゃ}を{降|お}りたとたんに、{急|きゅう}などしゃ{降|ぶ}りが{始|はじ}まった。",
                en: "The very instant I stepped off the train, a sudden downpour began.",
                literal: "Train got-off-instant-at, sudden downpour started.",
              },
              {
                jp: "試験が終わったとたん、それまでの緊張が一気に抜けて眠くなった。",
                markup:
                  "{試験|しけん}が{終|お}わったとたん、それまでの{緊張|きんちょう}が{一気|いっき}に{抜|ぬ}けて{眠|ねむ}くなった。",
                en: "The moment the exam ended, all the tension drained away at once and I got sleepy.",
                literal: "Exam ended-instant, up-to-then tension at-once drained sleepy-became.",
              },
            ],
          },
        ],
      },
      {
        id: "tehajimete-realization",
        heading: "2. Only After Experiencing It Did I Realize: 〜てはじめて",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`Vて + はじめて`** ('only after doing X / not until X happened did I…') is one of the warmest, most reflective patterns in N3 Japanese. It spotlights a **personal realization, appreciation, or milestone** that simply *never* clicked until you went through experience X firsthand.",
              "Think of moving out on your own (`一人暮らしをしてはじめて、親のありがたみが分かった` — 'Only after living alone did I truly understand how grateful I should be to my parents'), or falling sick (`病気になってはじめて、健康の大切さに気付いた` — 'Not until I got sick did I realize how precious health is'). Notice how naturally **`てはじめて`** pairs with realization verbs like **`分かる`**, **`気付く`** ('notice'), **`知る`** ('come to know'), and **`感じる`** ('feel')!",
            ],
          },
          {
            type: "examples",
            title: "Delayed Realizations With 〜てはじめて",
            items: [
              {
                jp: "自分で料理を作ってみてはじめて、毎日の食事準備の大変さが分かった。",
                markup:
                  "{自分|じぶん}で{料理|りょうり}を{作|つく}ってみてはじめて、{毎日|まいにち}の{食事準備|しょくじじゅんび}の{大変|たいへん}さが{分|わ}かった。",
                en: "Only after trying to cook for myself did I realize how much work daily meal prep takes.",
                literal: "Myself-by cooking try-making-for-first-time, daily meal-prep difficulty understood.",
              },
              {
                jp: "日本に来てはじめて、桜が散る美しさに感動した。",
                markup:
                  "{日本|にほん}に{来|き}てはじめて、{桜|さくら}が{散|ち}る{美|うつく}しさに{感動|かんどう}した。",
                en: "Only after coming to Japan was I moved by the beauty of falling cherry blossoms.",
                literal: "Japan-to coming-only-then, cherry-blossoms scatter beauty-by was-moved.",
              },
            ],
          },
        ],
      },
      {
        id: "burini-tate-sudeni-shibaraku",
        heading: "3. First Time in Ages (〜ぶりに), Freshly Done (〜たて) & すでに・しばらく",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out your N3 timing toolkit with four everyday gems you'll hear constantly on Japanese streets and cafés:",
              "• **`[Duration] + ぶりに / ぶりの + N`** ('for the first time in [duration]'): **`三年ぶりに高校の友達に会った`** ('I saw my high-school friend for the first time in three years!'), **`一週間ぶりの晴れ`** ('the first sunny day in a week'). Use `ぶりに` before a verb and `ぶりの` before a noun!\n• **`V(ます-stem) + たて（の + N）`** ('freshly done / piping hot / brand-new'): **`焼きたてのパン`** ('freshly baked bread'), **`淹れたてのコーヒー`** ('freshly brewed coffee'), **`できたて`** ('freshly made'). Unlike neutral `〜たばかり`, **`〜たて`** specifically celebrates that **fresh, peak-quality moment** (so it's awesome for food, newly painted walls `塗りたて`, or newlyweds `新婚ほやほや`—never for 'I just woke up' or 'I just dropped my phone'!).\n• **`すでに`** ('already' — the crisp, slightly formal twin of `もう`): **`会場に着いたとき、すでにイベントは始まっていた`** ('When I arrived at the venue, the event had already started').\n• **`しばらく`** ('for a while / for quite some time'): **`しばらく休んでから続けよう`** ('Let's rest for a while and then continue') or **`しばらくぶりですね！`** ('It's been quite a while!').",
            ],
          },
          {
            type: "examples",
            title: "Freshly Made, Long-Awaited Reunions & Crisp Adverbs",
            items: [
              {
                jp: "焼きたてのメロンパンは、外がサクサクで中がふわふわだ。",
                markup: "{焼|や}きたてのメロンパンは、{外|そと}がサクサクで{中|なか}がふわふわだ。",
                en: "Freshly baked melon-pan is crispy on the outside and fluffy on the inside.",
                literal: "Bake-fresh-of melon-pan, outside crispy-and inside fluffy-is.",
              },
              {
                jp: "五年ぶりに故郷へ帰ったら、駅前の景色がすでに大きく変わっていた。",
                markup:
                  "{五年|ごねん}ぶりに{故郷|こきょう}へ{帰|かえ}ったら、{駅前|えきまえ}の{景色|けしき}がすでに{大|おお}きく{変|か}わっていた。",
                en: "When I returned to my hometown for the first time in five years, the scenery in front of the station had already changed dramatically.",
                literal:
                  "Five-years-first-time hometown-to returned-when, station-front view already greatly had-changed.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "焼きたて vs. 焼いたばかり",
            body: "Both mean 'just baked,' yet 〜たて highlights the fresh, desirable peak state right after completion (焼きたて, 淹れたて, 炊きたて 'freshly cooked rice'). Use 〜たばかり for any recent action—including neutral or negative ones like 買ったばかりで壊れた ('it broke right after I bought it').",
          },
        ],
      },
      {
        id: "rainy-bakery-reunion-scene",
        heading: "4. Story Time: The Umbrella Curse & The Three-Year Reunion",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Duck out of the spring downpour with Leo and Mika into Kichijōji's favorite corner bakery—where **`たとたん`**, **`焼きたて`**, **`三年ぶりに`**, **`てはじめて`**, **`すでに`**, and **`しばらく`** all collide in one warm, sugar-dusted reunion!",
              "Listen for how naturally each pattern snaps into place: Leo's classic umbrella misfortune gets **`閉じたとたん`** (instant, uncontrollable twist); the steaming tray coming out of the oven shines with **`焼きたて`** (peak freshness); bumping into his old classmate Daiki brings **`三年ぶりに`** and **`しばらく`**; and reflecting on Tokyo life earns **`住んでみてはじめて`** (earned realization). Notice also how **`すでに`** slips smoothly into Daiki's comment about the bakery's famous curry bread already selling out—every single N3 marker pulling its exact weight!",
              "Before you bite into that melon-pan, lock in one quick JLPT N3 exam contrast between **`〜たとたん`** and **`〜てはじめて`**. Both look backward at a completed event, yet their **tempo** is completely opposite! **`Vた + とたん`** is a lightning flash—zero delay, instant surprise (`ドアを開けたとたん、猫が飛び出した` — 'The split second I opened the door, the cat bolted out!'). **`Vて + はじめて`**, by contrast, is a slow, earned sunrise—a realization that only sinks in *after* you've lived through an experience (`親元を離れてはじめて、毎日ご飯を作ってくれたありがたさが分かった`). Meanwhile, keep **`〜ぶり`**'s handy particle pair in your pocket: **`三年ぶりに会う`** (adverbial before a verb) vs. **`三年ぶりの再会`** (modifier before a noun), and remember **`しばらく`** works equally well for both 'wait a short while' (`しばらくお待ちください`) and 'it's been quite a while' (`しばらくぶりですね`)!",
              "And remember why **`すでに`** shows up so often in N3 news articles and emails: it carries the exact same core meaning as everyday `もう` ('already'), yet sounds calmer, more objective, and slightly more formal—perfect for reporting finished deadlines, sold-out goods, or established facts (`予約はすでに締め切られました` — 'Reservations have already closed!').",
            ],
          },
          {
            type: "scene",
            title: "The Umbrella Plot Twist",
            location: "Outside Sunroad Bakery · Sunday 2:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ！『もう止んだね』って言って傘を閉じたとたん、急にどしゃ降りになるなんてひどすぎない！？",
                markup:
                  "うわっ！『もう{止|や}んだね』って{言|い}って{傘|かさ}を{閉|と}じたとたん、{急|きゅう}にどしゃ{降|ぶ}りになるなんてひどすぎない！？",
                en: "Whoa! Isn't it way too cruel that the exact instant I said 'It stopped!' and closed my umbrella, it turned into a sudden downpour?!",
              },
              {
                speaker: "Mika",
                jp: "あはは、完璧なタイミング！ほら、ちょうど焼きたてのメロンパンが出てきたよ。しばらくここで雨宿りしよう。",
                markup:
                  "あはは、{完璧|かんぺき}なタイミング！ほら、ちょうど{焼|や}きたてのメロンパンが{出|で}てきたよ。しばらくここで{雨宿|あまやど}りしよう。",
                en: "Ahaha, flawless timing! Look, freshly baked melon-pan just came out. Let's shelter from the rain here for a while.",
              },
              {
                speaker: "Leo",
                jp: "おっ、いい匂い！……あれ？あそこに座ってるの、大学の同級生のダイキじゃない！？",
                markup:
                  "おっ、いい{匂|にお}い！……あれ？あそこに{座|すわ}ってるの、{大学|だいがく}の{同級生|どうきゅうせい}のダイキじゃない！？",
                en: "Ooh, smells amazing! …Wait? Sitting over there—isn't that my college classmate Daiki?!",
              },
            ],
            punchline: "Sometimes a sudden spring downpour is just Tokyo's way of pushing you into a warm bakery.",
          },
          {
            type: "scene",
            title: "Three Years Later Over Melon-Pan",
            location: "Bakery Eat-In Counter · 2:25 p.m.",
            lines: [
              {
                speaker: "Daiki",
                jp: "レオ！？うわ、三年ぶりじゃないか！まさか吉祥寺で会えるとは！人気のカレーパンはすでに売り切れだったけど、メロンパンは今ちょうど焼きたてだよ。",
                markup:
                  "レオ！？うわ、{三年|さんねん}ぶりじゃないか！まさか{吉祥寺|きちじょうじ}で{会|あ}えるとは！{人気|にんき}のカレーパンはすでに{売|う}り{切|き}れだったけど、メロンパンは{今|いま}ちょうど{焼|や}きたてだよ。",
                en: "Leo?! Whoa, it's been three years! Never thought I'd run into you in Kichijōji! The popular curry bread was already sold out, though the melon-pan is freshly baked right now.",
              },
              {
                speaker: "Leo",
                jp: "本当だ、三年ぶりに会えて嬉しいよ！こっちに引っ越してきてはじめて、東京の町ごとの面白さが分かったんだ。",
                markup:
                  "{本当|ほんとう}だ、{三年|さんねん}ぶりに{会|あ}えて{嬉|うれ}しいよ！こっちに{引|ひ}っ{越|こ}してきてはじめて、{東京|とうきょう}の{町|まち}ごとの{面白|おもしろ}さが{分|わ}かったんだ。",
                en: "Seriously, I'm so glad to see you for the first time in three years! Only after moving here did I realize how fun each Tokyo neighborhood is.",
              },
              {
                speaker: "Mika",
                jp: "雨が降ったおかげで素敵な再会になったね！せっかくの焼きたてだから、冷めないうちに食べながらしばらくゆっくり話そうよ。",
                markup:
                  "{雨|あめ}が{降|ふ}ったおかげで{素敵|すてき}な{再会|さいかい}になったね！せっかくの{焼|や}きたてだから、{冷|さ}めないうちに{食|た}べながらしばらくゆっくり{話|はな}そうよ。",
                en: "Thanks to the rain, it turned into a lovely reunion! Since they're freshly baked, let's chat slowly for a while while eating them before they cool down.",
              },
            ],
            punchline: "Leo's umbrella curse officially paid for itself in warm melon-pan and a three-year catch-up.",
          },
          {
            type: "pitfall",
            title: "Never Put a Deliberate Plan or Request After 〜たとたん!",
            wrong: {
              jp: "駅に着いたとたん、すぐ電話してください。",
              markup: "{駅|えき}に{着|つ}いたとたん、すぐ{電話|でんわ}してください。",
              literal: "〜たとたん cannot pair with commands, requests, or intentional plans.",
            },
            right: {
              jp: "駅に着いたらすぐ、電話してください。",
              markup: "{駅|えき}に{着|つ}いたらすぐ、{電話|でんわ}してください。",
              en: "Please call me right away as soon as you arrive at the station.",
            },
            explanation:
              "〜たとたん is strictly for sudden, unexpected, non-volitional events (雨が降り出した, 眠くなった, 倒れた). For deliberate actions or requests right after A, use 〜たらすぐ or 〜たすぐあとで.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜たて for Non-Freshness Actions!",
            wrong: {
              jp: "今朝起きたてで、まだ頭がぼんやりしている。",
              markup: "{今朝|けさ}{起|お}きたてで、まだ{頭|あたま}がぼんやりしている。",
              literal: "Waking up isn't a 'freshly crafted / peak-quality' product state.",
            },
            right: {
              jp: "今朝起きたばかりで、まだ頭がぼんやりしている。",
              markup: "{今朝|けさ}{起|お}きたばかりで、まだ{頭|あたま}がぼんやりしている。",
              en: "I just woke up this morning, so my head is still foggy.",
            },
            explanation:
              "〜たて shines for things freshly made, cooked, picked, or finished (焼きたて, 淹れたて, 採れたて 'freshly picked', 塗りたて 'wet paint'). For general 'just happened,' stick with 〜たばかり!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜たとたん（に）",
        reading: "〜たとたん（に）",
        meaning: "the exact instant ~ (sudden/unplanned)",
        note: "Vた + とたん; never with requests/plans",
      },
      {
        word: "〜てはじめて",
        reading: "〜てはじめて",
        meaning: "only after doing ~ / not until ~ did I...",
        note: "Pairs naturally with 分かる, 気付く, 知る",
      },
      {
        word: "〜ぶりに",
        reading: "〜ぶりに",
        meaning: "for the first time in [duration]",
        note: "三年ぶりに会った / 一週間ぶりの晴れ",
      },
      {
        word: "〜たて",
        reading: "〜たて",
        meaning: "freshly ~ (baked, brewed, picked, painted)",
        note: "V(ます-stem) + たて; 焼きたてのパン",
      },
      {
        word: "すでに",
        reading: "すでに",
        meaning: "already (formal/crisp twin of もう)",
        note: "すでに売り切れだった",
      },
      {
        word: "しばらく",
        reading: "しばらく",
        meaning: "for a while / for quite some time",
        note: "しばらく雨宿りしよう",
      },
      { word: "どしゃ降り", reading: "どしゃぶり", meaning: "pouring rain / heavy downpour", note: "急などしゃ降り" },
      {
        word: "雨宿り",
        reading: "あまやどり",
        meaning: "taking shelter from the rain",
        note: "雨宿りする = shelter from rain",
      },
      { word: "再会", reading: "さいかい", meaning: "reunion / meeting again", note: "素敵な再会" },
    ],
    miniChecks: [
      {
        id: "n3-l91-q1",
        prompt: "Which ending naturally completes 「布団に入ったとたん、〜」?",
        choices: [
          "明日の予定を立てましょう。",
          "ぐっすり眠ってしまった。",
          "本を読んでください。",
          "電気を消すつもりだ。",
        ],
        answerIndex: 1,
        explanation: "Falling fast asleep is an involuntary, instant reaction—the exact match for 〜たとたん!",
      },
      {
        id: "n3-l91-q2",
        prompt: "Fill the blank: 「親になって（　　）、自分の母の苦労が本当に分かった。」",
        choices: ["とたん", "たて", "はじめて", "ぶりに"],
        answerIndex: 2,
        explanation: "Vて + はじめて expresses a deep realization reached only after experiencing something firsthand.",
      },
      {
        id: "n3-l91-q3",
        prompt: "How do you say 'freshly brewed coffee' in natural Japanese?",
        choices: ["淹れるたてのコーヒー", "淹れたてのコーヒー", "淹れてたてのコーヒー", "淹れぶりのコーヒー"],
        answerIndex: 1,
        explanation: "〜たて snaps directly onto the ます-stem (淹れ + たて → 淹れたてのコーヒー).",
      },
      {
        id: "n3-l91-q4",
        prompt: "Choose the natural phrasing for 'the first snow in two months':",
        choices: ["二か月ぶりの雪", "二か月たての雪", "二か月とたんの雪", "二か月はじめての雪"],
        answerIndex: 0,
        explanation: "[Duration] + ぶりの + Noun expresses 'the first [noun] in [duration].'",
      },
    ],
    takeaway:
      "Snap onto exact moments with N3 precision: 〜たとたん for sudden split-second twists, 〜てはじめて for realizations earned through experience, 〜ぶりに for long-awaited repeats, 〜たて for peak freshness, plus crisp すでに ('already') and しばらく ('for a while').",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Drill た-form, て-form & ます-stem",
        reason: "Fast switches between Vた (とたん), Vて (はじめて), and Vます-stem (たて) make N3 timing automatic.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N3 time & weather vocabulary",
        reason: "Reinforce すでに, しばらく, どしゃ降り, 雨宿り, and 再会.",
      },
    ],
  },

  "frequency-tabi-goto-tsuide": {
    slug: "frequency-tabi-goto-tsuide",
    hook: {
      setting: "Wednesday afternoon · Running errands down Kichijōji's Nakamichi-dōri with a canvas tote bag",
      text: "Mika watches Leo try to memorize eighty kanji **all at once** (**`一度に`**) and shakes her head: 'Do **five at a time** (**`五つずつ`**) instead—and **every time** you walk past a shop sign (**`看板を見るたびに`**), read it out loud!' On their way to the post office, Leo stops at the grocery store **while he's at it** (**`ついでに`**), notices a bakery sign reading **`営業中`** ('open for business' — **`ちゅう`**), and laughs when Mika reminds him that he spent **all day long** (**`一日中`** — **`じゅう`**) hunting for one eraser. Five practical N3 rhythm-and-efficiency patterns in one crisp stroll!",
    },
    sections: [
      {
        id: "tabini-vs-gotoni",
        heading: "1. Every Time vs. Regular Intervals: 〜たびに vs. 〜ごとに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Both **`〜たびに`** (`度に`) and **`〜ごとに`** (`毎に`) can translate as 'every time,' yet they live in slightly different neighborhoods!",
              "**`V(dictionary) / N+の + たびに`** means **'every single time A happens, B reliably happens too'**—often with an emotional echo or noticeable habit: **`この曲を聴くたびに、高校時代を思い出す`** ('Every time I hear this song, I remember my high-school days'), **`会うたびに日本語が上手になっている`** ('Every time we meet, your Japanese has gotten better!'). Notice that **`たびに`** CANNOT attach to regular calendar/number units like 'every three days' or 'every 10 meters.'",
              "**`V(dictionary) / N + ごとに`** (no `の` needed after nouns!) handles **two crisp jobs**: (1) **regular fixed intervals** (`十分ごとに電車が来る` 'A train comes every ten minutes', `三日ごとに水をやる` 'Water it every three days'), and (2) **'for each individual [noun]'** (`国ごとに文化が違う` 'Culture differs by each country', `季節ごとにメニューが変わる` 'The menu changes with each season'). Whenever there's a number, schedule, or category-by-category variation, **`ごとに`** is your clear winner!",
            ],
          },
          {
            type: "examples",
            title: "Emotional Repeats (たびに) vs. Fixed Intervals (ごとに)",
            items: [
              {
                jp: "この写真を見るたびに、みんなで笑った日のことを思い出す。",
                markup:
                  "この{写真|しゃしん}を{見|み}るたびに、みんなで{笑|わら}った{日|ひ}のことを{思|おも}い{出|だ}す。",
                en: "Every time I look at this photo, I remember the day we all laughed together.",
                literal: "This photo see every-time, everyone-with laughed day-thing recall.",
              },
              {
                jp: "このバスは十五分ごとに出発するので、急がなくても大丈夫です。",
                markup:
                  "このバスは{十五分|じゅうごふん}ごとに{出発|しゅっぱつ}するので、{急|いそ}がなくても{大丈夫|だいじょうぶ}です。",
                en: "This bus departs every fifteen minutes, so you don't need to rush.",
                literal: "This bus 15-minutes-every departs-because, not-hurry-even okay-is.",
              },
              {
                jp: "季節ごとに旬のフルーツを使ったタルトが並ぶ。",
                markup: "{季節|きせつ}ごとに{旬|しゅん}のフルーツを{使|つか}ったタルトが{並|なら}ぶ。",
                en: "With each season, tarts made with peak-season fruit line the display.",
                literal: "Season-each-by in-season fruit used tarts line-up.",
              },
            ],
          },
        ],
      },
      {
        id: "chuu-vs-juu",
        heading: "2. One Kanji, Two Readings: 〜中 (ちゅう vs. じゅう)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "That single kanji **`中`** is a JLPT N3 reading favorite because its pronunciation tells you *completely different* meanings!",
              "• **`〜中 (ちゅう)` = 'in the middle of [an ongoing activity]'**: attaches to action nouns (`授業中` 'in the middle of class', `会議中` 'in a meeting', `運転中` 'while driving', `準備中` 'preparing / closed for prep', `営業中` 'open for business'). Picture a red 'ON AIR' light glowing right now!\n• **`〜中 (じゅう)` = 'throughout the entire [place or time span]'**: attaches to **places** (`世界中` 'all around the world', `日本中` 'all over Japan', `部屋中` 'all over the room') or **time periods** (`一日中` 'all day long', `一年中` 'all year round', `一晩中` 'all night long'). Plus, with a deadline noun like `今日中（きょうじゅう）に` or `今週中に`, it means **'sometime before the end of today / this week'**!",
            ],
          },
          {
            type: "examples",
            title: "In Progress (ちゅう) vs. All Throughout (じゅう)",
            items: [
              {
                jp: "ただいま会議中ですので、後ほど折り返しお電話いたします。",
                markup:
                  "ただいま{会議中|かいぎちゅう}ですので、{後|のち}ほど{折|お}り{返|かえ}しお{電話|でんわ}いたします。",
                en: "They are currently in a meeting, so they will call you back shortly.",
                literal: "Right-now meeting-in-progress-is-so, later return-call humbly-do.",
              },
              {
                jp: "昨日は一日中雨が降っていたので、部屋中を片付けた。",
                markup:
                  "{昨日|きのう}は{一日中|いちにちじゅう}{雨|あめ}が{降|ふ}っていたので、{部屋中|へやじゅう}を{片付|かたづ}けた。",
                en: "Because it rained all day long yesterday, I tidied up the entire room.",
                literal: "Yesterday all-day-long rain falling-was-so, whole-room tidied.",
              },
            ],
          },
        ],
      },
      {
        id: "tsuide-ichidoni-zutsu",
        heading: "3. Two Birds One Stone (ついでに), All At Once (一度に) & Apiece (ずつ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add three ultra-practical efficiency tools for daily Japanese life:",
              "• **`V(dictionary / た) / N+の + ついでに`** ('while I'm at it / taking advantage of [main errand] to also do [bonus task]'): **`郵便局へ行くついでに、スーパーで牛乳を買ってきた`** ('While heading to the post office, I picked up milk at the supermarket too!'). Notice that Action A is the **primary errand**, and Action B is a **light, convenient side task**—never reverse them (`コンビニに行くついでに引っ越しした` is absurd!).\n• **`一度に`** (`いちどに` — 'all at once / at one go'): **`一度に全部覚えようとしないで`** ('Don't try to memorize everything all at once!').\n• **`[Quantity] + ずつ`** ('[quantity] at a time / [quantity] apiece'): **`毎日五ページずつ読む`** ('Read five pages at a time every day'), **`みんなにクッキーを二つずつ配った`** ('I handed out two cookies apiece to everyone').",
            ],
          },
          {
            type: "examples",
            title: "Smart Errands & Steady Pacing",
            items: [
              {
                jp: "散歩のついでに、図書館で予約していた本を借りてきた。",
                markup:
                  "{散歩|さんぽ}のついでに、{図書館|としょかん}で{予約|よやく}していた{本|ほん}を{借|か}りてきた。",
                en: "While out on a walk, I swung by the library and borrowed the book I had reserved.",
                literal: "Walk-of while-at-it, library-at reserved-had book borrowed-came.",
              },
              {
                jp: "一度にたくさん食べるより、少しずつよく噛んで食べるほうが体にいい。",
                markup:
                  "{一度|いちど}にたくさん{食|た}べるより、{少|すこ}しずつよく{噛|か}んで{食|た}べるほうが{体|からだ}にいい。",
                en: "Rather than eating a lot all at once, eating little by little and chewing well is better for your body.",
                literal: "One-time-at much eat-than, little-by-little well chewing eat-side body-for good.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "ちゅう vs. じゅう Quick Cheat Sheet",
            body: "Action in progress (会議中, 運転中, 準備中, 営業中) → ちゅう. Whole place or full span (世界中, 部屋中, 一日中, 今日中に) → じゅう. Easy trick: if you can put 'all over / all through' in English, say じゅう!",
          },
        ],
      },
      {
        id: "errand-run-scene",
        heading: "4. Story Time: The Efficient Errand Run & Kanji Pacing",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk down Nakamichi-dōri with Leo and Mika as they mail a parcel, grab groceries, and debate kanji study habits—weaving **`たびに`**, **`ごとに`**, **`ちゅう / じゅう`**, **`ついでに`**, **`一度に`**, and **`ずつ`** into everyday Kichijōji banter.",
              "Watch how naturally the rhythm of daily life maps onto these five tools: **`一度に`** vs. **`五つずつ`** captures the difference between frantic cramming and sustainable pacing; **`郵便局へ行くついでに`** shows the golden rule of `ついでに` (light bonus errand piggybacking on a main trip); **`準備中`** vs. **`一日中 / 今日中に`** locks in both readings of `中`; and **`通るたびに`** vs. **`季節ごとに`** highlights the crisp boundary between personal repeated triggers and scheduled/seasonal cycles!",
              "One extra street-smart detail before you head down Nakamichi-dōri with Leo and Mika: watch how **`〜中 (じゅう)`** subtly changes meaning when you add the particle **`に`**! Without **`に`**, **`一日中`** means 'continuously all day long' (`昨日は一日中雨が降っていた`). Add **`に`** to a deadline span like **`今日中に`** ('by the end of today'), **`今週中に`** ('sometime before this week is over'), or **`今年中に`** ('before the year ends'), and it becomes **Japan's most essential workplace deadline phrase** (`この書類は今日中に提出してください` — 'Please submit this document by the end of today!'). Pair that with **`〜ずつ`** for steady daily habits and **`〜ついでに`** for effortless multitasking, and your everyday Japanese suddenly sounds twice as organized and natural!",
              "Also notice how **`〜たびに`** and **`〜ごとに`** handle nouns differently: **`たびに`** takes **`の`** after a noun (`旅行のたびに` — 'every time I travel'), whereas **`ごとに`** snaps directly onto the noun with **no `の`** (`三日ごとに`, `季節ごとに`, `駅ごとに`). Spot that tiny `の` difference and you'll ace every N3 grammar fill-in-the-blank—and sound effortlessly idiomatic whenever you talk about routines, commutes, or study schedules!",
            ],
          },
          {
            type: "scene",
            title: "Two Birds With One Tote Bag",
            location: "Nakamichi-dōri · Wednesday 4:10 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、今日中にこの荷物を郵便局から出さなきゃ！駅へ行くついでに、牛乳と卵も買って帰ろうかな。",
                markup:
                  "あ、{今日中|きょうじゅう}にこの{荷物|にもつ}を{郵便局|ゆうびんきょく}から{出|だ}さなきゃ！{駅|えき}へ{行|い}くついでに、{牛乳|ぎゅうにゅう}と{卵|たまご}も{買|か}って{帰|かえ}ろうかな。",
                en: "Oh, I have to mail this package from the post office before the end of today! While heading to the station, maybe I'll grab milk and eggs on the way back too.",
              },
              {
                speaker: "Mika",
                jp: "いいじゃん！あ、ほら、あの新しいラーメン屋、まだ『準備中』だって。五時オープンかな。ここを通るたびに気になってるんだよね。",
                markup:
                  "いいじゃん！あ、ほら、あの{新|あたら}しいラーメン{屋|や}、まだ『{準備中|じゅんびちゅう}』だって。{五時|ごじ}オープンかな。ここを{通|とお}るたびに{気|き}になってるんだよね。",
                en: "Nice! Oh look, that new ramen shop still says 'Preparing' (closed for prep). Probably opens at five. Every time I walk past here I'm curious about it.",
              },
              {
                speaker: "Leo",
                jp: "ね！しかもメニューが季節ごとに変わるらしいよ。今度みんなで行こう！",
                markup:
                  "ね！しかもメニューが{季節|きせつ}ごとに{変|か}わるらしいよ。{今度|こんど}みんなで{行|い}こう！",
                en: "Right?! Plus I heard their menu changes with each season. Let's all go sometime soon!",
              },
            ],
            punchline: "Even a five-minute errand walk in Kichijōji turns into a live JLPT N3 review session.",
          },
          {
            type: "scene",
            title: "Five Kanji at a Time",
            location: "Kissaten Kohaku · 4:45 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ふう、昨日は一日中部屋にこもって漢字を八十個も一度に覚えようとしたのに、今朝ほとんど忘れてたよ……。",
                markup:
                  "ふう、{昨日|きのう}は{一日中|いちにちじゅう}{部屋|へや}にこもって{漢字|かんじ}を{八十個|はちじゅっこ}も{一度|いちど}に{覚|おぼ}えようとしたのに、{今朝|けさ}ほとんど{忘|わす}れてたよ……。",
                en: "Sigh, yesterday I stayed shut in my room all day trying to memorize eighty kanji all at once, and this morning I'd forgotten almost all of them…",
              },
              {
                speaker: "Kenji-san",
                jp: "そりゃあ詰め込みすぎだよ、レオ君。一度に覚えるより、毎日五個ずつ復習するほうがずっと残るさ。",
                markup:
                  "そりゃあ{詰|つ}め{込|こ}みすぎだよ、レオ{君|くん}。{一度|いちど}に{覚|おぼ}えるより、{毎日|まいにち}{五個|ごこ}ずつ{復習|ふくしゅう}するほうがずっと{残|のこ}るさ。",
                en: "Well that's cramming way too hard, Leo. Rather than memorizing all at once, reviewing five at a time every day sticks far better.",
              },
              {
                speaker: "Mika",
                jp: "そうそう！しかも一週間ごとにミニテストを作ったら、復習するたびに自信がつくよ！ほら、クッキー二枚ずつ食べながらやろ。",
                markup:
                  "そうそう！しかも{一週間|いっしゅうかん}ごとにミニテストを{作|つく}ったら、{復習|ふくしゅう}するたびに{自信|じしん}がつくよ！ほら、クッキー{二枚|にまい}ずつ{食|た}べながらやろ。",
                en: "Exactly! Plus if you make a mini-quiz every week, every time you review you'll build confidence! Here, let's do it while eating two cookies apiece.",
              },
            ],
            punchline: "Leo immediately traded his 80-kanji marathon for five kanji a day—and two cookies apiece.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜たびに With Fixed Time/Number Intervals!",
            wrong: {
              jp: "この電車は十分のたびに発車します。",
              markup: "この{電車|でんしゃ}は{十分|じゅっぷん}のたびに{発車|はっしゃ}します。",
              literal: "Fixed intervals like 'every 10 minutes' cannot take たびに.",
            },
            right: {
              jp: "この電車は十分ごとに発車します。",
              markup: "この{電車|でんしゃ}は{十分|じゅっぷん}ごとに{発車|はっしゃ}します。",
              en: "This train departs every ten minutes.",
            },
            explanation:
              "Use 〜ごとに for regular numerical intervals (十分ごとに, 三日ごとに, 二年ごとに) and category-by-category variation (国ごとに). Save 〜たびに for 'every time [event/action] happens.'",
          },
          {
            type: "pitfall",
            title: "Don't Put the Bigger Main Task After ついでに!",
            wrong: {
              jp: "切手を買うついでに、京都へ三日間旅行してきた。",
              markup: "{切手|きって}を{買|か}うついでに、{京都|きょうと}へ{三日間|みっかかん}{旅行|りょこう}してきた。",
              literal: "Sounds like a 3-day Kyoto vacation was a tiny side errand to buying a stamp!",
            },
            right: {
              jp: "京都へ旅行したついでに、地元の友達にも会ってきた。",
              markup:
                "{京都|きょうと}へ{旅行|りょこう}したついでに、{地元|じもと}の{友達|ともだち}にも{会|あ}ってきた。",
              en: "While traveling to Kyoto, I also took the chance to meet up with a local friend.",
            },
            explanation:
              "In [A ついでに B], A must be the main activity/trip and B must be the lighter, convenient bonus task.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜たびに",
        reading: "〜たびに",
        meaning: "every time ~ (repeated trigger)",
        note: "V(dict) / Nの + たびに",
      },
      {
        word: "〜ごとに",
        reading: "〜ごとに",
        meaning: "every [interval] / for each [category]",
        note: "十分ごとに, 季節ごとに, 国ごとに",
      },
      {
        word: "〜中（ちゅう）",
        reading: "〜ちゅう",
        meaning: "in the middle of [action]",
        note: "会議中, 準備中, 運転中, 営業中",
      },
      {
        word: "〜中（じゅう）",
        reading: "〜じゅう",
        meaning: "all through / all over / before the end of",
        note: "一日中, 世界中, 今日中に",
      },
      {
        word: "〜ついでに",
        reading: "〜ついでに",
        meaning: "while at it / taking the opportunity to ~",
        note: "Main task A + ついでに + light side task B",
      },
      { word: "一度に", reading: "いちどに", meaning: "all at once / at a single go", note: "一度に全部覚える" },
      { word: "〜ずつ", reading: "〜ずつ", meaning: "at a time / apiece / each", note: "五個ずつ, 少しずつ" },
      {
        word: "詰め込む",
        reading: "つめこむ",
        meaning: "to cram / stuff in",
        note: "詰め込みすぎ = cramming too much",
      },
      {
        word: "折り返し",
        reading: "おりかえし",
        meaning: "calling/writing back promptly",
        note: "折り返しお電話いたします",
      },
    ],
    miniChecks: [
      {
        id: "n3-l92-q1",
        prompt: "Choose the natural completion: 「この薬は食後に二錠（　　）飲んでください。」",
        choices: ["ごとに", "たびに", "ずつ", "ついでに"],
        answerIndex: 2,
        explanation: "[Quantity] + ずつ ('two tablets at a time') is the exact dosage pattern!",
      },
      {
        id: "n3-l92-q2",
        prompt: "How is 中 read in 「昨日は一日中、部屋中を掃除した」?",
        choices: [
          "Both are read ちゅう",
          "Both are read じゅう",
          "First is ちゅう, second is じゅう",
          "First is じゅう, second is ちゅう",
        ],
        answerIndex: 1,
        explanation: "Full time spans (一日中) and entire spaces (部屋中) both take the じゅう reading.",
      },
      {
        id: "n3-l92-q3",
        prompt: "Pick the best fit: 「銀行へ行く（　　）、近くのカフェでパンを買ってきてもらえる？」",
        choices: ["たびに", "ごとに", "ついでに", "一度に"],
        answerIndex: 2,
        explanation:
          "Piggybacking a quick side errand (buying bread) onto a main trip (going to the bank) uses 〜ついでに.",
      },
      {
        id: "n3-l92-q4",
        prompt: "Which sentence correctly uses 〜ごとに?",
        choices: [
          "オリンピックは四年ごとに開かれる。",
          "この映画を見るごとに泣いてしまう。",
          "会議ごとに電話しないでください。",
          "少しずつごとに練習する。",
        ],
        answerIndex: 0,
        explanation: "Fixed numerical intervals ('every four years') require 〜ごとに.",
      },
    ],
    takeaway:
      "Own N3 rhythm and efficiency: use 〜たびに for every-time triggers, 〜ごとに for fixed intervals and each category, 〜中 as ちゅう (in progress) vs. じゅう (all through/over), 〜ついでに for two-birds-one-stone errands, 一度に for 'all at once,' and 〜ずつ for steady portions.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 frequency & daily-errand vocabulary",
        reason: "Practice 準備中, 営業中, 一度に, 折り返し, and 詰め込む.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare たびに vs. ごとに in real sentences",
        reason: "See how verb clauses and noun intervals attach differently.",
      },
    ],
  },

  "proportion-ba-hodo-tsurete": {
    slug: "proportion-ba-hodo-tsurete",
    hook: {
      setting:
        "Friday evening · Climbing the stairs to the rooftop terrace above Kichijōji's Atre mall as dusk settles",
      text: "Leo wipes his forehead on a humid Tokyo evening and laughs: 'Is it just me, or are Tokyo summers getting **hotter and hotter** (**`暑くなる一方だ`**)?' Mika grins back: 'True—yet notice how **as the sun goes down** (**`日が沈むにつれて`**), the breeze cools right off, and honestly, **the more you practice Japanese, the more fun it gets** (**`練習すればするほど面白くなる`**)!' Today's lesson gives you the full N3 toolkit for **parallel change and unstoppable trends**: **`ば〜ほど`**, **`につれて`**, **`にしたがって`**, **`と共に`**, and **`一方だ`**.",
    },
    sections: [
      {
        id: "ba-hodo-the-more",
        heading: "1. The More A, The More B: 〜ば〜ほど",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To say **'the more A, the more B'** in Japanese, repeat the exact same verb or adjective in **`ば`-form + dictionary-form + `ほど`**:",
              "• **Verbs**: **`練習すればするほど、上手になる`** ('The more you practice, the better you get'), **`考えれば考えるほど、分からなくなる`** ('The more I think about it, the less I understand!').\n• **い-adjectives**: **`安ければ安いほどいい`** ('The cheaper, the better'), **`近ければ近いほど便利だ`** ('The closer, the more convenient').\n• **な-adjectives**: **`静かなら静かなほど落ち着く`** (or **`静かであればあるほど`** — 'The quieter it is, the more relaxing').",
              "Bonus shortcut! In natural speech and reading, you can also **drop the first `ば` half** and just use **`[plain verb / adj] + ほど`** (`見れば見るほど` → `見るほど面白い` 'the more you watch it, the more interesting it gets'). Both versions are super common on JLPT N3!",
            ],
          },
          {
            type: "examples",
            title: "Proportional Change With 〜ば〜ほど",
            items: [
              {
                jp: "日本語は勉強すれば勉強するほど、奥が深くて面白くなる。",
                markup:
                  "{日本語|にほんご}は{勉強|べんきょう}すれば{勉強|べんきょう}するほど、{奥|おく}が{深|ふか}くて{面白|おもしろ}くなる。",
                en: "The more you study Japanese, the deeper and more fascinating it becomes.",
                literal: "Japanese study-if study-extent, depth deep-and interesting becomes.",
              },
              {
                jp: "荷物は軽ければ軽いほど、旅行中に動きやすい。",
                markup: "{荷物|にもつ}は{軽|かる}ければ{軽|かる}いほど、{旅行中|りょこうちゅう}に{動|うご}きやすい。",
                en: "The lighter your luggage is, the easier it is to move around while traveling.",
                literal: "Luggage light-if light-extent, travel-during easy-to-move.",
              },
            ],
          },
        ],
      },
      {
        id: "tsurete-shitagatte-totomoni",
        heading: "2. Gradual Parallel Change: 〜につれて, 〜にしたがって & 〜と共に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When Change A progresses steadily and **pulls Change B along with it in parallel** ('as A happens, B gradually changes too'), JLPT N3 gives you a sleek trio of connectors attaching to **`V(dictionary)`** or **change-nouns** (`時間`, `年齢`, `成長`, `発展`):",
              "• **`〜につれて`** ('as ~, along with ~'): the warmest, most natural all-rounder for **natural, physical, or everyday gradual change**—like seasons shifting, aging, or time passing (`秋が深まるにつれて、朝晩が涼しくなってきた` 'As autumn deepens, mornings and evenings have grown cooler').\n• **`〜にしたがって`** ('as ~, in accordance with ~'): slightly **more formal and written**—popular in news, essays, and science explanations (`人口が減るにしたがって、空き家が増えている` 'As the population declines, vacant houses are increasing'). Bonus: `Nにしたがって` also means 'following / obeying rules or instructions' (`指示にしたがって行動する`).\n• **`〜と共に`** (`とともに` — 'together with ~ / as ~'): formal and expressive—used both for **parallel change** (`時代の変化と共に、働き方も変わってきた` 'Along with the changing times, ways of working have changed too') and for **'together with someone / at the same time as'** (`家族と共に過ごす` 'spend time together with family').",
              "Important rule for ALL THREE when expressing parallel change: both clauses describe **ongoing, directional change** (not sudden one-off events or personal commands—so you won't see `雨が降るにつれて、傘をさしてください`!).",
            ],
          },
          {
            type: "examples",
            title: "Tracking Parallel Shifts",
            items: [
              {
                jp: "年をとるにつれて、昔より和食の美味しさが分かるようになってきた。",
                markup:
                  "{年|とし}をとるにつれて、{昔|むかし}より{和食|わしょく}の{美味|おい}しさが{分|わ}かるようになってきた。",
                en: "As I get older, I've come to appreciate the deliciousness of Japanese cuisine more than I used to.",
                literal: "Age take along-with, past-than Japanese-food deliciousness understand came-to.",
              },
              {
                jp: "山頂に近づくにしたがって、気温がどんどん下がっていった。",
                markup: "{山頂|さんちょう}に{近|ちか}づくにしたがって、{気温|きおん}がどんどん{下|さ}がっていった。",
                en: "As we approached the mountain summit, the temperature kept dropping steadily.",
                literal: "Summit-to approach following-as, air-temperature steadily went-down.",
              },
              {
                jp: "技術の発展と共に、私たちの生活はますます便利になっている。",
                markup:
                  "{技術|ぎじゅつ}の{発展|はってん}と{共|とも}に、{私|わたし}たちの{生活|せいかつ}はますます{便利|べんり}になっている。",
                en: "Along with the advancement of technology, our lives are becoming more and more convenient.",
                literal: "Technology-of development together-with, our lives increasingly convenient becoming-are.",
              },
            ],
          },
        ],
      },
      {
        id: "ippouda-one-way-trend",
        heading: "3. Unstoppable One-Way Trends: 〜一方だ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When something moves **relentlessly in one single direction** with no sign of turning back—'just keeps getting more and more…'—snap **`一方だ`** (`いっぽうだ`, literally 'one direction only') right onto a **dictionary-form change verb** (`増える`, `減る`, `悪くなる`, `高くなる`, `忙しくなる`)!",
              "Watch its classic flavor: **`〜一方だ`** is **especially famous for worrying or unstoppable trends**—rising prices (`物価は上がる一方だ` 'Prices just keep climbing'), shrinking free time (`仕事は忙しくなる一方だ` 'Work just keeps getting busier and busier'), or declining energy (`体力が落ちる一方だ`). You *can* occasionally see it with positive momentum (`人気は高まる一方だ` 'Their popularity just keeps soaring'), as long as the verb clearly describes a **continuous directional trend**—never a one-time action like `食べる一方だ`!",
            ],
          },
          {
            type: "examples",
            title: "One-Way Momentum With 〜一方だ",
            items: [
              {
                jp: "最近は食料品の値段が上がる一方で、家計が大変だ。",
                markup:
                  "{最近|さいきん}は{食料品|しょくりょうひん}の{値段|ねだん}が{上|あ}がる{一方|いっぽう}で、{家計|かけい}が{大変|たいへん}だ。",
                en: "Lately grocery prices just keep going up and up, making the household budget tough.",
                literal: "Recently groceries-of price rises one-way-and, household-budget tough-is.",
              },
              {
                jp: "あのカフェはSNSで話題になってから、お客さんが増える一方だ。",
                markup: "あのカフェはSNSで{話題|わだい}になってから、お{客|きゃく}さんが{増|ふ}える{一方|いっぽう}だ。",
                en: "Ever since that café went viral on social media, its customers just keep increasing.",
                literal: "That café SNS-on hot-topic became-since, customers increase one-direction-is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Why Directional Verbs Love 〜ていく / 〜てくる Here",
            body: "Notice how naturally 〜につれて and 〜にしたがって pair with 〜ていく ('gradually moving forward') and 〜てくる ('gradually emerging up to now')—like 涼しくなってきた or 下がっていった. They paint the change like a smooth time-lapse video!",
          },
        ],
      },
      {
        id: "rooftop-sunset-scene",
        heading: "4. Story Time: Sunset Breezes & Unstoppable Trends",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Join Leo and Mika on the Atre Kichijōji rooftop terrace at sunset, watching Tokyo's skyline glow while **`ば〜ほど`**, **`につれて`**, **`にしたがって`**, **`と共に`**, and **`一方だ`** flow naturally through their evening chat.",
              "Notice how cleanly each pattern picks its own lane: **`暑くなる一方だ`** and **`増える一方だ`** dramatize unstoppable one-way trends (Tokyo summer heat and Leo's ever-growing stack of unread manga); **`日が沈むにつれて`** captures the soft, natural shift of evening air; **`慣れるにしたがって`** traces steady skill growth; **`時間の経過と共に`** adds a reflective, essay-worthy touch; and **`話せば話すほど`** celebrates proportional joy. Once you feel those five distinct flavors, N3 trend questions become a breeze!",
              "Before you step onto the rooftop terrace, tuck away one super-helpful JLPT N3 distinction between **`〜ば〜ほど`** and **`〜につれて / 〜にしたがって`**. Use **`〜ば〜ほど`** when you want to emphasize **intensity or comparison**—often expressing a personal opinion, preference, or general truth (`部屋は広ければ広いほどいい` — 'The bigger the room, the better', `見れば見るほど不思議だ` — 'The more I look at it, the stranger it is'). Use **`〜につれて`** and **`〜にしたがって`**, on the other hand, when tracing an **actual real-world shift unfolding over time** (`時間がたつにつれて`, `駅に近づくにしたがって`, `高齢化が進むにつれて`). And whenever you spot **`〜一方だ`** at the end of a news headline or essay sentence, picture a one-way arrow pointing straight up or straight down with no U-turn in sight!",
              "Finally, keep **`〜と共に`**'s helpful flexibility in mind: while **`につれて`** and **`にしたがって`** focus specifically on gradual change, **`と共に`** can connect *either* parallel shifts (`年をとると共に`) *or* warm companionship (`大切な人と共に歩む` — 'walk forward together with someone precious'). Recognizing both uses immediately unlocks both N3 essays and heartfelt speeches—and pairs naturally with **`〜ば〜ほど`** and **`〜一方だ`** whenever you want to describe how life, language, or Tokyo itself keeps evolving around you. Notice too how **`にしたがって`** doubles as 'following rules or directions' (`案内板にしたがって進む`), making it one of the highest-value multi-purpose patterns on the entire N3 exam and in real-world Tokyo signage!",
            ],
          },
          {
            type: "scene",
            title: "Tokyo Heat vs. Evening Breeze",
            location: "Atre Kichijōji Rooftop Terrace · 6:30 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ふう、今年の夏は本当に暑くなる一方だね……。でも、日が沈むにつれて、屋上の風が気持ちよくなってきた！",
                markup:
                  "ふう、{今年|ことし}の{夏|なつ}は{本当|ほんとう}に{暑|あつ}くなる{一方|いっぽう}だね……。でも、{日|ひ}が{沈|しず}むにつれて、{屋上|おくじょう}の{風|かぜ}が{気持|きも}ちよくなってきた！",
                en: "Whew, this summer really just keeps getting hotter and hotter… Though as the sun goes down, the rooftop breeze has gotten so pleasant!",
              },
              {
                speaker: "Mika",
                jp: "本当だね！ほら、街の明かりも暗くなるにしたがってきれいに見えてくるよ。",
                markup:
                  "{本当|ほんとう}だね！ほら、{街|まち}の{明|あ}かりも{暗|くら}くなるにしたがってきれいに{見|み}えてくるよ。",
                en: "Seriously! Look, as it gets darker, the city lights come into view so beautifully too.",
              },
              {
                speaker: "Leo",
                jp: "吉祥寺って、住めば住むほど好きになる町だよね。駅周辺も便利だし、公園も近いし。",
                markup:
                  "{吉祥寺|きちじょうじ}って、{住|す}めば{住|す}むほど{好|す}きになる{町|まち}だよね。{駅周辺|えきしゅうへん}も{便利|べんり}だし、{公園|こうえん}も{近|ちか}いし。",
                en: "Kichijōji really is a town you love more and more the longer you live here. Around the station is convenient, and the park is close too.",
              },
            ],
            punchline: "A five-degree drop in evening breeze instantly forgives a thirty-five-degree Tokyo afternoon.",
          },
          {
            type: "scene",
            title: "The Unstoppable Manga Stack",
            location: "Rooftop Bench · 6:45 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "そういえば、日本語の勉強はどう？最初は大変そうだったけど、最近すごく自然になってきたよね。",
                markup:
                  "そういえば、{日本語|にほんご}の{勉強|べんきょう}はどう？{最初|さいしょ}は{大変|たいへん}そうだったけど、{最近|さいきん}すごく{自然|しぜん}になってきたよね。",
                en: "By the way, how's Japanese study going? It looked rough at first, though lately you've gotten super natural!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！日本の生活に慣れるにしたがって、聞き取れる言葉が増えてきたんだ。しかも、話せば話すほど楽しくなるよ！",
                markup:
                  "ありがとう！{日本|にほん}の{生活|せいかつ}に{慣|な}れるにしたがって、{聞|き}き{取|と}れる{言葉|ことば}が{増|ふ}えてきたんだ。しかも、{話|はな}せば{話|はな}すほど{楽|たの}しくなるよ！",
                en: "Thanks! As I've gotten used to life in Japan, the words I can catch by ear have increased. Plus, the more I speak, the more fun it gets!",
              },
              {
                speaker: "Mika",
                jp: "最高じゃん！……ただ、日本語の上達と共に、レオ君の部屋の積読マンガも増える一方なんでしょ？",
                markup:
                  "{最高|さいこう}じゃん！……ただ、{日本語|にほんご}の{上達|じょうたつ}と{共|とも}に、レオ{君|くん}の{部屋|へや}の{積読|つんどく}マンガも{増|ふ}える{一方|いっぽう}なんでしょ？",
                en: "Awesome! …Though along with your Japanese improving, the stack of unread manga in your room just keeps growing and growing too, right?",
              },
              {
                speaker: "Leo",
                jp: "うっ、鋭すぎる……！でも『本は多ければ多いほど幸せ』って誰かが言ってた気がする！",
                markup:
                  "うっ、{鋭|するど}すぎる……！でも『{本|ほん}は{多|おお}ければ{多|おお}いほど{幸|しあわ}せ』って{誰|だれ}かが{言|い}ってた{気|き}がする！",
                en: "Oof, way too sharp…! Still, I feel like somebody once said 'the more books you have, the happier you are!'",
              },
            ],
            punchline: "Tsundoku (積読 — buying books faster than you read them) is officially a JLPT N3 lifestyle.",
          },
          {
            type: "pitfall",
            title: "Use a Change Verb Before 〜一方だ (Never a Static or One-Off Verb!)",
            wrong: {
              jp: "この店は人気があって、毎日食べる一方だ。",
              markup: "この{店|みせ}は{人気|にんき}があって、{毎日|まいにち}{食|た}べる{一方|いっぽう}だ。",
              literal: "食べる isn't a continuous directional trend.",
            },
            right: {
              jp: "この店は人気があって、お客さんが増える一方だ。",
              markup: "この{店|みせ}は{人気|にんき}があって、お{客|きゃく}さんが{増|ふ}える{一方|いっぽう}だ。",
              en: "This shop is popular, so its customers just keep increasing.",
            },
            explanation:
              "〜一方だ requires a verb of continuous change or movement in one direction (増える, 減る, 上がる, 下がる, 悪くなる, 忙しくなる).",
          },
          {
            type: "pitfall",
            title: "Don't Put Commands or Requests After 〜につれて / 〜にしたがって!",
            wrong: {
              jp: "暗くなるにつれて、気をつけて帰ってください。",
              markup: "{暗|くら}くなるにつれて、{気|き}をつけて{帰|かえ}ってください。",
              literal: "Parallel-change つれて cannot end with a request or command.",
            },
            right: {
              jp: "暗くなるにつれて、道が滑りやすくなってきた。",
              markup: "{暗|くら}くなるにつれて、{道|みち}が{滑|すべ}りやすくなってきた。",
              en: "As it got darker, the road gradually became more slippery.",
            },
            explanation:
              "In parallel-change sentences (につれて・にしたがって・と共に), the second clause must also describe a gradual change—not a command, invitation, or one-time decision.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ば〜ほど",
        reading: "〜ば〜ほど",
        meaning: "the more ~, the more ~",
        note: "住めば住むほど好きになる",
      },
      {
        word: "〜につれて",
        reading: "〜につれて",
        meaning: "as ~ / along with ~ (natural gradual change)",
        note: "V(dict) / change-N + につれて",
      },
      {
        word: "〜にしたがって",
        reading: "〜にしたがって",
        meaning: "as ~ (formal parallel change) / following [rules]",
        note: "暗くなるにしたがって",
      },
      { word: "〜と共に", reading: "〜とともに", meaning: "along with ~ / together with ~", note: "技術の発展と共に" },
      {
        word: "〜一方だ",
        reading: "〜いっぽうだ",
        meaning: "just keeps getting more and more ~ (one-way trend)",
        note: "増える一方だ, 暑くなる一方だ",
      },
      {
        word: "奥が深い",
        reading: "おくがふかい",
        meaning: "deep / profound / rich in nuance",
        note: "日本語は奥が深い",
      },
      { word: "物価", reading: "ぶっか", meaning: "prices of goods / cost of living", note: "物価が上がる一方だ" },
      { word: "上達", reading: "じょうたつ", meaning: "improvement / progress (in a skill)", note: "日本語の上達" },
      {
        word: "積読",
        reading: "つんどく",
        meaning: "buying books and letting them pile up unread",
        note: "Every book lover's favorite Japanese word!",
      },
    ],
    miniChecks: [
      {
        id: "n3-l93-q1",
        prompt: "Complete the proportional pattern: 「この本は読めば（　　）、新しい発見がある。」",
        choices: ["読んだほど", "読むほど", "読んでほど", "読みほど"],
        answerIndex: 1,
        explanation: "〜ば〜ほど repeats the verb in ば-form + dictionary-form + ほど (読めば読むほど).",
      },
      {
        id: "n3-l93-q2",
        prompt: "Which ending best completes 「ネットショッピングが広がるにつれて、〜」?",
        choices: ["宅配便の利用も増えてきた。", "すぐ注文してください。", "昨日靴を買った。", "ぜひ利用しましょう。"],
        answerIndex: 0,
        explanation: "〜につれて links two gradual, parallel changes—never a command or one-off past action.",
      },
      {
        id: "n3-l93-q3",
        prompt: "Choose the natural completion: 「少子化が進み、地方の人口は（　　）。」",
        choices: ["減る一方だ", "減ったとたんだ", "減るついでだ", "減りたてだ"],
        answerIndex: 0,
        explanation: "An ongoing, unstoppable one-way trend ('just keeps decreasing') uses V(dict) + 一方だ.",
      },
      {
        id: "n3-l93-q4",
        prompt: "Which phrase correctly forms 'the simpler, the better' using い-adjective 簡単 / 優しい or 短い?",
        choices: [
          "説明は短ければ短いほど分かりやすい。",
          "説明は短いば短いほど分かりやすい。",
          "説明は短くれば短いほど分かりやすい。",
          "説明は短かったら短いほど分かりやすい。",
        ],
        answerIndex: 0,
        explanation: "い-adjectives form ば by changing い → ければ: 短ければ短いほど ('the shorter, the clearer').",
      },
    ],
    takeaway:
      "Describe every curve and trend at N3: use 〜ば〜ほど for 'the more A, the more B,' 〜につれて / 〜にしたがって / 〜と共に for parallel gradual shifts, and 〜一方だ for unstoppable one-way momentum.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice ば-form for verbs & い-adjectives",
        reason: "Instant ば-form recall makes building 〜ば〜ほど sentences effortless.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N3 change & society nouns",
        reason: "Reinforce 物価, 上達, 発展, and 積読 for news and essay reading.",
      },
    ],
  },

  "hypotheticals-toshitara-saeba": {
    slug: "hypotheticals-toshitara-saeba",
    hook: {
      setting: "Sunday evening · Playing 'What If?' over two steaming siphons at Kissaten Kohaku",
      text: "Kenji-san sets down two amber cups and tosses out a classic coffee-shop thought experiment: '**Suppose** you won a free round-trip ticket to anywhere in Japan (**`どこでも行けるとしたら`**)—where would you fly?' Leo doesn't blink: '**If** I actually won (**`もしも当たったら`**), I'd go to Okinawa—honestly, **as long as** there's a beach and good soba (**`海と美味しいそばさえあれば`**), I'm set! Even a five-minute swim (**`五分さえ`**) would make my year!' Welcome to JLPT N3's sharpest hypothetical & minimum-condition tools: **`としたら・とすれば・とすると`**, **`もしも〜たら`**, **`さえ`**, and **`さえ〜ば`**!",
    },
    sections: [
      {
        id: "toshitara-toshitewa-hypotheticals",
        heading: "1. Thought Experiments & Assumptions: 〜としたら・〜とすれば・〜とすると",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to set up a **pure hypothetical ('supposing that… / assuming that…')**—whether a fun daydream or a logical calculation—attach **`としたら`**, **`とすれば`**, or **`とすると`** to a **plain-form clause** (nouns and な-adjectives take **`だ`**: `もし今が夏休みだとしたら`, `彼が犯人だとすれば`).",
              "All three mean 'assuming/supposing A,' with subtle shades of flavor:\n• **`〜としたら`** is the **warm, conversational star** for imaginative 'what if?' scenarios (`一億円当たったとしたら、何を買う？` 'Suppose you won 100 million yen—what would you buy?').\n• **`〜とすれば / 〜とすると`** feels slightly **more analytical and logical**—great for working out consequences or deductions (`この話が本当だとすれば、計画を見直す必要がある` 'Assuming this story is true, we need to revise the plan', `片道二時間かかるとすると、七時には出ないと間に合わない` 'Assuming it takes two hours each way, we won't make it unless we leave by seven').",
              "Pair any of them with **`もしも〜たら`** ('if by any chance…') to give your hypothetical extra dramatic lift: **`もしもタイムマシンがあったら、江戸時代を見てみたい`** ('If by any chance a time machine existed, I'd love to see the Edo period!').",
            ],
          },
          {
            type: "examples",
            title: "Supposing & Calculating With 〜としたら・〜とすれば・もしも〜たら",
            items: [
              {
                jp: "もう一度大学生に戻れるとしたら、どんなことを勉強してみたいですか。",
                markup:
                  "もう{一度|いちど}{大学生|だいがくせい}に{戻|もど}れるとしたら、どんなことを{勉強|べんきょう}してみたいですか。",
                en: "Suppose you could go back to being a university student once more—what would you want to try studying?",
                literal: "Once-more college-student-to can-return supposing-if, what-kind thing try-studying want?",
              },
              {
                jp: "明日の会議が中止になるとすると、資料の提出は来週でよさそうだ。",
                markup:
                  "{明日|あした}の{会議|かいぎ}が{中止|ちゅうし}になるとすると、{資料|しりょう}の{提出|ていしゅつ}は{来週|らいしゅう}でよさそうだ。",
                en: "Assuming tomorrow's meeting gets canceled, submitting the materials next week should be fine.",
                literal:
                  "Tomorrow-of meeting canceled becomes assuming, materials-of submission next-week-at seems-fine.",
              },
              {
                jp: "もしも一週間自由に休みが取れたら、温泉地でのんびり過ごしたい。",
                markup:
                  "もしも{一週間|いっしゅうかん}{自由|じゆう}に{休|やす}みが{取|と}れたら、{温泉地|おんせんち}でのんびり{過|す}ごしたい。",
                en: "If by any chance I could take a whole week off freely, I'd love to relax at a hot-spring town.",
                literal: "If-by-chance one-week freely break can-take-if, hot-spring-town-at leisurely spend-want.",
              },
            ],
          },
        ],
      },
      {
        id: "sae-even-extreme",
        heading: "2. Spotlighting the Extreme Case: 〜さえ ('Even ~')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before we build 'if only,' meet standalone **`〜さえ`** ('even ~')—the emphatic, slightly sharper N3 cousin of **`〜でも`** and **`〜も`**! **`さえ`** picks out an **extreme, surprising example** to show how intense a situation is: **`忙しすぎて、昼ごはんを食べる時間さえない`** ('I'm so busy I don't even have time to eat lunch!'), **`簡単なひらがなさえ読めなかったのに、今は新聞が読める`** ('I couldn't even read simple hiragana, yet now I can read newspapers!').",
              "Watch how **`さえ`** replaces **`が`** and **`を`** cleanly (`時間がない → 時間さえない`, `名前を忘れた → 名前さえ忘れた`), while stacking right *after* other particles (`家族にさえ言わなかった` 'I didn't even tell my family', `プロでさえ間違える` 'Even pros make mistakes!').",
            ],
          },
          {
            type: "examples",
            title: "Emphatic 'Even' With 〜さえ",
            items: [
              {
                jp: "そのパズルはとても難しくて、大人でさえ解くのに時間がかかった。",
                markup:
                  "そのパズルはとても{難|むずか}しくて、{大人|おとな}でさえ{解|と}くのに{時間|じかん}がかかった。",
                en: "That puzzle was so difficult that even adults took a long time to solve it.",
                literal: "That puzzle very difficult-and, adults-even solve-for time took.",
              },
              {
                jp: "あまりの暑さに、犬さえ日陰から動こうとしない。",
                markup: "あまりの{暑|あつ}さに、{犬|いぬ}さえ{日陰|ひかげ}から{動|うご}こうとしない。",
                en: "Because of the extreme heat, even the dog won't budge from the shade.",
                literal: "Excessive heat-by, dog-even shade-from try-to-move not.",
              },
            ],
          },
        ],
      },
      {
        id: "saeba-only-need-one-thing",
        heading: "3. 'If Only / As Long As': 〜さえ〜ば",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now combine **`さえ`** with a conditional (**`〜ば`** or **`〜たら`**) and watch magic happen: **`〜さえ〜ば`** means **'if only [this one minimum thing] is met, everything else will be totally fine!'**",
              "Look at the three super-clean shapes of **`さえ〜ば`**:\n• **Noun + `さえ` + Verb(`ば`-form)**: **`時間さえあれば、毎日料理するのに`** ('If only I had time, I'd cook every day!'), **`健康でさえあれば、ほかに何もいらない`** ('As long as I'm healthy, I don't need anything else').\n• **Verb(`ます`-stem) + `さえすれば`**: **`毎日十分練習しさえすれば、必ず上達する`** ('As long as you just practice ten minutes a day, you'll definitely improve!').\n• **Adjective (`く / で`) + `さえあれば`**: **`安くて美味しくさえあれば、店が狭くても気にしない`** ('As long as it's cheap and tasty, I don't mind if the shop is tiny!').",
              "Think of **`さえ〜ば`** as the **minimalist's deal-maker**: it strips away ten minor worries and points a laser beam at the ONE condition that actually matters!",
            ],
          },
          {
            type: "examples",
            title: "One Minimum Condition With 〜さえ〜ば",
            items: [
              {
                jp: "スマホさえあれば、初めての街でも迷わずに歩ける。",
                markup: "スマホさえあれば、{初|はじ}めての{街|まち}でも{迷|まよ}わずに{歩|ある}ける。",
                en: "As long as I have my smartphone, I can walk around even an unfamiliar town without getting lost.",
                literal: "Smartphone-only exists-if, first-time town-even without-getting-lost can-walk.",
              },
              {
                jp: "説明書をよく読みさえすれば、誰でも簡単に組み立てられます。",
                markup:
                  "{説明書|せつめいしょ}をよく{読|よ}みさえすれば、{誰|だれ}でも{簡単|かんたん}に{組|く}み{立|た}てられます。",
                en: "As long as you simply read the instruction manual carefully, anyone can assemble it easily.",
                literal: "Manual well read-only-do-if, anyone easily can-assemble.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Verb + さえすれば Formula",
            body: "To plug an action verb into さえ〜ば, use the ます-stem + さえすれば: 読めば → 読みさえすれば ('if you just read'), 話せば → 話しさえすれば ('if you just speak'), 練習すれば → 練習しさえすれば ('if you just practice')!",
          },
        ],
      },
      {
        id: "free-ticket-scene",
        heading: "4. Story Time: The Free-Ticket Game at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pull up a stool at Kissaten Kohaku as Kenji-san, Mika, and Leo play 'What If You Won a Free Ticket?'—putting **`としたら`**, **`とすれば`**, **`もしも〜たら`**, standalone **`さえ`**, and **`さえ〜ば`** to work over siphon coffee.",
              "Notice how each hypothetical tool keeps the conversation sparkling and clear: Kenji-san opens the daydream with **`行けるとしたら`**; Leo jumps in with **`もしも当たったら`** and his minimalist wish **`海とそばさえあれば`**; Mika turns analytical with **`二泊三日だとすれば`** ('assuming it's a three-day, two-night trip…') and **`天気がよくさえあれば`**; and Kenji-san lands the punchline with standalone **`さえ`** ('Even I would drop everything and fly there!'). That's real N3 fluency in action!",
              "Keep one subtle nuance in mind as you enjoy their coffee-shop game: notice how **`〜としたら`** and **`〜とすれば`** are completely comfortable with **wildly unlikely or purely imaginary premises** (`もしも空を飛べるとしたら`, `自分が猫だとしたら`), whereas everyday `〜たら` often refers to ordinary real-world plans (`駅に着いたら電話して`). Meanwhile, **`〜さえ〜ば`** is one of the warmest, most reassuring patterns in spoken Japanese—whether you're comforting a friend (`元気でさえあれば大丈夫だよ` — 'As long as you're healthy, everything will be okay') or simplifying a daunting project (`基本さえ押さえれば簡単だよ` — 'As long as you nail the basics, it's easy!'). Pair it with standalone **`〜さえ`** for dramatic emphasis and you've got the entire N3 hypothetical toolkit locked down!",
              "Watch one quick form detail on negative **`〜さえ〜ば`** too: just change the conditional verb into negative **`〜なければ`**—like Mika's **`雨さえ降らなければ`** ('As long as it doesn't rain!') or **`遅刻さえしなければ`** ('As long as you just don't show up late!'). One clean negative flip doubles the expressive power of **`さえ〜ば`** overnight—letting you express both simple wishes and practical minimum conditions in any conversation, essay, or JLPT N3 reading passage, while **`もしも〜たら`** and **`〜としたら`** keep every 'what if?' daydream crisp, vivid, and unmistakable from start to finish!",
            ],
          },
          {
            type: "scene",
            title: "Where Would You Fly Tomorrow?",
            location: "Kissaten Kohaku · Sunday 7:15 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "ねえ二人とも、日本中どこでも行ける無料の航空券が当たったとしたら、どこへ行く？",
                markup:
                  "ねえ{二人|ふたり}とも、{日本中|にほんじゅう}どこでも{行|い}ける{無料|むりょう}の{航空券|こうくうけん}が{当|あ}たったとしたら、どこへ{行|い}く？",
                en: "Hey you two—suppose you won a free plane ticket to anywhere in Japan. Where would you go?",
              },
              {
                speaker: "Leo",
                jp: "もしも当たったら、迷わず沖縄です！青い海と美味しい沖縄そばさえあれば、ほかには何もいりません！",
                markup:
                  "もしも{当|あ}たったら、{迷|まよ}わず{沖縄|おきなわ}です！{青|あお}い{海|うみ}と{美味|おい}しい{沖縄|おきなわ}そばさえあれば、ほかには{何|なに}もいりません！",
                en: "If by any chance I won, Okinawa without hesitation! As long as there's blue ocean and delicious Okinawa soba, I don't need anything else!",
              },
              {
                speaker: "Mika",
                jp: "いいなあ！私は金沢かな。二泊三日だとすれば、兼六園と市場をゆっくり回れるよね。雨さえ降らなければ、一日中歩いていたいな。",
                markup:
                  "いいなあ！{私|わたし}は{金沢|かなざわ}かな。{二泊三日|にはくみっか}だとすれば、{兼六園|けんろくえん}と{市場|いちば}をゆっくり{回|まわ}れるよね。{雨|あめ}さえ{降|ふ}らなければ、{一日中|いちにちじゅう}{歩|ある}いていたいな。",
                en: "Sounds awesome! I'd pick Kanazawa, I think. Assuming it's three days and two nights, you could leisurely tour Kenroku-en and the market, right? As long as it doesn't rain, I'd want to walk around all day.",
              },
            ],
            punchline:
              "Two cups of coffee and zero plane tickets later, half of Japan was already mapped out on napkins.",
          },
          {
            type: "scene",
            title: "Even Kenji-san Wants In",
            location: "Kissaten Kohaku Counter · 7:25 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さんはどうですか？もしも一週間お店を休めるとしたら、どこへ行ってみたいですか。",
                markup:
                  "{健司|けんじ}さんはどうですか？もしも{一週間|いっしゅうかん}お{店|みせ}を{休|やす}めるとしたら、どこへ{行|い}ってみたいですか。",
                en: "What about you, Kenji-san? Suppose you could close the shop for a week—where would you want to go?",
              },
              {
                speaker: "Kenji-san",
                jp: "そうだね……美味しいコーヒー豆と静かな温泉さえあれば、私でさえ店を閉めて飛んでいくかもしれないよ。",
                markup:
                  "そうだね……{美味|おい}しいコーヒー{豆|まめ}と{静|しず}かな{温泉|おんせん}さえあれば、{私|わたし}でさえ{店|みせ}を{閉|し}めて{飛|と}んでいくかもしれないよ。",
                en: "Let's see… as long as there are great coffee beans and a quiet hot spring, even I might close up shop and fly off.",
              },
              {
                speaker: "Mika",
                jp: "えっ、健司さんが休むなんて！でも、スマホで予約しさえすればすぐ行けますよ。たまには息抜きしてくださいね！",
                markup:
                  "えっ、{健司|けんじ}さんが{休|やす}むなんて！でも、スマホで{予約|よやく}しさえすればすぐ{行|い}けますよ。たまには{息抜|いきぬ}きしてくださいね！",
                en: "Whoa, Kenji-san taking a vacation?! Still, as long as you just book it on your phone, you can go right away. Please take a breather once in a while!",
              },
            ],
            punchline: "Mochi curled up on the counter stool, silently voting for 'anywhere with a sunny windowsill.'",
          },
          {
            type: "pitfall",
            title: "Don't Forget だ After Nouns & な-Adjectives Before としたら / とすれば!",
            wrong: {
              jp: "明日が休みとしたら、映画を見に行きたい。",
              markup: "{明日|あした}が{休|やす}みとしたら、{映画|えいが}を{見|み}に{行|い}きたい。",
              literal: "Nouns and な-adjectives need だ before としたら / とすれば.",
            },
            right: {
              jp: "明日が休みだとしたら、映画を見に行きたい。",
              markup: "{明日|あした}が{休|やす}みだとしたら、{映画|えいが}を{見|み}に{行|い}きたい。",
              en: "Suppose tomorrow were a day off—I'd want to go see a movie.",
            },
            explanation:
              "Because としたら / とすれば / とすると quote a hypothetical proposition with と, nouns and な-adjectives keep だ (休みだとしたら, 暇だとすれば).",
          },
          {
            type: "pitfall",
            title: "Don't Put が or を Right Before さえ!",
            wrong: {
              jp: "お金がさえあれば、何でも買えるわけではない。",
              markup: "お{金|かね}がさえあれば、{何|なん}でも{買|か}えるわけではない。",
              literal: "さえ replaces が and を directly instead of stacking after them.",
            },
            right: {
              jp: "お金さえあれば、何でも買えるわけではない。",
              markup: "お{金|かね}さえあれば、{何|なん}でも{買|か}えるわけではない。",
              en: "It's not that you can buy anything just as long as you have money.",
            },
            explanation:
              "Drop が and を directly before さえ (お金さえあれば, 名前さえ忘れた). Other particles like で, に, and から stay in place (プロでさえ, 家族にさえ).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜としたら",
        reading: "〜としたら",
        meaning: "supposing ~ / if we assume ~ (imaginative)",
        note: "Plain clause (N/な-adj+だ) + としたら",
      },
      {
        word: "〜とすれば／とすると",
        reading: "〜とすれば／とすると",
        meaning: "assuming ~ (analytical/logical deduction)",
        note: "二泊三日だとすれば",
      },
      {
        word: "もしも〜たら",
        reading: "もしも〜たら",
        meaning: "if by any chance ~ (emphatic hypothetical)",
        note: "もしも当たったら",
      },
      {
        word: "〜さえ",
        reading: "〜さえ",
        meaning: "even ~ (emphatic extreme example)",
        note: "Replaces が/を; stacks after で/に (プロでさえ)",
      },
      {
        word: "〜さえ〜ば",
        reading: "〜さえ〜ば",
        meaning: "if only ~ / as long as ~ (single minimum condition)",
        note: "Nさえあれば / Vます-stem + さえすれば",
      },
      { word: "航空券", reading: "こうくうけん", meaning: "airplane ticket / flight ticket", note: "無料の航空券" },
      {
        word: "二泊三日",
        reading: "にはくみっか",
        meaning: "two nights and three days (trip length)",
        note: "Classic travel phrasing",
      },
      {
        word: "息抜き",
        reading: "いきぬき",
        meaning: "taking a breather / relaxing break",
        note: "息抜きをする = take a breather",
      },
      {
        word: "組み立てる",
        reading: "くみたてる",
        meaning: "to assemble / put together",
        note: "Ichidan verb; furniture, kits, plans",
      },
    ],
    miniChecks: [
      {
        id: "n3-l94-q1",
        prompt: "Choose the natural completion: 「毎日少しずつ練習し（　　）、きっと話せるようになるよ。」",
        choices: ["さえすれば", "としたら", "につれて", "た結果"],
        answerIndex: 0,
        explanation: "V(ます-stem) + さえすれば expresses 'as long as you just do [action].'",
      },
      {
        id: "n3-l94-q2",
        prompt: "Which sentence correctly attaches a noun to 〜としたら?",
        choices: [
          "あなたが社長としたら、どう判断しますか。",
          "あなたが社長だとしたら、どう判断しますか。",
          "あなたが社長のとしたら、どう判断しますか。",
          "あなたが社長なとしたら、どう判断しますか。",
        ],
        answerIndex: 1,
        explanation: "Nouns and な-adjectives take だ right before としたら / とすれば / とすると (社長だとしたら).",
      },
      {
        id: "n3-l94-q3",
        prompt: "What does さえ mean in 「忙しすぎて、水を飲む時間さえない」?",
        choices: ["Only water", "Not even time to drink water", "As long as I drink water", "Every time I drink water"],
        answerIndex: 1,
        explanation: "Standalone さえ spotlights an extreme case: 'so busy I don't even have time to drink water.'",
      },
      {
        id: "n3-l94-q4",
        prompt: "Pick the grammatically correct sentence with さえ:",
        choices: [
          "健康がさえあれば、元気に働ける。",
          "健康をさえあれば、元気に働ける。",
          "健康さえあれば、元気に働ける。",
          "健康のさえあれば、元気に働ける。",
        ],
        answerIndex: 2,
        explanation: "さえ replaces が and を directly: 健康さえあれば ('as long as you have your health').",
      },
    ],
    takeaway:
      "Frame crisp N3 thought experiments with 〜としたら / 〜とすれば / 〜とすると and もしも〜たら, highlight surprising extremes with standalone 〜さえ, and state the single condition that makes everything work with 〜さえ〜ば (and Vます-stem + さえすれば).",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice ば-form & たら-form conditionals",
        reason: "Quick conditional conjugation makes さえ〜ば and もしも〜たら feel second nature.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Analyze hypothetical clauses with としたら & さえ〜ば",
        reason: "Inspect how plain clauses and particles attach cleanly before hypothetical markers.",
      },
    ],
  },
};
