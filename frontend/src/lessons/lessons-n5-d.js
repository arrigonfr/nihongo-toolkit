// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "polite-prefixes-and-how-to": {
    slug: "polite-prefixes-and-how-to",
    hook: {
      setting:
        "3:12 p.m. · Counter of Kissaten Kohaku, where Leo is staring at a handwritten Japanese menu and a wooden chopsticks wrapper",
      text: "Leo has noticed something suspicious about everyday Japanese nouns: half of them seem to wear a tiny ceremonial hat. Tea isn't just `茶`, it's **`お茶`**. Water at a restaurant is **`お水`**. Money is **`お金`**. Meanwhile, someone's family is **`ご家族`** and their address is **`ご住所`**—never `お家族`! Even better, when Leo points at a puzzling kanji on the menu and asks how to read it, Kenji-san doesn't give him a five-clause sentence—he just smiles and says, **`この漢字の読み方は……`** ('The way of reading this kanji is…'). Today we unlock two ultra-clean word-building shortcuts that immediately elevate your N5 Japanese: polite prefixes **`お` / `ご`** and the 'how-to' noun maker **`〜方 (かた)`**.",
    },
    sections: [
      {
        id: "o-and-go-prefixes",
        heading: "Polite Hats on Nouns: Native お vs. Sino-Japanese ご",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese, attaching **`お`** or **`ご`** (both written with the honorific kanji **御**, though almost always left in hiragana!) adds a layer of warmth, elegance, or respect to a noun. Sometimes it shows respect to *the listener's* belongings (`ご家族` — your family, `お名前` — your name, `ご住所` — your address). Other times it simply beautifies everyday cultural staples (`お茶` — tea, `お酒` — alcohol/sake, `お金` — money, `お花` — flowers, `おにぎり` — rice ball) so firmly that dropping the `お` sounds strangely blunt.",
              "So how do you know whether a noun wears **`お`** or **`ご`**? Remember Lesson 8 (*How Kanji Actually Work*)! The rule mirrors Japan's two vocabulary layers with remarkable accuracy:\n• **Native Japanese words (kun'yomi, usually 1 kanji or hiragana)** wear **`お`**: `お茶` (tea), `お水` (water), `お金` (money), `お名前` (name), `お仕事` (work), `お休み` (rest/day off), `お元気` (well-being — one famous exception!).\n• **Chinese-origin compound words (on'yomi, usually 2 kanji)** wear **`ご`**: `ご家族` (family), `ご住所` (address), `ご両親` (parents), `ご案内` (guidance), `ご注文` (order), `ご旅行` (trip).",
              "Watch out for two easy guardrails so you never over-decorate a noun: first, **never put `お` or `ご` on Western Katakana loanwords** (no `おコーヒー` or `ごホテル`—though `おトイレ` does sneak into casual speech!). Second, **never put respectful `お` or `ご` on your *own* family or actions** when speaking humbly: ask a friend `ご家族はお元気ですか` ('Is your family well?'), then reply `ええ、家族は元気です` ('Yes, my family is well'—dropping `ご` for your own side!). Beautification words like `お茶`, `お金`, and `ご飯`, however, keep their `お` even when talking about yourself.",
            ],
          },
          {
            type: "examples",
            title: "Everyday お & ご Words You Hear Every Single Day",
            items: [
              {
                jp: "お名前とご住所をここに書いてください。",
                markup: "お{名前|なまえ}とご{住所|じゅうしょ}をここに{書|か}いてください。",
                en: "Please write your name and address here.",
                literal: "Honorable-name and honorable-address (object) here-at write-please.",
                note: "Native 名前 takes お; Sino-Japanese compound 住所 takes ご.",
              },
              {
                jp: "すみません、お水をもう一杯ください。",
                markup: "すみません、お{水|みず}をもう{一杯|いっぱい}ください。",
                en: "Excuse me, one more glass of water, please.",
                literal: "Excuse-me, polite-water (object) more one-cup please.",
                note: "At restaurants, お水 sounds much softer and more natural than bare 水.",
              },
              {
                jp: "ご注文はお決まりですか。",
                markup: "ご{注文|ちゅうもん}はお{決|き}まりですか。",
                en: "Have you decided on your order?",
                literal: "Honorable-order as-for honorable-decided is-?",
                note: "You will hear this exact phrase in nearly every Japanese restaurant!",
              },
              {
                jp: "お仕事は毎日忙しいですか。",
                markup: "お{仕事|しごと}は{毎日|まいにち}{忙|いそが}しいですか。",
                en: "Is your job busy every day?",
                literal: "Honorable-work as-for, every-day busy is-?",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "The Tiny List of Famous お Exceptions",
            body: "A handful of everyday on'yomi words became so deeply loved in daily home life that they switched to **お** instead of **ご**: **`お電話`** (telephone), **`お元気`** (healthy/energetic), **`お天気`** (weather), **`お時間`** (time), **`お料理`** (cooking), and **`お勉強`** (studying). Treat those six as honorary native VIPs and the rule holds almost everywhere else!",
          },
        ],
      },
      {
        id: "verb-stem-plus-kata",
        heading: "Turning Any Verb Into 'How to Do X': V(ます-stem) + 方 (かた)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember `どうやって` ('how / by what method?') from Lesson 16? Now meet its sleek, pocket-sized twin: **`V(ます-stem) + 方 (かた)`**, which turns *any* action verb directly into a noun meaning **'the way of doing X / how to do X'**!",
              "Building it takes two seconds flat—take the polite `ます` form, chop off `ます`, and snap on **`方 (かた)`**:\n• `読みます` → **`読み方 (よみかた)`** (how to read / reading)\n• `書きます` → **`書き方 (かきかた)`** (how to write / stroke style)\n• `食べます` → **`食べ方 (たべかた)`** (how to eat)\n• `使います` → **`使い方 (つかいかた)`** (how to use)\n• `作ります` → **`作り方 (つくりかた)`** (how to make / recipe)\n• `行きます` → **`行き方 (いきかた)`** (how to get there / directions)",
              "Because **`〜方` creates a pure noun**, notice what happens to the object in front of it! Instead of `を`, you link the object to `〜方` with **`の`**: `漢字を読む` ('read kanji') becomes **`この漢字の読み方`** ('how to read this kanji'). `アプリを使う` ('use the app') becomes **`このアプリの使い方を教えてください`** ('Please teach me how to use this app'). Even `する` verbs work smoothly: `勉強します` → **`勉強の仕方 (しかた)`** ('how to study')!",
              "Pause and appreciate how much smoother `〜方` makes daily questions. Instead of stumbling through a long verb clause, you can point at an unfamiliar ticket machine, a strange seasonal fruit, or a tricky kanji and simply ask **`これの使い方を教えてください`** ('Please show me how to use this') or **`この字の読み方がわかりません`** ('I don't know how to read this character').",
            ],
          },
          {
            type: "pitfall",
            title: "Use の (Not を) Directly Before 〜方!",
            wrong: {
              jp: "この漢字を読み方がわかりません。",
              markup: "この{漢字|かんじ}を{読|よ}み{方|かた}がわかりません。",
              literal: "Using verb particle を right in front of the noun 読み方.",
            },
            right: {
              jp: "この漢字の読み方がわかりません。",
              markup: "この{漢字|かんじ}の{読|よ}み{方|かた}がわかりません。",
              en: "I don't know how to read this kanji.",
            },
            explanation:
              "Once you attach 方 (かた), the verb becomes a noun ('way of reading'). Nouns connect to other nouns with の (この漢字の読み方), not を.",
          },
          {
            type: "examples",
            title: "High-Mileage 〜方 Phrases for Real Life in Japan",
            items: [
              {
                jp: "すみません、この切符の買い方を教えてください。",
                markup: "すみません、この{切符|きっぷ}の{買|か}い{方|かた}を{教|おし}えてください。",
                en: "Excuse me, please show me how to buy this ticket.",
                literal: "Excuse-me, this ticket's buying-way (object) teach-please.",
              },
              {
                jp: "美味しいコーヒーの淹れ方を知っていますか。",
                markup: "{美味|おい}しいコーヒーの{淹|い}れ{方|かた}を{知|し}っていますか。",
                en: "Do you know how to brew delicious coffee?",
                literal: "Delicious coffee's brewing-way (object) know-?",
              },
              {
                jp: "ミカさんは話し方がとても優しいです。",
                markup: "ミカさんは{話|はな}し{方|かた}がとても{優|やさ}しいです。",
                en: "Mika's way of speaking is very gentle.",
                literal: "Mika-san as-for, speaking-way (subject) very gentle is.",
                note: "〜方 also describes someone's personal style (歩き方 = way of walking, 笑い方 = way of laughing)!",
              },
              {
                jp: "漢字の上手な勉強の仕方がありますか。",
                markup: "{漢字|かんじ}の{上手|じょうず}な{勉強|べんきょう}の{仕方|しかた}がありますか。",
                en: "Is there a good way to study kanji?",
                literal: "Kanji's skillful study's doing-way exists-?",
                note: "For する-verbs, use [Noun] の仕方 (しかた)!",
              },
            ],
          },
        ],
      },
      {
        id: "when-to-use-kata-vs-douyatte",
        heading: "〜方 vs. どうやって: Which One Should You Pick?",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Both `どうやって` (Lesson 16) and `〜方` ask 'how to do something,' and in many situations both work beautifully! Still, noticing their slight angle makes you sound extra sharp: **`どうやって〜ますか`** is a direct action question ('How do I eat this?'), while **`〜方`** treats the *method itself as a thing* you can talk about, praise, look up, or ask someone to teach you (`食べ方を調べる` — look up how to eat it; `書き方がきれい` — your way of writing is neat; `使い方が簡単` — it's easy to use).",
              "Anytime you want to say 'the way of doing X is easy / difficult / interesting / unknown,' you *need* the noun `〜方`—you can't put `どうやって` in front of `簡単です`! That's why `使い方が簡単です` ('It's easy to use') and `行き方がわかりません` ('I don't know how to get there') are two of the most practical sentences you will ever learn.",
            ],
          },
          {
            type: "scene",
            title: "Coffee-Brewing Secrets at Kissaten Kohaku",
            location: "Kissaten Kohaku · Pour-Over Bar",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、このメニューの「抹茶」の読み方は「まっちゃ」ですか。",
                markup:
                  "{健司|けんじ}さん、このメニューの「{抹茶|まっちゃ}」の{読|よ}み{方|かた}は「まっちゃ」ですか。",
                en: "Kenji-san, is the reading of 抹茶 on this menu 'matcha'?",
              },
              {
                speaker: "Kenji-san",
                jp: "そうそう、大正解！あ、ついでに美味しいコーヒーの淹れ方も見ていくかい？",
                markup:
                  "そうそう、{大正解|だいせいかい}！あ、ついでに{美味|おい}しいコーヒーの{淹|い}れ{方|かた}も{見|み}ていくかい？",
                en: "Yep, spot on! Oh, while you're here, want to watch how to brew great coffee too?",
              },
              {
                speaker: "Leo",
                jp: "ぜひ！お湯の温度とか、注ぎ方が大事なんですね。",
                markup: "ぜひ！お{湯|ゆ}の{温度|おんど}とか、{注|そそ}ぎ{方|かた}が{大事|だいじ}なんですね。",
                en: "Definitely! So the hot-water temperature and the way you pour really matter.",
              },
              {
                speaker: "Kenji-san",
                jp: "その通り。あ、ご両親にもお土産にこの豆を持っていくといいよ。",
                markup:
                  "その{通|とお}り。あ、ご{両親|りょうしん}にもお{土産|みやげ}にこの{豆|まめ}を{持|も}っていくといいよ。",
                en: "Exactly right. Oh, it'd be nice to bring these beans as a souvenir for your parents too.",
              },
            ],
            punchline:
              "Leo tried pouring hot water in a slow spiral, spilled exactly three drops, and Kenji-san declared him an official apprentice.",
          },
        ],
      },
      {
        id: "putting-prefixes-in-context",
        heading: "Polite Shopping & Café Etiquette in Action",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Next time you walk into a Japanese tea shop, bakery, or stationery store, listen closely to how often `お` and `ご` float through the air—and how effortlessly `〜方` lets you ask for help without hesitation. Here is Leo testing both skills at a tiny green-tea shop down the block.",
              "Notice also how Japanese speakers combine `お` and `ご` with polite service verbs (`お召し上がりください` — please enjoy; `ご包装` — gift wrapping) to create that signature warm hospitality you feel in every Tokyo neighborhood shop. Even if you only produce everyday staples like `お茶`, `お水`, `お名前`, and `ご家族` yourself right now, your ears will suddenly catch dozens of extra polite words every single day.",
            ],
          },
          {
            type: "scene",
            title: "Buying Loose-Leaf Tea on Nakamichi-dōri",
            location: "Traditional Green Tea Shop · Kichijōji",
            lines: [
              {
                speaker: "Shopkeeper",
                jp: "いらっしゃいませ。どうぞ、冷たいお茶をお召し上がりください。",
                markup: "いらっしゃいませ。どうぞ、{冷|つめ}たいお{茶|ちゃ}をお{召|め}し{上|あ}がりください。",
                en: "Welcome. Please go ahead and enjoy a cup of cold green tea.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！すごくおいしいです。すみません、このお茶の作り方と飲み方を教えていただけますか。",
                markup:
                  "ありがとうございます！すごくおいしいです。すみません、このお{茶|ちゃ}の{作|つく}り{方|かた}と{飲|の}み{方|かた}を{教|おし}えていただけますか。",
                en: "Thank you so much! It's super delicious. Excuse me, could you show me how to make and drink this tea?",
              },
              {
                speaker: "Shopkeeper",
                jp: "もちろんです！作り方はとても簡単ですよ。お土産用のご包装もできますよ。",
                markup:
                  "もちろんです！{作|つく}り{方|かた}はとても{簡単|かんたん}ですよ。お{土産|みやげ}{用|よう}のご{包装|ほうそう}もできますよ。",
                en: "Of course! How to make it is super simple. We can also do gift-wrapping for souvenirs.",
              },
            ],
            punchline: "Leo left with a tin of sencha, a printed brewing card, and zero awkwardness.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "お茶 / お水 / お湯",
        reading: "おちゃ / おみず / おゆ",
        meaning: "tea / cold water / hot water",
        note: "Everyday beautification お words",
      },
      {
        word: "お金 / お土産",
        reading: "おかね / おみやげ",
        meaning: "money / souvenir",
        note: "Keep お even when speaking about yourself",
      },
      {
        word: "ご家族 / ご両親",
        reading: "ごかぞく / ごりょうしん",
        meaning: "your family / your parents",
        note: "Respectful ご for the listener's family (drop ご for your own)",
      },
      {
        word: "ご住所 / ご注文",
        reading: "ごじゅうしょ / ごちゅうもん",
        meaning: "your address / your order",
        note: "Two-kanji on'yomi compounds take ご",
      },
      {
        word: "読み方 / 書き方",
        reading: "よみかた / かきかた",
        meaning: "how to read / how to write",
        note: "V(ます-stem) + 方",
      },
      { word: "使い方", reading: "つかいかた", meaning: "how to use, usage", note: "このアプリの使い方が簡単です" },
      {
        word: "作り方 / 食べ方",
        reading: "つくりかた / たべかた",
        meaning: "how to make (recipe) / how to eat",
        note: "Links to its object with の, not を",
      },
      {
        word: "行き方",
        reading: "いきかた",
        meaning: "how to get there, directions",
        note: "駅への行き方 = how to get to the station",
      },
      {
        word: "話し方",
        reading: "はなしかた",
        meaning: "way of speaking, tone",
        note: "〜方 also expresses personal style",
      },
      { word: "仕方", reading: "しかた", meaning: "way of doing (from する)", note: "勉強の仕方 = how to study" },
    ],
    miniChecks: [
      {
        id: "l25-check-go",
        prompt: "Which polite prefix correctly pairs with the two-kanji compound 住所 ('address')?",
        choices: ["お住所", "ご住所", "み住所", "かた住所"],
        answerIndex: 1,
        explanation: "Two-kanji Sino-Japanese (on'yomi) compounds like 住所, 家族, and 注文 generally take ご: ご住所.",
      },
      {
        id: "l25-check-kata-form",
        prompt: "How do you form 'how to use' from the verb 使います (つかう)?",
        choices: ["使う方", "使って方", "使い方", "使わ方"],
        answerIndex: 2,
        explanation: "Chop ます off 使います and attach 方 (かた) → 使い方 (つかいかた).",
      },
      {
        id: "l25-check-kata-no",
        prompt: "Which sentence correctly says 'Please teach me how to make curry'?",
        choices: [
          "カレーを作り方を教えてください。",
          "カレーの作り方を教えてください。",
          "カレーに作り方を教えてください。",
          "カレーで作り方を教えてください。",
        ],
        answerIndex: 1,
        explanation: "Because 作り方 is a noun, it links to カレー with the noun connector の: カレーの作り方.",
      },
      {
        id: "l25-check-own-family",
        prompt:
          "Someone asks ご家族はお元気ですか ('Is your family well?'). How should you answer about YOUR OWN family?",
        choices: [
          "はい、ご家族は元気です。",
          "はい、お家族は元気です。",
          "はい、家族は元気です。",
          "はい、家族の方が元気です。",
        ],
        answerIndex: 2,
        explanation:
          "Use respectful ご for the other person's family, then drop ご when referring to your own family: 家族は元気です.",
      },
    ],
    takeaway:
      "Dress native Japanese nouns in polite お (お茶, お水, お名前) and Sino-Japanese two-kanji compounds in ご (ご家族, ご住所, ご注文), dropping respectful prefixes for your own family. And snap 方 (かた) onto any verb's ます-stem (connected by の!) to turn any action into 'how to do X' (読み方, 使い方, 作り方).",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Look up お/ご and 〜方 compounds",
        reason: "Check readings and example sentences for everyday polite nouns and 〜方 expressions.",
      },
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Check verb ます-stems",
        reason: "Verify any verb's ます-stem before snapping on 〜方.",
      },
    ],
  },

  "swiss-army-knife-te-form": {
    slug: "swiss-army-knife-te-form",
    hook: {
      setting: "9:30 a.m. · Leo's tiny kitchen table, facing a Saturday errand list seven items long",
      text: "Leo has a big Saturday ahead: wake up, drink coffee, go to the bank, buy groceries, meet Mika at the station, and eat lunch. Trying to narrate that in beginner sentences sounds like a malfunctioning robot: 'I wake up. I drink coffee. I go to the bank. I buy groceries.' Enter the undisputed MVP of Japanese grammar—the **`て`-form**. It is the Swiss Army knife that chains actions into smooth stories, unlocks polite requests (`てください`), powers 'currently doing' (`ている`), grants permission (`てもいい`), and connects over a dozen N5–N3 patterns. Learn its sound rhythm once today, and half of Japanese grammar clicks open overnight.",
    },
    sections: [
      {
        id: "building-te-form",
        heading: "Building the て-Form Across All Three Verb Groups",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "First, breathe easy: **Ichidan verbs** and **irregular verbs** take ten seconds flat!\n• **Ichidan verbs** (drop `る`, add **`て`**): `食べる` → **`食べて`**, `見る` → **`見て`**, `起きる` → **`起きて`**, `寝る` → **`寝て`**.\n• **Irregular verbs**: `する` → **`して`**, `来る (くる)` → **`来て (きて)`**.",
              "Now for **Godan verbs**, which change their ending sound so the `て` rolls smoothly off your tongue. There are just **four sound clusters** (plus ONE famous exception!), and musicians and students across Japan memorize them with a tiny four-line chant:\n1. **`う・つ・る` → `って`** (`買う` → **`買って`**, `待つ` → **`待って`**, `帰る` → **`帰って`**)\n2. **`む・ぶ・ぬ` → `んで`** (`飲む` → **`飲んで`**, `遊ぶ` → **`遊んで`**, `死ぬ` → **`死んで`**)\n3. **`く` → `いて`**, **`ぐ` → `いで`** (`書く` → **`書いて`**, `泳ぐ` → **`泳いで`**)\n4. **`す` → `して`** (`話す` → **`話して`**, `出す` → **`出して`**)",
              "And meet the **one superstar exception** in the entire Godan crew: **`行く (いく)`** ('to go') does *not* become *iite*—it snaps sharply to **`行って (いって)`**! Why? Because saying *iite* quickly in ancient Tokyo blurred right into `言って` ('say'), so `行く` jumped onto the `って` team. Memorize **`う・つ・る → って / む・ぶ・ぬ → んで / く → いて / ぐ → いで / す → して / 行く → 行って`**, and you can conjugate literally every verb in the Japanese language!",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Sing the て-Form Song (To the Tune of 'Frère Jacques' or 'Santa Claus Is Coming to Town'!)",
            body: "Say it out loud three times with rhythm:\n**う・つ・る → って！** (`かって・まって・かえって`)\n**む・ぶ・ぬ → んで！** (`のんで・あそんで・しんで`)\n**く → いて、ぐ → いで、す → して！** (`かいて・およいで・はなして`)\n**And `行く` is `行って`!** Bonus prize: the exact same rule builds the plain past **`た`-form**—just swap `て/で` for `た/だ` (`買った`, `飲んだ`, `書いた`, `行った`)!",
          },
          {
            type: "pitfall",
            title: "Watch Out for 行く → 行って (Not いいて!)",
            wrong: {
              jp: "駅にいいて、切符を買いました。",
              markup: "{駅|えき}にいいて、{切符|きっぷ}を{買|か}いました。",
              literal: "Applying the regular く → いて rule to irregular-て verb 行く.",
            },
            right: {
              jp: "駅に行って、切符を買いました。",
              markup: "{駅|えき}に{行|い}って、{切符|きっぷ}を{買|か}いました。",
              en: "I went to the station and bought a ticket.",
            },
            explanation:
              "Every other く-verb becomes いて (書く → 書いて, 聞く → 聞いて), but 行く is the lone exception and becomes 行って (いって).",
          },
        ],
      },
      {
        id: "chaining-actions-te",
        heading: "Chaining Actions in Order: Vて、Vて、Vます",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now put your new Swiss Army knife to work! The #1 job of the `て`-form is **chaining actions in chronological order**: 'I did A, and then B, and then C.' Put every action *except the last one* into the `て`-form, and let the **final verb carry the tense and politeness** for the entire chain!",
              "Look how sleek that is: `朝起きて、コーヒーを飲んで、会社へ行きます` ('I wake up in the morning, drink coffee, and go to the office'). Change just the final verb to past tense (`行きました`) and the *whole chain* shifts cleanly into yesterday: 'I woke up, drank coffee, and went to the office!' Never put tense inside `て`—the `て`-form is timeless glue that inherits its tense from the grand finale at the end of the sentence.",
              "Just like English 'and then,' `て`-chaining also naturally expresses **how you do something** (`歩いて行きます` — 'I go by walking / on foot'; `バスに乗って帰ります` — 'I ride the bus home') or a quick **cause-and-effect** (`ニュースを聞いてびっくりしました` — 'I heard the news and was surprised'). Keep chains to two or three verbs so your sentence breathes comfortably!",
            ],
          },
          {
            type: "examples",
            title: "Narrating Your Day Smoothly With て-Chains",
            items: [
              {
                jp: "七時に起きて、シャワーを浴びて、朝ご飯を食べました。",
                markup: "{七時|しちじ}に{起|お}きて、シャワーを{浴|あ}びて、{朝|あさ}ご{飯|はん}を{食|た}べました。",
                en: "I woke up at seven, took a shower, and ate breakfast.",
                literal: "Seven-at waking, shower taking, breakfast ate.",
                note: "Only the final verb (食べました) shows past tense and politeness.",
              },
              {
                jp: "銀行へ行って、お金を下ろして、スーパーで買い物をします。",
                markup:
                  "{銀行|ぎんこう}へ{行|い}って、お{金|かね}を{下|お}ろして、スーパーで{買|か}い{物|もの}をします。",
                en: "I'll go to the bank, withdraw money, and shop at the supermarket.",
                literal: "Bank-to going, money withdrawing, supermarket-at shopping do.",
              },
              {
                jp: "駅まで歩いて行きました。",
                markup: "{駅|えき}まで{歩|ある}いて{行|い}きました。",
                en: "I walked to the station.",
                literal: "Station-until walking went.",
                note: "歩いて行く ('go by walking') is the natural Japanese way to say 'walk to [place].'",
              },
              {
                jp: "友達に会って、喫茶店で二時間ぐらい話しました。",
                markup: "{友達|ともだち}に{会|あ}って、{喫茶店|きっさてん}で{二時間|にじかん}ぐらい{話|はな}しました。",
                en: "I met a friend and talked for about two hours at a café.",
                literal: "Friend-with meeting, café-at two-hours-about talked.",
              },
            ],
          },
        ],
      },
      {
        id: "te-kara-sorekara-soshite",
        heading: "Emphasizing Order: 〜てから, それから & そして",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Plain `Vて、Vます` already implies order, yet sometimes you want to underline **'strictly AFTER finishing A, I do B'**—like washing your hands *before* eating, or finishing homework *before* playing games. Simply add **`から`** right after the `て`-form: **`Vてから`** ('after doing V'). `手を洗ってから食べましょう` ('Let's eat after washing our hands'), `仕事が終わってから飲みに行きます` ('After work finishes, I'll go out for a drink').",
              "Notice that **`Vてから`** highlights a clear sequence where A must finish first (unlike `から` meaning 'because' after a full verb/adjective!). That tiny placement difference—`て`-form + `から` = 'after doing'—is crystal clear and super common on N5 exams.",
              "And when you want to break a long story into two separate sentences instead of chaining five `て`-forms in one breath, start the next sentence with **`それから`** ('and then / after that' — great for chronological steps or adding another item) or **`そして`** ('and / and so' — slightly smoother and great for narration and writing). Together, `Vて`, `Vてから`, `それから`, and `そして` give you complete storytelling flow!",
            ],
          },
          {
            type: "examples",
            title: "Sequencing Stories With 〜てから, それから & そして",
            items: [
              {
                jp: "手を洗ってから、ご飯を食べてください。",
                markup: "{手|て}を{洗|あら}ってから、ご{飯|はん}を{食|た}べてください。",
                en: "Please eat after washing your hands.",
                literal: "Hands washing-after, meal eat-please.",
              },
              {
                jp: "日本に来てから、毎日とても楽しいです。",
                markup: "{日本|にほん}に{来|き}てから、{毎日|まいにち}とても{楽|たの}しいです。",
                en: "Ever since coming to Japan, every day has been super fun.",
                literal: "Japan-to coming-since, every-day very fun is.",
                note: "〜てから can also mean 'since doing ~' when describing an ongoing state!",
              },
              {
                jp: "まず郵便局へ行きます。それから、本屋へ行きます。",
                markup: "まず{郵便局|ゆうびんきょく}へ{行|い}きます。それから、{本屋|ほんや}へ{行|い}きます。",
                en: "First I'll go to the post office. After that, I'll go to the bookstore.",
                literal: "First post-office-to go. After-that, bookstore-to go.",
              },
              {
                jp: "宿題をしました。そして、映画を見ました。",
                markup: "{宿題|しゅくだい}をしました。そして、{映画|えいが}を{見|み}ました。",
                en: "I did my homework. And then I watched a movie.",
                literal: "Homework did. And-then, movie watched.",
              },
            ],
          },
        ],
      },
      {
        id: "saturday-errand-story",
        heading: "Leo's Smooth Saturday Errand Run",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch how Leo recaps his entire Saturday morning to Mika at Kichijōji Station—no choppy robot sentences, just crisp `て`-chains, `てから`, and `それから` gliding from errand to errand.",
              "Before you dive into the dialogue, check one common beginner question: **how many `て`-forms can you link in one sentence?** Technically Japanese lets you keep chaining, yet in natural speech and writing, **two or three actions per sentence** is the sweet spot. If your Saturday has six steps, group the morning into one `て`-chain, end with a clean `〜ました`, and kick off the afternoon with **`それから`** or **`そして`**. That rhythm keeps your listener engaged instead of out of breath!",
              "Also notice a small trap with **`帰る (かえる)`** ('to return home') and **`入る (はいる)`** ('to enter'): both end in `-る`, yet both are secretly **Godan verbs**! That means their `て`-forms follow the `う・つ・る → って` rule (`帰って`, `入って` — never *kaete* or *haite*). Keep an eye on those two stealth Godan verbs—along with `走る` (`走って`) and `知る` (`知って`)—and your `て`-form accuracy will jump straight to 99%. Remember too that `そして` works not only for actions ('I ate, and then watched a movie') but also for adding an extra description to a story, making it one of your cleanest all-purpose bridge words.",
            ],
          },
          {
            type: "scene",
            title: "Errand Champion of Kichijōji",
            location: "Kichijōji Station · North Exit Meeting Spot",
            lines: [
              {
                speaker: "Mika",
                jp: "お待たせ！レオ、今日は朝からすごく忙しかったんでしょ？",
                markup: "お{待|ま}たせ！レオ、{今日|きょう}は{朝|あさ}からすごく{忙|いそが}しかったんでしょ？",
                en: "Sorry to keep you waiting! Leo, you've been super busy since this morning, right?",
              },
              {
                speaker: "Leo",
                jp: "うん！八時に起きて、洗濯をして、掃除してから家を出たんだ。",
                markup:
                  "うん！{八時|はちじ}に{起|お}きて、{洗濯|せんたく}をして、{掃除|そうじ}してから{家|いえ}を{出|で}たんだ。",
                en: "Yeah! I woke up at eight, did laundry, and left the house after cleaning.",
              },
              {
                speaker: "Mika",
                jp: "えらいっ！それから？",
                markup: "えらいっ！それから？",
                en: "So productive! And then?",
              },
              {
                speaker: "Leo",
                jp: "銀行へ行って、お金を下ろして、郵便局でハガキを出しました。そして、ここまで歩いて来たよ！",
                markup:
                  "{銀行|ぎんこう}へ{行|い}って、お{金|かね}を{下|お}ろして、{郵便局|ゆうびんきょく}でハガキを{出|だ}しました。そして、ここまで{歩|ある}いて{来|き}たよ！",
                en: "I went to the bank, withdrew cash, and mailed a postcard at the post office. And then I walked all the way here!",
              },
            ],
            punchline:
              "Mika applauded his て-form fluency and promptly led him to the nearest tonkatsu shop as his reward.",
          },
          {
            type: "scene",
            title: "Evening Wind-Down at Kissaten Kohaku",
            location: "Kissaten Kohaku · Quiet Rainy Evening",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "お疲れさま。晩ご飯を食べてから来たの？",
                markup: "お{疲|つか}れさま。{晩|ばん}ご{飯|はん}を{食|た}べてから{来|き}たの？",
                en: "Good work today. Did you come after eating dinner?",
              },
              {
                speaker: "Leo",
                jp: "はい、家で軽く食べて、少し休んでから来ました。今日はブレンドをお願いします。",
                markup:
                  "はい、{家|いえ}で{軽|かる}く{食|た}べて、{少|すこ}し{休|やす}んでから{来|き}ました。{今日|きょう}はブレンドをお{願|ねが}いします。",
                en: "Yes, I ate something light at home and came after resting a bit. Today I'll have the house blend, please.",
              },
              {
                speaker: "Kenji-san",
                jp: "よし、熱いコーヒーを飲んでゆっくりしていきなさい。",
                markup: "よし、{熱|あつ}いコーヒーを{飲|の}んでゆっくりしていきなさい。",
                en: "Alright, drink a hot coffee and take it easy here.",
              },
            ],
            punchline:
              "Now that the て-form lives in Leo's fingertips, the next three N5 lessons are about to feel astonishingly easy.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "買って / 待って / 帰って",
        reading: "かって / まって / かえって",
        meaning: "buy / wait / return (て-form)",
        note: "Godan う・つ・る → って",
      },
      {
        word: "飲んで / 遊んで",
        reading: "のんで / あそんで",
        meaning: "drink / hang out (て-form)",
        note: "Godan む・ぶ・ぬ → んで",
      },
      {
        word: "書いて / 聞いて / 泳いで",
        reading: "かいて / きいて / およいで",
        meaning: "write / listen / swim (て-form)",
        note: "Godan く → いて, ぐ → いで",
      },
      {
        word: "話して / 出して",
        reading: "はなして / だして",
        meaning: "speak / send or take out (て-form)",
        note: "Godan す → して",
      },
      {
        word: "行って",
        reading: "いって",
        meaning: "go (て-form)",
        note: "The one famous Godan exception (not いいて!)",
      },
      {
        word: "〜てから",
        reading: "〜てから",
        meaning: "after doing ~; ever since doing ~",
        note: "Emphasizes that the first action completes before the second",
      },
      {
        word: "それから",
        reading: "それから",
        meaning: "and then, after that",
        note: "Starts a new sentence to continue a sequence",
      },
      {
        word: "そして",
        reading: "そして",
        meaning: "and, and then, thus",
        note: "Smooth narrative connector between sentences",
      },
      {
        word: "お金を下ろす",
        reading: "おかねをおろす",
        meaning: "to withdraw money (from ATM/bank)",
        note: "Godan す verb → 下ろして",
      },
      {
        word: "シャワーを浴びる",
        reading: "シャワーをあびる",
        meaning: "to take a shower",
        note: "Ichidan verb → 浴びて",
      },
    ],
    miniChecks: [
      {
        id: "l26-check-nomu",
        prompt: "What is the correct て-form of the Godan verb 飲む (のむ — to drink)?",
        choices: ["飲いて", "飲って", "飲んで", "飲みて"],
        answerIndex: 2,
        explanation: "Godan verbs ending in む・ぶ・ぬ change to んで: 飲む → 飲んで.",
      },
      {
        id: "l26-check-iku",
        prompt: "What is the correct て-form of 行く (いく — to go)?",
        choices: ["行いて", "行って", "行んで", "行きって"],
        answerIndex: 1,
        explanation: "行く is the famous sole exception to the く → いて rule: it becomes 行って (いって).",
      },
      {
        id: "l26-check-tekara",
        prompt: "Which sentence means 'I will watch TV after doing my homework'?",
        choices: [
          "宿題をするから、テレビを見ます。",
          "宿題をしてから、テレビを見ます。",
          "宿題をしながら、テレビを見ます。",
          "宿題をして、からテレビを見ます。",
        ],
        answerIndex: 1,
        explanation: "V(て-form) + から means 'after doing V': 宿題をしてから、テレビを見ます.",
      },
      {
        id: "l26-check-chain-tense",
        prompt: "In the past-tense chain 'I bought bread and went home,' where does the past tense go?",
        choices: [
          "パンを買ったて、家に帰りました。",
          "パンを買って、家に帰ります。",
          "パンを買って、家に帰りました。",
          "パンを買いましたて、家に帰りました。",
        ],
        answerIndex: 2,
        explanation:
          "In a て-chain, only the final verb carries past tense (帰りました); the earlier verb stays in the timeless て-form (買って).",
      },
    ],
    takeaway:
      "Memorize the て-form rhythm once (Ichidan る→て; Godan うつる→って, むぶぬ→んで, く→いて, ぐ→いで, す→して; 行く→行って; する→して; 来る→来て) and you unlock smooth action chains (Vて、Vます), clear sequencing (Vてから, それから, そして), and nearly every remaining verb pattern in N5.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill て-form across every verb group",
        reason: "Repeat Godan sound changes (って/んで/いて/いで/して) until they happen without thinking.",
      },
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Inspect full verb conjugation charts",
        reason: "Check any tricky verb's て-form and compare Ichidan vs. Godan endings.",
      },
    ],
  },

  "requests-permission-and-rules": {
    slug: "requests-permission-and-rules",
    hook: {
      setting: "10:40 a.m. · A tranquil wooden Shinto shrine and tiny folk-craft museum on the edge of Tokyo",
      text: "The moment Leo steps past the vermilion torii gate, signs start talking to him in `て`-form. 'Please wash your hands here.' 'Please do not use flash photography.' 'May I take a photo of this garden?' 'You must not touch the antique lacquerware!' Every single one of those polite requests, gentle negative requests, permission checks, and strict rules is built directly on the `て`-form (and its buddy, the plain negative `ない`-form) you just unlocked. Learn these four frames today—plus the super-common spoken contraction **`ちゃいけない`**—and you will navigate museums, cafés, trains, and offices like a seasoned pro.",
    },
    sections: [
      {
        id: "requests-te-and-naide",
        heading: "Polite Requests: 〜てください & Please Don't 〜ないでください",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Take any verb's `て`-form and snap on **`ください`** ('please'), and you immediately have the #1 polite request pattern in Japanese: **`Vて + ください`** ('Please do V'). `ちょっと待ってください` ('Please wait a moment'), `ここに座ってください` ('Please sit here'), `もう一度言ってください` ('Please say that one more time').",
              "Now what if you want to politely ask someone **NOT** to do something—'Please don't forget,' 'Please don't worry,' 'Please don't take flash photos'? Swap the `て`-form for the **plain negative `ない`-form** + **`でください`**: **`Vないでください`**!",
              "Quick refresher on building the **`ない`-form** (we'll use it everywhere from here on):\n• **Ichidan verbs**: drop `る`, add **`ない`** (`食べる` → `食べない`, `見る` → `見ない`).\n• **Godan verbs**: shift final `-u` sound to the **`-a` column** + **`ない`** (`書く` → `書かない`, `飲む` → `飲まない`, `話す` → `話さない`)—watch the one quirk: verbs ending in bare **`う`** shift to **`わ`** (`買う` → **`買わない`**, `使う` → **`使わない`**, never *kaanai*!).\n• **Irregular verbs**: `する` → **`しない`**, `来る (くる)` → **`来ない (こない)`**, `ある` → **`ない`**.",
              "Plug that straight into `でください`: `心配しないでください` ('Please don't worry'), `ここで写真を撮らないでください` ('Please don't take photos here'), `忘れないでください` ('Please don't forget!'). Notice how crisp and polite it stays—even when asking someone not to step on a 300-year-old tatami mat.",
              "And with close friends like Mika, you'll hear the cozy casual version every single day: simply drop `ください` and soften the tone with `ね` or rising intonation! `ちょっと待って！` ('Wait a sec!'), `これ見て！` ('Look at this!'), `忘れないでね！` ('Don't forget, okay?'). Keep `ください` on with strangers, staff, and coworkers, and drop it only when you're already in casual friend mode.",
            ],
          },
          {
            type: "examples",
            title: "Polite Positive (〜てください) & Negative Requests (〜ないでください)",
            items: [
              {
                jp: "すみません、もう少しゆっくり話してください。",
                markup: "すみません、もう{少|すこ}しゆっくり{話|はな}してください。",
                en: "Excuse me, please speak a little more slowly.",
                literal: "Excuse-me, more a-little slowly speak-please.",
                note: "Your #1 survival sentence in real conversations!",
              },
              {
                jp: "ここに名前を書いてください。",
                markup: "ここに{名前|なまえ}を{書|か}いてください。",
                en: "Please write your name here.",
                literal: "Here-at name (object) write-please.",
              },
              {
                jp: "館内ではフラッシュを使わないでください。",
                markup: "{館内|かんない}ではフラッシュを{使|つか}わないでください。",
                en: "Please do not use flash inside the museum.",
                literal: "Building-inside-at-as-for, flash (object) use-not-please.",
                note: "Godan 使う → 使わない + でください.",
              },
              {
                jp: "大丈夫ですよ、心配しないでください。",
                markup: "{大丈夫|だいじょうぶ}ですよ、{心配|しんぱい}しないでください。",
                en: "It's totally fine, please don't worry.",
                literal: "All-right is-you-know, worry do-not-please.",
              },
            ],
          },
        ],
      },
      {
        id: "permission-temo-ii",
        heading: "Asking & Granting Permission: 〜てもいいですか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before snapping a photo at a shrine, opening a window on a train, or borrowing Kenji-san's pen, you need the magic politeness key: **`Vてもいいですか`** ('May I do V? / Is it okay if I do V?'). Literally, it means 'even if I do V, is it good?'—and if the verb's `て`-form ends in **`で`** (like `飲んで` or `泳いで`), `ても` naturally voices to **`でも`** (`ここで飲んでもいいですか` — 'May I drink here?').",
              "How do people answer when you ask `〜てもいいですか`?\n• **Yes!**: **`はい、いいですよ`** ('Yes, go right ahead!') or **`ええ、どうぞ`** ('Sure, please do!') or repeating the full form **`写真を撮ってもいいです`** ('You may take photos').\n• **No (politely!)**: In Japan, bluntly answering `いいえ、だめです` ('No, forbidden!') to a stranger sounds quite harsh unless you're a parent scolding a toddler! Instead, staff and hosts soften a 'no' with **`すみません、ちょっと……`** ('I'm sorry, that's a bit…') or **`申し訳ありませんが、こちらはご遠慮ください`** ('I'm terribly sorry, please refrain from that here'). Knowing both the textbook form and the real-world polite refusal saves you from awkward moments!",
            ],
          },
          {
            type: "examples",
            title: "Asking & Granting Permission Smoothly",
            items: [
              {
                jp: "すみません、ここで写真を撮ってもいいですか。",
                markup: "すみません、ここで{写真|しゃしん}を{撮|と}ってもいいですか。",
                en: "Excuse me, may I take a photo here?",
                literal: "Excuse-me, here-at photo taking-even good is-?",
              },
              {
                jp: "はい、お庭は撮ってもいいですよ。",
                markup: "はい、お{庭|にわ}は{撮|と}ってもいいですよ。",
                en: "Yes, you may photograph the garden!",
                literal: "Yes, garden as-for, taking-even good is-you-know.",
              },
              {
                jp: "このいすに座ってもいいですか。",
                markup: "このいすに{座|すわ}ってもいいですか。",
                en: "May I sit in this chair?",
                literal: "This chair-in sitting-even good is-?",
              },
              {
                jp: "ここでコーヒーを飲んでもいいですか。",
                markup: "ここでコーヒーを{飲|の}んでもいいですか。",
                en: "Is it okay if I drink coffee here?",
                literal: "Here-at coffee drinking-even good is-?",
                note: "飲んで + も → 飲んでも (voiced でも matches んで!).",
              },
            ],
          },
        ],
      },
      {
        id: "prohibition-te-wa-ikenai",
        heading: "Strict Rules & Spoken Contractions: 〜てはいけません & 〜ちゃいけない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When a sign, teacher, parent, or rulebook lays down a hard **'must not / not allowed'**, Japanese uses **`Vてはいけません`** (plain: **`Vてはいけない`**; voiced `で`-verbs use **`Vではいけません`**). Literally: 'as for doing V, it won't go / it's no good!'",
              "Examples you will spot everywhere: `ここに自転車を止めてはいけません` ('You must not park bicycles here'), `美術館の作品に触ってはいけません` ('You must not touch the artworks in the museum'), `お酒を飲んで運転してはいけません` ('You must not drink and drive').",
              "Now here is the golden listening upgrade that makes real spoken Japanese suddenly click: in everyday conversation with friends, family, or coworkers, **`ては`** almost always squishes into **`ちゃ`**, and **`では`** squishes into **`じゃ`**!\n• `食べてはいけない` → **`食べちゃいけない`** (or even shorter, **`食べちゃだめ！`** — 'You can't eat that!')\n• `入ってはいけない` → **`入っちゃいけない`** ('You mustn't go in!')\n• `飲んではいけない` → **`飲んじゃいけない`** ('You mustn't drink that!')",
              "Keep **`〜てはいけません`** for polite speech, signs, and tests, and keep **`〜ちゃいけない / 〜じゃいけない`** in your ears so you understand Mika and Kenji-san the very first time they warn you not to wake up Mochi!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜てはいけません Directly to a Boss or Stranger!",
            wrong: {
              jp: "部長、ここでタバコを吸ってはいけません。",
              markup: "{部長|ぶちょう}、ここでタバコを{吸|す}ってはいけません。",
              literal: "Sounds like scolding your boss like a six-year-old.",
            },
            right: {
              jp: "すみません、ここは禁煙なので、吸わないでください。",
              markup: "すみません、ここは{禁煙|きんえん}なので、{吸|す}わないでください。",
              en: "Excuse me, this is a non-smoking area, so please don't smoke here.",
            },
            explanation:
              "〜てはいけません states strict rules (signs, teachers, parents, laws). When making a polite request directly to another adult, soften it with 〜ないでください instead.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Fourて-Form Social Tools Side by Side",
            body: "• **Please do**: `Vて + ください` (`待ってください`)\n• **Please don't**: `Vない + でください` (`忘れないでください`)\n• **May I? / You may**: `Vて + もいいですか / もいいです` (`入ってもいいですか`)\n• **Must not**: `Vて + はいけません` (spoken: `〜ちゃいけない / 〜じゃいけない`)",
          },
        ],
      },
      {
        id: "museum-and-shrine-visit",
        heading: "Surviving the Folk-Craft Museum Without Touching Anything",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch Leo and Mika tour a quiet wooden folk-craft museum near Inokashira Park, where every room has slightly different rules for photos, shoes, and 200-year-old teacups.",
              "Pay special attention to how the museum staff adjusts their tone from one sentence to the next: they use **`〜てください`** when giving helpful visitor instructions ('please take off your shoes', 'please put big bags in a locker'), **`〜ないでください`** for a polite negative reminder ('please don't use flash'), **`〜てもいいですが`** to grant partial permission ('you may photograph the first floor, *but*...'), and **`〜てはいけません`** only for the strict upstairs rule ('photography is not permitted on the second floor'). Hearing all four tools inside one real conversation shows you exactly how polite Japanese balances warmth with crystal-clear boundaries.",
              "One more bonus survival phrase before you step inside: if you want to ask permission for a friend or check whether it's okay *not* to do something—like 'Is it okay if I don't take off my coat?'—you will learn **`〜なくてもいいですか`** in Lesson 37! For now, pairing `〜てもいいですか` with `すみません` at the front (`すみません、ここに座ってもいいですか`) will open almost every door in Japan with a smile. Even better, you can use **`〜てもいいですか`** with nouns and adjectives too (`明日でもいいですか` — 'Is tomorrow okay too?'), making it one of the most versatile polite phrases in your pocket.",
            ],
          },
          {
            type: "scene",
            title: "At the Museum Entrance",
            location: "Kichijōji Folk-Craft Museum · Genkan Entryway",
            lines: [
              {
                speaker: "Staff",
                jp: "いらっしゃいませ。恐れ入りますが、ここで靴を脱いでください。",
                markup: "いらっしゃいませ。{恐|おそ}れ{入|い}りますが、ここで{靴|くつ}を{脱|ぬ}いでください。",
                en: "Welcome. Pardon me, please take off your shoes here.",
              },
              {
                speaker: "Leo",
                jp: "はい！あの、この大きいリュックは中に持って入ってもいいですか。",
                markup: "はい！あの、この{大|おお}きいリュックは{中|なか}に{持|も}って{入|はい}ってもいいですか。",
                en: "Sure! Um, may I bring this big backpack inside?",
              },
              {
                speaker: "Staff",
                jp: "すみません、大きいお荷物はロッカーに入れてください。作品にぶつかると危ないので。",
                markup:
                  "すみません、{大|おお}きいお{荷物|にもつ}はロッカーに{入|い}れてください。{作品|さくひん}にぶつかると{危|あぶ}ないので。",
                en: "I'm sorry, please put large bags in a locker. It's risky if they bump into the exhibits.",
              },
              {
                speaker: "Leo",
                jp: "わかりました！じゃあ、中では写真を撮ってもいいですか。",
                markup: "わかりました！じゃあ、{中|なか}では{写真|しゃしん}を{撮|と}ってもいいですか。",
                en: "Got it! Then may I take photos inside?",
              },
              {
                speaker: "Staff",
                jp: "一階は撮ってもいいですが、フラッシュは使わないでください。二階は撮影してはいけません。",
                markup:
                  "{一階|いっかい}は{撮|と}ってもいいですが、フラッシュは{使|つか}わないでください。{二階|にかい}は{撮影|さつえい}してはいけません。",
                en: "You may take photos on the 1st floor, but please don't use flash. Photography is not permitted on the 2nd floor.",
              },
            ],
            punchline:
              "Leo tucked his backpack into Locker #4, turned off his camera flash, and obeyed every rule on the first try.",
          },
          {
            type: "scene",
            title: "Spoken Contractions Back at Kissaten Kohaku",
            location: "Kissaten Kohaku · Afternoon Tea",
            lines: [
              {
                speaker: "Leo",
                jp: "あっ、もちが寝てる！ちょっとだけ頭をなでてもいい？",
                markup: "あっ、もちが{寝|ね}てる！ちょっとだけ{頭|あたま}をなでてもいい？",
                en: "Oh, Mochi's sleeping! Can I pet her head just a tiny bit?",
              },
              {
                speaker: "Mika",
                jp: "しっ！寝ているときは起こしちゃいけないよ！すごく不機嫌になるから。",
                markup: "しっ！{寝|ね}ているときは{起|お}こしちゃいけないよ！すごく{不機嫌|ふきげん}になるから。",
                en: "Shh! When she's asleep you mustn't wake her up! She gets super grumpy.",
              },
              {
                speaker: "Leo",
                jp: "了解、触らないでおくよ。じゃあ、写真を撮るだけにしてもいい？",
                markup:
                  "{了解|りょうかい}、{触|さわ}らないでおくよ。じゃあ、{写真|しゃしん}を{撮|と}るだけにしてもいい？",
                en: "Roger that, I'll leave her untouched. Then is it okay if I just take a photo?",
              },
              {
                speaker: "Mika",
                jp: "うん、音を消して撮るならいいよ！",
                markup: "うん、{音|おと}を{消|け}して{撮|と}るならいいよ！",
                en: "Yep, if you mute the shutter sound, go for it!",
              },
            ],
            punchline:
              "Mochi slept peacefully through three silent photos, completely unaware she was already trending in Mika's family group chat.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "〜てください", reading: "〜てください", meaning: "please do ~", note: "Standard polite request" },
      {
        word: "〜ないでください",
        reading: "〜ないでください",
        meaning: "please do not ~",
        note: "Built on plain negative ない-form",
      },
      {
        word: "〜てもいいですか",
        reading: "〜てもいいですか",
        meaning: "May I ~? / Is it okay if I ~?",
        note: "Voiced で-verbs take でもいいですか",
      },
      {
        word: "〜てはいけません",
        reading: "〜てはいけません",
        meaning: "must not ~, is not allowed",
        note: "Spoken contraction: 〜ちゃいけない / 〜じゃいけない",
      },
      { word: "靴を脱ぐ", reading: "くつをぬぐ", meaning: "to take off shoes", note: "Godan ぐ verb → 脱いで" },
      { word: "触る", reading: "さわる", meaning: "to touch", note: "Takes に: 作品に触ってはいけません" },
      {
        word: "心配する",
        reading: "しんぱいする",
        meaning: "to worry",
        note: "心配しないでください = Please don't worry",
      },
      {
        word: "禁煙",
        reading: "きんえん",
        meaning: "no smoking",
        note: "Seen on café and restaurant signs everywhere",
      },
      {
        word: "写真を撮る",
        reading: "しゃしんをとる",
        meaning: "to take a photo",
        note: "Godan る verb → 撮って / 撮らないで",
      },
      {
        word: "起こす",
        reading: "おこす",
        meaning: "to wake someone up",
        note: "起こす → 起こして → 起こしちゃいけない",
      },
    ],
    miniChecks: [
      {
        id: "l27-check-naide",
        prompt: "How do you politely say 'Please don't forget your umbrella' (忘れる — Ichidan)?",
        choices: [
          "傘を忘れてないでください。",
          "傘を忘れないでください。",
          "傘を忘らないでください。",
          "傘を忘れませんでください。",
        ],
        answerIndex: 1,
        explanation: "Ichidan verb 忘れる becomes 忘れない, then add でください → 忘れないでください.",
      },
      {
        id: "l27-check-demoii",
        prompt: "You want to ask 'May I read this book?' using 読む (Godan む). Which form is right?",
        choices: [
          "この本を読んでもいいですか。",
          "この本を読んてもいいですか。",
          "この本を読みてもいいですか。",
          "この本を読むてもいいですか。",
        ],
        answerIndex: 0,
        explanation: "読む's て-form is 読んで (voiced で), so もいいですか attaches as 読んでもいいですか.",
      },
      {
        id: "l27-check-chaikenai",
        prompt:
          "Mika says ここで食べちゃいけないよ！ What full polite form is 食べちゃいけない a spoken contraction of?",
        choices: ["食べてはいけません", "食べてもいいです", "食べないでください", "食べてからいけません"],
        answerIndex: 0,
        explanation:
          "In natural speech, ては contracts to ちゃ (食べてはいけない → 食べちゃいけない), and では contracts to じゃ.",
      },
      {
        id: "l27-check-godan-u",
        prompt: "How do you say 'Please don't buy that' using 買う (かう — Godan う)?",
        choices: [
          "それを買ないでください。",
          "それを買あないでください。",
          "それを買わないでください。",
          "それを買ってないでください。",
        ],
        answerIndex: 2,
        explanation: "Godan verbs ending in bare う shift to わ before ない: 買う → 買わない → 買わないでください.",
      },
    ],
    takeaway:
      "Snap four everyday social frames onto your て-form and ない-form: 〜てください ('please do'), 〜ないでください ('please don't'), 〜てもいいですか ('may I?'), and 〜てはいけません ('must not', contracting to 〜ちゃいけない / 〜じゃいけない in casual speech).",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Practice て-form and ない-form",
        reason: "Lock in the plain negative ない-form (especially う → わない) alongside て-form.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Analyze real permission & rule signs",
        reason: "Paste museum or train-station rules to see てください and てはいけません in context.",
      },
    ],
  },

  "still-eating-or-already-married": {
    slug: "still-eating-or-already-married",
    hook: {
      setting:
        "6:15 p.m. · Kissaten Kohaku, where Leo just accidentally congratulated Kenji-san on an imaginary wedding",
      text: "When Mika casually mentioned **`健司さんは結婚しています`** ('Kenji-san is married'), Leo's brain translated `〜ています` straight into English '-ing' and pictured Kenji-san frantically exchanging vows behind the espresso counter *right at this very second*. Why on earth does **`結婚している`** mean 'is married' instead of 'is currently walking down the aisle'? Welcome to one of the biggest 'aha!' moments in all of Japanese: **`〜ている`** doesn't just describe actions in progress—it also describes **habits** and **resulting states that stick around after an instant change**! Pair it with **`もう`** ('already') and **`まだ〜ていません`** ('not yet'), and Japanese time suddenly snaps into 4K focus.",
    },
    sections: [
      {
        id: "three-jobs-of-teiru",
        heading: "The Three Jobs of 〜ている (Action, Habit & Resulting State)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Building **`〜ている`** (polite: **`〜ています`**) is effortless: take any verb's `て`-form and add **`います`** (`食べています`, `飲んでいます`, `勉強しています`). Notice also that in casual speech, the `い` often vanishes: `食べてる`, `飲んでる`, `知ってる`!",
              "Now here is the secret that turns confusion into crystal clarity: **`〜ている`** always means *'is currently in the middle of...'*—what changes is **what kind of verb** you plug into it:\n1. **Action in progress** (verbs that take duration, like eating, reading, waiting): `今、昼ご飯を食べています` ('I am eating lunch right now'), `雨が降っています` ('It is raining').\n2. **Repeated habit or occupation** (ongoing lifestyle): `毎日日本語を勉強しています` ('I study Japanese every day'), `銀行で働いています` ('I work at a bank').\n3. **Resulting state after an instant change** (punctual verbs like marrying, knowing, putting on clothes, moving to a city, dying, waking up): `結婚しています` ('is married' — the wedding happened, and now you are in the state of being married!), `東京に住んでいます` ('lives in Tokyo'), `青いシャツを着ています` ('is wearing a blue shirt').",
              "Think of it like a light switch vs. a treadmill! `走る` (run) and `食べる` (eat) are treadmills—once you're on them, `走っている` means you're actively moving. `結婚する` (get married), `知る` (come to know), and `着る` (put on) are light switches—the click happens in a single moment, so `〜ている` describes the **light staying ON** afterwards!",
            ],
          },
          {
            type: "examples",
            title: "All Three Faces of 〜ている",
            items: [
              {
                jp: "今、喫茶店で本を読んでいます。",
                markup: "{今|いま}、{喫茶店|きっさてん}で{本|ほん}を{読|よ}んでいます。",
                en: "Right now I am reading a book at a café.",
                literal: "Now, café-at book (object) am-reading.",
                note: "Job #1: Action happening right this second.",
              },
              {
                jp: "ミカさんは出版の会社で働いています。",
                markup: "ミカさんは{出版|しゅっぱん}の{会社|かいしゃ}で{働|はたら}いています。",
                en: "Mika works at a publishing company.",
                literal: "Mika-san as-for, publishing company-at is-working.",
                note: "Job #2: Ongoing job / regular habit.",
              },
              {
                jp: "健司さんは吉祥寺に二十年住んでいます。",
                markup: "{健司|けんじ}さんは{吉祥寺|きちじょうじ}に{二十年|にじゅうねん}{住|す}んでいます。",
                en: "Kenji-san has lived / lives in Kichijōji for twenty years.",
                literal: "Kenji-san as-for, Kichijōji-in 20-years is-living.",
                note: "Job #3: Resulting state (住む → 住んでいる).",
              },
              {
                jp: "窓が開いていますよ。",
                markup: "{窓|まど}が{開|あ}いていますよ。",
                en: "The window is open!",
                literal: "Window (subject) is-in-open-state.",
                note: "開く (open) is a light-switch verb, so 開いている = 'is open.'",
              },
            ],
          },
        ],
      },
      {
        id: "vip-state-verbs",
        heading: "The Five VIP State Verbs (Including Tricky 知っています!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Memorize these five everyday 'light-switch' verbs that almost always wear **`〜ている`** when you describe the present state:\n• **`知っている (しっている)`** — 'know' (literally: came to know and still hold that knowledge)\n• **`住んでいる (すんでいる)`** — 'live in [place]' (`東京に住んでいます`)\n• **`結婚している (けっこんしている)`** — 'be married'\n• **`持っている (もっている)`** — 'have / carry / own' (`傘を持っていますか` — 'Do you have an umbrella on you?')\n• **`着ている / はいている / かぶっている`** — 'be wearing' (shirt/jacket → `着る`, pants/shoes → `はく`, hat → `かぶる`, glasses → `かける` → `メガネをかけています`!).",
              "Now catch the **#1 N5 exam trap** on **`知っている`**: in the positive, you say **`知っています`** ('I know'). Yet in the negative—'I don't know'—you do **NOT** say `知っていません`! Instead, you drop `ている` completely and say **`知りません`** (plain: **`知らない`**)! Why? Because if you never clicked the light switch on in the first place, there is no state to negate—you simply *don't know* (`知りません`)!",
              "Also notice how clothing verbs divide your wardrobe by body zone: upper-body pieces like shirts and jackets use `着る`, lower-body items like pants, skirts, and shoes use `はく`, hats use `かぶる`, and hooked-on accessories like glasses use `かける`—yet every single one wears **`〜ている`** to describe what you currently have on (`白いシャツを着ています` — 'I'm wearing a white shirt').",
            ],
          },
          {
            type: "pitfall",
            title: "The Famous 知っています / 知りません Asymmetry!",
            wrong: {
              jp: "すみません、その店の名前は知っていません。",
              markup: "すみません、その{店|みせ}の{名前|なまえ}は{知|し}っていません。",
              literal: "Using 知っていません for 'I don't know' (unnatural in Japanese).",
            },
            right: {
              jp: "すみません、その店の名前は知りません。",
              markup: "すみません、その{店|みせ}の{名前|なまえ}は{知|し}りません。",
              en: "Sorry, I don't know the name of that shop.",
            },
            explanation:
              "Positive 'I know' is 知っています (state of knowing), while negative 'I don't know' is always 知りません (plain: 知らない).",
          },
        ],
      },
      {
        id: "mou-and-mada",
        heading: "Already (もう) vs. Still / Not Yet (まだ〜ていません)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now pair `〜ている` with two tiny adverbs that show up in practically every daily check-in: **`もう`** ('already') and **`まだ`** ('still / not yet').",
              "Look at the crisp question-and-answer ping-pong between them:\n• **Question**: **`もう昼ご飯を食べましたか`** ('Have you eaten lunch already?')\n• **Yes, already!**: **`はい、もう食べました`** ('Yes, I already ate.' — **`もう` + past tense `〜ました`**!)\n• **No, not yet!**: **`いいえ、まだです`** ('No, not yet') OR **`いいえ、まだ食べていません`** ('No, I haven't eaten yet.' — **`まだ` + `〜ていません`**!)",
              "WAIT—pause and admire that second reply! Why does 'I haven't eaten yet' use **`まだ食べていません`** instead of `まだ食べませんでした`? Because **`食べませんでした`** closes the door on the past ('I didn't eat [and that window is over]'), whereas **`まだ食べていません`** means 'I am currently in the state of *not having done it yet*—and I still might!' That's why **`まだ〜ていません`** is the gold-standard 'not yet' pattern.",
              "And what if you pair **`まだ`** with a **positive** verb or adjective? Then it shifts smoothly to **'still'**: `まだ雨が降っています` ('It is *still* raining'), `まだ眠いです` ('I'm *still* sleepy'). Likewise, **`もう` + negative** means **'not anymore / no longer'**: `もう雨は降っていません` ('It isn't raining anymore'). Four tiny combinations, total mastery of time!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Four-Box もう & まだ Matrix",
            body: "• **`もう` + past (`〜ました`)** = **already** (`もう食べました` — I already ate)\n• **`まだ` + `〜ていません`** = **not yet** (`まだ食べていません` — I haven't eaten yet)\n• **`まだ` + positive** = **still** (`まだ食べています` — I'm still eating)\n• **`もう` + negative** = **not anymore** (`もう食べません` — I won't eat anymore)",
          },
          {
            type: "scene",
            title: "Clearing Up Kenji-san's Imaginary Wedding",
            location: "Kissaten Kohaku · Late Afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "えっ、健司さん、今結婚しているんですか！？おめでとうございます！！",
                markup: "えっ、{健司|けんじ}さん、{今|いま}{結婚|けっこん}しているんですか！？おめでとうございます！！",
                en: "Wait, Kenji-san, you're getting married right now?! Congratulations!!",
              },
              {
                speaker: "Kenji-san",
                jp: "ははは！いやいや、もう二十五年前に結婚しているんだよ。妻は今、旅行に行っているんだ。",
                markup:
                  "ははは！いやいや、もう{二十五年前|にじゅうごねんまえ}に{結婚|けっこん}しているんだよ。{妻|つま}は{今|いま}、{旅行|りょこう}に{行|い}っているんだ。",
                en: "Hahaha! No, no, I've already been married for twenty-five years. My wife is away on a trip right now.",
              },
              {
                speaker: "Mika",
                jp: "レオ、日本語の「結婚している」は「結婚した状態」っていう意味だよ！あ、奥さんの写真、まだ見てないよね？",
                markup:
                  "レオ、{日本語|にほんご}の「{結婚|けっこん}している」は「{結婚|けっこん}した{状態|じょうたい}」っていう{意味|いみ}だよ！あ、{奥|おく}さんの{写真|しゃしん}、まだ{見|み}てないよね？",
                en: "Leo, in Japanese 'kekkon shite iru' means the *state* of being married! Oh, you haven't seen a photo of his wife yet, right?",
              },
              {
                speaker: "Leo",
                jp: "うん、まだ見ていません！あ、でも健司さんの有名なプリンのことはもう知っていますよ！",
                markup:
                  "うん、まだ{見|み}ていません！あ、でも{健司|けんじ}さんの{有名|ゆうめい}なプリンのことはもう{知|し}っていますよ！",
                en: "Right, I haven't seen one yet! Oh, but I already know about Kenji-san's famous custard pudding!",
              },
            ],
            punchline:
              "Kenji-san proudly pulled out a framed photo from Kyoto, where his wife was wearing a bright kimono and holding two matcha parfaits.",
          },
        ],
      },
      {
        id: "evening-checkin-scene",
        heading: "Checking In Before Dinner: もう & まだ in Action",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how naturally `もう`, `まだ`, `〜ています`, and `知りません` pop up in a ten-second phone call between friends deciding when to meet for dinner.",
              "One quick listening tip that will make anime, dramas, and Tokyo café chatter twice as clear: in casual conversation, **`〜ている`** almost always shrinks to **`〜てる`** (`食べてる`, `知ってる`, `住んでる`), and **`〜ていません`** shrinks to **`〜てない`** (`まだ食べてない`, `まだ終わってない`). Nothing changed grammatically—the tiny `い` just took a coffee break! Whenever you hear `まだ見てないの？` ('You haven't seen it yet?'), you are simply hearing casual `まだ見ていませんか`.",
              "And remember our light-switch test anytime a `〜ている` sentence surprises you: ask yourself whether the base verb is a *treadmill* (an action with duration like eating, reading, or running) or a *switch* (an instant change like getting married, putting on glasses, or opening a window). If it's a switch, `〜ている` describes the **state that remains afterward**—saving you from ever congratulating a twenty-five-year veteran couple on an imaginary wedding! Keep `もう` ('already') and `まだ〜ていません` ('not yet') right beside it, and everyday check-ins suddenly feel effortless.",
            ],
          },
          {
            type: "scene",
            title: "Are You Done With Work Yet?",
            location: "Phone Call · Kichijōji Evening",
            lines: [
              {
                speaker: "Mika",
                jp: "もしもしレオ、仕事はもう終わった？",
                markup: "もしもしレオ、{仕事|しごと}はもう{終|お}わった？",
                en: "Hey Leo, is work already over?",
              },
              {
                speaker: "Leo",
                jp: "ううん、まだ終わっていません。今、最後のメールを書いています。",
                markup: "ううん、まだ{終|お}わっていません。{今|いま}、{最後|さいご}のメールを{書|か}いています。",
                en: "Nope, it's not finished yet. I'm writing the last email right now.",
              },
              {
                speaker: "Mika",
                jp: "了解！駅前の新しいパスタ屋、知ってる？そこで待ってるね。",
                markup:
                  "{了解|りょうかい}！{駅前|えきまえ}の{新|あたら}しいパスタ{屋|や}、{知|し}ってる？そこで{待|ま}ってるね。",
                en: "Got it! Do you know the new pasta place in front of the station? I'll be waiting there.",
              },
              {
                speaker: "Leo",
                jp: "えっ、知らない！地図を送ってくれる？あと十分で出ます！",
                markup: "えっ、{知|し}らない！{地図|ちず}を{送|おく}ってくれる？あと{十分|じゅっぷん}で{出|で}ます！",
                en: "Wait, I don't know it! Can you send me a map? I'll leave in ten minutes!",
              },
            ],
            punchline:
              "Ten minutes later Leo arrived—wearing his green jacket (`緑のジャケットを着て`)—and finally stopped congratulating married café owners mid-brew.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ている (〜ています)",
        reading: "〜ている",
        meaning: "be doing; do habitually; be in a state of",
        note: "Casual speech often drops い → 〜てる",
      },
      {
        word: "知っている / 知らない",
        reading: "しっている / しらない",
        meaning: "to know / to not know",
        note: "Negative drops ている: 知りません (never 知っていません!)",
      },
      {
        word: "住んでいる",
        reading: "すんでいる",
        meaning: "to live in [place]",
        note: "Takes に: 東京に住んでいます",
      },
      {
        word: "結婚している",
        reading: "けっこんしている",
        meaning: "to be married",
        note: "Resulting state of getting married",
      },
      {
        word: "持っている",
        reading: "もっている",
        meaning: "to have, own, carry",
        note: "傘を持っていますか = Do you have an umbrella?",
      },
      {
        word: "着ている / かけている",
        reading: "きている / かけている",
        meaning: "to be wearing (top) / wearing (glasses)",
        note: "Putting on = light-switch verb → state uses ている",
      },
      {
        word: "もう",
        reading: "もう",
        meaning: "already (with past); not anymore (with negative)",
        note: "もう食べました = I already ate",
      },
      {
        word: "まだ",
        reading: "まだ",
        meaning: "still (with positive); not yet (with 〜ていません)",
        note: "いいえ、まだです = No, not yet",
      },
      {
        word: "開いている",
        reading: "あいている",
        meaning: "to be open",
        note: "State of an open door, window, or shop",
      },
      {
        word: "妻 / 奥さん",
        reading: "つま / おくさん",
        meaning: "my wife / someone else's wife",
        note: "Classic うち vs. そと family pair",
      },
    ],
    miniChecks: [
      {
        id: "l28-check-shiranai",
        prompt:
          "Someone asks この漢字を知っていますか ('Do you know this kanji?'). How do you politely say 'No, I don't know it'?",
        choices: [
          "いいえ、知っていません。",
          "いいえ、知りません。",
          "いいえ、知らています。",
          "いいえ、知っています。",
        ],
        answerIndex: 1,
        explanation:
          "Positive 'I know' is 知っています, while negative 'I don't know' drops ている and uses 知りません.",
      },
      {
        id: "l28-check-mada",
        prompt:
          "Mika asks もう宿題をしましたか ('Did you already do your homework?'). How do you say 'No, I haven't done it yet'?",
        choices: [
          "いいえ、もうしませんでした。",
          "いいえ、まだしていません。",
          "いいえ、まだしています。",
          "いいえ、もうしていません。",
        ],
        answerIndex: 1,
        explanation: "'Not yet' pairs まだ with 〜ていません: いいえ、まだしていません (or short いいえ、まだです).",
      },
      {
        id: "l28-check-kekkon",
        prompt: "What does 兄は結婚しています mean in natural English?",
        choices: [
          "My older brother is getting married right this second.",
          "My older brother is married.",
          "My older brother wants to get married.",
          "My older brother is not married yet.",
        ],
        answerIndex: 1,
        explanation:
          "結婚する is an instantaneous change verb, so 結婚しています describes the resulting state: 'is married.'",
      },
      {
        id: "l28-check-mou-neg",
        prompt: "What does もう雨は降っていません mean?",
        choices: [
          "It is already raining.",
          "It hasn't rained yet.",
          "It is still raining.",
          "It isn't raining anymore.",
        ],
        answerIndex: 3,
        explanation: "もう + negative means 'not anymore / no longer' (contrast with まだ + positive = 'still').",
      },
    ],
    takeaway:
      "〜ている handles ongoing actions (食べている), regular habits (働いている), and resulting states after instant changes (結婚している, 住んでいる, 知っている, 着ている). Remember that 'I don't know' is 知りません (not 知っていません), 'already' is もう〜ました, 'not yet' is まだ〜ていません, 'still' is まだ + positive, and 'not anymore' is もう + negative.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect ている states & もう/まだ",
        reason: "See how state verbs and ongoing actions look in natural Japanese sentences.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill て-form for instant 〜ている fluency",
        reason: "Fast て-form recall makes building 〜ています and 〜ていません effortless.",
      },
    ],
  },
};
