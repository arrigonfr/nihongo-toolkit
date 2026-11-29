// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "rules-and-prerequisites-n3": {
    slug: "rules-and-prerequisites-n3",
    hook: {
      setting:
        "7:20 p.m. · Entryway of a retro neighborhood sentō (public bathhouse) in Kichijōji, complete with a painted Mount Fuji mural inside",
      text: "Visiting his first traditional Japanese public bathhouse (*sentō*) with Kenji-san turns the tiled wall into a live JLPT N3 grammar gallery! Every posted notice ends in crisp written **`〜こと`** ('Do not bring towels into the tub' — `タオルを湯船に入れないこと`), Kenji-san explains the established house custom with **`〜ことになっている`** and reassures nervous Leo with **`そんなに緊張することはないよ`** ('There's no need to be so nervous!'), and reminds him of the #1 ironclad bathhouse prerequisite: you **must wash first** before stepping into the hot tub (**`体を洗ってからでないと入れない`**)! Let's master all four N3 rule and prerequisite tools today.",
    },
    sections: [
      {
        id: "written-rules-koto-and-kotoninaru",
        heading: "Posted Notices (〜こと) & Established Customs (〜ことになっている)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You already met **`〜ことになっている`** in N4 for official policies (`靴を脱ぐことになっている`). At JLPT N3, you also encounter its **ultra-crisp written cousin on signs, syllabi, and office memos**: ending a rule directly with **`V(dictionary / ない) + こと`**!",
              "• **`教室では日本語で話すこと`** ('Speak in Japanese in the classroom.')\n• **`ゴミは必ず分別して捨てること`** ('Be sure to sort and throw away garbage.')\n• **`湯船にタオルを入れないこと`** ('Do not put towels into the bathtub.')\n• **`廊下を走らないこと`** ('Do not run in the hallway.')",
              "Notice the unmistakable register of sentence-final **`〜こと`**: it is strictly **written, institutional, or top-down** (school rules, bathhouse posters, exam regulations, office manuals). You would never walk up to Mika and say `明日早く来ること!`—that sounds like a printed notice board! Yet spotting it immediately unlocks half the posted signs in Tokyo.",
              "Meanwhile, **`〜ことになっている`** continues to shine in spoken Japanese whenever you explain *established customs, company rules, or scheduled arrangements* to someone—and even doubles for **'is supposed to / according to plan'** (`来月、新しい駅ビルが開くことになっている` — 'The new station building is slated to open next month').",
            ],
          },
          {
            type: "examples",
            title: "Posted Rules (〜こと) & Established Customs (〜ことになっている)",
            items: [
              {
                jp: "図書館の本は、二週間以内に返すこと。",
                markup: "{図書館|としょかん}の{本|ほん}は、{二週間以内|にしゅうかんいない}に{返|かえ}すこと。",
                en: "Library books must be returned within two weeks.",
                literal: "Library books, 2-weeks-within return-rule.",
                note: "Crisp written rule ending (V-dict / V-ない + こと).",
              },
              {
                jp: "日本の銭湯では、湯船に入る前に体を洗うことになっています。",
                markup:
                  "{日本|にほん}の{銭湯|せんとう}では、{湯船|ゆぶね}に{入|はい}る{前|まえ}に{体|からだ}を{洗|あら}うことになっています。",
                en: "At Japanese public baths, the custom is to wash your body before entering the tub.",
                literal: "Japan's sentō-at, tub enter-before body wash-custom-is.",
              },
              {
                jp: "危険ですから、このドアには触らないこと。",
                markup: "{危険|きけん}ですから、このドアには{触|さわ}らないこと。",
                en: "Because it is dangerous, do not touch this door.",
                literal: "Dangerous-because, this door-to touch-not-rule.",
              },
            ],
          },
        ],
      },
      {
        id: "no-need-koto-wa-nai",
        heading: "Warm Reassurance: V(dictionary) + ことはない ('There's No Need To...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When a friend is stressing out over a small mistake or worrying about bringing an expensive gift, **`V(dictionary) + ことはない`** (polite: **`ことはありません`**) is one of Japanese's warmest, most reassuring N3 phrases: **'There is no need to ~ / You don't need to go so far as to ~!'**",
              "• **`そんなに心配することはないよ`** ('There's no need to worry so much!')\n• **`ちょっとしたミスだから、落ち込むことはありませんよ`** ('It's just a tiny mistake, so there's no need to feel down!')\n• **`電車で行けるから、わざわざタクシーに乗ることはないよ`** ('We can go by train, so there's no need to go out of your way to take a taxi!').",
              "Compare **`〜ことはない`** with N4's **`〜必要はない`**! Both mean 'no need to,' yet **`必要はない`** sounds calm, neutral, and slightly formal (`お支払いの必要はありません`), whereas **`ことはない`** feels **warm, reassuring, and conversational**—especially when comforting a friend (`謝ることはないよ` — 'You don't need to apologize!').",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Confuse V(dict) + ことはない ('No Need To') With V(た) + ことはない ('Never Experienced')!",
            wrong: {
              jp: "そんなに心配したことはないよ！（trying to reassure a friend right now）",
              markup: "そんなに{心配|しんぱい}したことはないよ！（trying to reassure a friend right now）",
              literal: "Means 'I have never worried that much in my life!' instead of 'No need to worry!'",
            },
            right: {
              jp: "そんなに心配することはないよ！",
              markup: "そんなに{心配|しんぱい}することはないよ！",
              en: "There's no need to worry that much!",
            },
            explanation:
              "V(dictionary) + ことはない = 'no need to ~.' V(た-form) + ことはない = 'have never experienced ~.' One verb tense changes the entire meaning!",
          },
        ],
      },
      {
        id: "urgent-naito-and-prerequisites",
        heading: "Urgent 'Gotta!' (〜ないと) & Strict Prerequisites (〜てからでないと)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "1. **`V(ない-form) + と`** = **Breezy, urgent 'Gotta ~! / Must ~!'**: Remember `〜ないといけません` from Lesson 37? In real spoken Japanese, people constantly chop off `いけません` and end right on **`ないと！`**: **`あ、もう七時だ！そろそろ行かないと！`** ('Oh, it's already seven! I've gotta go soon!'), **`明日までに終わらせないと！`** ('I gotta finish this by tomorrow!').",
              "2. **`V(て-form) + からでないと + [Negative]`** (or **`〜てからでなければ`**) = **Strict prerequisite: 'Unless you do A FIRST, you CANNOT do B!'** Look at how crystal-clear and forceful that prerequisite is:\n   • **`体を洗ってからでないと、湯船に入れません`** ('Unless you wash your body first, you cannot enter the bathtub!')\n   • **`部長の許可をもらってからでないと、始められません`** ('Unless we get Buchō's approval first, we can't begin.')\n   • **`実際に食べてみてからでないと、おいしいかどうかわかりません`** ('Unless you actually try eating it first, you can't know whether it's delicious!').\n   Notice the ironclad rule: **`〜てからでないと` ALWAYS ends with a NEGATIVE predicate** (`入れない`, `できない`, `わからない`, `始められない`)!",
            ],
          },
          {
            type: "examples",
            title: "Reassurance (ことはない), Urgent ないと & Prerequisites (てからでないと)",
            items: [
              {
                jp: "まだ十分時間があるから、そんなに急ぐことはないよ。",
                markup: "まだ{十分|じゅうぶん}{時間|じかん}があるから、そんなに{急|いそ}ぐことはないよ。",
                en: "We still have plenty of time, so there's no need to rush so much!",
                literal: "Still enough time exists-because, that-much hurry-need-not.",
              },
              {
                jp: "パスポートを確認してからでないと、手続きはできません。",
                markup: "パスポートを{確認|かくにん}してからでないと、{手続|てつづ}きはできません。",
                en: "Unless we verify your passport first, we cannot process the paperwork.",
                literal: "Passport verifying-after-not-if, procedure cannot-do.",
                note: "Always ends in a negative verb (できません, わからない, 入れない)!",
              },
              {
                jp: "あっ、もう終電の時間だ！急いで駅へ行かないと！",
                markup: "あっ、もう{終電|しゅうでん}の{時間|じかん}だ！{急|いそ}いで{駅|えき}へ{行|い}かないと！",
                en: "Oh, it's already time for the last train! I gotta hurry to the station!",
                literal: "Oh, already last-train time! Hurrying station-to go-not-if!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Rules, Reassurance & Prerequisites",
            body: "• **Posted written rule**: `V(dict / ない) + こと` (`走らないこと`)\n• **Established custom/rule**: `〜ことになっている`\n• **Warm 'no need to'**: `V(dict) + ことはない` (`心配することはないよ`)\n• **Urgent spoken 'gotta'**: `Vない + と！` (`早く行かないと！`)\n• **Strict prerequisite**: `Vて + からでないと + [Negative]` (`洗ってからでないと入れない`)",
          },
        ],
      },
      {
        id: "first-sento-visit-scene",
        heading: "Leo's First Neighborhood Sentō Adventure",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Grab a small cotton towel and a cold bottle of fruit milk as Kenji-san guides Leo through Kichijōji's beloved retro bathhouse—showing `こと`, `ことになっている`, `ことはない`, `ないと`, and `てからでないと` in total harmony. Notice how reading the tiled wall signs calmly turns Leo's first-timer nerves into pure relaxation!",
              "Keep one extra everyday detail in mind as you step into the changing room: **`〜てからでないと`** also has a slightly more formal written twin, **`〜てからでなければ`** (`許可を得てからでなければ入れません` — 'Unless you obtain permission first, you cannot enter'). Whether you hear breezy spoken `洗ってからでないと入れない` at a neighborhood sentō or read formal `確認してからでなければ手続きできない` at city hall, both lock down the exact same ironclad 'Step A first, or Step B is impossible!' prerequisite.",
            ],
          },
          {
            type: "scene",
            title: "Reading the Sentō Rules Together",
            location: "Kichijōji Retro Sentō · Changing Room Entrance",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、日本の銭湯は初めてなので、マナーを間違えたらどうしようと少し緊張しています……",
                markup:
                  "{健司|けんじ}さん、{日本|にほん}の{銭湯|せんとう}は{初|はじ}めてなので、マナーを{間違|まちが}えたらどうしようと{少|すこ}し{緊張|きんちょう}しています……",
                en: "Kenji-san, it's my first Japanese public bath, so I'm a little nervous wondering what if I mess up the etiquette…",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、そんなに緊張することはないよ！大事なルールは壁に書いてある通り、二つだけさ。",
                markup:
                  "はは、そんなに{緊張|きんちょう}することはないよ！{大事|だいじ}なルールは{壁|かべ}に{書|か}いてある{通|とお}り、{二|ふた}つだけさ。",
                en: "Haha, there's no need to be so nervous! As written on the wall, there are only two important rules.",
              },
              {
                speaker: "Leo (reading the sign)",
                jp: "えっと、『一、体をよく洗ってから湯船に入ること。二、タオルを湯船に入れないこと』ですね！",
                markup:
                  "えっと、『{一|いち}、{体|からだ}をよく{洗|あら}ってから{湯船|ゆぶね}に{入|はい}ること。{二|に}、タオルを{湯船|ゆぶね}に{入|い}れないこと』ですね！",
                en: "Let's see: '1. Wash your body thoroughly before entering the tub. 2. Do not put towels in the tub,' right!",
              },
              {
                speaker: "Kenji-san",
                jp: "その通り！まずしっかりかけ湯をして体を洗ってからでないと、お湯に入れないことになっているんだ。さあ、ゆっくり温まろう！",
                markup:
                  "その{通|とお}り！まずしっかりかけ{湯|ゆ}をして{体|からだ}を{洗|あら}ってからでないと、お{湯|ゆ}に{入|はい}れないことになっているんだ。さあ、ゆっくり{温|あたた}まろう！",
                en: "Spot on! The custom is that unless you rinse off and wash your body thoroughly first, you can't get into the hot water. Come on, let's warm up nicely!",
              },
            ],
            punchline:
              "Under a giant blue painted Mount Fuji mural, Leo soaked for fifteen blissful minutes—officially a sentō convert.",
          },
          {
            type: "scene",
            title: "Cold Fruit Milk After the Bath",
            location: "Sentō Lobby · Retro Milk Vending Machine",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、お風呂上がりの冷たいフルーツ牛乳、最高ですね！疲れが一気に吹き飛びました！",
                markup:
                  "うわあ、お{風呂上|ふろあ}がりの{冷|つめ}たいフルーツ{牛乳|ぎゅうにゅう}、{最高|さいこう}ですね！{疲|つか}れが{一気|いっき}に{吹|ふ}き{飛|と}びました！",
                en: "Whoa, cold fruit milk right after the bath is the absolute best! My fatigue vanished in one shot!",
              },
              {
                speaker: "Kenji-san",
                jp: "だろう？ここは毎週火曜日が定休日だから、来る前に確認してからでないと閉まっていることがあるよ。",
                markup:
                  "だろう？ここは{毎週火曜日|まいしゅうかようび}が{定休日|ていきゅうび}だから、{来|く}る{前|まえ}に{確認|かくにん}してからでないと{閉|し}まっていることがあるよ。",
                en: "Right? Regular closed day here is every Tuesday, so unless you check before coming, there are times it'll be closed.",
              },
              {
                speaker: "Leo",
                jp: "覚えておきます！あ、もう九時だ！明日の準備があるから、そろそろ帰らないと！",
                markup:
                  "{覚|おぼ}えておきます！あ、もう{九時|くじ}だ！{明日|あした}の{準備|じゅんび}があるから、そろそろ{帰|かえ}らないと！",
                en: "I'll remember that! Oh, it's already nine! I have prep for tomorrow, so I gotta head home soon!",
              },
            ],
            punchline:
              "Warm shoulders, cold fruit milk, and four crystal-clear N3 rule patterns—the perfect Kichijōji evening.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "V(dict/ない) + こと",
        reading: "〜こと",
        meaning: "must do / must not do (written rules)",
        note: "Seen on posted signs, school rules, and exams",
      },
      {
        word: "〜ことはない",
        reading: "〜ことはない",
        meaning: "there is no need to ~ (reassuring)",
        note: "V(dictionary) + ことはない (vs. Vた = never experienced)",
      },
      {
        word: "〜ないと",
        reading: "〜ないと",
        meaning: "gotta ~, must ~ (spoken urgent shortcut)",
        note: "Short for 〜ないといけない",
      },
      {
        word: "〜てからでないと",
        reading: "〜てからでないと",
        meaning: "unless you do ~ first, you cannot...",
        note: "Always ends in a negative verb",
      },
      {
        word: "銭湯",
        reading: "せんとう",
        meaning: "traditional neighborhood public bathhouse",
        note: "Famous for tiled Mount Fuji murals and post-bath milk!",
      },
      { word: "湯船", reading: "ゆぶね", meaning: "bathtub, soaking tub", note: "湯 (hot water) + 船 (boat/tub)" },
      { word: "分別する", reading: "ぶんべつする", meaning: "to sort (garbage/recycling)", note: "ゴミを分別する" },
      {
        word: "落ち込む",
        reading: "おちこむ",
        meaning: "to feel down, get depressed",
        note: "そんなに落ち込むことはないよ",
      },
      { word: "許可", reading: "きょか", meaning: "permission, approval", note: "許可をもらう = get permission" },
      {
        word: "吹き飛ぶ",
        reading: "ふきとぶ",
        meaning: "to blow away, vanish completely",
        note: "疲れが吹き飛ぶ = fatigue vanishes!",
      },
    ],
    miniChecks: [
      {
        id: "l79-check-tekara-denaito",
        prompt:
          "Which sentence correctly expresses a strict prerequisite: 'Unless you read the instructions first, you cannot use this machine'?",
        choices: [
          "説明書を読んでからでないと、この機械は使えます。",
          "説明書を読んでからでないと、この機械は使えません。",
          "説明書を読むからでないと、この機械は使えません。",
          "説明書を読んだからでないと、この機械は使えません。",
        ],
        answerIndex: 1,
        explanation: "Use V(て-form) + からでないと followed ALWAYS by a negative verb: 読んでからでないと使えません.",
      },
      {
        id: "l79-check-kotowanai",
        prompt:
          "Your friend made a tiny typo and is panicking. How do you warmly reassure them 'There's no need to worry so much!'?",
        choices: [
          "そんなに心配したことはないよ！",
          "そんなに心配することはないよ！",
          "そんなに心配しないこと！",
          "そんなに心配してからでないと！",
        ],
        answerIndex: 1,
        explanation:
          "V(dictionary) + ことはない means 'there is no need to ~' (while Vた + ことはない means 'never experienced').",
      },
      {
        id: "l79-check-written-koto",
        prompt:
          "Where would you naturally see the sentence 教室の中で食べないこと ('Do not eat inside the classroom')?",
        choices: [
          "Said softly to a boss over coffee",
          "Posted as a written rule on a classroom wall or handbook",
          "Used to wish a friend good luck",
          "Used to report yesterday's weather",
        ],
        answerIndex: 1,
        explanation:
          "Sentence-final V(dict/ない) + こと is specifically for posted written rules, manuals, and regulations.",
      },
      {
        id: "l79-check-naito",
        prompt: "Leo checks his watch and mutters あっ、もう八時だ！早く出かけないと！ What does ないと express here?",
        choices: [
          "There is no need to leave early.",
          "Urgent 'I've gotta leave early!' (short for 出かけないといけない).",
          "He never leaves early.",
          "He is forbidding someone from leaving.",
        ],
        answerIndex: 1,
        explanation: "Spoken sentence-final ないと is the natural, urgent shorthand for ないといけない ('I gotta ~!').",
      },
    ],
    takeaway:
      "Read and navigate Japanese rules with N3 clarity: recognize written V(dict/ない) + こと on posted notices, explain established customs with 〜ことになっている, reassure worried friends warmly with V(dict) + ことはない, voice urgent 'gotta!' reminders with 〜ないと, and state strict prerequisites with Vて + からでないと + [Negative] (or formal 〜てからでなければ) so every sentō visit, civic form, and workplace rule in Japan clicks instantly for you every single day across Tokyo.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ことはない vs. たことはない",
        reason: "Inspect real N3 sentences using prerequisites and posted rules.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Explore bathhouse & daily civic vocabulary",
        reason: "Check readings for 銭湯, 湯船, 分別, 許可, and 落ち込む.",
      },
    ],
  },

  "no-choice-no-point-n3": {
    slug: "no-choice-no-point-n3",
    hook: {
      setting:
        "11:48 p.m. · Empty platform of Mitaka Station after Leo just watched the last local train's red taillights disappear into the night",
      text: "The last train is gone, taxis are lined up thirty people deep, and Leo has an 8:00 a.m. presentation tomorrow! Three unmistakable N3 crisis phrases fire off in his head all at once: 'Sitting here sighing **is pointless**!' (**`ため息をついても始まらない`**), 'This **is no time** to be relaxing!' (**`のんびりしている場合じゃない`**), and 'I have **no choice but** to walk home!' (**`歩いて帰るしかない`**). Today we master the complete N3 urgency and resignation toolkit: **`しかない`**, **`ている場合じゃない`**, and **`ても始まらない / てもしょうがない`**!",
    },
    sections: [
      {
        id: "only-option-shika-nai",
        heading: "The Only Option Left: V(dictionary) + しかない ('Have No Choice But To')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 46, you saw `現金しか使えません` ('only cash'). Now snap **`しかない`** (polite: **`しかありません`**) onto a **plain dictionary verb**, and **`V(dictionary) + しかない`** means **'There is nothing left to do EXCEPT V / I have no choice but to V!'**",
              "• **`終電を逃したから、歩いて帰るしかない`** ('I missed the last train, so I have no choice but to walk home!')\n• **`もう時間がないから、今ある資料で発表するしかありません`** ('There's no time left, so we have no choice but to present with the slides we have.')\n• **`ここまで来たら、最後まで頑張るしかない！`** ('Having come this far, all we can do is give it our all to the end!').",
              "Notice the emotional energy of **`〜しかない`**: sometimes it's weary resignation (`歩くしかないか…` — 'I guess I just have to walk…'), and sometimes it's **fired-up determination** (`やるしかない！` — 'Let's just do it—no other way!'). Either way, it's one of the most natural, high-frequency phrases in real Japanese!",
            ],
          },
          {
            type: "examples",
            title: "Resignation & Determination With 〜しかない",
            items: [
              {
                jp: "傘を持っていないから、雨がやむまで待つしかないね。",
                markup: "{傘|かさ}を{持|も}っていないから、{雨|あめ}がやむまで{待|ま}つしかないね。",
                en: "We don't have umbrellas, so we have no choice but to wait until the rain stops.",
                literal: "Umbrella have-not-because, rain stops-until wait-only-exists.",
              },
              {
                jp: "エレベーターが故障しているから、階段で上がるしかありません。",
                markup: "エレベーターが{故障|こしょう}しているから、{階段|かいだん}で{上|あ}がるしかありません。",
                en: "The elevator is out of order, so we have no choice but to go up by the stairs.",
                literal: "Elevator broken-is-because, stairs-by go-up-only-exists.",
              },
              {
                jp: "もう迷っていても仕方ない。やってみるしかない！",
                markup: "もう{迷|まよ}っていても{仕方|しかた}ない。やってみるしかない！",
                en: "There's no point hesitating anymore. We just have to give it a try!",
                literal: "Anymore hesitating-no-point. Try-doing-only-exists!",
              },
            ],
          },
        ],
      },
      {
        id: "wrong-moment-baai-janai",
        heading: "No Time For That!: 〜ている場合じゃない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an urgent deadline, exam, or crisis hits and someone is casually scrolling on their phone or taking a nap, Japanese calls it out cleanly with **`Vている + 場合じゃない`** (polite: **`場合ではありません`**; also works with nouns: **`冗談を言っている場合じゃない`** / **`ゲームの場合じゃない`**) = **'This is NO time to be doing V!'**",
              "• **`明日テストなんだから、マンガを読んでいる場合じゃないよ！`** ('The test is tomorrow, so this is no time to be reading manga!')\n• **`もうすぐ締切だから、のんびりコーヒーを飲んでいる場合ではない`** ('The deadline is right around the corner, so this is no time to be leisurely drinking coffee!')\n• **`電車が止まった！慌てている場合じゃない、別のルートを探そう`** ('The train stopped! No time to panic—let's find another route!').",
              "Notice how vivid and urgent **`〜ている場合じゃない`** feels! It doesn't mean the activity is permanently bad—just that **RIGHT NOW** is absolutely the wrong moment for it!",
            ],
          },
          {
            type: "pitfall",
            title: "Use Dictionary Form Before しかない — And ている Before 場合じゃない!",
            wrong: {
              jp: "歩いて帰ってしかない。今は遊ぶ場合じゃない。",
              markup: "{歩|ある}いて{帰|かえ}ってしかない。{今|いま}は{遊|あそ}ぶ{場合|ばあい}じゃない。",
              literal: "て-form cannot go before しかない, and 場合じゃない naturally pairs with ongoing ている.",
            },
            right: {
              jp: "歩いて帰るしかない。今は遊んでいる場合じゃない。",
              markup: "{歩|ある}いて{帰|かえ}るしかない。{今|いま}は{遊|あそ}んでいる{場合|ばあい}じゃない。",
              en: "I have no choice but to walk home. This is no time to be playing around.",
            },
            explanation:
              "Use plain dictionary form before しかない (帰るしかない), and Vている before 場合じゃない (遊んでいる場合じゃない).",
          },
        ],
      },
      {
        id: "futile-effort-temo-hajimaranai",
        heading: "No Point Doing That: 〜ても始まらない & 〜てもしょうがない / しかたがない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet the two sibling ways Japanese says **'Even if you do V, it's pointless / it won't help!'**—both built cleanly on the **`ても`-form** (voiced `でも`!):",
              "1. **`Vて + も始まらない (はじまらない)`** = **'It won't solve anything / won't get anything started!'** (pragmatic push to move forward!):\n   • **`終わったことを後悔しても始まらないよ`** ('Regretting what's already over won't solve anything!')\n   • **`ここで文句を言っても始まらないから、早く片づけよう`** ('Complaining here won't get us anywhere, so let's clean up quickly!').\n2. **`Vて + もしょうがない`** (spoken) / **`Vて + もしかたがない`** (slightly more formal) = **'There's no use / it can't be helped / it's pointless!'**:\n   • **`今さら心配してもしょうがないよ`** ('There's no use worrying about it now!')\n   • **`そんなことを考えてもしかたがない`** ('There's no point thinking about things like that.').",
              "Compare the tiny flavor difference: **`ても始まらない`** actively nudges you to *stop wasting time and take action instead*, while **`てもしょうがない / しかたがない`** accepts with a warm shrug that worrying won't change reality!",
            ],
          },
          {
            type: "examples",
            title: "Shrugging Off Futile Worry With ても始まらない & てもしょうがない",
            items: [
              {
                jp: "失敗したことをいつまでも後悔しても始まらないよ。",
                markup: "{失敗|しっぱい}したことをいつまでも{後悔|こうかい}しても{始|はじ}まらないよ。",
                en: "Regretting a mistake forever won't solve anything!",
                literal: "Failed-thing forever regretting-even begins-not.",
              },
              {
                jp: "天気のことは心配してもしょうがないから、室内で楽しもう！",
                markup:
                  "{天気|てんき}のことは{心配|しんぱい}してもしょうがないから、{室内|しつない}で{楽|たの}しもう！",
                en: "There's no use worrying about the weather, so let's have fun indoors!",
                literal: "Weather's matter worrying-even no-way-because, indoors let's-enjoy!",
              },
              {
                jp: "締切まであと一時間しかないよ！おしゃべりしている場合じゃない！",
                markup:
                  "{締切|しめきり}まであと{一時間|いちじかん}しかないよ！おしゃべりしている{場合|ばあい}じゃない！",
                en: "There's only one hour left until the deadline! This is no time to be chatting!",
                literal: "Deadline-until remaining 1-hour-only! Chatting-occasion-isn't!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Urgency & Pragmatic Grit — Three N3 Champions",
            body: "• **Only choice left**: `V(dict) + しかない` (`歩くしかない`, `やるしかない！`)\n• **Wrong moment**: `Vている + 場合じゃない` (`休んでいる場合じゃない！`)\n• **Pointless to do**: `Vても + 始まらない` (won't solve it) / `Vても + しょうがない・しかたがない` (no use)",
          },
        ],
      },
      {
        id: "missed-last-train-adventure",
        heading: "Missing the Last Train From Mitaka Station",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk home under the midnight streetlights with Leo and Sato-san after working late—hearing `しかない`, `ている場合じゃない`, `ても始まらない`, and `てもしょうがない` turn a missed last train into a surprisingly fun late-night pep talk.",
              "Notice how these three N3 expressions form a **complete three-step crisis-recovery sequence** that you will hear in real Japanese offices, dramas, and sports locker rooms every single week! Step 1: snap out of pointless worry with **`後悔しても始まらない`** ('Regretting won't solve anything!') or **`心配してもしょうがない`** ('There's no use worrying!'). Step 2: cut out distractions with **`のんびりしている場合じゃない`** ('This is no time to be taking it easy!'). Step 3: commit to the only path forward with **`やるしかない！`** ('All we can do is go for it!').",
              "Also keep an ear out for the slightly more formal written cousin of `しかない`, **`ほかない`** (`待つほかない` — 'no alternative but to wait'), which we'll revisit at N2—and remember that **`しかない`** can also pair with nouns (`あと十分しかない` — 'only ten minutes left!'), making it one of the hardest-working expressions in your entire N3 toolkit!",
            ],
          },
          {
            type: "scene",
            title: "Watching the Last Train Pull Away",
            location: "Mitaka Station · Platform 4 · 11:48 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あっ……行っちゃった！終電を逃しちゃったよ！どうしよう、明日の朝八時から会議なのに！",
                markup:
                  "あっ……{行|い}っちゃった！{終電|しゅうでん}を{逃|のが}しちゃったよ！どうしよう、{明日|あした}の{朝八時|あさはちじ}から{会議|かいぎ}なのに！",
                en: "Oh… it left! We missed the last train! What do we do—we have an 8:00 a.m. meeting tomorrow!",
              },
              {
                speaker: "Sato-san",
                jp: "うわあ、タクシー乗り場もすごい行列ですね。ここで落ち込んでいても始まらないから、吉祥寺まで歩いて帰るしかありませんね！",
                markup:
                  "うわあ、タクシー{乗|の}り{場|ば}もすごい{行列|ぎょうれつ}ですね。ここで{落|お}ち{込|こ}んでいても{始|はじ}まらないから、{吉祥寺|きちじょうじ}まで{歩|ある}いて{帰|かえ}るしかありませんね！",
                en: "Whoa, the taxi stand has a massive line too. Standing around moping won't get us anywhere, so we have no choice but to walk home to Kichijōji!",
              },
              {
                speaker: "Leo",
                jp: "たしかに！三鷹から吉祥寺なら二十分ぐらいだもんね。文句を言ってもしょうがないし、夜の散歩だと思って歩こう！",
                markup:
                  "たしかに！{三鷹|みたか}から{吉祥寺|きちじょうじ}なら{二十分|にじゅっぷん}ぐらいだもんね。{文句|もんく}を{言|い}ってもしょうがないし、{夜|よる}の{散歩|さんぽ}だと{思|おも}って{歩|ある}こう！",
                en: "True! From Mitaka to Kichijōji is only about twenty minutes anyway. There's no use complaining, so let's treat it like a night stroll and walk!",
              },
              {
                speaker: "Sato-san",
                jp: "そうそう！あ、途中でラーメン屋が開いてる……いや、今は寄り道している場合じゃないですね！早く帰って寝ましょう！",
                markup:
                  "そうそう！あ、{途中|とちゅう}でラーメン{屋|や}が{開|あ}いてる……いや、{今|いま}は{寄|よ}り{道|みち}している{場合|ばあい}じゃないですね！{早|はや}く{帰|かえ}って{寝|ね}ましょう！",
                en: "Exactly! Oh, a ramen shop is open along the way… no, this is no time to be making detours! Let's get home quickly and sleep!",
              },
            ],
            punchline:
              "Both resisted the midnight ramen siren song, reached Kichijōji in eighteen minutes flat, and still showed up sharp at 7:55 a.m.",
          },
          {
            type: "scene",
            title: "Pre-Exam Pep Talk at Kissaten Kohaku",
            location: "Kissaten Kohaku · Next Saturday Afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "来月はいよいよN3の模擬テストかあ。まだ漢字が全部覚えられてないよ……",
                markup:
                  "{来月|らいげつ}はいよいよN3の{模擬|もぎ}テストかあ。まだ{漢字|かんじ}が{全部|ぜんぶ}{覚|おぼ}えられてないよ……",
                en: "Next month is finally the N3 mock test, huh. I still haven't memorized all the kanji…",
              },
              {
                speaker: "Mika",
                jp: "焦ってもしょうがないよ！まだ四週間もあるんだから、毎日コツコツ進めるしかないよ。",
                markup:
                  "{焦|あせ}ってもしょうがないよ！まだ{四週間|よんしゅうかん}もあるんだから、{毎日|まいにち}コツコツ{進|すす}めるしかないよ。",
                en: "There's no use panicking! You still have four whole weeks, so all you can do is push forward steadily every day.",
              },
              {
                speaker: "Leo",
                jp: "うん！悩んでいる場合じゃないね。よし、今日からまたやるしかない！",
                markup: "うん！{悩|なや}んでいる{場合|ばあい}じゃないね。よし、{今日|きょう}からまたやるしかない！",
                en: "Yeah! No time to sit around worrying. Alright, starting today I just have to go for it!",
              },
            ],
            punchline: "Nothing beats a crisp やるしかない！ when it's time to turn worry into forward motion.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜しかない",
        reading: "〜しかない",
        meaning: "have no choice but to ~, all one can do is ~",
        note: "V(dictionary) + しかない (polite: しかありません)",
      },
      {
        word: "〜ている場合じゃない",
        reading: "〜ているばあいじゃない",
        meaning: "this is no time to be ~ing!",
        note: "Polite: 〜ている場合ではありません",
      },
      {
        word: "〜ても始まらない",
        reading: "〜てもはじまらない",
        meaning: "even if you ~, it won't solve anything",
        note: "Pragmatic nudge to stop wasting time",
      },
      {
        word: "〜てもしょうがない / しかたがない",
        reading: "〜てもしょうがない",
        meaning: "there's no use ~ing, it's pointless to ~",
        note: "しょうがない is spoken; しかたがない is slightly more formal",
      },
      {
        word: "後悔する",
        reading: "こうかいする",
        meaning: "to regret",
        note: "後悔しても始まらない = regretting won't help",
      },
      {
        word: "文句を言う",
        reading: "もんくをいう",
        meaning: "to complain, grumble",
        note: "文句を言ってもしょうがない",
      },
      {
        word: "寄り道する",
        reading: "よりみちする",
        meaning: "to make a detour, stop off on the way",
        note: "寄り道している場合じゃない",
      },
      {
        word: "故障する",
        reading: "こしょうする",
        meaning: "to break down, be out of order (machine)",
        note: "エレベーターが故障している",
      },
      {
        word: "今さら",
        reading: "いまさら",
        meaning: "at this late stage, now (too late)",
        note: "Pairs constantly with てもしょうがない!",
      },
      { word: "悩む", reading: "なやむ", meaning: "to worry, agonize over", note: "悩んでいる場合じゃない" },
    ],
    miniChecks: [
      {
        id: "l80-check-shikanai",
        prompt: "You missed the last bus and must walk home. Which sentence uses しかない correctly?",
        choices: ["歩いて帰ってしかない。", "歩いて帰るしかない。", "歩いて帰ったしかない。", "歩いて帰りしかない。"],
        answerIndex: 1,
        explanation: "しかない attaches directly to the plain dictionary form: 歩いて帰るしかない.",
      },
      {
        id: "l80-check-baaijanai",
        prompt:
          "Your report is due in thirty minutes and your coworker is calmly playing a phone game. Which phrase fits best?",
        choices: [
          "今はゲームをしている場合じゃないよ！",
          "今はゲームをするしかないよ！",
          "今はゲームをしてからでないと！",
          "今はゲームをすることはないよ！",
        ],
        answerIndex: 0,
        explanation: "Vている + 場合じゃない calls out doing the wrong activity at an urgent moment!",
      },
      {
        id: "l80-check-hajimaranai",
        prompt: "Which sentence means 'Sitting around worrying won't solve anything'?",
        choices: [
          "心配しても始まらないよ。",
          "心配する始まらないよ。",
          "心配したも始まらないよ。",
          "心配しなくても始まらないよ。",
        ],
        answerIndex: 0,
        explanation: "Use V(て-form) + も始まらない: 心配しても始まらないよ.",
      },
      {
        id: "l80-check-shouganai",
        prompt: "What does 今さら急いでもしょうがないよ mean?",
        choices: [
          "We have no choice but to hurry right now.",
          "There's no use hurrying at this late stage.",
          "This is no time to be hurrying.",
          "Unless we hurry, we won't make it.",
        ],
        answerIndex: 1,
        explanation: "今さら ('at this late stage') + Vてもしょうがない means 'There's no point / no use doing V now.'",
      },
    ],
    takeaway:
      "Handle deadlines and unexpected hiccups with crisp N3 grit: use V(dict) + しかない when only one option remains, Vている + 場合じゃない to call out the wrong activity at an urgent moment, and Vても始まらない / Vてもしょうがない (しかたがない) to shake off pointless worry and move forward—forming a complete three-step Japanese crisis-recovery sequence that turns missed trains, tight deadlines, and pre-exam jitters into decisive, natural N3 momentum whenever life throws you a late-night curveball—keeping plain dictionary form before しかない, ongoing ている before 場合じゃない, and て-form + も before 始まらない and しょうがない so your pragmatic N3 Japanese always lands with authentic punch whenever you face deadlines, late trains, or big study goals in Japan with calm confidence, steady resolve, and zero wasted worry every single day across Tokyo.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect しかない, 場合じゃない & ても始まらない",
        reason: "See how urgency and resignation patterns frame real N3 dialogue.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 everyday verbs & expressions",
        reason: "Practice 後悔する, 文句, 故障する, 寄り道, and 悩む.",
      },
    ],
  },

  "it-doesnt-matter-and-tesumu": {
    slug: "it-doesnt-matter-and-tesumu",
    hook: {
      setting:
        "2:40 p.m. · Kissaten Kohaku, where Leo just splashed two drops of iced coffee onto Kenji-san's vintage laminated menu",
      text: "Leo freezes in horror over two tiny coffee drops on the menu—until Kenji-san chuckles warmly, wipes it clean with a cloth, and says, 'It's totally fine, I **don't mind**!' (**`気にしなくても構わないよ`**). Phew—Leo **got away with** just an apology (**`謝って済んだ`**) and **didn't even have to** buy a new menu (**`買わずに済んだ`**)! Then Kenji-san slides over a new Ethiopian pour-over saying gently, '**Go ahead and try** a sip!' (**`飲んでごらん`**)—and reminds Leo to put a coaster underneath **so it doesn't stain** (**`汚れてはいけないから`**). Four wonderfully warm, practical N3 tools in one café afternoon!",
    },
    sections: [
      {
        id: "dont-mind-temo-kamawanai",
        heading: "I Don't Mind / It's Totally Fine: 〜ても構わない (かまわない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You already know N5's **`〜てもいいです`** ('You may ~ / It's okay if ~'). At JLPT N3, upgrade to its slightly more mature, reassuring sibling: **`〜ても構わない`** (polite: **`〜ても構いません`** — literally 'even if you do ~, I don't mind at all!')!",
              "• **Verbs**: `て`-form + **`も構いません`** → **`ここで写真を撮っても構いませんか`** ('Would you mind if I take a photo here?'), **`今日は早く帰っても構いませんよ`** ('I don't mind if you head home early today!').\n• **Negative**: **`〜なくても構わない`** → **`ネクタイはしなくても構いません`** ('It's totally fine if you don't wear a tie!').\n• **Adjectives & Nouns**: **`安くても構わない`** ('I don't mind if it's cheap'), **`雨でも構いません`** ('Even if it's rain, I don't mind!').",
              "Notice the subtle tone: **`〜てもいいです`** feels like granting official permission ('You may go'), whereas **`〜ても構いません`** expresses relaxed personal flexibility ('*I* genuinely don't mind—either way is fine by me!').",
            ],
          },
          {
            type: "examples",
            title: "Relaxed Permission & Flexibility With 〜ても構わない",
            items: [
              {
                jp: "すみません、窓を少し開けても構いませんか。",
                markup: "すみません、{窓|まど}を{少|すこ}し{開|あ}けても{構|かま}いませんか。",
                en: "Excuse me, do you mind if I open the window a little?",
                literal: "Excuse-me, window a-bit opening-even mind-not-?",
              },
              {
                jp: "明日はカジュアルな服装でも構いませんよ。",
                markup: "{明日|あした}はカジュアルな{服装|ふくそう}でも{構|かま}いませんよ。",
                en: "Casual clothes are totally fine tomorrow!",
                literal: "Tomorrow casual attire-even mind-not-hey.",
              },
              {
                jp: "急ぎではないので、返事は来週になっても構いません。",
                markup: "{急|いそ}ぎではないので、{返事|へんじ}は{来週|らいしゅう}になっても{構|かま}いません。",
                en: "It's not urgent, so I don't mind if your reply comes next week.",
                literal: "Urgent isn't-because, reply next-week becoming-even mind-not.",
              },
            ],
          },
        ],
      },
      {
        id: "get-away-lightly-te-sumu",
        heading: "Resolved Lightly / Escaping Without: 〜て済む & 〜ずに済む",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet one of JLPT N3's most idiomatic, satisfying verbs: **`済む (すむ)`** ('to finish / be settled / get by with'). Paired with **`て`-form** or **`ずに` / `ないで`**, it expresses **relief that a problem was resolved lightly—far cheaper or easier than feared!**",
              "1. **`Vて / [Noun] で + 済む`** = **'get away with just ~ / be resolved with only ~'**:\n   • **`転んだけど、軽いけがで済んでよかった！`** ('I fell, yet thank goodness I got away with just a minor scratch!')\n   • **`謝って済む問題じゃないよ`** ('This isn't a problem that gets settled just by apologizing!').\n   • **`修理は三千円で済みました`** ('The repair was settled for just 3,000 yen!').\n2. **`Vずに / Vないで + 済む`** = **'get by WITHOUT having to do V!'**:\n   • **`傘を借りたので、濡れずに済みました`** ('Because I borrowed an umbrella, I managed without getting wet!')\n   • **`友人が手伝ってくれたので、残業せずに済みました`** ('Because my friend helped me, I avoided having to work overtime!').",
              "Notice that **`〜て済む`** and **`〜ずに済む`** practically breathe a sigh of relief: *'Whew—that could have been way worse, yet it was settled cleanly!'*",
            ],
          },
          {
            type: "pitfall",
            title: "Use てごらん ONLY to Friends, Kids, or Juniors — NEVER to Your Boss!",
            wrong: {
              jp: "部長、こちらの資料を読んでごらん！",
              markup: "{部長|ぶちょう}、こちらの{資料|しりょう}を{読|よ}んでごらん！",
              literal: "Speaking down affectionately to your boss like a five-year-old!",
            },
            right: {
              jp: "部長、こちらの資料をご覧になっていただけますか。（To a friend/junior: これ食べてごらん！）",
              markup:
                "{部長|ぶちょう}、こちらの{資料|しりょう}をご{覧|らん}になっていただけますか。（To a friend/junior: これ{食|た}べてごらん！）",
              en: "Buchō, could you kindly look over this document? (To a friend/junior: Try eating this!)",
            },
            explanation:
              "〜てごらん (short for 〜てごらんなさい) is a warm, gentle 'go ahead and try ~' used strictly downward (parents, teachers, elders like Kenji-san) or affectionately to close friends.",
          },
        ],
      },
      {
        id: "te-goran-and-precaution",
        heading: "Gentle 'Go Ahead & Try' (〜てごらん) & Precautions (〜てはいけないから)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out today's warm N3 quartet with two compact everyday expressions:\n1. **`V(て-form) + ごらん`** (literally 'try doing V and look'): A super warm, affectionate way to say **'Go ahead and try ~!'**—used by parents, teachers, mentors like Kenji-san (`飲んでごらん` — 'Go ahead and try a sip!'), and close friends (`ほら、窓の外を見てごらん！` — 'Hey, look outside the window!').\n2. **`Vてはいけないから` / `Vては困るから`** = **'Just in case ~ happens (which would be bad), let's take a precaution!'**:\n   • **`電車に遅れてはいけないから、十分早く家を出よう`** ('We mustn't be late for the train, so let's leave home ten minutes early!')\n   • **`風邪をひいてはいけないから、暖かいコートを着ていきなさい`** ('You mustn't catch a cold, so wear a warm coat!')\n   • **`忘れてはいけないから、メモしておきます`** ('Just so I don't forget, I'll jot it down!').",
            ],
          },
          {
            type: "examples",
            title: "Relief (て済む / ずに済む), Gentle てごらん & Precautions (てはいけないから)",
            items: [
              {
                jp: "新しいパソコンを買わずに済んで、本当によかったです。",
                markup: "{新|あたら}しいパソコンを{買|か}わずに{済|す}んで、{本当|ほんとう}によかったです。",
                en: "I'm so glad I got by without having to buy a new computer!",
                literal: "New PC buying-without getting-settled, truly was-good.",
              },
              {
                jp: "ほら、この焼き立てのクッキー、食べてごらん！",
                markup: "ほら、この{焼|や}き{立|た}てのクッキー、{食|た}べてごらん！",
                en: "Here, go ahead and try this freshly baked cookie!",
                literal: "Look, this freshly-baked cookie eat-and-look!",
              },
              {
                jp: "大事な書類を忘れてはいけないから、今夜のうちにかばんに入れておこう。",
                markup:
                  "{大事|だいじ}な{書類|しょるい}を{忘|わす}れてはいけないから、{今夜|こんや}のうちにかばんに{入|い}れておこう。",
                en: "I mustn't forget the important documents, so let's put them in my bag tonight.",
                literal: "Important documents forget-must-not-because, tonight-during bag-in put-ahead.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Warm, Practical N3 Tools",
            body: "• **Don't mind / fine either way**: `〜ても構わない` / `〜なくても構わない`\n• **Resolved lightly / avoided**: `〜て済む` (`謝って済んだ`) / `〜ずに済む` (`買わずに済んだ`)\n• **Warm 'try it' (downward/friends)**: `Vて + ごらん` (`飲んでごらん`)\n• **Precaution**: `Vてはいけないから` ('lest ~ happen, let's...')",
          },
        ],
      },
      {
        id: "coffee-spill-at-kohaku",
        heading: "Two Drops of Coffee & One Gentle Tasting at Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pull up a counter stool at Kissaten Kohaku right after Leo's tiny iced-coffee splash—and hear `ても構わない`, `て済む / ずに済む`, `てごらん`, and `てはいけないから` weave together into effortless, warm neighborhood Japanese.",
              "Pay special attention to how **`〜て済む`** and **`〜ずに済む`** also work cleanly in negative sentences when something is *too serious* to brush off lightly—like **`「ごめん」と謝っただけでは済まないよ`** ('This won't be settled just by saying sorry!'). In everyday life, though, you'll use the positive past form **`〜て済んでよかった`** / **`〜ずに済んでよかった`** ('Thank goodness it was settled lightly / without having to ~!') constantly for small mishaps, repairs, and narrow escapes!",
              "And notice how **`〜ても構いませんか`** ('Would you mind if I ~?') adds a lovely, mature polish to polite requests compared to N5's `〜てもいいですか`—while **`〜てはいけないから`** (`遅れてはいけないから` / `忘れてはいけないから`) explains your thoughtful precautions with crystal clarity!",
            ],
          },
          {
            type: "scene",
            title: "The Vintage Menu Splash",
            location: "Kissaten Kohaku · Counter Seats · 2:40 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あっ、すみません健司さん！メニューにアイスコーヒーを二滴こぼしちゃいました！すぐ弁償します！",
                markup:
                  "あっ、すみません{健司|けんじ}さん！メニューにアイスコーヒーを{二滴|にてき}こぼしちゃいました！すぐ{弁償|べんしょう}します！",
                en: "Oh, I'm sorry Kenji-san! I spilled two drops of iced coffee on the menu! I'll pay to replace it right away!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、慌てなくても構わないよ！ラミネート加工してあるから、ちょっと拭けばすぐきれいになるさ。",
                markup:
                  "はは、{慌|あわ}てなくても{構|かま}わないよ！ラミネート{加工|かこう}してあるから、ちょっと{拭|ふ}けばすぐきれいになるさ。",
                en: "Haha, I don't mind at all—no need to panic! It's laminated, so one quick wipe and it'll be spotless right away.",
              },
              {
                speaker: "Leo",
                jp: "ふぅ、作り直さずに済んで本当によかったです！次からテーブルを汚してはいけないから、コースターをしっかり使いますね。",
                markup:
                  "ふぅ、{作|つく}り{直|なお}さずに{済|す}んで{本当|ほんとう}によかったです！{次|つぎ}からテーブルを{汚|よご}してはいけないから、コースターをしっかり{使|つか}いますね。",
                en: "Phew, I'm so glad we got by without having to remake it! From next time, so I don't stain the table, I'll properly use a coaster.",
              },
              {
                speaker: "Kenji-san",
                jp: "よしよし。あ、ちょうど新しい豆を淹れたんだ。よかったら一口飲んでごらん！",
                markup:
                  "よしよし。あ、ちょうど{新|あたら}しい{豆|まめ}を{淹|い}れたんだ。よかったら{一口|ひとくち}{飲|の}んでごらん！",
                en: "There, there. Oh, I just brewed some new beans. If you'd like, go ahead and try a sip!",
              },
            ],
            punchline: "Leo took a careful sip—over a coaster—and immediately broke into a huge grin.",
          },
          {
            type: "scene",
            title: "Relaxed Weekend Plans With Mika",
            location: "Kissaten Kohaku · Ten Minutes Later",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえレオ、明日の待ち合わせ、九時って言ったけど九時半でもいい？少し寝坊しそうで……",
                markup:
                  "ねえレオ、{明日|あした}の{待|ま}ち{合|あ}わせ、{九時|くじ}って{言|い}ったけど{九時半|くじはん}でもいい？{少|すこ}し{寝坊|ねぼう}しそうで……",
                en: "Hey Leo, we said 9:00 for tomorrow's meetup, but is 9:30 okay? I feel like I might oversleep a bit…",
              },
              {
                speaker: "Leo",
                jp: "ぜんぜん構わないよ！十時になっても構わないし、ゆっくり準備しておいで。",
                markup:
                  "ぜんぜん{構|かま}わないよ！{十時|じゅうじ}になっても{構|かま}わないし、ゆっくり{準備|じゅんび}しておいで。",
                en: "I don't mind at all! Even if it becomes ten I don't mind, so take your time getting ready.",
              },
              {
                speaker: "Mika",
                jp: "ありがとう！おかげで早起きせずに済むよ！でも、電車に乗り遅れてはいけないから、目覚ましは二つかけておくね。",
                markup:
                  "ありがとう！おかげで{早起|はやお}きせずに{済|す}むよ！でも、{電車|でんしゃ}に{乗|の}り{遅|おく}れてはいけないから、{目覚|めざ}ましは{二|ふた}つかけておくね。",
                en: "Thanks! Thanks to you I get by without waking up early! Still, so I don't miss the train, I'll set two alarms ahead of time.",
              },
            ],
            punchline: "Zero ruined menus, zero stress, and four warm N3 expressions ready for real Tokyo friendships.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ても構わない",
        reading: "〜てもかまわない",
        meaning: "I don't mind if ~, it's totally fine if ~",
        note: "Polite: 〜ても構いません",
      },
      {
        word: "〜て済む / 〜ずに済む",
        reading: "〜てすむ / 〜ずにすむ",
        meaning: "be settled with just ~ / get by without ~ing",
        note: "Expresses relief that a problem ended lightly",
      },
      {
        word: "〜てごらん",
        reading: "〜てごらん",
        meaning: "go ahead and try ~ (warm, downward/friends)",
        note: "NEVER use to bosses or strangers!",
      },
      {
        word: "〜てはいけないから",
        reading: "〜てはいけないから",
        meaning: "so that ~ doesn't happen (precaution)",
        note: "忘れてはいけないからメモしておく",
      },
      {
        word: "弁償する",
        reading: "べんしょうする",
        meaning: "to pay for damages, compensate",
        note: "すぐ弁償します = I'll pay to replace it right away",
      },
      { word: "拭く", reading: "ふく", meaning: "to wipe", note: "Godan く → 拭いて / 拭けば" },
      {
        word: "服装",
        reading: "ふくそう",
        meaning: "attire, clothing, outfit",
        note: "カジュアルな服装 = casual attire",
      },
      {
        word: "けが",
        reading: "けが",
        meaning: "injury, scratch",
        note: "軽いけがで済んだ = got away with just a minor injury",
      },
      { word: "乗り遅れる", reading: "のりおくれる", meaning: "to miss (a train/bus/plane)", note: "電車に乗り遅れる" },
      { word: "目覚まし", reading: "めざまし", meaning: "alarm clock", note: "目覚ましをかける = set an alarm" },
    ],
    miniChecks: [
      {
        id: "l81-check-kamawanai",
        prompt:
          "A guest asks whether they need to bring a formal jacket. How do you politely say 'It's totally fine even if you don't bring one (持ってくる)'?",
        choices: [
          "持ってこなくても構いませんよ。",
          "持ってこなくて構いませんよ。",
          "持ってこないでも構いませんよ。",
          "持ってくるも構いませんよ。",
        ],
        answerIndex: 0,
        explanation: "Negative flexibility uses V(なくても) + 構いません: 持ってこなくても構いませんよ.",
      },
      {
        id: "l81-check-tesumu",
        prompt:
          "You dropped your laptop, yet it only needed a cheap screen protector replacement—you didn't have to buy a new laptop! Which sentence fits?",
        choices: [
          "新しいパソコンを買わずに済みました！",
          "新しいパソコンを買ってごらん！",
          "新しいパソコンを買っても構いません！",
          "新しいパソコンを買わずに始まらない！",
        ],
        answerIndex: 0,
        explanation:
          "Getting by without having to do a costly/troublesome action uses Vずに + 済む: 買わずに済みました!",
      },
      {
        id: "l81-check-tegoran",
        prompt: "Who can appropriately say このお菓子、食べてごらん！ ('Go ahead and try this sweet!')?",
        choices: [
          "A new intern speaking to the company CEO",
          "A parent to a child, or an older café mentor like Kenji-san to Leo",
          "A hotel clerk to an arriving VIP guest",
          "A student speaking formally to a university professor",
        ],
        answerIndex: 1,
        explanation:
          "〜てごらん is warm, affectionate, and strictly downward or among close friends—never upward to superiors or guests.",
      },
      {
        id: "l81-check-precaution",
        prompt: "How do you say 'So I don't catch a cold (風邪をひく), I'll wear a scarf'?",
        choices: [
          "風邪をひいてはいけないから、マフラーを巻いていきます。",
          "風邪をひいても構わないから、マフラーを巻いていきます。",
          "風邪をひいて済むから、マフラーを巻いていきます。",
          "風邪をひいてごらんだから、マフラーを巻いていきます。",
        ],
        answerIndex: 0,
        explanation:
          "Taking a precaution lest something bad happen uses Vてはいけないから: 風邪をひいてはいけないから.",
      },
    ],
    takeaway:
      "Soften permission, relief, and care at the N3 level: grant relaxed flexibility with 〜ても構わない, express relief at getting off lightly with 〜て済む / 〜ずに済む, offer warm encouragement to friends or juniors with 〜てごらん, and state thoughtful precautions with 〜てはいけないから—giving your N3 Japanese the warm flexibility, honest relief, and gracious hospitality that make everyday café chats and friendships across Tokyo feel completely effortless—remembering to keep affectionate てごらん strictly for close friends, kids, or juniors, while letting ても構いません and て済む / ずに済む elevate your everyday politeness and relief across Tokyo cafés, offices, and friendships whenever small mishaps, late mornings, or relaxed weekend plans come up in real Japanese conversations with friends, neighbors, coworkers, and Kissaten Kohaku regulars across Tokyo.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect 〜て済む and 〜ても構わない in text",
        reason: "See how N3 relief and permission phrases work inside natural Japanese sentences.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Review everyday accident & hospitality nouns",
        reason: "Practice readings for 弁償, 服装, 乗り遅れる, and 目覚まし.",
      },
    ],
  },

  "without-doing-zuni-irarenai": {
    slug: "without-doing-zuni-irarenai",
    hook: {
      setting:
        "5:35 p.m. · Walking past a steaming, sweet-smelling taiyaki (fish-shaped waffle) stand in Kichijōji's Sunroad Arcade",
      text: "Leo swore he would walk straight past the taiyaki stand **without buying** a single one (**`買わずに`**). Three steps later, warm vanilla-and-red-bean steam hits his face—and because he is **unbearably hungry** (**`お腹がすいてしょうがない`**), he simply **can't help buying** two crisp, piping-hot taiyaki (**`買わずにはいられない`**)! Today we unlock three deliciously expressive N3 patterns: formal/written **`〜ずに`** ('without doing', including irregular **`する → せずに`**), irresistible urges **`〜ずにはいられない`**, and overwhelming feelings **`〜てしょうがない / 〜てしかたがない`**!",
    },
    sections: [
      {
        id: "without-doing-zuni",
        heading: "Polite & Written 'Without Doing': V(ない-stem) + ずに (する → せずに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 29, you learned everyday spoken **`〜ないで`** ('without doing': `朝ご飯を食べないで出かけた`). Now meet its sleek, polished, slightly more formal twin that dominates N3–N1 reading, news, and crisp speech: **`V(ない-stem) + ずに`**!",
              "Formation takes two seconds—just take the **`ない`-form**, chop off **`ない`**, and snap on **`ずに`** (with ONE famous irregular verb!):\n• `食べる` → `食べない` → **`食べずに`** ('without eating')\n• `買う` → `買わない` → **`買わずに`** ('without buying')\n• `見る` → `見ない` → **`見ずに`** ('without looking')\n• `来る` → `来ない (こない)` → **`来ずに (こずに)`** ('without coming')\n• **THE ONE IRREGULAR**: **`する`** does NOT become *shizuni*—it becomes **`せずに`**! (`勉強せずに` — without studying; `心配せずに` — without worrying; `残業せずに済んだ` — got by without overtime!).",
              "Anytime you want your Japanese writing, office emails, or storytelling to sound crisp and mature—and especially right before **`済む`** (`買わずに済んだ`!)—**`〜ずに`** is your go-to upgrade over `〜ないで`!",
            ],
          },
          {
            type: "examples",
            title: "Crisp 'Without Doing' With 〜ずに (And Irregular せずに)",
            items: [
              {
                jp: "今朝は時間がなくて、朝ご飯を食べずに家を出ました。",
                markup:
                  "{今朝|けさ}は{時間|じかん}がなくて、{朝|あさ}ご{飯|はん}を{食|た}べずに{家|いえ}を{出|で}ました。",
                en: "I had no time this morning, so I left the house without eating breakfast.",
                literal: "This-morning time not-having, breakfast eating-without house left.",
              },
              {
                jp: "辞書を使わずに、日本語のニュース記事を最後まで読みました！",
                markup:
                  "{辞書|じしょ}を{使|つか}わずに、{日本語|にほんご}のニュース{記事|きじ}を{最後|さいご}まで{読|よ}みました！",
                en: "Without using a dictionary, I read a Japanese news article to the very end!",
                literal: "Dictionary using-without, Japanese news article end-until read!",
              },
              {
                jp: "メモもせずに、全部の予定を覚えてしまうなんてすごいですね。",
                markup: "メモもせずに、{全部|ぜんぶ}の{予定|よてい}を{覚|おぼ}えてしまうなんてすごいですね。",
                en: "Memorizing the whole schedule without even taking a note is amazing!",
                literal: "Note-even doing-without, all schedule memorizing amazing is.",
                note: "Remember: する ALWAYS becomes せずに (never しずに!).",
              },
            ],
          },
        ],
      },
      {
        id: "cant-help-it-zuni-wa-irarenai",
        heading: "Irresistible Urges: V(ない-stem) + ずにはいられない ('Can't Help But...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now snap **`はいられない`** ('cannot stay/remain') onto **`ずに`** to create one of JLPT N3's most vivid emotional engines: **`V(ない-stem) + ずにはいられない`** (irregular: **`せずにはいられない`**; casual spoken twin: **`〜ないではいられない`**) = **'I just CANNOT help doing V! / I'm irresistibly drawn to do V!'**",
              "• **`その面白い話を聞いて、笑わずにはいられなかった`** ('Hearing that funny story, I couldn't help laughing!')\n• **`いいにおいがすると、たい焼きを買わずにはいられないよ`** ('Whenever that great smell hits, I just can't help buying taiyaki!')\n• **`悲しい映画を見て、泣かずにはいられませんでした`** ('Watching the sad movie, I couldn't help crying.')\n• **`友達が困っていたら、助けずにはいられない`** ('If a friend is in trouble, I can't help stepping in to help!').",
              "Notice that **`〜ずにはいられない`** describes an **uncontrollable emotional impulse or habit** rising up inside a person—so it NEVER gets used for mechanical physical necessity like 'I have to breathe' or 'I have to pay taxes'!",
            ],
          },
          {
            type: "pitfall",
            title: "Never Say しずに — する ALWAYS Becomes せずに (And せずにはいられない)!",
            wrong: {
              jp: "心配しずに待ってください。電話しずにはいられない。",
              markup: "{心配|しんぱい}しずに{待|ま}ってください。{電話|でんわ}しずにはいられない。",
              literal: "Applying regular ない-stem し to irregular verb する before ずに.",
            },
            right: {
              jp: "心配せずに待ってください。電話せずにはいられない。",
              markup: "{心配|しんぱい}せずに{待|ま}ってください。{電話|でんわ}せずにはいられない。",
              en: "Please wait without worrying. I can't help calling.",
            },
            explanation:
              "する is the lone irregular verb before ずに: it ALWAYS shifts to せずに (心配せずに, 勉強せずに, 電話せずにはいられない).",
          },
        ],
      },
      {
        id: "unbearably-te-shouganai",
        heading: "Unbearably / Extremely: 〜てしょうがない & 〜てしかたがない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, when a feeling, physical sensation, or craving hits 100% intensity—**'unbearably hungry,' 'dying to see my family,' 'so sleepy I can't stand it'**—Japanese snaps **`しょうがない`** (spoken) or **`しかたがない`** (slightly more formal) onto the **`て`-form** (or **`くて`** for い-adjectives, **`で`** for な-adjectives)!",
              "• **Verbs (`て`-form)**: **`お腹がすいてしょうがない！`** ('I'm unbearably hungry!'), **`日本へ行ってみたい気持ちが抑えられなくてしょうがない`** / **`家族に会いたくてしょうがない`** ('I'm dying to see my family!').\n• **い-adjectives (`くて`)**: **`今日は暑くてしかたがない`** ('Today is unbearably hot!'), **`昨日の映画がおもしろくてしょうがなかった`** ('Yesterday's movie was ridiculously fun!'), **`眠くてしょうがない`** ('I'm so sleepy I can't stand it!').\n• **な-adjectives (`で`)**: **`明日の発表が心配でしかたがありません`** ('I'm unbearably worried about tomorrow's presentation!'), **`暇でしょうがない`** ('I'm bored out of my mind!').",
              "Compare Lesson 80's **`〜てもしょうがない`** ('it's pointless to ~' — WITH **`も`**!) against today's **`〜てしょうがない`** ('unbearably / extremely ~' — NO **`も`**!). One tiny **`も`** flips 'so worried I can't stand it' (`心配でしょうがない`) into 'no point worrying' (`心配してもしょうがない`)!",
              "Also keep one quick usage boundary in mind for **`〜てしょうがない / 〜てしかたがない`**: it expresses **spontaneous, uncontrollable feelings or physical sensations** (`眠くてしょうがない`, `痛くてしょうがない`, `うれしくてしかたがない`, `会いたくてしょうがない`)—never deliberate, planned actions! You can't say `勉強してしょうがない`, yet you CAN say **`日本語が面白くてしょうがない`** ('Japanese is ridiculously interesting!') or **`新しい店へ行きたくてしょうがない`** ('I'm dying to go to the new shop!'). Pair it with **`〜ずに`** and **`〜ずにはいられない`** and your N3 emotional storytelling instantly gains unforgettable color.",
            ],
          },
          {
            type: "examples",
            title: "Irresistible Urges (ずにはいられない) & Extreme Feelings (てしょうがない)",
            items: [
              {
                jp: "朝から何も食べていないから、お腹がすいてしょうがないよ！",
                markup: "{朝|あさ}から{何|なに}も{食|た}べていないから、お{腹|なか}がすいてしょうがないよ！",
                en: "I haven't eaten anything since morning, so I'm unbearably hungry!",
                literal: "Morning-from nothing eaten-not-because, stomach empty-unbearably!",
              },
              {
                jp: "あのコメディ映画は、何度見ても笑わずにはいられない。",
                markup: "あのコメディ{映画|えいが}は、{何度|なんど}{見|み}ても{笑|わら}わずにはいられない。",
                en: "No matter how many times I watch that comedy movie, I can't help laughing.",
                literal: "That comedy movie, how-many-times watch-even laugh-without-cannot-stay.",
              },
              {
                jp: "来月の京都旅行が楽しみでしかたがありません！",
                markup: "{来月|らいげつ}の{京都旅行|きょうとりょこう}が{楽|たの}しみでしかたがありません！",
                en: "I'm ridiculously excited for next month's Kyoto trip!",
                literal: "Next-month's Kyoto-trip looking-forward-to-unbearably!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Watch That One Tiny も!",
            body: "• **WITH `も` (`〜てもしょうがない`)** = 'There's NO POINT doing ~' (`心配してもしょうがない`)\n• **NO `も` (`〜て / 〜くて / 〜でしょうがない`)** = 'UNBEARABLY / EXTREMELY ~!' (`心配でしょうがない`, `お腹がすいてしょうがない`)",
          },
        ],
      },
      {
        id: "sunroad-taiyaki-temptation",
        heading: "The Impossible Mission: Walking Past the Taiyaki Stand",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Stroll down Kichijōji's Sunroad Arcade at dusk with Leo and Mika—watching `ずに / せずに`, `ずにはいられない`, and `てしょうがない` collapse Leo's strict snack budget in under ten seconds.",
              "Before you smell the freshly baked taiyaki, catch two super-useful real-world details that make all three patterns click immediately! First, remember how **`〜ずに`** works seamlessly across EVERY register from newspaper headlines (`予約せずに利用できる施設` — 'facilities you can use without reserving') to everyday self-restraint (`我慢せずに食べる` — 'eat without holding back'). Notice too that while `〜ないで` can form polite negative requests (`忘れないでください`), **`〜ずに` NEVER takes `ください`!** Save `〜ずに` strictly for 'doing B without doing A' (`食べずに出かけた`, `勉強せずに受けた`).",
              "Second, notice how **`〜ずにはいられない`** and **`〜てしょうがない`** team up naturally as cause and effect! When you feel an overwhelming emotion or craving (**`お腹がすいてしょうがない`** — 'I'm unbearably hungry'; **`嬉しくてしょうがない`** — 'I'm unbearably happy'), it naturally triggers an irresistible impulse (**`買わずにはいられない`** — 'I can't help buying it'; **`笑わずにはいられない`** — 'I can't help laughing'). And remember the casual spoken cousin of `〜ずにはいられない`: **`〜ないではいられない`** (`買わないではいられない`), which means the exact same thing with a slightly softer conversational rhythm!",
            ],
          },
          {
            type: "examples",
            title: "Pairing Overwhelming Feelings (てしょうがない) With Irresistible Urges (ずにはいられない)",
            items: [
              {
                jp: "新しい店が気になってしょうがないので、見に行かずにはいられませんでした。",
                markup:
                  "{新|あたら}しい{店|みせ}が{気|き}になってしょうがないので、{見|み}に{行|い}かずにはいられませんでした。",
                en: "I was unbearably curious about the new shop, so I couldn't help going to see it.",
                literal: "New shop curious-unbearably-because, see-to-go-without-could-not-stay.",
              },
              {
                jp: "雨の日でも傘をささずに走るなんて、風邪をひきますよ。",
                markup: "{雨|あめ}の{日|ひ}でも{傘|かさ}をささずに{走|はし}るなんて、{風邪|かぜ}をひきますよ。",
                en: "Running without holding an umbrella even on a rainy day—you'll catch a cold!",
                literal: "Rainy day-even umbrella holding-without running-such-a-thing, cold catch-hey.",
              },
            ],
          },
          {
            type: "scene",
            title: "Defeated by Freshly Baked Taiyaki",
            location: "Sunroad Arcade · Outside the Famous Taiyaki Stand",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、今日は寄り道せずにまっすぐ帰るつもりだったのに……このたい焼きのにおい、反則だよ！",
                markup:
                  "うわあ、{今日|きょう}は{寄|よ}り{道|みち}せずにまっすぐ{帰|かえ}るつもりだったのに……このたい{焼|や}きのにおい、{反則|はんそく}だよ！",
                en: "Whoa, today I had intended to go straight home without making any detours… this taiyaki smell is totally unfair!",
              },
              {
                speaker: "Mika",
                jp: "あはは！しかも私も昼ご飯を軽くしか食べてないから、お腹がすいてしょうがないの！この前を通ったら、買わずにはいられないよね！",
                markup:
                  "あはは！しかも{私|わたし}も{昼|ひる}ご{飯|はん}を{軽|かる}くしか{食|た}べてないから、お{腹|なか}がすいてしょうがないの！この{前|まえ}を{通|とお}ったら、{買|か}わずにはいられないよね！",
                en: "Ahaha! Plus I only ate a light lunch too, so I'm unbearably hungry! Once you walk past here, you just can't help buying one!",
              },
              {
                speaker: "Leo",
                jp: "じゃあ、つぶあんを二つ買おう！わっ、パリパリで熱い！これ、おいしくてしょうがないね！",
                markup:
                  "じゃあ、つぶあんを{二|ふた}つ{買|か}おう！わっ、パリパリで{熱|あつ}い！これ、おいしくてしょうがないね！",
                en: "Then let's buy two red-bean ones! Whoa, crispy and piping hot! This is ridiculously delicious!",
              },
              {
                speaker: "Mika",
                jp: "ねっ！焼き立ては我慢せずに食べるのが一番だよ！",
                markup: "ねっ！{焼|や}き{立|た}ては{我慢|がまん}せずに{食|た}べるのが{一番|いちばん}だよ！",
                en: "Right! Eating them freshly baked without holding back is the best!",
              },
            ],
            punchline:
              "Leo's 'no snacks before dinner' streak ended at 5:37 p.m.—and neither of them felt a single ounce of regret.",
          },
          {
            type: "scene",
            title: "Can't Stop Smiling Over a Letter From Home",
            location: "Kissaten Kohaku · Next Morning",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おっ、レオくん、朝からうれしそうだね！何かいいことでもあったのかい？",
                markup: "おっ、レオくん、{朝|あさ}からうれしそうだね！{何|なに}かいいことでもあったのかい？",
                en: "Ooh, Leo, you look happy this morning! Did something good happen?",
              },
              {
                speaker: "Leo",
                jp: "はい！カナダの姉が来月東京へ遊びに来るって連絡があって、今から楽しみでしかたがないんです！",
                markup:
                  "はい！カナダの{姉|あね}が{来月|らいげつ}{東京|とうきょう}へ{遊|あそ}びに{来|く}るって{連絡|れんらく}があって、{今|いま}から{楽|たの}しみでしかたがないんです！",
                en: "Yes! My older sister in Canada messaged saying she's coming to visit Tokyo next month, and I'm already unbearably excited!",
              },
              {
                speaker: "Kenji-san",
                jp: "それは最高じゃないか！お姉さんにも、ぜひうちのコーヒーを飲んでもらわなきゃね。",
                markup:
                  "それは{最高|さいこう}じゃないか！お{姉|ねえ}さんにも、ぜひうちのコーヒーを{飲|の}んでもらわなきゃね。",
                en: "Isn't that the best! We definitely have to treat your sister to our coffee too.",
              },
            ],
            punchline:
              "Between crispy taiyaki and an upcoming sister visit, Leo's N3 emotional vocabulary is firing on all cylinders.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ずに (せずに)",
        reading: "〜ずに",
        meaning: "without doing ~ (formal/crisp twin of 〜ないで)",
        note: "する ALWAYS becomes せずに!",
      },
      {
        word: "〜ずにはいられない",
        reading: "〜ずにはいられない",
        meaning: "can't help doing ~, irresistibly drawn to ~",
        note: "Spoken twin: 〜ないではいられない",
      },
      {
        word: "〜てしょうがない / しかたがない",
        reading: "〜てしょうがない",
        meaning: "unbearably ~, extremely ~, dying to ~",
        note: "No も! (Contrast with 〜てもしょうがない = no use!)",
      },
      {
        word: "たい焼き",
        reading: "たいやき",
        meaning: "taiyaki (fish-shaped waffle filled with sweet red bean)",
        note: "Iconic Japanese street snack",
      },
      {
        word: "つぶあん",
        reading: "つぶあん",
        meaning: "chunky sweet red-bean paste",
        note: "Contrast with こしあん (smooth red-bean paste)",
      },
      {
        word: "パリパリ",
        reading: "パリパリ",
        meaning: "crispy, crunchy (thin crust)",
        note: "パリパリで熱い = crispy and piping hot",
      },
      {
        word: "反則",
        reading: "はんそく",
        meaning: "foul, unfair (playfully: 'criminally good!')",
        note: "このにおいは反則だよ！",
      },
      {
        word: "我慢する",
        reading: "がまんする",
        meaning: "to endure, hold back, resist temptation",
        note: "我慢せずに食べる = eat without holding back",
      },
      { word: "記事", reading: "きじ", meaning: "article (news / magazine)", note: "ニュース記事 = news article" },
      {
        word: "連絡",
        reading: "れんらく",
        meaning: "contact, message, update",
        note: "連絡がある = hear from someone",
      },
    ],
    miniChecks: [
      {
        id: "l82-check-sezuni",
        prompt: "How do you say 'I took the test without studying (勉強する)' using 〜ずに?",
        choices: [
          "勉強しずにテストを受けました。",
          "勉強せずにテストを受けました。",
          "勉強すずにテストを受けました。",
          "勉強しないずにテストを受けました。",
        ],
        answerIndex: 1,
        explanation: "Irregular verb する ALWAYS turns into せずに before ずに: 勉強せずに.",
      },
      {
        id: "l82-check-zuniwairarenai",
        prompt: "Which sentence means 'Hearing that sad song, I couldn't help crying (泣く)'?",
        choices: [
          "その悲しい歌を聞いて、泣かずにはいられなかった。",
          "その悲しい歌を聞いて、泣いてはいられなかった。",
          "その悲しい歌を聞いて、泣くずにはいられなかった。",
          "その悲しい歌を聞いて、泣きずにはいられなかった。",
        ],
        answerIndex: 0,
        explanation: "Attach ずにはいられない to the ない-stem (泣かない → 泣か + ずにはいられなかった).",
      },
      {
        id: "l82-check-teshouganai",
        prompt: "Compare 眠くてしょうがない vs. 寝てもしょうがない — what is the difference?",
        choices: [
          "Both mean 'There is no point sleeping.'",
          "眠くてしょうがない = 'unbearably sleepy!'; 寝てもしょうがない = 'there's no use sleeping!'",
          "Both mean 'unbearably sleepy!'",
          "眠くてしょうがない is formal while 寝てもしょうがない is slang.",
        ],
        answerIndex: 1,
        explanation:
          "Without も (〜て/くてしょうがない) = 'unbearably ~!'; with も (〜てもしょうがない) = 'no point doing ~!'",
      },
      {
        id: "l82-check-adj-shouganai",
        prompt: "How do you say 'I'm unbearably excited (楽しみな — な-adj) for the trip!'?",
        choices: [
          "旅行が楽しみくてしょうがない！",
          "旅行が楽しみでしょうがない！",
          "旅行が楽しみてしょうがない！",
          "旅行が楽しみでもしょうがない！",
        ],
        answerIndex: 1,
        explanation: "な-adjectives connect to しょうがない with で: 楽しみでしょうがない (or 楽しみでしかたがない).",
      },
    ],
    takeaway:
      "Upgrade your N3 storytelling with three vivid, high-frequency patterns: crisp written 〜ずに (always turning irregular する into せずに, never しずに, and never taking ください) for 'without doing,' 〜ずにはいられない (or spoken 〜ないではいられない) for irresistible human urges and spontaneous impulses ('can't help but...'), and 〜て / 〜くて / 〜でしょうがない (しかたがない) for overwhelming physical or emotional states—never confusing it with も-marked 〜てもしょうがない ('no point!') as you navigate steaming taiyaki stands, heartfelt letters, and everyday Tokyo cravings—giving your intermediate Japanese both the crisp polish of formal writing and the unmistakable heartbeat of spontaneous human emotion whenever temptation, excitement, or laughter hits—and reminding you never to add ください after ずに or drop the irregular せずに on する verbs in real Japanese conversation, novels, and JLPT N3 reading passages every single week—and keep your eyes open for how seamlessly these three expressions appear side by side in menus, movie subtitles, travel essays, and cozy evening walks down Kichijōji's Sunroad Arcade whenever a crispy street snack or joyful piece of news sweeps you off your feet!",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 〜てしょうがない vs. 〜てもしょうがない",
        reason: "Inspect how one tiny particle も flips overwhelming feeling into futility.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill ない-stems for instant 〜ずに fluency",
        reason: "Fast ない-stem recall makes ずに and ずにはいられない effortless.",
      },
    ],
  },
};
