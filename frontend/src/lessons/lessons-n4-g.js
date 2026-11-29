// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "two-faces-of-souda": {
    slug: "two-faces-of-souda",
    hook: {
      setting: "10:15 a.m. · Pressing noses against the warm glass window of a brand-new Kichijōji bakery",
      text: "Leo points at a golden, sugar-crusted melon-pan gleaming under the bakery lights and wants to say, 'Whoa, that **looks delicious**!' One single hiragana character—**`い`**—stands between looking like a natural and sounding slightly hilarious! **`おいしそう`** (dropping `い`) means *'It looks delicious!'* (judging with your own eyes!). Keep that `い` in—**`おいしいそうだ`**—and suddenly it means *'I heard it's delicious!'* (hearsay from someone else!). Today we untangle the **Two Faces of `そうだ`** side by side, plus the two famous traps **`いい → よさそう`** and **`ない → なさそう`**, so you never mix up eyeballs and rumors ever again.",
    },
    sections: [
      {
        id: "visual-appearance-souda",
        heading: "Face 1: Visual Appearance & About to Happen — Stem + そうだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Face #1 of **`そうだ`** (**`そうです`**) is **judging by your own eyes right now**—either how something *looks* (adjectives) OR what looks *about to happen any second* (verbs)! Notice the unmistakable attachment fingerprint: **CHOP THE ENDING OFF!**",
              "• **い-adjectives (drop final `い` + `そうだ`)**:\n  `おいしい` → **`おいしそうです`** ('It looks delicious!')\n  `高い` → **`高そうです`** ('It looks expensive!')\n  `重い` → **`重そうです`** ('That looks heavy!')\n  `うれしい` → **`うれしそうです`** ('She looks happy!')\n• **な-adjectives (bare stem, no `な` + `そうだ`)**:\n  `元気` → **`元気そうです`** ('He looks energetic/well!')\n  `暇` → **`暇そうです`** ('Looks like they're free!')\n• **Verbs (`ます`-stem + `そうだ`)**: **'Looks like it's about to V!'**\n  `雨が降ります` → **`今にも雨が降りそうです`** ('It looks like it's about to rain any second!')\n  `ボタンが取れます` → **`ボタンが取れそうです`** ('The button looks like it's about to fall off!')\n  `泣きます` → **`泣きそうです`** ('Looks like he's about to cry!').",
              "Even better, visual **`〜そう`** behaves like a **な-adjective**! Put **`そうな`** directly before a noun (**`おいしそうなケーキ`** — 'a delicious-looking cake') and **`そうに`** before a verb (**`楽しそうに話しています`** — 'They are chatting happily / looking like they're having fun!'). *(Important note: never use visual `そうだ` on pure colors or already-visible facts like `赤そう` or `きれいそう`—if it's red, just say `赤い`!)*",
            ],
          },
          {
            type: "examples",
            title: "Face 1: Eyeball Impressions & Imminent Events (Stem + そうだ)",
            items: [
              {
                jp: "わあ、このメロンパン、とてもおいしそうですね！",
                markup: "わあ、このメロンパン、とてもおいしそうですね！",
                en: "Whoa, this melon-pan looks super delicious!",
                literal: "Whoa, this melon-pan very delicious-looks-right!",
                note: "い dropped (おいしい → おいしそう) = visual impression!",
              },
              {
                jp: "黒い雲が出てきたから、今にも雨が降りそうです。",
                markup: "{黒|くろ}い{雲|くも}が{出|で}てきたから、{今|いま}にも{雨|あめ}が{降|ふ}りそうです。",
                en: "Dark clouds have appeared, so it looks like it's about to rain any second.",
                literal: "Black clouds came-out-because, right-now-even rain fall-about-to-looks.",
                note: "Verb ます-stem + そう = 'looks about to happen!'",
              },
              {
                jp: "レオさんはとても楽しそうに日本語を勉強しています。",
                markup: "レオさんはとても{楽|たの}しそうに{日本語|にほんご}を{勉強|べんきょう}しています。",
                en: "Leo is studying Japanese looking like he's having a great time.",
                literal: "Leo-san very fun-looking-ly Japanese is-studying.",
                note: "そうに turns visual そう into a vivid adverb!",
              },
              {
                jp: "おいしそうなケーキを買ってきましたよ。",
                markup: "おいしそうなケーキを{買|か}ってきましたよ。",
                en: "I bought a delicious-looking cake and brought it back!",
                literal: "Delicious-looking-na cake bought-and-came.",
                note: "そうな modifies a noun directly!",
              },
            ],
          },
        ],
      },
      {
        id: "yosasou-and-nasasou",
        heading: "The Two Famous Visual Traps: いい → よさそう & ない → なさそう",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Memorize the **ONLY two irregulars** in visual `そうだ`—they show up constantly on both JLPT N4 and Tokyo streets:\n1. **`いい` (good)** does NOT become *isō* or *yosō*—it inserts **`さ`** and becomes **`よさそう`**! **`このカフェは雰囲気がよさそうですね`** ('This café looks like it has a good atmosphere!'), **`体に良さそうなスープ`** ('a healthy-looking soup').\n2. **`ない` (not exist / negative)** also inserts **`さ`** and becomes **`なさそう`**! **`今日は雨が降らなさそうです`** ('It doesn't look like it'll rain today'), **`あまり時間がなさそうだね`** ('Looks like there isn't much time!'), **`この店はあまりおいしくなさそう`** ('This shop doesn't look very delicious').",
              "Look how clean that single **`さ`** rule is: **`いい → よさそう`** and **`ない → なさそう`** (including every `-くない` negative い-adjective: `高くない` → **`高くなさそう`** 'doesn't look expensive'!). Once you nail that extra `さ`, you've dodged the #1 N4 exam trap!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Forget the Extra さ in よさそう and なさそう!",
            wrong: {
              jp: "この店はよそうです。今日はあまり寒くなそうです。",
              markup: "この{店|みせ}はよそうです。{今日|きょう}はあまり{寒|さむ}くなそうです。",
              literal: "Missing さ on irregular いい and ない before visual そう.",
            },
            right: {
              jp: "この店はよさそうです。今日はあまり寒くなさそうです。",
              markup: "この{店|みせ}はよさそうです。{今日|きょう}はあまり{寒|さむ}くなさそうです。",
              en: "This shop looks good. Today doesn't look very cold.",
            },
            explanation:
              "Before visual そうだ, both いい and ない (and all 〜くない adjectives) insert さ: よさそう, なさそう, 寒くなさそう.",
          },
        ],
      },
      {
        id: "hearsay-souda",
        heading: "Face 2: Hearsay ('I Heard That...') — Plain Form + そうだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now flip the coin to **Face #2 of `そうだ`**: **reporting information you HEARD or READ from someone else** (news, weather forecast, a friend's review)! Look at the unmistakable attachment fingerprint: **KEEP THE ENTIRE PLAIN FORM INTACT!**",
              "• **Verb (plain)**: **`明日は雨が降るそうです`** ('I heard it will rain tomorrow'), **`昨日、駅前に新しい店ができたそうです`** ('I heard a new shop opened by the station yesterday.')\n• **い-adjective (KEEP the `い`!)**: **`あの店のパンはとてもおいしいそうです`** ('I heard that shop's bread is super delicious!'), **`北海道はもう寒いそうです`** ('I heard Hokkaido is already cold.')\n• **な-adjective & Noun (KEEP `だ`!)**: **`あそこはとても静かだそうです`** ('I heard it's very quiet over there'), **`明日は休みだそうです`** ('I heard tomorrow is a holiday!').",
              "Put both faces side by side on ONE bread bun so they lock in forever:\n• **`おいしそうです`** (chopped `い`) = **'It LOOKS delicious!'** (your eyes!)\n• **`おいしいそうです`** (kept `い`) = **'I HEARD it's delicious!'** (your ears!)\n• **`雨が降りそうです`** (ます-stem) = **'It LOOKS LIKE it's about to rain!'** (looking at dark clouds!)\n• **`雨が降るそうです`** (dictionary form) = **'I HEARD it's going to rain!'** (watching the weather forecast!)\n*(Bonus: state your source with **`〜によると`** — 'according to ~': **`天気予報によると、明日は雨だそうです`** 'According to the weather forecast, it'll rain tomorrow!')*",
            ],
          },
          {
            type: "examples",
            title: "Face 2: Reporting News & Reviews (Plain Form + そうだ)",
            items: [
              {
                jp: "天気予報によると、明日は雪が降るそうです。",
                markup: "{天気予報|てんきよほう}によると、{明日|あした}は{雪|ゆき}が{降|ふ}るそうです。",
                en: "According to the weather forecast, it's going to snow tomorrow.",
                literal: "Weather-forecast-according-to, tomorrow snow falls-I-heard.",
              },
              {
                jp: "健司さんの話によると、あの映画はとてもおもしろいそうですよ。",
                markup: "{健司|けんじ}さんの{話|はなし}によると、あの{映画|えいが}はとてもおもしろいそうですよ。",
                en: "According to Kenji-san, that movie is really interesting!",
                literal: "Kenji-san's talk-according-to, that movie very interesting-I-heard.",
                note: "い stays intact (おもしろいそう) = hearsay!",
              },
              {
                jp: "佐藤さんは来月、京都へ引っ越すそうです。",
                markup: "{佐藤|さとう}さんは{来月|らいげつ}、{京都|きょうと}へ{引|ひ}っ{越|こ}すそうです。",
                en: "I heard Sato-san is moving to Kyoto next month.",
                literal: "Sato-san next-month Kyoto-to moves-I-heard.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Two Faces of そうだ — One-Second Visual Check",
            body: "• **CHOPPED stem + `そうだ`** = **Eyeballs ('looks like / about to')**: `おいしそう`, `降りそう`, `よさそう`, `なさそう` (takes `そうなN`, `そうにV`)\n• **FULL plain form + `そうだ`** = **Ears ('I heard that...')**: `おいしいそう`, `降るそう`, `静かだそう`, `休みだそう` (often with `〜によると`)",
          },
        ],
      },
      {
        id: "new-bakery-morning-scene",
        heading: "Testing Both Faces of そうだ at the New Kichijōji Bakery",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk past the brand-new bakery on Nakamichi-dōri with Leo and Mika—listening closely as one single `い` separates what Leo *sees* through the glass from what Mika *heard* from Kenji-san. Notice too how effortlessly `〜によると` ('according to ~') frames hearsay, while `そうな` and `そうに` paint vivid visual scenes.",
              "One more super-practical detail before you step inside the bakery: what happens when you want to **negate** visual `そうだ` ('doesn't look delicious / doesn't look like it'll rain')? For **い-adjectives**, swap `い` for `くなさそう` (`おいしくなさそう` — doesn't look tasty) or use `そうじゃない` (`おいしそうじゃない`). For **な-adjectives**, use `じゃなさそう` (`元気じゃなさそう` — doesn't look energetic) or `そうじゃない`. And for **verbs**, use **`そうにない`** (`雨は降りそうにない` — 'doesn't look likely to rain!'). Meanwhile, hearsay **`そうだ`** is almost never negated at the end—just negate the sentence *inside* before `そうだ`: **`明日は雨が降らないそうです`** ('I heard it won't rain tomorrow!'). Keeping both negatives straight makes your `そうだ` mastery 100% bulletproof! Whenever you pass a Tokyo bakery window, listen to a morning weather report, or watch dark clouds gather over Inokashira Park, pause for half a second to ask: *eyeballs (`おいしそう / 降りそう`) or ears (`おいしいそう / 降るそう`)?* That single split-second habit permanently eliminates one of JLPT N4's trickiest pitfalls and makes your everyday observations sound sharp, vivid, and effortlessly natural.",
            ],
          },
          {
            type: "scene",
            title: "Melon-Pan Through the Bakery Window",
            location: "New Kichijōji Bakery · Saturday Morning",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、ミカ、見て！あの焼きたてのメロンパン、すごくおいしそうだよ！",
                markup: "うわあ、ミカ、{見|み}て！あの{焼|や}きたてのメロンパン、すごくおいしそうだよ！",
                en: "Whoa, Mika, look! That freshly baked melon-pan looks super delicious!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！健司さんの話によると、ここのクロワッサンもすごくおいしいそうだよ。しかも値段もあまり高くなさそうだね！",
                markup:
                  "ほんとだ！{健司|けんじ}さんの{話|はなし}によると、ここのクロワッサンもすごくおいしいそうだよ。しかも{値段|ねだん}もあまり{高|たか}くなさそうだね！",
                en: "You're right! According to Kenji-san, the croissants here are supposedly super delicious too. Plus the prices don't look very expensive either!",
              },
              {
                speaker: "Leo",
                jp: "中のお客さん、みんなすごく幸せそうに食べてるよ！よし、入ってみよう！",
                markup:
                  "{中|なか}のお{客|きゃく}さん、みんなすごく{幸|しあわ}せそうに{食|た}べてるよ！よし、{入|はい}ってみよう！",
                en: "The customers inside are all eating looking super happy! Alright, let's try going in!",
              },
              {
                speaker: "Mika",
                jp: "あ、待って！空を見て。今にも雨が降りそうだから、先にテイクアウトにしてこはくへ急ごうか。",
                markup:
                  "あ、{待|ま}って！{空|そら}を{見|み}て。{今|いま}にも{雨|あめ}が{降|ふ}りそうだから、{先|さき}にテイクアウトにしてこはくへ{急|いそ}ごうか。",
                en: "Oh, wait! Look at the sky. It looks like it's about to rain any second, so shall we get takeout first and hurry to Kohaku?",
              },
            ],
            punchline:
              "Mika nailed おいしそう (looks), おいしいそう (heard), 高くなさそう (doesn't look), and 降りそう (about to rain) in thirty seconds flat.",
          },
          {
            type: "scene",
            title: "Taste-Testing at Kissaten Kohaku",
            location: "Kissaten Kohaku · Five Minutes Later",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おっ、いい香りのする袋を持っているね！新しいパン屋へ行ってきたのかい？",
                markup:
                  "おっ、いい{香|かお}りのする{袋|ふくろ}を{持|も}っているね！{新|あたら}しいパン{屋|や}へ{行|い}ってきたのかい？",
                en: "Ooh, you're carrying a great-smelling bag! Did you go to the new bakery?",
              },
              {
                speaker: "Leo",
                jp: "はい！すごくおいしそうなクロワッサンを買ってきました。天気予報によると、午後には雨がやむそうですよ。",
                markup:
                  "はい！すごくおいしそうなクロワッサンを{買|か}ってきました。{天気予報|てんきよほう}によると、{午後|ごご}には{雨|あめ}がやむそうですよ。",
                en: "Yes! We bought super delicious-looking croissants. According to the weather forecast, the rain is supposed to stop in the afternoon!",
              },
              {
                speaker: "Kenji-san",
                jp: "それはよさそうだね！じゃあ、コーヒーを淹れるから、みんなで食べようじゃないか。",
                markup: "それはよさそうだね！じゃあ、コーヒーを{淹|い}れるから、みんなで{食|た}べようじゃないか。",
                en: "That sounds great! Then I'll brew some coffee, so let's all eat together!",
              },
            ],
            punchline:
              "The croissants tasted every bit as amazing as they looked (`おいしそう`) and as Kenji-san had heard (`おいしいそう`)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "Stem + そうだ",
        reading: "〜そうだ",
        meaning: "looks like ~; looks about to ~ (visual)",
        note: "い-adj drops い; な-adj bare stem; verb ます-stem",
      },
      {
        word: "Plain + そうだ",
        reading: "〜そうだ",
        meaning: "I heard that ~ (hearsay)",
        note: "Keeps full plain form (おいしいそう, 雨だそう)",
      },
      {
        word: "よさそう / なさそう",
        reading: "よさそう / なさそう",
        meaning: "looks good / doesn't look like ~",
        note: "The two irregular さ-inserting visual forms",
      },
      {
        word: "〜そうな / 〜そうに",
        reading: "〜そうな / 〜そうに",
        meaning: "looking ~ [noun] / looking ~ly [verb]",
        note: "おいしそうなケーキ / 楽しそうに話す",
      },
      {
        word: "〜によると",
        reading: "〜によると",
        meaning: "according to [source]",
        note: "Pairs naturally with hearsay そうだ",
      },
      {
        word: "今にも",
        reading: "いまにも",
        meaning: "at any moment, any second now",
        note: "Pairs with Vます + そうだ: 今にも降りそう",
      },
      {
        word: "焼きたて",
        reading: "やきたて",
        meaning: "freshly baked",
        note: "Verb ます-stem + たて = freshly done!",
      },
      { word: "値段", reading: "ねだん", meaning: "price", note: "値段が高くなさそう = the price doesn't look high" },
      {
        word: "幸せそう (な)",
        reading: "しあわせそう",
        meaning: "happy-looking",
        note: "幸せそうに笑う = smile happily",
      },
      {
        word: "取れる",
        reading: "とれる",
        meaning: "to come off, fall off (a button)",
        note: "ボタンが取れそう = the button looks about to come off",
      },
    ],
    miniChecks: [
      {
        id: "l65-check-visual-vs-hearsay",
        prompt:
          "You see a slice of cheesecake in a café display case and want to say 'It LOOKS delicious!' Which is right?",
        choices: [
          "このチーズケーキはおいしいそうです！",
          "このチーズケーキはおいしそうです！",
          "このチーズケーキはおいしいだそうです！",
          "このチーズケーキはおいしくそうです！",
        ],
        answerIndex: 1,
        explanation: "Visual appearance drops the final い from い-adjectives: おいしそうです ('looks delicious').",
      },
      {
        id: "l65-check-hearsay",
        prompt: "You read in a guidebook that Kyoto is very crowded in November. How do you report that hearsay?",
        choices: [
          "十一月の京都はとても混みそうです。",
          "十一月の京都はとても混んでいるそうです。",
          "十一月の京都はとても混みだそうです。",
          "十一月の京都はとても混んでなさそうです。",
        ],
        answerIndex: 1,
        explanation: "Hearsay ('I heard/read that...') keeps the full plain form: 混んでいるそうです.",
      },
      {
        id: "l65-check-yosasou",
        prompt: "How do you say 'This hotel looks good (いい)' using visual そうだ?",
        choices: [
          "このホテルはいそうです。",
          "このホテルはよそうです。",
          "このホテルはよさそうです。",
          "このホテルはいいそうです。",
        ],
        answerIndex: 2,
        explanation:
          "Irregular いい inserts さ before visual そうだ → よさそうです (while いいそうです means 'I heard it's good').",
      },
      {
        id: "l65-check-imminent",
        prompt: "Look at Leo's overflowing coffee mug! How do you say 'It looks like it's about to spill (こぼれる)'?",
        choices: [
          "コーヒーがこぼれるそうです！",
          "コーヒーがこぼれそうです！",
          "コーヒーがこぼれたそうです！",
          "コーヒーがこぼれなさそうです！",
        ],
        answerIndex: 1,
        explanation: "'Looks about to happen any second' uses V(ます-stem) + そうです: こぼれそうです！",
      },
    ],
    takeaway:
      "One tiny letter separates eyeballs from rumors: chop the ending (おいしそう, 降りそう, plus irregular よさそう / なさそう) for visual impressions and imminent events (with そうなN and そうにV), and keep the FULL plain form intact (おいしいそう, 降るそう, 休みだそう, often paired with 〜によると) whenever you report hearsay—whether you are admiring fresh melon-pan through a bakery window, warning a friend about dark rain clouds, or passing along tomorrow's Tokyo weather forecast or a friend's latest café review.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare visual そうだ vs. hearsay そうだ",
        reason: "Train your eye to spot dropped stems vs. full plain forms instantly.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill verb ます-stems & adjective stems",
        reason: "Fast stem recall makes visual そうだ effortless in real conversation.",
      },
    ],
  },

  "seems-like-youda-mitai-rashii": {
    slug: "seems-like-youda-mitai-rashii",
    hook: {
      setting:
        "3:50 p.m. · Peeking out the window of Kissaten Kohaku at pedestrians shaking wet umbrellas, while a TV weather alert scrolls across the screen",
      text: "Leo looks outside, spots three people folding dripping umbrellas, and deduces from direct evidence right in front of his eyes: **`外は雨が降っているみたいだね`** ('It seems like it's raining outside!'). Two seconds later, Kenji-san glances at the TV news banner and says: **`週末、台風が来るらしいよ`** ('Apparently a typhoon is coming this weekend!'). Both **`ようだ / みたいだ`** and **`らしい`** translate into English as 'seems like / looks like'—yet Japanese splits them cleanly by **where your evidence came from**, AND lets **`ようだ / みたいだ`** double as vivid similes ('soft *like* cotton', 'swims *like* a fish') while **`らしい`** captures 'truly typical of X' ('so *like* Leo!')!",
    },
    sections: [
      {
        id: "deduction-youda-and-mitai",
        heading: "Direct-Evidence Deduction & Similes: ようだ vs. Spoken みたいだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with the happiest shortcut in N4: **`ようだ`** (polite: **`ようです`**) and **`みたいだ`** (polite: **`みたいです`**) mean the **EXACT same thing!** **`ようだ`** is slightly more formal and polished (great for writing, speeches, and polite office speech), while **`みたいだ`** is the **warm, everyday spoken twin** you will hear nonstop in Tokyo!",
              "They do TWO awesome jobs:\n1. **Deduction from direct sensory clues you observe yourself** (seeing wet umbrellas, hearing silence, tasting soup): **`外は雨が降っているみたいです`** ('It seems like it's raining outside [I see wet umbrellas!]'), **`風邪をひいたようです`** ('It seems I caught a cold [I feel chilly!]').\n2. **Vivid similes ('just like ~')**: **`まるで春のように暖かいです`** ('It's warm just like spring!'), **`天使みたいな笑顔`** ('a smile like an angel'), **`魚みたいに上手に泳ぎます`** ('She swims skillfully like a fish!').",
              "Watch the **ONE connection difference** between **`ようだ`** and **`みたいだ`**:\n• **`ようだ`** is a noun-like word, so nouns take **`のようだ`** (`雨のようだ`) and な-adjectives take **`なようだ`** (`静かなようだ`).\n• **`みたいだ`** attaches **DIRECTLY** with zero `の` or `な` (`雨みたいだ`, `静かみたいだ`, `降っているみたいだ`)—super fast and clean! Before a noun, use **`ような` / `みたいな`** (`猫みたいな性格` — 'a cat-like personality'); before a verb, use **`ように` / `みたいに`** (`プロみたいに上手` — 'skilled like a pro!').",
            ],
          },
          {
            type: "examples",
            title: "Deduction & Similes With ようだ and Spoken みたいだ",
            items: [
              {
                jp: "みんな傘をさしているから、外は雨が降っているみたいです。",
                markup: "みんな{傘|かさ}をさしているから、{外|そと}は{雨|あめ}が{降|ふ}っているみたいです。",
                en: "Everyone is holding up umbrellas, so it seems like it's raining outside.",
                literal: "Everyone umbrella holding-because, outside rain falling-seems.",
                note: "Direct visual clue → みたいだ / ようだ!",
              },
              {
                jp: "ここはまるで森の中のように静かですね。",
                markup: "ここはまるで{森|もり}の{中|なか}のように{静|しず}かですね。",
                en: "It's quiet here, just like being inside a forest!",
                literal: "Here just-like forest's inside's-like quietly is-right.",
                note: "まるで ('just like') pairs dramatically with ようだ / みたいだ for similes!",
              },
              {
                jp: "健司さんはコーヒーの博士みたいです。",
                markup: "{健司|けんじ}さんはコーヒーの{博士|はかせ}みたいです。",
                en: "Kenji-san is like a coffee professor!",
                literal: "Kenji-san coffee's doctor-like is.",
                note: "みたい attaches directly to nouns without の!",
              },
              {
                jp: "さっきから返事がないから、もう寝てしまったようです。",
                markup: "さっきから{返事|へんじ}がないから、もう{寝|ね}てしまったようです。",
                en: "There's been no reply for a while, so it seems he already fell asleep.",
                literal: "A-while-since reply doesn't-exist-because, already fell-asleep-seems.",
              },
            ],
          },
        ],
      },
      {
        id: "external-hearsay-and-typicality-rashii",
        heading: "External Info ('Apparently') & Typicality ('So Like X'): らしい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet **`らしい`** (which conjugates like a regular **い-adjective**: `らしいです`, `らしくない`)! Just like `ようだ / みたいだ`, **`らしい`** has TWO distinct, super-useful jobs—and knowing both makes your N4 reading and listening soar:",
              "1. **Objective conjecture from EXTERNAL info / rumors ('Apparently / I hear that...')**: You didn't witness it directly with your own eyes—you heard it from a friend, read it online, or saw a news alert! **`ニュースによると、週末に台風が来るらしいです`** ('According to the news, apparently a typhoon is coming this weekend'), **`あの新しいラーメン屋、すごくおいしいらしいよ！`** ('Apparently that new ramen shop is super delicious!'). Notice it attaches directly to **plain forms, dropping `だ`** (`雨らしい`, `休みらしい`, `来るらしい`).\n2. **`[Noun] + らしい` = 'Truly typical of / fitting for [Noun]'!**\n   • **`今日はやっと春らしい天気ですね`** ('Today finally feels like *real* spring weather!')\n   • **`忘れ物をするなんて、レオらしいね！`** ('Forgetting something—that's *so* Leo!')\n   • **`男らしい / 彼女らしい`** ('truly like her / in her signature style'; negative **`らしくない`** = 'not like you!': `元気がないね、レオらしくないよ` — 'You look down—that's not like you, Leo!').",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put の Before みたいだ — And Don't Put だ Before らしい!",
            wrong: {
              jp: "今日は春のみたいだ。明日は雨だらしい。",
              markup: "{今日|きょう}は{春|はる}のみたいだ。{明日|あした}は{雨|あめ}だらしい。",
              literal: "Extra の before みたいだ, and unwanted だ before らしい.",
            },
            right: {
              jp: "今日は春みたいだ（or 春のようだ）。明日は雨らしい。",
              markup: "{今日|きょう}は{春|はる}みたいだ（or {春|はる}のようだ）。{明日|あした}は{雨|あめ}らしい。",
              en: "Today is like spring. Apparently it's going to rain tomorrow.",
            },
            explanation:
              "ようだ takes の/な (春のようだ, 静かなようだ), while みたいだ and らしい attach directly to bare nouns & な-adj stems (春みたいだ, 雨らしい).",
          },
        ],
      },
      {
        id: "grand-comparison-sou-you-rashii",
        heading: "The Grand Showdown: そうだ vs. ようだ / みたいだ vs. らしい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Take a deep breath and admire how cleanly ALL FOUR N4 'looks/seems/heard' expressions line up in one crystal-clear table:\n• **Visual `〜そうだ` (chopped stem)**: Instant gut look (`おいしそう` — looks yummy; `降りそう` — about to rain).\n• **Hearsay `〜そうだ` (full plain)**: Direct neutral report of what a source said (`雨が降るそうです` — the forecast said it will rain).\n• **`〜ようだ / 〜みたいだ`**: Deduction from **your own direct sensory clues** (`濡れた傘が見える → 降っているみたいだ`), PLUS similes (`春みたいだ`).\n• **`〜らしい`**: Deduction from **external hearsay/rumors** (`友達に聞いた → おいしいらしい`), PLUS typicality (`春らしい` — truly spring-like!).",
              "Notice that **`春みたいだ`** ('like spring' — e.g., an unusually warm day in *January* that isn't actually spring!) vs. **`春らしい`** ('truly spring-like' — a gorgeous cherry-blossom day in *April* that IS spring!) is the ultimate party trick that proves you genuinely understand Japanese nuance!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "春みたいだ vs. 春らしい — Never Forget the Difference!",
            body: "• **January day that's unusually warm (NOT spring, just resembles it)**: `まるで春みたいだ！` / `春のようだ！`\n• **April day full of blossoms (IS spring, acting just like spring should)**: `やっと春らしい天気になったね！`",
          },
        ],
      },
      {
        id: "typhoon-alert-at-kohaku",
        heading: "Wet Umbrellas & Typhoon Alerts at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch Leo, Mika, and Kenji-san piece together the afternoon weather and a neighbor's rumor inside Kissaten Kohaku—showing `みたいだ`, `ようだ`, `らしい`, and `らしくない` in crystal-clear action.",
              "Notice one extra everyday gem that pops up constantly in natural Japanese conversation: **`〜みたいです`** is also one of the politest ways to **soften a delicate observation or mistake** so you don't sound blunt! Instead of accusing a friend directly with `鍵を忘れましたよ` ('You forgot your key!'), saying **`鍵を忘れたみたいですよ`** ('It seems like you forgot your key!') softens the landing with warm tact. Likewise, telling your boss **`少し計算が違うようです`** ('It seems the calculation is slightly off') sounds infinitely smoother than bluntly announcing `計算が間違っています!` ('Your math is wrong!').",
              "And remember our classic four-way mental map whenever you read or listen to Japanese: **`おいしそう`** (eyeballs right now), **`おいしいそう`** (direct hearsay report), **`雨みたい / 雨のよう`** (direct clues or simile), and **`雨らしい / 春らしい`** (external rumor or truly typical of X). Once those four sit cleanly in separate drawers, an entire huge chunk of JLPT N4 grammar suddenly clicks! Notice too how smoothly **`ようだ`**, **`みたいだ`**, and **`らしい`** fit inside polite conversations, casual friend banter, and Japanese novels alike—giving you the exact right nuance for every clue, simile, and rumor you encounter.",
            ],
          },
          {
            type: "scene",
            title: "Wet Umbrellas Outside, Typhoon News on TV",
            location: "Kissaten Kohaku · Window Seats",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、外を歩いている人がみんな傘をさしているよ。いつの間にか雨が降ってきたみたいだね。",
                markup:
                  "あ、{外|そと}を{歩|ある}いている{人|ひと}がみんな{傘|かさ}をさしているよ。いつの{間|ま}にか{雨|あめ}が{降|ふ}ってきたみたいだね。",
                en: "Oh, everyone walking outside is holding an umbrella. It seems like it started raining before we noticed!",
              },
              {
                speaker: "Kenji-san",
                jp: "テレビのニュースによると、週末は大きい台風が近づいてくるらしいよ。みんな気をつけないといけないね。",
                markup:
                  "テレビのニュースによると、{週末|しゅうまつ}は{大|おお}きい{台風|たいふう}が{近|ちか}づいてくるらしいよ。みんな{気|き}をつけないといけないね。",
                en: "According to the TV news, apparently a big typhoon is approaching this weekend. Everyone will have to be careful.",
              },
              {
                speaker: "Mika",
                jp: "えっ、本当？じゃあ日曜日のピクニックは延期になりそうだね……あ、でも十月なのに今日はまるで夏みたいに蒸し暑いね！",
                markup:
                  "えっ、{本当|ほんとう}？じゃあ{日曜日|にちようび}のピクニックは{延期|えんき}になりそうだね……あ、でも{十月|じゅうがつ}なのに{今日|きょう}はまるで{夏|なつ}みたいに{蒸|む}し{暑|あつ}いね！",
                en: "Wait, really? Then Sunday's picnic looks like it'll be postponed… Oh, even though it's October, today is muggy just like summer!",
              },
              {
                speaker: "Leo",
                jp: "うん、早く涼しくて秋らしい天気になってほしいなあ。",
                markup: "うん、{早|はや}く{涼|すず}しくて{秋|あき}らしい{天気|てんき}になってほしいなあ。",
                en: "Yeah, man, I hope it becomes cool, truly autumn-like weather soon.",
              },
            ],
            punchline:
              "Even Mochi stretched out flat like a furry rug (`絨毯みたいに`) on the cool wooden floorboards.",
          },
          {
            type: "scene",
            title: "Cheering Up a Sleepy Regular",
            location: "Kissaten Kohaku · Counter Seats",
            lines: [
              {
                speaker: "Mika",
                jp: "あれ、レオ、さっきから何度もあくびしてるね。なんだかすごく眠そうだね、昨日は遅かったの？",
                markup:
                  "あれ、レオ、さっきから{何度|なんど}もあくびしてるね。なんだかすごく{眠|ねむ}そうだね、{昨日|きのう}は{遅|おそ}かったの？",
                en: "Huh, Leo, you've been yawning over and over. You look somehow super sleepy—were you up late yesterday?",
              },
              {
                speaker: "Leo",
                jp: "うん、新しい小説がおもしろくて、二時まで読んじゃったんだ……",
                markup: "うん、{新|あたら}しい{小説|しょうせつ}がおもしろくて、{二時|にじ}まで{読|よ}んじゃったんだ……",
                en: "Yeah, my new novel was so good I ended up reading until 2:00…",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、本に夢中になるなんて、いかにもレオくんらしいね！今日は濃いめのコーヒーを淹れてあげよう。",
                markup:
                  "はは、{本|ほん}に{夢中|むちゅう}になるなんて、いかにもレオくんらしいね！{今日|きょう}は{濃|こ}いめのコーヒーを{淹|い}れてあげよう。",
                en: "Haha, getting totally absorbed in a book—that's so like you, Leo! Today I'll brew you an extra-strong coffee.",
              },
            ],
            punchline:
              "One strong cup of Kohaku blend brought Leo right back to life—with ようだ, みたいだ, and らしい firmly mastered.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ようだ (ような / ように)",
        reading: "〜ようだ",
        meaning: "seems like ~ (direct evidence); just like ~ (simile)",
        note: "More formal/written; takes の for nouns and な for な-adj",
      },
      {
        word: "〜みたいだ (みたいな / みたいに)",
        reading: "〜みたいだ",
        meaning: "seems like ~; just like ~ (conversational)",
        note: "Attaches directly to bare nouns & な-adj stems (no の/な!)",
      },
      {
        word: "〜らしい",
        reading: "〜らしい",
        meaning: "apparently ~ (external info); truly typical of [noun]",
        note: "Drops だ; negative らしくない = 'not like X'",
      },
      {
        word: "まるで",
        reading: "まるで",
        meaning: "just like, completely as if",
        note: "Pairs naturally with ようだ / みたいだ for vivid similes",
      },
      {
        word: "いつの間にか",
        reading: "いつのまにか",
        meaning: "before one knew it, without noticing",
        note: "Super useful everyday narrative adverb!",
      },
      {
        word: "延期",
        reading: "えんき",
        meaning: "postponement",
        note: "ピクニックが延期になる = the picnic gets postponed",
      },
      {
        word: "蒸し暑い",
        reading: "むしあつい",
        meaning: "humid and hot, muggy",
        note: "Classic Japanese summer/early-autumn weather word",
      },
      { word: "近づく", reading: "ちかづく", meaning: "to approach, draw near", note: "台風が近づいてくる" },
      {
        word: "夢中になる",
        reading: "むちゅうになる",
        meaning: "to be absorbed in, crazy about",
        note: "本に夢中になる = get totally absorbed in a book",
      },
      {
        word: "濃いめ",
        reading: "こいめ",
        meaning: "on the strong/rich side (coffee, flavor)",
        note: "Adjective stem + め = slightly on the ~ side",
      },
    ],
    miniChecks: [
      {
        id: "l66-check-mitai-evidence",
        prompt:
          "You walk into an empty dark café and see the chairs stacked on tables. Using direct visual evidence, how do you say 'It seems like they already closed' casually?",
        choices: [
          "もう閉まったみたいです。",
          "もう閉まりみたいです。",
          "もう閉まったのみたいです。",
          "もう閉まっただみたいです。",
        ],
        answerIndex: 0,
        explanation: "Direct sensory deduction uses plain form + みたいです (or ようです): 閉まったみたいです.",
      },
      {
        id: "l66-check-harurashii",
        prompt:
          "It is April and cherry blossoms are blooming in a warm breeze. How do you say 'It's truly spring-like weather'?",
        choices: [
          "やっと春らしい天気になりましたね！",
          "やっと春だらしい天気になりましたね！",
          "やっと春のみたい天気になりましたね！",
          "やっと春そう天気になりましたね！",
        ],
        answerIndex: 0,
        explanation: "[Noun] + らしい expresses 'truly typical of / fitting for [Noun]': 春らしい天気.",
      },
      {
        id: "l66-check-simile",
        prompt: "Which sentence correctly builds a simile: 'She sings like a professional (プロ)'?",
        choices: [
          "彼女はプロのように歌います。",
          "彼女はプロみたいな歌います。",
          "彼女はプロらしい歌います。",
          "彼女はプロそうに歌います。",
        ],
        answerIndex: 0,
        explanation: "Before a verb, similes use [Noun] のように (or casual [Noun] みたいに): プロのように歌います.",
      },
      {
        id: "l66-check-rashii-hearsay",
        prompt:
          "You heard from a friend that the new ramen shop is super popular. Which sentence expresses external hearsay naturally?",
        choices: [
          "あの新しいラーメン屋、すごく人気らしいよ。",
          "あの新しいラーメン屋、すごく人気だらしいよ。",
          "あの新しいラーメン屋、すごく人気のらしいよ。",
          "あの新しいラーメン屋、すごく人気らしいだ。",
        ],
        answerIndex: 0,
        explanation: "らしい attaches directly to bare nouns and な-adj stems (no だ, no の): 人気らしいよ.",
      },
    ],
    takeaway:
      "Match your 'seems like' expression to its source: use ようだ (formal, takes の/な) or spoken みたいだ (direct attachment) for direct sensory deductions and vivid similes (まるで〜みたい), and use らしい for external hearsay ('apparently') and genuine typicality (春らしい, レオらしい)—remembering that 春みたいだ compares something unusual to spring, whereas 春らしい praises spring acting just the way real spring should, and みたいだ even softens delicate workplace corrections gracefully—making ようだ, みたいだ, and らしい three of the most versatile, high-value nuance tools you will carry from JLPT N4 straight into real conversations, Japanese dramas, and everyday Tokyo reading, weather forecasts, and warm café conversations with friends across every season and unexpected afternoon rainstorm in Japan.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ようだ, みたいだ & らしい in text",
        reason: "See how attachment rules differ between のようだ, みたいだ, and らしい.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N4 weather & sensory vocabulary",
        reason: "Practice words like 蒸し暑い, 近づく, 延期, and 夢中.",
      },
    ],
  },

  "senses-noticing-and-garu": {
    slug: "senses-noticing-and-garu",
    hook: {
      setting:
        "8:02 a.m. · Half a block away from Kissaten Kohaku, where the unmistakable aroma of freshly roasted coffee drifts down the lane",
      text: "Even before Leo rounds the corner, his nose catches roasted Brazilian coffee (**`いいにおいがする！`**). Through the window, a new customer looks surprisingly young (**`若く見える`**), Mochi's tail twitches just as Leo *notices* his shoelace is untied (**`に気がつく`**), and outside in the crisp breeze, Leo's friend Sam is visibly shivering (**`寒がっている`** — because Sam is a classic *cold-sensitive person*, **`寒がり`**!). Today we unlock Japanese's vivid sensory and empathy toolkit: **`がする`**, **`に見える`**, **`に気がつく`**, and **`〜がる / 〜がり`**.",
    },
    sections: [
      {
        id: "sensory-ga-suru",
        heading: "Reporting Smells, Sounds, Tastes & Feelings: [Sense Noun] + がする",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, you say 'I smell coffee,' 'I hear a strange sound,' or 'This tastes sweet.' In Japanese, sensations don't get grabbed by you—they **drift in and happen on their own** using **`[Sensory Noun] + がする`** (`がします / がしました`)!",
              "Memorize the five superstar nouns that pair constantly with **`がする`**:\n• **`においがする`** (there is a smell/aroma — `いいにおいがする！` 'It smells great!', `コーヒーのにおいがする` 'I smell coffee!')\n• **`音がする (おとがする)`** (there is a sound/noise — `外から変な音がする` 'There's a weird sound coming from outside')\n• **`声がする (こえがする)`** (there is a voice — `隣の部屋から笑い声がする` 'I hear laughter from the next room')\n• **`味がする (あじがする)`** (it has a taste/flavor — `このケーキ、少しレモンの味がしますね` 'This cake tastes a little like lemon!')\n• **`気がする (きがする)`** (I have a hunch/feeling — **`今日はいいことがありそうな気がする！`** 'I have a hunch something good is going to happen today!' — huge everyday N4 gem!).",
              "Notice how clean and natural **`がする`** is: whenever something hits your nose, ears, tongue, or intuition, just name the sensation + **`がする`**!",
            ],
          },
          {
            type: "examples",
            title: "All Five Senses (Plus Hunches!) With がする",
            items: [
              {
                jp: "店の前から、焼き立てのパンのいいにおいがします。",
                markup: "{店|みせ}の{前|まえ}から、{焼|や}き{立|た}てのパンのいいにおいがします。",
                en: "A wonderful smell of freshly baked bread is drifting from in front of the shop.",
                literal: "Shop's front-from, fresh-baked bread's good smell happens.",
              },
              {
                jp: "このスープ、少し生姜の味がしますね。",
                markup: "このスープ、{少|すこ}し{生姜|しょうが}の{味|あじ}がしますね。",
                en: "This soup has a slight taste of ginger, doesn't it!",
                literal: "This soup, a-bit ginger's taste happens-right.",
              },
              {
                jp: "なんだか、どこかで会ったことがあるような気がします。",
                markup: "なんだか、どこかで{会|あ}ったことがあるような{気|き}がします。",
                en: "Somehow I have a feeling we've met somewhere before.",
                literal: "Somehow, somewhere-at met-experience-like feeling happens.",
                note: "〜気がする = 'I have a hunch / feel like ~'!",
              },
            ],
          },
        ],
      },
      {
        id: "looks-like-ni-mieru-and-notice",
        heading: "Visual Impressions (〜に見える) & Realizations (〜に気がつく)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Next, unlock two crisp perception verbs you will use almost daily:\n1. **`〜に見える (にみえる)`** ('looks like ~ / appears ~ to the eye'):\n   • **い-adjective**: drop `い`, add **`く見える`** → **`健司さんは実年齢よりずっと若く見えますね`** ('Kenji-san looks way younger than his real age!'), **`部屋が広く見える`** ('The room looks spacious!').\n   • **な-adjective & Noun**: add **`に見える`** → **`遠くから見ると、雲が猫に見えます`** ('Looking from far away, that cloud looks like a cat!'), **`彼は真面目に見えます`** ('He looks serious/diligent').\n2. **`〜に気がつく`** (or shorter **`〜に気づく`** — 'to notice / realize ~'):\n   • **`靴ひもがほどけているのに気がつきました`** ('I noticed that my shoelace was untied!')\n   • **`駅に着いてから、財布を忘れたことに気がついた！`** ('After arriving at the station, I realized I forgot my wallet!')\n   • Notice the particle! Both `気がつく` and `気づく` ALWAYS mark the thing you noticed with **`に`** (never `を`!).",
            ],
          },
          {
            type: "pitfall",
            title: "Mark What You Notice With に (Never を!) Before 気がつく / 気づく!",
            wrong: {
              jp: "間違いを気がつきました。",
              markup: "{間違|まちが}いを{気|き}がつきました。",
              literal: "Using を instead of target particle に with 気がつく.",
            },
            right: {
              jp: "間違いに気がつきました。",
              markup: "{間違|まちが}いに{気|き}がつきました。",
              en: "I noticed the mistake.",
            },
            explanation:
              "気がつく / 気づく ('notice/realize') always takes particle に: 間違いに気がつく, 忘れ物に気づく.",
          },
        ],
      },
      {
        id: "third-person-garu-and-gari",
        heading: "Reading Others' Feelings (〜がる) & Personality Traits (〜がり)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember Lesson 31's empathy rule (`〜たがる` for someone else's visible desire)? Now unlock the **full **`〜がる`** engine** for *any* internal feeling or physical sensation—cold, hot, scared, lonely, happy, embarrassed—when talking about a **third person**!",
              "Because you cannot directly feel someone else's goosebumps or loneliness, Japanese drops the final **`い`** from an い-adjective (or takes the bare stem of a な-adjective) and snaps on **`がる`** (usually in **`〜がっている`** — 'is showing signs of feeling ~'):\n• `寒い` (cold) → **`寒がっている`** ('He's acting cold / shivering')\n• `暑い` (hot) → **`暑がっている`** ('She's feeling hot / fanning herself')\n• `怖い` (scared) → **`怖がっている`** ('He's acting scared')\n• `寂しい` (lonely) → **`寂しがっている`** ('She seems lonely')\n• `うれしい` (happy) → **`うれしがっている`** ('He looks thrilled!')\n• `ほしい` (want) → **`ほしがっている`** ('She visibly wants it!' — Note: takes **`を`**, e.g. `新しいカメラをほしがっています`!).",
              "And here is a super-cute bonus word builder: turn **`がる`** into its `ます`-stem **`がり`**, and it becomes a **personality noun** for someone who is *extra sensitive* to that feeling!\n• **`寒がり`** ('a person who gets cold easily')\n• **`暑がり`** ('a person who gets hot easily')\n• **`怖がり`** ('a scaredy-cat!')\n• **`恥ずかしがり屋`** ('a shy person!').",
            ],
          },
          {
            type: "examples",
            title: "Externalizing Feelings With 〜がる & Personality 〜がり",
            items: [
              {
                jp: "サムは寒がりだから、十月でもう厚いコートを着ています。",
                markup: "サムは{寒|さむ}がりだから、{十月|じゅうがつ}でもう{厚|あつ}いコートを{着|き}ています。",
                en: "Sam gets cold easily, so even in October he's already wearing a thick coat.",
                literal: "Sam cold-sensitive-person-because, October-in already thick coat wearing.",
              },
              {
                jp: "もちは掃除機の音をとても怖がっています。",
                markup: "もちは{掃除機|そうじき}の{音|おと}をとても{怖|こわ}がっています。",
                en: "Mochi is acting super scared of the vacuum cleaner's noise.",
                literal: "Mochi vacuum's sound (object) very scared-acting.",
                note: "Notice that 〜がる turns the adjective into a transitive verb taking を!",
              },
              {
                jp: "ミカさんはその新しい小説をずっとほしがっていましたよ。",
                markup: "ミカさんはその{新|あたら}しい{小説|しょうせつ}をずっとほしがっていましたよ。",
                en: "Mika had been wanting that new novel for a long time!",
                literal: "Mika-san that new novel continuously wanting-was.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Your Four-Piece Sensory & Empathy Kit",
            body: "• **Sensations & hunches**: `いいにおいがする`, `変な音がする`, `〜気がする`\n• **Visual impression**: `い-adj く見える` (`若く見える`) / `な-adj・N に見える` (`猫に見える`)\n• **Noticing**: `[Thing] に気がつく / 気づく`\n• **Others' feelings / traits**: `寒がっている` (acting cold; takes `を`) / `寒がり` (gets cold easily)",
          },
        ],
      },
      {
        id: "coffee-aroma-and-chilly-morning",
        heading: "Freshly Roasted Beans & One Very Cold-Sensitive Visitor",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk down the quiet morning alley toward Kissaten Kohaku with Leo and Mika—watching `いいにおいがする`, `若く見える`, `に気がつく`, and `寒がっている / 寒がり` bring every sensory detail of the morning to life.",
              "Before you round the corner, catch two extra real-life details that will make your sensory Japanese sparkle! First, notice that **`におい`** is neutral—in kanji, **`匂い`** usually marks a pleasant aroma (`いいにおい`, `花のにおい`), while **`臭い`** marks an unpleasant odor (`変なにおい`, `焦げたにおい` 'burnt smell')—yet in everyday speech both are simply pronounced `におい` and paired with **`がする`**! Second, remember that **`〜がる`** (`寒がる`, `怖がる`, `うれしがる`, `ほしがる`) turns an internal adjective into an active **Godan `る` verb**—which is why you can conjugate it into `寒がっていた` ('was acting cold'), `怖がらないで` ('don't be scared!'), and mark its target with **`を`** (`掃除機の音を怖がっている`).",
              "And don't underestimate the power of **`〜気がする`** ('I have a hunch / feel like ~')! Whether saying **`今日はうまくいきそうな気がする`** ('I have a feeling today will go well!') or **`どこかで会った気がする`** ('I feel like we've met somewhere'), `気がする` is one of the warmest, most natural conversation bridges in all of Japanese. Together, **`がする`** for incoming sensations, **`く見える / に見える`** for visual impressions, **`に気がつく`** for sudden realizations, and **`〜がる / 〜がり`** for reading other people's feelings and quirks give your Japanese real five-sense richness—turning plain descriptions into vivid stories you can practically smell, hear, and feel right alongside Leo and Mika!",
            ],
          },
          {
            type: "scene",
            title: "Following the Coffee Aroma Down the Alley",
            location: "Side Street Outside Kissaten Kohaku · 8:05 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "わあ、もうこの辺りからコーヒーのいいにおいがするよ！健司さん、今朝は豆を焙煎しているのかな。",
                markup:
                  "わあ、もうこの{辺|あた}りからコーヒーのいいにおいがするよ！{健司|けんじ}さん、{今朝|けさ}は{豆|まめ}を{焙煎|ばいせん}しているのかな。",
                en: "Whoa, you can already smell amazing coffee from around here! I wonder if Kenji-san is roasting beans this morning.",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！あ、レオ、靴ひもがほどけているのに気がついてる？転ぶよ！",
                markup: "ほんとだ！あ、レオ、{靴|くつ}ひもがほどけているのに{気|き}がついてる？{転|ころ}ぶよ！",
                en: "You're right! Oh, Leo, do you notice your shoelace is untied? You're gonna trip!",
              },
              {
                speaker: "Leo",
                jp: "うわっ、全然気がつかなかった！教えてくれてありがとう。あ、今朝はちょっと涼しいね。僕、暑がりだからこのぐらいがちょうどいいや。",
                markup:
                  "うわっ、{全然|ぜんぜん}{気|き}がつかなかった！{教|おし}えてくれてありがとう。あ、{今朝|けさ}はちょっと{涼|すず}しいね。{僕|ぼく}、{暑|あつ}がりだからこのぐらいがちょうどいいや。",
                en: "Whoa, I didn't notice at all! Thanks for telling me. Oh, it's a bit cool this morning. I get hot easily, so this temperature is just right for me.",
              },
              {
                speaker: "Mika",
                jp: "私は寒がりだから、もうカーディガンを着てきたよ！あ、あそこで白い犬がブルブル震えて寒がっているね。",
                markup:
                  "{私|わたし}は{寒|さむ}がりだから、もうカーディガンを{着|き}てきたよ！あ、あそこで{白|しろ}い{犬|いぬ}がブルブル{震|ふる}えて{寒|さむ}がっているね。",
                en: "I get cold easily, so I already wore a cardigan! Oh, over there a little white dog is shivering and acting cold.",
              },
            ],
            punchline:
              "Two seconds later the café door chimed open—and warm roasted coffee air wrapped around them like a blanket.",
          },
          {
            type: "scene",
            title: "A Surprising Compliment for Kenji-san",
            location: "Kissaten Kohaku · Morning Counter",
            lines: [
              {
                speaker: "Leo",
                jp: "おはようございます！この新しいエプロン、すごく似合っていますね。いつもより若く見えますよ！",
                markup:
                  "おはようございます！この{新|あたら}しいエプロン、すごく{似合|にあ}っていますね。いつもより{若|わか}く{見|み}えますよ！",
                en: "Good morning! That new apron suits you so well! You look even younger than usual!",
              },
              {
                speaker: "Kenji-san",
                jp: "ははは、朝からうまいことを言うね！なんだか今日はいい一日になりそうな気がするよ。",
                markup:
                  "ははは、{朝|あさ}からうまいことを{言|い}うね！なんだか{今日|きょう}はいい{一日|いちにち}になりそうな{気|き}がするよ。",
                en: "Hahaha, you sure know how to say nice things in the morning! Somehow I have a feeling today's going to be a great day.",
              },
              {
                speaker: "Mika",
                jp: "あ、もちも新入りのおもちゃをすごくうれしがって遊んでる！",
                markup: "あ、もちも{新入|しんい}りのおもちゃをすごくうれしがって{遊|あそ}んでる！",
                en: "Oh, Mochi is playing with her brand-new toy looking super thrilled too!",
              },
            ],
            punchline:
              "Roasted coffee aroma, a thrilled calico cat, and four brand-new sensory tools—not a bad way to start a Tuesday.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "においがする / 音がする",
        reading: "においがする / おとがする",
        meaning: "there is a smell / there is a sound",
        note: "Also 声がする (voice), 味がする (taste)",
      },
      {
        word: "〜気がする",
        reading: "〜きがする",
        meaning: "to have a hunch / feel like ~",
        note: "いいことがありそうな気がする",
      },
      {
        word: "〜に見える / 〜く見える",
        reading: "〜にみえる / 〜くみえる",
        meaning: "looks like ~, appears ~",
        note: "い-adj く見える (若く見える); N/な-adj に見える (猫に見える)",
      },
      {
        word: "〜に気がつく (気づく)",
        reading: "〜にきがつく",
        meaning: "to notice, realize ~",
        note: "Always marks the noticed thing with に (never を!)",
      },
      {
        word: "〜がる (〜がっている)",
        reading: "〜がる",
        meaning: "show signs of feeling ~ (3rd person)",
        note: "Turns internal adjectives into transitive verbs taking を",
      },
      {
        word: "寒がり / 暑がり / 怖がり",
        reading: "さむがり / あつがり / こわがり",
        meaning: "cold-sensitive / heat-sensitive / scaredy-cat",
        note: "Handy personality nouns built from 〜がる!",
      },
      { word: "靴ひも", reading: "くつひも", meaning: "shoelace", note: "靴ひもがほどけている = shoelace is untied" },
      { word: "転ぶ", reading: "ころぶ", meaning: "to trip and fall over", note: "Godan ぶ → 転んで / 転んだ" },
      { word: "掃除機", reading: "そうじき", meaning: "vacuum cleaner", note: "Mochi's #1 sworn enemy" },
      {
        word: "似合う",
        reading: "にあう",
        meaning: "to suit, look good on someone",
        note: "その色、すごく似合ってるよ！",
      },
    ],
    miniChecks: [
      {
        id: "l67-check-gasuru",
        prompt:
          "You walk into the kitchen and catch the delicious aroma of curry. How do you say 'It smells like curry!'?",
        choices: [
          "カレーのにおいをします！",
          "カレーのにおいがします！",
          "カレーのにおいにします！",
          "カレーのにおいでします！",
        ],
        answerIndex: 1,
        explanation: "Sensations (smell, sound, voice, taste, hunch) always use がする: カレーのにおいがします！",
      },
      {
        id: "l67-check-nimieru",
        prompt: "How do you say 'With white walls, the room looks spacious (広い)'?",
        choices: [
          "白い壁だと、部屋が広い見えます。",
          "白い壁だと、部屋が広いに見えます。",
          "白い壁だと、部屋が広く見えます。",
          "白い壁だと、部屋が広そう見えます。",
        ],
        answerIndex: 2,
        explanation:
          "い-adjectives change final い to く before 見える: 広く見えます (while nouns & な-adjectives take に見える).",
      },
      {
        id: "l67-check-kigatsuku",
        prompt: "Choose the right particle: 駅に着いてから、傘を忘れたこと ___ 気がつきました。",
        choices: ["を", "に", "で", "へ"],
        answerIndex: 1,
        explanation: "気がつく / 気づく ALWAYS marks what you notice or realize with に.",
      },
      {
        id: "l67-check-garu",
        prompt:
          "Your friend's little brother is visibly thrilled about his new bike. How do you describe his visible happiness using うれしい?",
        choices: [
          "弟はすごくうれしいしています。",
          "弟はすごくうれしがっています。",
          "弟はすごくうれしがりです。",
          "弟はすごくうれしに見えます。",
        ],
        answerIndex: 1,
        explanation:
          "Drop final い from い-adjectives and attach 〜がっている for a third person's visible feeling: うれしがっています.",
      },
    ],
    takeaway:
      "Bring Japanese sensory storytelling alive: report smells, sounds, tastes, and hunches with 〜がする (いいにおいがする, 〜気がする), describe visual appearances with 〜く見える / 〜に見える, mark realizations with 〜に気がつく, and externalize others' visible feelings with 〜がっている (plus fun personality traits like 寒がり and 暑がり!)—and remember that 〜がる turns internal adjectives into active Godan verbs taking を, while 〜に気がつく always marks your realization with に rather than を, giving every daily story vivid five-sense life—from roasted coffee drifting down a quiet Kichijōji alley to spotting an untied shoelace or laughing affectionately with a cold-sensitive friend over morning pour-over coffee—while keeping 〜気がする ready whenever intuition strikes in everyday Tokyo conversations, mysteries, and heartfelt stories with friends—because once your Japanese engages all five senses and reads other people's subtle cues, every conversation feels alive, empathetic, and unmistakably real every single day.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect がする, に見える & 〜がる in real text",
        reason: "See how sensory verbs and third-person feelings frame everyday narratives.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Explore sensory & personality vocabulary",
        reason: "Check readings for におい, 寒がり, 暑がり, 似合う, and 転ぶ.",
      },
    ],
  },

  "stacking-reasons-shi-toka": {
    slug: "stacking-reasons-shi-toka",
    hook: {
      setting:
        "3:10 p.m. · Trying to convince Mika to check out a newly opened second-hand bookshop-café on the far side of Kichijōji",
      text: "Leo is in full persuasion mode: 'It's close to the station, **and** it's quiet, **and besides**, they serve great coffee!' How do you stack multiple reasons smoothly in Japanese without repeating `から` three times like a broken record? Meet **`〜し`** (and its energetic sentence-starter buddy **`それに`** — 'and besides!'). Pair them with casual sample lists **`〜とか〜とか`**, formal alternatives **`または`**, and Tokyo's single breeziest suggestion word—**`[Noun] でも`** ('coffee *or something*?')—and your persuasion and small talk immediately sound effortlessly native.",
    },
    sections: [
      {
        id: "stacking-reasons-shi-and-soreni",
        heading: "Stacking Multiple Reasons Smoothly: 〜し & それに ('And Besides!')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you have **two or more reasons** pointing to the same conclusion (why you love a café, why you're tired, why you're buying a jacket), **`〜し`** is your smooth, persuasive best friend!",
              "Attach **`し`** to **plain forms** (or polite forms in extra-polite speech—and keep **`だ`** on nouns & な-adjectives in plain form: `静かだし`, `休みだし`!):\n• **`この店は駅から近いし、静かだし、コーヒーもおいしいですよ！`** ('This shop is close to the station, AND it's quiet, AND the coffee is delicious too!')\n• **`昨日は仕事も忙しかったし、電車も遅れたし、本当に疲れました`** ('Yesterday work was busy, AND the train was delayed too, so I'm seriously exhausted.')\n• **Notice the secret bonus particle **`も`**!** Speakers LOVE pairing `し` with **`も`** ('also') to pile up the evidence (`安いし、味もいいし…` / `頭も痛いし、熱もあるし…`).",
              "And when you finish one sentence (`。`) and want to add an extra cherry-on-top reason in the next sentence, start with **`それに`** ('and besides / moreover / on top of that!'): **`このアパートは駅に近いです。それに、家賃も安いです！`** ('This apartment is close to the station. And besides, the rent is cheap too!'). Notice that **`それに`** ALWAYS adds another point in the **same direction** (good + good, or bad + bad)—never a contrast!",
            ],
          },
          {
            type: "examples",
            title: "Piling Up Persuasive Points With 〜し & それに",
            items: [
              {
                jp: "吉祥寺は公園もあるし、買い物も便利だし、本当に住みやすいです。",
                markup:
                  "{吉祥寺|きちじょうじ}は{公園|こうえん}もあるし、{買|か}い{物|もの}も{便利|べんり}だし、{本当|ほんとう}に{住|す}みやすいです。",
                en: "Kichijōji has a park, shopping is convenient too, and it's truly livable.",
                literal: "Kichijōji park-also exists-and, shopping-also convenient-is-and, truly livable is.",
                note: "Keep だ after な-adjectives and nouns before し (便利だし).",
              },
              {
                jp: "今日は天気もいいし、公園で昼ご飯を食べませんか。",
                markup:
                  "{今日|きょう}は{天気|てんき}もいいし、{公園|こうえん}で{昼|ひる}ご{飯|はん}を{食|た}べませんか。",
                en: "The weather is nice today too, so won't we eat lunch in the park?",
                literal: "Today weather-also good-and, park-at lunch eat-won't-we?",
                note: "Even a single し softly implies 'this (among other good reasons)!'",
              },
              {
                jp: "あの本屋は種類が多いです。それに、中でコーヒーも飲めますよ。",
                markup:
                  "あの{本屋|ほんや}は{種類|しゅるい}が{多|おお}いです。それに、{中|なか}でコーヒーも{飲|の}めますよ。",
                en: "That bookstore has a huge selection. And besides, you can even drink coffee inside!",
                literal: "That bookstore variety many is. Besides, inside-at coffee-also can-drink.",
              },
            ],
          },
        ],
      },
      {
        id: "casual-examples-toka-nado-matawa",
        heading: "Casual Examples (〜とか〜とか / 〜など) & Formal 'Or' (または)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 23 you learned `や (〜など)` for open-ended noun lists (`りんごやバナナなど`). Now meet its **breezy, all-purpose spoken cousin**: **`〜とか〜とか`** ('things like A and B')!",
              "Why do native speakers adore **`とか`** in everyday speech? Because unlike `や` (which ONLY connects nouns!), **`とか` works for BOTH nouns AND plain verbs!**\n• **Nouns**: `週末はカフェとか本屋とかに行きます` ('On weekends I go to places like cafés and bookstores.')\n• **Verbs**: `休みの日は映画を見るとか、料理を作るとかしています` ('On my days off I do things like watch movies and cook.')\n• Even a single **`とか`** softly means 'or something like that' (`ラーメンとかどう？` — 'How about ramen or something?'). Keep **`や〜など`** for essays, business emails, and formal speech, and enjoy **`〜とか`** in relaxed daily chat!",
              "And meet one crisp written/formal connector you'll spot on every Japanese form, menu notice, and exam instruction: **`または`** ('or / alternatively' — the formal twin of spoken `か`!). **`ペンまたは鉛筆で書いてください`** ('Please write in pen or pencil'), **`現金またはカードでお支払いいただけます`** ('You may pay by cash or card').",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use それに for Contrasts (Save でも / しかし for Opposite Directions!)",
            wrong: {
              jp: "この店は安いです。それに、あまりおいしくないです。",
              markup: "この{店|みせ}は{安|やす}いです。それに、あまりおいしくないです。",
              literal: "Mixing a positive point ('cheap') with a negative point ('not tasty') using それに.",
            },
            right: {
              jp: "この店は安いです。でも、あまりおいしくないです。（or 安いです。それに、おいしいです！）",
              markup:
                "この{店|みせ}は{安|やす}いです。でも、あまりおいしくないです。（or {安|やす}いです。それに、おいしいです！）",
              en: "This shop is cheap. However, it's not very tasty. (Or: It's cheap. And besides, it's delicious!)",
            },
            explanation:
              "それに strictly stacks points moving in the SAME direction (positive + positive, or negative + negative). Use でも or しかし when flipping direction.",
          },
        ],
      },
      {
        id: "casual-suggestion-demo",
        heading: "Tokyo's Friendliest Invitation Word: [Noun] + でも ('...Or Something?')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, tuck the single warmest, most zero-pressure invitation trick in Japan into your pocket: **`[Noun] + でも`** ('[Noun] *or something*!')!",
              "Compare:\n• `コーヒーを飲みませんか` ('Won't you drink coffee?' — perfectly polite, a tiny bit specific!)\n• **`コーヒーでも飲みませんか`** ('Won't you grab coffee *or something*?' — relaxed, warm, zero pressure! If they'd rather have tea or juice, `でも` leaves the door wide open!).",
              "Look at how **`でも`** softens practically every everyday hangout invite:\n• **`今度、映画でも見に行こうよ！`** ('Let's go see a movie *or something* sometime!')\n• **`ちょっとお茶でもしませんか`** ('Shall we grab tea *or something* for a bit?')\n• **`暇なとき、ゲームでもしようか`** ('When we're free, shall we play a game *or something*?')\nNotice that **`でも`** replaces `を` and `が` cleanly (`コーヒーでも飲む`, never `コーヒーをでも飲む`!)—and immediately makes your invitations sound genuinely Japanese!",
            ],
          },
          {
            type: "examples",
            title: "Casual Lists (とか), Formal Choices (または) & Breezy Invites (でも)",
            items: [
              {
                jp: "仕事が終わったら、軽くご飯でも食べに行きませんか。",
                markup: "{仕事|しごと}が{終|お}わったら、{軽|かる}くご{飯|はん}でも{食|た}べに{行|い}きませんか。",
                en: "Once work finishes, won't you go grab a light bite or something?",
                literal: "Work finishes-once, lightly meal-or-something eat-to go-won't-you?",
              },
              {
                jp: "旅行先では、温泉に入るとか、名物を食べるとかしたいなあ。",
                markup:
                  "{旅行先|りょこうさき}では、{温泉|おんせん}に{入|はい}るとか、{名物|めいぶつ}を{食|た}べるとかしたいなあ。",
                en: "At our travel destination, I want to do things like soak in hot springs and eat local specialties!",
                literal: "Destination-at, hot-spring enter-toka, specialty eat-toka want-sigh.",
              },
              {
                jp: "お申し込みは、電話またはウェブサイトからお願いします。",
                markup: "お{申|もう}し{込|こ}みは、{電話|でんわ}またはウェブサイトからお{願|ねが}いします。",
                en: "Please apply by telephone or via the website.",
                literal: "Application as-for, phone or website-from please.",
                note: "Formal または shines on official notices, forms, and announcements!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Persuasion & Listing Toolkit",
            body: "• **Stack reasons**: `〜し、〜し` (keep `だ` on nouns/な-adj) + sentence-starter **`それに`** ('and besides')\n• **Casual samples**: `〜とか〜とか` (works for BOTH nouns & verbs!) / formal `〜や〜など`\n• **Formal 'or'**: `A または B`\n• **Zero-pressure invite**: `[Noun] でも` (`お茶でも飲みませんか` — 'tea or something?')",
          },
        ],
      },
      {
        id: "persuading-mika-bookshop",
        heading: "Convincing Mika to Visit the New Bookshop-Café",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch Leo deploy `〜し`, `それに`, `〜とか〜とか`, and `[Noun] でも` with unstoppable charm to lure Mika across Kichijōji on a sunny Saturday afternoon.",
              "Pay special attention to one subtle, super-natural habit in spoken Japanese: you don't even have to state the final conclusion after **`〜し`** when context already makes it obvious! If a friend asks 'Why didn't you buy that coat?' and you sigh, **`ちょっと高かったし、色もあまり好きじゃなかったし……`** ('It was a bit pricey, and I didn't really like the color either…'), trailing off right on `し` sounds 100% authentic and polite. Likewise, combining **`[Noun] でも`** with `〜ませんか` (`お茶でも飲みませんか`) or `〜ようか` (`映画でも見ようか`) takes all the stiffness out of inviting someone out—making you sound like a warm, relaxed friend rather than a formal calendar app! Keep **`〜し`** and **`それに`** handy for piling up good reasons, **`〜とか〜とか`** for breezy examples of nouns or actions, **`または`** for crisp formal choices on forms and signs, and **`[Noun] でも`** for effortless everyday invitations—and watch how naturally your conversations in Tokyo start flowing.",
            ],
          },
          {
            type: "scene",
            title: "Leo's Five-Star Bookshop Pitch",
            location: "Kichijōji South Exit · Saturday Afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "ねえミカ、このあと新しくできた古本屋カフェに行ってみない？",
                markup: "ねえミカ、このあと{新|あたら}しくできた{古本屋|ふるほんや}カフェに{行|い}ってみない？",
                en: "Hey Mika, want to try going to the newly opened used-bookshop café after this?",
              },
              {
                speaker: "Mika",
                jp: "んー、ちょっと駅から遠くない？今日は少し歩き疲れたかも。",
                markup:
                  "んー、ちょっと{駅|えき}から{遠|とお}くない？{今日|きょう}は{少|すこ}し{歩|ある}き{疲|つか}れたかも。",
                en: "Hmm, isn't it a bit far from the station? I might be a little tired from walking today.",
              },
              {
                speaker: "Leo",
                jp: "いや、歩いて六分ぐらいで近いし、中もすごく静かだし、ソファ席もあるんだよ！それに、おいしいプリンとかチーズケーキとかもあるらしいよ！",
                markup:
                  "いや、{歩|ある}いて{六分|ろっぷん}ぐらいで{近|ちか}いし、{中|なか}もすごく{静|しず}かだし、ソファ{席|せき}もあるんだよ！それに、おいしいプリンとかチーズケーキとかもあるらしいよ！",
                en: "No, it's close—like a six-minute walk—and it's super quiet inside, AND they have sofa seats! Plus, apparently they have delicious pudding and cheesecake and stuff too!",
              },
              {
                speaker: "Mika",
                jp: "えっ、ソファ席とチーズケーキ！？それは行くしかないね！じゃあ、そこで冷たい紅茶でも飲みながらゆっくりしよう！",
                markup:
                  "えっ、ソファ{席|せき}とチーズケーキ！？それは{行|い}くしかないね！じゃあ、そこで{冷|つめ}たい{紅茶|こうちゃ}でも{飲|の}みながらゆっくりしよう！",
                en: "Wait, sofa seats AND cheesecake?! Then we have no choice but to go! Let's relax there while drinking iced tea or something!",
              },
            ],
            punchline: "Three stacked し reasons + one それに cheesecake bonus = 100% persuasion success rate.",
          },
          {
            type: "scene",
            title: "Reading the Bookshop Membership Card",
            location: "Used-Bookshop Café · Register Counter",
            lines: [
              {
                speaker: "Clerk",
                jp: "いらっしゃいませ。ポイントカードはお作りになりますか。紙のカード、またはスマホのアプリで登録できますよ。",
                markup:
                  "いらっしゃいませ。ポイントカードはお{作|つく}りになりますか。{紙|かみ}のカード、またはスマホのアプリで{登録|とうろく}できますよ。",
                en: "Welcome. Would you like to make a point card? You can register with a paper card or our smartphone app.",
              },
              {
                speaker: "Leo",
                jp: "わあ、アプリでお願いします！ここ、本もたくさんあるし、居心地もいいし、また絶対来ます！",
                markup:
                  "わあ、アプリでお{願|ねが}いします！ここ、{本|ほん}もたくさんあるし、{居心地|いごこち}もいいし、また{絶対|ぜったい}{来|く}ます！",
                en: "Whoa, the app please! This place has tons of books and it's super cozy—I'll definitely come again!",
              },
              {
                speaker: "Mika",
                jp: "ねっ、次は健司さんとか佐藤さんとかも誘って来ようよ！",
                markup: "ねっ、{次|つぎ}は{健司|けんじ}さんとか{佐藤|さとう}さんとかも{誘|さそ}って{来|く}ようよ！",
                en: "Right! Next time let's invite Kenji-san and Sato-san and stuff to come too!",
              },
            ],
            punchline:
              "Two hours later, they left with three vintage novels, two slices of cheesecake eaten, and a brand-new favorite Saturday hideout.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜し",
        reading: "〜し",
        meaning: "and ~, and furthermore ~ (stacking reasons)",
        note: "Keep だ on nouns & な-adj in plain form (便利だし)",
      },
      {
        word: "それに",
        reading: "それに",
        meaning: "besides, moreover, on top of that",
        note: "Adds another point in the SAME positive/negative direction",
      },
      {
        word: "〜とか〜とか",
        reading: "〜とか〜とか",
        meaning: "things like ~ and ~ (casual)",
        note: "Works with both nouns and plain verbs!",
      },
      {
        word: "または",
        reading: "または",
        meaning: "or, alternatively (formal / written)",
        note: "Seen on forms, instructions, and polite announcements",
      },
      {
        word: "[Noun] でも",
        reading: "〜でも",
        meaning: "~ or something (casual suggestion)",
        note: "お茶でも飲みませんか = Shall we grab tea or something?",
      },
      { word: "古本屋", reading: "ふるほんや", meaning: "second-hand bookstore", note: "古 (old) + 本屋 (bookstore)" },
      { word: "種類", reading: "しゅるい", meaning: "kind, variety, selection", note: "種類が多い = huge variety" },
      {
        word: "居心地がいい",
        reading: "いごこちがいい",
        meaning: "cozy, comfortable (atmosphere)",
        note: "Ultimate compliment for a Japanese café!",
      },
      { word: "登録する", reading: "とうろくする", meaning: "to register, sign up", note: "アプリで登録する" },
      { word: "家賃", reading: "やちん", meaning: "monthly rent", note: "家賃が安い = rent is cheap" },
    ],
    miniChecks: [
      {
        id: "l68-check-shi",
        prompt: "Which sentence correctly stacks two reasons using 〜し with な-adjective 静か ('quiet')?",
        choices: [
          "このカフェは静かし、コーヒーもおいしいです。",
          "このカフェは静かだし、コーヒーもおいしいです。",
          "このカフェは静かなし、コーヒーもおいしいです。",
          "このカフェは静かのでし、コーヒーもおいしいです。",
        ],
        answerIndex: 1,
        explanation: "In plain form before し, nouns and な-adjectives keep だ: 静かだし (or polite 静かですし).",
      },
      {
        id: "l68-check-soreni",
        prompt:
          "Fill in the blank: この仕事はおもしろいです。___、給料もいいです！ ('This job is interesting. Besides, the pay is good too!')",
        choices: ["でも", "しかし", "それに", "または"],
        answerIndex: 2,
        explanation: "それに ('and besides / moreover') stacks an additional point in the same positive direction.",
      },
      {
        id: "l68-check-demo-invite",
        prompt: "How do you casually and warmly invite a friend to grab lunch 'or something'?",
        choices: [
          "今度、ランチでも食べに行こうよ！",
          "今度、ランチまたは食べに行こうよ！",
          "今度、ランチにでも食べに行こうよ！",
          "今度、ランチし食べに行こうよ！",
        ],
        answerIndex: 0,
        explanation:
          "[Noun] + でも replaces を cleanly to create a zero-pressure invitation: ランチでも食べに行こうよ!",
      },
      {
        id: "l68-check-matawa",
        prompt: "Which connector best fits a formal library form: 'Please pay by cash ___ credit card'?",
        choices: ["とか", "または", "それに", "し"],
        answerIndex: 1,
        explanation: "Formal/written 'or' on forms and official notices uses または: 現金またはクレジットカード.",
      },
    ],
    takeaway:
      "Persuade and converse like a local: stack multiple reasons with 〜し and sentence-starter それに (same direction only!), list casual noun or verb examples with 〜とか〜とか (saving または for formal 'or'), and soften every invitation effortlessly with [Noun] でも ('coffee or something?') so your persuasion, lists, and weekend hangout invites always sound warm, relaxed, and genuinely native across Tokyo cafés, bookshops, and weekend outings with friends and regulars.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect 〜し, それに & 〜とか in natural speech",
        reason: "See how multiple reasons and casual lists weave together cleanly.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Build N4 everyday connector vocabulary",
        reason: "Practice それに, または, 種類, and 居心地がいい.",
      },
    ],
  },

  "limits-and-nuanced-adverbs": {
    slug: "limits-and-nuanced-adverbs",
    hook: {
      setting:
        "6:30 p.m. · Standing at a Kichijōji bus stop where the bus refuses to show up, while Leo confesses his all-ramen week",
      text: "Leo's week has been hilariously extreme: he ate **nothing but** ramen for four days (**`ラーメンばかり`**), waited **as long as** forty minutes (**`四十分も`**) while the bus **just wouldn't come** (**`なかなか来ない`**), and yet realized he can boost his Japanese mood **just by** hearing one friendly greeting (**`聞くだけで`**)—and his work wasn't even **that** busy (**`そんなに忙しくない`**)! Today we unlock five attitude-packed N4 adverbs and limiters—**`ばかり`**, **`だけで`**, emphatic **`[Number] も`**, **`なかなか〜ない`**, and **`そんなに (〜ない)`**—that give your Japanese real personality.",
    },
    sections: [
      {
        id: "nothing-but-bakari-and-dakede",
        heading: "Nothing But (ばかり) vs. Just By Doing (だけで)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "1. **`ばかり` = 'nothing but ~ / always doing only ~'** (usually with a playful sigh or light complaint!):\n   • **Noun + `ばかり`**: **`最近、ラーメンばかり食べています`** ('Lately I've been eating nothing but ramen!'), **`スマホばかり見ないで！`** ('Stop looking at nothing but your phone!').\n   • **Verb `て`-form + `ばかりいる`**: **`日曜日は寝てばかりいました`** ('On Sunday I did nothing but sleep!'), **`遊んでばかりいないで勉強しなさい`** ('Don't just play all the time—study!').\n   *(Note the crystal-clear difference from Lesson 60's **`Vた + ばかり`** = 'just did ~': **`食べたばかり`** = 'I just ate,' while **`食べてばかり`** = 'doing nothing but eating!' One single vowel `た` vs. `て` flips 'just ate' into 'always eating!'*)",
              "2. **`だけで` = 'just with ~ / simply by doing ~'** (emphasizing how surprisingly little effort or cost it takes!):\n   • **Noun + `だけで`**: **`スマホ一つだけで買い物ができます`** ('You can shop with just a single smartphone!'), **`見るだけで楽しいです`** (verb!).\n   • **Plain verb + `だけで`**: **`健司さんのコーヒーのにおいをかぐだけで元気が出ます`** ('Just smelling Kenji-san's coffee gives me energy!'), **`毎日十分勉強するだけで、かなり上達しますよ`** ('Just by studying ten minutes a day, you'll improve a lot!').",
            ],
          },
          {
            type: "examples",
            title: "Using ばかり ('Nothing But') & だけで ('Just By')",
            items: [
              {
                jp: "今週は忙しくて、コンビニのお弁当ばかり食べています。",
                markup: "{今週|こんしゅう}は{忙|いそが}しくて、コンビニのお{弁当|べんとう}ばかり{食|た}べています。",
                en: "I've been busy this week, so I'm eating nothing but convenience-store bentos.",
                literal: "This-week busy-and, konbini bento-only am-eating.",
                note: "ばかり adds a gentle 'too much of one thing!' nuance.",
              },
              {
                jp: "休みの日に家でゴロゴロしてばかりいました。",
                markup: "{休|やす}みの{日|ひ}に{家|いえ}でゴロゴロしてばかりいました。",
                en: "On my day off I did nothing but lounge around at home.",
                literal: "Day-off-on home-at lounging-only-was.",
                note: "Vて + ばかりいる = doing nothing but V!",
              },
              {
                jp: "もちの寝顔を見るだけで癒やされます。",
                markup: "もちの{寝顔|ねがお}を{見|み}るだけで{癒|い}やされます。",
                en: "Just looking at Mochi's sleeping face heals my stress.",
                literal: "Mochi's sleeping-face seeing-only-by am-healed.",
              },
            ],
          },
        ],
      },
      {
        id: "surprising-quantity-mo",
        heading: "Wow, That Many?! Emphatic [Number + Counter] + も",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You already know **`も`** means 'also / too.' Now watch what happens when you snap **`も`** right after a **number, duration, or price**: **`[Number + Counter] + も`** suddenly shouts **'AS MANY AS / A WHOLE [Number]!!'**—showing genuine surprise that the amount is WAY bigger than expected!",
              "• **`バスを四十分も待ちました！`** ('I waited a whole FORTY minutes for the bus!')\n• **`昨日はコーヒーを五杯も飲んでしまった`** ('Yesterday I ended up drinking FIVE whole cups of coffee!')\n• **`このメロン、八千円もするんですか！？`** ('This melon costs a whopping 8,000 yen?!')\n• **`パーティーに五十人も来ました！`** ('As many as fifty people came to the party!')",
              "Compare **`二時間待ちました`** (calm neutral fact: 'I waited two hours') against **`二時間も待ちました！`** ('I waited TWO WHOLE HOURS!!'). One tiny syllable **`も`** injects instant human drama!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up 食べたばかり ('Just Ate') With 食べてばかり ('Nothing But Eating')!",
            wrong: {
              jp: "甘いものを食べたばかりいるから、虫歯になった。",
              markup: "{甘|あま}いものを{食|た}べたばかりいるから、{虫歯|むしば}になった。",
              literal: "Using past た-form instead of て-form for 'doing nothing but eating.'",
            },
            right: {
              jp: "甘いものを食べてばかりいるから、虫歯になった。",
              markup: "{甘|あま}いものを{食|た}べてばかりいるから、{虫歯|むしば}になった。",
              en: "Because I do nothing but eat sweets, I got a cavity.",
            },
            explanation:
              "Vた + ばかり = 'just did V recently' (食べたばかり). Vて + ばかりいる = 'always doing nothing but V' (食べてばかりいる).",
          },
        ],
      },
      {
        id: "nakanaka-and-sonnani",
        heading: "Just Won't Happen (なかなか〜ない) & Not THAT Much (そんなに〜ない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two of the most expressive N4 adverbs in real conversation—both of which LOVE pairing with **negatives**:",
              "1. **`なかなか + [Negative]`** = **'not easily / just won't ~ (despite waiting or trying!)'**\n   • **`バスがなかなか来ませんね`** ('The bus just won't come, huh!')\n   • **`この漢字がなかなか覚えられません`** ('I just can't seem to memorize this kanji easily!')\n   • **`忙しくて、なかなか友達に会えません`** ('I'm busy, so I can't easily get a chance to see my friends.')\n   *(Fun flip side: paired with a **POSITIVE** adjective, `なかなか` means **'quite / surprisingly good!'** — **`この店のカレー、なかなかおいしいね！`** 'Hey, this shop's curry is pretty good!' Context + negative/positive ending makes the split 100% obvious!)*\n2. **`そんなに + [Negative]`** = **'not THAT [much / expensive / hard]!'**\n   • **`日本語の発音はそんなに難しくないですよ`** ('Japanese pronunciation isn't *that* difficult!')\n   • **`今日はそんなに寒くないね`** ('It's not *that* cold today, huh!')\n   • **`そんなに心配しないで！`** ('Don't worry *so* much!').",
            ],
          },
          {
            type: "examples",
            title: "Everyday Attitude With も, なかなか〜ない & そんなに〜ない",
            items: [
              {
                jp: "三十分も待っているのに、バスがなかなか来ません。",
                markup: "{三十分|さんじゅっぷん}も{待|ま}っているのに、バスがなかなか{来|き}ません。",
                en: "Even though I've been waiting a whole thirty minutes, the bus just won't come!",
                literal: "30-minutes-even waiting-despite, bus easily comes-not.",
              },
              {
                jp: "そのテスト、やってみたらそんなに難しくなかったよ。",
                markup: "そのテスト、やってみたらそんなに{難|むずか}しくなかったよ。",
                en: "Once I tried that test, it wasn't THAT hard!",
                literal: "That test, try-doing-when that-much wasn't-difficult.",
              },
              {
                jp: "レオさんの手作りパスタ、なかなかおいしいじゃないですか！",
                markup: "レオさんの{手作|てづく}りパスタ、なかなかおいしいじゃないですか！",
                en: "Leo, your homemade pasta is pretty darn good!",
                literal: "Leo-san's handmade pasta, quite delicious isn't-it!",
                note: "なかなか + positive adjective = 'quite / surprisingly good!'",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Attitude-Packed N4 Modifiers",
            body: "• **`N ばかり` / `Vて + ばかりいる`**: nothing but ~ (vs. `Vた + ばかり` = just did!)\n• **`N/V だけで`**: simply by ~ / just with ~\n• **`[Number + Counter] + も`**: as many as / a whole [Number]!\n• **`なかなか〜ない`**: just won't ~ / not easily (positive: 'quite good!')\n• **`そんなに〜ない`**: not THAT much / don't ~ so much",
          },
        ],
      },
      {
        id: "bus-stop-confession-scene",
        heading: "Waiting for the Bus & Confessing an All-Ramen Week",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Stand at Kichijōji's evening bus stop with Leo and Mika—watching `ばかり`, `だけで`, emphatic `も`, `なかなか〜ない`, and `そんなに〜ない` bring genuine Tokyo humor to a twenty-minute wait.",
              "Before the bus arrives, catch two neat contrasts that sharpen your N4 accuracy even further! First, compare **`だけ`** ('only / neutrally just that': `今日は水だけ飲みました`) with **`ばかり`** ('nothing but / way too much of one thing!': `今日は甘いものばかり食べました`). Both translate loosely as 'only,' yet **`ばかり`** adds unmistakable human attitude—a playful groan or gentle scolding! Second, compare **`[Number] も`** ('a whopping / as many as': `五杯も食べた！`) with **`[Number] しか〜ない`** ('only / meagerly': `一杯しか食べなかった`). One tiny particle after a number tells your listener immediately whether you're amazed by how *huge* or disappointed by how *tiny* the amount was!",
              "Finally, keep **`なかなか`**'s two-sided personality right at the front of your mind: paired with a **negative** (`なかなか来ない`, `なかなか覚えられない`), it vents patient frustration ('just won't ~ / not easily'); paired with a **positive** (`なかなかおいしい`, `なかなか上手`), it offers a warm, genuine compliment ('pretty darn good!'). Put all five modifiers together—`ばかり`, `だけで`, emphatic `[Number] も`, `なかなか〜ない`, and `そんなに〜ない`—and you can tease friends, vent at late buses, reassure nervous coworkers, and celebrate small wins with genuine Japanese personality and humor!",
            ],
          },
          {
            type: "scene",
            title: "The Bus That Just Won't Come",
            location: "Kichijōji Bus Stop · 6:35 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うーん、もう二十分も待っているのに、バスがなかなか来ないなあ。",
                markup: "うーん、もう{二十分|にじゅっぷん}も{待|ま}っているのに、バスがなかなか{来|こ}ないなあ。",
                en: "Hmm, even though we've already been waiting a whole twenty minutes, the bus just won't come…",
              },
              {
                speaker: "Mika",
                jp: "雨で道が混んでいるのかもね。あ、そういえばレオ、今週は自炊してる？",
                markup:
                  "{雨|あめ}で{道|みち}が{混|こ}んでいるのかもね。あ、そういえばレオ、{今週|こんしゅう}は{自炊|じすい}してる？",
                en: "Maybe the roads are jammed from the rain. Oh, come to think of it, Leo, have you been cooking for yourself this week?",
              },
              {
                speaker: "Leo",
                jp: "えっと……実は月曜日からラーメンばかり食べています。四日で五杯も食べちゃった！",
                markup:
                  "えっと……{実|じつ}は{月曜日|げつようび}からラーメンばかり{食|た}べています。{四日|よっか}で{五杯|ごはい}も{食|た}べちゃった！",
                en: "Uhh… actually since Monday I've been eating nothing but ramen. I ended up eating five whole bowls in four days!",
              },
              {
                speaker: "Mika",
                jp: "五杯も！？あはは、ラーメンばかり食べてないで、野菜も食べなよ！サラダを作るだけなら、五分でできるじゃない！",
                markup:
                  "{五杯|ごはい}も！？あはは、ラーメンばかり{食|た}べてないで、{野菜|やさい}も{食|た}べなよ！サラダを{作|つく}るだけなら、{五分|ごふん}でできるじゃない！",
                en: "Five whole bowls?! Ahaha, stop eating nothing but ramen and eat some veggies too! If it's just making a salad, you can do it in five minutes!",
              },
            ],
            punchline:
              "Right on cue, the bus headlights appeared around the corner—saving Leo from a full nutritional lecture.",
          },
          {
            type: "scene",
            title: "Encouragement on the Bus Ride Home",
            location: "Local Bus · Seated by the Window",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、明日はいよいよN4の模擬テストなんだ。敬語がなかなか覚えられなくて不安だよ。",
                markup:
                  "あ、{明日|あした}はいよいよN4の{模擬|もぎ}テストなんだ。{敬語|けいご}がなかなか{覚|おぼ}えられなくて{不安|ふあん}だよ。",
                en: "Oh, tomorrow is finally the N4 mock exam. I just can't seem to memorize keigo easily, so I'm nervous.",
              },
              {
                speaker: "Mika",
                jp: "そんなに緊張しなくて大丈夫だよ！N4の敬語は基本だけだから、そんなに難しくないって。それに、レオの日本語はもうなかなか上手だよ！",
                markup:
                  "そんなに{緊張|きんちょう}しなくて{大丈夫|だいじょうぶ}だよ！N4の{敬語|けいご}は{基本|きほん}だけだから、そんなに{難|むずか}しくないって。それに、レオの{日本語|にほんご}はもうなかなか{上手|じょうず}だよ！",
                en: "You don't have to be THAT nervous! N4 keigo is just the basics, so it's not that hard. Besides, your Japanese is already pretty darn good, Leo!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！ミカにそう言ってもらえるだけで、すごく自信が出るよ！",
                markup: "ありがとう！ミカにそう{言|い}ってもらえるだけで、すごく{自信|じしん}が{出|で}るよ！",
                en: "Thanks! Just having you say that gives me tons of confidence!",
              },
            ],
            punchline:
              "One warm だけで compliment erased Leo's exam jitters—and he even bought a bag of salad greens on his way home.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ばかり",
        reading: "〜ばかり",
        meaning: "nothing but ~, only ~ (too much of one thing)",
        note: "Nばかり / Vてばかりいる (vs. Vたばかり = just did!)",
      },
      {
        word: "〜だけで",
        reading: "〜だけで",
        meaning: "simply by ~, just with ~",
        note: "見るだけで楽しい = fun just by looking",
      },
      {
        word: "[Number] も",
        reading: "〜も",
        meaning: "as many as ~, a whole ~!",
        note: "五杯も飲んだ = drank five whole cups!",
      },
      {
        word: "なかなか (〜ない)",
        reading: "なかなか",
        meaning: "not easily, just won't ~ (with neg); quite good (with pos)",
        note: "バスがなかなか来ない / なかなかおいしい",
      },
      {
        word: "そんなに (〜ない)",
        reading: "そんなに",
        meaning: "not THAT much, not so ~",
        note: "そんなに難しくない = not that hard",
      },
      {
        word: "自炊する",
        reading: "じすいする",
        meaning: "to cook for oneself at home",
        note: "Super common daily-life word in Japan",
      },
      {
        word: "ゴロゴロする",
        reading: "ゴロゴロする",
        meaning: "to lounge around lazily at home",
        note: "家のソファでゴロゴロする",
      },
      {
        word: "癒やされる",
        reading: "いやされる",
        meaning: "to feel healed, soothed, comforted",
        note: "猫を見るだけで癒やされる",
      },
      {
        word: "上達する",
        reading: "じょうたつする",
        meaning: "to improve, make progress (in a skill)",
        note: "日本語が上達する",
      },
      { word: "自信が出る", reading: "じしんがでる", meaning: "to gain confidence", note: "自信 = self-confidence" },
    ],
    miniChecks: [
      {
        id: "l69-check-bakari-te",
        prompt: "Which sentence means 'My little brother does nothing but play video games (ゲームをする)'?",
        choices: [
          "弟はゲームをしたばかりいます。",
          "弟はゲームをしてばかりいます。",
          "弟はゲームをするばかりいます。",
          "弟はゲームをしばかりいます。",
        ],
        answerIndex: 1,
        explanation: "'Doing nothing but V' uses Vて + ばかりいます (ゲームをしてばかりいます).",
      },
      {
        id: "l69-check-mo-emphasis",
        prompt: "You want to emphasize surprise that you waited a WHOLE three hours! Which particle goes after 三時間?",
        choices: ["三時間に待ちました。", "三時間も待ちました！", "三時間を待ちました。", "三時間だけ待ちました。"],
        answerIndex: 1,
        explanation: "[Number + Counter] + も expresses surprise at how large a quantity or duration is: 三時間も！",
      },
      {
        id: "l69-check-nakanaka",
        prompt: "Which sentence means 'I just can't seem to fall asleep (眠れる) easily tonight'?",
        choices: [
          "今夜はなかなか眠れません。",
          "今夜はなかなか眠れます。",
          "今夜はそんなに眠ります。",
          "今夜は眠ってばかりです。",
        ],
        answerIndex: 0,
        explanation: "なかなか + negative verb means 'just won't / not easily despite trying': なかなか眠れません.",
      },
      {
        id: "l69-check-dakede",
        prompt: "How do you say 'Just by listening to that song, I feel happy (元気になる)'?",
        choices: [
          "その歌を聞くばかりで元気になります。",
          "その歌を聞くだけで元気になります。",
          "その歌を聞いただけで元気になります。",
          "その歌を聞いてだけで元気になります。",
        ],
        answerIndex: 1,
        explanation: "'Simply by doing V' uses plain dictionary form + だけで: 聞くだけで元気になります.",
      },
    ],
    takeaway:
      "Add real human attitude to your N4 Japanese with five expressive tools: Nばかり / Vてばかりいる ('nothing but ~'), だけで ('simply by ~'), emphatic [Number] も ('a whole [Number]!'), なかなか〜ない ('just won't ~', or 'quite good' with positives!), and そんなに〜ない ('not THAT much')—keeping 食べてばかり ('nothing but eating') strictly separate from 食べたばかり ('just ate'), and contrasting emphatic [Number] も with meager [Number] しか〜ない so every number and habit carries real human voice—whether you are venting at a stubbornly late bus, confessing an all-ramen week, or reassuring a nervous friend before a big JLPT N4 exam or busy week at work anywhere in Tokyo—bringing authentic rhythm, humor, and human nuance to every sentence you speak, hear, or write across Japan every day.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 食べてばかり vs. 食べたばかり",
        reason: "Inspect how ばかり, だけで, and なかなか behave in real Japanese sentences.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N4 adverbs & everyday expressions",
        reason: "Practice なかなか, そんなに, 自炊, 上達, and 自信.",
      },
    ],
  },
};
