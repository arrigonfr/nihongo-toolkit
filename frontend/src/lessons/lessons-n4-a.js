// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "casual-speech-without-dueling-boss": {
    slug: "casual-speech-without-dueling-boss",
    hook: {
      setting:
        "10:12 a.m. · Office breakroom, where Leo just finished binging three episodes of a samurai anime the night before",
      text: "Welcome to **Stage 3 · Everyday Momentum (JLPT N4)**! Fresh off an anime marathon, Leo strolls into the office breakroom, sees Buchō Takahashi reaching for the last canned coffee, and cheerfully tries out the casual Japanese he heard on TV: **`それ、飲むの？おいしいよ！`** Silence falls over the microwave. Buchō laughs warmly—he knows Leo is still learning—yet Sato-san gently whispers afterward that dropping `です/ます` with your department manager feels a bit like casually challenging him to a wooden-sword duel. Still, mastering **plain forms** isn't optional: you need them for friends, family, *and* virtually every N4–N1 grammar structure (`と思う`, `〜前に`, `〜とき`, `〜んです`)! Let's build all four plain forms cleanly and map the social radar of **`うち` (in-group)** vs. **`そと` (out-group)**.",
    },
    sections: [
      {
        id: "four-plain-forms",
        heading: "Building All Four Plain Forms (Verbs, Adjectives & Nouns)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of **`です / ます`** as wearing a neat blazer and tie, and **plain forms (`普通形`)** as wearing your everyday t-shirt and jeans. You already secretly built three of the four plain verb forms back in Stage 2 (N5)! Put all four side by side and notice how clean the whole system is:",
              "1. **Plain Present Positive (Dictionary Form)**: `食べる`, `飲む`, `行く`, `する`, `来る` (replaces `〜ます`)\n2. **Plain Present Negative (`ない`-form)**: `食べない`, `飲まない`, `行かない`, `しない`, `来ない`, and irregular `ある` → **`ない`** (replaces `〜ません`)\n3. **Plain Past Positive (`た`-form)**: `食べた`, `飲んだ`, `行った`, `した`, `来た` (replaces `〜ました`)\n4. **Plain Past Negative (`なかった`-form)**: Simply treat **`ない`** like an い-adjective—drop final `い` and add **`かった`**! `食べない` → **`食べなかった`**, `飲まない` → **`飲まなかった`**, `行かない` → **`行かなかった`**, `しない` → **`しなかった`**, `来ない` → **`来なかった`** (replaces `〜ませんでした`)!",
              "Now check **い-adjectives**, **な-adjectives**, and **nouns**—even simpler!\n• **い-adjectives**: literally just **chop off `です`**! `高い` / `高くない` / `高かった` / `高くなかった` (and irregular `いい` / `よくない` / `よかった` / `よくなかった`). Remember: **NEVER add `だ` after an い-adjective!**\n• **な-adjectives & Nouns**: swap `です` → **`だ`**, `じゃないです` → **`じゃない`**, `でした` → **`だった`**, `じゃなかったです` → **`じゃなかった`** (`静かだ / 静かじゃない / 静かだった / 静かじゃなかった`; `雨だ / 雨じゃない / 雨だった / 雨じゃなかった`).",
              "Notice why plain forms are the engine room of JLPT N4: even when you are speaking *politely* to Buchō Takahashi, everything *inside* a complex sentence (`雨が降らなかったと思います` — 'I think it didn't rain'; `静かだった喫茶店` — 'the café that was quiet') uses plain forms, keeping polite `です / ます` strictly at the very end!",
            ],
          },
          {
            type: "examples",
            title: "Polite vs. Plain Across All Four Tenses",
            items: [
              {
                jp: "昨日はあまり寝なかったよ。",
                markup: "{昨日|きのう}はあまり{寝|ね}なかったよ。",
                en: "I didn't sleep much yesterday.",
                literal: "Yesterday as-for, not-much didn't-sleep-hey.",
                note: "Plain past negative: 寝ない → 寝なかった (replaces 寝ませんでした).",
              },
              {
                jp: "あの映画、ぜんぜん怖くなかった！",
                markup: "あの{映画|えいが}、ぜんぜん{怖|こわ}くなかった！",
                en: "That movie wasn't scary at all!",
                literal: "That movie, not-at-all wasn't-scary!",
                note: "い-adjective plain past negative simply drops です.",
              },
              {
                jp: "先週の日曜日はすごく暇だったんだ。",
                markup: "{先週|せんしゅう}の{日曜日|にちようび}はすごく{暇|ひま}だったんだ。",
                en: "Last Sunday I had tons of free time, you see.",
                literal: "Last-week's Sunday as-for, super free-was-nda.",
                note: "な-adjective plain past: 暇でした → 暇だった.",
              },
              {
                jp: "あ、今日って水曜日じゃないよ、木曜日だよ！",
                markup: "あ、{今日|きょう}って{水曜日|すいようび}じゃないよ、{木曜日|もくようび}だよ！",
                en: "Oh, today isn't Wednesday, it's Thursday!",
                literal: "Oh, today-speaking-of Wednesday isn't-hey, Thursday is-hey!",
                note: "Noun plain negative (じゃない) and positive (だ).",
              },
            ],
          },
        ],
      },
      {
        id: "past-continuous-te-ita",
        heading: "Narrating Past Ongoing Actions & States: 〜ていた (Spoken 〜てた)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in Lesson 28, you mastered `〜ている` ('am doing / live in / am wearing'). Now put `いる` into past tense—polite **`〜ていました`** or plain **`〜ていた`** (often shortened to **`〜てた`** in brisk speech!)—and you unlock smooth storytelling about the past!",
              "Just like `〜ている`, **`〜ていた`** handles all three jobs in the past:\n• **Past action in progress ('was doing')**: `電話が鳴ったとき、シャワーを浴びていた` ('When the phone rang, I was taking a shower.')\n• **Past habit ('used to do')**: `子供のころ、毎朝ピアノを練習していた` ('When I was a kid, I used to practice piano every morning.')\n• **Past state ('was in a state of')**: `さっきまで窓が開いていたのに` ('The window was open just a second ago!')",
              "Compare **`昨日、本を読みました`** ('Yesterday I read a book' — completed single event) against **`昨日、八時に本を読んでいました`** ('Yesterday at 8:00 I was reading a book' — camera zooming into the middle of the scene!). Adding `〜ていた` to your storytelling toolkit immediately gives your Japanese real cinematic depth.",
            ],
          },
          {
            type: "examples",
            title: "Zooming Into Past Scenes With 〜ていた / 〜ていました",
            items: [
              {
                jp: "さっき駅の前でミカさんと話していました。",
                markup: "さっき{駅|えき}の{前|まえ}でミカさんと{話|はな}していました。",
                en: "A moment ago I was talking with Mika in front of the station.",
                literal: "A-moment-ago station's front-at Mika-san-with was-talking.",
              },
              {
                jp: "大学時代、ずっと東京に住んでいたんだ。",
                markup: "{大学時代|だいがくじだい}、ずっと{東京|とうきょう}に{住|す}んでいたんだ。",
                en: "During my university days, I lived in Tokyo the whole time.",
                literal: "College-era, whole-time Tokyo-in was-living-nda.",
                note: "Describes a past ongoing state or period of life.",
              },
              {
                jp: "雨が降っていたから、タクシーで帰ったよ。",
                markup: "{雨|あめ}が{降|ふ}っていたから、タクシーで{帰|かえ}ったよ。",
                en: "Because it was raining, I took a taxi home.",
                literal: "Rain was-falling-because, taxi-by returned-home.",
              },
              {
                jp: "そのニュースは全然知らなかった！",
                markup: "そのニュースは{全然|ぜんぜん}{知|し}らなかった！",
                en: "I didn't know that news at all!",
                literal: "That news as-for, not-at-all didn't-know!",
                note: "Remember: negative 'didn't know' stays 知らなかった (not 知っていなかった).",
              },
            ],
          },
        ],
      },
      {
        id: "uchi-vs-soto-register",
        heading: "Social Radar: うち (In-Group) vs. そと (Out-Group)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now for the million-yen question that saved Leo from a breakroom sword duel: **when should you actually speak in plain forms (`ため口` — casual speech) instead of polite `です / ます`?**",
              "Japanese social distance revolves around **`うち` (内 — inside / your inner circle)** and **`そと` (外 — outside / everyone else)**:\n• **Speak POLITE (`です / ます`)** with strangers, shop staff, teachers, bosses (`部長`), older coworkers (`先輩`), and anyone you just met—even if they are your exact age! Switching to casual speech without an invitation feels startlingly abrupt.\n• **Speak PLAIN (`普通形`)** with close friends of the same age (like Mika!), family members, children, pets (Mochi!), and in your own internal diary or muttered thoughts (`あ、雨だ！` — 'Oh, it's raining!').",
              "What if you're getting close to a coworker or new friend and want to drop `です / ます` warmly? Wait until they say **`敬語じゃなくていいよ！ため口で話そう`** ('You don't need polite speech—let's talk casually!'), or ask politely **`ため口で話してもいいですか`** ('May we speak casually?'). And notice one lovely real-world middle ground: when a friendly boss like Buchō Takahashi or an older mentor like Kenji-san speaks *casually* to you, it's a warm sign of affection—and you normally **keep replying in polite `です / ます`** out of affectionate respect!",
            ],
          },
          {
            type: "pitfall",
            title: "Watch Two Classic Casual Traps: Bare か Questions & い-Adjective + だ!",
            wrong: {
              jp: "これ、おいしいだ？どこへ行くか？",
              markup: "これ、おいしいだ？どこへ{行|い}くか？",
              literal: "い-adjective + だ is ungrammatical, and bare か in casual questions sounds gruff/hostile.",
            },
            right: {
              jp: "これ、おいしい？どこへ行くの？",
              markup: "これ、おいしい？どこへ{行|い}くの？",
              en: "Is this delicious? Where are you going?",
            },
            explanation:
              "In casual speech, never add だ after い-adjectives, and drop か from casual questions—just raise your intonation (行く？ / おいしい？) or add a soft の？ (どこ行くの？).",
          },
          {
            type: "callout",
            kind: "culture",
            title: "Why Anime Japanese Trips Up Real-Life Beginners",
            body: "Action anime characters are usually teenagers fighting monsters together—so they speak 100% intense `うち` slang (`お前`, `〜だぜ`, `行くか！`). In a real Tokyo office, polite **`です / ます`** is your superhero cape: it protects you from accidental rudeness while you build genuine friendships that naturally graduate into casual speech!",
          },
        ],
      },
      {
        id: "breakroom-recovery-scene",
        heading: "Surviving the Breakroom & Switching Gears Smoothly",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch how Leo gracefully switches between polite `です / ます` with Buchō Takahashi at 10:15 a.m. and relaxed, warm plain forms with Mika at 6:30 p.m.—the exact code-switching muscle that defines JLPT N4 fluency.",
              "Notice one extra real-life detail in casual speech that often surprises learners: friends frequently **drop particles like `は`, `を`, and `が`** when context makes the meaning obvious! So `ご飯を食べた？` becomes breezy `ご飯食べた？` ('Did you eat?'), and `これはおいしいね` becomes `これ、おいしいね！`. Keep your full particles intact whenever you write or speak politely—and let your ears relax when friends drop them over yakitori or coffee!",
            ],
          },
          {
            type: "scene",
            title: "The Office Breakroom Code-Switch",
            location: "Leo's Office · 4th Floor Breakroom",
            lines: [
              {
                speaker: "Leo",
                jp: "部長、さっきは失礼しました！昨夜アニメを見ていたので、つい普通形が出てしまいました……",
                markup:
                  "{部長|ぶちょう}、さっきは{失礼|しつれい}しました！{昨夜|さくや}アニメを{見|み}ていたので、つい{普通形|ふつうけい}が{出|で}てしまいました……",
                en: "Buchō, excuse me for earlier! Because I was watching anime last night, plain form accidentally slipped out…",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "ははは、ぜんぜん気にしてないよ！むしろ日本語がどんどん自然になってきてうれしいね。",
                markup:
                  "ははは、ぜんぜん{気|き}にしてないよ！むしろ{日本語|にほんご}がどんどん{自然|しぜん}になってきてうれしいね。",
                en: "Hahaha, I don't mind at all! Actually, I'm happy your Japanese keeps getting more and more natural.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！あ、部長は昨日、新しいラーメン屋へ行かれたんですか。",
                markup:
                  "ありがとうございます！あ、{部長|ぶちょう}は{昨日|きのう}、{新|あたら}しいラーメン{屋|や}へ{行|い}かれたんですか。",
                en: "Thank you! Oh, did you go to the new ramen shop yesterday, Buchō?",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "行こうと思ってたんだけど、すごい行列だったから諦めたんだよ。",
                markup:
                  "{行|い}こうと{思|おも}ってたんだけど、すごい{行列|ぎょうれつ}だったから{諦|あきら}めたんだよ。",
                en: "I was thinking of going, but there was a huge line so I gave up.",
              },
            ],
            punchline:
              "Buchō spoke warmly in casual Japanese, Leo stayed cleanly polite, and nobody drew a wooden sword.",
          },
          {
            type: "scene",
            title: "Relaxed Plain-Form Recap With Mika",
            location: "Walk Home From Kichijōji Station · 6:30 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "あはは、部長にため口で話しちゃったの？でも優しい部長でよかったね！",
                markup:
                  "あはは、{部長|ぶちょう}にため{口|ぐち}で{話|はな}しちゃったの？でも{優|やさ}しい{部長|ぶちょう}でよかったね！",
                en: "Ahaha, you accidentally used casual speech with Buchō? Good thing he's such a kind boss!",
              },
              {
                speaker: "Leo",
                jp: "うん、本当に焦ったよ！でも、普通形がちゃんと作れるようになったってことだよね？",
                markup:
                  "うん、{本当|ほんとう}に{焦|あせ}ったよ！でも、{普通形|ふつうけい}がちゃんと{作|つく}れるようになったってことだよね？",
                en: "Yeah, I seriously panicked! Still, it means I've gotten able to build plain forms properly, right?",
              },
              {
                speaker: "Mika",
                jp: "そうそう！今夜はこはくでコーヒー飲みながら、N4の勉強もしようか。",
                markup: "そうそう！{今夜|こんや}はこはくでコーヒー{飲|の}みながら、N4の{勉強|べんきょう}もしようか。",
                en: "Exactly! Tonight let's drink coffee at Kohaku and do some N4 studying too.",
              },
            ],
            punchline:
              "Leo now carries both jackets—crisp polite です/ます for the office, and relaxed plain forms for friends and complex grammar.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "普通形",
        reading: "ふつうけい",
        meaning: "plain form (casual / dictionary-style grammar)",
        note: "Essential for both casual speech and embedded N4–N1 grammar",
      },
      {
        word: "ため口",
        reading: "ためぐち",
        meaning: "casual speech (dropping です/ます)",
        note: "ため口で話してもいい？ = Can we speak casually?",
      },
      {
        word: "うち / そと",
        reading: "うち / そと",
        meaning: "in-group / out-group",
        note: "Core Japanese social distance concept",
      },
      {
        word: "〜ていた (〜てた)",
        reading: "〜ていた",
        meaning: "was doing; used to do; was in a state of",
        note: "Past form of 〜ている",
      },
      {
        word: "つい",
        reading: "つい",
        meaning: "unintentionally, accidentally",
        note: "つい言ってしまった = I accidentally let it slip",
      },
      {
        word: "気にする",
        reading: "きにする",
        meaning: "to mind, worry about",
        note: "気にしないで = Don't worry about it!",
      },
      {
        word: "行列",
        reading: "ぎょうれつ",
        meaning: "long line, queue (outside a shop)",
        note: "Tokyo's #1 indicator of a legendary ramen shop",
      },
      { word: "諦める", reading: "あきらめる", meaning: "to give up", note: "Ichidan verb → 諦めた / 諦めないで" },
      { word: "焦る", reading: "あせる", meaning: "to panic, feel flustered", note: "Godan る verb → 焦った" },
      {
        word: "むしろ",
        reading: "むしろ",
        meaning: "rather, on the contrary",
        note: "Great natural connector for contrasting reactions",
      },
    ],
    miniChecks: [
      {
        id: "l41-check-past-neg",
        prompt: "What is the plain past negative of 食べる ('did not eat')?",
        choices: ["食べませんでした", "食べないだった", "食べなかった", "食べなくた"],
        answerIndex: 2,
        explanation: "Turn the ない-form into past like an い-adjective: 食べない → 食べなかった.",
      },
      {
        id: "l41-check-casual-q",
        prompt: "How do you casually ask your close friend 'Are you going to the party tomorrow?'",
        choices: [
          "明日、パーティーへ行くか？",
          "明日、パーティーへ行く？",
          "明日、パーティーへ行くだ？",
          "明日、パーティーへ行きますか？",
        ],
        answerIndex: 1,
        explanation:
          "Casual yes/no questions drop か and use rising intonation (行く？ or 行くの？); bare か sounds gruff.",
      },
      {
        id: "l41-check-i-adj-da",
        prompt: "Which casual sentence is grammatically CORRECT?",
        choices: [
          "このラーメンはおいしいだ！",
          "昨日はとても寒いだった。",
          "この部屋は静かだったよ。",
          "あの映画は高いだと思った。",
        ],
        answerIndex: 2,
        explanation:
          "Never attach だ / だった to い-adjectives! な-adjectives like 静か take だ / だった in plain form.",
      },
      {
        id: "l41-check-teita",
        prompt: "Which sentence means 'When you called, I was cooking dinner'?",
        choices: [
          "電話があったとき、晩ご飯を作りました。",
          "電話があったとき、晩ご飯を作っていました。",
          "電話があったとき、晩ご飯を作ります。",
          "電話があったとき、晩ご飯を作らないでいた。",
        ],
        answerIndex: 1,
        explanation: "Past action in progress at a specific moment uses 〜ていた / 〜ていました.",
      },
    ],
    takeaway:
      "Plain forms (dictionary, ない, た, なかった; い-adjectives dropping です; nouns/な-adjectives using だ/じゃない/だった/じゃなかった) plus past continuous 〜ていた are the backbone of both casual friendships and every complex N4–N1 grammar clause. Keep polite です/ます for out-group (そと) settings like bosses and strangers, and switch to casual speech smoothly once you're inside the うち circle.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill all four plain verb & adjective forms",
        reason: "Build instant speed on dictionary, ない, た, and なかった forms.",
      },
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Compare polite vs. plain tables side by side",
        reason: "Check any verb or adjective's full plain conjugation matrix.",
      },
    ],
  },

  "casual-questions-and-wondering": {
    slug: "casual-questions-and-wondering",
    hook: {
      setting: "7:35 p.m. · A smoky, cozy yakitori counter in Harmonica Yokocho, Kichijōji",
      text: "Sitting shoulder-to-shoulder with Mika over sizzling chicken skewers and cold oolong tea, Leo notices that real casual Japanese doesn't just end with plain verbs—it's packed with tiny, expressive endings that invite agreement, ask gentle questions, or let you think out loud! The chef leans over and asks **`もう一本食べるかい？`** ('Want one more skewer?'). Mika bites into a crispyねぎま and grins, **`すごくおいしいじゃないか！`** ('Isn't this super delicious?!'). And Leo stares at the glowing lanterns outside wondering, **`明日、晴れるかなあ`** ('I wonder if it'll be sunny tomorrow…'). Today we unpack four expressive N4 endings: **`じゃないか / ではないか`**, **`かな`**, **`かしら`**, and **`かい`**.",
    },
    sections: [
      {
        id: "janai-ka-confirmation",
        heading: "Seeking Agreement & 'Hey, Let's!': じゃないか / ではないか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Don't let the negative word `じゃない` fool you! When you tack **`じゃないか`** (spoken casual: **`じゃない`** with rising tone, or **`じゃん`** among younger Tokyo speakers!) onto a plain sentence, it doesn't mean 'is not'—it means **'Isn't it?! / Right?! / Look, it IS!'**",
              "Watch the **three lively jobs** of **`じゃないか`** (formal/written version: **`ではないか`**):\n1. **Surprised discovery / 'Look, it IS!'**: You peek outside and see blue sky: **`あ、晴れてるじゃないか！`** ('Hey, it's sunny out!'). You taste a homemade curry: **`すごくおいしいじゃないか！`** ('Hey, this is really delicious!').\n2. **Warm confirmation / 'Didn't I tell you?'**: **`ほら、間に合ったじゃないか！`** ('See, we made it in time after all!').\n3. **Enthusiastic suggestion ('Why don't we ~? / Let's ~!')**: Attached to the **volitional form** (coming in full in Lesson 53, like `行こう` 'let's go'), **`行こうじゃないか`** means 'Come on, let's go!'—warm, dramatic, and full of spirit!",
              "Connection is effortless: attach **`じゃないか`** directly to plain verbs (`降ってるじゃないか`), い-adjectives (`高いじゃないか`), and bare nouns / な-adjectives without `だ` (`雨じゃないか`, `便利じゃないか`). In polite speech, simply upgrade to **`じゃないですか`** (`すごく上手じゃないですか！` — 'Hey, you're super good at this!').",
            ],
          },
          {
            type: "examples",
            title: "Expressive じゃないか / じゃないですか in Real Life",
            items: [
              {
                jp: "わあ、もう桜が咲いているじゃないか！",
                markup: "わあ、もう{桜|さくら}が{咲|さ}いているじゃないか！",
                en: "Whoa, the cherry blossoms are already blooming!",
                literal: "Whoa, already cherry-blossoms blooming isn't-it!",
                note: "Captures genuine surprise and delight at something right in front of you.",
              },
              {
                jp: "レオさん、漢字がすごくきれいじゃないですか！",
                markup: "レオさん、{漢字|かんじ}がすごくきれいじゃないですか！",
                en: "Leo, your kanji is super neat, isn't it!",
                literal: "Leo-san, kanji super clean isn't-it-polite!",
                note: "Polite version じゃないですか is an awesome, enthusiastic compliment!",
              },
              {
                jp: "ほら、傘を持ってきてよかったじゃない！",
                markup: "ほら、{傘|かさ}を{持|も}ってきてよかったじゃない！",
                en: "See, wasn't it a good thing we brought umbrellas!",
                literal: "Look, umbrella bringing was-good isn't-it!",
                note: "In casual conversation, dropping か (〜じゃない！) sounds softer and warmer.",
              },
              {
                jp: "この計画には少し問題があるのではないか。",
                markup: "この{計画|けいかく}には{少|すこ}し{問題|もんだい}があるのではないか。",
                en: "Isn't there a bit of a problem with this plan?",
                literal: "This plan-in a-bit problem exists isn't-it (formal).",
                note: "Formal/written ではないか often appears in essays, news, and meetings.",
              },
            ],
          },
        ],
      },
      {
        id: "wondering-kana-kashira",
        heading: "Thinking Out Loud: かな & Feminine かしら ('I Wonder…')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Humans spend half the day asking tiny questions to the air around them: 'I wonder if it'll rain,' 'I wonder where my keys went,' 'I wonder if this shop is open.' In Japanese, **`かな`** (often stretched to **`かなあ`**) is the universal, gender-neutral way to **wonder out loud**—and it also doubles as a super-soft, zero-pressure way to ask a friend a question!",
              "• **Wondering to yourself**: **`明日、晴れるかなあ`** ('I wonder if it'll be sunny tomorrow…'), **`もう閉まったかな`** ('I wonder if it already closed…').\n• **Softening a question to a friend**: **`ちょっと手伝ってくれるかな`** ('I wonder if you might help me a bit?'), **`どれがいいかな`** ('Which one do you think is good?'). Notice how gentle `かな` feels—you aren't cornering the other person; you're inviting them to think together with you!",
              "Now meet **`かしら`**: it means the **exact same thing as `かな`** ('I wonder…'), with a distinctly **soft, refined feminine nuance** (`これでいいのかしら` — 'I wonder if this is all right…', `雨が降るかしら` — 'I wonder if it'll rain…'). Today, younger women in Tokyo usually use `かな` in everyday chat, while `かしら` remains super common among older women, in novels, dramas, and anime—so recognizing `かしら` immediately lets you read character personality and tone on the first syllable!",
              "Both `かな` and `かしら` attach cleanly to **plain forms**, dropping `だ` after nouns and な-adjectives (`雨かな`, `大丈夫かな`, `暇かしら`, never `雨だかな`!).",
            ],
          },
          {
            type: "pitfall",
            title: "Drop だ Before かな, かしら & じゃないか!",
            wrong: {
              jp: "この店は休みだかな？大丈夫だかしら。",
              markup: "この{店|みせ}は{休|やす}みだかな？{大丈夫|だいじょうぶ}だかしら。",
              literal: "Keeping だ before かな / かしら sounds ungrammatical.",
            },
            right: {
              jp: "この店は休みかな？大丈夫かしら。",
              markup: "この{店|みせ}は{休|やす}みかな？{大丈夫|だいじょうぶ}かしら。",
              en: "I wonder if this shop is closed? I wonder if it's okay.",
            },
            explanation:
              "Nouns and な-adjectives drop だ before かな, かしら, じゃないか, and かい (休みかな, 大丈夫かな, 静かじゃないか).",
          },
        ],
      },
      {
        id: "soft-casual-kai",
        heading: "The Gentle Casual Question Marker: かい",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember in Lesson 41 we warned that bare `か` in casual speech (`行くか？`) can sound gruff? So how do warm, older mentors like **Kenji-san** or a friendly neighborhood yakitori master ask gentle casual yes/no questions? They use **`かい`**!",
              "• **`もう一杯飲むかい？`** ('Want to drink another cup?')\n• **`仕事には慣れたかい？`** ('Have you gotten used to work?')\n• **`寒くないかい？`** ('Aren't you cold?')",
              "Keep two super-clean rules in mind for **`かい`**:\n1. **Use `かい` ONLY for YES/NO questions**—never with question words like `何`, `どこ`, or `だれ`! (If there's a question word, friendly older men switch to **`だい`**, as in Kenji-san's `どうしたんだい？` from Lesson 39!)\n2. **Nuance**: `かい` carries a warm, slightly paternal or mentor-like masculine vibe—mostly used by men talking to younger friends, family, or regulars. As a learner, you rarely need to *produce* `かい` yourself (plain rising tone `行く？` or polite `行きますか` fits everyone!), yet recognizing `かい` immediately lets you feel the warmth when Kenji-san or a shopkeeper chats with you!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Casual Endings at a Glance",
            body: "• **`じゃないか / じゃないですか`**: 'Isn't it?! / Look, it IS!' (surprise, confirmation, enthusiasm)\n• **`かな (かなあ)`**: 'I wonder…' (universal, soft musing or gentle question)\n• **`かしら`**: 'I wonder…' (soft, refined feminine equivalent of `かな`)\n• **`かい`**: Gentle casual yes/no question (warm, mentor-like masculine tone; never with wh-words!)",
          },
        ],
      },
      {
        id: "yakitori-counter-evening",
        heading: "Evening Banter at Harmonica Yokocho",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pull up a wooden stool next to Leo and Mika at a tiny six-seat yakitori stall in Kichijōji's Harmonica Yokocho, where the grill master, Mika, and a regular auntie next door showcase `じゃないか`, `かな`, `かしら`, and `かい` in full stereo.",
              "Pay special attention to how the exact same idea changes costume across speakers at one tiny counter: the master asks Leo warmly with `仕事帰りかい？`, Mika wonders over her skewer order with `どっちにしようかな`, the regular auntie muses gently with `雨が降ってきたかしら`, and Leo celebrates with polite-enthusiastic `おいしいじゃないですか！`. None of these endings are 'better' or 'worse'—they are musical instruments in the same band, and hearing all four in one room trains your ear to read warmth, humor, and closeness in real Japanese instantly.",
              "One final listening bonus: in casual Tokyo speech, you will also hear young friends shorten `じゃないか` all the way down to **`じゃん`** (`すごくおいしいじゃん！` — 'Hey, this is super good!'). Keep **`じゃないですか`** for polite enthusiasm and **`かな`** for wondering aloud, and you'll fit right in at any counter in Kichijōji.",
            ],
          },
          {
            type: "scene",
            title: "Sizzling Skewers & Warm Banter",
            location: "Harmonica Yokocho · Six-Seat Yakitori Counter",
            lines: [
              {
                speaker: "Master",
                jp: "いらっしゃい！お兄さん、今日も仕事帰りかい？",
                markup: "いらっしゃい！お{兄|にい}さん、{今日|きょう}も{仕事帰|しごとがえ}りかい？",
                en: "Welcome! Coming straight from work today too, young man?",
              },
              {
                speaker: "Leo",
                jp: "はい！お疲れさまです。うわあ、このつくね、すごくおいしいじゃないですか！",
                markup: "はい！お{疲|つか}れさまです。うわあ、このつくね、すごくおいしいじゃないですか！",
                en: "Yes! Good evening. Whoa, this chicken meatball skewer is seriously delicious!",
              },
              {
                speaker: "Mika",
                jp: "でしょ？あ、次は塩とタレ、どっちにしようかな。",
                markup: "でしょ？あ、{次|つぎ}は{塩|しお}とタレ、どっちにしようかな。",
                en: "Right? Oh, for the next one, I wonder whether I should go with salt or sweet sauce.",
              },
              {
                speaker: "Regular Auntie",
                jp: "あら、外、少し雨が降ってきたかしら。傘、持ってきているわよね？",
                markup:
                  "あら、{外|そと}、{少|すこ}し{雨|あめ}が{降|ふ}ってきたかしら。{傘|かさ}、{持|も}ってきているわよね？",
                en: "Oh my, I wonder if it's started raining a bit outside. You brought umbrellas, right?",
              },
              {
                speaker: "Leo",
                jp: "はい、今日はちゃんと折りたたみ傘を持っていますよ！ほら、成長したじゃないですか！",
                markup:
                  "はい、{今日|きょう}はちゃんと{折|お}りたたみ{傘|かさ}を{持|も}っていますよ！ほら、{成長|せいちょう}したじゃないですか！",
                en: "Yes, today I properly have my folding umbrella! See, I've grown up, haven't I!",
              },
            ],
            punchline:
              "The grill master laughed and tossed an extra grilled green-onion skewer onto Leo's plate as a 'finally remembered his umbrella' bonus.",
          },
          {
            type: "scene",
            title: "Strolling Under the Arcade Lanterns",
            location: "Harmonica Yokocho · Heading Home",
            lines: [
              {
                speaker: "Mika",
                jp: "あのお店、安くておいしくて最高だったね！また来週も行こうかな。",
                markup:
                  "あのお{店|みせ}、{安|やす}くておいしくて{最高|さいこう}だったね！また{来週|らいしゅう}も{行|い}こうかな。",
                en: "That shop was cheap, delicious, and the best! I wonder if I'll go again next week too.",
              },
              {
                speaker: "Leo",
                jp: "賛成！次は健司さんも誘ってみようじゃないか！",
                markup: "{賛成|さんせい}！{次|つぎ}は{健司|けんじ}さんも{誘|さそ}ってみようじゃないか！",
                en: "Agreed! Next time, let's invite Kenji-san too!",
              },
              {
                speaker: "Mika",
                jp: "あはは、急にドラマの主人公みたい！でも、健司さん絶対喜ぶと思うよ。",
                markup:
                  "あはは、{急|きゅう}にドラマの{主人公|しゅじんこう}みたい！でも、{健司|けんじ}さん{絶対|ぜったい}{喜|よろこ}ぶと{思|おも}うよ。",
                en: "Ahaha, you suddenly sounded like a TV drama hero! Still, I think Kenji-san will definitely be delighted.",
              },
            ],
            punchline:
              "Two happy regulars disappeared into the drizzle—both armed with folding umbrellas and four brand-new casual endings.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜じゃないか / ではないか",
        reading: "〜じゃないか / ではないか",
        meaning: "Isn't it?! / Look, it IS! / Let's!",
        note: "Polite spoken version: 〜じゃないですか",
      },
      {
        word: "〜かな (かなあ)",
        reading: "〜かな",
        meaning: "I wonder…; soft question marker",
        note: "Gender-neutral; drops だ after nouns & な-adjectives",
      },
      {
        word: "〜かしら",
        reading: "〜かしら",
        meaning: "I wonder… (soft, feminine)",
        note: "Same grammar as かな, common in novels, dramas & older female speech",
      },
      {
        word: "〜かい",
        reading: "〜かい",
        meaning: "gentle casual yes/no question marker",
        note: "Warm masculine/mentor tone; never used with wh-question words",
      },
      {
        word: "焼き鳥",
        reading: "やきとり",
        meaning: "grilled chicken skewers",
        note: "Ordered either 塩 (salt) or タレ (sweet soy glaze)",
      },
      {
        word: "仕事帰り",
        reading: "しごとがえり",
        meaning: "on the way home from work",
        note: "仕事 (work) + 帰り (way home)",
      },
      {
        word: "折りたたみ傘",
        reading: "おりたたみがさ",
        meaning: "folding umbrella",
        note: "Essential Tokyo commuter gear",
      },
      {
        word: "成長する",
        reading: "せいちょうする",
        meaning: "to grow, mature, improve",
        note: "成長したね！ = You've really grown!",
      },
      {
        word: "誘う",
        reading: "さそう",
        meaning: "to invite, ask someone along",
        note: "Godan う verb → 誘って / 誘った",
      },
      {
        word: "主人公",
        reading: "しゅじんこう",
        meaning: "main character, protagonist",
        note: "ドラマの主人公 = protagonist of a drama",
      },
    ],
    miniChecks: [
      {
        id: "l42-check-janaika",
        prompt:
          "You taste your friend's homemade ramen and are pleasantly surprised. Which sentence means 'Hey, this is super delicious!'?",
        choices: [
          "これ、すごくおいしいじゃないか！",
          "これ、すごくおいしいだじゃないか！",
          "これ、すごくおいしくないかい？",
          "これ、すごくおいしいかしら。",
        ],
        answerIndex: 0,
        explanation:
          "じゃないか expresses surprised confirmation ('Hey, isn't this delicious!'), attaching directly to い-adjectives.",
      },
      {
        id: "l42-check-kana",
        prompt: "How do you wonder aloud 'I wonder if tomorrow will be fine weather (晴れ)'?",
        choices: ["明日、晴れだかなあ。", "明日、晴れかなあ。", "明日、晴れかい？", "明日、晴れのかなあ。"],
        answerIndex: 1,
        explanation: "Nouns drop だ directly before かな (晴れかなあ).",
      },
      {
        id: "l42-check-kai",
        prompt: "Which question is grammatically VALID with かい?",
        choices: ["どこへ行くかい？", "何を食べるかい？", "もう一杯飲むかい？", "だれが来たかい？"],
        answerIndex: 2,
        explanation: "かい is ONLY used for yes/no questions (never with wh-question words like どこ, 何, or だれ).",
      },
      {
        id: "l42-check-kashira",
        prompt: "What is the closest equivalent to これで大丈夫かしら?",
        choices: [
          "これで大丈夫に違いない。",
          "これで大丈夫かな。",
          "これで大丈夫じゃなかった。",
          "これで大丈夫にしてください。",
        ],
        answerIndex: 1,
        explanation: "かしら carries the exact same 'I wonder…' meaning as かな, with a softer, feminine register.",
      },
    ],
    takeaway:
      "Bring casual dialogue into vivid focus with four expressive endings: じゃないか / じゃないですか ('Isn't it?! / Look, it IS!'), universal かな ('I wonder…'), soft feminine かしら ('I wonder…'), and gentle mentor-style yes/no かい—remembering to drop だ on nouns and な-adjectives before all four whenever you chat with friends and local regulars.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect casual endings in real dialogue",
        reason: "See how じゃないか, かな, and かい sit at the tail of plain clauses.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Look up izakaya & everyday conversation nouns",
        reason: "Check readings for 焼き鳥, 折りたたみ傘, 仕事帰り, and 成長.",
      },
    ],
  },

  "sentences-inside-sentences": {
    slug: "sentences-inside-sentences",
    hook: {
      setting:
        "6:15 p.m. · Rainy Tuesday outside a tiny Kichijōji alley, debating whether a legendary ramen shop is actually open",
      text: "Up until now, most of your Japanese sentences have been neat single rooms: one subject, one action, done. Now welcome to the moment Japanese suddenly turns into a multi-story house! Standing under an umbrella, Leo wants to say: 'I **think** that shop is closed on Tuesdays.' 'I **heard** the broth sells out by seven.' 'I don't know **whether or not** it's open today.' And '**The one who** recommended it was Kenji-san!' Every single one of those works by **embedding a complete plain-form mini-sentence** inside a bigger outer sentence using **`と思う`**, **`と聞いた`**, **`かどうか`**, and **`〜のは〜だ`**.",
    },
    sections: [
      {
        id: "quoting-to-omou-and-to-kiita",
        heading: "Quoting Thoughts & Hearsay: 〜と思う & 〜と聞いた",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of the quotation particle **`と`** as invisible quotation marks (`「...」`)! Whenever you put a **plain-form mini-sentence** inside `と` and follow it with **`思います`** ('think'), **`言いました`** ('said'), or **`聞きました`** ('heard'), you can share opinions, predictions, and secondhand news effortlessly:",
              "• **`[Plain Sentence] + と思います`** ('I think that ~'): `明日は雨が降ると思います` ('I think it will rain tomorrow'), `この店は高いと思います` ('I think this shop is expensive'), `今日は休みだと思います` ('I think it's closed today' — **KEEP `だ` for nouns and な-adjectives before `と`!**).\n• **`[Plain Sentence] + と聞きました`** ('I heard that ~'): `健司さんに、あの店は火曜日が休みだと聞きました` ('I heard from Kenji-san that the shop is closed on Tuesdays').\n• **`[Plain Sentence] + と言っていました`** ('[Someone] was saying that ~'): `ミカさんは少し遅れると言っていました` ('Mika said she'll be a little late').",
              "Two golden N4 rules for **`〜と思います`**:\n1. **Always keep `だ` on nouns and な-adjectives** before `と` (`静かだと思います`, `雨だと思います`, never `静かと思う` in standard polite Japanese!).\n2. **For 'I don't think X'**, Japanese usually puts the negative **INSIDE the quote**, not on `思う`: say **`あまり高くないと思います`** ('I think it's not very expensive') rather than `高いと思いません`! And for *someone else's* ongoing opinion, use **`と思っています`** (`ミカさんはいいアイデアだと思っています` — 'Mika thinks it's a good idea').",
            ],
          },
          {
            type: "examples",
            title: "Nesting Opinions & News With 〜と思う / 〜と聞いた",
            items: [
              {
                jp: "あのラーメン屋はもうすぐ閉まると思います。",
                markup: "あのラーメン{屋|や}はもうすぐ{閉|し}まると{思|おも}います。",
                en: "I think that ramen shop will close soon.",
                literal: "That ramen-shop soon closes-quote think.",
              },
              {
                jp: "この町はとても便利だと思います。",
                markup: "この{町|まち}はとても{便利|べんり}だと{思|おも}います。",
                en: "I think this town is very convenient.",
                literal: "This town very convenient-is-quote think.",
                note: "Keep だ after な-adjectives and nouns right before と!",
              },
              {
                jp: "来月、新しい駅ビルができると聞きました。",
                markup: "{来月|らいげつ}、{新|あたら}しい{駅|えき}ビルができると{聞|き}きました。",
                en: "I heard that a new station building will open next month.",
                literal: "Next-month, new station-building gets-built-quote heard.",
              },
              {
                jp: "明日は雨が降らないと思います。",
                markup: "{明日|あした}は{雨|あめ}が{降|ふ}らないと{思|おも}います。",
                en: "I don't think it will rain tomorrow.",
                literal: "Tomorrow rain won't-fall-quote think.",
                note: "Put the negative inside the quote (降らないと思います)!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put Polite です / ます Inside 〜と思います (And Don't Drop だ on Nouns!)",
            wrong: {
              jp: "あそこは静かですと思います。明日は雨と思います。",
              markup: "あそこは{静|しず}かですと{思|おも}います。{明日|あした}は{雨|あめ}と{思|おも}います。",
              literal: "Polite です inside the quote + missing だ before と.",
            },
            right: {
              jp: "あそこは静かだと思います。明日は雨だと思います。",
              markup: "あそこは{静|しず}かだと{思|おも}います。{明日|あした}は{雨|あめ}だと{思|おも}います。",
              en: "I think it's quiet over there. I think it will rain tomorrow.",
            },
            explanation:
              "Inside 〜と思う / 〜と聞く, use plain forms—and always keep だ after nouns and な-adjectives (静かだと, 雨だと).",
          },
        ],
      },
      {
        id: "embedded-questions-ka-dou-ka",
        heading: "Embedded Yes/No Doubts: 〜かどうか ('Whether or Not')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "How do you say 'I don't know **whether or not** the shop is open today,' or 'Please check **whether** Leo is coming'? Wrap any plain yes/no clause in **`かどうか`** (literally 'whether [yes] or how [no]') and plug it straight into verbs like `わからない` (don't know), `知っている` (know), `調べる` (check), or `聞く` (ask)!",
              "Watch the super-clean attachment rule—here, **nouns and な-adjectives DROP `だ`** (because `か` hates `だ` right before it!):\n• **Verb**: `店が開いているかどうか、調べましょう` ('Let's check whether the shop is open or not.')\n• **い-adjective**: `このカレーが辛いかどうか、わかりません` ('I don't know whether this curry is spicy or not.')\n• **な-adjective**: `明日、暇かどうか教えてください` ('Please tell me whether you're free tomorrow or not.' — no `だ`!)\n• **Noun**: `今日が定休日かどうか、見てきます` ('I'll go check whether today is their regular closed day or not.' — no `だ`!).",
              "Bonus companion: what if your embedded question ALREADY has a question word like `どこ`, `いつ`, `何`, or `いくら`? Then you do **NOT** add `どうか`—just use single **`か`**! **`駅がどこにあるか知っていますか`** ('Do you know where the station is?'), **`会議が何時に始まるか教えてください`** ('Please tell me what time the meeting starts'). Yes/no doubt → **`かどうか`**; wh-question doubt → **`か`**!",
            ],
          },
          {
            type: "examples",
            title: "Nesting Questions With 〜かどうか & Wh-Word + か",
            items: [
              {
                jp: "今日、その店が開いているかどうかわかりません。",
                markup: "{今日|きょう}、その{店|みせ}が{開|あ}いているかどうかわかりません。",
                en: "I don't know whether that shop is open today or not.",
                literal: "Today, that shop open-is whether-or-not don't-know.",
              },
              {
                jp: "パーティーに来られるかどうか、金曜までに教えてください。",
                markup: "パーティーに{来|こ}られるかどうか、{金曜|きんよう}までに{教|おし}えてください。",
                en: "Please let me know by Friday whether or not you can come to the party.",
                literal: "Party-to can-come whether-or-not, Friday-by tell-please.",
              },
              {
                jp: "この漢字が正しいかどうか、辞書で調べました。",
                markup: "この{漢字|かんじ}が{正|ただ}しいかどうか、{辞書|じしょ}で{調|しら}べました。",
                en: "I checked in the dictionary whether this kanji is correct or not.",
                literal: "This kanji correct whether-or-not, dictionary-in checked.",
              },
              {
                jp: "次の電車が何時に出るか知っていますか。",
                markup: "{次|つぎ}の{電車|でんしゃ}が{何時|なんじ}に{出|で}るか{知|し}っていますか。",
                en: "Do you know what time the next train departs?",
                literal: "Next train what-time-at leaves-ka know-?",
                note: "Contains a question word (何時), so use single か (not かどうか!).",
              },
            ],
          },
        ],
      },
      {
        id: "cleft-emphasis-no-wa-da",
        heading: "Dramatic Spotlight Emphasis: 〜のは〜だ ('The One Who / Reason Is...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet a slick little spotlight trick you'll hear constantly in mysteries, debates, and everyday explanations: **`[Plain Clause] + のは [Spotlight] だ / です`**!",
              "Remember how **`の`** turns a plain clause into a noun (Lesson 30)? Put that clause at the front as the topic **`〜のは`**, and drop the punchline right at the end before **`です / だ`**:\n• Neutral sentence: `健司さんがこの店をおすすめしました` ('Kenji-san recommended this shop.')\n• Spotlight sentence: **`この店をおすすめしたのは健司さんです！`** ('**The one who** recommended this shop is **Kenji-san**!')\n• Another classic: **`私が日本に来たのは、日本語を勉強するためです`** ('**The reason** I came to Japan is to study Japanese.')\n• Or locating a memory: **`ミカさんに初めて会ったのは、コンビニです`** ('**Where** I first met Mika was at a convenience store!')",
              "Notice how theatrical and crystal-clear **`〜のは〜です`** feels! Instead of burying the key detail in the middle of a long sentence, you build suspense with `〜のは` and drop the star answer right onto the stage at the very end.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three Ways to Nest a Plain Sentence",
            body: "• **Quote thoughts/hearsay**: `[Plain] + と思う / と聞いた` (**keep `だ`** on nouns & な-adj!)\n• **Embed yes/no doubt**: `[Plain] + かどうか` (**drop `だ`** on nouns & な-adj; use single `か` with wh-words)\n• **Dramatic spotlight**: `[Plain] + のは [Answer] です` ('The one who / place where / reason why is...')",
          },
        ],
      },
      {
        id: "tuesday-ramen-quest",
        heading: "The Great Tuesday Night Ramen Verification",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Stand under the umbrella with Leo and Mika in Kichijōji's back alleys as they use `と思う`, `と聞いた`, `かどうか`, and `〜のは〜だ` to rescue their Tuesday dinner plans.",
              "Watch one neat extra detail in the dialogue: inside an embedded clause (like `スープがなくなったら七時前に閉まる` or `今日、あのラーメン屋が開いているかどうか`), **the subject of the inner mini-sentence takes `が`, never `は`!** Why? Because `は` belongs to the big outer stage of the whole sentence, while `が` handles the inner room neatly. That single habit (`は` outside, `が` inside!) makes every nested Japanese sentence click together cleanly without collisions.",
              "Also notice how naturally you can **stack two embedded patterns together**—just as Mika says `火曜日は休みじゃないと言っていたと思うよ` ('I think he was saying Tuesday isn't their closed day!'). Once you trust plain forms + `と`, nesting two layers feels just as natural as Russian nesting dolls!",
            ],
          },
          {
            type: "scene",
            title: "Is the Legendary Ramen Shop Open Tonight?",
            location: "Kichijōji Back Alley · 6:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あれ、通りが暗いね。今日、あのラーメン屋が開いているかどうかわからないなあ。",
                markup:
                  "あれ、{通|とお}りが{暗|くら}いね。{今日|きょう}、あのラーメン{屋|や}が{開|あ}いているかどうかわからないなあ。",
                en: "Huh, the street is dark. I don't know whether that ramen shop is open today or not…",
              },
              {
                speaker: "Mika",
                jp: "えっ、この店をおすすめしたのは健司さんでしょ？火曜日は休みじゃないと言っていたと思うよ。",
                markup:
                  "えっ、この{店|みせ}をおすすめしたのは{健司|けんじ}さんでしょ？{火曜日|かようび}は{休|やす}みじゃないと{言|い}っていたと{思|おも}うよ。",
                en: "Wait, the one who recommended this place was Kenji-san, right? I think he was saying Tuesday isn't their closed day.",
              },
              {
                speaker: "Leo",
                jp: "でも、スープがなくなったら七時前に閉まると聞いたんだ！ちょっと角まで行って、並んでいるかどうか見てくるね。",
                markup:
                  "でも、スープがなくなったら{七時前|しちじまえ}に{閉|し}まると{聞|き}いたんだ！ちょっと{角|かど}まで{行|い}って、{並|なら}んでいるかどうか{見|み}てくるね。",
                en: "But I heard that if the broth runs out, they close before seven! I'll jog to the corner and check whether people are lining up.",
              },
              {
                speaker: "Mika",
                jp: "おっ、暖簾（のれん）が出てる！開いてるよ！しかも、今日いちばんお腹がすいているのは私だと思う！",
                markup:
                  "おっ、{暖簾|のれん}（のれん）が{出|で}てる！{開|あ}いてるよ！しかも、{今日|きょう}いちばんお{腹|なか}がすいているのは{私|わたし}だと{思|おも}う！",
                en: "Ooh, the curtain banner is out! They're open! Plus, I think the hungriest person today is ME!",
              },
            ],
            punchline:
              "The shop had exactly two bowls of rich shoyu broth left—proving that checking かどうか ten seconds earlier saved dinner.",
          },
          {
            type: "scene",
            title: "Thanking Kenji-san the Next Morning",
            location: "Kissaten Kohaku · Wednesday Morning",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、昨日のラーメン、本当においしかったです！スープが売り切れる前に着いたのは奇跡だと思います！",
                markup:
                  "{健司|けんじ}さん、{昨日|きのう}のラーメン、{本当|ほんとう}においしかったです！スープが{売|う}り{切|き}れる{前|まえ}に{着|つ}いたのは{奇跡|きせき}だと{思|おも}います！",
                en: "Kenji-san, yesterday's ramen was truly delicious! I think arriving before the broth sold out was a miracle!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、気に入ってくれてよかった！次はいつ行くか決めたのかい？",
                markup: "はは、{気|き}に{入|い}ってくれてよかった！{次|つぎ}はいつ{行|い}くか{決|き}めたのかい？",
                en: "Haha, glad you liked it! Have you decided when you're going next?",
              },
              {
                speaker: "Leo",
                jp: "まだ決めていませんが、今週末も開いているかどうか調べてから行きます！",
                markup:
                  "まだ{決|き}めていませんが、{今週末|こんしゅうまつ}も{開|あ}いているかどうか{調|しら}べてから{行|い}きます！",
                en: "I haven't decided yet, but I'll check whether they're open this weekend too before going!",
              },
            ],
            punchline: "Now Leo doesn't just speak in sentences—he builds whole multi-room stories inside sentences.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜と思う",
        reading: "〜とおもう",
        meaning: "to think that ~",
        note: "Requires plain form; keep だ after nouns & な-adjectives",
      },
      { word: "〜と聞く", reading: "〜ときく", meaning: "to hear that ~", note: "〜と聞きました = I heard that ~" },
      {
        word: "〜かどうか",
        reading: "〜かどうか",
        meaning: "whether or not ~",
        note: "Drops だ on nouns & な-adj; use single か with wh-words",
      },
      {
        word: "〜のは〜だ",
        reading: "〜のは〜だ",
        meaning: "the one who / place where / reason why is ~",
        note: "Cleft sentence structure for crisp spotlight emphasis",
      },
      {
        word: "調べる",
        reading: "しらべる",
        meaning: "to look up, check, investigate",
        note: "Ichidan verb → 調べて / 調べた",
      },
      {
        word: "正しい",
        reading: "ただしい",
        meaning: "correct, right",
        note: "正しいかどうか = whether it is correct or not",
      },
      {
        word: "売り切れる",
        reading: "うりきれる",
        meaning: "to sell out",
        note: "Ichidan verb → 売り切れた / 売り切れる前に",
      },
      {
        word: "暖簾",
        reading: "のれん",
        meaning: "shop entrance curtain (noren)",
        note: "Hanging outside = the shop is open!",
      },
      { word: "奇跡", reading: "きせき", meaning: "miracle", note: "奇跡だと思います = I think it's a miracle" },
      { word: "気に入る", reading: "きにいる", meaning: "to like, grow fond of", note: "Godan る verb → 気に入った" },
    ],
    miniChecks: [
      {
        id: "l43-check-to-omou",
        prompt: "Which sentence correctly says 'I think that shop is quiet'?",
        choices: [
          "あの店は静かと思う。",
          "あの店は静かですと思います。",
          "あの店は静かだと思います。",
          "あの店は静かなと思います。",
        ],
        answerIndex: 2,
        explanation: "Before 〜と思います, nouns and な-adjectives MUST keep plain だ: 静かだと思います.",
      },
      {
        id: "l43-check-kadouka",
        prompt: "How do you say 'I don't know whether Leo is free (暇な) tomorrow'?",
        choices: [
          "明日、レオさんが暇だかどうかわかりません。",
          "明日、レオさんが暇かどうかわかりません。",
          "明日、レオさんが暇なかどうかわかりません。",
          "明日、レオさんが暇ですかどうかわかりません。",
        ],
        answerIndex: 1,
        explanation: "Before かどうか, nouns and な-adjectives DROP だ: 暇かどうかわかりません.",
      },
      {
        id: "l43-check-wh-ka",
        prompt: "Which sentence correctly embeds a wh-question: 'Please tell me where the station is'?",
        choices: [
          "駅がどこにあるかどうか教えてください。",
          "駅がどこにあるか教えてください。",
          "駅がどこにありますか教えてください。",
          "駅がどこにあると教えてください。",
        ],
        answerIndex: 1,
        explanation:
          "When an embedded question already has a question word (どこ, 何, いつ), use single か—never かどうか.",
      },
      {
        id: "l43-check-cleft",
        prompt: "What does 最後のマフィンを食べたのはもちです mean?",
        choices: [
          "Mochi wants to eat the last muffin.",
          "The one who ate the last muffin is Mochi.",
          "I heard Mochi didn't eat the last muffin.",
          "I don't know whether Mochi ate the last muffin.",
        ],
        answerIndex: 1,
        explanation:
          "[Plain Clause] + のは [Answer] です puts spotlight emphasis on the answer: 'The one who ate the last muffin is Mochi.'",
      },
    ],
    takeaway:
      "Embed complete plain-form mini-sentences cleanly inside larger thoughts: use [Plain] + と思う / と聞いた (keeping だ on nouns & な-adjectives), [Plain] + かどうか for yes/no doubts (dropping だ, and using single か with wh-words), and [Plain] + のは〜です whenever you want dramatic spotlight emphasis.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Parse nested clauses with と思う & かどうか",
        reason: "Visualize how inner plain clauses nest cleanly inside outer polite sentences.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Build N4 reporting & thinking verbs",
        reason: "Expand your vocabulary for opinions, news, and everyday explanations.",
      },
    ],
  },

  "called-named-to-iu": {
    slug: "called-named-to-iu",
    hook: {
      setting:
        "3:30 p.m. · A bustling autumn shrine festival in Kichijōji, where Leo is explaining street food to his visiting friend Sam from Toronto",
      text: "Sam points at a sizzling cast-iron griddle and asks, 'What on earth is that octopus-filled pancake ball?' Leo wants to introduce it smoothly: 'It's a dish **called** *takoyaki*.' Two stalls over, he wants to say, 'I heard there's a café **named** Kohaku nearby,' '**It is said that** this shrine brings good luck,' and 'You **could even say** Kichijōji is the best neighborhood in Tokyo!' Every single one of those runs on Japanese's superstar naming and defining engine: **`という`** (and its zippy everyday spoken twin **`って`**).",
    },
    sections: [
      {
        id: "naming-to-iu-and-tte",
        heading: "Naming & Introducing Things: 〜という & Spoken 〜って",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Literally, **`という`** means 'called / said to be' (`と` quotation + `言う` say). Its #1 everyday job is **introducing an unfamiliar name, title, place, or word** directly in front of a category noun: **`[Name] という [Noun]`**!",
              "• **`「こはく」という喫茶店`** ('a café called Kohaku')\n• **`たこ焼きという食べ物`** ('a food called takoyaki')\n• **`田中さんという人`** ('a person named Tanaka-san')\n• **`「きっさてん」というのは、古いカフェのことです`** ('What is called *kissaten* means a traditional café.')",
              "Notice why **`という`** is so helpful when talking to people who don't know a specific name yet! Saying `こはくへ行きましょう` assumes Sam already knows what Kohaku is; saying **`「こはく」という喫茶店へ行きましょう`** ('Let's go to a café called Kohaku!') smoothly introduces the name and tells him what it is in one breath.",
              "And now meet **`って`**—the lightning-fast spoken contraction of **`という`** (and also of **`と`** and topic **`は`**!) that you will hear nonstop in Tokyo conversation!\n• `「こはく」っていう喫茶店` (= `「こはく」という喫茶店` — 'a café called Kohaku')\n• `たこ焼きっておいしいよね！` (= `たこ焼きはおいしいよね！` — 'Speaking of takoyaki, it's delicious, right!')\n• `明日雨だって！` (= `明日雨だと言っていた！` — 'I heard it's gonna rain tomorrow!')",
            ],
          },
          {
            type: "examples",
            title: "Introducing Names & Definitions With 〜という & 〜って",
            items: [
              {
                jp: "吉祥寺に「こはく」という素敵な喫茶店があります。",
                markup: "{吉祥寺|きちじょうじ}に「こはく」という{素敵|すてき}な{喫茶店|きっさてん}があります。",
                en: "There is a lovely café called 'Kohaku' in Kichijōji.",
                literal: "Kichijōji-in 'Kohaku'-called lovely café exists.",
              },
              {
                jp: "さっき、山田さんという人から電話がありましたよ。",
                markup: "さっき、{山田|やまだ}さんという{人|ひと}から{電話|でんわ}がありましたよ。",
                en: "A moment ago there was a phone call from someone named Yamada-san.",
                literal: "A-moment-ago, Yamada-san-called person-from phone-call existed.",
                note: "Essential office phone-message phrase!",
              },
              {
                jp: "「おにぎり」っていうのは、日本のライスボールのことだよ。",
                markup: "「おにぎり」っていうのは、{日本|にほん}のライスボールのことだよ。",
                en: "What's called 'onigiri' is a Japanese rice ball.",
                literal: "'Onigiri'-called-thing as-for, Japan's rice-ball's matter is.",
                note: "Spoken っていうのは = というのは ('what is called ~').",
              },
              {
                jp: "ミカ、明日のテストは簡単だって！",
                markup: "ミカ、{明日|あした}のテストは{簡単|かんたん}だって！",
                en: "Mika, I heard tomorrow's test is easy!",
                literal: "Mika, tomorrow's test easy-is-they-say!",
                note: "Sentence-final って is casual hearsay ('I heard ~!').",
              },
            ],
          },
        ],
      },
      {
        id: "to-iu-koto-fact-meaning",
        heading: "Packaging a Whole Clause as a Fact or Meaning: 〜ということ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to wrap an entire **sentence or idea** into one clean concept—'the fact that…', 'it means that…', or 'what it means is…'—Japanese snaps **`こと`** onto `という` to create **`[Plain Clause] + ということ`**!",
              "Watch its two superpower uses at JLPT N4:\n1. **Clarifying meaning (`つまり〜ということです` — 'That means ~')**: `看板に「定休日」と書いてあります。つまり、今日は休みということです` ('The sign says *teikyūbi*. In other words, it means today is their closed day!').\n2. **Packaging a whole news item as a noun**: `健司さんが昔ジャズバンドにいたということを、昨日初めて知りました` ('Yesterday I learned for the first time *the fact that* Kenji-san used to be in a jazz band!').",
              "Notice how cleanly **`ということ`** turns any complicated event into a single neat box you can hand to verbs like `知る` (learn/know), `聞く` (hear), `説明する` (explain), or `意味する` (mean). Once you start spotting `ということ`, reading Japanese articles and listening to explanations suddenly becomes twice as easy!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put という Directly After Polite ます/です When Packaging a Clause!",
            wrong: {
              jp: "明日は休みですということです。",
              markup: "{明日|あした}は{休|やす}みですということです。",
              literal: "Polite です inside the という clause sounds clunky.",
            },
            right: {
              jp: "明日は休みだということです。",
              markup: "{明日|あした}は{休|やす}みだということです。",
              en: "It means that tomorrow is a day off.",
            },
            explanation:
              "Just like と思う, clauses before ということ use plain forms—keeping だ on nouns and な-adjectives (休みだということ).",
          },
        ],
      },
      {
        id: "to-iwarete-iru-and-to-ittemo-ii",
        heading: "General Sayings (と言われている) & Smart Hedging (と言ってもいい)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now unlock two polished N4 expressions built right on the `という` family that immediately make your Japanese sound insightful and culturally fluent:",
              "1. **`[Plain Clause] + と言われている`** (polite: **`と言われています`** — **'It is said that ~ / People say that ~'**): Built on the passive form of `言う` ('is being said'), this is how Japanese shares legends, travel facts, and widely held beliefs without claiming you invented them! `この神社は縁結びで有名だと言われています` ('It is said that this shrine is famous for matchmaking'), `緑茶は体にいいと言われています` ('Green tea is said to be good for the body').\n2. **`[Plain Clause] + と言ってもいい`** (polite: **`と言ってもいいです`** — **'You could even say that ~ / It's fair to say ~'**): Literally 'even if you say ~, it's okay!'—a super-natural way to share a bold opinion gently! `吉祥寺は東京で一番住みやすい町だと言ってもいいです` ('You could even say Kichijōji is the most livable town in Tokyo!').",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Five-Piece という Family Toolkit",
            body: "• **`[Name] という [Noun]`** (casual: `っていう`): a [noun] called [Name]\n• **`[Word] というのは`**: as for what's called [Word]… (defining words)\n• **`[Plain] + ということ`**: the fact that ~ / it means that ~\n• **`[Plain] + と言われている`**: it is said that ~ (legends, general beliefs)\n• **`[Plain] + と言ってもいい`**: you could even say that ~ (thoughtful opinion)",
          },
        ],
      },
      {
        id: "autumn-festival-tour",
        heading: "Guiding Sam Through the Kichijōji Autumn Festival",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Stroll beneath red paper lanterns with Leo, Mika, and Leo's visiting friend Sam—watching every single member of the `という / って` family bring Japanese culture to life.",
              "Listen closely for the subtle difference between **`〜という`** when naming a concrete thing (`「こはく」という喫茶店` — 'a café called Kohaku') versus **`〜という`** when packaging a whole piece of news (`友達が来るというメール` — 'an email saying a friend is coming' / `親友が来るって聞いていた` — 'I heard your best friend is coming!'). Both use the exact same glue, which is why mastering **`という` and `って`** immediately unlocks everything from restaurant recommendations to newspaper headlines.",
              "One more everyday gem you'll hear everywhere: **`〜って何ですか`** (= `〜というのは何ですか` — 'What is ~?'). Whenever you spot an unfamiliar word on a menu or festival banner, simply point and ask **`「たこ焼き」って何ですか`** ('What is *takoyaki*?')—friendly, natural, and guaranteed to spark a great conversation with locals!",
            ],
          },
          {
            type: "examples",
            title: "Everyday Cultural Explanations With と言われている & と言ってもいい",
            items: [
              {
                jp: "日本では、朝ご飯をしっかり食べるのが体にいいと言われています。",
                markup:
                  "{日本|にほん}では、{朝|あさ}ご{飯|はん}をしっかり{食|た}べるのが{体|からだ}にいいと{言|い}われています。",
                en: "In Japan, it is said that eating a solid breakfast is good for your health.",
                literal: "Japan-in-as-for, breakfast properly eating body-for good-quote is-being-said.",
              },
              {
                jp: "あの映画は今年一番の名作だと言ってもいいです。",
                markup: "あの{映画|えいが}は{今年|ことし}{一番|いちばん}の{名作|めいさく}だと{言|い}ってもいいです。",
                en: "You could honestly say that movie is the best masterpiece of the year.",
                literal: "That movie this-year #1 masterpiece-is-quote say-even good is.",
              },
            ],
          },
          {
            type: "scene",
            title: "Takoyaki, Lucky Shrines & Local Legends",
            location: "Musashino Hachimangū Shrine · Autumn Festival Stalls",
            lines: [
              {
                speaker: "Leo",
                jp: "サム、これが「たこ焼き」っていう食べ物だよ！外はカリッとしていて、中にたこが入っているんだ。",
                markup:
                  "サム、これが「たこ{焼|や}き」っていう{食|た}べ{物|もの}だよ！{外|そと}はカリッとしていて、{中|なか}にたこが{入|はい}っているんだ。",
                en: "Sam, this is a food called 'takoyaki'! It's crispy outside and has octopus inside.",
              },
              {
                speaker: "Mika",
                jp: "あ、サムさん、すごく熱いから気をつけてね！あと、この神社は昔から町の守り神だと言われているんですよ。",
                markup:
                  "あ、サムさん、すごく{熱|あつ}いから{気|き}をつけてね！あと、この{神社|じんじゃ}は{昔|むかし}から{町|まち}の{守|まも}り{神|がみ}だと{言|い}われているんですよ。",
                en: "Oh, Sam, it's super hot so be careful! Also, this shrine is said to have been the guardian deity of the town since long ago.",
              },
              {
                speaker: "Leo",
                jp: "へえ、そうなんだ！じゃあ、今日ここでお願い事をしたら叶うということかな？",
                markup:
                  "へえ、そうなんだ！じゃあ、{今日|きょう}ここでお{願|ねが}い{事|ごと}をしたら{叶|かな}うということかな？",
                en: "Whoa, really! Then does that mean if we make a wish here today, it'll come true?",
              },
              {
                speaker: "Mika",
                jp: "うーん、努力すれば叶うと言ってもいいかもね！あ、このあと「こはく」という喫茶店にも案内しようよ。",
                markup:
                  "うーん、{努力|どりょく}すれば{叶|かな}うと{言|い}ってもいいかもね！あ、このあと「こはく」という{喫茶店|きっさてん}にも{案内|あんない}しようよ。",
                en: "Hmm, you could probably say it'll come true if you work hard! Oh, afterward let's show him the café called 'Kohaku' too.",
              },
            ],
            punchline:
              "Sam burned his tongue on his first takoyaki anyway, immediately declared it the greatest snack on earth, and ordered a second tray.",
          },
          {
            type: "scene",
            title: "Defining 'Kissaten' Over Pour-Over Coffee",
            location: "Kissaten Kohaku · Late Afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "ここが「喫茶店こはく」だよ！サム、「喫茶店」というのは、コーヒーや軽食を楽しみながらゆっくり過ごす古いスタイルのカフェのことなんだ。",
                markup:
                  "ここが「{喫茶店|きっさてん}こはく」だよ！サム、「{喫茶店|きっさてん}」というのは、コーヒーや{軽食|けいしょく}を{楽|たの}しみながらゆっくり{過|す}ごす{古|ふる}いスタイルのカフェのことなんだ。",
                en: "This is 'Kissaten Kohaku'! Sam, what's called a 'kissaten' is an old-style café where you relax over coffee and light meals.",
              },
              {
                speaker: "Kenji-san",
                jp: "いらっしゃい！レオくんからカナダの親友が来るって聞いていたよ。ようこそ！",
                markup: "いらっしゃい！レオくんからカナダの{親友|しんゆう}が{来|く}るって{聞|き}いていたよ。ようこそ！",
                en: "Welcome! I heard from Leo that his best friend from Canada was coming. Welcome!",
              },
              {
                speaker: "Leo",
                jp: "健司さんのプリンは、東京で一番おいしいと言ってもいいですよ！",
                markup:
                  "{健司|けんじ}さんのプリンは、{東京|とうきょう}で{一番|いちばん}おいしいと{言|い}ってもいいですよ！",
                en: "You could honestly say Kenji-san's custard pudding is the most delicious in Tokyo!",
              },
            ],
            punchline:
              "Sam took one spoonful of custard pudding, patted Mochi's head, and asked if he could move to Kichijōji next month.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "〜という", reading: "〜という", meaning: "called ~, named ~", note: "Spoken contraction: 〜っていう" },
      {
        word: "〜って",
        reading: "〜って",
        meaning: "called ~; speaking of ~; I heard that ~",
        note: "Versatile casual spoken contraction of という / は / と",
      },
      {
        word: "〜ということ",
        reading: "〜ということ",
        meaning: "the fact that ~; it means that ~",
        note: "Packages a plain clause as a fact or explanation",
      },
      {
        word: "〜と言われている",
        reading: "〜といわれている",
        meaning: "it is said that ~, people say that ~",
        note: "Great for cultural facts, legends, and health tips",
      },
      {
        word: "〜と言ってもいい",
        reading: "〜といってもいい",
        meaning: "you could even say that ~, it's fair to say ~",
        note: "Presents a strong claim thoughtfully",
      },
      {
        word: "つまり",
        reading: "つまり",
        meaning: "in other words, that is to say",
        note: "Pairs constantly with 〜ということです",
      },
      {
        word: "神社",
        reading: "じんじゃ",
        meaning: "Shinto shrine",
        note: "Contrast with お寺 (おてら, Buddhist temple)",
      },
      {
        word: "お願い事 / 叶う",
        reading: "おねがいごと / かなう",
        meaning: "a wish / to come true",
        note: "夢が叶う = a dream comes true",
      },
      { word: "親友", reading: "しんゆう", meaning: "best friend, close friend", note: "親 (close) + 友 (friend)" },
      {
        word: "案内する",
        reading: "あんないする",
        meaning: "to guide, show someone around",
        note: "町を案内する = show someone around town",
      },
    ],
    miniChecks: [
      {
        id: "l44-check-toiu",
        prompt: "How do you say 'There is a park called Inokashira in Kichijōji'?",
        choices: [
          "吉祥寺に「井の頭」と言う公園があります。",
          "吉祥寺に「井の頭」という公園があります。",
          "吉祥寺に「井の頭」のいう公園があります。",
          "吉祥寺に「井の頭」だいう公園があります。",
        ],
        answerIndex: 1,
        explanation:
          "Use hiragana という between a name and its category noun: 「井の頭」という公園 (hiragana という is standard for this grammar).",
      },
      {
        id: "l44-check-toiukoto",
        prompt: "What does つまり、明日はテストがないということです mean?",
        choices: [
          "In other words, it means there is no test tomorrow.",
          "In other words, tomorrow's test is very easy.",
          "I heard there is a test tomorrow.",
          "Please tell me whether there is a test tomorrow.",
        ],
        answerIndex: 0,
        explanation:
          "つまり [Plain Clause] + ということです clarifies what something means ('In other words, it means that ~').",
      },
      {
        id: "l44-check-iwareteiru",
        prompt: "Which sentence means 'Green tea is said to be good for your health'?",
        choices: [
          "緑茶は体にいいと言ってもいいです。",
          "緑茶は体にいいと言われています。",
          "緑茶は体にいいということですか。",
          "緑茶は体にいいかどうかわかりません。",
        ],
        answerIndex: 1,
        explanation:
          "〜と言われている / 〜と言われています expresses general beliefs or sayings ('It is said that ~').",
      },
      {
        id: "l44-check-tte",
        prompt: "Mika says 明日の会議、中止だって！ What does sentence-final って mean here?",
        choices: [
          "She is ordering you to cancel the meeting.",
          "She is sharing casual hearsay ('I heard tomorrow's meeting is canceled!').",
          "She is asking whether you want to go.",
          "She is saying she forgot the meeting.",
        ],
        answerIndex: 1,
        explanation: "At the end of a casual sentence, って reports hearsay ('I heard ~ / They say ~').",
      },
    ],
    takeaway:
      "The という family lets you introduce names ([Name] という [Noun] / spoken っていう), define words (〜というのは), package whole clauses as facts or explanations (〜ということ), share widely held sayings (〜と言われている), and offer thoughtful bold claims (〜と言ってもいい)—and casual って keeps everyday speech light, natural, and effortless across every neighborhood conversation.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect という and ということ clauses",
        reason: "See how という links names and full clauses cleanly in real Japanese.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Explore festival & culture vocabulary",
        reason: "Check readings for 神社, お願い事, 叶う, 親友, and 案内.",
      },
    ],
  },
};
