// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "while-during-aida-okini": {
    slug: "while-during-aida-okini",
    hook: {
      setting:
        "2:15 p.m. · A sunlit weekend local train gliding toward Kamakura, where express trains arrive every ten minutes and Leo just nodded off",
      text: "On a lazy Sunday ride to Kamakura, Mika quietly reads her novel *the entire time* Leo is asleep (**`レオが寝ている間`**)—and somewhere halfway past Yokohama, Leo's phone buzzes with a message *while* he is snoozing (**`寝ている間に`**)! Notice that tiny single particle **`に`**! Just like `まで` ('until') vs. `までに` ('by') in Lesson 60, adding or dropping **`に`** after **`間 (あいだ)`** flips the entire timeline from *continuous overlap* to *a sudden one-time event inside a window*. Pair it with **`〜おきに`** ('every X minutes / days') for Tokyo's famously punctual trains and buses, and your time precision jumps straight to native level.",
    },
    sections: [
      {
        id: "continuous-aida",
        heading: "Throughout the Entire Span: 〜間 (あいだ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of **`間 (あいだ)`** without `に` as **two parallel movie tracks playing side by side from start to finish!** Action B continues *throughout the entire duration* of State A:",
              "• **`レオが寝ている間、私はずっと本を読んでいました`** ('The whole time Leo was sleeping, I was reading a book.')\n• **`夏休みの間、毎日日本語を勉強しました`** ('Throughout summer vacation, I studied Japanese every day.')\n• **`日本にいる間、いろいろな地方を旅行したいです`** ('For the whole time I'm in Japan, I want to travel to various regions.')",
              "Notice how every word type connects cleanly before **`間`** (exact same noun-modifier rules as `とき` and `場合`!):\n• **Verb**: **`Vている` + `間`** (or state verbs like `いる` / `ある` in dictionary form: `日本にいる間`, `時間がある間`)!\n• **い-adjective**: keeps `い` (`若い間` — while young; `暖かい間` — while it's warm).\n• **な-adjective**: takes **`な`** (`元気な間` — while healthy; `暇な間` — while free).\n• **Noun**: takes **`の`** (`夏休みの間` — during summer break; `会議の間` — during the meeting).",
              "Wait—how is **`〜間`** different from Lesson 32's **`〜ながら`** ('while')? Remember our golden rule: **`ながら`** requires the **SAME person** doing two actions at once (`音楽を聞きながら勉強する`). **`間`**, on the other hand, happily handles **TWO DIFFERENT people** (`赤ちゃんが寝ている間、母は掃除をしていた` — 'While the baby was sleeping, Mom was cleaning') AND spans of time like vacations and meetings!",
            ],
          },
          {
            type: "examples",
            title: "Two Continuous Parallel Tracks With 〜間 (No に!)",
            items: [
              {
                jp: "子供が寝ている間、ずっと静かにしていました。",
                markup: "{子供|こども}が{寝|ね}ている{間|あいだ}、ずっと{静|しず}かにしていました。",
                en: "The entire time the child was sleeping, I stayed quiet.",
                literal: "Child sleeping-span, continuously quiet-kept.",
                note: "Both actions run continuously from start to finish → 間 (no に).",
              },
              {
                jp: "授業の間、スマホを見てはいけません。",
                markup: "{授業|じゅぎょう}の{間|あいだ}、スマホを{見|み}てはいけません。",
                en: "During class (the whole time), you must not look at your smartphone.",
                literal: "Class's span, smartphone look-must-not.",
              },
              {
                jp: "夏休みの間、ずっと喫茶店でアルバイトをしていました。",
                markup: "{夏休|なつやす}みの{間|あいだ}、ずっと{喫茶店|きっさてん}でアルバイトをしていました。",
                en: "Throughout summer vacation, I worked part-time at a café the whole time.",
                literal: "Summer-break's span, continuously café-at part-time-worked.",
              },
            ],
          },
        ],
      },
      {
        id: "punctuated-aida-ni",
        heading: "A One-Time Event Inside a Window: 〜間に (あいだに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now snap the pinpoint particle **`に`** onto the end: **`〜間に (あいだに)`**! Instead of two parallel tracks running the whole time, **`間に`** marks a **quick, one-time event that happens at SOME POINT INSIDE the window** (before the window closes!):",
              "• **`私が寝ている間に、雪が降りました`** ('While I was asleep, it snowed!') — you didn't necessarily watch it snow for eight straight hours; at some point during your sleep, it happened!\n• **`ちょっとトイレに行っている間に、電車が出ちゃった！`** ('While I briefly went to the restroom, the train left!')\n• **`忘れない間に、メモしておきましょう`** ('While you still haven't forgotten [before you forget!], let's jot it down!')\n• **`日本にいる間に、一度は北海道へ行きたいです`** ('While I'm in Japan, I want to go to Hokkaido at least once!')",
              "Look at that last sentence and feel the exact difference between **`日本にいる間`** and **`日本にいる間に`**: **`日本にいる間、毎日日記を書きます`** = continuously every single day of your stay (`間`); **`日本にいる間に、富士山に登りたい`** = accomplish that one-time climb at some point *before* you leave Japan (`間に`)!",
            ],
          },
          {
            type: "pitfall",
            title: "Use 間に (Not Bare 間!) for a Quick One-Time Event Inside a Span!",
            wrong: {
              jp: "コーヒーを飲んでいる間、電話が鳴りました。",
              markup: "コーヒーを{飲|の}んでいる{間|あいだ}、{電話|でんわ}が{鳴|な}りました。",
              literal: "Sounds like the phone rang nonstop for the entire 20 minutes you drank coffee!",
            },
            right: {
              jp: "コーヒーを飲んでいる間に、電話が鳴りました。",
              markup: "コーヒーを{飲|の}んでいる{間|あいだ}に、{電話|でんわ}が{鳴|な}りました。",
              en: "While I was drinking coffee, the phone rang.",
            },
            explanation:
              "One-time events happening inside a time window (phone ringing, package arriving, train departing) require pinpoint に: 〜間に.",
          },
          {
            type: "examples",
            title: "One-Time Events Inside a Window With 〜間に",
            items: [
              {
                jp: "お風呂に入っている間に、宅配便が来たみたいです。",
                markup: "お{風呂|ふろ}に{入|はい}っている{間|あいだ}に、{宅配便|たくはいびん}が{来|き}たみたいです。",
                en: "It seems a delivery package came while I was in the bath.",
                literal: "Bath-in being-during-at, delivery came-seems.",
              },
              {
                jp: "スープが温かいうちに、いや、温かい間に食べましょう！",
                markup: "スープが{温|あたた}かいうちに、いや、{温|あたた}かい{間|あいだ}に{食|た}べましょう！",
                en: "Let's eat the soup while it's still warm!",
                literal: "Soup warm-span-at let's-eat!",
              },
              {
                jp: "留守の間に、ミカさんから電話がありましたよ。",
                markup: "{留守|るす}の{間|あいだ}に、ミカさんから{電話|でんわ}がありましたよ。",
                en: "While you were out, there was a phone call from Mika.",
                literal: "Absence's span-at, Mika-san-from phone-call existed.",
              },
            ],
          },
        ],
      },
      {
        id: "intervals-oki-ni",
        heading: "Repeating at Regular Intervals: [Number + Counter] + おきに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Waiting on a Tokyo train platform or taking cold medicine, you constantly need to say **'every 10 minutes,' 'every 2 hours,' 'every other day,' or 'every 3 meters.'** Meet **`おきに`** (from the verb `置く` 'to place a gap/interval')!",
              "Attach **`おきに`** directly after any time or distance span:\n• **`この電車は十分おきに来ます`** ('This train comes every ten minutes.')\n• **`薬は六時間おきに飲んでください`** ('Please take the medicine every six hours.')\n• **`オリンピックは四年おきに開かれます`** ('The Olympics are held every four years.')",
              "Now catch ONE famous N4 quirk for **`一日おきに`** ('every *other* day'!) vs. **`毎日`** ('every day'): literally, `おき` counts the **gap placed between** events! With minutes, hours, and years (`十分おきに`, `二時間おきに`, `四年おきに`), modern Japanese simply means 'every 10 minutes / every 2 hours / every 4 years.' With **`一日おきに`** ('leaving one day in between'), it means **every other day** (Monday → skip Tuesday → Wednesday)! Knowing that single quirk makes you look like a Japanese pro on both tests and daily schedules.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "間 vs. 間に vs. おきに — Quick Visual Guide",
            body: "• **`〜間` (no `に`)**: Two continuous states running side by side (`寝ている間、ずっと本を読んでいた`)\n• **`〜間に` (with `に`)**: One-time event happening inside a span (`寝ている間に、電話が鳴った`)\n• **`〜おきに`**: Regular repeating interval (`十分おきに電車が来る`; `一日おきに` = every other day!)",
          },
        ],
      },
      {
        id: "kamakura-train-ride-scene",
        heading: "Sunday Train Ride to Kamakura",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Hop aboard the sunlit weekend train to Kamakura with Leo and Mika—watching `間`, `間に`, and `おきに` turn a relaxing seaside day trip into effortless N4 Japanese. Notice how Mika smoothly uses `間` for her continuous reading, `間に` for the sudden message that popped up on Leo's phone, and `おきに` for the scenic Enoden coastal trolley!",
              "Before you step onto the platform, lock in one tiny extra helper for **`おきに`**: besides time (`十分おきに`, `二時間おきに`, `一日おきに`), **`おきに`** also works for **physical spacing and distance!** On a hiking map or park path, **`百メートルおきにベンチがあります`** means 'There is a bench every 100 meters,' and **`一行おきに書いてください`** on a writing worksheet means 'Please write on every other line!' Whether measuring train timetables, medicine doses, or benches along the ocean, `〜おきに` keeps everything evenly spaced and crystal clear.",
            ],
          },
          {
            type: "scene",
            title: "Snoozing Past Yokohama",
            location: "JR Yokosuka Line · Heading Toward Kamakura",
            lines: [
              {
                speaker: "Leo (waking up)",
                jp: "んっ……あれ、もう横浜を過ぎた！？ごめんミカ、僕どのくらい寝てた？",
                markup: "んっ……あれ、もう{横浜|よこはま}を{過|す}ぎた！？ごめんミカ、{僕|ぼく}どのくらい{寝|ね}てた？",
                en: "Mmh… wait, we already passed Yokohama?! Sorry Mika, how long was I asleep?",
              },
              {
                speaker: "Mika",
                jp: "三十分ぐらいだよ！レオが寝ている間、私はずっと小説を読んでいたから大丈夫。あ、寝ている間に健司さんからメッセージが来てたよ！",
                markup:
                  "{三十分|さんじゅっぷん}ぐらいだよ！レオが{寝|ね}ている{間|あいだ}、{私|わたし}はずっと{小説|しょうせつ}を{読|よ}んでいたから{大丈夫|だいじょうぶ}。あ、{寝|ね}ている{間|あいだ}に{健司|けんじ}さんからメッセージが{来|き}てたよ！",
                en: "About thirty minutes! The whole time you were sleeping I was reading my novel, so it's totally fine. Oh, while you were asleep a message came from Kenji-san!",
              },
              {
                speaker: "Leo",
                jp: "ほんとだ！『鎌倉にいる間に、海沿いの古い喫茶店にも寄っておいで』だって。優しいなあ。",
                markup:
                  "ほんとだ！『{鎌倉|かまくら}にいる{間|あいだ}に、{海沿|うみぞ}いの{古|ふる}い{喫茶店|きっさてん}にも{寄|よ}っておいで』だって。{優|やさ}しいなあ。",
                en: "You're right! It says, 'While you're in Kamakura, stop by the old seaside kissaten too.' So kind!",
              },
              {
                speaker: "Mika",
                jp: "いいね！鎌倉に着いたら江ノ電に乗ろう。たしか十二分おきに出ているはずだよ！",
                markup:
                  "いいね！{鎌倉|かまくら}に{着|つ}いたら{江ノ電|えのでん}に{乗|の}ろう。たしか{十二分|じゅうにふん}おきに{出|で}ているはずだよ！",
                en: "Love it! Once we arrive in Kamakura let's ride the Enoden trolley. If I recall right, it departs every twelve minutes!",
              },
            ],
            punchline:
              "Twelve minutes later, the retro green Enoden trolley rattled right along the sparkling Pacific coast—right on schedule.",
          },
          {
            type: "scene",
            title: "Seaside Coffee Before Sunset",
            location: "Old Seaside Kissaten · Facing Sagami Bay",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、海がキラキラしてる！明るいうち、いや、明るい間に写真を撮っておこう！",
                markup:
                  "うわあ、{海|うみ}がキラキラしてる！{明|あか}るいうち、いや、{明|あか}るい{間|あいだ}に{写真|しゃしん}を{撮|と}っておこう！",
                en: "Whoa, the ocean is sparkling! Let's take photos while it's still bright out!",
              },
              {
                speaker: "Mika",
                jp: "うん！あ、ここのマスター、一日おきに海辺を散歩しているんだって。うらやましいなあ。",
                markup:
                  "うん！あ、ここのマスター、{一日|いちにち}おきに{海辺|うみべ}を{散歩|さんぽ}しているんだって。うらやましいなあ。",
                en: "Yep! Oh, I heard the owner here strolls along the beach every other day. I'm jealous!",
              },
              {
                speaker: "Leo",
                jp: "最高だね！日本にいる間に、こういう素敵な場所をまだまだたくさん見つけたいな。",
                markup:
                  "{最高|さいこう}だね！{日本|にほん}にいる{間|あいだ}に、こういう{素敵|すてき}な{場所|ばしょ}をまだまだたくさん{見|み}つけたいな。",
                en: "The absolute best! While I'm in Japan, I want to find tons more wonderful spots like this.",
              },
            ],
            punchline:
              "Between sparkling waves, retro trains every twelve minutes, and a flawless 間 vs. 間に contrast, Kamakura instantly made Leo's top-three list.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜間 (あいだ)",
        reading: "〜あいだ",
        meaning: "throughout the entire time ~, while ~",
        note: "Both clauses continue in parallel from start to finish",
      },
      {
        word: "〜間に (あいだに)",
        reading: "〜あいだに",
        meaning: "at some point while / during ~",
        note: "Pinpoints a one-time event occurring inside a time window",
      },
      {
        word: "〜おきに",
        reading: "〜おきに",
        meaning: "at intervals of ~, every ~",
        note: "十分おきに = every 10 min; 一日おきに = every other day",
      },
      {
        word: "宅配便",
        reading: "たくはいびん",
        meaning: "home parcel delivery service",
        note: "Japan's famously punctual package delivery",
      },
      {
        word: "留守",
        reading: "るす",
        meaning: "being away from home, absence",
        note: "留守の間に = while you were away from home",
      },
      {
        word: "過ぎる",
        reading: "すぎる",
        meaning: "to pass (a station/time)",
        note: "横浜を過ぎた = we passed Yokohama",
      },
      { word: "海沿い", reading: "うみぞい", meaning: "along the coast / seaside", note: "海沿いの道 = coastal road" },
      {
        word: "キラキラ",
        reading: "キラキラ",
        meaning: "sparkling, glittering",
        note: "海がキラキラしている = the ocean is sparkling",
      },
      {
        word: "うらやましい",
        reading: "うらやましい",
        meaning: "envious, jealous (warm/friendly)",
        note: "うらやましいなあ！ = I'm so jealous!",
      },
      {
        word: "メモする",
        reading: "メモする",
        meaning: "to jot down a note",
        note: "忘れない間にメモしよう = Let's jot it down before forgetting",
      },
    ],
    miniChecks: [
      {
        id: "l61-check-aida-continuous",
        prompt: "Which sentence correctly says 'The whole time the baby was sleeping, I watched TV continuously'?",
        choices: [
          "赤ちゃんが寝ている間、ずっとテレビを見ていました。",
          "赤ちゃんが寝ている間に、ずっとテレビを見ていました。",
          "赤ちゃんが寝ているおきに、ずっとテレビを見ていました。",
          "赤ちゃんが寝た間、ずっとテレビを見ていました。",
        ],
        answerIndex: 0,
        explanation: "When Action B continues throughout the ENTIRE duration of State A (ずっと), use bare 間 (no に).",
      },
      {
        id: "l61-check-aidani-punctuated",
        prompt: "How do you say 'While I was away from home (留守), a friend came by'?",
        choices: [
          "留守の間、友達が来ました。",
          "留守の間に、友達が来ました。",
          "留守のおきに、友達が来ました。",
          "留守だ間に、友達が来ました。",
        ],
        answerIndex: 1,
        explanation:
          "A one-time event (a friend visiting) inside a time span requires 間に, linked to noun 留守 with の: 留守の間に.",
      },
      {
        id: "l61-check-okini",
        prompt: "How do you say 'This bus comes every fifteen minutes'?",
        choices: [
          "このバスは十五分間来ます。",
          "このバスは十五分間に来ます。",
          "このバスは十五分おきに来ます。",
          "このバスは十五分までに来ます。",
        ],
        answerIndex: 2,
        explanation: "Regular repeating intervals use [Duration] + おきに: 十五分おきに来ます.",
      },
      {
        id: "l61-check-ichinichi-okini",
        prompt: "What does 一日おきにジムへ行きます mean?",
        choices: [
          "I go to the gym every single day.",
          "I go to the gym every other day (leaving one day in between).",
          "I go to the gym once a month.",
          "I stay at the gym all day long.",
        ],
        answerIndex: 1,
        explanation: "一日おきに literally places one day between each visit—meaning 'every other day!'",
      },
    ],
    takeaway:
      "Distinguish continuous overlap from punctuated moments with one tiny particle: use 〜間 (no に) when two states or actions run side by side from start to finish (寝ている間、ずっと本を読んでいた), use 〜間に (with に) when a quick one-time event happens inside a time window (寝ている間に電話が鳴った), and use [Span] + おきに for regular repeating intervals of time or space—remembering that 一日おきに means 'every other day!'—keeping every Japanese train timetable, medicine schedule, and travel story crystal clear from start to finish whenever you travel or commute across Japan.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 間, 間に & おきに in real sentences",
        reason: "Inspect how time clauses frame continuous vs. punctuated events.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N4 travel & schedule vocabulary",
        reason: "Drill words like 宅配便, 留守, 過ぎる, and 間に合う.",
      },
    ],
  },

  "purpose-and-necessity": {
    slug: "purpose-and-necessity",
    hook: {
      setting:
        "1:45 p.m. · The bright reception desk of Musashino Central Library, where Leo is applying for his first Japanese library card",
      text: "Wait a second—didn't we JUST learn in Lesson 52 that **`〜のに`** means frustrated 'even though!'? Surprise!! When **`〜のに`** follows a **plain dictionary verb** and leads into words of **usefulness, cost, or time** (`便利だ`, `役に立つ`, `使う`, `時間がかかる`, `必要だ`), it flips into a completely calm, practical N4 superpower meaning **'in order to ~ / for doing ~'**! Applying for a library card (`本を借りるのにカードが必要です`) and budgeting for a Kyoto trip (`京都へ行くのに三万円かかります`) lets us unlock **`V(dict) + のに`**, **`が必要 / 必要がある`**, and formal **`なければならない`** all in one clean afternoon.",
    },
    sections: [
      {
        id: "purpose-usefulness-noni",
        heading: "The Second Face of のに: Purpose & Usefulness (V辞書形 + のに)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Take any verb's **plain dictionary form** (`切る`, `借りる`, `覚える`, `行く`) and add **`のに`** (literally nominalizer `の` + target particle `に` = 'for the act of doing V!'). Then follow it with a predicate about **usefulness, suitability, cost, time, or necessity**:",
              "• **Usefulness (`便利だ / いい / 役に立つ / 使う`)**:\n  `このアプリは漢字を覚えるのにとても便利です` ('This app is super convenient *for* memorizing kanji!')\n  `このはさみは花を切るのに使います` ('We use these scissors *for* cutting flowers.')\n• **Time & Cost (`時間がかかる / お金がかかる`)**:\n  `家から会社へ行くのに四十分かかります` ('It takes 40 minutes *to* get from home to the office.')\n  `引っ越しをするのに十万円かかりました` ('It cost 100,000 yen *to* move.')\n• **Necessity (`必要だ`)**:\n  `図書館で本を借りるのに、住所がわかるものが必要です` ('*To* borrow books at the library, you need something showing your address.')",
              "How do you NEVER mix up **purpose `のに`** with **frustrated 'even though' `のに`**? Look at the second half of the sentence! If the second half evaluates **utility, time, money, or need** (`便利`, `使う`, `かかる`, `必要`), it is 100% **purpose `のに`** ('in order to / for')! If the second half expresses an **unexpected clash** (`並んだのに売り切れた!`), it's frustrated 'even though'!",
            ],
          },
          {
            type: "examples",
            title: "Stating Purpose, Cost & Utility With V(dictionary) + のに",
            items: [
              {
                jp: "この辞書は日本語を勉強するのにとても役に立ちます。",
                markup:
                  "この{辞書|じしょ}は{日本語|にほんご}を{勉強|べんきょう}するのにとても{役|やく}に{立|た}ちます。",
                en: "This dictionary is super useful for studying Japanese.",
                literal: "This dictionary Japanese studying-for very useful is.",
              },
              {
                jp: "東京から京都へ行くのに、新幹線で二時間ちょっとかかります。",
                markup:
                  "{東京|とうきょう}から{京都|きょうと}へ{行|い}くのに、{新幹線|しんかんせん}で{二時間|にじかん}ちょっとかかります。",
                en: "To go from Tokyo to Kyoto, it takes a little over two hours by Shinkansen.",
                literal: "Tokyo-from Kyoto-to going-for, Shinkansen-by 2-hours-a-bit takes.",
              },
              {
                jp: "この広い部屋はパーティーを開くのにちょうどいいです。",
                markup: "この{広|ひろ}い{部屋|へや}はパーティーを{開|ひら}くのにちょうどいいです。",
                en: "This spacious room is just right for hosting a party.",
                literal: "This spacious room party hosting-for just-good is.",
              },
            ],
          },
        ],
      },
      {
        id: "necessity-hitsuyou",
        heading: "Saying What You Need: [Noun] が必要 & V(dictionary) + 必要がある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet the clean, all-purpose word for **'necessary / need'**: **`必要 (ひつよう)`**! It works effortlessly for both **things you need** and **actions you need to do**:",
              "1. **Needing a thing (`[Noun] が必要です` — な-adjective)**:\n   • `申し込みにパスポートが必要です` ('A passport is necessary for the application.')\n   • `明日の準備にまだ時間が必要です` ('I still need time for tomorrow's prep.')\n   • `予約は必要ありません` ('No reservation is necessary!')\n2. **Needing to DO an action (`V(dictionary) + 必要があります`)**:\n   • `出発の前に切符を買う必要があります` ('There is a need to buy tickets before departure.')\n   • `もう少し詳しく調べる必要があります` ('We need to look into it a bit more closely.')\n   • Negative: **`急ぐ必要はありません`** ('There is no need to hurry!' — a super polite, reassuring office phrase!).",
              "Notice how **`V(dict) + 必要があります`** feels calmer, more objective, and more professional than personal 'I gotta...' (`なくちゃ`). In business meetings, presentations, and formal writing, **`〜必要があります`** and **`〜必要はありません`** sound remarkably polished!",
            ],
          },
          {
            type: "pitfall",
            title: "Use Dictionary Form Before 必要がある (Never ます-Form or て-Form!)",
            wrong: {
              jp: "もっと練習します必要があります。早く起きて必要はありません。",
              markup:
                "もっと{練習|れんしゅう}します{必要|ひつよう}があります。{早|はや}く{起|お}きて{必要|ひつよう}はありません。",
              literal: "Polite ます and て-form cannot modify the noun 必要.",
            },
            right: {
              jp: "もっと練習する必要があります。早く起きる必要はありません。",
              markup:
                "もっと{練習|れんしゅう}する{必要|ひつよう}があります。{早|はや}く{起|お}きる{必要|ひつよう}はありません。",
              en: "I need to practice more. There is no need to wake up early.",
            },
            explanation:
              "必要 is a noun ('necessity'), so verbs directly before it always use plain dictionary form (練習する必要がある, 起きる必要はない).",
          },
        ],
      },
      {
        id: "formal-obligation-nakereba",
        heading: "Formal & Standard Obligation: 〜なければいけない / 〜なければならない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 37, you learned `〜ないといけません` and `〜なくてはいけません` (casual `〜なくちゃ`). Now complete your N4 obligation set with the **two crispest formal/written siblings**, built by turning `ない` into its **`ば`-conditional** (`ない` → **`なければ`**!):",
              "• **`Vなければ + いけません`** (standard polite & everyday): `明日までに本を返さなければいけません` ('I have to return the book by tomorrow.')\n• **`Vなければ + なりません`** (formal, essays, news, official policies): `図書館のカードを作るには、身分証明書を見せなければなりません` ('To make a library card, you must show photo ID.').\n• **Spoken casual shortcut**: just as `なくては` shrank to `なくちゃ`, **`なければ`** shrinks cleanly to **`なきゃ`** (`もう帰らなきゃ！` — 'I gotta head home!').",
              "Now you recognize **100% of Japanese 'must' endings**—whether on an official government form (`なければならない`), in a polite office email (`なければいけません`), or in Mika's rapid-fire texts (`帰らなきゃ！`)!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Purpose, Need & Formal Obligation — All Three Together",
            body: "• **Purpose / Utility**: `V(dict) + のに` + `便利だ / 使う / かかる / 必要だ`\n• **Need**: `[Noun] が必要です` / `V(dict) + 必要があります` (no need: `〜必要はありません`)\n• **Formal 'must'**: `Vなければ + いけません / なりません` (casual spoken: **`〜なきゃ`**)",
          },
        ],
      },
      {
        id: "library-card-application-scene",
        heading: "Applying for Leo's First Japanese Library Card",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step up to the reception desk of Musashino Central Library with Leo as he gets his brand-new library card—hearing purpose `のに`, `が必要`, `必要がある`, and `なければならない` shine in a real neighborhood errand.",
              "Before you approach the library counter, pause and admire how **purpose `のに`** pairs effortlessly with **budgeting, commuting, and tool explanations** across daily life in Japan. Anytime you want to tell a friend how long a commute takes (`駅まで歩くのに十五分かかります`), how much a hobby costs (`カメラを買うのにお金がかかります`), or what a specialized kitchen gadget is for (`この鍋はスープを作るのに使います`), **`V(dictionary) + のに`** gives you the cleanest, most natural bridge in the language—never needing a clunky translation of 'in order to.'",
              "Notice too how **`〜必要があります`** and **`〜なければなりません`** work together like a polite duo in civic and workplace life. When the librarian says **`利用カードを作る必要があります`** ('There is a need to make a user card'), she sounds calm, informative, and welcoming. When she adds **`二週間以内に返さなければなりません`** ('Books must be returned within two weeks'), she states the firm official policy with crisp clarity—and when she reassures Leo with **`お支払いの必要はありません`** ('There is no need to pay!'), she uses the noun form of `必要` to put him completely at ease.",
              "And remember our casual shortcut **`〜なきゃ`** whenever you switch out of library mode back to chatting with friends like Mika: **`早めにホテルを予約しなきゃ！`** ('I gotta book a hotel early!') packs the exact same obligation into two bouncy syllables!",
              "Also keep an eye on how clean **negative obligation vs. no necessity** looks side by side at N4: **`〜必要はありません`** ('there is no need to ~') is the sleek, professional cousin of Lesson 37's **`〜なくてもいいです`** ('you don't have to ~'). Both give your listener total freedom—yet `お支払いの必要はありません` ('no payment is necessary') or `そんなに急ぐ必要はありません` ('there is no need to rush that much') immediately elevates your tone in civic offices, shops, and workplace emails. Pair it with purpose `のに` and formal `なければならない`, and you can read every form, brochure, and guidebook in Japan with total ease.",
            ],
          },
          {
            type: "examples",
            title: "Polite Civic & Office Necessity (必要がある & なければならない)",
            items: [
              {
                jp: "新しいプロジェクトのために、もう少し時間が必要です。",
                markup: "{新|あたら}しいプロジェクトのために、もう{少|すこ}し{時間|じかん}が{必要|ひつよう}です。",
                en: "We need a little more time for the new project.",
                literal: "New project's sake-for, more a-bit time necessary is.",
              },
              {
                jp: "来週の金曜日までにレポートを提出しなければなりません。",
                markup: "{来週|らいしゅう}の{金曜日|きんようび}までにレポートを{提出|ていしゅつ}しなければなりません。",
                en: "We must submit the report by Friday of next week.",
                literal: "Next-week's Friday-by report submit-must.",
              },
              {
                jp: "そんなに心配する必要はありませんよ。",
                markup: "そんなに{心配|しんぱい}する{必要|ひつよう}はありませんよ。",
                en: "There is no need to worry that much!",
                literal: "That-much worry-necessity does-not-exist-hey.",
              },
            ],
          },
          {
            type: "scene",
            title: "At the Musashino Library Reception Desk",
            location: "Musashino Central Library · 1st Floor Counter",
            lines: [
              {
                speaker: "Leo",
                jp: "すみません、初めてなんですが、ここで本を借りるのにカードが必要ですか。",
                markup:
                  "すみません、{初|はじ}めてなんですが、ここで{本|ほん}を{借|か}りるのにカードが{必要|ひつよう}ですか。",
                en: "Excuse me, it's my first time—do I need a card to borrow books here?",
              },
              {
                speaker: "Librarian",
                jp: "はい、利用カードを作る必要があります。お名前とご住所が確認できるものはお持ちですか。",
                markup:
                  "はい、{利用|りよう}カードを{作|つく}る{必要|ひつよう}があります。お{名前|なまえ}とご{住所|じゅうしょ}が{確認|かくにん}できるものはお{持|も}ちですか。",
                en: "Yes, you need to make a user card. Do you have something that can verify your name and address?",
              },
              {
                speaker: "Leo",
                jp: "はい、在留カードがあります！あ、お金はかかりますか。",
                markup: "はい、{在留|ざいりゅう}カードがあります！あ、お{金|かね}はかかりますか。",
                en: "Yes, I have my residence card! Oh, does it cost any money?",
              },
              {
                speaker: "Librarian",
                jp: "いいえ、無料ですのでお支払いの必要はありませんよ。本は二週間以内に返さなければなりませんので、お気をつけください。",
                markup:
                  "いいえ、{無料|むりょう}ですのでお{支払|しはら}いの{必要|ひつよう}はありませんよ。{本|ほん}は{二週間以内|にしゅうかんいない}に{返|かえ}さなければなりませんので、お{気|き}をつけください。",
                en: "No, it's free, so there's no need to pay. Books must be returned within two weeks, so please keep that in mind.",
              },
            ],
            punchline:
              "Five minutes later, Leo held a glossy Musashino Library card—and immediately checked out two graded Japanese short-story books.",
          },
          {
            type: "scene",
            title: "Budgeting a Weekend Trip at Kissaten Kohaku",
            location: "Kissaten Kohaku · Spreading Out Train Brochures",
            lines: [
              {
                speaker: "Mika",
                jp: "おお、図書館カード作ったんだ！あ、このガイドブック、次の旅行を計画するのにすごく便利だね。",
                markup:
                  "おお、{図書館|としょかん}カード{作|つく}ったんだ！あ、このガイドブック、{次|つぎ}の{旅行|りょこう}を{計画|けいかく}するのにすごく{便利|べんり}だね。",
                en: "Ooh, you made a library card! Oh, this guidebook is super convenient for planning our next trip.",
              },
              {
                speaker: "Leo",
                jp: "うん！でも、金沢へ行くのに新幹線だとけっこうお金がかかるよね。早めにホテルを予約しなきゃ！",
                markup:
                  "うん！でも、{金沢|かなざわ}へ{行|い}くのに{新幹線|しんかんせん}だとけっこうお{金|かね}がかかるよね。{早|はや}めにホテルを{予約|よやく}しなきゃ！",
                en: "Yeah! Though to go to Kanazawa by Shinkansen, it costs quite a bit of money, huh. I gotta book a hotel early!",
              },
              {
                speaker: "Mika",
                jp: "まだ二か月先だから、そんなに慌てる必要はないよ！ゆっくり探そう。",
                markup:
                  "まだ{二|に}か{月先|げつさき}だから、そんなに{慌|あわ}てる{必要|ひつよう}はないよ！ゆっくり{探|さが}そう。",
                en: "It's still two months away, so there's no need to rush that much! Let's search at our own pace.",
              },
            ],
            punchline:
              "Free library guidebooks + calm `必要はない` budgeting = Kanazawa trip officially on the calendar.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "V(dict) + のに",
        reading: "〜のに",
        meaning: "in order to ~, for doing ~",
        note: "Pairs with 便利, 役に立つ, 使う, かかる, 必要",
      },
      {
        word: "必要 (な)",
        reading: "ひつよう",
        meaning: "necessary, needed",
        note: "[Noun] が必要です = [Noun] is needed",
      },
      {
        word: "〜必要がある / 必要はない",
        reading: "〜ひつようがある",
        meaning: "need to do ~ / no need to do ~",
        note: "V(dictionary) + 必要がある",
      },
      {
        word: "〜なければならない",
        reading: "〜なければならない",
        meaning: "must do ~ (formal / official)",
        note: "Spoken casual contraction: 〜なきゃ",
      },
      {
        word: "確認する",
        reading: "かくにんする",
        meaning: "to confirm, verify, check",
        note: "住所を確認する = verify address",
      },
      {
        word: "在留カード",
        reading: "ざいりゅうカード",
        meaning: "residence card (for foreign residents)",
        note: "Essential ID in Japan for banks, phones, and libraries",
      },
      { word: "無料", reading: "むりょう", meaning: "free of charge", note: "Opposite: 有料 (ゆうりょう, paid)" },
      { word: "〜以内", reading: "〜いない", meaning: "within [time/amount]", note: "二週間以内に = within two weeks" },
      {
        word: "早めに",
        reading: "はやめに",
        meaning: "a bit early, ahead of time",
        note: "早めに予約する = book ahead of time",
      },
      {
        word: "詳しく",
        reading: "くわしく",
        meaning: "in detail, thoroughly",
        note: "詳しく調べる = look into in detail",
      },
    ],
    miniChecks: [
      {
        id: "l62-check-noni-purpose",
        prompt: "Which sentence uses のに to express PURPOSE / UTILITY ('for doing ~')?",
        choices: [
          "一生懸命勉強したのに、テストに落ちた。",
          "このナイフはパンを切るのに使います。",
          "日曜日なのに、会社へ行かないといけない。",
          "高いのに、すぐ壊れてしまった。",
        ],
        answerIndex: 1,
        explanation:
          "V(dict) + のに + 使う / 便利 / かかる / 必要 expresses purpose or utility ('used for cutting bread').",
      },
      {
        id: "l62-check-hitsuyou-verb",
        prompt: "How do you say 'There is no need to worry (心配する)' using 必要?",
        choices: [
          "心配して必要はありません。",
          "心配するが必要はありません。",
          "心配する必要はありません。",
          "心配した必要はありません。",
        ],
        answerIndex: 2,
        explanation: "Attach plain dictionary form directly before 必要はありません: 心配する必要はありません.",
      },
      {
        id: "l62-check-nakereba",
        prompt: "Which form is the formal/official equivalent of 返さないといけません ('must return')?",
        choices: [
          "返さなければなりません。",
          "返すなければなりません。",
          "返してなければなりません。",
          "返したなければなりません。",
        ],
        answerIndex: 0,
        explanation: "Turn the ない-form (返さない) into its ば-form (返さなければ) + なりません.",
      },
      {
        id: "l62-check-nakya",
        prompt: "Mika texts Leo そろそろ出かけなきゃ！ What full form is 〜なきゃ contracting?",
        choices: ["出かけなくてもいい", "出かけなければならない / いけない", "出かけたばかり", "出かける必要がある"],
        answerIndex: 1,
        explanation: "In casual conversation, 〜なければいけない / ならない contracts cleanly to 〜なきゃ!",
      },
    ],
    takeaway:
      "Use V(dictionary) + のに with utility, cost, time, and need predicates (便利, 使う, かかる, 必要) to state purpose ('for doing ~'); express objective need or no-need with [N] が必要 and V(dictionary) + 必要がある / 必要はない; and recognize formal obligation 〜なければいけない / 〜なければならない alongside its breezy spoken twin 〜なきゃ—giving you complete command over everyday Japanese utility, budgeting, library rules, civic paperwork, and workplace obligations without ever mixing up purpose のに with frustrated contrast のに in real Tokyo conversations, library visits, travel budgeting, or JLPT N4 grammar exams across Japan every week.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Distinguish purpose のに vs. contrast のに",
        reason: "See how the second half of the sentence reveals which のに is at work.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Review practical civic & library vocabulary",
        reason: "Practice readings for 確認, 無料, 以内, and 必要.",
      },
    ],
  },

  "commands-nasai-and-na": {
    slug: "commands-nasai-and-na",
    hook: {
      setting:
        "10:05 a.m. · Taking a JLPT practice test at a Kichijōji study meetup, then walking past a construction zone on the way to lunch",
      text: "Leo flips open his N4 practice exam booklet and sees a brisk instruction at the top of every page: **`正しい答えを選びなさい`** ('Choose the correct answer'). Two hours later, walking toward lunch, he spots a bold yellow construction sign screaming **`入るな！`** ('DO NOT ENTER!'). Neither one uses polite `〜てください` or `〜ないでください`! Welcome to **direct commands in Japanese**: firm, instructive **`V(ます-stem) + なさい`** (used by exams, parents, teachers, and warm elders like Kenji-san) and blunt, urgent **`V(dictionary) + な`** (used on danger signs, sports sidelines, and dramatic anime warnings). Knowing both keeps you reading signs like a native—and stops you from ever accidentally scolding a stranger!",
    },
    sections: [
      {
        id: "firm-guidance-nasai",
        heading: "Firm, Caring Instruction: V(ます-stem) + なさい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Building **`〜なさい`** is one of the easiest conjugations in Japanese: take ANY verb's **`ます`-stem** (`食べます` → `食べ`, `書きます` → `書き`, `します` → `し`, `来ます` → `き`) and snap on **`なさい`**!\n• **`早く寝なさい`** ('Go to sleep early!')\n• **`よく聞きなさい`** ('Listen carefully!')\n• **`次の質問に答えなさい`** ('Answer the following questions.')\n• **`ゆっくり休みなさい`** ('Get plenty of rest!')",
              "Notice the unmistakable **social hierarchy** baked into **`〜なさい`**! It comes from the honorific verb `なさる` ('to do'), yet in modern Japanese it is strictly **top-down guidance**:\n1. **Parents to children** (`手を洗いなさい` — 'Wash your hands!')\n2. **Teachers & exam instructions** (`鉛筆で書きなさい` — 'Write in pencil.')\n3. **Warm elders/mentors to younger regulars**—just like Kenji-san telling Leo `温かいお茶を飲んで落ち着きなさい` ('Drink some hot tea and relax!').",
              "Because **`〜なさい`** carries 'I'm the authority / elder guiding you' energy, **NEVER use `〜なさい` to your boss, a coworker, a store clerk, or a stranger!** Even to a friend your own age, `〜なさい` sounds like you're playfully pretending to be their mom. Use it to read exam instructions, understand parents and mentors, and keep **`〜てください`** / **`〜ていただけませんか`** for your own polite requests!",
            ],
          },
          {
            type: "examples",
            title: "Where You Actually Encounter 〜なさい in Real Japan",
            items: [
              {
                jp: "次の文章を読んで、質問に答えなさい。",
                markup: "{次|つぎ}の{文章|ぶんしょう}を{読|よ}んで、{質問|しつもん}に{答|こた}えなさい。",
                en: "Read the following passage and answer the questions.",
                literal: "Next passage reading, question-to answer-nasai.",
                note: "The #1 sentence printed on Japanese school exams and drills!",
              },
              {
                jp: "外から帰ったら、すぐ手を洗いなさい。",
                markup: "{外|そと}から{帰|かえ}ったら、すぐ{手|て}を{洗|あら}いなさい。",
                en: "When you get home from outside, wash your hands right away.",
                literal: "Outside-from return-once, right-away hands wash-nasai.",
                note: "Classic parent-to-child reminder.",
              },
              {
                jp: "風邪をひいているんだから、今日は早く寝なさいね。",
                markup: "{風邪|かぜ}をひいているんだから、{今日|きょう}は{早|はや}く{寝|ね}なさいね。",
                en: "Since you have a cold, go to bed early tonight, okay.",
                literal: "Cold have-because, today early sleep-nasai-right.",
                note: "Adding ね softens なさい into warm, caring advice from an elder.",
              },
            ],
          },
        ],
      },
      {
        id: "prohibitive-na",
        heading: "Blunt 'DON'T!' & Urgent Danger Signs: V(dictionary) + な",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now look at that bright yellow construction sign: **`入るな！`** ('DO NOT ENTER!'). Attaching short, sharp **`な`** directly to the **plain DICTIONARY form** of ANY verb creates Japan's strongest, bluntest **prohibitive command ('DON'T do V!')**:",
              "• **`触るな！`** ('DO NOT TOUCH!')\n• **`走るな！`** ('DON'T RUN!')\n• **`忘れるな！`** ('DON'T FORGET!')\n• **`諦めるな！`** ('DON'T GIVE UP!' — beloved sports & anime cheer!)\n• **`無理をするな`** ('Don't overdo it!')",
              "WAIT—catch the **CRITICAL pronunciation & grammar contrast** so you NEVER confuse prohibitive **`な`** with friendly **`なあ`** or casual **`〜な` (short for `なさい`)**:\n• **Dictionary form + sharp falling `な！`** = **DON'T!** (`食べるな！` — Don't eat it!; `行くな！` — Don't go!)\n• **ます-stem + soft `な`** = **casual short `なさい` = DO!** (`早く寝なよ` — 'Go to sleep early, okay!' from `寝なさい`!).\nLook at those two side by side: **`寝るな！`** (dictionary form = 'DON'T sleep!') vs. **`寝な！`** (ます-stem = 'Go to sleep!'). One single kana (`る`) flips 'Don't sleep!' into 'Go to sleep!'—what an awesome detail to spot early!",
            ],
          },
          {
            type: "pitfall",
            title: "Never Use 〜なさい or V(dict) + な to Polite Equals, Clerks, or Bosses!",
            wrong: {
              jp: "部長、ここに座りなさい。店員さん、忘れるな！",
              markup: "{部長|ぶちょう}、ここに{座|すわ}りなさい。{店員|てんいん}さん、{忘|わす}れるな！",
              literal: "Scolding your boss like a child and barking a danger-sign command at a store clerk!",
            },
            right: {
              jp: "部長、どうぞこちらにお座りください。店員さん、すみませんが忘れないでくださいね。",
              markup:
                "{部長|ぶちょう}、どうぞこちらにお{座|すわ}りください。{店員|てんいん}さん、すみませんが{忘|わす}れないでくださいね。",
              en: "Buchō, please have a seat here. Excuse me, please don't forget, okay!",
            },
            explanation:
              "なさい is top-down (teachers, parents, elders, exams) and V(dict) + な is blunt prohibition (danger signs, urgent warnings, sports cheers). For polite requests to adults, always stick to 〜てください / 〜ないでください / お〜ください.",
          },
          {
            type: "examples",
            title: "Spotting Prohibitive V(dictionary) + な in Signs, Sports & Drama",
            items: [
              {
                jp: "危険！この線から中に入るな！",
                markup: "{危険|きけん}！この{線|せん}から{中|なか}に{入|はい}るな！",
                en: "Danger! Do not enter past this line!",
                literal: "Danger! This line-from inside-to enter-DON'T!",
              },
              {
                jp: "最後まで諦めるな！きっと勝てるよ！",
                markup: "{最後|さいご}まで{諦|あきら}めるな！きっと{勝|か}てるよ！",
                en: "Don't give up until the end! You can surely win!",
                literal: "End-until give-up-DON'T! Surely can-win!",
                note: "In sports and cheering, 諦めるな！ is super warm and encouraging!",
              },
              {
                jp: "熱いから、やかんに触るなよ！",
                markup: "{熱|あつ}いから、やかんに{触|さわ}るなよ！",
                en: "It's hot, so don't touch the kettle!",
                literal: "Hot-because, kettle-to touch-DON'T-hey!",
                note: "Urgent safety warning where speed beats politeness!",
              },
            ],
          },
        ],
      },
      {
        id: "command-register-map",
        heading: "The Complete Japanese Request & Command Register Map",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Zoom out and admire the entire politeness staircase you now control from Lesson 27 through Lesson 63:\n• **Ultra-polite request**: `〜ていただけませんか` / `お〜ください`\n• **Standard polite request**: `〜てください` / `〜ないでください`\n• **Casual friend request**: `〜てね` / `〜ないでね`\n• **Firm top-down guidance**: `V(ます-stem) + なさい` (exams, parents, mentors)\n• **Urgent blunt prohibition**: `V(dictionary) + な！` (danger signs, emergencies, sports cheers).",
              "Having the whole staircase in one glance ensures you'll understand every sign, exam prompt, drama scene, and friend's warning—while always choosing the exact polite rung when it's your turn to speak!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Watch the One-Kana Flip: 寝るな！ vs. 寝な！",
            body: "• **`V(dictionary) + な`** = **DON'T!** (`食べるな！`, `走るな！`, `忘れるな！`)\n• **`V(ます-stem) + なさい`** (casual short: `Vます + な`) = **DO!** (`食べなさい` / `食べな`, `早く寝なさい` / `早く寝な`)",
          },
        ],
      },
      {
        id: "practice-exam-and-walk-scene",
        heading: "Practice Exam Morning & Construction-Zone Signs",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo from his Saturday N4 practice test to a bustling Kichijōji street—watching `なさい`, `な`, and `てください` each appear in their exact natural habitat.",
              "Notice one extra cultural nuance as you read both scenes: in Japanese sports stadiums, cheering crowds, and anime Pep Talks, prohibitive **`V(dictionary) + な！`** actually feels **passionate and encouraging**—like **`負けるな！`** ('Don't lose!') or **`諦めるな！`** ('Don't give up!') or Mika teasing Leo with **`そんな暗い顔をするなよ！`** ('Come on, don't make such a gloomy face!'). Adding **`よ`** at the end (`するなよ`, `忘れるなよ`) softens a stark warning sign into warm, brotherly or friendly banter among close peers.",
              "Meanwhile, keep **`V(ます-stem) + なさい`** strictly in its real-world lane: printed exam directions (`選びなさい`, `答えなさい`), parents guiding kids (`早く寝なさい`), and affectionate older mentors like Kenji-san (`お茶を飲んで落ち着きなさい`). Recognizing both forms instantly—without ever aiming them at a boss or store clerk—is a hallmark of genuine N4 cultural literacy! And remember the tiny one-kana mirror we spotted earlier: **`寝るな！`** (dictionary form + `な`) yells 'DON'T sleep!', whereas **`寝な！`** (`ます`-stem + `な`, shortened from `寝なさい`) warmly tells a tired friend 'Go to sleep!'—a single kana difference that is worth its weight in gold.",
            ],
          },
          {
            type: "scene",
            title: "Inside the N4 Practice Study Meetup",
            location: "Kichijōji Community Study Room · 10:05 a.m.",
            lines: [
              {
                speaker: "Teacher",
                jp: "はい、テストを始めます。問題用紙をよく読んで、正しい答えを一つ選びなさい。",
                markup:
                  "はい、テストを{始|はじ}めます。{問題用紙|もんだいようし}をよく{読|よ}んで、{正|ただ}しい{答|こた}えを{一|ひと}つ{選|えら}びなさい。",
                en: "Okay, we'll start the test. Read the question sheet carefully and choose one correct answer.",
              },
              {
                speaker: "Leo (whispering afterward)",
                jp: "ふぅ、終わった！最後の問題、本当に難しかったよ……",
                markup: "ふぅ、{終|お}わった！{最後|さいご}の{問題|もんだい}、{本当|ほんとう}に{難|むずか}しかったよ……",
                en: "Phew, finished! The last question was seriously tough…",
              },
              {
                speaker: "Mika",
                jp: "お疲れさま！ほら、そんな暗い顔をするなよ！きっと合格してるって！",
                markup:
                  "お{疲|つか}れさま！ほら、そんな{暗|くら}い{顔|かお}をするなよ！きっと{合格|ごうかく}してるって！",
                en: "Good work! Come on, don't make such a gloomy face! You've surely passed!",
              },
              {
                speaker: "Leo",
                jp: "あはは、ありがとう！結果が出るまで心配しないで、おいしいランチを食べに行こう！",
                markup:
                  "あはは、ありがとう！{結果|けっか}が{出|で}るまで{心配|しんぱい}しないで、おいしいランチを{食|た}べに{行|い}こう！",
                en: "Ahaha, thanks! Without worrying until the results come out, let's go eat a delicious lunch!",
              },
            ],
            punchline: "Mika's playful 暗い顔をするなよ ('Don't make a gloomy face!') instantly cheered Leo up.",
          },
          {
            type: "scene",
            title: "Walking Past the Street Work Zone",
            location: "Kichijōji Side Street · 12:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あっ、あそこの黄色い看板、読めるよ！『危険！ここに入るな』って書いてある！",
                markup:
                  "あっ、あそこの{黄色|きいろ}い{看板|かんばん}、{読|よ}めるよ！『{危険|きけん}！ここに{入|はい}るな』って{書|か}いてある！",
                en: "Oh, I can read that yellow sign over there! It says 'Danger! Do not enter here!'",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！工事中なんだね。あっちの白い看板には『自転車から降りて通ってください』って丁寧に書いてあるよ。",
                markup:
                  "ほんとだ！{工事中|こうじちゅう}なんだね。あっちの{白|しろ}い{看板|かんばん}には『{自転車|じてんしゃ}から{降|お}りて{通|とお}ってください』って{丁寧|ていねい}に{書|か}いてあるよ。",
                en: "You're right! It's under construction. On that white sign over there it politely says, 'Please dismount your bicycle and pass through.'",
              },
              {
                speaker: "Leo",
                jp: "すごいなあ、危ない場所は短い『入るな！』で、普通の案内は『〜てください』なんだね。",
                markup:
                  "すごいなあ、{危|あぶ}ない{場所|ばしょ}は{短|みじか}い『{入|はい}るな！』で、{普通|ふつう}の{案内|あんない}は『〜てください』なんだね。",
                en: "That's so cool—dangerous spots use short 'Don't enter!' while regular guidance uses 'please do ~!'",
              },
            ],
            punchline:
              "Even a random Tokyo sidewalk construction detour just became a crystal-clear live grammar textbook.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜なさい",
        reading: "〜なさい",
        meaning: "Do ~ (firm top-down instruction)",
        note: "V(ます-stem) + なさい; exams, parents, elders",
      },
      {
        word: "V(dict) + な",
        reading: "〜な",
        meaning: "Don't ~! (blunt prohibition / danger)",
        note: "Contrast with casual V(ます-stem) + な = Do ~!",
      },
      { word: "選ぶ", reading: "えらぶ", meaning: "to choose, select", note: "答えを選びなさい = Choose the answer" },
      {
        word: "文章",
        reading: "ぶんしょう",
        meaning: "passage, text, sentences",
        note: "次の文章を読んで = Read the following passage",
      },
      {
        word: "危険",
        reading: "きけん",
        meaning: "danger, dangerous",
        note: "Printed in red/yellow on warning signs everywhere",
      },
      {
        word: "工事中",
        reading: "こうじちゅう",
        meaning: "under construction",
        note: "工事 (construction) + 中 (in progress)",
      },
      {
        word: "問題用紙",
        reading: "もんだいようし",
        meaning: "exam question sheet",
        note: "用紙 (ようし) = form / sheet of paper",
      },
      { word: "結果", reading: "けっか", meaning: "result, outcome", note: "テストの結果 = test results" },
      { word: "やかん", reading: "やかん", meaning: "kettle", note: "熱いから触るなよ = It's hot so don't touch!" },
      { word: "通る", reading: "とおる", meaning: "to pass through, go along", note: "自転車から降りて通ってください" },
    ],
    miniChecks: [
      {
        id: "l63-check-nasai-form",
        prompt: "How does an exam prompt say 'Write (書く) your name here' using なさい?",
        choices: [
          "ここに名前を書くなさい。",
          "ここに名前を書いてなさい。",
          "ここに名前を書きなさい。",
          "ここに名前を書かなさい。",
        ],
        answerIndex: 2,
        explanation: "なさい always attaches to the ます-stem (書き + なさい → 書きなさい).",
      },
      {
        id: "l63-check-prohibitive-na",
        prompt: "What does the warning sign ここに車を止めるな！ mean?",
        choices: [
          "Please park your car here.",
          "Do not park your car here!",
          "You may park your car here.",
          "I wonder if you can park here.",
        ],
        answerIndex: 1,
        explanation: "Plain dictionary form (止める) + な creates a blunt prohibition: 'Do not park here!'",
      },
      {
        id: "l63-check-contrast-flip",
        prompt: "Compare 寝るな！ and 寝な！ — what is the difference?",
        choices: [
          "Both mean 'Go to sleep!'",
          "寝るな！ means 'DON'T sleep!' (dict + な), while 寝な！ means 'Go to sleep!' (short for 寝なさい).",
          "Both mean 'Don't sleep!'",
          "寝るな！ is more polite than 寝な！",
        ],
        answerIndex: 1,
        explanation:
          "Dictionary form + な = DON'T (寝るな!); ます-stem + な = casual DO (寝な!, shortened from 寝なさい).",
      },
      {
        id: "l63-check-register",
        prompt: "Which situation is APPROPRIATE for using 〜なさい?",
        choices: [
          "Asking your department manager to review a file",
          "Ordering iced coffee from a café clerk",
          "An exam booklet instructing students to read a passage",
          "Asking a stranger for directions to the station",
        ],
        answerIndex: 2,
        explanation:
          "なさい is top-down guidance (exams, teachers, parents, elders)—never use it to bosses, clerks, or strangers.",
      },
    ],
    takeaway:
      "Recognize both direct command forms on sight: V(ます-stem) + なさい for firm top-down guidance (exams, parents, warm elders) and V(dictionary) + な for blunt prohibitions (danger signs, urgent safety warnings, and energetic sports cheers)—while keeping 〜てください and 〜ていただけませんか for your own polite requests to adults, coworkers, clerks, and bosses so you read every sign effortlessly while always striking the right respectful tone in every Tokyo setting.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Practice ます-stems vs. dictionary forms",
        reason: "Keeping ます-stem (寝な) and dictionary form (寝るな) sharp prevents hilarious reversals.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Review street-sign & exam vocabulary",
        reason: "Check readings for 危険, 工事中, 文章, and 選ぶ.",
      },
    ],
  },

  "possibility-certainty-hazu": {
    slug: "possibility-certainty-hazu",
    hook: {
      setting:
        "4:20 p.m. · Leo's office desk, refreshing his inbox nervously after sending his first Japanese presentation draft to Buchō Takahashi",
      text: "Ten minutes have passed with zero reply from Buchō Takahashi, and Leo's brain is running through the entire Japanese **Certainty Meter**! At 40% confidence: 'Maybe he hasn't seen it yet' (**`まだ見ていないかもしれない`**). At 80% confidence: 'He's surely busy in a meeting' (**`きっと会議中だ`**). At 90% logical certainty: 'He *should* have received the email—I checked the address twice!' (**`届いているはずだ`**). And at 0% logical impossibility: 'There's *no way* I sent it to the wrong person!' (**`間違えたはずがない`**). Master **`かもしれない`**, **`きっと`**, **`はずだ`**, and **`はずがない`** today, and you can express every shade of doubt, logic, and confidence cleanly.",
    },
    sections: [
      {
        id: "maybe-kamoshirenai",
        heading: "Cautious 'Maybe / Might': 〜かもしれない (Spoken 〜かも)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Whenever something is **possible (~30–50% chance)**—maybe it'll rain, maybe Leo forgot his wallet, maybe Buchō is in a meeting—attach **`かもしれません`** (plain: **`かもしれない`**; breezy casual: **`かも！`**) directly to **plain forms**!",
              "Watch the exact attachment rule—remember our **`か` rule** from `かどうか` and `かな` (**nouns & な-adjectives DROP `だ`!**):\n• **Verb**: `雨が降るかもしれません` ('It might rain'), `もう帰ったかもしれません` ('He might have already gone home')\n• **い-adjective**: `この靴は少し高いかもしれません` ('These shoes might be a bit expensive')\n• **な-adjective**: `明日は暇かもしれません` ('Tomorrow I might be free' — no `だ`!)\n• **Noun**: `今日は休みかもしれません` ('It might be closed today' — no `だ`!).",
              "Notice how polite and humble **`〜かもしれません`** also sounds when softening an opinion or gentle warning! Saying **`ちょっと難しいかもしれません`** ('It might be a little difficult') sounds far warmer and more tactful in a Japanese office than bluntly declaring `無理です！` ('Impossible!').",
            ],
          },
          {
            type: "examples",
            title: "Expressing Possibility With 〜かもしれません / 〜かも",
            items: [
              {
                jp: "午後は雨が降るかもしれませんから、傘を持っていきましょう。",
                markup: "{午後|ごご}は{雨|あめ}が{降|ふ}るかもしれませんから、{傘|かさ}を{持|も}っていきましょう。",
                en: "It might rain in the afternoon, so let's take umbrellas.",
                literal: "Afternoon rain fall-might-because, umbrella take-let's.",
              },
              {
                jp: "あ、電車にスマホを忘れたかもしれません！",
                markup: "あ、{電車|でんしゃ}にスマホを{忘|わす}れたかもしれません！",
                en: "Oh, I might have left my smartphone on the train!",
                literal: "Oh, train-on smartphone forgot-might!",
              },
              {
                jp: "その店は人気だから、今日は混んでいるかもよ。",
                markup: "その{店|みせ}は{人気|にんき}だから、{今日|きょう}は{混|こ}んでいるかもよ。",
                en: "That shop is popular, so it might be crowded today!",
                literal: "That shop popular-because, today crowded-might-hey.",
                note: "Casual かも (short for かもしれない) is everywhere in daily Tokyo speech!",
              },
            ],
          },
        ],
      },
      {
        id: "logical-expectation-hazu-da",
        heading: "Logical Certainty ('It Should Be / Must Be'): 〜はずだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now crank the certainty meter up to **90% based on solid logic or facts**! **`〜はずです`** (plain: **`〜はずだ`**) means **'It should be ~ / It's supposed to be ~ / I'm logically sure that ~'**—because you have a clear reason (a schedule, a receipt, a fact you know)!",
              "Because **`はず` (筈)** is a noun, words connect right in front of it like a regular noun modifier:\n• **Verb**: plain form + **`はずです`** (`もうすぐ着くはずです` — 'It should arrive any second now'; `昨日送ったはずです` — 'I should have sent it yesterday')\n• **い-adjective**: keeps `い` (`この店はおいしいはずです` — 'This shop should be delicious!')\n• **な-adjective**: takes **`な`** (`彼は日本が好きなはずです` — 'He should like Japan!')\n• **Noun**: takes **`の`** (`明日は休みのはずです` — 'Tomorrow is supposed to be a holiday!').",
              "And watch one super-vivid past-tense twist: **`〜はずだったのに`** ('It was *supposed* to be ~, yet…!') captures classic surprise when reality breaks the plan: **`三時に着くはずだったのに、まだ来ない！`** ('He was supposed to arrive at 3:00, yet he still isn't here!'). *(Quick tip: pair **`きっと`** 'surely' with `〜はずだ` or `〜でしょう` when cheering someone on: **`きっと大丈夫なはずだよ！`** 'It's surely going to be fine!')*",
            ],
          },
          {
            type: "pitfall",
            title: "Use なはず (な-Adj) & のはず (Noun) Before はずだ — And Drop だ Before かもしれない!",
            wrong: {
              jp: "明日は休みはずだ。明日は休みだかもしれない。",
              markup: "{明日|あした}は{休|やす}みはずだ。{明日|あした}は{休|やす}みだかもしれない。",
              literal: "Missing の before noun はず, and unwanted だ before かもしれない.",
            },
            right: {
              jp: "明日は休みのはずだ。明日は休みかもしれない。",
              markup: "{明日|あした}は{休|やす}みのはずだ。{明日|あした}は{休|やす}みかもしれない。",
              en: "Tomorrow is supposed to be a holiday. Tomorrow might be a holiday.",
            },
            explanation:
              "はず is a noun (so nouns take のはず and な-adj take なはず). かもしれない drops だ cleanly (休みかもしれない, 静かかもしれない).",
          },
        ],
      },
      {
        id: "impossibility-hazu-ga-nai",
        heading: "Logical Impossibility ('There's No Way!'): 〜はずがない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now slam the meter to **0% logical impossibility**: **`〜はずがありません`** (plain: **`〜はずがない`**) = **'There is no way that ~ / It's impossible that ~!'**",
              "• **`鍵はさっきポケットに入れたから、ないはずがありません！`** ('I put my keys in my pocket a second ago, so there's no way they're not there!')\n• **`健司さんがそんなことを言うはずがないよ`** ('There's no way Kenji-san would say something like that!')\n• **`毎日あんなに勉強したんだから、不合格のはずがない！`** ('You studied so hard every day, so there's no way you failed!')",
              "Notice the neat contrast between **`〜ないはずだ`** ('It should NOT be ~' — expecting a negative outcome, e.g. `今日は雨が降らないはずだ` 'It shouldn't rain today') vs. **`〜はずがない`** ('There is NO WAY that ~' — strong logical denial!). Both follow the exact same `の / な` connection rules before `はず`!",
            ],
          },
          {
            type: "examples",
            title: "Logic & Impossibility With 〜はずだ & 〜はずがない",
            items: [
              {
                jp: "さっきメールを送ったので、もう届いているはずです。",
                markup: "さっきメールを{送|おく}ったので、もう{届|とど}いているはずです。",
                en: "I sent the email a moment ago, so it should have arrived already.",
                literal: "Just-now email sent-because, already arrived-should-be.",
              },
              {
                jp: "こんな簡単な漢字、レオが間違えるはずがないよ！",
                markup: "こんな{簡単|かんたん}な{漢字|かんじ}、レオが{間違|まちが}えるはずがないよ！",
                en: "There's no way Leo would get such an easy kanji wrong!",
                literal: "Such easy kanji, Leo mistake-way-does-not-exist!",
              },
              {
                jp: "五時に終わるはずだったのに、まだ仕事が残っています。",
                markup: "{五時|ごじ}に{終|お}わるはずだったのに、まだ{仕事|しごと}が{残|のこ}っています。",
                en: "It was supposed to finish at 5:00, yet work is still left!",
                literal: "5-o'clock-at finish-was-supposed-even-though, still work remains.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Japanese Certainty Meter (0% → 95%)",
            body: "• **0% (No way!)**: `〜はずがない / はずがありません`\n• **30–50% (Maybe)**: `〜かもしれない / かも` (drops `だ`)\n• **80% (Surely!)**: `きっと〜でしょう / 〜よ`\n• **90% (Logically should be)**: `〜はずだ / はずです` (`なはず` for な-adj, `のはず` for nouns)",
          },
        ],
      },
      {
        id: "waiting-for-buchos-email",
        heading: "Waiting for Buchō Takahashi's Slide Feedback",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sit beside Leo's desk as he refreshes his inbox every twelve seconds—watching `かもしれない`, `きっと`, `はずだ`, and `はずがない` turn office jitters into a big win.",
              "Before you peek at Leo's inbox, catch one super-helpful contrast between **`〜はずです`** and Lesson 38's **`〜でしょう`**! Both express strong confidence, yet they come from **two different sources**. **`〜でしょう`** ('probably') is a general prediction or personal guess (`明日は晴れるでしょう` — 'It'll probably be sunny tomorrow'). **`〜はずです`** ('should be / is supposed to be') ALWAYS rests on **concrete logic, schedules, or evidence you already know** (`さっきメールを送ったので、もう届いているはずです` — 'I sent the email a minute ago, so logically it should have arrived already!').",
              "Notice too how **`もしかして`** ('by any chance / could it be…') teams up naturally with **`〜かもしれません`** (`もしかして、何かミスがあったかもしれません` — 'Could there by any chance have been some mistake?'), while **`きっと`** ('surely / I bet!') boosts confidence warmly when encouraging a friend (`きっとすぐいい返事が来ますよ！`). Mastering all four rungs of the certainty meter lets you sound thoughtful, logical, and genuinely natural in both work and friendships! One final tip: whenever reality disappoints a solid logical expectation—like a package that was supposed to arrive yesterday or a meeting that was supposed to end at 5:00—pair **`はずだった`** with Lesson 52's **`のに`** (`五時に終わるはずだったのに！`) for instant, idiomatic N4 fluency.",
            ],
          },
          {
            type: "examples",
            title: "Comparing かもしれない, きっと & はずだ in Everyday Scenarios",
            items: [
              {
                jp: "もしかして、今日は店が休みかもしれません。",
                markup: "もしかして、{今日|きょう}は{店|みせ}が{休|やす}みかもしれません。",
                en: "By any chance, the shop might be closed today.",
                literal: "By-chance, today shop holiday-might-be.",
              },
              {
                jp: "毎日あんなに練習したんだから、きっと上手なはずです。",
                markup: "{毎日|まいにち}あんなに{練習|れんしゅう}したんだから、きっと{上手|じょうず}なはずです。",
                en: "Since you practiced that much every day, you're surely good at it!",
                literal: "Every-day that-much practiced-because, surely skillful-should-be.",
                note: "な-adjective 上手 takes な before はず → 上手なはずです.",
              },
            ],
          },
          {
            type: "scene",
            title: "Refreshing the Inbox at 4:25 p.m.",
            location: "Leo's Office · 4th Floor Desk Row",
            lines: [
              {
                speaker: "Leo",
                jp: "佐藤さん、さっき部長に発表の資料を送ったんですが、まだ返事がないんです。もしかして、何か大きなミスがあったかもしれません……",
                markup:
                  "{佐藤|さとう}さん、さっき{部長|ぶちょう}に{発表|はっぴょう}の{資料|しりょう}を{送|おく}ったんですが、まだ{返事|へんじ}がないんです。もしかして、{何|なに}か{大|おお}きなミスがあったかもしれません……",
                en: "Sato-san, I sent my presentation slides to Buchō a little while ago, and there's no reply yet. Maybe there was some big mistake…",
              },
              {
                speaker: "Sato-san",
                jp: "大丈夫ですよ！二人で二回も確認したんだから、大きなミスがあるはずがありません！部長は今、会議中なのかもしれませんね。",
                markup:
                  "{大丈夫|だいじょうぶ}ですよ！{二人|ふたり}で{二回|にかい}も{確認|かくにん}したんだから、{大|おお}きなミスがあるはずがありません！{部長|ぶちょう}は{今|いま}、{会議中|かいぎちゅう}なのかもしれませんね。",
                en: "You're fine! The two of us checked it twice, so there's no way there's a big mistake! Buchō might just be in a meeting right now.",
              },
              {
                speaker: "Leo",
                jp: "そういえば、四時から会議の予定だったはずです！よかった、少し安心しました。",
                markup:
                  "そういえば、{四時|よじ}から{会議|かいぎ}の{予定|よてい}だったはずです！よかった、{少|すこ}し{安心|あんしん}しました。",
                en: "Come to think of it, he was supposed to have a meeting from 4:00! Phew, I feel a little relieved.",
              },
              {
                speaker: "Sato-san",
                jp: "ほら、五時には会議が終わるはずだから、きっとすぐいい返事が来ますよ！",
                markup:
                  "ほら、{五時|ごじ}には{会議|かいぎ}が{終|お}わるはずだから、きっとすぐいい{返事|へんじ}が{来|き}ますよ！",
                en: "See, the meeting should end at 5:00, so a great reply will surely come right away!",
              },
            ],
            punchline:
              "At 5:03 p.m., Leo's inbox chimed with Buchō's reply: 'とてもわかりやすい！完璧です！' ('Super clear! Spotless!').",
          },
          {
            type: "scene",
            title: "Celebrating at Kissaten Kohaku",
            location: "Kissaten Kohaku · 6:10 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、部長にほめられたんだ！おめでとう！きっとうまくいくはずだと思ってたよ！",
                markup:
                  "わあ、{部長|ぶちょう}にほめられたんだ！おめでとう！きっとうまくいくはずだと{思|おも}ってたよ！",
                en: "Whoa, Buchō praised you! Congrats! I thought it would surely go well!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！最初は緊張して失敗するかもって思ったけど、ちゃんと準備してよかったよ。",
                markup:
                  "ありがとう！{最初|さいしょ}は{緊張|きんちょう}して{失敗|しっぱい}するかもって{思|おも}ったけど、ちゃんと{準備|じゅんび}してよかったよ。",
                en: "Thanks! At first I was nervous and thought I might mess up, so I'm glad I prepared properly.",
              },
              {
                speaker: "Mika",
                jp: "よし、来週の本番も絶対大丈夫！レオが準備を忘れるはずがないもんね！",
                markup:
                  "よし、{来週|らいしゅう}の{本番|ほんばん}も{絶対|ぜったい}{大丈夫|だいじょうぶ}！レオが{準備|じゅんび}を{忘|わす}れるはずがないもんね！",
                en: "Alright, next week's actual presentation will definitely be great too! There's no way you'd forget to prep!",
              },
            ],
            punchline:
              "From 40% nervous かも to 100% confident celebration—Leo now has the whole Japanese certainty meter at his fingertips.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜かもしれない (〜かも)",
        reading: "〜かもしれない",
        meaning: "might ~, maybe ~",
        note: "Attaches to plain forms; nouns & な-adj drop だ",
      },
      {
        word: "〜はずだ / はずです",
        reading: "〜はずだ",
        meaning: "should be ~, is supposed to be ~ (logical)",
        note: "な-adj takes なはず; nouns take のはず",
      },
      {
        word: "〜はずがない",
        reading: "〜はずがない",
        meaning: "there is no way ~, impossible that ~",
        note: "Strong logical denial",
      },
      {
        word: "もしかして",
        reading: "もしかして",
        meaning: "by any chance, could it be that…",
        note: "Pairs naturally with 〜かもしれない",
      },
      {
        word: "発表",
        reading: "はっぴょう",
        meaning: "presentation, announcement",
        note: "発表の資料 = presentation slides/materials",
      },
      { word: "返事", reading: "へんじ", meaning: "reply, response", note: "返事が来る = a reply arrives" },
      {
        word: "会議中",
        reading: "かいぎちゅう",
        meaning: "in the middle of a meeting",
        note: "Noun + 中 (ちゅう) = in the middle of ~",
      },
      { word: "緊張する", reading: "きんちょうする", meaning: "to get nervous, tense", note: "発表の前は緊張します" },
      {
        word: "失敗する",
        reading: "しっぱいする",
        meaning: "to fail, make a mistake",
        note: "Opposite: 成功する (せいこうする, succeed)",
      },
      {
        word: "本番",
        reading: "ほんばん",
        meaning: "the real thing, actual performance/exam",
        note: "Contrast with 練習 (practice)",
      },
    ],
    miniChecks: [
      {
        id: "l64-check-kamo-noun",
        prompt: "How do you say 'That person might be a teacher (先生)'?",
        choices: [
          "あの人は先生だかもしれません。",
          "あの人は先生かもしれません。",
          "あの人は先生のかもしれません。",
          "あの人は先生なかもしれません。",
        ],
        answerIndex: 1,
        explanation: "Before かもしれない, nouns and な-adjectives DROP だ: 先生かもしれません.",
      },
      {
        id: "l64-check-hazu-noun",
        prompt: "How do you say 'The station is supposed to be nearby (近く)' using はずです?",
        choices: ["駅は近くはずだ。", "駅は近くのはずです。", "駅は近くだはずです。", "駅は近くなはずです。"],
        answerIndex: 1,
        explanation: "近く is a noun, so it connects to the noun はず with の: 近くのはずです.",
      },
      {
        id: "l64-check-hazuganai",
        prompt:
          "Your friend says 'Maybe Mika forgot your birthday.' You know Mika never forgets birthdays. Which reply fits?",
        choices: [
          "ミカが忘れるはずです！",
          "ミカが忘れるはずがありません！",
          "ミカが忘れるかもしれません！",
          "ミカが忘れないはずがありません！",
        ],
        answerIndex: 1,
        explanation: "Strong logical impossibility ('There's no way Mika would forget!') uses 〜はずがありません.",
      },
      {
        id: "l64-check-hazudattanoni",
        prompt: "What does パッケージは昨日届くはずだったのに、まだ来ません mean?",
        choices: [
          "The package might arrive yesterday.",
          "The package was supposed to arrive yesterday, yet it still hasn't come!",
          "There is no way the package will arrive.",
          "Please send the package yesterday.",
        ],
        answerIndex: 1,
        explanation:
          "はずだったのに expresses a logical expectation in the past that failed to happen ('was supposed to, yet...').",
      },
    ],
    takeaway:
      "Dial in your exact level of confidence with four crisp N4 markers: 〜かもしれない (casual 〜かも, dropping だ) for 30–50% possibility, きっと for warm confidence, 〜はずだ (なはず / のはず) for 90% logical expectation, and 〜はずがない for 0% logical impossibility—and combine はずだったのに whenever reality breaks a logical schedule, turning everyday guesses, office updates, and friendly reassurance into natural, confident N4 Japanese every single day at work, in cafés, and with friends across Tokyo whenever you weigh everyday possibilities and logic.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect かもしれない & はずだ in context",
        reason: "See how certainty markers attach cleanly to nouns, adjectives, and verbs.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice N4 workplace & emotion vocabulary",
        reason: "Drill 発表, 返事, 緊張, 失敗, and 本番.",
      },
    ],
  },
};
