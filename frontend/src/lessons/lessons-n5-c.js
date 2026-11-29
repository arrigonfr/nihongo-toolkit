// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "adjectives-adverbs-becoming": {
    slug: "adjectives-adverbs-becoming",
    hook: {
      setting: "5:20 p.m. · Walking along the pond in Inokashira Park as October dusk rolls in",
      text: "Ten minutes ago it was a golden autumn afternoon; now the wind has flipped a switch and Leo's ears are turning the color of a Kichijōji curry-shop awning. Speaking of curry, Mika just steered them into a tiny spice counter where Leo boldly ordered 'Level 5'—only to discover that 'a little spicy' and 'too spicy to feel my eyebrows' are two very different grammar patterns. In this lesson, adjectives stop standing still on the shelf and start *moving*: turning into adverbs (`早く` quickly, `静かに` quietly), chaining together (`安くておいしい` cheap and delicious), expressing change with **`なる`** ('to become'), and calling out excess with **`すぎる`** ('too much!').",
    },
    sections: [
      {
        id: "adjectives-to-adverbs",
        heading: "Turning Adjectives Into Adverbs: い → く & な → に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, you slap `-ly` onto adjectives to describe *how* an action happens ('quiet' → 'quietly', 'quick' → 'quickly')—except when you don't ('fast' stays 'fast', 'good' turns into 'well'). Japanese refuses that chaos. Every adjective in the language converts into an adverb by one of just two clean switches:",
              "• **い-adjectives**: swap final **`い`** for **`く`** → `早い` (early/fast) → **`早く`** (early / quickly); `大きい` (big) → **`大きく`** (loudly / largely); irregular `いい` → **`よく`** (well!).\n• **な-adjectives**: swap **`な`** for **`に`** → `静か` (quiet) → **`静かに`** (quietly); `きれい` (clean/pretty) → **`きれいに`** (neatly / cleanly); `上手` (skilled) → **`上手に`** (skillfully).",
              "Drop that adverb right before any verb and your sentences immediately gain vivid motion: `早く帰ります` ('I'll go home early'), `静かに話してください` ('Please speak quietly'), `部屋をきれいに掃除しました` ('I cleaned the room spotless'). Notice too how **`よく`** ('well') is literally just irregular `いい (よい)` wearing its `-く` adverb jacket!",
              "There is one extra everyday gift hidden in this rule: when you pair `く` or `に` with **`する`** ('to do/make'), it means *to make something [adjective]* on purpose—like `テレビの音を小さくします` ('I'll turn the TV volume down / make it smaller') or `部屋をきれいにします` ('I'll tidy up the room'). You will hear `〜くする` and `〜にする` constantly in real life.",
            ],
          },
          {
            type: "examples",
            title: "Adverbs in Motion (い → く / な → に)",
            items: [
              {
                jp: "明日は早く起きます。",
                markup: "{明日|あした}は{早|はや}く{起|お}きます。",
                en: "I will wake up early tomorrow.",
                literal: "Tomorrow as-for, early wake-up.",
                note: "早い → 早く (い-adjective adverb).",
              },
              {
                jp: "図書館では静かに話してください。",
                markup: "{図書館|としょかん}では{静|しず}かに{話|はな}してください。",
                en: "Please speak quietly in the library.",
                literal: "Library-at-as-for, quietly speak-please.",
                note: "静か → 静かに (な-adjective adverb).",
              },
              {
                jp: "レオさんはひらがなをきれいに書きますね。",
                markup: "レオさんはひらがなをきれいに{書|か}きますね。",
                en: "Leo, you write hiragana so neatly!",
                literal: "Leo-san as-for, hiragana (object) cleanly writes-right.",
                note: "Remember: きれい is a な-adjective, so its adverb is きれいに (never きれく!).",
              },
              {
                jp: "もう少しゆっくり話してください。",
                markup: "もう{少|すこ}しゆっくり{話|はな}してください。",
                en: "Please speak a little more slowly.",
                literal: "More a-little slowly speak-please.",
                note: "ゆっくり is a built-in adverb—no く or に needed.",
              },
            ],
          },
        ],
      },
      {
        id: "chaining-adjectives",
        heading: "Chaining Adjectives Together: 〜くて & 〜で",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "What if a café is *both* quiet *and* convenient, or a bowl of ramen is *both* cheap *and* delicious? Beginner instinct is to jam `と` between two adjectives (`安いとおいしい`). Stop right there! **`と` only connects nouns** (`パンとコーヒー`)—never adjectives or verbs!",
              "To chain adjectives smoothly in one breath, Japanese puts every non-final adjective into its **connector form** and leaves only the *last* adjective to carry the tense (`です / でした`):\n• **い-adjectives**: drop **`い`**, add **`くて`** → `安くておいしいです` ('It's cheap and delicious'); `大きくてきれいです` ('It's big and clean').\n• **な-adjectives (and nouns!)**: add **`で`** → `静かで便利です` ('It's quiet and convenient'); `親切で元気な人です` ('She's a kind and energetic person').",
              "Notice two neat bonus rules: first, irregular `いい` becomes **`よくて`** (`広くて、場所もよくて、最高です` — 'It's spacious, the location is good too, it's the best!'). Second, you can freely mix an い-adjective and a な-adjective in the exact same chain: `この店は安くて静かです` ('This shop is cheap and quiet') or `この店は静かで安いです` ('This shop is quiet and cheap'). Just keep the *vibe* aligned—pair two positives (`安くておいしい`) or two negatives (`高くてまずい`); if one is positive and one is negative ('expensive *but* delicious'), use **`が` / `けど`** instead (`高いですが、おいしいです`)!",
            ],
          },
          {
            type: "pitfall",
            title: "Never Connect Two Adjectives With と!",
            wrong: {
              jp: "このカレーは安いとおいしいです。",
              markup: "このカレーは{安|やす}いとおいしいです。",
              literal: "Using noun-connector と between two adjectives (ungrammatical).",
            },
            right: {
              jp: "このカレーは安くておいしいです。",
              markup: "このカレーは{安|やす}くておいしいです。",
              en: "This curry is cheap and delicious.",
            },
            explanation:
              "と only links nouns (カレーとサラダ). To link adjectives, use 〜くて for い-adjectives (安くて) and 〜で for な-adjectives (静かで).",
          },
          {
            type: "scene",
            title: "Autumn Breeze in Inokashira Park",
            location: "Inokashira Park · Wooden Bridge Over the Pond",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ、急に寒くなったね！一時間前まで暖かかったのに。",
                markup:
                  "うわっ、{急|きゅう}に{寒|さむ}くなったね！{一時間前|いちじかんまえ}まで{暖|あたた}かかったのに。",
                en: "Whoa, it suddenly got cold! Even though it was warm an hour ago.",
              },
              {
                speaker: "Mika",
                jp: "十月だからね。もうすぐ暗くなるし、温かいものでも食べようか。",
                markup:
                  "{十月|じゅうがつ}だからね。もうすぐ{暗|くら}くなるし、{温|あたた}かいものでも{食|た}べようか。",
                en: "It's October, after all. It'll get dark soon too, so shall we grab something warm?",
              },
              {
                speaker: "Leo",
                jp: "いいね！安くておいしい店、近くにある？",
                markup: "いいね！{安|やす}くておいしい{店|みせ}、{近|ちか}くにある？",
                en: "Sounds great! Is there a cheap and delicious spot nearby?",
              },
              {
                speaker: "Mika",
                jp: "あるよ！静かできれいなカレー屋さん。でも、辛さに気をつけてね！",
                markup: "あるよ！{静|しず}かできれいなカレー{屋|や}さん。でも、{辛|から}さに{気|き}をつけてね！",
                en: "There is! A quiet, clean curry shop. Just watch out for the spice level!",
              },
            ],
            punchline:
              "Leo confidently promised he could handle 'a little spicy,' completely ignoring Mika's ominous eyebrow raise.",
          },
        ],
      },
      {
        id: "becoming-naru",
        heading: "Describing Change With なる: 〜くなる & 〜になる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Life never stands still—seasons turn cold, Japanese gets easier, friends become doctors, and quiet cafés suddenly get crowded. Whenever something **becomes** a new state, Japanese pairs the exact adverb forms you just learned with the Godan verb **`なる` (なります — to become)**:",
              "• **い-adjective**: drop `い` + **`くなる`** → `寒くなりました` ('It became cold'); `日本語が上手になりました` (wait—上手 is a な-adjective, so `に`!); `大きくなりました` ('It grew bigger'); `よくなりました` ('It got better').\n• **な-adjective**: add **`になる`** → `静かになりました` ('It became quiet'); `元気になりました` ('I got well / energetic again'); `きれいになりました` ('It became clean').\n• **Noun**: add **`になる`** → `春になりました` ('It became spring'); `医者になりたいです` ('I want to become a doctor'); `二十五歳になりました` ('I turned 25').",
              "Look at the symmetry: `く` + `なる` for い-adjectives, and `に` + `なる` for both な-adjectives and nouns. It's the exact same rule as adverbs, just plugged into `なる`!",
              "One subtle detail that makes learners sound immediately natural: `なる` always describes a **natural, automatic, or gradual change** ('it got dark,' 'my Japanese improved,' 'spring arrived')—never a deliberate action someone did to an object. When you intentionally *make* a room cleaner or turn down the volume yourself, swap `なる` for **`する`**: `部屋をきれいにする` ('make the room clean') vs. `部屋がきれいになる` ('the room becomes clean'). Notice how `する` takes `を` while `なる` takes `が`!",
            ],
          },
          {
            type: "examples",
            title: "Natural Change With 〜くなる & 〜になる",
            items: [
              {
                jp: "夕方になって、急に寒くなりました。",
                markup: "{夕方|ゆうがた}になって、{急|きゅう}に{寒|さむ}くなりました。",
                en: "Evening came and it suddenly got cold.",
                literal: "Evening-becoming, suddenly cold-became.",
              },
              {
                jp: "毎日練習して、日本語が上手になりました。",
                markup: "{毎日|まいにち}{練習|れんしゅう}して、{日本語|にほんご}が{上手|じょうず}になりました。",
                en: "By practicing every day, my Japanese got good.",
                literal: "Every-day practicing, Japanese (subject) skillful-became.",
                note: "上手 is a な-adjective, so it takes になる.",
              },
              {
                jp: "来月、二十六歳になります。",
                markup: "{来月|らいげつ}、{二十六歳|にじゅうろくさい}になります。",
                en: "Next month I turn twenty-six.",
                literal: "Next-month, 26-years-old become.",
              },
              {
                jp: "風邪がよくなりました。",
                markup: "{風邪|かぜ}がよくなりました。",
                en: "My cold got better.",
                literal: "Cold (subject) good-became.",
                note: "Irregular いい → よくなる!",
              },
            ],
          },
        ],
      },
      {
        id: "too-much-sugiru",
        heading: "Calling Out Excess With 〜すぎる ('Way Too Much!')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet the single most expressive survival suffix in everyday Japanese: **`すぎる`** (polite: **`すぎます`** — 'too much / excessively'). Whenever food is too spicy, a jacket is too big, a train is too crowded, or you simply ate way too much cake, snap `すぎる` onto the stem:",
              "• **い-adjective**: drop final **`い`** + **`すぎる`** → `辛い` → **`辛すぎる`** ('too spicy!'); `高い` → **`高すぎる`** ('too expensive!'); irregular `いい` → **`よすぎる`** ('too good!').\n• **な-adjective**: bare stem (no `な`) + **`すぎる`** → `静か` → **`静かすぎる`** ('too quiet!'); `簡単` → **`簡単すぎる`** ('too easy!').\n• **Verb**: **`ます`-stem** + **`すぎる`** → `食べます` → **`食べすぎました`** ('I ate too much!'); `飲みます` → **`飲みすぎた`** ('I drank too much!').",
              "Because **`すぎる` itself is an Ichidan verb** (ends in `-いる`), once you attach it, the whole word conjugates cleanly like `食べる`: `辛すぎます`, `辛すぎました`, `食べすぎないでください` ('Please don't eat too much'). Notice too that `すぎる` almost always carries a slightly complaining or overwhelmed nuance ('too spicy for my taste!', 'way too expensive!'). If something is *wonderfully* delicious, use `とてもおいしい` or `すごくおいしい` instead of `おいしすぎる` (though young speakers do say `おいしすぎる！` playfully for 'criminally good!').",
              "Put all four tools from this lesson together and look how much mileage you just unlocked from adjectives you already knew. With `早く` and `静かに`, you can describe *how* actions unfold. With `安くておいしい` and `静かで便利`, you can stack impressions in a single natural breath. With `寒くなる` and `上手になる`, you can narrate seasons, progress, and personal growth. And with `辛すぎる` and `食べすぎた`, you can react like a real human the moment Tokyo serves you a mountain of curry or a Level 5 spice challenge.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Stem Check Before すぎる",
            body: "• **い-adj**: drop い → `暑すぎる` (too hot), `重すぎる` (too heavy), `よすぎる` (too good)\n• **な-adj**: bare stem → `暇すぎる` (too much free time), `きれいすぎる` (too clean/pretty)\n• **Verb**: ます-stem → `働きすぎる` (work too much), `寝すぎる` (oversleep)",
          },
          {
            type: "scene",
            title: "The Level 5 Curry Incident",
            location: "Tiny Spice Curry Counter · Near Inokashira Park",
            lines: [
              {
                speaker: "Leo",
                jp: "うわああ！み、水！このカレー、辛すぎます！！",
                markup: "うわああ！み、{水|みず}！このカレー、{辛|から}すぎます！！",
                en: "Whoaaa! W-water! This curry is WAY too spicy!!",
              },
              {
                speaker: "Mika",
                jp: "あはは、言ったのに！顔が赤くなったよ。ラッシーを飲んだほうがいいよ。",
                markup: "あはは、{言|い}ったのに！{顔|かお}が{赤|あか}くなったよ。ラッシーを{飲|の}んだほうがいいよ。",
                en: "Ahaha, I warned you! Your face turned red. You'd better drink some lassi.",
              },
              {
                speaker: "Leo",
                jp: "ふぅ……ラッシーを飲んで、少しよくなりました。でも、味は本当においしくて、全部食べちゃった！",
                markup:
                  "ふぅ……ラッシーを{飲|の}んで、{少|すこ}しよくなりました。でも、{味|あじ}は{本当|ほんとう}においしくて、{全部|ぜんぶ}{食|た}べちゃった！",
                en: "Phew… after drinking the lassi, I feel a bit better. The flavor really was delicious though, so I ate the whole thing!",
              },
              {
                speaker: "Mika",
                jp: "すごっ！でも、食べすぎてお腹が痛くならないようにね。",
                markup: "すごっ！でも、{食|た}べすぎてお{腹|なか}が{痛|いた}くならないようにね。",
                en: "Impressive! Just don't eat too much and get a stomachache.",
              },
            ],
            punchline:
              "Leo left the shop sweating happily, vowing to stick to Level 2 next time—and immediately ordered Level 3 a week later.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "早く", reading: "はやく", meaning: "early; quickly", note: "Adverb form of 早い (はやい)" },
      { word: "静かに", reading: "しずかに", meaning: "quietly", note: "Adverb form of 静か (な)" },
      {
        word: "きれいに",
        reading: "きれいに",
        meaning: "neatly, cleanly",
        note: "Adverb form of impostor な-adjective きれい",
      },
      { word: "急に", reading: "きゅうに", meaning: "suddenly", note: "Adverb form of 急 (な)" },
      {
        word: "なる",
        reading: "なる",
        meaning: "to become",
        note: "Pairs with い-adj く (寒くなる) and な-adj/noun に (静かになる)",
      },
      {
        word: "〜すぎる",
        reading: "〜すぎる",
        meaning: "too much, excessively",
        note: "Attaches to い-adj stem, な-adj stem, or verb ます-stem",
      },
      {
        word: "辛い",
        reading: "からい",
        meaning: "spicy, hot",
        note: "Same kanji as つらい (painful/hard), read からい for taste",
      },
      {
        word: "暖かい / 温かい",
        reading: "あたたかい",
        meaning: "warm (weather / food & drinks)",
        note: "暖 for air/weather, 温 for touch/food",
      },
      {
        word: "暗い / 明るい",
        reading: "くらい / あかるい",
        meaning: "dark / bright",
        note: "Useful pair with なる: 暗くなる (get dark)",
      },
      {
        word: "食べすぎる",
        reading: "たべすぎる",
        meaning: "to eat too much",
        note: "Verb ます-stem + すぎる (Ichidan verb)",
      },
    ],
    miniChecks: [
      {
        id: "l21-check-adverb",
        prompt: "How do you say 'Please clean your room neatly' using きれい?",
        choices: [
          "部屋をきれく掃除してください。",
          "部屋をきれいに掃除してください。",
          "部屋をきれいな掃除してください。",
          "部屋をきれいで掃除してください。",
        ],
        answerIndex: 1,
        explanation: "きれい is a な-adjective, so its adverb form is きれいに (never きれく).",
      },
      {
        id: "l21-check-chain",
        prompt: "Which sentence correctly chains two adjectives to say 'This café is quiet and cozy (comfortable)'?",
        choices: [
          "この喫茶店は静かと居心地がいいです。",
          "この喫茶店は静かくて居心地がいいです。",
          "この喫茶店は静かで居心地がいいです。",
          "この喫茶店は静かに居心地がいいです。",
        ],
        answerIndex: 2,
        explanation: "な-adjectives chain with 〜で (静かで), while い-adjectives chain with 〜くて (安くて).",
      },
      {
        id: "l21-check-naru",
        prompt: "How do you say 'It got warm today' using 暖かい?",
        choices: [
          "今日は暖かになりました。",
          "今日は暖かくなりました。",
          "今日は暖かいになりました。",
          "今日は暖かくてなりました。",
        ],
        answerIndex: 1,
        explanation: "い-adjectives drop い and add くなる before なる: 暖かくなりました.",
      },
      {
        id: "l21-check-sugiru",
        prompt: "How do you say 'I drank too much coffee'?",
        choices: [
          "コーヒーを飲みすぎました。",
          "コーヒーを飲むすぎました。",
          "コーヒーを飲んですぎました。",
          "コーヒーを飲みくすぎました。",
        ],
        answerIndex: 0,
        explanation: "すぎる attaches to the ます-stem of verbs (飲み + すぎる → 飲みすぎました).",
      },
    ],
    takeaway:
      "Turn adjectives into adverbs with い → く and な → に; chain them with 〜くて and 〜で (never と); express change with 〜くなる / 〜になる; and call out excess with 〜すぎる on い-adj stems, な-adj stems, or verb ます-stems. With those four moves, your descriptions come completely alive.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill adjective stems & adverb forms",
        reason: "Practice switching rapidly between い-adjective く/くて and な-adjective に/で forms.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Parse chained adjectives & すぎる",
        reason: "Inspect real sentences combining 〜くて, 〜くなる, and 〜すぎる.",
      },
    ],
  },

  "cat-on-the-counter-iru-aru": {
    slug: "cat-on-the-counter-iru-aru",
    hook: {
      setting: "4:08 p.m. · Kissaten Kohaku, where Leo's apartment keys have vanished into another dimension",
      text: "Leo checks his backpack, checks his coat pockets, and then drops to his knees beside his café stool looking under the table. 'Are my keys here? No, wait—there's a cat on the counter, a newspaper under the chair, and a mysterious umbrella behind the door, yet *no keys*!' In English, 'there is' handles cats, keys, cafés, and concerts without blinking. Japanese draws one bright, affectionate line through the entire universe: **living things that move on their own** take **`います`**, while **objects, plants, places, and events** take **`あります`**. Mix them up and you'll accidentally turn Mochi into a decorative ceramic statue.",
    },
    sections: [
      {
        id: "iru-vs-aru",
        heading: "Living Things (います) vs. Non-Living Things & Events (あります)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Two of the highest-frequency verbs in all of Japanese are **`いる` (います)** and **`ある` (あります)**. Both mean 'to exist / to be located / there is,' yet they divide the world neatly in half:",
              "• **`います` (Ichidan verb `いる`)** is for **animate beings**—people, cats, dogs, birds, fish, insects, and even ghosts or cartoon characters that move under their own willpower (`猫がいます` — There is a cat; `健司さんがいます` — Kenji-san is here).\n• **`あります` (Godan verb `ある`)** is for **inanimate things**—keys, books, buildings, parks, trees/flowers (plants don't walk around!), and abstract **events** like parties, classes, or meetings (`鍵があります` — There are keys; `明日テストがあります` — There is a test tomorrow).",
              "Quick fun edge-case check: what about a cute self-driving delivery robot or a pet goldfish? Goldfish definitely take `います`! A parked car or a broken toy robot takes `あります`, though kids happily use `います` for a favorite robot buddy if they picture it as alive. And remember the one tiny irregular note for `ある`: its plain negative is **`ない`** (not *aranai*!), while its polite negative is completely regular: **`ありません`**.",
              "Notice too that **both `います` and `あります` mark the thing that exists with `が`** (`猫がいます`, `鍵があります`) and mark the **location where it exists with `に`** (`テーブルの上に鍵があります`). Never use `で` for static existence—`で` is for active events like eating or studying, while `に` pins down where something *is*!",
            ],
          },
          {
            type: "examples",
            title: "Existence in Action: がいます vs. があります",
            items: [
              {
                jp: "カウンターの上に猫がいます。",
                markup: "カウンターの{上|うえ}に{猫|ねこ}がいます。",
                en: "There is a cat on top of the counter.",
                literal: "Counter's top-at cat (subject) exists.",
                note: "Cat = living creature → がいます.",
              },
              {
                jp: "かばんの中に鍵がありません。",
                markup: "かばんの{中|なか}に{鍵|かぎ}がありません。",
                en: "My keys aren't inside the bag.",
                literal: "Bag's inside-at key (subject) does-not-exist.",
                note: "Keys = inanimate object → がありません.",
              },
              {
                jp: "駅の近くに大きい本屋があります。",
                markup: "{駅|えき}の{近|ちか}くに{大|おお}きい{本屋|ほんや}があります。",
                en: "There is a big bookstore near the station.",
                literal: "Station's nearby-at big bookstore exists.",
              },
              {
                jp: "今週の金曜日に歓迎会があります。",
                markup: "{今週|こんしゅう}の{金曜日|きんようび}に{歓迎会|かんげいかい}があります。",
                en: "There is a welcome party this Friday.",
                literal: "This-week's Friday-on welcome-party exists.",
                note: "Events, classes, and meetings also use があります!",
              },
            ],
          },
        ],
      },
      {
        id: "two-word-orders",
        heading: "Two Word Orders: 'There's a Cat Here' vs. 'Where Is Mochi?'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Depending on what you already know, Japanese lets you flip the sentence cleanly into two natural frames:",
              "1. **Introducing something new (`[Place] に [Thing] がいます / あります`)**: You are describing a scene or announcing what is in a place. `公園に犬がいます` ('There is a dog in the park'), `冷蔵庫に牛乳があります` ('There is milk in the fridge').\n2. **Locating a known topic (`[Thing] は [Place] にいます / あります`)**: You already have a specific thing or person in mind and want to say *where* it is! `もちは窓のそばにいます` ('Mochi is by the window'), `私の鍵はテーブルの下にあります` ('My keys are under the table').",
              "Look how cleanly `は` and `が` do their exact jobs from Lesson 13! When you ask 'Where is the restroom?', the restroom is your known topic, so you say **`お手洗いはどこにありますか`** (or simply `お手洗いはどこですか`). When you ask 'What is inside that box?', the contents are unknown, so you say **`その箱の中に何がありますか`** (spotlight `が`)!",
              "Also keep an eye on the tense of `います` and `あります` when telling stories about your day: past existence is simply **`いました`** ('was there / existed' for living beings) and **`ありました`** ('was there / existed' for objects and events), while past negative is **`いませんでした`** and **`ありませんでした`**. Saying `昨日、公園に可愛い犬がいました` ('Yesterday there was a cute dog in the park') or `冷蔵庫に卵がありませんでした` ('There weren't any eggs in the fridge') lets you narrate everyday discoveries effortlessly.",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use で for Static Existence (and Don't Call Mochi あります!)",
            wrong: {
              jp: "カウンターの上で猫があります。",
              markup: "カウンターの{上|うえ}で{猫|ねこ}があります。",
              literal: "Action-location particle で + inanimate verb あります for a live cat.",
            },
            right: {
              jp: "カウンターの上に猫がいます。",
              markup: "カウンターの{上|うえ}に{猫|ねこ}がいます。",
              en: "There is a cat on the counter.",
            },
            explanation:
              "Existence verbs います and あります always pair with location particle に (never で), and living creatures like cats and people always take います.",
          },
        ],
      },
      {
        id: "spatial-position-nouns",
        heading: "Pinpointing Spots: 上・下・前・後ろ・中・外・隣・近く・間",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, 'on', 'under', 'behind', and 'inside' are prepositions that sit *before* a noun ('on the table'). In Japanese, spatial positions are actually **nouns**—so they connect to the landmark with **`の`**: **`[Landmark] の [Position] に`** (literally 'at the table's top').",
              "Here is your complete N5 spatial map—every single one follows the exact same `[Noun] の [Position]` formula:\n• **上 (`うえ`)** — on top of, above (`テーブルの上`)\n• **下 (`した`)** — under, below (`いすの下`)\n• **前 (`まえ`)** — in front of (`駅の前`)\n• **後ろ (`うしろ`)** — behind (`ドアの後ろ`)\n• **中 (`なか`)** — inside (`かばんの中`)\n• **外 (`そと`)** — outside (`店の外`)\n• **右 (`みぎ`) / 左 (`ひだり`)** — to the right / left of (`銀行の右`)\n• **隣 (`となり`)** — right next to (`郵便局の隣`)\n• **近く (`ちかく`)** — near (`公園の近く`)\n• **間 (`あいだ`)** — between (`A と B の間` — notice the `と`!)",
              "Bonus everyday tip: **`があります / がいます` also expresses 'to have'!** In Japanese, instead of a separate 'have' verb for family, pets, time, or money, you simply say `[Person] は [Thing] があります / がいます`: `私は姉が一人います` ('I have one older sister'), `今日は時間があります` ('I have time today').",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "隣 (となり) vs. 横 (よこ) vs. そば",
            body: "**隣 (`となり`)** means right next door in the same category (the house next door, the person in the seat next to you). **横 (`よこ`)** means right beside/to the side of something (a cup beside a laptop), and **そば** means close by (by the window). At N5, `隣` and `近く` will carry you almost everywhere!",
          },
          {
            type: "scene",
            title: "Operation: Find Leo's Apartment Keys",
            location: "Kissaten Kohaku · Under Every Chair and Cushion",
            lines: [
              {
                speaker: "Leo",
                jp: "大変だ！アパートの鍵がありません！さっきまでテーブルの上にあったのに。",
                markup:
                  "{大変|たいへん}だ！アパートの{鍵|かぎ}がありません！さっきまでテーブルの{上|うえ}にあったのに。",
                en: "Oh no! My apartment keys aren't here! They were on the table just a minute ago.",
              },
              {
                speaker: "Mika",
                jp: "落ち着いて。いすの下や、かばんの中は見た？",
                markup: "{落|お}ち{着|つ}いて。いすの{下|した}や、かばんの{中|なか}は{見|み}た？",
                en: "Calm down. Did you check under the chair or inside your bag?",
              },
              {
                speaker: "Leo",
                jp: "いすの下には新聞だけありました。かばんの中にもありません。",
                markup: "いすの{下|した}には{新聞|しんぶん}だけありました。かばんの{中|なか}にもありません。",
                en: "Under the chair there was only a newspaper. They aren't inside my bag either.",
              },
              {
                speaker: "Kenji-san",
                jp: "あれ？ちょっと待って。カウンターの左、もちの後ろに何か光るものがあるよ。",
                markup:
                  "あれ？ちょっと{待|ま}って。カウンターの{左|ひだり}、もちの{後|うし}ろに{何|なに}か{光|ひか}るものがあるよ。",
                en: "Huh? Wait a second. On the left of the counter, behind Mochi, there's something shiny.",
              },
            ],
            punchline:
              "Mochi had been calmly sitting directly on top of Leo's keychain like a dragon guarding silver treasure.",
          },
        ],
      },
      {
        id: "giving-directions-landmark",
        heading: "Describing Neighborhood Landmarks Effortlessly",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Once you combine `があります / がいます` with `[Landmark] の [Position] に`, you can give crystal-clear neighborhood directions in seconds—whether you're meeting a friend outside Kichijōji Station or explaining where your favorite bakery hides between the bank and the flower shop.",
              "One extra tip before we listen to Leo guide his coworker: watch how **`あります` and `います` also handle polite questions about what's inside a shop or whether a friend is home**. Walking into a pharmacy and asking `傘はありますか` ('Do you have umbrellas?'), or calling a café to ask `健司さんはいますか` ('Is Kenji-san in?'), uses the exact same two verbs! Notice that in those sentences, `は` marks the thing you are checking on (`傘は`, `健司さんは`), while `が` spotlights something new you just noticed (`猫がいます！`). And whenever you answer negatively—'No, there aren't any' or 'She isn't here'—simply reply `いいえ、ありません` or `いいえ、いません`. Two tiny verbs, endless daily conversations.",
            ],
          },
          {
            type: "examples",
            title: "Checking Availability & Family With あります / います",
            items: [
              {
                jp: "すみません、大きいサイズはありますか。",
                markup: "すみません、{大|おお}きいサイズはありますか。",
                en: "Excuse me, do you have a large size?",
                literal: "Excuse-me, big size as-for exists-?",
                note: "In shops, [Item] はありますか is the universal 'Do you carry X?'",
              },
              {
                jp: "私は妹が一人います。",
                markup: "{私|わたし}は{妹|いもうと}が{一人|ひとり}います。",
                en: "I have one younger sister.",
                literal: "I as-for, younger-sister (subject) one-person exists.",
              },
              {
                jp: "銀行は郵便局の隣にあります。",
                markup: "{銀行|ぎんこう}は{郵便局|ゆうびんきょく}の{隣|となり}にあります。",
                en: "The bank is right next door to the post office.",
                literal: "Bank as-for, post-office's next-door-at exists.",
              },
            ],
          },
          {
            type: "scene",
            title: "Explaining Where Kissaten Kohaku Hides",
            location: "Phone Call · Guiding a New Coworker to the Café",
            lines: [
              {
                speaker: "Leo",
                jp: "もしもし！喫茶店こはくは、本屋と花屋の間にありますよ。",
                markup:
                  "もしもし！{喫茶店|きっさてん}こはくは、{本屋|ほんや}と{花屋|はなや}の{間|あいだ}にありますよ。",
                en: "Hello! Kissaten Kohaku is between the bookstore and the flower shop.",
              },
              {
                speaker: "Coworker",
                jp: "あ、わかりました！店の前に赤い自転車がありますか。",
                markup: "あ、わかりました！{店|みせ}の{前|まえ}に{赤|あか}い{自転車|じてんしゃ}がありますか。",
                en: "Oh, I see it! Is there a red bicycle in front of the shop?",
              },
              {
                speaker: "Leo",
                jp: "そうです！あと、窓の近くに白い猫がいます。僕たちは奥の席にいますよ。",
                markup:
                  "そうです！あと、{窓|まど}の{近|ちか}くに{白|しろ}い{猫|ねこ}がいます。{僕|ぼく}たちは{奥|おく}の{席|せき}にいますよ。",
                en: "That's right! Also, there's a white-and-calico cat near the window. We're at the seats in the back.",
              },
            ],
            punchline:
              "The coworker walked straight through the door thirty seconds later—guided primarily by Mochi's unmistakable silhouette in the window.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "いる (います)",
        reading: "いる",
        meaning: "to exist, to be (living things)",
        note: "Ichidan verb; used for people and animals",
      },
      {
        word: "ある (あります)",
        reading: "ある",
        meaning: "to exist, to be (objects, plants, events)",
        note: "Godan verb; plain negative is irregular ない",
      },
      {
        word: "上 / 下",
        reading: "うえ / した",
        meaning: "top, above / bottom, under",
        note: "テーブルの上 = on the table",
      },
      {
        word: "前 / 後ろ",
        reading: "まえ / うしろ",
        meaning: "front / behind",
        note: "駅の前 = in front of the station",
      },
      { word: "中 / 外", reading: "なか / そと", meaning: "inside / outside", note: "かばんの中 = inside the bag" },
      {
        word: "右 / 左",
        reading: "みぎ / ひだり",
        meaning: "right / left",
        note: "カウンターの左 = to the left of the counter",
      },
      { word: "隣", reading: "となり", meaning: "next to, next door", note: "銀行の隣 = next to the bank" },
      { word: "近く", reading: "ちかく", meaning: "near, nearby", note: "駅の近く = near the station" },
      { word: "間", reading: "あいだ", meaning: "between", note: "A と B の間 = between A and B" },
      { word: "鍵", reading: "かぎ", meaning: "key", note: "アパートの鍵 = apartment keys" },
    ],
    miniChecks: [
      {
        id: "l22-check-cat",
        prompt: "Which sentence correctly says 'There are two dogs in the park'?",
        choices: [
          "公園で犬が二匹あります。",
          "公園に犬が二匹あります。",
          "公園に犬が二匹います。",
          "公園で犬が二匹います。",
        ],
        answerIndex: 2,
        explanation: "Static location takes に (not で), and living creatures like dogs always take います.",
      },
      {
        id: "l22-check-event",
        prompt: "How do you say 'There is a Japanese test tomorrow'?",
        choices: [
          "明日、日本語のテストがいます。",
          "明日、日本語のテストがあります。",
          "明日に、日本語のテストがあります。",
          "明日、日本語のテストをあります。",
        ],
        answerIndex: 1,
        explanation: "Events like tests, parties, and meetings take があります, and 明日 does not take に.",
      },
      {
        id: "l22-check-between",
        prompt: "How do you say 'between the café and the bakery'?",
        choices: ["喫茶店やパン屋の間", "喫茶店とパン屋の間", "喫茶店にパン屋の間", "喫茶店のパン屋の間"],
        answerIndex: 1,
        explanation: "Always link the two landmarks with と before の間: A と B の間.",
      },
      {
        id: "l22-check-have",
        prompt: "How do you say 'I have an older brother in Osaka'?",
        choices: ["大阪に兄があります。", "大阪で兄がいます。", "大阪に兄がいます。", "大阪に兄をいます。"],
        answerIndex: 2,
        explanation:
          "Family members are living people, so 'having' or locating them uses がいます with location particle に.",
      },
    ],
    takeaway:
      "Use がいます for people and animals, and があります for objects, places, plants, and events—always pairing static location with に (never で). Stack spatial position nouns with [Landmark] の [Position] に (テーブルの上, 駅の近く, A と B の間), and remember that がいます / があります also doubles as Japanese's natural 'to have.'",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Review spatial nouns & neighborhood words",
        reason: "Practice readings for 上, 下, 前, 後ろ, 隣, 近く, and 間.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N5 place & object vocabulary",
        reason: "Build fast recognition of everyday room, street, and town nouns.",
      },
    ],
  },

  "lists-choices-and-limits": {
    slug: "lists-choices-and-limits",
    hook: {
      setting: "11:05 a.m. · Grocery aisle of a Kichijōji supermarket, packing for a Sunday park picnic",
      text: "Leo stands over a shopping basket holding rice balls, green tea, fried chicken, grapes, and wet wipes. When Mika texts 'What did you buy?', Leo types `おにぎりとお茶とからあげとぶどうと……` until his thumbs cramp. Why did that list feel like an inventory audit? Because in Japanese, **`と`** promises a *complete, closed* list—every single item, nothing left out! When you just want to toss out two examples and imply 'and stuff like that,' Japanese hands you a much breezier tool: **`や (〜など)`**. Pair it with **`か〜か`** for clean 'or' choices and **`だけ`** for crisp 'only' limits, and your noun sentences instantly sound natural.",
    },
    sections: [
      {
        id: "exhaustive-to",
        heading: "Complete Lists & Companions: と ('And' / 'With')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You already met **`と`** in passing, and it quietly pulls double duty as one of the cleanest particles in Japanese. Duty #1 is the **exhaustive 'and' for nouns**: **`A と B`**. When you say `パンとコーヒーを買いました` ('I bought bread and coffee'), you are telling the listener that bread and coffee are the *entire* list—you did not secretly also buy three pineapples.",
              "Duty #2 is **'together with' a person**: **`[Person] と [Verb]`**. `ミカさんと公園へ行きます` ('I'm going to the park with Mika'), `友達と映画を見ました` ('I watched a movie with a friend'). Want to emphasize 'together'? Add **`いっしょに`** (`ミカさんといっしょに食べます`). And if you go *alone*, use **`一人で (ひとりで)`**—never `一人と`!",
              "Remember the golden boundary from Lesson 21: **`と` ONLY connects nouns**. It never connects verbs or adjectives (`食べる` + `飲む` uses `て`-form, not `と`; `安い` + `おいしい` uses `くて`, not `と`). Keep `と` strictly in the noun lane and it will never let you down.",
            ],
          },
          {
            type: "examples",
            title: "Both Jobs of と (Complete Noun Lists & 'With Someone')",
            items: [
              {
                jp: "朝ご飯にパンと卵を食べました。",
                markup: "{朝|あさ}ご{飯|はん}にパンと{卵|たまご}を{食|た}べました。",
                en: "I ate bread and eggs for breakfast.",
                literal: "Breakfast-for bread-and egg (object) ate.",
                note: "Closed list: just bread and eggs, nothing else.",
              },
              {
                jp: "日曜日にミカさんとピクニックに行きます。",
                markup: "{日曜日|にちようび}にミカさんとピクニックに{行|い}きます。",
                en: "I'm going on a picnic with Mika on Sunday.",
                literal: "Sunday-on Mika-san-with picnic-to go.",
              },
              {
                jp: "健司さんと一緒にコーヒーを飲みました。",
                markup: "{健司|けんじ}さんと{一緒|いっしょ}にコーヒーを{飲|の}みました。",
                en: "I drank coffee together with Kenji-san.",
                literal: "Kenji-san-with together coffee (object) drank.",
              },
              {
                jp: "昨日の夜は一人でラーメンを食べました。",
                markup: "{昨日|きのう}の{夜|よる}は{一人|ひとり}でラーメンを{食|た}べました。",
                en: "Last night I ate ramen by myself.",
                literal: "Yesterday's night as-for, one-person-by ramen (object) ate.",
                note: "Doing something alone always uses 一人で (with で, never と).",
              },
            ],
          },
        ],
      },
      {
        id: "open-ended-ya-nado",
        heading: "Open-Ended Sample Lists: や (〜など) ('Things Like A and B')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now imagine you bought ten picnic items, or you have twelve hobbies, or your room contains a bed, desk, bookshelf, guitar, three lamps, and a suspicious pile of laundry. Listing all of them with `と` would put your listener to sleep. That is why Japanese gives you **`や`**!",
              "**`A や B`** (often topped off with **`など`** — 'etc.') means *'A, B, and other things like that.'* It signals right away that you are just giving a couple of representative highlights, not a sworn courtroom inventory: `おにぎりやお茶などを買いました` ('I bought rice balls, tea, and stuff like that').",
              "Notice how polite and breezy `や` sounds when answering questions like 'What do you like to do?' or 'What's in your bag?' Saying `本やノートが入っています` ('There are things like books and notebooks inside') sounds completely natural—whereas `本とノートが入っています` implies your bag contains *strictly* one book, one notebook, and not even a stray pen.",
              "In casual conversation with friends like Mika, you will also hear **`とか`** doing the exact same job as `や` (`映画とか音楽とかが好き` — 'I like movies and music and stuff'). While `や (〜など)` is your clean, standard N5 workhorse for both polite conversation and writing, recognizing `とか` on the street immediately unlocks half of casual Tokyo small talk—and keeps you from ever mistaking it for an exhaustive `と` list.",
              "A quick rhythm check for **`A や B`** when you have more than two items: just like `と`, you can chain `や` between two or three highlights and cap the group with `など` (`本やノートやペンなど`). Keep it to two or three examples though—the whole beauty of `や` is sparing your listener a giant catalog while still painting a clear picture!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix と and など Together!",
            wrong: {
              jp: "スーパーでりんごとバナナなどを買いました。",
              markup: "スーパーでりんごとバナナなどを{買|か}いました。",
              literal: "Closed-list と contradicts open-ended など ('etc.').",
            },
            right: {
              jp: "スーパーでりんごやバナナなどを買いました。",
              markup: "スーパーでりんごやバナナなどを{買|か}いました。",
              en: "I bought apples, bananas, and things like that at the supermarket.",
            },
            explanation:
              "と means 'strictly these and no others,' so pairing it with など ('etc.') sends mixed signals. Use や (with optional など) whenever the list is open-ended.",
          },
        ],
      },
      {
        id: "choices-ka-and-limits-dake",
        heading: "Either-Or Choices (か〜か) & Crisp Limits (だけ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "What if you aren't buying *both* coffee and tea, you're picking **one or the other**? Meet the noun connector **`か`** ('or'): **`A か B`** (or **`A か B か`** when highlighting the choice). `コーヒーか紅茶を飲みます` ('I'll drink coffee or black tea'), `土曜日か日曜日に会いましょう` ('Let's meet on Saturday or Sunday').",
              "And now meet **`だけ`** ('only / just'), one of the cleanest, easiest limiters in Japanese. Snap `だけ` directly after a noun, number, or plain verb to put a neat fence around it:\n• `水だけください` ('Just water, please')\n• `十分だけ待ちます` ('I'll wait just ten minutes')\n• `見るだけです` ('I'm just looking!' — golden phrase when browsing Tokyo shops!)",
              "Watch how **`だけ`** interacts with particles: `が` and `を` are very often dropped after `だけ` (`これだけ買いました` — 'I bought only this'), while `に`, `で`, `から`, and `まで` stay right next to it (`日曜日だけ休みです` / `一人だけで行きました`). Unlike `しか〜ない` (which we'll meet in N4 and requires a negative verb), **`だけ` happily pairs with normal positive verbs!**",
            ],
          },
          {
            type: "examples",
            title: "Choices (か) & Exact Limits (だけ)",
            items: [
              {
                jp: "昼ご飯はうどんかそばにします。",
                markup: "{昼|ひる}ご{飯|はん}はうどんかそばにします。",
                en: "For lunch I'll go with udon or soba.",
                literal: "Lunch as-for, udon-or-soba decide-on.",
              },
              {
                jp: "今日はコーヒーだけ飲みました。",
                markup: "{今日|きょう}はコーヒーだけ{飲|の}みました。",
                en: "Today I only drank coffee.",
                literal: "Today as-for, coffee-only drank.",
                note: "を is commonly dropped after だけ in natural speech.",
              },
              {
                jp: "すみません、ちょっと見るだけです。",
                markup: "すみません、ちょっと{見|み}るだけです。",
                en: "Excuse me, I'm just looking for a moment.",
                literal: "Excuse-me, a-bit look-only is.",
                note: "Instant lifesaver when friendly shop clerks greet you!",
              },
              {
                jp: "あと五分だけ待ってください。",
                markup: "あと{五分|ごふん}だけ{待|ま}ってください。",
                en: "Please wait just five more minutes.",
                literal: "Remaining five-minutes-only wait-please.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Noun Connectors at a Glance",
            body: "• **`A と B`**: A and B (complete list, nothing left out)\n• **`A や B (など)`**: things like A and B (open-ended sample)\n• **`A か B`**: A or B (pick one)\n• **`A だけ`**: only A / just A (pairs with positive verbs)",
          },
        ],
      },
      {
        id: "picnic-basket-scene",
        heading: "Unpacking the Inokashira Picnic Basket",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Spread out on a blue picnic sheet beneath the park trees, Leo, Mika, and Kenji-san unpack their Sunday lunch. Listen to how `と`, `や〜など`, `か`, and `だけ` work together smoothly in everyday conversation.",
              "Notice especially how natural it feels to mix these connectors in one short chat: Leo uses `や〜など` when summarizing the big snack haul so he doesn't sound like he's reading a grocery receipt, switches to `か` when offering a choice between two drinks (`緑茶か麦茶`), and Kenji-san uses `と` + `だけ` (`サンドイッチとプリンだけ`) because he brought *literally* those two items and nothing else! Choosing the right connector isn't pedantic grammar—it's how Japanese speakers communicate exact nuance in a single syllable.",
              "One more bonus check for `だけ`: you can even pair `だけ` with question words or amounts to sound wonderfully polite and modest—like `少しだけ話せます` ('I can speak just a little'), `ちょっとだけ手伝ってください` ('Please help me for just a second'), or `一つだけ質問があります` ('I have just one question'). Adding `だけ` softens almost any request because it reassures the listener that you aren't asking for much.",
            ],
          },
          {
            type: "scene",
            title: "Sunday Picnic Under the Trees",
            location: "Inokashira Park · Grassy Lawn Near the Swan Boats",
            lines: [
              {
                speaker: "Mika",
                jp: "わあ、レオ、すごい量だね！何を買ってきたの？",
                markup: "わあ、レオ、すごい{量|りょう}だね！{何|なに}を{買|か}ってきたの？",
                en: "Whoa, Leo, that's a huge haul! What did you buy?",
              },
              {
                speaker: "Leo",
                jp: "おにぎりやからあげやぶどうなどを買いました！飲み物は緑茶か麦茶がありますよ。",
                markup:
                  "おにぎりやからあげやぶどうなどを{買|か}いました！{飲|の}み{物|もの}は{緑茶|りょくちゃ}か{麦茶|むぎちゃ}がありますよ。",
                en: "I bought rice balls, fried chicken, grapes, and stuff like that! For drinks we have green tea or barley tea.",
              },
              {
                speaker: "Kenji-san",
                jp: "ありがとう！私は麦茶をもらおうかな。あ、私のほうはサンドイッチとプリンだけ持ってきたよ。",
                markup:
                  "ありがとう！{私|わたし}は{麦茶|むぎちゃ}をもらおうかな。あ、{私|わたし}のほうはサンドイッチとプリンだけ{持|も}ってきたよ。",
                en: "Thanks! I'll have barley tea, I think. Oh, on my end I just brought sandwiches and custard pudding.",
              },
              {
                speaker: "Mika",
                jp: "健司さんの手作りプリン！？私、今日はプリンとサンドイッチだけで幸せかも！",
                markup:
                  "{健司|けんじ}さんの{手作|てづく}りプリン！？{私|わたし}、{今日|きょう}はプリンとサンドイッチだけで{幸|しあわ}せかも！",
                en: "Kenji-san's homemade custard pudding?! I might be happy with just pudding and sandwiches today!",
              },
            ],
            punchline:
              "Even a curious park pigeon wandered over to inspect the custard pudding, proving Kenji-san's baking transcends species.",
          },
          {
            type: "scene",
            title: "Browsing a Vintage Shop on the Walk Home",
            location: "Nakamichi-dōri · Small Ceramics Shop",
            lines: [
              {
                speaker: "Clerk",
                jp: "いらっしゃいませ！何かお探しですか。",
                markup: "いらっしゃいませ！{何|なに}かお{探|さが}しですか。",
                en: "Welcome! Are you looking for anything in particular?",
              },
              {
                speaker: "Leo",
                jp: "あ、すみません。今は見るだけです。",
                markup: "あ、すみません。{今|いま}は{見|み}るだけです。",
                en: "Oh, excuse me. I'm just looking right now.",
              },
              {
                speaker: "Mika",
                jp: "レオ、この青いお皿か白いマグカップ、健司さんへのプレゼントにいいかもね！",
                markup:
                  "レオ、この{青|あお}いお{皿|さら}か{白|しろ}いマグカップ、{健司|けんじ}さんへのプレゼントにいいかもね！",
                en: "Leo, this blue plate or white mug might be a nice gift for Kenji-san!",
              },
            ],
            punchline: "Ten minutes after saying 'just looking,' Leo walked out carrying a white ceramic mug anyway.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜と〜",
        reading: "〜と〜",
        meaning: "and (complete noun list); with [person]",
        note: "Never used between verbs or adjectives",
      },
      {
        word: "〜や〜 (など)",
        reading: "〜や〜 (など)",
        meaning: "things like ~ and ~ (etc.)",
        note: "Open-ended sample list of nouns",
      },
      { word: "〜か〜", reading: "〜か〜", meaning: "~ or ~", note: "Connects noun choices: コーヒーか紅茶" },
      { word: "〜だけ", reading: "〜だけ", meaning: "only, just", note: "Pairs cleanly with positive verbs" },
      { word: "一緒に", reading: "いっしょに", meaning: "together", note: "Often reinforces [Person] と" },
      { word: "一人で", reading: "ひとりで", meaning: "alone, by oneself", note: "Uses で, never と" },
      {
        word: "緑茶 / 麦茶",
        reading: "りょくちゃ / むぎちゃ",
        meaning: "green tea / barley tea",
        note: "Classic Japanese picnic & summer drinks",
      },
      { word: "からあげ", reading: "からあげ", meaning: "Japanese fried chicken", note: "Picnic and bento superstar" },
      {
        word: "手作り",
        reading: "てづくり",
        meaning: "handmade, homemade",
        note: "手作りプリン = homemade custard pudding",
      },
      { word: "お皿", reading: "おさら", meaning: "plate, dish", note: "Polite prefix お + 皿 (さら)" },
    ],
    miniChecks: [
      {
        id: "l23-check-ya",
        prompt:
          "You bought seven snacks at the store and want to give just two examples ('rice balls, apples, etc.'). Which sentence is best?",
        choices: [
          "おにぎりとりんごなどを買いました。",
          "おにぎりやりんごなどを買いました。",
          "おにぎりかりんごなどを買いました。",
          "おにぎりだけりんごを買いました。",
        ],
        answerIndex: 1,
        explanation: "Open-ended sample lists use や (optionally followed by など), never と.",
      },
      {
        id: "l23-check-ka",
        prompt: "How do you say 'I'll go on Saturday or Sunday'?",
        choices: [
          "土曜日と日曜日に行きます。",
          "土曜日や日曜日に行きます。",
          "土曜日か日曜日に行きます。",
          "土曜日だけ日曜日に行きます。",
        ],
        answerIndex: 2,
        explanation: "Use か between nouns to express an 'or' choice: 土曜日か日曜日.",
      },
      {
        id: "l23-check-dake",
        prompt: "A friendly shop clerk greets you and you want to say 'I'm just looking.' Which phrase fits?",
        choices: ["見るなどです。", "見るかです。", "見るだけです。", "見るとです。"],
        answerIndex: 2,
        explanation: "Plain verb + だけです means 'just [verb]ing'—見るだけです ('I'm just looking').",
      },
      {
        id: "l23-check-hitoride",
        prompt: "How do you say 'I watched a movie by myself'?",
        choices: [
          "一人と映画を見ました。",
          "一人で映画を見ました。",
          "一人や映画を見ました。",
          "一人か映画を見ました。",
        ],
        answerIndex: 1,
        explanation: "Doing something with someone uses と, while doing something alone uses 一人で.",
      },
    ],
    takeaway:
      "Match your noun connector to your exact meaning: と for complete lists (and companions), や (〜など) for open-ended samples, か for either-or choices, and だけ for crisp 'only/just' limits. And whenever you go solo, swap と for 一人で.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare と, や, か, and だけ in real text",
        reason: "See how noun connectors behave inside longer Japanese sentences.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice N5 food & shopping nouns",
        reason: "Build a deeper bank of nouns to plug into your lists and choices.",
      },
    ],
  },

  "counters-without-tears": {
    slug: "counters-without-tears",
    hook: {
      setting: "1:15 p.m. · A lively Kichijōji izakaya-style lunch counter and fruit stand down the street",
      text: "Leo tries to order two iced coffees, three train tickets, and one ridiculously expensive boxed muskmelon—and suddenly discovers that in Japanese, numbers refuse to leave the house naked. You don't just say 'three pencils' or 'two cats'; you dress the number in a tiny shape-classifier called a **counter** (**助数詞**). Pencils, umbrellas, and subway trains share **`本 (ほん)`** because they are long and cylindrical; tickets, shirts, and slices of pizza share **`枚 (まい)`** because they are flat; and Mochi claims **`匹 (ひき)`** for small animals. It sounds wild at first—until you realize English already does this ('two *sheets* of paper,' 'three *cups* of coffee') and that one universal native counter rescues you whenever you blank out!",
    },
    sections: [
      {
        id: "universal-native-counters",
        heading: "Your Emergency Parachute: ひとつ〜とお (Native Counters 1–10)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before you memorize a single specialized counter, strap on Japanese's built-in safety parachute: the **universal native counter series (`〜つ`)**. From 1 to 10, these ten words can count almost any physical object—apples, chairs, doughnuts, bags, ideas, even bakery orders—whenever you don't know (or don't need) a specialized counter!",
              "Listen to their rhythmic beat (1 through 10):\n• **1**: `ひとつ` (一つ) · **2**: `ふたつ` (二つ) · **3**: `みっつ` (三つ) · **4**: `よっつ` (四つ) · **5**: `いつつ` (五つ)\n• **6**: `むっつ` (六つ) · **7**: `ななつ` (七つ) · **8**: `やっつ` (八つ) · **9**: `ここのつ` (九つ) · **10**: `とお` (十 — notice no `つ`!)\n• **How many?**: **`いくつ`**!",
              "Walk into any bakery, ramen shop, or café in Japan, point smoothly with `これを` (Lesson 15!), and say **`これを二つください`** ('Two of these, please'). Nobody will ever blink—in fact, native speakers use `ひとつ・ふたつ・みっつ` all day long for buns, dumplings, boxes, and scoops of ice cream. (Just remember one limit: never use `〜つ` for *people* or *animals*!)",
            ],
          },
          {
            type: "examples",
            title: "The Universal 〜つ Parachute in Everyday Life",
            items: [
              {
                jp: "すみません、りんごを三つください。",
                markup: "すみません、りんごを{三|みっ}つください。",
                en: "Excuse me, three apples, please.",
                literal: "Excuse-me, apple (object) three-items please.",
                note: "Notice the natural word order: [Noun] + を + [Counter] + [Verb]!",
              },
              {
                jp: "荷物はいくつありますか。— 二つです。",
                markup: "{荷物|にもつ}はいくつありますか。— {二|ふた}つです。",
                en: "How many bags do you have? — Two.",
                literal: "Luggage as-for, how-many exist-? — Two-items is.",
              },
              {
                jp: "質問が一つあります。",
                markup: "{質問|しつもん}が{一|ひと}つあります。",
                en: "I have one question.",
                literal: "Question (subject) one-item exists.",
                note: "〜つ even counts abstract things like questions and reasons!",
              },
              {
                jp: "おにぎりを四つ買いました。",
                markup: "おにぎりを{四|よっ}つ{買|か}いました。",
                en: "I bought four rice balls.",
                literal: "Rice-balls (object) four-items bought.",
              },
            ],
          },
        ],
      },
      {
        id: "essential-ten-counters",
        heading: "The Essential Ten N5 Counters (Grouped by Shape & Job)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Once `ひとつ〜とお` has your back, just ten everyday counters cover 95% of real life in Japan. Think of them visually by shape or category:",
              "• **People — `人 (にん)`**: Watch the two special native readings! **1 person = `ひとり` (一人)**, **2 people = `ふたり` (二人)**, then regular `さんにん`, `よにん` (not *yonnin*!), `ごにん`… (`何人ですか` — How many people?).\n• **Long, cylindrical things — `本 (ほん)`**: pencils, bottles, umbrellas, bananas, trees, even trains and movies! (`いっぽん・にほん・さんぼん`)\n• **Flat, thin things — `枚 (まい)`**: paper, tickets, shirts, plates, pizza slices, photos (`いちまい・にまい・さんまい` — zero sound changes!)\n• **Small animals — `匹 (ひき)`**: cats, dogs, fish, insects (`いっぴき・にひき・さんびき`)\n• **Cups & bowls — `杯 (はい)`**: glasses of water, cups of coffee, bowls of ramen (`いっぱい・にはい・さんばい`)",
              "• **Small compact objects — `個 (こ)`**: apples, eggs, candies, erasers, boxes (`いっこ・にこ・さんこ`)\n• **Bound books & notebooks — `冊 (さつ)`**: books, manga, magazines (`いっさつ・にさつ・さんさつ`)\n• **Machines & vehicles — `台 (だい)`**: cars, bicycles, laptops, phones, TVs (`いちだい・にだい` — zero sound changes!)\n• **Building floors — `階 (かい)`**: 1st floor `いっかい`, 2nd `にかい`, 3rd `さんがい` (`何階ですか` — What floor?)\n• **Age — `歳 (さい)`**: `いっさい`, `はたち` (20 years old — famous special word!), `にじゅうごさい`.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Why Sound Changes Happen (And How to Predict Them)",
            body: "Counters starting with **H** (`ほん`, `ひき`, `はい`) are the famous shape-shifters—not to torture you, just to make speech faster!\n• **1, 6, 8, 10** snap to crisp **`っ + p`**: `いっぽん`, `ろっぽん`, `はっぽん`, `じゅっぽん` (same for `いっぴき`, `いっぱい`!)\n• **3** (and question **なん**) softens to **`b`**: `さんぼん`, `さんびき`, `さんばい`, `なんぼん`\n• **2, 4, 5, 7, 9** stay plain **`h`**: `にほん`, `よんほん`, `ごほん`!",
          },
        ],
      },
      {
        id: "counter-placement-rule",
        heading: "Where Does the Counter Sit in the Sentence?",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is a quiet habit that makes learners sound instantly natural: in English, the number hugs the noun (`three coffees`). In Japanese, the most natural spot for a counter is **floating adverbially RIGHT BEFORE THE VERB, AFTER the particle `を` or `が`**!",
              "Compare:\n• Natural everyday Japanese: **`コーヒーを二杯ください`** ('Coffee [object], two-cups please') / **`猫が三匹います`** ('Cats [subject], three-animals exist').\n• Possible, but heavier/more specific: `二杯のコーヒーをください` (sounds like 'the two specific cups of coffee').",
              "Notice that when the counter floats right before the verb, it takes **no particle after it** (`ペンを三本買いました`, never `ペンを三本を買いました`!). That clean `[Noun] を/が [Counter] [Verb]` rhythm is the heartbeat of Japanese counting.",
              "And what about asking **'how many?'** for a specific counter? Simply attach **`何 (なん)`** directly in front of the counter: **`何人 (なんにん)`** ('how many people?'), **`何本 (なんぼん)`** ('how many bottles/pencils?'), **`何枚 (なんまい)`** ('how many sheets/tickets?'), **`何匹 (なんびき)`** ('how many animals?'), **`何杯 (なんばい)`** ('how many cups?'), **`何個 (なんこ)`** ('how many small items?'), **`何冊 (なんさつ)`** ('how many books?'), **`何台 (なんだい)`** ('how many machines?'), **`何階 (なんがい)`** ('which floor?'), and **`何歳 (なんさい)`** ('how old?'). Notice how `何` triggers the exact same voiced `b/g` sound shift as `三` (`なんぼん`, `なんびき`, `なんばい`, `なんがい`)!",
              "One delightful piece of Japanese counter trivia to impress your friends at dinner: why do small animals like Mochi take `匹 (ひき)` while elephants and horses take `頭 (とう)` ('heads') and birds take `羽 (わ)` ('wings')? Because Japanese counters began as visual shortcuts for how you hold or see an object—and centuries ago, clever monks who weren't allowed to eat four-legged beasts even started counting rabbits with the bird counter `羽 (わ)`, claiming their long ears looked just like wings! Today `匹` handles almost every pet you'll meet in Tokyo, so you can save `頭` and `羽` for zoo trips.",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Say いちにん / ににん for 1 or 2 People (And Don't Add を After the Counter)",
            wrong: {
              jp: "友達がににんを来ました。ビールを二本をください。",
              markup: "{友達|ともだち}がににんを{来|き}ました。ビールを{二本|にほん}をください。",
              literal: "Wrong reading for 2 people + extra を trapped after the counter.",
            },
            right: {
              jp: "友達が二人（ふたり）来ました。ビールを二本ください。",
              markup: "{友達|ともだち}が{二人|ふたり}（ふたり）{来|き}ました。ビールを{二本|にほん}ください。",
              en: "Two friends came. Two bottles of beer, please.",
            },
            explanation:
              "1 person is ひとり and 2 people is ふたり (never いちにん / ににん). And when a counter floats after が or を before the verb, never add a second を or が after it.",
          },
          {
            type: "scene",
            title: "Ordering Lunch for Three Without Breaking a Sweat",
            location: "Kichijōji Ramen & Gyoza Counter",
            lines: [
              {
                speaker: "Server",
                jp: "いらっしゃいませ！何名様ですか。",
                markup: "いらっしゃいませ！{何名様|なんめいさま}ですか。",
                en: "Welcome! How many in your party?",
              },
              {
                speaker: "Leo",
                jp: "三人です！あの、ラーメンを三杯と、ぎょうざを二皿お願いします。",
                markup:
                  "{三人|さんにん}です！あの、ラーメンを{三杯|さんばい}と、ぎょうざを{二皿|ふたさら}お{願|ねが}いします。",
                en: "Three people! Um, three bowls of ramen and two plates of gyoza, please.",
              },
              {
                speaker: "Mika",
                jp: "おお、三杯（さんばい）が完璧に出たね！あと、お水を三杯もらえるかな。",
                markup:
                  "おお、{三杯|さんばい}（さんばい）が{完璧|かんぺき}に{出|で}たね！あと、お{水|みず}を{三杯|さんばい}もらえるかな。",
                en: "Whoa, 'sanbai' came out spotless! Also, could we get three glasses of water?",
              },
              {
                speaker: "Leo",
                jp: "うん！あ、帰りに本屋でマンガを二冊と、ペンを一本買いたいんだ。",
                markup:
                  "うん！あ、{帰|かえ}りに{本屋|ほんや}でマンガを{二冊|にさつ}と、ペンを{一本|いっぽん}{買|か}いたいんだ。",
                en: "Yep! Oh, on the way home I want to buy two manga and one pen at the bookstore.",
              },
            ],
            punchline:
              "Leo nailed さんばい, にさつ, and いっぽん in a single lunch—and only panicked briefly when the fruit stand sold muskmelons for 8,000 yen.",
          },
        ],
      },
      {
        id: "department-store-floors",
        heading: "Quick Tour of a Japanese Department Store",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Nothing tests counters faster than a Japanese department store or stationery shop—floors (`階`), books (`冊`), shirts (`枚`), and gadgets (`台`) all live under one roof. Listen to Leo and Mika hunting for a birthday card and a new umbrella.",
              "And here is the friendliest reassurance you will ever hear about Japanese counters: even native speakers occasionally pause when counting an odd-shaped object—say, a folded origami crane or a cactus in a mug—and cheerfully fall back on `ひとつ・ふたつ` or `いっこ・にこ` (`個`). You do *not* need to memorize 300 niche counters for samurai armor or bundles of firewood! Master `ひとつ〜とお` plus these ten workhorse counters (`人`, `本`, `枚`, `匹`, `杯`, `個`, `冊`, `台`, `階`, `歳`), keep your H-sound rhythm (`いっぽん / さんぼん`) handy, and you will sail through restaurants, ticket counters, bookstores, and JLPT N5 listening questions with total confidence.",
            ],
          },
          {
            type: "examples",
            title: "Everyday Counter Sentences You Will Actually Say in Japan",
            items: [
              {
                jp: "映画のチケットを二枚予約しました。",
                markup: "{映画|えいが}のチケットを{二枚|にまい}{予約|よやく}しました。",
                en: "I reserved two movie tickets.",
                literal: "Movie's ticket (object) two-flat-sheets reserved.",
                note: "Tickets are flat → 枚 (まい).",
              },
              {
                jp: "新しい自転車を一台買いたいです。",
                markup: "{新|あたら}しい{自転車|じてんしゃ}を{一台|いちだい}{買|か}いたいです。",
                en: "I want to buy one new bicycle.",
                literal: "New bicycle (object) one-machine buy-want.",
                note: "Vehicles and electronics → 台 (だい).",
              },
              {
                jp: "妹は今年二十歳（はたち）になります。",
                markup: "{妹|いもうと}は{今年|ことし}{二十歳|はたち}（はたち）になります。",
                en: "My younger sister turns twenty this year.",
                literal: "Younger-sister as-for, this-year 20-years-old becomes.",
                note: "20 years old has the famous special reading はたち!",
              },
            ],
          },
          {
            type: "scene",
            title: "Four Floors, Four Counters",
            location: "Kichijōji Department Store · Elevator Lobby",
            lines: [
              {
                speaker: "Leo",
                jp: "すみません、本屋は何階ですか。",
                markup: "すみません、{本屋|ほんや}は{何階|なんがい}ですか。",
                en: "Excuse me, what floor is the bookstore on?",
              },
              {
                speaker: "Staff",
                jp: "本屋は五階です。一階にカフェ、三階に文房具売り場がありますよ。",
                markup:
                  "{本屋|ほんや}は{五階|ごかい}です。{一階|いっかい}にカフェ、{三階|さんがい}に{文房具|ぶんぼうぐ}{売|う}り{場|ば}がありますよ。",
                en: "The bookstore is on the 5th floor. There's a café on the 1st floor and stationery on the 3rd floor.",
              },
              {
                speaker: "Mika",
                jp: "じゃあ、三階でポストカードを三枚買って、一階で傘を一本買おう！",
                markup:
                  "じゃあ、{三階|さんがい}でポストカードを{三枚|さんまい}{買|か}って、{一階|いっかい}で{傘|かさ}を{一本|いっぽん}{買|か}おう！",
                en: "Then let's buy three postcards on the 3rd floor and one umbrella on the 1st floor!",
              },
            ],
            punchline: "Every single counter matched its shape—and the elevator chimed cheerfully at さんがい (3F).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "一つ〜十 (いくつ)",
        reading: "ひとつ〜とお (いくつ)",
        meaning: "1–10 general items (how many?)",
        note: "Universal emergency counter for objects",
      },
      {
        word: "〜人 (一人・二人)",
        reading: "〜にん (ひとり・ふたり)",
        meaning: "counter for people",
        note: "Watch ひとり (1), ふたり (2), よにん (4)",
      },
      {
        word: "〜本",
        reading: "〜ほん / ぽん / ぼん",
        meaning: "long cylindrical objects",
        note: "いっぽん (1), さんぼん (3), ろっぽん (6)",
      },
      {
        word: "〜枚",
        reading: "〜まい",
        meaning: "flat thin objects",
        note: "Paper, tickets, shirts, plates; no sound changes",
      },
      {
        word: "〜匹",
        reading: "〜ひき / ぴき / びき",
        meaning: "small animals",
        note: "いっぴき (1), さんびき (3), ろっぴき (6)",
      },
      {
        word: "〜杯",
        reading: "〜はい / ぱい / ばい",
        meaning: "cups, glasses, bowls",
        note: "いっぱい (1), さんばい (3)",
      },
      { word: "〜個", reading: "〜こ", meaning: "small compact items", note: "いっこ (1), ろっこ (6), じゅっこ (10)" },
      { word: "〜冊", reading: "〜さつ", meaning: "bound books, notebooks, manga", note: "いっさつ (1), はっさつ (8)" },
      {
        word: "〜台",
        reading: "〜だい",
        meaning: "machines, vehicles, electronics",
        note: "Cars, bikes, laptops; no sound changes",
      },
      {
        word: "〜階 / 〜歳",
        reading: "〜かい / 〜さい",
        meaning: "building floors / years of age",
        note: "3rd floor = さんがい; 20 years old = はたち",
      },
    ],
    miniChecks: [
      {
        id: "l24-check-hon",
        prompt: "Which counter do you use for 3 pencils, 1 umbrella, or 2 bottles of tea?",
        choices: ["〜枚 (まい)", "〜本 (ほん)", "〜匹 (ひき)", "〜冊 (さつ)"],
        answerIndex: 1,
        explanation:
          "Long, cylindrical items like pencils, umbrellas, and bottles take 〜本 (いっぽん, にほん, さんぼん).",
      },
      {
        id: "l24-check-people",
        prompt: "How do you pronounce 'two people' (二人) and 'four people' (四人)?",
        choices: ["ににん / しにん", "ふたり / よにん", "ふたり / よんにん", "ににん / よにん"],
        answerIndex: 1,
        explanation:
          "Two people is ふたり (irregular native reading) and four people is よにん (drops the ん from よん).",
      },
      {
        id: "l24-check-order",
        prompt: "Which sentence uses the most natural counter placement for 'I bought two shirts'?",
        choices: [
          "シャツを二枚を買いました。",
          "シャツを二枚買いました。",
          "シャツ二枚を買いました。",
          "シャツを二本買いました。",
        ],
        answerIndex: 1,
        explanation:
          "Flat items like shirts take 枚, and the counter floats cleanly after を right before the verb with no second を.",
      },
      {
        id: "l24-check-sanbai",
        prompt: "How is 三杯 ('three cups / bowls') pronounced?",
        choices: ["さんはい", "さんぱい", "さんばい", "みはい"],
        answerIndex: 2,
        explanation: "H-counters (ほん, ひき, はい) voice to b- after 3 (さん): さんぼん, さんびき, さんばい.",
      },
    ],
    takeaway:
      "Keep the universal native counter ひとつ〜とお as your everyday safety net, learn the ten high-frequency shape counters (人, 本, 枚, 匹, 杯, 個, 冊, 台, 階, 歳), remember the H-counter sound rhythm (1/6/8/10 → っp, 3 → b), and float counters cleanly after を or が right before the verb.",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Check counter readings & audio",
        reason: "Verify tricky sound-change pairs like いっぽん/さんぼん and 一人/二人.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N5 everyday objects & counters",
        reason: "Practice matching common nouns to their natural counter families.",
      },
    ],
  },
};
