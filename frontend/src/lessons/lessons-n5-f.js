// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "comparing-everything-kichijoji": {
    slug: "comparing-everything-kichijoji",
    hook: {
      setting:
        "12:40 p.m. · Corner booth at Kissaten Kohaku, where a friendly lunch debate has escalated into a Kichijōji Supreme Court hearing",
      text: "It started with one innocent question from Leo: 'Should we get soba or udon for lunch?' Ten minutes later, Mika and Kenji-san are passionately debating whether soba is tastier than udon, whether Inokashira Park is prettier in spring or autumn, and which ramen shop in all of western Tokyo deserves the crown of #1. Notice the best news about Japanese comparisons: you **never** have to add '-er' or '-est' endings to adjectives, and there are zero irregular horrors like 'good / better / best'! Instead, Japanese keeps every adjective untouched and lets four clean little words—**`より`**, **`ほうが`**, **`どちら`**, and **`一番`**—do all the ranking for you.",
    },
    sections: [
      {
        id: "comparing-two-yori-houga",
        heading: "Comparing Two Things: A は B より & B より A のほうが",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To say 'A is more [adjective] than B' in Japanese, you have two super-clean, interchangeable frames. First, meet the spotlight particle **`より`** ('than'—literally 'from the starting point of B'):\n• **Frame 1 (`[Winner] は [Runner-up] より [Adjective] です`)**: **`新幹線はバスより速いです`** ('The Shinkansen is faster than the bus'); **`今日は昨日より暖かいです`** ('Today is warmer than yesterday'). Notice how `速い` ('fast') stays completely plain—`より` does 100% of the 'more than' heavy lifting!",
              "• **Frame 2 (`[Runner-up] より [Winner] のほうが [Adjective] です`)**: Literally 'Compared to B, A's side is [adjective].' **`バスより新幹線のほうが速いです`** ('Compared to the bus, the Shinkansen is faster'). You will hear **`〜のほうが`** constantly in real conversation because **`ほう` (方 — 'side / direction')** naturally points at the winning side of a two-way comparison!",
              "Wait—what if the runner-up is already obvious from the conversation? Then you can drop `B より` completely and just say **`こっちのほうが安いよ！`** ('This side/one is cheaper!') or **`秋のほうが好きです`** ('I like autumn better!'). Whenever you compare two options in Japanese, `〜のほうが` is your instant, natural go-to.",
              "And what if you want to say A is **NOT as [adjective] as B**? Swap `より` for **`ほど`** ('to the extent of') paired with a **negative** adjective: **`バスは新幹線ほど速くないです`** ('The bus isn't as fast as the Shinkansen'). Even just recognizing `〜ほど〜ない` at N5 gives your listening comprehension a huge boost!",
            ],
          },
          {
            type: "examples",
            title: "Head-to-Head Comparisons With より & のほうが",
            items: [
              {
                jp: "東京は私の町より大きいです。",
                markup: "{東京|とうきょう}は{私|わたし}の{町|まち}より{大|おお}きいです。",
                en: "Tokyo is bigger than my hometown.",
                literal: "Tokyo as-for, my town-than big is.",
                note: "The adjective 大きい never changes—より creates the '-er than' meaning.",
              },
              {
                jp: "夏より冬のほうが好きです。",
                markup: "{夏|なつ}より{冬|ふゆ}のほうが{好|す}きです。",
                en: "I like winter more than summer.",
                literal: "Summer-than winter's-side (subject) likeable is.",
              },
              {
                jp: "電車より自転車のほうが便利です。",
                markup: "{電車|でんしゃ}より{自転車|じてんしゃ}のほうが{便利|べんり}です。",
                en: "Bicycles are more convenient than trains (around here).",
                literal: "Train-than bicycle's-side (subject) convenient is.",
              },
              {
                jp: "今年の冬は去年ほど寒くないです。",
                markup: "{今年|ことし}の{冬|ふゆ}は{去年|きょねん}ほど{寒|さむ}くないです。",
                en: "This winter isn't as cold as last year.",
                literal: "This-year's winter as-for, last-year-extent cold-not is.",
                note: "ほど + negative = 'not as [adj] as ~.'",
              },
            ],
          },
        ],
      },
      {
        id: "asking-two-way-dochira",
        heading: "Asking Between Two Options: A と B と どちらが〜ですか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember `どちら` ('which of two?') from Lesson 15? Now put it right in the driver's seat for comparison questions! The classic polite formula is **`A と B と どちらが [Adjective] ですか`** (note that the second `と` is very often dropped in smooth speech: **`A と B、どちらが〜ですか`**; casual speech uses **`どっち`**!).",
              "Look at the rhythmic question-and-answer pair:\n• **Question**: **`そばとうどん、どちらが好きですか`** ('Between soba and udon, which one do you like more?')\n• **Pick one**: **`そばのほうが好きです`** ('I like soba better.')\n• **Love both equally!**: **`どちらも好きです`** ('I like both!') — remember `どちらも` from Lesson 17!",
              "Wait: what if you're comparing **two actions (verbs)** instead of two nouns—like 'Is walking faster or is taking the bus faster?' Remember Lesson 30's nominalizer **`の`**? Just drop **`ほう`** directly onto the plain dictionary verb—no extra `の` needed! **`歩くほうが速いです`** ('Walking is faster'), **`家で食べるほうが安いです`** ('Eating at home is cheaper'). Notice how clean that is: nouns take **`のほう`** (`そばのほう`), while plain verbs take bare **`ほう`** (`歩くほう`)!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Say どれ When Comparing Only TWO Things!",
            wrong: {
              jp: "コーヒーと紅茶、どれが好きですか。",
              markup: "コーヒーと{紅茶|こうちゃ}、どれが{好|す}きですか。",
              literal: "どれ is reserved for 3 or more choices, not a 2-way comparison.",
            },
            right: {
              jp: "コーヒーと紅茶、どちらが好きですか。",
              markup: "コーヒーと{紅茶|こうちゃ}、どちらが{好|す}きですか。",
              en: "Between coffee and black tea, which do you like better?",
            },
            explanation:
              "Use どちら (casual: どっち) for 2 choices, and save どれ / どこ / いつ / だれ + 一番 for groups of 3 or more.",
          },
        ],
      },
      {
        id: "crowning-champions-ichiban",
        heading: "Crowning the #1 Champion: 一番 & [Group] の中で一番",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Once you have **three or more** candidates—four seasons, ten dishes, fifty Tokyo neighborhoods—it's time to hand out the gold medal with **`一番 (いちばん)`** (literally 'Number One' = 'the most / -est')!",
              "The complete superlative frame is **`[Category] の中で [Winner] が一番 [Adjective] です`** ('Among [Category], [Winner] is the most [Adjective]'):\n• `日本の食べ物の中で、ラーメンが一番好きです` ('Among Japanese foods, I like ramen the best.')\n• `一年の中で、秋が一番涼しくて過ごしやすいです` ('Out of the whole year, autumn is the coolest and most comfortable.')\n• `クラスの中で、レオさんが一番背が高いです` ('In the class, Leo is the tallest.')",
              "And how do you ask a superlative question ('What/Where/When/Who is the #1 ___ in [Category]?')? Just drop the matching question word (**`何`**, **`どこ`**, **`いつ`**, **`だれ`**, or **`どれ`**) right into the `[Winner]` slot with **`が`**: **`日本の中で、どこが一番好きですか`** ('In all of Japan, where do you like best?'), **`季節の中で、いつが一番好きですか`** ('Among the seasons, when do you like best?').",
            ],
          },
          {
            type: "examples",
            title: "Superlatives With 一番 & [Group] の中で",
            items: [
              {
                jp: "日本の食べ物の中で、何が一番好きですか。",
                markup: "{日本|にほん}の{食|た}べ{物|もの}の{中|なか}で、{何|なに}が{一番|いちばん}{好|す}きですか。",
                en: "Among Japanese foods, what do you like the best?",
                literal: "Japan's foods' inside-among, what (subject) #1 likeable is-?",
              },
              {
                jp: "吉祥寺の中で、この喫茶店が一番落ち着きます。",
                markup:
                  "{吉祥寺|きちじょうじ}の{中|なか}で、この{喫茶店|きっさてん}が{一番|いちばん}{落|お}ち{着|つ}きます。",
                en: "In all of Kichijōji, this café is the most relaxing.",
                literal: "Kichijōji's inside-among, this café (subject) #1 calms-down.",
              },
              {
                jp: "スポーツの中で、サッカーが一番おもしろいです。",
                markup: "スポーツの{中|なか}で、サッカーが{一番|いちばん}おもしろいです。",
                en: "Among sports, soccer is the most exciting.",
                literal: "Sports' inside-among, soccer (subject) #1 interesting is.",
              },
              {
                jp: "家族の中で、母が一番料理が上手です。",
                markup: "{家族|かぞく}の{中|なか}で、{母|はは}が{一番|いちばん}{料理|りょうり}が{上手|じょうず}です。",
                en: "In my family, my mom is the best cook.",
                literal: "Family's inside-among, mother (subject) #1 cooking skillful is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Comparison Cheat Sheet (2 Things vs. 3+ Things)",
            body: "• **2 things (statement)**: `A は B より〜` / `B より A のほうが〜`\n• **2 things (question)**: `A と B、どちらが〜ですか`\n• **3+ things (statement)**: `[Group] の中で [A] が一番〜です`\n• **3+ things (question)**: `[Group] の中で [何/どこ/だれ/いつ/どれ] が一番〜ですか`",
          },
        ],
      },
      {
        id: "kichijoji-lunch-debate",
        heading: "The Great Kichijōji Soba vs. Udon Debate",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in the corner booth at Kissaten Kohaku, Leo, Mika, and Kenji-san put every single comparison tool to work—settling noodles, seasons, and the best bench in Inokashira Park.",
              "Notice one extra everyday gem that pops up in natural Japanese comparisons: when you want to say two things are **about the same** ('as tasty as / equally good'), you can simply say **`同じぐらいおいしいです`** ('They're about equally delicious!') or **`どちらも同じぐらい好きです`** ('I like both about the same!'). And whenever you want to soften a bold #1 claim so it doesn't sound like a strict legal ruling, Japanese speakers love adding **`かな`** ('I guess / probably') at the end—just as Kenji-san says `やっぱりラーメンかな` ('Probably ramen after all!'). Pairing `より`, `のほうが`, `どちら`, and `一番` with that warm conversational tone turns dry textbook rankings into effortless Tokyo café banter.",
            ],
          },
          {
            type: "scene",
            title: "Court Is in Session: Soba vs. Udon",
            location: "Kissaten Kohaku · Lunchtime Debate",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカ、そばとうどん、どちらが好きですか。",
                markup: "ミカ、そばとうどん、どちらが{好|す}きですか。",
                en: "Mika, between soba and udon, which do you like better?",
              },
              {
                speaker: "Mika",
                jp: "うーん、夏は冷たいそばのほうが好きだけど、寒い日は温かいうどんのほうがおいしいよね！",
                markup:
                  "うーん、{夏|なつ}は{冷|つめ}たいそばのほうが{好|す}きだけど、{寒|さむ}い{日|ひ}は{温|あたた}かいうどんのほうがおいしいよね！",
                en: "Hmm, in summer I like cold soba better, but on cold days hot udon tastes better, right!",
              },
              {
                speaker: "Kenji-san",
                jp: "私はどちらも好きだよ。でも、日本の麺類の中で一番好きなのは、やっぱりラーメンかな。",
                markup:
                  "{私|わたし}はどちらも{好|す}きだよ。でも、{日本|にほん}の{麺類|めんるい}の{中|なか}で{一番|いちばん}{好|す}きなのは、やっぱりラーメンかな。",
                en: "I like both. Though among Japanese noodles, the one I like best is probably ramen after all.",
              },
              {
                speaker: "Leo",
                jp: "賛成！じゃあ、吉祥寺のラーメン屋の中で、どこが一番おすすめですか。",
                markup:
                  "{賛成|さんせい}！じゃあ、{吉祥寺|きちじょうじ}のラーメン{屋|や}の{中|なか}で、どこが{一番|いちばん}おすすめですか。",
                en: "Agreed! Then among Kichijōji's ramen shops, which one do you recommend most?",
              },
            ],
            punchline:
              "Kenji-san whispered the name of a six-seat counter hidden in Harmonica Yokocho—and made them swear not to tell the tourists.",
          },
          {
            type: "scene",
            title: "Ranking the Four Seasons of Inokashira Park",
            location: "Walk Toward Harmonica Yokocho · Crisp Breeze",
            lines: [
              {
                speaker: "Mika",
                jp: "レオは日本の季節の中で、いつが一番好き？",
                markup: "レオは{日本|にほん}の{季節|きせつ}の{中|なか}で、いつが{一番|いちばん}{好|す}き？",
                en: "Leo, among Japan's seasons, when do you like best?",
              },
              {
                speaker: "Leo",
                jp: "春もきれいだけど、僕は春より秋のほうが好きかな。夏ほど暑くないし、紅葉がすごくきれいだから！",
                markup:
                  "{春|はる}もきれいだけど、{僕|ぼく}は{春|はる}より{秋|あき}のほうが{好|す}きかな。{夏|なつ}ほど{暑|あつ}くないし、{紅葉|こうよう}がすごくきれいだから！",
                en: "Spring is pretty too, but I think I like autumn more than spring. It's not as hot as summer, and the autumn leaves are gorgeous!",
              },
              {
                speaker: "Mika",
                jp: "わかる！それに秋はおいしい食べ物が一番多い季節だしね。",
                markup:
                  "わかる！それに{秋|あき}はおいしい{食|た}べ{物|もの}が{一番|いちばん}{多|おお}い{季節|きせつ}だしね。",
                en: "Totally! Plus autumn is the season with the most delicious food.",
              },
            ],
            punchline:
              "Five minutes later they were slurping steaming bowls of shoyu ramen—unanimously crowned #1 in Kichijōji.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "〜より", reading: "〜より", meaning: "than ~", note: "A は B より〜 = A is more ~ than B" },
      {
        word: "〜のほうが",
        reading: "〜のほうが",
        meaning: "the ~ side (is more...)",
        note: "Nouns take のほうが; plain verbs take bare ほうが (歩くほうが)",
      },
      {
        word: "〜ほど〜ない",
        reading: "〜ほど〜ない",
        meaning: "not as ~ as ...",
        note: "夏ほど暑くない = not as hot as summer",
      },
      {
        word: "どちら / どっち",
        reading: "どちら / どっち",
        meaning: "which of two (polite / casual)",
        note: "Used specifically for 2-way comparisons",
      },
      {
        word: "どちらも",
        reading: "どちらも",
        meaning: "both (with positive); neither (with negative)",
        note: "Great answer when you love both options!",
      },
      {
        word: "一番",
        reading: "いちばん",
        meaning: "number one, the most, best",
        note: "Creates superlatives without changing the adjective",
      },
      {
        word: "〜の中で",
        reading: "〜のなかで",
        meaning: "among ~, within [group]",
        note: "季節の中で = among the seasons",
      },
      {
        word: "季節",
        reading: "きせつ",
        meaning: "season (of the year)",
        note: "春 (spring), 夏 (summer), 秋 (autumn), 冬 (winter)",
      },
      {
        word: "紅葉",
        reading: "こうよう",
        meaning: "autumn foliage, fall leaves",
        note: "Famous autumn sightseeing tradition in Japan",
      },
      {
        word: "落ち着く",
        reading: "おちつく",
        meaning: "to feel calm, relaxing, settle down",
        note: "この店は落ち着きます = This shop feels relaxing",
      },
    ],
    miniChecks: [
      {
        id: "l33-check-yori",
        prompt: "Which sentence correctly says 'The train is faster than the bus'?",
        choices: [
          "バスより電車のほうが速いです。",
          "電車よりバスのほうが速いです。",
          "電車はバスほど速いです。",
          "バスは電車より速いです。",
        ],
        answerIndex: 0,
        explanation: "The winner wears のほうが (電車のほうが), and the thing it beats wears より (バスより).",
      },
      {
        id: "l33-check-superlative",
        prompt: "Fill in the blanks: 日本の食べ物 ___、すし ___ 一番好きです。",
        choices: ["の中に / を", "の中で / が", "より / のほうが", "の間で / は"],
        answerIndex: 1,
        explanation: "Superlatives use [Category] の中で + [Winner] が + 一番〜です.",
      },
      {
        id: "l33-check-verb-hou",
        prompt: "How do you say 'Walking is healthier than riding the bus' using 歩く (plain verb)?",
        choices: [
          "バスに乗るより、歩くのほうが健康にいいです。",
          "バスに乗るより、歩くほうが健康にいいです。",
          "バスに乗るより、歩きほうが健康にいいです。",
          "バスに乗るより、歩いてほうが健康にいいです。",
        ],
        answerIndex: 1,
        explanation: "Nouns take のほうが (そばのほうが), while plain verbs attach directly to ほうが (歩くほうが).",
      },
      {
        id: "l33-check-hodo",
        prompt: "What does 今日は昨日ほど寒くないです mean?",
        choices: [
          "Today is colder than yesterday.",
          "Today is just as cold as yesterday.",
          "Today is not as cold as yesterday.",
          "Today is the coldest day of the year.",
        ],
        answerIndex: 2,
        explanation: "A は B ほど [negative adjective] means 'A is not as [adj] as B.'",
      },
    ],
    takeaway:
      "Japanese adjectives never need '-er' or '-est' endings! Compare two items cleanly with A は B より〜 / B より A のほうが〜 (asking between two options with どちらが and saying 'both' with どちらも), soften unequal comparisons with 〜ほど〜ない ('not as ~ as'), and crown the #1 winner out of three or more with [Group] の中で [Winner] が一番〜です—ready for any Tokyo food or travel debate.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Break down comparison sentences",
        reason: "See how より, のほうが, and の中で一番 organize longer sentences cleanly.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N5 adjectives & seasons",
        reason: "Practice more adjectives so you can compare food, places, and weather freely.",
      },
    ],
  },

  "experiences-abilities-tari": {
    slug: "experiences-abilities-tari",
    hook: {
      setting:
        "8:10 p.m. · Rain drumming softly on the awning of Kissaten Kohaku as Leo, Mika, and Kenji-san swap travel stories",
      text: "Kenji-san sets down a tin of Hokkaido butter cookies and asks Leo, 'Have you ever been to Hokkaido? Can you ski? What do you usually do on rainy weekends?' Every single one of those three everyday questions runs on the exact two verb forms you already know how to build: the **plain dictionary form** (`行く`, `話す`, `食べる`) and the **plain past `た`-form** (`行った`, `話した`, `食べた` — identical to `て`-form, just swapping `て/で` for `た/だ`!). Today you unlock three N5 all-stars in one cozy evening: **`〜たことがある`** ('have experienced ~'), **`〜ことができる`** ('can do ~'), and **`〜たり〜たりする`** ('do things like A and B').",
    },
    sections: [
      {
        id: "ta-form-and-experience",
        heading: "Have You Ever? Plain Past た-Form + ことがある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "First, celebrate a giant freebie: because you conquered the **`て`-form** in Lesson 26, you ALREADY know 100% of the **plain past `た`-form**! Literally just swap every `て` for **`た`** and every `で` for **`だ`**:\n• `食べて` → **`食べた`** · `見て` → **`見た`** · `して` → **`した`** · `来て` → **`来た`**\n• `買って` → **`買った`** · `飲んで` → **`飲んだ`** · `書いて` → **`書いた`** · `泳いで` → **`泳いだ`** · `話して` → **`話した`** · `行って` → **`行った`**!",
              "Now snap **`ことがあります`** onto any verb's `た`-form, and you can talk about **life experiences** ('Have you ever ___? / I have ___ before'):\n• **`北海道へ行ったことがありますか`** ('Have you ever been to Hokkaido?')\n• **`はい、一度あります`** / **`はい、行ったことがあります`** ('Yes, I have once!')\n• **`いいえ、一度もありません`** / **`いいえ、行ったことがありません`** ('No, I've never been even once!')",
              "Notice one super-important boundary: **`〜たことがある`** is strictly for **past life experiences** (things you have done at least once in your life)—never for recent specific events like 'I ate breakfast this morning' (`今朝食べました`, NOT `今朝食べたことがあります`!). And remember: the verb inside ALWAYS stays in **`た`-form**, while **`あります / ありません`** handles positive vs. negative (`行ったことがあります` vs. `行ったことがありません`—never `行かなかったことがある`!).",
            ],
          },
          {
            type: "examples",
            title: "Sharing Life Experiences With 〜たことがある",
            items: [
              {
                jp: "富士山に登ったことがありますか。",
                markup: "{富士山|ふじさん}に{登|のぼ}ったことがありますか。",
                en: "Have you ever climbed Mount Fuji?",
                literal: "Mt. Fuji-to climbed-experience exists-?",
              },
              {
                jp: "はい、去年の夏に一度登ったことがあります。",
                markup: "はい、{去年|きょねん}の{夏|なつ}に{一度|いちど}{登|のぼ}ったことがあります。",
                en: "Yes, I climbed it once last summer.",
                literal: "Yes, last-year's summer-in one-time climbed-experience exists.",
              },
              {
                jp: "まだ納豆を食べたことがありません。",
                markup: "まだ{納豆|なっとう}を{食|た}べたことがありません。",
                en: "I have never eaten natto yet.",
                literal: "Yet natto (object) ate-experience does-not-exist.",
                note: "Adding まだ ('yet') sounds hopeful—maybe you'll try it someday!",
              },
              {
                jp: "一度もスキーをしたことがありません。",
                markup: "{一度|いちど}もスキーをしたことがありません。",
                en: "I have never skied even once.",
                literal: "One-time-even skiing did-experience does-not-exist.",
                note: "一度も + negative = 'never even once!'",
              },
            ],
          },
        ],
      },
      {
        id: "representative-actions-tari",
        heading: "Representative Weekend Lists: 〜たり〜たりする",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember how `や` lets you give an open-ended sample list of *nouns* (`おにぎりやりんごなど`)? Now meet its exact twin for **verbs**: **`[V1 た-form] り、[V2 た-form] りします`** ('do things like V1 and V2')!",
              "Formation is effortless: take the `た`-form (`食べた`, `読んだ`, `行った`) and simply tack **`り`** onto the end (`食べたり`, `読んだり`, `行ったり`). List two (or occasionally three) representative actions, and **ALWAYS finish with `する / します / しました`** at the end to carry the tense and politeness!",
              "• `日曜日は本を読んだり、映画を見たりします` ('On Sundays I do things like read books and watch movies.')\n• `京都でお寺を見たり、おいしい抹茶を飲んだりしました` ('In Kyoto we did things like visit temples and drink delicious matcha.')\n• Notice why **`〜たり〜たりする`** is so different from `て`-form! `映画を見て、買い物をしました` means strict chronological order (First movie → Then shopping). **`映画を見たり、買い物をしたりしました`** means a relaxed, unordered highlight reel of your day—plus other little things you didn't bother listing!",
            ],
          },
          {
            type: "pitfall",
            title: "Never Forget the Final する (します / しました) After 〜たり〜たり!",
            wrong: {
              jp: "週末は掃除をしたり、洗濯をしたり。",
              markup: "{週末|しゅうまつ}は{掃除|そうじ}をしたり、{洗濯|せんたく}をしたり。",
              literal: "Sentence trails off unfinished without the closing する verb.",
            },
            right: {
              jp: "週末は掃除をしたり、洗濯をしたりします。",
              markup: "{週末|しゅうまつ}は{掃除|そうじ}をしたり、{洗濯|せんたく}をしたりします。",
              en: "On weekends I do things like cleaning and laundry.",
            },
            explanation:
              "Every 〜たり〜たり list needs a closing する verb (します, しました, しています, したいです) to carry the sentence's tense and meaning.",
          },
        ],
      },
      {
        id: "ability-koto-ga-dekiru",
        heading: "Expressing Ability & Possibility: V(dictionary) + ことができる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, take any verb's **plain dictionary form** (`話す`, `読む`, `泳ぐ`, `作る`) and attach **`ことができます`** (from Lesson 30's nominalizer `こと` + `できる` 'to be able'!). Instantly, **`V(dictionary) + ことができます`** means **'can do V / am able to do V'**!",
              "It handles *both* personal skills (`ピアノを弾くことができます` — 'I can play the piano'; `ひらがなを読むことができます` — 'I can read hiragana') AND situational possibilities (`このカードで払うことができます` — 'You can pay with this card'; `ここから富士山を見ることができます` — 'You can see Mt. Fuji from here').",
              "Later in Stage 3 (N4), you'll also learn the shorter potential verb form (`読める`, `話せる`), which native speakers love in casual chat. Yet **`〜ことができる`** never goes out of style—it works for 100% of verbs with zero irregular conjugations, sounds crisp and polite, and shows up constantly on signs, announcements, and JLPT exams!",
              "One tiny particle bonus to keep in your pocket with **`〜ことができる`**: inside the action phrase, keep your normal object particle `を` (`ひらがなを読むことができます`), while the entire `[Verb] こと` chunk takes **`が`** before `できる`! Need to ask politely if something is possible at a shop, hotel, or station? Just end with **`〜ことができますか`**: `ここで充電することができますか` ('Can I charge my phone here?'), `大きい荷物を預けることができますか` ('Can I store a big suitcase here?'). That single polite question solves half of all travel logistics across Japan.",
              "And remember: you can also drop the verb completely when a noun already names the activity (`料理ができます` — 'I can cook'; `運転ができます` — 'I can drive'; `日本語が少しできます` — 'I can do a little Japanese'). Simple, zero-stress, and 100% natural!",
            ],
          },
          {
            type: "examples",
            title: "Skills & Possibilities With 〜ことができます",
            items: [
              {
                jp: "私はひらがなとカタカナを読むことができます。",
                markup: "{私|わたし}はひらがなとカタカナを{読|よ}むことができます。",
                en: "I can read hiragana and katakana.",
                literal: "I as-for, hiragana and katakana reading-act can-do.",
              },
              {
                jp: "このアプリで漢字を練習することができます。",
                markup: "このアプリで{漢字|かんじ}を{練習|れんしゅう}することができます。",
                en: "You can practice kanji with this app.",
                literal: "This app-with kanji practicing-act can-do.",
              },
              {
                jp: "クレジットカードで払うことができますか。",
                markup: "クレジットカードで{払|はら}うことができますか。",
                en: "Can I pay by credit card?",
                literal: "Credit-card-by paying-act can-do-?",
              },
              {
                jp: "晴れた日は、ここから富士山を見ることができます。",
                markup: "{晴|は}れた{日|ひ}は、ここから{富士山|ふじさん}を{見|み}ることができます。",
                en: "On clear days, you can see Mount Fuji from here.",
                literal: "Clear day as-for, here-from Mt. Fuji seeing-act can-do.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Dictionary Form vs. た-Form — Watch the Tiny Switch!",
            body: "• **Ability (`can do`)** → **Dictionary form** + `ことができる` (`泳ぐことができる`)\n• **Experience (`have done`)** → **た-form** + `ことがある` (`泳いだことがある`)\n• **Sample list (`do A, B, etc.`)** → **た-form + り** … `する` (`泳いだり走ったりする`)",
          },
        ],
      },
      {
        id: "rainy-evening-stories",
        heading: "Swapping Travel Stories Over Hokkaido Cookies",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Listen to Leo, Mika, and Kenji-san trade travel memories and rainy-day habits inside warm, lamplit Kissaten Kohaku—using all three patterns side by side.",
              "Notice two super-handy real-life details as you read! First, in **`〜たり〜たりする`**, you aren't restricted to plain `します` or `しました` at the end—you can conjugate that final **`する`** into *anything* you've already learned! Say `食べたり飲んだり**したいです**` ('I want to do things like eat and drink'), `読んだり書いたり**しています**` ('I've been doing things like reading and writing'), or `歌ったり踊ったり**しましょう**` ('Let's do things like sing and dance!'). That final `する` is a chameleon that adapts the entire activity list to any mood or tense.",
              "Second, watch how **`〜たことがある`** pairs effortlessly with frequency counters like **`一度`** (once), **`二度`** (twice), **`何回も`** (many times), and **`一度も〜ありません`** (never even once). Answering `北海道へ行ったことがありますか` with `はい、二回あります` ('Yes, twice!') or `いいえ、一度もありません` ('No, never once!') is crisp, idiomatic, and guaranteed to impress native listeners.",
            ],
          },
          {
            type: "examples",
            title: "Conjugating the Final する in 〜たり〜たりする",
            items: [
              {
                jp: "旅行で写真を撮ったり、温泉に入ったりしたいです。",
                markup: "{旅行|りょこう}で{写真|しゃしん}を{撮|と}ったり、{温泉|おんせん}に{入|はい}ったりしたいです。",
                en: "On my trip, I want to do things like take photos and soak in a hot spring.",
                literal: "Trip-on photos taking-etc., hot-spring entering-etc. do-want.",
                note: "Final する turns into したいです ('want to do things like ~').",
              },
              {
                jp: "毎日、単語を覚えたり、ニュースを聞いたりしています。",
                markup: "{毎日|まいにち}、{単語|たんご}を{覚|おぼ}えたり、ニュースを{聞|き}いたりしています。",
                en: "Every day I do things like memorize words and listen to the news.",
                literal: "Every-day, vocab memorizing-etc., news listening-etc. am-doing.",
                note: "Final する turns into しています for an ongoing study routine!",
              },
            ],
          },
          {
            type: "scene",
            title: "Hokkaido Memories & Bucket Lists",
            location: "Kissaten Kohaku · Rainy Evening Counter",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "レオくん、北海道へ行ったことはあるかい？",
                markup: "レオくん、{北海道|ほっかいどう}へ{行|い}ったことはあるかい？",
                en: "Leo, have you ever been to Hokkaido?",
              },
              {
                speaker: "Leo",
                jp: "いいえ、まだ一度も行ったことがありません！冬の札幌で雪まつりを見たり、おいしいラーメンを食べたりしたいです。",
                markup:
                  "いいえ、まだ{一度|いちど}も{行|い}ったことがありません！{冬|ふゆ}の{札幌|さっぽろ}で{雪|ゆき}まつりを{見|み}たり、おいしいラーメンを{食|た}べたりしたいです。",
                en: "No, I haven't been even once yet! I want to do things like see the Snow Festival and eat delicious ramen in Sapporo in winter.",
              },
              {
                speaker: "Mika",
                jp: "いいなあ！私は三年前に行ったことがあるよ。レオ、スキーをすることができる？",
                markup:
                  "いいなあ！{私|わたし}は{三年前|さんねんまえ}に{行|い}ったことがあるよ。レオ、スキーをすることができる？",
                en: "Ooh nice! I've been there three years ago. Leo, can you ski?",
              },
              {
                speaker: "Leo",
                jp: "カナダ出身だから、少し滑ることができますよ！でも、最近ぜんぜん滑っていないからちょっと不安です。",
                markup:
                  "カナダ{出身|しゅっしん}だから、{少|すこ}し{滑|すべ}ることができますよ！でも、{最近|さいきん}ぜんぜん{滑|すべ}っていないからちょっと{不安|ふあん}です。",
                en: "I'm from Canada, so I can ski a little! Though I haven't skied at all lately, so I'm a bit nervous.",
              },
            ],
            punchline:
              "Kenji-san laughed and said the most important Hokkaido skill wasn't skiing—it was eating soup curry without spilling on a white coat.",
          },
          {
            type: "scene",
            title: "Rainy Sunday Routines",
            location: "Kissaten Kohaku · Closing Time",
            lines: [
              {
                speaker: "Mika",
                jp: "明日も雨みたいだね。レオは雨の日、家で何をしてるの？",
                markup:
                  "{明日|あした}も{雨|あめ}みたいだね。レオは{雨|あめ}の{日|ひ}、{家|いえ}で{何|なに}をしてるの？",
                en: "Looks like rain tomorrow too. What do you do at home on rainy days, Leo?",
              },
              {
                speaker: "Leo",
                jp: "コーヒーを淹れたり、日本のドラマを見たり、漢字を練習したりしています。",
                markup:
                  "コーヒーを{淹|い}れたり、{日本|にほん}のドラマを{見|み}たり、{漢字|かんじ}を{練習|れんしゅう}したりしています。",
                en: "I do things like brew coffee, watch Japanese dramas, and practice kanji.",
              },
              {
                speaker: "Mika",
                jp: "すごく充実してるね！最近は字幕なしで少しわかるようになってきた？",
                markup:
                  "すごく{充実|じゅうじつ}してるね！{最近|さいきん}は{字幕|じまく}なしで{少|すこ}しわかるようになってきた？",
                en: "Sounds super fulfilling! Lately have you started understanding a bit without subtitles?",
              },
              {
                speaker: "Leo",
                jp: "短い会話なら少しずつ聞き取ることができます！",
                markup: "{短|みじか}い{会話|かいわ}なら{少|すこ}しずつ{聞|き}き{取|と}ることができます！",
                en: "If it's a short conversation, I can catch it little by little!",
              },
            ],
            punchline:
              "Outside, the rain kept falling—and inside, Leo realized he had just held an entire five-minute conversation about his life without touching English once.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜たことがある",
        reading: "〜たことがある",
        meaning: "have done ~ before (life experience)",
        note: "Negative: 〜たことがありません",
      },
      {
        word: "一度も (〜ない)",
        reading: "いちども",
        meaning: "not even once, never",
        note: "Pairs with negative: 一度も行ったことがありません",
      },
      {
        word: "〜たり〜たりする",
        reading: "〜たり〜たりする",
        meaning: "do things like ~ and ~",
        note: "Built on た-form + り; always ends with する",
      },
      {
        word: "〜ことができる",
        reading: "〜ことができる",
        meaning: "can do ~, be able to ~",
        note: "Attaches to plain dictionary form",
      },
      { word: "登る", reading: "のぼる", meaning: "to climb", note: "富士山に登る = climb Mount Fuji (takes に!)" },
      { word: "滑る", reading: "すべる", meaning: "to ski, skate; to slip", note: "Godan る verb → 滑った / 滑ったり" },
      { word: "払う", reading: "はらう", meaning: "to pay", note: "カードで払う = pay by card" },
      {
        word: "出身",
        reading: "しゅっしん",
        meaning: "hometown, where one is from",
        note: "カナダ出身です = I'm from Canada",
      },
      { word: "字幕", reading: "じまく", meaning: "subtitles", note: "字幕なしで = without subtitles" },
      {
        word: "聞き取る",
        reading: "ききとる",
        meaning: "to catch/understand by listening",
        note: "Great word for listening practice progress",
      },
    ],
    miniChecks: [
      {
        id: "l34-check-experience",
        prompt: "How do you ask 'Have you ever eaten ramen in Sapporo?'",
        choices: [
          "札幌でラーメンを食べることがありますか。",
          "札幌でラーメンを食べたことがありますか。",
          "札幌でラーメンを食べてことがありますか。",
          "札幌でラーメンを食べますことがありますか。",
        ],
        answerIndex: 1,
        explanation:
          "Past life experience always uses the plain past た-form + ことがあります: 食べたことがありますか.",
      },
      {
        id: "l34-check-ability",
        prompt: "Which sentence correctly says 'I can drive a car' (車を運転する)?",
        choices: [
          "車を運転したことができます。",
          "車を運転してことができます。",
          "車を運転することができます。",
          "車を運転しますことができます。",
        ],
        answerIndex: 2,
        explanation:
          "Ability/possibility always uses the plain dictionary form + ことができます: 運転することができます.",
      },
      {
        id: "l34-check-tari",
        prompt: "Which sentence correctly says 'Yesterday I did things like shop and read books'?",
        choices: [
          "昨日は買い物をしたり、本を読んだりしました。",
          "昨日は買い物をしたり、本を読んだり。",
          "昨日は買い物をしてり、本を読んでりしました。",
          "昨日は買い物をするり、本を読むりしました。",
        ],
        answerIndex: 0,
        explanation:
          "Attach り to the た-form (した → したり, 読んだ → 読んだり) and close with する in the needed tense (しました).",
      },
      {
        id: "l34-check-never",
        prompt: "How do you say 'I have never been to Okinawa even once'?",
        choices: [
          "沖縄へ一度も行かなかったことがあります。",
          "沖縄へ一度も行ったことがありません。",
          "沖縄へ一度も行くことがありません。",
          "沖縄へ一度も行っていませんでした。",
        ],
        answerIndex: 1,
        explanation: "Keep the verb in positive た-form (行った) and negate あります → 一度も行ったことがありません.",
      },
    ],
    takeaway:
      "Your て-form rules automatically give you the plain past た-form (just swap て/で → た/だ). Use Vた + ことがある for past life experiences (negating あります for 'never'), Vた + り…する for representative weekend activity lists (conjugating the final する into any tense, habit, or desire), and V(dictionary) + ことができる for personal abilities and everyday possibilities—three essential N5 staples that unlock vivid, natural real-world storytelling with friends, coworkers, and café regulars across Japan every single day.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill plain past た-form",
        reason: "Fast た-form recall powers both 〜たことがある and 〜たり〜たりする.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect ことがある, ことができる & たり",
        reason: "See how verb clauses nest inside nominalized こと and たり lists.",
      },
    ],
  },

  "before-after-when-toki": {
    slug: "before-after-when-toki",
    hook: {
      setting: "7:50 a.m. · Platform 14 of Tokyo Station, staring at a sleek white Shinkansen bound for Kyoto",
      text: "Leo has a tiny logistical puzzle: should he buy a matcha bento box *before* boarding the bullet train, or buy souvenirs *after* arriving in Kyoto? Wait—and why did Mika warn him that **`京都へ行くとき、お土産を買いました`** and **`京都へ行ったとき、お土産を買いました`** place him in two *completely different cities* when he hands over his credit card?! Today we master the three essential time-anchoring bridges of JLPT N5: **`前に`** ('before'), **`あとで`** ('after'), and the clever time-traveling camera called **`とき`** ('when').",
    },
    sections: [
      {
        id: "before-mae-ni",
        heading: "Before Doing X: V(dictionary) / Nの + 前に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with a rock-solid rule that never bends, no matter what tense the rest of the sentence is in: before **`前に (まえに)`**, a verb **ALWAYS uses its plain DICTIONARY form**—even when you're talking about yesterday!",
              "Look at why that makes total sense: **`寝る前に、歯を磨きました`** ('Before going to bed, I brushed my teeth'). At the moment you brushed your teeth, going to bed had *not happened yet*—it was still in the future relative to the brushing! So the verb before `前に` stays in non-past dictionary form (`寝る前に`, `食べる前に`, `日本へ来る前に`), while the **final verb at the end** (`磨きました`) tells us the whole event happened in the past.",
              "You can also attach `前に` to **nouns** (using **`の`**) and **time spans** (with zero particle!):\n• **Verb**: `新幹線に乗る前に、お弁当を買いました` ('Before boarding the Shinkansen, I bought a bento.')\n• **Noun**: `食事の前に、手を洗います` ('Before a meal, I wash my hands.')\n• **Time ago**: `三年前に日本へ来ました` ('I came to Japan three years ago' — no `の` after `三年`!).",
            ],
          },
          {
            type: "examples",
            title: "Anchoring Events With 前に ('Before' / 'Ago')",
            items: [
              {
                jp: "寝る前に、いつも少し本を読みます。",
                markup: "{寝|ね}る{前|まえ}に、いつも{少|すこ}し{本|ほん}を{読|よ}みます。",
                en: "Before going to bed, I always read a book for a bit.",
                literal: "Sleep-before, always a-little book read.",
              },
              {
                jp: "日本へ来る前に、ひらがなを覚えました。",
                markup: "{日本|にほん}へ{来|く}る{前|まえ}に、ひらがなを{覚|おぼ}えました。",
                en: "Before coming to Japan, I memorized hiragana.",
                literal: "Japan-to come-before, hiragana memorized.",
                note: "Even though the sentence is past tense, 来る stays in dictionary form!",
              },
              {
                jp: "授業の前に、カフェでコーヒーを飲みました。",
                markup: "{授業|じゅぎょう}の{前|まえ}に、カフェでコーヒーを{飲|の}みました。",
                en: "Before class, I drank coffee at a café.",
                literal: "Class's before-at, café-at coffee drank.",
              },
              {
                jp: "二週間前に京都へ行きました。",
                markup: "{二週間前|にしゅうかんまえ}に{京都|きょうと}へ{行|い}きました。",
                en: "I went to Kyoto two weeks ago.",
                literal: "Two-weeks-before-at Kyoto-to went.",
                note: "Duration + 前に = '[duration] ago' (no の needed!).",
              },
            ],
          },
        ],
      },
      {
        id: "after-ato-de",
        heading: "After Doing X: V(た-form) / Nの + あとで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip the coin to **`あとで`** (written **後で** — 'after'). Just as `前に` ALWAYS demands the dictionary form, **`あとで` ALWAYS demands the plain past `た`-form**—even when you're talking about tomorrow!",
              "Again, the logic is crystal clear: **`仕事が終わったあとで、飲みに行きましょう`** ('After work finishes, let's go out for a drink!'). By the time you head out for drinks, work will *already be finished*—so `終わった` sits in `た`-form while `行きましょう` points to the future!",
              "With nouns, link cleanly with **`の`**: `映画のあとで、晩ご飯を食べました` ('After the movie, we ate dinner'). And compare **`Vた + あとで`** with Lesson 26's **`Vてから`**! Both mean 'after doing V': `てから` emphasizes a tight, required sequence ('Wash your hands *and only then* eat'), whereas `Vたあとで` neutrally places Event B later in time after Event A ('Later, after work finishes, let's grab dinner').",
            ],
          },
          {
            type: "pitfall",
            title: "Lock Dictionary Form to 前に and た-Form to あとで!",
            wrong: {
              jp: "日本へ来た前に勉強しました。仕事が終わるあとで遊びます。",
              markup:
                "{日本|にほん}へ{来|き}た{前|まえ}に{勉強|べんきょう}しました。{仕事|しごと}が{終|お}わるあとで{遊|あそ}びます。",
              literal: "Swapped tenses: た-form cannot go before 前に, and dictionary form cannot go before あとで.",
            },
            right: {
              jp: "日本へ来る前に勉強しました。仕事が終わったあとで遊びます。",
              markup:
                "{日本|にほん}へ{来|く}る{前|まえ}に{勉強|べんきょう}しました。{仕事|しごと}が{終|お}わったあとで{遊|あそ}びます。",
              en: "I studied before coming to Japan. I'll hang out after work finishes.",
            },
            explanation:
              "Memorize the unbreakable pair: ALWAYS V(dictionary) + 前に, and ALWAYS V(た-form) + あとで—regardless of whether the main sentence is past, present, or future.",
          },
        ],
      },
      {
        id: "when-toki-tense-magic",
        heading: "The Time-Traveling Camera: とき ('When') With Present vs. Past",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet **`とき` (時 — 'when / at the time of')**, one of the most expressive structures in JLPT N5! First, check how each part of speech connects right before **`とき`**:\n• **Verb**: plain dictionary form OR plain past `た`-form (`行くとき` / `行ったとき`)\n• **い-adjective**: keeps `い` (`忙しいとき` — when I'm busy; `暇なとき` is a な-adj!)\n• **な-adjective**: takes **`な`** (`暇なとき` — when I'm free; `元気なとき` — when I'm well)\n• **Noun**: takes **`の`** (`子供のとき` — when I was a child; `休みのとき` — when on holiday).",
              "Now here is the famous **Kyoto souvenir twist** that makes learners grin once it clicks! With **movement or action verbs** inside `とき`, switching between **dictionary form** and **`た`-form** shifts *whether the action happened BEFORE or AFTER*:\n• **`京都へ行くとき、お土産を買いました`** (dictionary `行く` = the trip hasn't completed yet!) → **'On my way to Kyoto / BEFORE arriving in Kyoto**, I bought a souvenir (probably in Tokyo!).'\n• **`京都へ行ったとき、お土産を買いました`** (`た`-form `行った` = you already arrived!) → **'When I was IN Kyoto / AFTER arriving in Kyoto**, I bought a souvenir (probably a Kyoto matcha sweet!).'",
              "Test it on one more everyday example: **`家を出るとき、「いってきます」と言います`** (about to leave → dictionary form `出る`), whereas **`家に帰ったとき、「ただいま」と言います`** (just stepped inside → `た`-form `帰った`)! Think of `とき` as a camera shutter: dictionary form clicks *right before* the action completes; `た`-form clicks *right after* it completes!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Connecting Every Word Type to とき",
            body: "• **Verb**: `V(dict) + とき` (before/during) vs. `V(た) + とき` (after/once arrived)\n• **い-adj**: `寒いとき` (when it's cold) / `寒かったとき` (when it was cold)\n• **な-adj**: `暇なとき` (when free)\n• **Noun**: `子供のとき` (when I was a child), `二十歳のとき` (when I was 20)",
          },
        ],
      },
      {
        id: "kyoto-shinkansen-trip",
        heading: "Boarding the Shinkansen to Kyoto",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step onto Platform 14 of Tokyo Station with Leo and Mika as they grab breakfast bento, snap photos of Mount Fuji through the train window, and plan their Kyoto afternoon—watching `前に`, `あとで`, and both sides of `とき` shine.",
              "One more super-practical detail about **`とき`** before the train leaves the platform: notice how adjectives inside `とき` can sit in **present OR past** depending on the feeling! For general habits ('Whenever it's cold, I drink hot cocoa'), use present tense: `寒いとき、ココアを飲みます`. For a specific memory ('When I was a kid' or 'When it was busy yesterday'), nouns and adjectives often stay in present (`子供のとき` — literally 'at the time of being a child') while the main verb at the end carries the past tense (`遊びました`). Even `雨が降ったとき` ('when it rained') vs. `雨が降るとき` ('when it's going to rain') follows the exact same camera-shutter logic you just mastered!",
            ],
          },
          {
            type: "examples",
            title: "Everyday Time Anchors With とき (Adjectives, Nouns & Verbs)",
            items: [
              {
                jp: "寂しいとき、家族に電話をかけます。",
                markup: "{寂|さび}しいとき、{家族|かぞく}に{電話|でんわ}をかけます。",
                en: "When I feel lonely, I call my family.",
                literal: "Lonely-time, family-to phone-call make.",
                note: "い-adjectives attach directly before とき with no extra particle.",
              },
              {
                jp: "高校生のとき、毎日自転車で学校へ行きました。",
                markup:
                  "{高校生|こうこうせい}のとき、{毎日|まいにち}{自転車|じてんしゃ}で{学校|がっこう}へ{行|い}きました。",
                en: "When I was a high school student, I biked to school every day.",
                literal: "High-schooler's time, every-day bicycle-by school-to went.",
                note: "Nouns always link to とき with の (高校生のとき).",
              },
            ],
          },
          {
            type: "scene",
            title: "Bento Before Boarding, Souvenirs After Arriving",
            location: "Tokyo Station · Shinkansen Platform 14",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、新幹線に乗る前に、駅弁と飲み物を買おう！",
                markup:
                  "レオ、{新幹線|しんかんせん}に{乗|の}る{前|まえ}に、{駅弁|えきべん}と{飲|の}み{物|もの}を{買|か}おう！",
                en: "Leo, before boarding the Shinkansen, let's buy an ekiben bento and drinks!",
              },
              {
                speaker: "Leo",
                jp: "うん！あ、京都へ行くとき、東京駅で健司さんのお土産も買っておくべきかな。",
                markup:
                  "うん！あ、{京都|きょうと}へ{行|い}くとき、{東京駅|とうきょうえき}で{健司|けんじ}さんのお{土産|みやげ}も{買|か}っておくべきかな。",
                en: "Yep! Oh, on the way to Kyoto, should I buy a souvenir for Kenji-san at Tokyo Station?",
              },
              {
                speaker: "Mika",
                jp: "いやいや、それは東京のお土産になっちゃうよ！京都に着いたあとで、抹茶のお菓子を買おうよ。",
                markup:
                  "いやいや、それは{東京|とうきょう}のお{土産|みやげ}になっちゃうよ！{京都|きょうと}に{着|つ}いたあとで、{抹茶|まっちゃ}のお{菓子|かし}を{買|か}おうよ。",
                en: "No, no, that'd just be a Tokyo souvenir! After we arrive in Kyoto, let's buy matcha sweets.",
              },
              {
                speaker: "Leo",
                jp: "あはは、たしかに！じゃあ、京都へ行ったとき、一番有名な和菓子屋を探そう！",
                markup:
                  "あはは、たしかに！じゃあ、{京都|きょうと}へ{行|い}ったとき、{一番|いちばん}{有名|ゆうめい}な{和菓子屋|わがしや}を{探|さが}そう！",
                en: "Ahaha, true! Then once we're in Kyoto, let's hunt down the most famous Japanese sweets shop!",
              },
            ],
            punchline:
              "Leo bought a grilled-salmon ekiben before boarding, saved his souvenir budget for Kyoto, and scored a right-side window seat just in time for Mount Fuji.",
          },
          {
            type: "scene",
            title: "Memories on the Bullet Train",
            location: "Nozomi Shinkansen · Passing Shizuoka at 285 km/h",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえ、レオは子供のとき、どんな遊びが好きだった？",
                markup: "ねえ、レオは{子供|こども}のとき、どんな{遊|あそ}びが{好|す}きだった？",
                en: "Hey, when you were a kid, what kind of games did you like?",
              },
              {
                speaker: "Leo",
                jp: "暇なとき、いつも家の近くの森で秘密基地を作っていたよ。ミカは？",
                markup:
                  "{暇|ひま}なとき、いつも{家|いえ}の{近|ちか}くの{森|もり}で{秘密基地|ひみつきち}を{作|つく}っていたよ。ミカは？",
                en: "Whenever I was free, I was always building secret forts in the woods near my house. How about you, Mika?",
              },
              {
                speaker: "Mika",
                jp: "私は雨が降ったとき、ずっと図書館でマンガや小説を読んでいたなあ。",
                markup:
                  "{私|わたし}は{雨|あめ}が{降|ふ}ったとき、ずっと{図書館|としょかん}でマンガや{小説|しょうせつ}を{読|よ}んでいたなあ。",
                en: "Whenever it rained, I just sat in the library reading manga and novels the whole time.",
              },
            ],
            punchline:
              "Two hours and twelve minutes later, Kyoto Station slid smoothly into view—and not a single verb tense inside 前に, あとで, or とき missed its mark.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜前に",
        reading: "〜まえに",
        meaning: "before ~; [duration] ago",
        note: "ALWAYS V(dictionary) + 前に or Nの + 前に",
      },
      {
        word: "〜あとで (後で)",
        reading: "〜あとで",
        meaning: "after ~",
        note: "ALWAYS V(た-form) + あとで or Nの + あとで",
      },
      {
        word: "〜とき (時)",
        reading: "〜とき",
        meaning: "when ~, at the time of ~",
        note: "V(dict) = before/during; V(た) = after/once completed",
      },
      {
        word: "新幹線",
        reading: "しんかんせん",
        meaning: "bullet train (Shinkansen)",
        note: "新幹線に乗る = ride the Shinkansen",
      },
      { word: "駅弁", reading: "えきべん", meaning: "train-station bento box", note: "駅 (station) + 弁当 (bento)" },
      {
        word: "和菓子",
        reading: "わがし",
        meaning: "traditional Japanese sweets",
        note: "和 (Japanese style) + 菓子 (sweets)",
      },
      { word: "歯を磨く", reading: "はをみがく", meaning: "to brush one's teeth", note: "寝る前に歯を磨きます" },
      { word: "秘密基地", reading: "ひみつきち", meaning: "secret base / fort", note: "Classic childhood memory word" },
      { word: "小説", reading: "しょうせつ", meaning: "novel, fiction", note: "図書館で小説を読む" },
      { word: "着く", reading: "つく", meaning: "to arrive", note: "京都に着いたあとで = after arriving in Kyoto" },
    ],
    miniChecks: [
      {
        id: "l35-check-maeni",
        prompt: "How do you say 'Before I ate dinner yesterday, I took a shower'?",
        choices: [
          "昨日、晩ご飯を食べた前に、シャワーを浴びました。",
          "昨日、晩ご飯を食べる前に、シャワーを浴びました。",
          "昨日、晩ご飯を食べて前に、シャワーを浴びました。",
          "昨日、晩ご飯を食べます前に、シャワーを浴びました。",
        ],
        answerIndex: 1,
        explanation:
          "Even in a past-tense sentence, the verb before 前に ALWAYS stays in plain dictionary form: 食べる前に.",
      },
      {
        id: "l35-check-atode",
        prompt: "How do you say 'After class finishes tomorrow, let's grab coffee'?",
        choices: [
          "明日、授業が終わるあとで、コーヒーを飲みましょう。",
          "明日、授業が終わったあとで、コーヒーを飲みましょう。",
          "明日、授業が終わってあとで、コーヒーを飲みましょう。",
          "明日、授業が終わりますあとで、コーヒーを飲みましょう。",
        ],
        answerIndex: 1,
        explanation:
          "Even in a future sentence, the verb before あとで ALWAYS uses the plain past た-form: 終わったあとで.",
      },
      {
        id: "l35-check-toki-tense",
        prompt:
          "What is the difference between 日本へ行くときカメラを買いました and 日本へ行ったときカメラを買いました?",
        choices: [
          "They mean the exact same thing.",
          "行くとき = bought it BEFORE arriving in Japan; 行ったとき = bought it AFTER arriving / while IN Japan.",
          "行くとき = bought it in Japan; 行ったとき = bought it before leaving home.",
          "行ったとき means 'I forgot to buy a camera.'",
        ],
        answerIndex: 1,
        explanation:
          "With movement verbs, dictionary form + とき marks 'before/on the way,' while た-form + とき marks 'once arrived / while there.'",
      },
      {
        id: "l35-check-toki-adj",
        prompt: "How do you say 'When I am free (暇な), I listen to music'?",
        choices: [
          "暇のとき、音楽を聞きます。",
          "暇とき、音楽を聞きます。",
          "暇なとき、音楽を聞きます。",
          "暇だとき、音楽を聞きます。",
        ],
        answerIndex: 2,
        explanation: "な-adjectives keep な directly before とき (暇なとき), while nouns use の (子供のとき).",
      },
    ],
    takeaway:
      "Anchor every timeline in Japanese with zero guesswork: ALWAYS put V(dictionary) before 前に (寝る前に, 来る前に), ALWAYS put V(た-form) before あとで (終わったあとで, 着いたあとで), and use とき like a precise camera shutter—dictionary form right before or during an action (行くとき) versus た-form once it completes (行ったとき), keeping な for な-adjectives (暇なとき) and の for nouns (子供のとき) so every story, travel memory, and daily schedule lands in the exact moment you meant to capture—whether you are boarding a bullet train or recalling childhood summers.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 前に, あとで & とき clauses",
        reason: "Inspect real multi-clause time sentences to see how verb tense shifts meaning.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill dictionary form vs. た-form",
        reason: "Switching instantly between dictionary form and た-form makes time clauses automatic.",
      },
    ],
  },

  "because-but-and-however": {
    slug: "because-but-and-however",
    hook: {
      setting:
        "11:07 a.m. · Main gate of Inokashira Park, where Leo sprints up seven minutes late holding a paper bag of warm scones",
      text: "Leo is out of breath and ready to explain why he is seven minutes late: the Chūō Line stalled, he stopped to grab apology scones, *and* the bakery line moved at glacial speed. In English, 'because' and 'but' carry almost the entire conversation. Japanese, however, gives you subtle tone dials for both: direct, personal **`から`** vs. softer, objective **`ので`** for reasons—and breezy **`けど`**, polite **`けれども / が`**, conversational **`でも`**, and crisp written **`しかし`** for contrasts. Learn which coat fits which room today, and your excuses, stories, and polite emails will sound effortlessly natural.",
    },
    sections: [
      {
        id: "kara-vs-node",
        heading: "Giving Reasons: Subjective から vs. Softer, Objective ので",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Both **`から`** and **`ので`** mean **'because / so'**—and both attach right after the **reason clause** (`[Reason] から / ので、[Result]`), which is the exact reverse of English's 'Result because Reason'!",
              "So why does Japanese keep both? Feel the difference in social temperature:\n1. **`から`** is **direct, personal, and subjective**. It works freely with opinions, guesses, invitations, and polite requests (`雨が降っていますから、傘を持って行ってください` — 'It's raining, so please take an umbrella'; `安いから、これを買います` — 'Because it's cheap, I'm buying this'). It connects straight onto **polite OR plain** forms (`暑いですから` / `暑いから`).\n2. **`ので`** is **softer, calmer, and more objective**—it frames the reason as a natural fact rather than your personal insistence, making it the **#1 gold standard for apologies, excuses, and polite requests to bosses or strangers!** Compare: `電車が遅れたから、遅れました` (sounds a tiny bit blunt/defensive) vs. **`電車が遅れたので、少し遅れました`** ('Because the train was delayed, I was a bit late' — smooth, humble, zero friction!).",
              "Watch the **one tiny grammar rule** for **`ので`**: it loves **plain forms** before it, and after **nouns and な-adjectives**, it inserts **`な`** (`雨なので` — 'because it's rain'; `静かなので` — 'because it's quiet'; never `雨だので`!). With verbs and い-adjectives, just attach `ので` straight to the plain form (`忙しいので` — 'because I'm busy'; `遅れたので` — 'because it was delayed').",
            ],
          },
          {
            type: "examples",
            title: "Choosing Between から (Personal/Direct) and ので (Soft/Objective)",
            items: [
              {
                jp: "今日は寒いから、温かいコーヒーを飲みましょう。",
                markup: "{今日|きょう}は{寒|さむ}いから、{温|あたた}かいコーヒーを{飲|の}みましょう。",
                en: "It's cold today, so let's drink hot coffee!",
                literal: "Today cold-because, warm coffee let's-drink.",
                note: "から pairs naturally with suggestions (ましょう) and personal opinions.",
              },
              {
                jp: "電車が遅れたので、七分遅れてしまいました。",
                markup: "{電車|でんしゃ}が{遅|おく}れたので、{七分|ななふん}{遅|おく}れてしまいました。",
                en: "Because the train was delayed, I ended up seven minutes late.",
                literal: "Train delayed-because, 7-minutes got-late.",
                note: "ので softens apologies and excuses gracefully!",
              },
              {
                jp: "明日は雨なので、ピクニックは中止です。",
                markup: "{明日|あした}は{雨|あめ}なので、ピクニックは{中止|ちゅうし}です。",
                en: "Because it will rain tomorrow, the picnic is canceled.",
                literal: "Tomorrow rain-na-because, picnic canceled is.",
                note: "Nouns and な-adjectives take なので (never だので!).",
              },
              {
                jp: "用事がありますので、先に失礼します。",
                markup: "{用事|ようじ}がありますので、{先|さき}に{失礼|しつれい}します。",
                en: "I have an errand to run, so please excuse me for leaving first.",
                literal: "Errand exists-because, ahead excuse-myself.",
                note: "You can also put polite ます/です before ので in extra-polite office speech!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Use なので (Never だので!) After Nouns and な-Adjectives",
            wrong: {
              jp: "今日は日曜日だので、店が混んでいます。",
              markup: "{今日|きょう}は{日曜日|にちようび}だので、{店|みせ}が{混|こ}んでいます。",
              literal: "だ clashes directly with ので.",
            },
            right: {
              jp: "今日は日曜日なので、店が混んでいます。",
              markup: "{今日|きょう}は{日曜日|にちようび}なので、{店|みせ}が{混|こ}んでいます。",
              en: "Because today is Sunday, the shop is crowded.",
            },
            explanation:
              "Before ので, nouns and な-adjectives always swap だ for な: 日曜日なので, 静かなので, 便利なので.",
          },
        ],
      },
      {
        id: "clause-contrast-kedo-ga",
        heading: "Connecting Contrasts Inside One Sentence: けど, けれども & が",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now for **'but / although'** inside a single sentence (`[Clause A] けど、[Clause B]`). Japanese has a neat three-step politeness ladder for the exact same word:\n• **Casual / everyday**: **`けど`** (`高いけど、おいしいです` — 'It's expensive, but it's delicious')\n• **Standard polite**: **`けど`** after `です/ます` (`高いですけど`) OR **`けれども`** (`高いですけれども`)\n• **Crisp polite / written**: **`が`** (`高いですが、とてもおいしいです` — 'It is expensive, yet very delicious').",
              "Wait—here is a huge secret of real Japanese! Half the time, **`が`** and **`けど`** don't even mean a sharp contrast ('but')—they act as a **velvet cushion** that introduces background context smoothly before your real point or request! Look at these everyday examples:\n• `すみませんが、駅はどこですか` ('Excuse me, *and* where is the station?')\n• `来週、大阪へ行くんですが、いいホテルを知っていますか` ('I'm going to Osaka next week, *so* do you know a good hotel?')\nOnce you realize `が / けど` is often just a polite conversational bridge, Japanese dialogue suddenly sounds twice as warm and effortless.",
            ],
          },
          {
            type: "examples",
            title: "Softening & Contrasting With けど, けれども & が",
            items: [
              {
                jp: "この店は少し狭いですが、コーヒーがとてもおいしいです。",
                markup: "この{店|みせ}は{少|すこ}し{狭|せま}いですが、コーヒーがとてもおいしいです。",
                en: "This shop is a little cramped, but the coffee is super delicious.",
                literal: "This shop a-bit narrow is-but, coffee very delicious is.",
              },
              {
                jp: "日本語の漢字は難しいけど、おもしろいです。",
                markup: "{日本語|にほんご}の{漢字|かんじ}は{難|むずか}しいけど、おもしろいです。",
                en: "Japanese kanji are hard, but they're interesting.",
                literal: "Japanese kanji hard-but, interesting is.",
              },
              {
                jp: "すみませんが、もう少しゆっくり話していただけますか。",
                markup: "すみませんが、もう{少|すこ}しゆっくり{話|はな}していただけますか。",
                en: "Excuse me, could you speak a little more slowly?",
                literal: "Excuse-me-bridge, more a-little slowly speak-could-you?",
                note: "Here が is a polite lead-in cushion, not a harsh 'but!'",
              },
              {
                jp: "きのう電話しましたけれども、出ませんでした。",
                markup: "きのう{電話|でんわ}しましたけれども、{出|で}ませんでした。",
                en: "I called yesterday, though you didn't pick up.",
                literal: "Yesterday telephoned-though, didn't-answer.",
              },
            ],
          },
        ],
      },
      {
        id: "sentence-starting-demo-shikashi",
        heading: "Starting a New Sentence With 'But': でも vs. しかし",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "What if you already finished Sentence 1 with a period (`。`) and want to start Sentence 2 with **'But… / However…'**? You cannot start a new sentence with `が` or `けど`! Instead, pick between two clear specialists:",
              "• **`でも`** ('But…' — **spoken, warm, everyday**): `昨日は雨が降りました。でも、今日はいい天気です！` ('It rained yesterday. But today's weather is great!'). Use `でも` freely with friends, family, and casual polite conversation.\n• **`しかし`** ('However…' — **formal, speeches, news, essays, novels**): `この計画は簡単に見えます。しかし、実はとても難しいのです` ('This plan looks simple. However, it is actually quite difficult.'). Using `しかし` in a casual chat with Mika over scones would sound like a 19th-century news anchor—save `しかし` for reading, presentations, and formal writing, and let **`でも`** carry your daily speech!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Register Guide: Reasons & Contrasts",
            body: "• **Reasons**: `から` (direct/personal/suggestions) vs. `ので` (softer/objective/apologies; takes `なので` for nouns/な-adj)\n• **Mid-sentence 'but / lead-in'**: `けど` (everyday) → `けれども` (polite) → `が` (crisp polite & written)\n• **Sentence-starting 'But / However'**: `でも` (conversation) vs. `しかし` (formal & written)",
          },
        ],
      },
      {
        id: "seven-minutes-late-picnic",
        heading: "Apologizing Gracefully (With Warm Scones)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch Leo arrive seven minutes late to the Sunday park meetup—and see how `ので`, `から`, `けど`, `が`, and `でも` turn a tiny scheduling hiccup into a warm laugh.",
              "Keep one extra spoken-Japanese detail in your ear as you read: in casual conversation with close friends, people very often **trail off at the end of a sentence with `から` or `けど`**, letting the listener fill in the obvious conclusion! When Mika says `私もさっき着いたばかりだから` ('Because I just arrived a second ago too [so don't worry!]'), dropping the second half sounds warm, relaxed, and 100% authentic. And in polite office Japanese, combining `ので` with a humble request (`明日は用事がありますので、早退してもよろしいでしょうか`) shows instant social polish.",
            ],
          },
          {
            type: "scene",
            title: "The Seven-Minute Scone Alibi",
            location: "Inokashira Park · Main Gate Bench",
            lines: [
              {
                speaker: "Leo",
                jp: "ごめん、遅れた！中央線が少し止まったので、七分遅れちゃったんだ。",
                markup:
                  "ごめん、{遅|おく}れた！{中央線|ちゅうおうせん}が{少|すこ}し{止|と}まったので、{七分|ななふん}{遅|おく}れちゃったんだ。",
                en: "Sorry, I'm late! Because the Chūō Line stopped briefly, I ended up seven minutes late.",
              },
              {
                speaker: "Mika",
                jp: "大丈夫だよ！私もさっき着いたばかりだから。あれ、その紙袋は何？",
                markup:
                  "{大丈夫|だいじょうぶ}だよ！{私|わたし}もさっき{着|つ}いたばかりだから。あれ、その{紙袋|かみぶくろ}は{何|なに}？",
                en: "No worries! I just got here a second ago too. Wait, what's that paper bag?",
              },
              {
                speaker: "Leo",
                jp: "駅前のパン屋がすごく混んでいましたけど、焼きたてのスコーンを買ってきました！ちょっと高かったですが、本当においしいですよ。",
                markup:
                  "{駅前|えきまえ}のパン{屋|や}がすごく{混|こ}んでいましたけど、{焼|や}きたてのスコーンを{買|か}ってきました！ちょっと{高|たか}かったですが、{本当|ほんとう}においしいですよ。",
                en: "The bakery in front of the station was super crowded, but I brought freshly baked scones! They were a bit pricey, but they're seriously delicious.",
              },
              {
                speaker: "Mika",
                jp: "わあ、ありがとう！今日は風がちょっと冷たいね。でも、日差しがあるから気持ちいい！",
                markup:
                  "わあ、ありがとう！{今日|きょう}は{風|かぜ}がちょっと{冷|つめ}たいね。でも、{日差|ひざ}しがあるから{気持|きも}ちいい！",
                en: "Whoa, thank you! The wind is a bit chilly today, huh. Still, there's sunshine so it feels great!",
              },
            ],
            punchline: "Warm blueberry scones immediately reduced Leo's lateness penalty from seven minutes to zero.",
          },
          {
            type: "scene",
            title: "Polite Email to Buchō Takahashi",
            location: "Monday Morning · Leo's Office Desk",
            lines: [
              {
                speaker: "Leo (drafting)",
                jp: "部長、お疲れさまです。明日は病院の予約がありますので、午前中はお休みをいただいてもよろしいでしょうか。",
                markup:
                  "{部長|ぶちょう}、お{疲|つか}れさまです。{明日|あした}は{病院|びょういん}の{予約|よやく}がありますので、{午前中|ごぜんちゅう}はお{休|やす}みをいただいてもよろしいでしょうか。",
                en: "Good morning Buchō. Because I have a hospital appointment tomorrow, would it be all right if I take the morning off?",
              },
              {
                speaker: "Sato-san",
                jp: "おっ、レオさん、「から」じゃなくて「ので」を使ってる！すごく丁寧で自然ですよ。",
                markup:
                  "おっ、レオさん、「から」じゃなくて「ので」を{使|つか}ってる！すごく{丁寧|ていねい}で{自然|しぜん}ですよ。",
                en: "Ooh, Leo, you used ので instead of から! That sounds super polite and natural.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！あ、午後の会議には間に合います。しかし……あっ、メールなら「ただし」か「でも」のほうがいいですか。",
                markup:
                  "ありがとうございます！あ、{午後|ごご}の{会議|かいぎ}には{間|ま}に{合|あ}います。しかし……あっ、メールなら「ただし」か「でも」のほうがいいですか。",
                en: "Thank you! Oh, I'll make it in time for the afternoon meeting. However… oh, in an email is 'tadashi' or 'demo' better?",
              },
            ],
            punchline:
              "Buchō Takahashi replied in ninety seconds flat with '了解！お大事に！' ('Got it! Take care!')—Leo's smooth ので passed office inspection with flying colors.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜から",
        reading: "〜から",
        meaning: "because ~, so ~ (direct / personal)",
        note: "Great with opinions, suggestions, and casual/polite speech",
      },
      {
        word: "〜ので",
        reading: "〜ので",
        meaning: "because ~, so ~ (softer / objective)",
        note: "Preferred for apologies & polite excuses; nouns/な-adj take なので",
      },
      {
        word: "〜けど / けれども",
        reading: "〜けど / けれども",
        meaning: "but ~, although ~; polite lead-in",
        note: "けど = everyday; けれども = more polite",
      },
      {
        word: "〜が",
        reading: "〜が",
        meaning: "but ~; polite background cushion",
        note: "Connects two clauses cleanly: 高いですが、おいしいです",
      },
      {
        word: "でも",
        reading: "でも",
        meaning: "but, however (starts a new sentence)",
        note: "Warm and conversational",
      },
      {
        word: "しかし",
        reading: "しかし",
        meaning: "however, nevertheless (formal)",
        note: "Used in writing, essays, news, and speeches",
      },
      {
        word: "混む",
        reading: "こむ",
        meaning: "to get crowded",
        note: "混んでいます = It is crowded (resulting state!)",
      },
      { word: "中止", reading: "ちゅうし", meaning: "cancellation", note: "雨なので中止です = Canceled due to rain" },
      {
        word: "用事",
        reading: "ようじ",
        meaning: "errand, business to attend to",
        note: "Polite all-purpose reason when excusing yourself",
      },
      {
        word: "間に合う",
        reading: "まにあう",
        meaning: "to be in time for",
        note: "会議に間に合います = I'll make it in time for the meeting",
      },
    ],
    miniChecks: [
      {
        id: "l36-check-nanode",
        prompt: "Which sentence correctly uses ので with the な-adjective 静か ('quiet')?",
        choices: [
          "ここは静かだので、よく勉強します。",
          "ここは静かなので、よく勉強します。",
          "ここは静かので、よく勉強します。",
          "ここは静かのので、よく勉強します。",
        ],
        answerIndex: 1,
        explanation: "Nouns and な-adjectives always insert な before ので: 静かなので, 雨なので.",
      },
      {
        id: "l36-check-apology",
        prompt:
          "You want to politely apologize to your boss for arriving late because the train stopped. Which connector sounds softer and more objective?",
        choices: [
          "電車が止まったので、遅れてすみません。",
          "電車が止まったしかし、遅れてすみません。",
          "電車が止まったでも、遅れてすみません。",
          "電車が止まったけど、遅れてすみません。",
        ],
        answerIndex: 0,
        explanation:
          "ので frames the reason as an objective, humble fact—ideal for apologies and polite office speech.",
      },
      {
        id: "l36-check-demo-shikashi",
        prompt:
          "Which contrast word starts a brand-new sentence in everyday spoken Japanese ('It's expensive. But I want it!')?",
        choices: ["が", "けど", "でも", "ので"],
        answerIndex: 2,
        explanation:
          "でも starts a new sentence in conversation (高いです。でも、ほしいです！), while が and けど join clauses mid-sentence.",
      },
      {
        id: "l36-check-cushion",
        prompt: "In すみませんが、お手洗いはどこですか, what job is が doing?",
        choices: [
          "It marks the subject of the sentence.",
          "It acts as a polite conversational bridge/cushion before asking a question.",
          "It means 'because.'",
          "It turns すみません into past tense.",
        ],
        answerIndex: 1,
        explanation:
          "が (and けど) frequently serve as soft lead-in cushions before questions or requests rather than sharp contrasts.",
      },
    ],
    takeaway:
      "Match your reason and contrast connectors to the exact social temperature of the room: use から for direct personal reasons, opinions, and suggestions; use softer, objective ので (taking なので for nouns and な-adjectives) for apologies and polite excuses; use けど, けれども, or が to contrast or gently bridge clauses mid-sentence; and start a fresh contrasting sentence with conversational でも or formal written しかし whenever the story, schedule, or office conversation takes an unexpected turn in Tokyo or in your next Japanese email.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Analyze compound clauses with から, ので & が",
        reason: "See how two clauses link cleanly inside real Japanese sentences.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Look up polite office & daily vocabulary",
        reason: "Check readings and usage for words like 用事, 間に合う, and 中止.",
      },
    ],
  },
};
