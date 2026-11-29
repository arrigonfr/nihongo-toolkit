// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "noun-modifiers-relative-clauses": {
    slug: "noun-modifiers-relative-clauses",
    hook: {
      setting:
        "5:10 p.m. · Lost-and-Found counter at Kichijōji Station, where Leo is trying to describe a very specific umbrella",
      text: "Leo wants to tell the station attendant, 'I'm looking for the blue umbrella **that I forgot on the train yesterday**.' In English, you say 'the umbrella' first and then tack 'that / which / who' clauses onto the back like train cars. Japanese flips the entire train around! There is **no word for 'that,' 'which,' or 'who'** in Japanese relative clauses—you simply take a plain-form mini-sentence (`昨日電車で忘れた`) and set it **directly IN FRONT OF the noun** (`昨日電車で忘れた傘`). Pair that superpower with materials (**`から作る` vs. `で作る`**) and turning adjectives into abstract nouns with **`〜さ`** (`高さ`, `楽しさ`), and your descriptive Japanese leaps straight into intermediate territory!",
    },
    sections: [
      {
        id: "relative-clauses-before-noun",
        heading: "Stacking Whole Sentences Before a Noun (Relative Clauses)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Good news first: you already know how adjectives sit directly in front of nouns (`赤い傘` — red umbrella; `静かな店` — quiet shop). In Japanese, **an entire verb phrase behaves identically to an adjective**: put the verb into **plain form** (dictionary, `ない`, `た`, or `なかった`) and drop it straight before the noun—zero 'that,' zero 'which,' zero 'who'!",
              "Watch how clean and fast this is:\n• `昨日買った本` = 'the book I bought yesterday' (literally: *yesterday-bought book*)\n• `母が作ったカレー` = 'the curry my mom made' (literally: *mom-made curry*)\n• `明日会う友達` = 'the friend I'm meeting tomorrow' (literally: *tomorrow-meet friend*)\n• `メガネをかけている人` = 'the person wearing glasses' (literally: *glasses-wearing person*)\n• `私が住んでいる町` = 'the town where I live' (literally: *I-live town*)",
              "Catch the **ONE golden particle rule** inside a relative clause: **NEVER use `は` inside a noun-modifying clause—always switch the subject to `が` (or occasionally `の`)!** Why? Because `は` belongs to the big main sentence (`母が作ったカレーは本当においしいです` — 'As for [the curry my mom made], it's truly delicious!'). Putting `は` inside `母は作ったカレー` splits the sentence in half! Keep **`が`** inside the modifier (`母が作ったカレー`) and save **`は`** for the big outer topic.",
              "Once a whole modified chunk like **`昨日駅で忘れた青い傘`** is built, it functions as **one single giant noun**—so you can drop it anywhere a normal noun goes (`を`, `が`, `は`, `に`, `で`): **`昨日駅で忘れた青い傘を探しています`** ('I'm looking for the blue umbrella I forgot at the station yesterday').",
            ],
          },
          {
            type: "examples",
            title: "Relative Clauses in Everyday Action",
            items: [
              {
                jp: "これは昨日、吉祥寺の本屋で買った小説です。",
                markup: "これは{昨日|きのう}、{吉祥寺|きちじょうじ}の{本屋|ほんや}で{買|か}った{小説|しょうせつ}です。",
                en: "This is the novel I bought at a Kichijōji bookstore yesterday.",
                literal: "This as-for, yesterday Kichijōji bookstore-at bought novel is.",
              },
              {
                jp: "あそこでコーヒーを飲んでいる人が健司さんです。",
                markup: "あそこでコーヒーを{飲|の}んでいる{人|ひと}が{健司|けんじ}さんです。",
                en: "The person drinking coffee over there is Kenji-san.",
                literal: "Over-there coffee drinking person (subject) Kenji-san is.",
              },
              {
                jp: "母が作ってくれた料理が一番おいしいです。",
                markup: "{母|はは}が{作|つく}ってくれた{料理|りょうり}が{一番|いちばん}おいしいです。",
                en: "The food my mom made for me is the most delicious.",
                literal: "Mom made-for-me food (subject) #1 delicious is.",
                note: "Subject inside the relative clause takes が (母が), never は!",
              },
              {
                jp: "今日は時間がなくて、朝ご飯を食べる暇がありませんでした。",
                markup:
                  "{今日|きょう}は{時間|じかん}がなくて、{朝|あさ}ご{飯|はん}を{食|た}べる{暇|ひま}がありませんでした。",
                en: "I had no time today, so I didn't have free time to eat breakfast.",
                literal: "Today time not-having, breakfast eat free-time didn't-exist.",
                note: "Relative clauses even translate English 'time to [do X]' (食べる暇) and 'place to [do X]' (勉強する場所)!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Put は or Polite ます Inside a Noun Modifier!",
            wrong: {
              jp: "私は昨日買いました本はおもしろいです。",
              markup: "{私|わたし}は{昨日|きのう}{買|か}いました{本|ほん}はおもしろいです。",
              literal: "Using は and polite ました inside a relative clause breaks the sentence.",
            },
            right: {
              jp: "私が昨日買った本はおもしろいです。",
              markup: "{私|わたし}が{昨日|きのう}{買|か}った{本|ほん}はおもしろいです。",
              en: "The book I bought yesterday is interesting.",
            },
            explanation:
              "Inside a noun modifier, always use plain forms (買った) and mark the inner subject with が (私が), leaving は for the outer topic (本は).",
          },
        ],
      },
      {
        id: "materials-kara-vs-de",
        heading: "What Things Are Made Of: 〜で作る vs. 〜から作る",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "While describing objects in detail, Japanese makes a wonderfully vivid distinction when you say what something is **made from** (`作る` / `作られる` — to make / be made):",
              "• **`[Material] で作る`** = **physical material you can STILL SEE!** (`木で作ったテーブル` — a table made of wood; `紙で作ったツル` — a crane made of paper; `布で作ったバッグ` — a bag made of cloth). Look at the wooden table—you can literally still see the wood!\n• **`[Ingredient] から作る`** = **raw source that TRANSFORMED into something unrecognizable!** (`ぶどうからワインを作る` — make wine from grapes; `お米から日本酒を作る` — make sake from rice; `大豆から豆腐を作る` — make tofu from soybeans; `牛乳からチーズを作る` — make cheese from milk). Look at a glass of sake or a block of tofu—you can't see individual rice grains or soybeans anymore; chemistry transformed them!",
              "Think of it as the **eyeball test**: can you still visually recognize the material on the finished object? Pick **`で`**! Did fermentation, baking, or chemistry transform it into a brand-new substance? Pick **`から`**! (Bonus: both often appear in the passive form **`作られている`** — 'is made of / from', as in `ワインはぶどうから作られています`.)",
            ],
          },
          {
            type: "examples",
            title: "The Eyeball Test: 〜で作る vs. 〜から作る",
            items: [
              {
                jp: "このカウンターは古い木で作られています。",
                markup: "このカウンターは{古|ふる}い{木|き}で{作|つく}られています。",
                en: "This counter is made of old wood.",
                literal: "This counter as-for, old wood-with is-made.",
                note: "You can still see the wood grain → で!",
              },
              {
                jp: "豆腐は大豆から作られます。",
                markup: "{豆腐|とうふ}は{大豆|だいず}から{作|つく}られます。",
                en: "Tofu is made from soybeans.",
                literal: "Tofu as-for, soybeans-from is-made.",
                note: "Soybeans transformed completely → から!",
              },
              {
                jp: "和紙で作ったしおりをもらいました。",
                markup: "{和紙|わし}で{作|つく}ったしおりをもらいました。",
                en: "I received a bookmark made of washi paper.",
                literal: "Washi-paper-with made bookmark received.",
              },
            ],
          },
        ],
      },
      {
        id: "adjective-to-noun-sa",
        heading: "Turning Adjectives Into Nouns: 〜さ (高さ・楽しさ・難しさ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, you need a jungle of unpredictable endings to turn adjectives into abstract nouns: high → *height*, heavy → *weight*, fun → *funness/enjoyment*, difficult → *difficulty*, kind → *kindness*. Japanese gives you **ONE single universal suffix**: **`さ`**!",
              "• **い-adjectives**: drop final **`い`**, add **`さ`** → `高い` → **`高さ`** (height / price level), `重い` → **`重さ`** (weight), `長い` → **`長さ`** (length), `楽しい` → **`楽しさ`** (fun / joy), `難しい` → **`難しさ`** (difficulty), `おいしい` → **`おいしさ`** (deliciousness), irregular `いい` → **`よさ`** (goodness / merit!).\n• **な-adjectives**: attach **`さ`** straight to the stem (no `な`!) → `静か` → **`静かさ`** (quietness), `便利` → **`便利さ`** (convenience), `親切` → **`親切さ`** (kindness), `大切` → **`大切さ`** (importance).",
              "Because **`〜さ`** creates an objective, measurable noun, you can immediately ask `富士山の高さは何メートルですか` ('What is the height of Mount Fuji in meters?'), `荷物の重さを量る` ('weigh the luggage'), or praise `日本の喫茶店の静かさが好きです` ('I love the quietness of Japanese kissaten cafés!').",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three High-Mileage Noun Tools in One Lesson",
            body: "• **Relative clause**: `[Plain Clause (with が)] + [Noun]` → `昨日買った本`, `母が作ったカレー`\n• **Materials**: `木で作る` (still visible) vs. `お米から作る` (chemically transformed)\n• **Abstract noun**: `い-adj (drop い) / な-adj stem + さ` → `高さ`, `重さ`, `楽しさ`, `静かさ`, `よさ`",
          },
        ],
      },
      {
        id: "lost-umbrella-rescue",
        heading: "Rescuing Leo's Very Specific Umbrella",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Stand beside Leo at the Kichijōji Station Lost-and-Found window—watching how relative clauses, `で作る`, and `〜さ` turn a vague 'I lost my umbrella' into a laser-accurate description.",
              "Notice one subtle, super-cool feature of Japanese relative clauses as you read: you can even stack a **location or time word** right inside the modifier (`三鷹駅で駅員が見つけた傘` — 'the umbrella that a station attendant found at Mitaka Station') or describe a **property of an object** (`持ち手が木で作られている傘` — 'an umbrella whose handle is made of wood'!). Because Japanese never needs 'whose,' 'where,' or 'in which,' you simply drop the full plain sentence right in front of `傘` and let the noun catch the entire description cleanly.",
              "And remember one quick contrast for `〜さ`: **`〜さ`** turns an adjective into an objective, measurable noun (`高さ` height, `重さ` weight, `大きさ` size, `長さ` length, `静かさ` quietness, `よさ` merit). Whenever you're filling out a shipping form at a Japanese post office or comparing two apartments, `重さ`, `大きさ`, and `静かさ` will immediately save the day!",
            ],
          },
          {
            type: "scene",
            title: "Describing the Missing Umbrella",
            location: "Kichijōji Station · Lost & Found Counter",
            lines: [
              {
                speaker: "Leo",
                jp: "すみません、昨日の中央線で忘れた傘を探しているんですが……",
                markup:
                  "すみません、{昨日|きのう}の{中央線|ちゅうおうせん}で{忘|わす}れた{傘|かさ}を{探|さが}しているんですが……",
                en: "Excuse me, I'm looking for an umbrella I forgot on the Chūō Line yesterday…",
              },
              {
                speaker: "Attendant",
                jp: "かしこまりました。どんな傘ですか。色や大きさなどを教えてください。",
                markup:
                  "かしこまりました。どんな{傘|かさ}ですか。{色|いろ}や{大|おお}きさなどを{教|おし}えてください。",
                en: "Certainly. What kind of umbrella is it? Please tell me its color, size, and so on.",
              },
              {
                speaker: "Leo",
                jp: "持ち手が木で作られている、紺色の折りたたみ傘です。長さは二十五センチぐらいで、重さもとても軽いです。",
                markup:
                  "{持|も}ち{手|て}が{木|き}で{作|つく}られている、{紺色|こんいろ}の{折|お}りたたみ{傘|かさ}です。{長さ|ながさ}は{二十五|にじゅうご}センチぐらいで、{重|おも}さもとても{軽|かる}いです。",
                en: "It's a navy-blue folding umbrella whose handle is made of wood. Its length is about 25 cm, and its weight is super light too.",
              },
              {
                speaker: "Attendant",
                jp: "あっ、こちらですね！三鷹駅で駅員が見つけた傘です。見つかってよかったですね！",
                markup:
                  "あっ、こちらですね！{三鷹駅|みたかえき}で{駅員|えきいん}が{見|み}つけた{傘|かさ}です。{見|み}つかってよかったですね！",
                en: "Oh, this one right here! It's the umbrella a station attendant found at Mitaka Station. I'm glad it turned up!",
              },
            ],
            punchline:
              "Once again, Japan's legendary lost-and-found system—plus Leo's spotless relative clause—reunited man and umbrella in under ninety seconds.",
          },
          {
            type: "scene",
            title: "Admiring Kenji-san's Craft Coffee",
            location: "Kissaten Kohaku · Victory Coffee",
            lines: [
              {
                speaker: "Mika",
                jp: "傘が見つかってよかったね！あ、今日健司さんが淹れてくれた豆、香りがすごくいいよ。",
                markup:
                  "{傘|かさ}が{見|み}つかってよかったね！あ、{今日|きょう}{健司|けんじ}さんが{淹|い}れてくれた{豆|まめ}、{香|かお}りがすごくいいよ。",
                en: "I'm glad your umbrella turned up! Oh, the beans Kenji-san brewed for us today smell amazing.",
              },
              {
                speaker: "Leo",
                jp: "ほんとだ！この喫茶店の良さは、コーヒーのおいしさだけじゃなくて、この静かさだよね。",
                markup:
                  "ほんとだ！この{喫茶店|きっさてん}の{良|よ}さは、コーヒーのおいしさだけじゃなくて、この{静|しず}かさだよね。",
                en: "You're right! The beauty of this café isn't just the deliciousness of the coffee, it's this quietness too.",
              },
              {
                speaker: "Kenji-san",
                jp: "おっ、うれしいことを言ってくれるね！じゃあ、僕が朝から作ったチーズケーキも食べていきなさい。",
                markup:
                  "おっ、うれしいことを{言|い}ってくれるね！じゃあ、{僕|ぼく}が{朝|あさ}から{作|つく}ったチーズケーキも{食|た}べていきなさい。",
                en: "Ooh, you sure say nice things! Then go ahead and eat the cheesecake I made this morning too.",
              },
            ],
            punchline:
              "Relative clauses + 〜さ just earned Leo and Mika two complimentary slices of homemade cheesecake.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "高さ / 長さ / 重さ",
        reading: "たかさ / ながさ / おもさ",
        meaning: "height / length / weight",
        note: "い-adjective (drop い) + さ turns adjectives into nouns",
      },
      {
        word: "大きさ / 静かさ / 良さ",
        reading: "おおきさ / しずかさ / よさ",
        meaning: "size / quietness / goodness (merit)",
        note: "Irregular いい → よさ (良さ)",
      },
      {
        word: "〜で作る",
        reading: "〜でつくる",
        meaning: "to make out of [visible material]",
        note: "木で作ったテーブル = table made of wood",
      },
      {
        word: "〜から作る",
        reading: "〜からつくる",
        meaning: "to make from [transformed ingredient]",
        note: "ぶどうからワインを作る = make wine from grapes",
      },
      { word: "持ち手", reading: "もちて", meaning: "handle, grip", note: "傘の持ち手 = umbrella handle" },
      {
        word: "紺色",
        reading: "こんいろ",
        meaning: "navy blue",
        note: "Popular color for Japanese uniforms and umbrellas",
      },
      {
        word: "駅員",
        reading: "えきいん",
        meaning: "station attendant / staff",
        note: "駅 (station) + 員 (staff member)",
      },
      {
        word: "大豆 / 豆腐",
        reading: "だいず / とうふ",
        meaning: "soybeans / tofu",
        note: "Classic から作る example: 豆腐は大豆から作られます",
      },
      { word: "量る", reading: "はかる", meaning: "to weigh, measure", note: "重さを量る = measure the weight" },
      { word: "暇", reading: "ひま", meaning: "free time, leisure", note: "食べる暇がない = have no time to eat" },
    ],
    miniChecks: [
      {
        id: "l45-check-relative",
        prompt: "Which sentence correctly says 'The curry that Mika made is delicious'?",
        choices: [
          "ミカさんは作ったカレーはおいしいです。",
          "ミカさんが作りましたカレーはおいしいです。",
          "ミカさんが作ったカレーはおいしいです。",
          "ミカさんが作るのカレーはおいしいです。",
        ],
        answerIndex: 2,
        explanation:
          "Relative clauses use plain form (作った) directly before the noun and mark the inner subject with が (ミカさんが).",
      },
      {
        id: "l45-check-material-kara",
        prompt: "Choose the right particle: 日本酒はお米 ___ 作られます ('Sake is made from rice').",
        choices: ["で", "から", "に", "を"],
        answerIndex: 1,
        explanation:
          "Because rice ferments and transforms completely into liquid sake (no longer visible as rice), use から.",
      },
      {
        id: "l45-check-sa-ii",
        prompt: "How do you turn irregular いい ('good') into the noun 'goodness / merit' using さ?",
        choices: ["いさ", "いいさ", "よさ", "よくさ"],
        answerIndex: 2,
        explanation: "Irregular いい uses its よ- stem before さ → よさ (良さ).",
      },
      {
        id: "l45-check-material-de",
        prompt: "Choose the right particle: この箱は紙 ___ 作られています ('This box is made of paper').",
        choices: ["で", "から", "へ", "と"],
        answerIndex: 0,
        explanation: "You can still visually see the paper in the finished box, so use で.",
      },
    ],
    takeaway:
      "Stack plain-form mini-sentences directly in front of any noun (using が, never は, for the inner subject) to build crisp relative clauses like 昨日買った本 and 母が作ったカレー. Use で for visible materials (木で作る) vs. から for transformed raw ingredients (お米から作る), and snap さ onto adjective stems (高さ, 重さ, 静かさ, よさ) to turn any adjective into a clean, measurable noun ready for everyday Tokyo conversations, lost-and-found counters, and official shipping forms.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "See relative clauses parsed inside sentences",
        reason: "Visualize how multi-word modifiers attach directly to the noun they describe.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Explore 〜さ abstract nouns",
        reason: "Check readings and examples for 高さ, 重さ, 難しさ, and 楽しさ.",
      },
    ],
  },

  "potential-verbs-can-do": {
    slug: "potential-verbs-can-do",
    hook: {
      setting:
        "11:20 a.m. · A sunlit Kichijōji community kitchen, where Leo just signed up for a Saturday home-cooking class",
      text: "Back in Lesson 34, you learned how to say 'I can cook' with **`料理を作ることができます`**. That works everywhere—yet listen to native speakers in a kitchen, café, or train station and you'll notice they almost always use a sleeker, faster one-word turbo version: **`作れる`**, **`読める`**, **`話せる`**, **`食べられる`**! Welcome to **Potential Verbs (`可能形`)**—the N4 upgrade that cuts your sentences in half, pairs cleanly with **`が`**, and finally explains why 'I can see Mount Fuji from here' uses **`見える`** instead of `見られる`!",
    },
    sections: [
      {
        id: "potential-conjugation",
        heading: "Building Potential Verbs: Godan -える, Ichidan -られる & Irregulars",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is the best gift about potential verbs: **every single potential verb in Japanese becomes a regular Ichidan verb**—meaning once you build it, its polite form just swaps `る` for `ます` (`読める` → `読めます`, `読めない`, `読めました`)!",
              "Now learn the three crisp conjugation recipes:\n1. **Godan verbs**: shift the final **`-u` sound to the `-e` column** and add **`る`**!\n   • `読む` (read) → **`読める`** (can read)\n   • `話す` (speak) → **`話せる`** (can speak)\n   • `書く` (write) → **`書ける`** (can write)\n   • `行く` (go) → **`行ける`** (can go)\n   • `泳ぐ` (swim) → **`泳げる`** (can swim)\n   • `買う` (buy) → **`買える`** (can buy)\n   • `作る` (make) → **`作れる`** (can make)\n2. **Ichidan verbs**: drop `る`, add **`られる`**!\n   • `食べる` (eat) → **`食べられる`** (can eat)\n   • `見る` (see/watch) → **`見られる`** (can see/watch)\n   • `寝る` (sleep) → **`寝られる`** (can sleep)\n   *(Spoken shortcut alert! In casual Tokyo speech, people very often drop the `ら`—saying **`食べれる`** and **`見れる`**! It's called `ら抜き言葉`, super common in conversation, though keep full **`られる`** for polite speech and JLPT exams!)*\n3. **Irregular verbs**:\n   • `する` (do) → **`できる`** (can do — you already know this one!)\n   • `来る (くる)` (come) → **`来られる (こられる)`** (can come — note `こ`, not `き`!).",
            ],
          },
          {
            type: "examples",
            title: "Potential Verbs Across All Three Groups",
            items: [
              {
                jp: "レオさんは日本語が少し話せます。",
                markup: "レオさんは{日本語|にほんご}が{少|すこ}し{話|はな}せます。",
                en: "Leo can speak Japanese a little.",
                literal: "Leo-san as-for, Japanese (subject) a-little can-speak.",
                note: "Godan 話す → 話せる → 話せます.",
              },
              {
                jp: "辛い料理も食べられますか。",
                markup: "{辛|から}い{料理|りょうり}も{食|た}べられますか。",
                en: "Can you eat spicy food too?",
                literal: "Spicy food-also can-eat-?",
                note: "Ichidan 食べる → 食べられる → 食べられます.",
              },
              {
                jp: "明日のパーティーに来られますか。",
                markup: "{明日|あした}のパーティーに{来|こ}られますか。",
                en: "Can you come to tomorrow's party?",
                literal: "Tomorrow's party-to can-come-?",
                note: "Irregular 来る → 来られる (こられる)!",
              },
              {
                jp: "ここでは現金しか使えません。",
                markup: "ここでは{現金|げんきん}しか{使|つか}えません。",
                en: "You can only use cash here.",
                literal: "Here-at cash-only can-use-not (= only cash!).",
                note: "Godan 使う → 使える → 使えません ('cannot use').",
              },
            ],
          },
        ],
      },
      {
        id: "potential-particle-ga",
        heading: "Particle Shift: Why Potential Verbs Love が (Instead of を)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember Lesson 30's `が`-squad (`わかる`, `できる`, `好き`)? Because potential verbs describe an **ability or state** ('is readable / is speakable'), the direct object particle **`を` normally switches to `が`**!",
              "Compare:\n• Normal action: `漢字**を**読みます` ('I read kanji')\n• Potential ability: **`漢字が読めます`** ('I can read kanji')\n• Normal action: `お寿司**を**食べます` ('I eat sushi')\n• Potential ability: **`お寿司が食べられます`** ('I can eat sushi')",
              "Note: you will occasionally hear native speakers keep `を` in long sentences (`この店のラーメンを食べられる`), and it isn't a disaster—yet **`が`** is the clean, standard, JLPT-preferred particle for potential verbs! (Particles other than `を`—like `に`, `へ`, `で`, `と`—never change: `パーティーに行けます` 'I can go to the party', `カードで払えます` 'You can pay by card'.)",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Say 来れる (きれる) or するられる!",
            wrong: {
              jp: "明日、パーティーにきられますか。料理をするられます。",
              markup: "{明日|あした}、パーティーにきられますか。{料理|りょうり}をするられます。",
              literal: "Wrong reading on 来る (こられる, not きられる) and wrong potential for する (できる).",
            },
            right: {
              jp: "明日、パーティーに来られますか（こられますか）。料理ができます。",
              markup: "{明日|あした}、パーティーに{来|こ}られますか（こられますか）。{料理|りょうり}ができます。",
              en: "Can you come to the party tomorrow? I can cook.",
            },
            explanation:
              "Irregular する always turns into できる, and 来る (くる) turns into 来られる (こられる — pronounced ko-ra-re-ru).",
          },
        ],
      },
      {
        id: "mieru-kikoeru-vs-potential",
        heading: "Spontaneous Perception: 見える & 聞こえる vs. 見られる & 聞ける",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now unlock one of the cleverest, most rewarding distinctions in all of JLPT N4! Japanese splits 'can see' into **`見える (みえる)`** vs. **`見られる (みられる)`**, and 'can hear' into **`聞こえる (きこえる)`** vs. **`聞ける (きける)`**.",
              "Here is the crystal-clear rule:\n1. **`見える` (be visible) & `聞こえる` (be audible)** = **spontaneous, natural perception!** Your eyes or ears simply catch it without buying a ticket or making an effort: **`窓から富士山が見えます`** ('You can see Mount Fuji from the window!'), **`外から鳥の声が聞こえます`** ('I can hear birds chirping from outside!'), **`後ろの席でも黒板が見えますか`** ('Is the blackboard visible from the back seat too?').\n2. **`見られる` (can watch/view) & `聞ける` (can listen to)** = **intentional action made possible by circumstances/tickets/equipment!** **`この映画館で古い映画が見られます`** ('You can watch old movies at this cinema!'), **`このアプリで日本のラジオが聞けます`** ('You can listen to Japanese radio on this app!').",
              "Test yourself in two seconds: if Mount Fuji naturally enters your eyeballs when you open the curtains, that's **`見える`**! If you bought a museum ticket so you're allowed to view a rare painting, that's **`見られる`**!",
              "One more practical check that saves beginners from a sneaky trap: notice that **non-volitional / involuntary verbs** (like `わかる` 'understand', `ある` 'exist', or `雨が降る` 'rain falls') do **NOT** have potential forms—you never say *wakareru* for 'can understand' (`わかります` already carries 'understand / can understand'!). Meanwhile, once you build any regular potential verb (`話せる`, `読める`, `食べられる`, `来られる`), you can freely plug it straight into every N4 pattern you're learning next: `日本語が話せるようになった` ('I became able to speak Japanese!'), `行けるかどうかわからない` ('I don't know whether I can go!'), and `食べられるもの` ('things I can eat').",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "見える / 聞こえる vs. 見られる / 聞ける",
            body: "• **Natural / effortless sight & sound**: `富士山が見える` (Mt. Fuji is visible), `音楽が聞こえる` (Music is audible from next door)\n• **Intentional opportunity / access**: `この映画が見られる` (Can watch this movie), `ライブで生演奏が聞ける` (Can listen to live music at the concert)",
          },
        ],
      },
      {
        id: "saturday-cooking-class",
        heading: "Cooking Class & Clearing Up 見える vs. 見られる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Tie on an apron with Leo and Mika at the Kichijōji community kitchen—where frying pans sizzle, Mount Fuji peeks out the fifth-floor window, and potential verbs fly across the counter.",
              "Before you start flipping tamagoyaki, catch two extra real-world details about potential verbs that will make your listening twice as sharp! First, remember how **Ichidan verbs** like `食べる` and `見る` have official potential forms **`食べられる`** and **`見られる`**, while in everyday Tokyo speech friends constantly shorten them to **`食べれる`** and **`見れる`** (called `ら抜き言葉` — 'ra-dropped speech'). Use full `られる` in polite business Japanese, writing, and JLPT tests, and smile knowingly when you hear Mika or a café regular casually say `辛いもの食べれる？`!",
              "Second, notice how potential verbs pair like magic with **`〜しか〜ない`** ('only / nothing but') and **`もう`** ('already')! Saying **`まだひらがなしか読めません`** ('I can only read hiragana so far') or **`もう一人で電車に乗れます`** ('I can already ride the train by myself!') lets you talk honestly and naturally about your exact skills and progress. And don't forget **`見える`** vs. **`見られる`**: when Mount Fuji pops out of the clouds right outside the kitchen window, everybody shouts **`富士山が見える！`**—never `見られる`!",
            ],
          },
          {
            type: "examples",
            title: "Natural Perception (見える・聞こえる) vs. Intentional Access (見られる・聞ける)",
            items: [
              {
                jp: "晴れた朝は、アパートの窓から富士山が見えます。",
                markup: "{晴|は}れた{朝|あさ}は、アパートの{窓|まど}から{富士山|ふじさん}が{見|み}えます。",
                en: "On clear mornings, Mount Fuji is visible from my apartment window.",
                literal: "Clear morning as-for, apartment's window-from Mt. Fuji is-visible.",
                note: "Natural, effortless sight → 見える.",
              },
              {
                jp: "隣の部屋からギターの音が聞こえます。",
                markup: "{隣|となり}の{部屋|へや}からギターの{音|おと}が{聞|き}こえます。",
                en: "I can hear the sound of a guitar from the next room.",
                literal: "Next room-from guitar's sound is-audible.",
                note: "Natural, effortless sound reaching your ears → 聞こえる.",
              },
              {
                jp: "この美術館では、有名な浮世絵が見られます。",
                markup: "この{美術館|びじゅつかん}では、{有名|ゆうめい}な{浮世絵|うきよえ}が{見|み}られます。",
                en: "At this art museum, you can view famous ukiyo-e woodblock prints.",
                literal: "This museum-at, famous ukiyo-e can-view.",
                note: "Intentional access/opportunity → 見られる.",
              },
            ],
          },
          {
            type: "scene",
            title: "Mastering Tamagoyaki at the Community Kitchen",
            location: "Kichijōji Community Center · 5th Floor Kitchen",
            lines: [
              {
                speaker: "Instructor",
                jp: "みなさん、こんにちは！今日は三十分で美味しい卵焼きが作れるようになりますよ。",
                markup:
                  "みなさん、こんにちは！{今日|きょう}は{三十分|さんじゅっぷん}で{美味|おい}しい{卵焼|たまごや}きが{作|つく}れるようになりますよ。",
                en: "Hello everyone! Today in thirty minutes you'll become able to make delicious rolled omelet!",
              },
              {
                speaker: "Leo",
                jp: "すみません、先生！ここから手元がよく見えます。あ、箸で卵がうまく巻けるかちょっと心配です……",
                markup:
                  "すみません、{先生|せんせい}！ここから{手元|てもと}がよく{見|み}えます。あ、{箸|はし}で{卵|たまご}がうまく{巻|ま}けるかちょっと{心配|しんぱい}です……",
                en: "Excuse me, teacher! I can see your hands clearly from here. Oh, I'm a little worried whether I can roll the egg neatly with chopsticks…",
              },
              {
                speaker: "Mika",
                jp: "大丈夫だよ、レオはもう箸が上手に使えるじゃない！わっ、窓の外を見て！今日は富士山が見えるよ！",
                markup:
                  "{大丈夫|だいじょうぶ}だよ、レオはもう{箸|はし}が{上手|じょうず}に{使|つか}えるじゃない！わっ、{窓|まど}の{外|そと}を{見|み}て！{今日|きょう}は{富士山|ふじさん}が{見|み}えるよ！",
                en: "You're fine—you can already use chopsticks well, Leo! Whoa, look outside the window! You can see Mount Fuji today!",
              },
              {
                speaker: "Leo",
                jp: "うわあ、本当だ！料理をしながら富士山が見えるなんて最高だね！",
                markup:
                  "うわあ、{本当|ほんとう}だ！{料理|りょうり}をしながら{富士山|ふじさん}が{見|み}えるなんて{最高|さいこう}だね！",
                en: "Whoa, really! Being able to see Mount Fuji while cooking is the absolute best!",
              },
            ],
            punchline:
              "Leo's first tamagoyaki looked slightly like a golden accordion, yet tasted so good Mika immediately asked for the recipe.",
          },
          {
            type: "scene",
            title: "Planning a Jazz Night Afterward",
            location: "Walk Down Nakamichi-dōri · 2:00 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "今夜、あのジャズ喫茶で生演奏が聞けるんだって！ミカは行ける？",
                markup:
                  "{今夜|こんや}、あのジャズ{喫茶|きっさ}で{生演奏|なまえんそう}が{聞|き}けるんだって！ミカは{行|い}ける？",
                en: "I heard you can listen to live music at that jazz café tonight! Can you go, Mika?",
              },
              {
                speaker: "Mika",
                jp: "うん、七時までには行けるよ！あ、クレジットカードは使えるかな。",
                markup: "うん、{七時|しちじ}までには{行|い}けるよ！あ、クレジットカードは{使|つか}えるかな。",
                en: "Yeah, I can make it by seven! Oh, I wonder if we can use credit cards.",
              },
              {
                speaker: "Leo",
                jp: "たしか現金しか使えないから、駅でお金を下ろしていこう！",
                markup: "たしか{現金|げんきん}しか{使|つか}えないから、{駅|えき}でお{金|かね}を{下|お}ろしていこう！",
                en: "If I recall right you can only use cash, so let's withdraw money at the station on the way!",
              },
            ],
            punchline:
              "Both made it by 6:55, grabbed front-row seats where every saxophone note could be heard (`聞こえる`) crystal clear, and celebrated Leo's new potential-verb superpowers.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "話せる / 読める / 書ける",
        reading: "はなせる / よめる / かける",
        meaning: "can speak / can read / can write",
        note: "Godan potential: shift final -u to -e + る",
      },
      {
        word: "食べられる / 見られる",
        reading: "たべられる / みられる",
        meaning: "can eat / can watch or view",
        note: "Ichidan potential: drop る + られる",
      },
      {
        word: "来られる / できる",
        reading: "こられる / できる",
        meaning: "can come / can do",
        note: "Irregular potentials of 来る and する",
      },
      {
        word: "見える / 聞こえる",
        reading: "みえる / きこえる",
        meaning: "be visible / be audible (spontaneous)",
        note: "Natural perception entering your eyes/ears without effort",
      },
      {
        word: "卵焼き",
        reading: "たまごやき",
        meaning: "Japanese rolled omelet",
        note: "Classic bento & home-cooking favorite",
      },
      { word: "巻く", reading: "まく", meaning: "to roll, wrap", note: "Godan く → potential 巻ける" },
      {
        word: "生演奏",
        reading: "なまえんそう",
        meaning: "live musical performance",
        note: "生 (live/fresh) + 演奏 (performance)",
      },
      { word: "現金", reading: "げんきん", meaning: "cash", note: "現金しか使えません = Cash only" },
      {
        word: "手元",
        reading: "てもと",
        meaning: "at hand, one's hands (while working)",
        note: "手元がよく見える = can see the hands clearly",
      },
      {
        word: "〜しか〜ない",
        reading: "〜しか〜ない",
        meaning: "only ~ (nothing but ~)",
        note: "Always pairs with negative: 現金しか使えない",
      },
    ],
    miniChecks: [
      {
        id: "l46-check-godan-pot",
        prompt: "What is the potential form of the Godan verb 泳ぐ (およぐ — 'to swim')?",
        choices: ["泳ぐられる", "泳げる", "泳がる", "泳ぎる"],
        answerIndex: 1,
        explanation: "Godan verbs shift their final -u syllable to the -e column + る: 泳ぐ (gu) → 泳げる (geru).",
      },
      {
        id: "l46-check-ga",
        prompt: "Choose the most natural particle: 私は日本語の新聞 ___ 読めます。",
        choices: ["が", "に", "で", "へ"],
        answerIndex: 0,
        explanation: "Potential verbs normally mark the object of ability with が: 新聞が読めます.",
      },
      {
        id: "l46-check-mieru",
        prompt:
          "You open your hotel curtains and Mount Fuji is right there in front of your eyes. Which verb fits best?",
        choices: [
          "窓から富士山が見えます！",
          "窓から富士山を見られます！",
          "窓から富士山が聞こえます！",
          "窓から富士山を聞けます！",
        ],
        answerIndex: 0,
        explanation: "Spontaneous, effortless visual perception uses 見える (富士山が見えます).",
      },
      {
        id: "l46-check-kikoeru",
        prompt:
          "Your phone connection is choppy and you want to say 'I can't hear your voice well!' Which sentence is right?",
        choices: ["声がよく聞けません。", "声がよく聞こえません。", "声をよく見えます。", "声が見られません。"],
        answerIndex: 1,
        explanation: "Whether a sound naturally reaches your ears uses 聞こえる / 聞こえません ('I can't hear you!').",
      },
    ],
    takeaway:
      "Build sleek potential verbs cleanly—Godan shifts -u to -e + る (読める, 話せる, 泳げる), Ichidan adds られる (食べられる, 見られる), する → できる, and 来る → 来られる (こられる)—and mark the object of ability with が. Save 見える and 聞こえる for effortless natural perception (富士山が見える, 声が聞こえない), and use 見られる / 聞ける for intentional opportunities, museum tickets, live shows, streaming apps, and everyday access across Japan—and remember that every potential verb conjugates cleanly as a regular Ichidan verb across every single tense.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill Potential Form across all verb groups",
        reason: "Practice Godan -える and Ichidan -られる conversions until they are automatic.",
      },
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Check potential verb tables",
        reason: "Verify any tricky verb's potential stem and polite forms.",
      },
    ],
  },

  "easy-hard-yasui-nikui-zurai": {
    slug: "easy-hard-yasui-nikui-zurai",
    hook: {
      setting:
        "3:40 p.m. · A sleek stationery shop in Kichijōji, where Leo is test-driving three fountain pens and a stubbornly heavy travel suitcase",
      text: "Leo scribbles his name with Pen #1 and grins: 'Whoa, this pen is super **easy to write with**!' He tries Pen #2, which scratches like a cranky squirrel: 'Oof, this one is **hard to write with**.' Then the clerk asks whether he wants the neon-pink suitcase for 45,000 yen, and Leo hesitates—it's physically fine, yet emotionally **awkward to say no**! Japanese packs all three sensations into three razor-sharp suffixes that snap straight onto any verb's **`ます`-stem**: **`やすい`** (easy / prone to), **`にくい`** (objectively hard / unlikely to), and **`づらい`** (physically or emotionally painful/awkward to).",
    },
    sections: [
      {
        id: "yasui-easy-and-prone",
        heading: "Easy to Do — Or Prone to Happening: V(ます-stem) + やすい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Take any verb's **`ます`-stem** (`書きます` → `書き`, `読みます` → `読み`, `使います` → `使い`) and snap on **`やすい`** (written 易い, though almost always in hiragana!). The resulting word becomes a **100% regular い-adjective** (`書きやすいです`, `書きやすくないです`, `書きやすいペン`)!",
              "Watch the **two super-useful meanings** of **`〜やすい`**:\n1. **Easy to do (with active verbs)**:\n   • `このペンは書きやすいです` ('This pen is easy to write with.')\n   • `先生の漢字の説明はとてもわかりやすいです` ('The teacher's kanji explanation is super easy to understand!')\n   • `吉祥寺は住みやすい町です` ('Kichijōji is an easy town to live in / very livable.')\n2. **Tends to / Prone to (with change or natural-event verbs)**:\n   • `このグラスは割れやすいです` ('This glass breaks easily / is fragile.')\n   • `白いシャツは汚れやすいです` ('White shirts stain easily.')\n   • `冬は風邪をひきやすいです` ('In winter it's easy to catch a cold.')",
              "Notice how cleanly both meanings flow from one single core idea: *the action happens with very little friction!* Whether it's a smooth pen (`書きやすい`) or a fragile teacup (`割れやすい`), **`V(ます-stem) + やすい`** says it in one crisp word.",
            ],
          },
          {
            type: "examples",
            title: "Using 〜やすい for Ease & Tendencies",
            items: [
              {
                jp: "この辞書は字が大きくて読みやすいです。",
                markup: "この{辞書|じしょ}は{字|じ}が{大|おお}きくて{読|よ}みやすいです。",
                en: "This dictionary has big letters and is easy to read.",
                literal: "This dictionary letters big-and easy-to-read is.",
              },
              {
                jp: "このアプリはとても使いやすいですね。",
                markup: "このアプリはとても{使|つか}いやすいですね。",
                en: "This app is really easy to use, isn't it!",
                literal: "This app very easy-to-use is-right.",
              },
              {
                jp: "白い靴は雨の日に汚れやすいです。",
                markup: "{白|しろ}い{靴|くつ}は{雨|あめ}の{日|ひ}に{汚|よご}れやすいです。",
                en: "White shoes get dirty easily on rainy days.",
                literal: "White shoes rainy-day-on prone-to-get-dirty is.",
                note: "Prone to / tends to happen (汚れる → 汚れやすい).",
              },
              {
                jp: "ここは駅に近くて住みやすい場所です。",
                markup: "ここは{駅|えき}に{近|ちか}くて{住|す}みやすい{場所|ばしょ}です。",
                en: "This is a livable place close to the station.",
                literal: "Here station-to close-and easy-to-live place is.",
              },
            ],
          },
        ],
      },
      {
        id: "nikui-objective-difficulty",
        heading: "Hard to Do — Or Unlikely to Happen: V(ます-stem) + にくい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip the switch to the exact opposite of `やすい`: **`V(ます-stem) + にくい`** (also a full **い-adjective**: `書きにくいです`, `読みにくかった`). Just like `やすい`, **`にくい`** covers both **objective difficulty** and **resistance to change**:",
              "1. **Objectively difficult to do**:\n   • `この漢字は画数が多くて覚えにくいです` ('This kanji has lots of strokes and is hard to memorize.')\n   • `この靴は硬くて歩きにくいです` ('These shoes are stiff and hard to walk in.')\n   • `声が小さくて聞き取りにくいです` ('The voice is quiet and hard to catch.')\n2. **Hard to break / unlikely to happen**:\n   • `このマグカップは割れにくいです` ('This mug is hard to break / sturdy!')\n   • `この素材は汚れにくいです` ('This material resists stains / doesn't get dirty easily!')",
              "Notice that **`にくい` is cool, neutral, and objective**—it describes a physical or technical property of the object itself (`割れにくい`, `覚えにくい`, `読みにくい`). Even positive product ads in Tokyo boast **`壊れにくい！`** ('Hard to break / super durable!') and **`疲れにくい靴`** ('Shoes that don't tire your feet easily!').",
            ],
          },
          {
            type: "pitfall",
            title: "Use the ます-Stem Before やすい・にくい・づらい (Never Dictionary Form!)",
            wrong: {
              jp: "この本は読むやすいです。この字は書くにくいです。",
              markup: "この{本|ほん}は{読|よ}むやすいです。この{字|じ}は{書|か}くにくいです。",
              literal: "Dictionary form 読む / 書く cannot attach directly to やすい / にくい.",
            },
            right: {
              jp: "この本は読みやすいです。この字は書きにくいです。",
              markup: "この{本|ほん}は{読|よ}みやすいです。この{字|じ}は{書|か}きにくいです。",
              en: "This book is easy to read. This character is hard to write.",
            },
            explanation:
              "やすい, にくい, and づらい always snap onto the verb's ます-stem (読みやすい, 書きにくい, 言いづらい).",
          },
        ],
      },
      {
        id: "zurai-emotional-physical-friction",
        heading: "Painful or Emotionally Awkward to Do: V(ます-stem) + づらい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "So if `にくい` already means 'hard to do,' why does Japanese also have **`づらい`** (from the kanji **辛い `つらい`** — painful / tough!)? Because `にくい` is cool and objective, while **`づらい` brings human FEELINGS, physical discomfort, or social awkwardness into the room!**",
              "Feel the unmistakable contrast side by side:\n• **`言いにくい`** = hard to pronounce (e.g., a tongue-twister word!) OR hard to say.\n• **`言いづらい`** = **emotionally awkward or painful to say!** (`ちょっと言いづらいんですが、実は……` — 'This is a bit awkward to bring up, actually…'; `断りづらい` — 'hard/awkward to turn down!').\n• **`歩きにくい`** = hard to walk (e.g., narrow rocky trail).\n• **`歩きづらい`** = **physically uncomfortable / painful to walk** (e.g., blistered feet or tight new dress shoes!).\n• **`生きづらい`** = 'emotionally tough to live (in a stressful society)' — you would never use `割れづらい` for a ceramic mug because mugs don't have feelings!",
              "Remember that one bright rule: **mugs, rain, and inanimate nature take `にくい`** (`割れにくい`, `乾きにくい` 'hard to dry'), while **human discomfort, embarrassment, or emotional hesitation love `づらい`** (`言いづらい`, `頼みづらい` 'awkward to ask a favor', `聞きづらい` 'awkward to ask someone')!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "にくい vs. づらい — Objective vs. Human Friction",
            body: "• **`〜やすい`**: easy to do (`読みやすい`) OR prone to (`割れやすい`)\n• **`〜にくい`**: objectively hard (`覚えにくい`) OR resistant to (`壊れにくい`, `汚れにくい` — great for inanimate objects!)\n• **`〜づらい`**: physically uncomfortable OR emotionally awkward (`言いづらい`, `断りづらい`, `頼みづらい` — human feelings!)",
          },
        ],
      },
      {
        id: "stationery-shop-test-drive",
        heading: "Fountain Pens, Awkward Refusals & Durable Mugs",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo and Mika through Kichijōji's favorite stationery shop as they test fountain pens, admire stain-resistant tote bags, and navigate a hilariously polite sales clerk.",
              "Keep one awesome grammar bonus in mind as you read: because **`〜やすい`**, **`〜にくい`**, and **`〜づらい`** all turn the verb into a **regular い-adjective**, you can conjugate them in every single way you already mastered back in Lessons 20 and 21! Turn them into adverbs (`わかりやすく説明してください` — 'Please explain in an easy-to-understand way!'), chain them with `くて` (`軽くて持ちやすい` — 'light and easy to hold'), pair them with `なる` (`忘れにくくなる` — 'become hard to forget!'), or put them directly before a noun (`読みやすい本` — 'an easy-to-read book').",
              "Also notice how **`〜づらい`** often softens a sensitive topic in Japanese workplace culture: opening a delicate conversation with **`ちょっと言いづらいんですが……`** ('This is a bit hard to bring up, actually…') immediately signals empathy and respect before you deliver honest feedback! Pair it with Lesson 39's `〜んですが`, and you have one of the most tactful conversation openers in the entire Japanese language—ideal for office discussions, polite declines, and honest check-ins with friends.",
            ],
          },
          {
            type: "examples",
            title: "Emotional & Physical Friction With 〜づらい",
            items: [
              {
                jp: "新しい靴が少しきつくて、歩きづらいです。",
                markup: "{新|あたら}しい{靴|くつ}が{少|すこ}しきつくて、{歩|ある}きづらいです。",
                en: "My new shoes are a little tight, so they're uncomfortable to walk in.",
                literal: "New shoes a-bit tight-and, painful-to-walk is.",
                note: "Physical discomfort → 歩きづらい.",
              },
              {
                jp: "忙しい部長に、休みの相談はちょっと言いづらいです。",
                markup: "{忙|いそが}しい{部長|ぶちょう}に、{休|やす}みの{相談|そうだん}はちょっと{言|い}いづらいです。",
                en: "It's a bit awkward to bring up taking time off to a busy manager.",
                literal: "Busy manager-to, time-off consultation a-bit awkward-to-say is.",
                note: "Emotional hesitation → 言いづらい.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Three-Pen Test Drive",
            location: "Nakamichi-dōri Stationery Shop · Pen Testing Counter",
            lines: [
              {
                speaker: "Leo",
                jp: "おお、この青いペン、すごく書きやすい！インクも乾きやすいし、最高だね。",
                markup:
                  "おお、この{青|あお}いペン、すごく{書|か}きやすい！インクも{乾|かわ}きやすいし、{最高|さいこう}だね。",
                en: "Whoa, this blue pen is super easy to write with! The ink dries easily too—it's awesome.",
              },
              {
                speaker: "Mika",
                jp: "こっちの細いペンはちょっと持ちにくいなあ。でも、このノートは紙が厚くて破れにくいよ！",
                markup:
                  "こっちの{細|ほそ}いペンはちょっと{持|も}ちにくいなあ。でも、このノートは{紙|かみ}が{厚|あつ}くて{破|やぶ}れにくいよ！",
                en: "This skinny pen is a bit hard to hold. Though this notebook has thick paper so it's hard to tear!",
              },
              {
                speaker: "Leo",
                jp: "あ、さっき店員さんがすごく丁寧に高級な万年筆をすすめてくれたんだけど……「高すぎます」って言いづらいよね。",
                markup:
                  "あ、さっき{店員|てんいん}さんがすごく{丁寧|ていねい}に{高級|こうきゅう}な{万年筆|まんねんひつ}をすすめてくれたんだけど……「{高|たか}すぎます」って{言|い}いづらいよね。",
                en: "Oh, earlier the clerk super politely recommended a luxury fountain pen… it's really awkward to say 'it's too expensive,' huh.",
              },
              {
                speaker: "Mika",
                jp: "わかる！親切な店員さんだと断りづらいよね。そういうときは「もう少し考えてみます」って言えば大丈夫だよ！",
                markup:
                  "わかる！{親切|しんせつ}な{店員|てんいん}さんだと{断|ことわ}りづらいよね。そういうときは「もう{少|すこ}し{考|かんが}えてみます」って{言|い}えば{大丈夫|だいじょうぶ}だよ！",
                en: "Totally! When the clerk is so kind, it's awkward to turn them down. At times like that, just say 'I'll think about it a little more' and you're golden!",
              },
            ],
            punchline:
              "Leo bought the 300-yen blue pen, politely told the clerk he'd 'think about' the 40,000-yen fountain pen, and escaped with his bank account intact.",
          },
          {
            type: "scene",
            title: "Reviewing Study Habits at Kissaten Kohaku",
            location: "Kissaten Kohaku · Late Afternoon",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おっ、新しいペンかい？字がきれいだとノートも見返しやすいよね。",
                markup: "おっ、{新|あたら}しいペンかい？{字|じ}がきれいだとノートも{見返|みかえ}しやすいよね。",
                en: "Oh, a new pen? When the handwriting is neat, notes are easy to review too, right.",
              },
              {
                speaker: "Leo",
                jp: "はい！でも、N4の漢字は似た形が多くて、まだ少し覚えにくいです。",
                markup:
                  "はい！でも、N4の{漢字|かんじ}は{似|に}た{形|かたち}が{多|おお}くて、まだ{少|すこ}し{覚|おぼ}えにくいです。",
                en: "Yes! Though N4 kanji have lots of similar shapes, so they're still a little hard to memorize.",
              },
              {
                speaker: "Kenji-san",
                jp: "焦らなくていいよ。毎日少しずつ見れば、すぐ忘れにくくなるさ。",
                markup:
                  "{焦|あせ}らなくていいよ。{毎日|まいにち}{少|すこ}しずつ{見|み}れば、すぐ{忘|わす}れにくくなるさ。",
                en: "No need to rush. If you look at them little by little every day, they'll quickly become hard to forget!",
              },
            ],
            punchline:
              "Leo smiled—even 'hard to forget' (`忘れにくい`) sounded encouraging when Kenji-san said it over pour-over coffee.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜やすい",
        reading: "〜やすい",
        meaning: "easy to do ~; prone to ~",
        note: "V(ます-stem) + やすい (conjugates as い-adjective)",
      },
      {
        word: "〜にくい",
        reading: "〜にくい",
        meaning: "objectively hard to ~; unlikely to ~",
        note: "V(ます-stem) + にくい (also used for inanimate objects)",
      },
      {
        word: "〜づらい",
        reading: "〜づらい",
        meaning: "physically painful or emotionally awkward to ~",
        note: "V(ます-stem) + づらい (human discomfort / hesitation)",
      },
      {
        word: "わかりやすい",
        reading: "わかりやすい",
        meaning: "easy to understand, clear",
        note: "Opposite: わかりにくい (hard to understand)",
      },
      {
        word: "住みやすい",
        reading: "すみやすい",
        meaning: "livable, comfortable to live in",
        note: "吉祥寺は住みやすい町です",
      },
      {
        word: "割れやすい / 割れにくい",
        reading: "われやすい / われにくい",
        meaning: "fragile / hard to break",
        note: "From 割れる (to break/crack)",
      },
      {
        word: "汚れやすい / 汚れにくい",
        reading: "よごれやすい / よごれにくい",
        meaning: "stains easily / stain-resistant",
        note: "From 汚れる (to get dirty)",
      },
      {
        word: "言いづらい / 断りづらい",
        reading: "いいづらい / ことわりづらい",
        meaning: "awkward to say / awkward to refuse",
        note: "Classic emotional づらい expressions",
      },
      { word: "乾く", reading: "かわく", meaning: "to dry", note: "インクが乾きやすい = the ink dries quickly/easily" },
      {
        word: "万年筆",
        reading: "まんねんひつ",
        meaning: "fountain pen",
        note: "Literally 'ten-thousand-year brush' (万 + 年 + 筆)",
      },
    ],
    miniChecks: [
      {
        id: "l47-check-yasui",
        prompt: "How do you say 'This smartphone is easy to use' (使う)?",
        choices: [
          "このスマホは使うやすいです。",
          "このスマホは使いやすいです。",
          "このスマホは使ってやすいです。",
          "このスマホは使わやすいです。",
        ],
        answerIndex: 1,
        explanation: "Attach やすい to the ます-stem (使い + やすい → 使いやすいです).",
      },
      {
        id: "l47-check-zurai",
        prompt:
          "You want to tell a friend 'It's emotionally awkward to refuse (断る) a kind coworker's invitation.' Which fits best?",
        choices: ["断りやすい", "断りづらい", "断るにくい", "断らないやすい"],
        answerIndex: 1,
        explanation:
          "Emotional hesitation or awkwardness ('awkward to refuse') takes V(ます-stem) + づらい: 断りづらい.",
      },
      {
        id: "l47-check-inanimate",
        prompt: "Which phrase naturally describes a sturdy ceramic mug that does NOT break easily (割れる)?",
        choices: ["割れにくいマグカップ", "割れづらいマグカップ", "割れるにくいマグカップ", "割れやすいマグカップ"],
        answerIndex: 0,
        explanation:
          "For inanimate objects and objective durability ('hard to break'), always use にくい (割れにくい), never づらい.",
      },
      {
        id: "l47-check-prone",
        prompt: "What does 季節の変わり目は風邪をひきやすいです mean?",
        choices: [
          "It's hard to catch a cold when seasons change.",
          "It's easy / people are prone to catching colds when seasons change.",
          "It's awkward to catch a cold when seasons change.",
          "You must not catch a cold when seasons change.",
        ],
        answerIndex: 1,
        explanation: "With natural or involuntary events (風邪をひく), 〜やすい means 'prone to / happens easily.'",
      },
    ],
    takeaway:
      "Snap three handy い-adjective suffixes onto any verb's ます-stem: 〜やすい for easy or prone to (読みやすい, 割れやすい), 〜にくい for objectively difficult or durable (覚えにくい, 壊れにくい), and 〜づらい for physical discomfort or emotional awkwardness (言いづらい, 断りづらい) whenever real human feelings, hesitation, or physical discomfort are involved in everyday Japanese life and work.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Practice verb ます-stems & い-adjective forms",
        reason: "Fast ます-stem recall lets you build やすい / にくい / づらい on the fly.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare やすい, にくい & づらい in context",
        reason: "Inspect how compound い-adjectives modify nouns and conjugate in real text.",
      },
    ],
  },

  "umbrellas-favors-social-gravity": {
    slug: "umbrellas-favors-social-gravity",
    hook: {
      setting:
        "6:45 p.m. · Outside Kichijōji Station in a sudden Tokyo summer downpour, with three people sharing two umbrellas",
      text: "Back in Lesson 40, you mastered giving and receiving *physical gifts* (`あげる`, `くれる`, `もらう`). Now watch what happens when you snap those exact same three verbs onto the **`て`-form** of ANY action verb: suddenly you are giving and receiving **FAVORS**! When Mika lends you her umbrella in a downpour, Japanese doesn't just say 'Mika lent me an umbrella' (`貸した`)—it wraps warmth and gratitude directly into the verb: **`ミカさんが傘を貸してくれた`** ('Mika kindly lent me her umbrella!'). Master **`〜てあげる`**, **`〜てくれる`**, and **`〜てもらう`** today—including the crucial social landmine of why saying `〜てあげる` to your boss can accidentally sound condescending!",
    },
    sections: [
      {
        id: "te-kureru-receiving-kindness",
        heading: "Someone Kindly Does a Favor for YOU: 〜てくれる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with the warmest, most frequently used favor verb in all of Japanese: **`V(て-form) + くれる`** (polite: **`〜てくれます`** / **`〜てくれました`**). Whenever **someone else does an action that benefits YOU (or your inner circle)**, Japanese loves attaching `てくれる` to express quiet gratitude!",
              "Compare the cold factual version vs. the warm human version:\n• Cold/neutral: `ミカさんは私に傘を貸しました` ('Mika lent an umbrella to me.' — sounds like a police report!)\n• Warm & natural: **`ミカさんが傘を貸してくれました`** ('Mika kindly lent me her umbrella!').\n• Even shorter (dropping `私に` because `くれる` already points at you!): **`健司さんがコーヒーを淹れてくれた`** ('Kenji-san kindly brewed coffee for me!'), **`友達が駅まで迎えに来てくれました`** ('My friend kindly came to pick me up at the station!'), **`教えてくれてありがとう！`** ('Thank you for teaching/telling me!').",
              "Notice that **`教えてくれてありがとう`** ('Thanks for telling me!') and **`手伝ってくれてありがとう`** ('Thanks for helping me!') are two of the most beloved everyday expressions in Japan. Simply put the favor in `てくれる` → `てくれて` + `ありがとう`!",
            ],
          },
          {
            type: "examples",
            title: "Expressing Gratitude With 〜てくれる",
            items: [
              {
                jp: "雨の日、ミカさんが傘を貸してくれました。",
                markup: "{雨|あめ}の{日|ひ}、ミカさんが{傘|かさ}を{貸|か}してくれました。",
                en: "On a rainy day, Mika kindly lent me her umbrella.",
                literal: "Rainy day, Mika-san (subject) umbrella lent-for-me.",
                note: "私に is naturally omitted because くれる already aims at the speaker!",
              },
              {
                jp: "健司さんがおいしい料理を作ってくれました。",
                markup: "{健司|けんじ}さんがおいしい{料理|りょうり}を{作|つく}ってくれました。",
                en: "Kenji-san kindly cooked a delicious meal for me.",
                literal: "Kenji-san (subject) delicious meal made-for-me.",
              },
              {
                jp: "駅まで送ってくれて、本当にありがとう！",
                markup: "{駅|えき}まで{送|おく}ってくれて、{本当|ほんとう}にありがとう！",
                en: "Thank you so much for seeing me off / driving me to the station!",
                literal: "Station-to escorting-for-me, truly thank-you!",
              },
              {
                jp: "佐藤さんが私のレポートをチェックしてくれました。",
                markup: "{佐藤|さとう}さんが{私|わたし}のレポートをチェックしてくれました。",
                en: "Sato-san kindly checked my report for me.",
                literal: "Sato-san (subject) my report checked-for-me.",
              },
            ],
          },
        ],
      },
      {
        id: "te-morau-having-someone-do",
        heading: "Receiving a Favor / Having Someone Do X: 〜てもらう",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip the camera angle to **YOU (the beneficiary)** as the topic! **`[Beneficiary] は [Helper] に [Vて] + もらう`** (polite: **`〜てもらいます`** / **`〜てもらいました`**) means **'I received the favor of [Helper] doing V for me'**—often translating cleanly into English as 'I had [Helper] do V for me' or '[Helper] did V for me'!",
              "• **`私はミカさんに傘を貸してもらいました`** ('I got Mika to lend me an umbrella / Mika lent me her umbrella.')\n• **`友達に日本語を直してもらいました`** ('I had my friend correct my Japanese.')\n• **`駅員さんに道を教えてもらいました`** ('I got directions from the station attendant.')",
              "What is the subtle vibe difference between **`ミカさんが傘を貸してくれた`** and **`（私は）ミカさんに傘を貸してもらった`**?\n• **`てくれる`** spotlights **Mika's spontaneous generosity** ('Mika kindly offered and lent me her umbrella!').\n• **`てもらう`** spotlights **your grateful receiving (often after you asked!)** ('I asked and had Mika lend me her umbrella!'). Both show genuine appreciation, and **`てもらう`** is especially smooth when talking about favors you requested!",
            ],
          },
          {
            type: "examples",
            title: "Receiving Favors With 〜てもらう ([Helper] に)",
            items: [
              {
                jp: "私は佐藤さんにこの漢字の読み方を教えてもらいました。",
                markup:
                  "{私|わたし}は{佐藤|さとう}さんにこの{漢字|かんじ}の{読|よ}み{方|かた}を{教|おし}えてもらいました。",
                en: "I had Sato-san teach me how to read this kanji.",
                literal: "I as-for, Sato-san-from this kanji's reading teach-received.",
              },
              {
                jp: "美容院で髪を短く切ってもらいました。",
                markup: "{美容院|びよういん}で{髪|かみ}を{短|みじか}く{切|き}ってもらいました。",
                en: "I had my hair cut short at the hair salon.",
                literal: "Salon-at hair short cut-received.",
                note: "In Japan, 'getting your hair cut' uses 切ってもらう (never 髪を切った unless you cut it yourself!).",
              },
              {
                jp: "引っ越しのとき、友達に手伝ってもらいました。",
                markup: "{引|ひ}っ{越|こ}しのとき、{友達|ともだち}に{手伝|てつだ}ってもらいました。",
                en: "When I moved, I had my friends help me.",
                literal: "Moving-time, friend-from help-received.",
              },
            ],
          },
        ],
      },
      {
        id: "te-ageru-social-gravity",
        heading: "Doing a Favor Outward: 〜てあげる & Why It Needs Care!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, when YOU do a favor **outward for someone else** (or Person A does a favor for Person B, neither being you), Japanese uses **`V(て-form) + あげる`** (and casual **`〜てやる`** for pets, plants, or younger siblings: `花に水をやっておいた` — 'I watered the flowers!').",
              "• **`私は妹に英語を教えてあげました`** ('I taught English to my little sister.')\n• **`もちの頭をなでてあげました`** ('I petted Mochi's head for her.')\n• **`重そうだね、持ってあげようか？`** ('That looks heavy—shall I carry it for you?' — totally warm between close friends like Leo and Mika!)",
              "NOW HEAR THE CRUCIAL SOCIAL WARNING: **Never say `〜てあげます` directly to a boss, teacher, customer, or stranger!** Why? Because `〜てあげる` literally highlights *'I am bestowing a favor down upon you'*—which can accidentally sound patronizing ('Look how generous I am!'). When offering help to a coworker, boss, or stranger, skip `てあげる` completely and use **`〜ましょうか`** instead: **`持ちましょうか`** ('Shall I carry that for you?') or **`お手伝いしましょうか`** ('May I help you?')! Save `〜てあげる` for close friends, family, kids, pets, and third-party stories.",
            ],
          },
          {
            type: "pitfall",
            title: "Never Offer Help to Your Boss or a Stranger With 〜てあげます!",
            wrong: {
              jp: "部長、その荷物を運んであげますよ！",
              markup: "{部長|ぶちょう}、その{荷物|にもつ}を{運|はこ}んであげますよ！",
              literal: "Sounds like 'Hey boss, I'll generously bestow carrying this upon you!'",
            },
            right: {
              jp: "部長、その荷物をお持ちしましょうか。（or 運びましょうか。）",
              markup: "{部長|ぶちょう}、その{荷物|にもつ}をお{持|も}ちしましょうか。（or {運|はこ}びましょうか。）",
              en: "Buchō, shall I carry that bag for you?",
            },
            explanation:
              "〜てあげる can sound condescending toward superiors or strangers. Offer help politely with 〜ましょうか (or humble お〜しましょうか) instead.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Three-Way Favor Compass",
            body: "• **Someone → Me (spontaneous kindness)**: `[Helper] が 〜てくれる` (`貸してくれた`)\n• **Me ← Someone (grateful receiving)**: `(私は) [Helper] に 〜てもらう` (`貸してもらった`)\n• **Me → Friend/Family/Pet (outward favor)**: `[Receiver] に 〜てあげる / てやる` (use `〜ましょうか` for bosses & strangers!)",
          },
        ],
      },
      {
        id: "sudden-downpour-scene",
        heading: "Three People, Two Umbrellas, One Sudden Downpour",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step outside Kichijōji Station with Leo, Mika, and Sato-san as an unexpected summer cloudburst turns a five-minute walk into a hilarious real-world masterclass in `てくれる`, `てもらう`, and `てあげる`.",
              "Pay special attention to one subtle detail in Sato-san's reaction: **`ミカさんに傘に入れてもらえて、助かりました！`** ('I'm so saved that I could get to share your umbrella, Mika!'). Look how cleanly Japanese combines Lesson 46's potential verb (`もらう` → `もらえる`) with `〜てもらう` to express warm, humble relief—and notice how **older mentor Kenji-san** can warmly say **`紅茶を淹れてあげるよ`** to younger regulars like Leo and Mika without sounding rude at all! Direction, warmth, and social closeness work together like gravity: once you feel which way the kindness is flowing, picking `てくれる`, `てもらう`, or `てあげる` becomes pure instinct. Even better, in Lesson 49 we'll turn these exact favor verbs into Tokyo's smoothest polite requests (`〜ていただけませんか`)!",
            ],
          },
          {
            type: "scene",
            title: "Caught in the Kichijōji Cloudburst",
            location: "Kichijōji Station North Exit · Pouring Rain",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、すごい土砂降り！佐藤さん、傘は持っていますか。",
                markup: "うわあ、すごい{土砂降|どしゃぶ}り！{佐藤|さとう}さん、{傘|かさ}は{持|も}っていますか。",
                en: "Whoa, what a downpour! Sato-san, do you have an umbrella?",
              },
              {
                speaker: "Sato-san",
                jp: "いや、忘れちゃったんです……コンビニで買おうかな。",
                markup: "いや、{忘|わす}れちゃったんです……コンビニで{買|か}おうかな。",
                en: "No, I forgot mine… I wonder if I should buy one at the convenience store.",
              },
              {
                speaker: "Mika",
                jp: "あ、私、大きい傘を持ってるから、駅前のカフェまで一緒に入りましょうか！",
                markup:
                  "あ、{私|わたし}、{大|おお}きい{傘|かさ}を{持|も}ってるから、{駅前|えきまえ}のカフェまで{一緒|いっしょ}に{入|はい}りましょうか！",
                en: "Oh, I have a big umbrella, so shall we share it to the café by the station?",
              },
              {
                speaker: "Sato-san",
                jp: "本当ですか！？ありがとうございます！ミカさんに傘に入れてもらえて、助かりました！",
                markup:
                  "{本当|ほんとう}ですか！？ありがとうございます！ミカさんに{傘|かさ}に{入|はい}れてもらえて、{助|たす}かりました！",
                en: "Really?! Thank you so much! Getting to share your umbrella saved me, Mika!",
              },
            ],
            punchline:
              "Mika politely offered with ましょうか (never てあげます!), and Sato-san responded with grateful てもらう.",
          },
          {
            type: "scene",
            title: "Drying Off at Kissaten Kohaku",
            location: "Kissaten Kohaku · Five Minutes Later",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、ただいま！さっきすごい雨だったんですけど、健司さんが前に預かってくれた予備の傘が役に立ちました！",
                markup:
                  "{健司|けんじ}さん、ただいま！さっきすごい{雨|あめ}だったんですけど、{健司|けんじ}さんが{前|まえ}に{預|あず}かってくれた{予備|よび}の{傘|かさ}が{役|やく}に{立|た}ちました！",
                en: "We're back, Kenji-san! It was pouring a minute ago, and the spare umbrella you kindly held onto for me before came in handy!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、それはよかった！三人とも濡れただろう？今、温かい紅茶を淹れてあげるよ。",
                markup:
                  "はは、それはよかった！{三人|さんにん}とも{濡|ぬ}れただろう？{今|いま}、{温|あたた}かい{紅茶|こうちゃ}を{淹|い}れてあげるよ。",
                en: "Haha, I'm glad! All three of you got wet, right? I'll brew some hot tea for you right now.",
              },
              {
                speaker: "Leo",
                jp: "わあ、いつもありがとうございます！健司さんに淹れてもらう紅茶が一番温まります！",
                markup:
                  "わあ、いつもありがとうございます！{健司|けんじ}さんに{淹|い}れてもらう{紅茶|こうちゃ}が{一番|いちばん}{温|あたた}まります！",
                en: "Whoa, thank you as always! The tea Kenji-san brews for us warms me up the most!",
              },
            ],
            punchline:
              "Notice how older mentor Kenji-san used warm てあげる with the younger trio, while Leo answered with grateful てくれる and てもらう—social gravity in perfect harmony.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜てくれる",
        reading: "〜てくれる",
        meaning: "someone kindly does ~ for me/us",
        note: "Spotlights the giver's generosity; 私に is usually omitted",
      },
      {
        word: "〜てもらう",
        reading: "〜てもらう",
        meaning: "receive the favor of ~ / have someone do ~",
        note: "Spotlights the beneficiary; helper takes に",
      },
      {
        word: "〜てあげる",
        reading: "〜てあげる",
        meaning: "do ~ as a favor for someone (outward)",
        note: "Use with friends/family/pets; avoid toward bosses or strangers!",
      },
      {
        word: "〜てやる",
        reading: "〜てやる",
        meaning: "do ~ for (pets, plants, younger siblings)",
        note: "花に水をやる = water the flowers",
      },
      {
        word: "土砂降り",
        reading: "どしゃぶり",
        meaning: "pouring rain, cloudburst",
        note: "すごい土砂降り！ = It's pouring buckets!",
      },
      {
        word: "助かる",
        reading: "たすかる",
        meaning: "to be saved, be a huge help",
        note: "助かりました！ = You really saved me / That's a huge help!",
      },
      { word: "予備", reading: "よび", meaning: "spare, backup", note: "予備の傘 = spare umbrella" },
      {
        word: "役に立つ",
        reading: "やくにたつ",
        meaning: "to be useful, come in handy",
        note: "とても役に立ちました = It was super helpful",
      },
      {
        word: "迎える / 迎えに行く",
        reading: "むかえる / むかえにいく",
        meaning: "to pick someone up / go meet someone",
        note: "駅まで迎えに来てくれた",
      },
      { word: "美容院", reading: "びよういん", meaning: "hair salon", note: "美容院で髪を切ってもらった" },
    ],
    miniChecks: [
      {
        id: "l48-check-tekureru",
        prompt:
          "Your friend Mika kindly taught you a tough kanji. Which sentence expresses your gratitude with Mika as the subject?",
        choices: [
          "ミカさんが難しい漢字を教えてあげました。",
          "ミカさんが難しい漢字を教えてくれました。",
          "ミカさんが難しい漢字を教えてもらいました。",
          "ミカさんが難しい漢字を教えてやりました。",
        ],
        answerIndex: 1,
        explanation:
          "When someone else is the subject doing a favor for YOU, always use 〜てくれる (教えてくれました).",
      },
      {
        id: "l48-check-temorau",
        prompt: "You want to say 'I had my hair cut at the salon' (with YOU as the topic). Which is natural Japanese?",
        choices: [
          "美容院で髪を切ってあげました。",
          "美容院で髪を切ってもらいました。",
          "美容院で髪を切ってくれました。",
          "美容院で髪を切ってやりました。",
        ],
        answerIndex: 1,
        explanation: "When you are the topic receiving a service or favor, use 〜てもらう: 切ってもらいました.",
      },
      {
        id: "l48-check-boss-offer",
        prompt: "You see your boss carrying heavy boxes and want to offer help politely. Which sentence is BEST?",
        choices: [
          "部長、手伝ってあげますよ！",
          "部長、手伝ってやりますよ！",
          "部長、お手伝いしましょうか。",
          "部長、手伝ってくださいましたよ！",
        ],
        answerIndex: 2,
        explanation:
          "Avoid 〜てあげる toward bosses or strangers (it can sound patronizing); offer help politely with 〜ましょうか / お手伝いしましょうか.",
      },
      {
        id: "l48-check-thanks",
        prompt: "How do you warmly thank a friend for lending you a book ('Thanks for lending me the book!')?",
        choices: [
          "本を貸してあげてありがとう！",
          "本を貸してくれてありがとう！",
          "本を貸してもらってありがとう！",
          "本を貸してやってありがとう！",
        ],
        answerIndex: 1,
        explanation:
          "Thanking someone for a favor they did for you uses Vて + くれてありがとう (貸してくれてありがとう！).",
      },
    ],
    takeaway:
      "Snap て onto the gift compass to express favors with real warmth and social awareness: 〜てくれる when someone kindly does something for you or your inner circle (教えてくれてありがとう!, 貸してくれた), 〜てもらう when you gratefully receive or request a favor (切ってもらいました, 手伝ってもらった), and 〜てあげる / 〜てやる for outward favors to close friends, family, or pets—always switching to polite 〜ましょうか when offering help to bosses, elders, or strangers so your warmth and politeness always land smoothly—whether you are sharing an umbrella in a Tokyo summer downpour or thanking a café owner for fresh hot tea after a storm.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Trace giver/receiver particles in favor sentences",
        reason: "See how が and に shift between 〜てくれる and 〜てもらう.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Keep your て-form razor-sharp",
        reason: "Every directional favor builds directly on instant て-form recall.",
      },
    ],
  },
};
