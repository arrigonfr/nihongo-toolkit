/**
 * JLPT N1 — Batch 13 (Lessons 205–208)
 *
 * 205. nuance-adverbs-tomonaku-nanishiro — ともなく・ともなしに・ともすれば・何しろ・までだ / までのことだ・[Duration] というもの
 * 206. wrapup-toiuwakeda-towa            — というわけだ・というわけではない・とは
 * 207. expressive-endings-sa-wa-zo       — さ・わ・ぞ・ぜ・ってば・ったら
 * 208. yojijukugo-metaphorical-verbs     — 四字熟語 (試行錯誤・臨機応変・一石二鳥・自業自得) & body-part idioms
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "nuance-adverbs-tomonaku-nanishiro": {
    slug: "nuance-adverbs-tomonaku-nanishiro",
    hook: {
      setting: "A quiet evening train ride on the Chūō Line; Leo gazes out the window at the passing Tokyo lights",
      text: "Not every moment in Japanese is loud or dramatic. Sometimes you gaze out a train window **without really thinking** (**`見るともなく`**), notice how busy days **tend to** blur together (**`ともすれば`**), remind yourself that—**after all** (**`何しろ`**)—you have been studying for **a whole year straight** (**`一年というもの`**), and shrug with calm resolve: if something goes wrong, I'll just try again (**`やり直すまでだ`**).",
    },
    sections: [
      {
        id: "n1-205-tomonaku-tomosureba",
        heading: "1. 〜ともなく / ともなしに & ともすれば — Drifting Attention & 'Apt To'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two quiet, literary gems that appear constantly in Japanese essays, novels, and JLPT N1 reading passages:",
              "**`Verb dict + ともなく`** (or **`ともなしに`**) means **'without really intending to / casually / absently'**. It pairs almost exclusively with **perception and passive-attention verbs** like `見る`, `聞く`, `眺める`, `考える`, and `待つ`: `窓の外を見るともなく眺めていた` ('I was absently gazing out the window without really looking at anything') or `ラジオを聞くともなしに聞いていた` ('I was half-listening to the radio without paying close attention'). Notice how poetic and cinematic it feels—far softer than blunt `なんとなく`.",
              "**`ともすれば`** (`ともすれば`, literary sibling of `ややもすれば`) means **'apt to / prone to / liable to (slip into an undesirable habit or oversight)'**. It is a classic essay adverb for gentle self-reflection or social critique: `忙しい毎日に追われていると、ともすれば大切なことを見失いがちだ` ('When chased by busy days, we are apt to lose sight of what truly matters'). Notice that **`ともすれば`** almost always pairs with **`〜がちだ`**, **`〜てしまう`**, or **`〜やすい`** to warn about an easy-to-make mistake.",
            ],
          },
          {
            type: "examples",
            title: "Drifting attention (ともなく) & easy slips (ともすれば)",
            items: [
              {
                jp: "電車の窓から夜景を見るともなく眺めているうちに、いつの間にか最寄り駅に着いていた。",
                markup:
                  "{電車|でんしゃ}の{窓|まど}から{夜景|やけい}を{見|み}るともなく{眺|なが}めているうちに、いつの{間|ま}にか{最寄|もよ}り{駅|えき}に{着|つ}いていた。",
                en: "While absently gazing at the night view from the train window without really looking, I arrived at my local station before I knew it.",
                literal:
                  "While gazing without-intending-to-see the night view from the train window, I arrived at my station.",
              },
              {
                jp: "効率ばかりを追い求めると、ともすれば心のゆとりを失ってしまう。",
                markup:
                  "{効率|こうりつ}ばかりを{追|お}い{求|もと}めると、ともすれば{心|こころ}のゆとりを{失|うしな}ってしまう。",
                en: "If we chase nothing but efficiency, we are all too apt to lose our peace of mind.",
                literal: "If chasing only efficiency, being apt to, we end up losing mental leeway.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-205-nanishiro-madeda",
        heading: "2. 何しろ & 〜までだ / までのことだ — 'After All' & Calm Resolve",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to back up a statement with **the single biggest, most undeniable reason—'after all / as you know / because, honestly...'**—reach for **`何しろ`** (`なにしろ`). It works in both lively conversation and warm essays: `今日は道が混むよ。何しろ三連休の初日だからね` ('The roads will be jammed today. After all, it's the first day of a three-day weekend!') or `何しろ十年ぶりの再会なので、話が尽きない` ('After all, it's our first reunion in ten years, so we never run out of things to talk about').",
              "Meanwhile, **`Verb dict + までだ`** (or **`までのことだ`**) expresses **cool, simple, no-drama resolve or resignation**: **'all I have to do is X / I'll just X, that's all'**. When a plan fails or someone says no, you shrug calmly: `断られたら、別の店を探すまでだ` ('If they turn us down, I'll just find another shop—that's all!') or `失敗したら、もう一度やり直すまでのことだ` ('If it fails, I'll simply try again, that's all'). Notice how **`までだ`** strips away panic and replaces it with quiet, mature composure.",
            ],
          },
          {
            type: "examples",
            title: "Undeniable reasons (何しろ) & calm resolve (までだ)",
            items: [
              {
                jp: "この店は予約が取りにくい。何しろ席が八つしかないのだから。",
                markup:
                  "この{店|みせ}は{予約|よやく}が{取|と}りにくい。{何|なに}しろ{席|せき}が{八|やっ}つしかないのだから。",
                en: "It's hard to get a reservation at this restaurant. After all, it only has eight seats.",
                literal: "This shop is hard to reserve. After all, because there are only eight seats.",
              },
              {
                jp: "ここまで全力を尽くしたんだ。あとは結果を待つまでだ。",
                markup: "ここまで{全力|ぜんりょく}を{尽|つ}くしたんだ。あとは{結果|けっか}を{待|ま}つまでだ。",
                en: "I've given it my absolute all up to this point. All that's left is to wait for the results.",
                literal: "I exhausted full strength up to here. After this, it is only waiting for the result.",
              },
            ],
          },
          {
            type: "scene",
            title: "Evening Train Reflections",
            location: "Chūō Line train heading toward Kichijōji, 8:20 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "あれ、レオ、さっきから窓の外をぼーっと見てるね。何か考え事？",
                markup:
                  "あれ、レオ、さっきから{窓|まど}の{外|そと}をぼーっと{見|み}てるね。{何|なに}か{考|かんが}え{事|ごと}？",
                en: "Hey Leo, you've been staring blankly out the window. Something on your mind?",
              },
              {
                speaker: "Leo",
                jp: "ううん、見るともなく街の灯りを眺めてただけ。この一年というもの、毎日日本語漬けだったなあと思って。",
                markup:
                  "ううん、{見|み}るともなく{街|まち}の{灯|あか}りを{眺|なが}めてただけ。この{一年|いちねん}というもの、{毎日日本語漬|まいにちにほんごづ}けだったなあと思って。",
                en: "Nah, I was just absently watching the city lights. I was thinking how for this entire past year, I've been immersed in Japanese every single day.",
              },
              {
                speaker: "Mika",
                jp: "ほんと頑張ったよね！何しろ最初はコンビニのおにぎり一つ買うのにも緊張してたんだもんね。",
                markup:
                  "ほんと{頑張|がんば}ったよね！{何|なに}しろ{最初|さいしょ}はコンビニのおにぎり{一|ひと}つ{買|か}うのにも{緊張|きんちょう}してたんだもんね。",
                en: "You really worked hard! After all, at the very beginning you were nervous just buying a single convenience-store rice ball.",
              },
              {
                speaker: "Leo",
                jp: "あはは、懐かしいな。本番ももしダメだったら、また来年受け直すまでだよ。",
                markup:
                  "あはは、{懐|なつ}かしいな。{本番|ほんばん}ももしダメだったら、また{来年受|らいねんう}け{直|なお}すまでだよ。",
                en: "Haha, what a throwback. And if the real exam doesn't go my way, I'll just retake it next year—that's all.",
              },
            ],
            punchline: "Nothing shows true N1 maturity like trading exam panic for a calm 受け直すまでだ.",
          },
        ],
      },
      {
        id: "n1-205-toiumono",
        heading: "3. [Duration] というもの — 'For an Entire Unbroken Span of Time'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to emphasize that a state or habit continued **unbroken for an entire stretch of time**, attach **`というもの`** right after a **time duration**: **`この三年間というもの`** ('for these entire past three years'), **`ここ数日というもの`** ('for the past several days straight'), **`この一週間というもの`** ('for this whole past week').",
              "Notice that **`[Duration] というもの`** always highlights **continuous, noticeable persistence**—often paired with `ずっと`, `一度も〜ない`, or `〜ばかりしている`: `ここ一週間というもの、雨が降り続いている` ('For this entire past week, it has been raining nonstop'). It is a close cousin of `〜てからというもの` from Lesson 182, except here it attaches directly to a **time span** rather than a verb!",
            ],
          },
          {
            type: "examples",
            title: "Unbroken spans of time: [Duration] というもの",
            items: [
              {
                jp: "ここ数日というもの、忙しすぎてニュースを見る暇もない。",
                markup: "ここ{数日|すうじつ}というもの、{忙|いそが}しすぎてニュースを{見|み}る{暇|ひま}もない。",
                en: "For the past several days straight, I've been too busy to even check the news.",
                literal: "The thing called these several days, being too busy, there is not even time to watch news.",
              },
              {
                jp: "この半年間というもの、彼は一日も欠かさず朝のランニングを続けている。",
                markup:
                  "この{半年間|はんとしかん}というもの、{彼|かれ}は{一日|いちにち}も{欠|か}かさず{朝|あさ}のランニングを{続|つづ}けている。",
                en: "For this entire past six months, he has kept up his morning run without missing a single day.",
                literal: "The thing called this half-year, he continues morning running without missing one day.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ともなく with Deliberate, High-Effort Actions!",
            wrong: {
              jp: "レポートを書くともなく、三時間かけて仕上げた。",
              markup: "レポートを{書|か}くともなく、{三時間|さんじかん}かけて{仕上|しあ}げた。",
              literal: "Without really intending to write a report, I spent three hours finishing it.",
            },
            right: {
              jp: "音楽を聞くともなく聞きながら、ゆっくりお茶を飲んだ。",
              markup: "{音楽|おんがく}を{聞|き}くともなく{聞|き}きながら、ゆっくりお{茶|ちゃ}を{飲|の}んだ。",
              en: "While half-listening to music without really paying attention, I sipped tea leisurely.",
            },
            explanation:
              "**`〜ともなく / ともなしに`** only pairs with **casual, drifting perception or passive verbs** (`見る`, `聞く`, `眺める`, `待つ`)—never deliberate, multi-hour tasks!",
          },
          {
            type: "scene",
            title: "Kenji-san's Quiet Wisdom",
            location: "Kissaten Kohaku, Saturday morning",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "この一か月というもの、レオ君は毎朝一番乗りで勉強してるね。",
                markup:
                  "この{一|いっ}か{月|げつ}というもの、レオ{君|くん}は{毎朝一番乗|まいあさいちばんの}りで{勉強|べんきょう}してるね。",
                en: "For this entire past month, you've been the very first one here studying every morning, Leo.",
              },
              {
                speaker: "Leo",
                jp: "はい！でも、ともすれば詰め込みすぎて頭がパンクしそうになるんですよね。",
                markup: "はい！でも、ともすれば{詰|つ}め{込|こ}みすぎて{頭|あたま}がパンクしそうになるんですよね。",
                en: "Yes! Though I'm all too apt to cram too much and feel like my brain is about to burst.",
              },
              {
                speaker: "Kenji-san",
                jp: "そういうときは窓の外でも見るともなく眺めて、深呼吸するまでだよ。",
                markup:
                  "そういうときは{窓|まど}の{外|そと}でも{見|み}るともなく{眺|なが}めて、{深呼吸|しんこきゅう}するまでだよ。",
                en: "At times like that, all you have to do is gaze absently out the window and take a deep breath.",
              },
            ],
            punchline: "Kenji-san's study advice: less panic, more 深呼吸するまでだ.",
          },
        ],
      },
      {
        id: "n1-205-comparison",
        heading: "4. Five Subtle Literary Adverbs & Endings at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice the calm, reflective elegance shared by all five patterns in this lesson. **`〜ともなく / ともなしに`** captures drifting, unintended perception (`見るともなく眺める`). **`ともすれば`** warns gently about an easy-to-make slip or tendency (`ともすれば見失いがちだ`). **`何しろ`** introduces the single biggest, most undeniable reason ('after all...').",
              "Meanwhile, **`〜までだ / までのことだ`** closes a sentence with cool, no-drama resolve ('I'll just do X, that's all'), and **`[Duration] というもの`** emphasizes an entire unbroken stretch of time (`この一年というもの`). On the JLPT N1 reading section, these five expressions are everywhere in personal essays and newspaper columns—recognizing their quiet rhythm instantly unlocks the author's tone, whether they are reflecting wistfully on a long year, warning gently about modern habits, or shrugging with mature composure. Notice also how `何しろ` works as a warm conversational bridge when you want to justify something enthusiastically—whether explaining why a tiny eight-seat ramen shop is impossible to book (`何しろ席が八つしかないのだから`) or why you are smiling on a Monday morning (`何しろ待ちに待った休みが近いからね`). Meanwhile, pairing `ともすれば` with `〜がちだ` or `〜てしまう` is one of the most reliable grammatical collocations in all of JLPT N1 reading comprehension, so spotting `ともすれば` at the start of a clause immediately tells you the author is about to highlight a subtle human blind spot. And whenever you want to close a thought with quiet dignity rather than panic, `〜までだ / までのことだ` lets you step back, breathe, and move forward calmly. Practice spotting all five in Japanese newspaper columns and personal essays, and you will feel how seamlessly they tie time, reflection, and quiet resolve together into natural N1 prose and everyday Japanese conversation across Japan.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: Nuance Adverbs & Time Spans",
            body: "• **Casually / without really intending to** → `Verb dict + ともなく / ともなしに` (`見る・聞く・眺める`)\n• **Apt to / prone to (undesirable slip)** → `ともすれば` (+ `〜がちだ / 〜てしまう`)\n• **After all / as you know** → `何しろ`\n• **Calm resolve ('I'll just X, that's all')** → `Verb dict + までだ / までのことだ`\n• **For an entire unbroken span** → `[Duration] + というもの`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "ともなく",
        reading: "ともなく",
        meaning: "without really intending to / absently / casually",
        note: "Also ともなしに; pairs with 見る, 聞く, 眺める.",
      },
      {
        word: "ともすれば",
        reading: "ともすれば",
        meaning: "apt to / prone to / liable to (slip into a bad habit)",
        note: "Often pairs with 〜がちだ or 〜てしまう.",
      },
      {
        word: "何しろ",
        reading: "なにしろ",
        meaning: "after all / as you know / because honestly",
        note: "Introduces the single strongest, most obvious reason.",
      },
      {
        word: "までだ",
        reading: "までだ",
        meaning: "all I have to do is / I'll just X, that's all",
        note: "Also までのことだ; expresses calm resolve or simple resignation.",
      },
      {
        word: "というもの",
        reading: "というもの",
        meaning: "for an entire unbroken span of (time)",
        note: "Follows a duration: この一年というもの, ここ数日というもの.",
      },
      {
        word: "ゆとり",
        reading: "ゆとり",
        meaning: "leeway / breathing room / peace of mind",
        note: "Frequent essay noun paired with ともすれば失ってしまう.",
      },
      {
        word: "日本語漬け",
        reading: "にほんごづけ",
        meaning: "totally immersed / steeped in Japanese",
        note: "Fun compound using 漬け ('pickled in').",
      },
      {
        word: "一番乗り",
        reading: "いちばんのり",
        meaning: "being the very first to arrive",
        note: "Great everyday idiomatic noun.",
      },
    ],
    miniChecks: [
      {
        id: "n1-205-check-1",
        prompt: "Fill in the blank: テレビを（　）見ていると、懐かしいCMが流れてきた。",
        choices: ["見るともなく", "見るまでだ", "何しろ", "ともすれば"],
        answerIndex: 0,
        explanation: "**`見るともなく`** means **'absently / without really intending to watch'**.",
      },
      {
        id: "n1-205-check-2",
        prompt: "Fill in the blank: 仕事に慣れてくると、（　）確認作業をおろそかにしがちだ。",
        choices: ["見るともなく", "ともすれば", "までだ", "というもの"],
        answerIndex: 1,
        explanation: "**`ともすれば`** means **'apt to / prone to'** and naturally pairs with **`〜がちだ`**.",
      },
      {
        id: "n1-205-check-3",
        prompt: "Fill in the blank: もしチケットが売り切れていたら、家で映画を見る（　）。",
        choices: ["までだ", "ともすれば", "何しろ", "というもの"],
        answerIndex: 0,
        explanation:
          "**`Verb dict + までだ`** expresses **calm, simple resolve** ('if it's sold out, I'll just watch a movie at home—that's all').",
      },
      {
        id: "n1-205-check-4",
        prompt: "Fill in the blank: ここ一週間（　）、ずっと寒い日が続いている。",
        choices: ["ともなく", "までだ", "というもの", "ともすれば"],
        answerIndex: 2,
        explanation:
          "**`[Duration] + というもの`** emphasizes an **entire unbroken span of time** (`ここ一週間というもの`).",
      },
    ],
    takeaway:
      "Master N1's quiet, reflective nuance: **`ともなく / ともなしに`** for drifting attention, **`ともすれば`** for easy-to-make slips, **`何しろ`** for 'after all', **`までだ / までのことだ`** for calm resolve, and **`[Duration] というもの`** for unbroken spans of time.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Read essays using ともなく, ともすれば, and までだ",
        reason: "Notice how these quiet connectors set the reflective tone of Japanese columns.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 essay nouns (ゆとり・効率・一番乗り)",
        reason: "Pair reflective vocabulary with ともすれば and 何しろ.",
      },
    ],
  },

  "wrapup-toiuwakeda-towa": {
    slug: "wrapup-toiuwakeda-towa",
    hook: {
      setting:
        "Sunday afternoon at Kissaten Kohaku; Kenji-san reveals both his secret coffee trick and Mochi's astonishing age",
      text: "Every great mystery—and every great conversation—has two climactic moments: connecting the dots (**`というわけだ`**, 'so *that's* why!'), adding a careful nuance (**`というわけではない`**, 'it's not that...'), and gasping in genuine surprise at a jaw-dropping fact (**`十四歳とは！`**, 'to think Mochi is fourteen years old!'). Let's lock in these three high-frequency N1 wrap-up and surprise patterns.",
    },
    sections: [
      {
        id: "n1-206-toiuwakeda",
        heading: "1. 〜というわけだ — 'So That's Why / That Means'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you connect the dots at the end of an explanation and deliver the logical conclusion, Japanese uses **`Plain form + というわけだ`** (`というわけだ`, polite **`というわけです`**). It translates cleanly as **'so that's why / so that means / in other words, it comes down to X'**. For example: `つまり、この豆を二度焙煎しているから香りが深いというわけですね` ('In other words, because you roast these beans twice, the aroma is so deep—so *that's* why!').",
              "Notice how **`というわけだ`** is the ultimate **aha-moment wrap-up**. You can use it when summarizing your own explanation (`以上の理由から、計画を延期する運びとなったわけです`) or when confirming someone else's story (`なるほど、それで昨日休んだというわけか`, 'I see—so *that's* why you took yesterday off!'). It makes your logic sound crystal clear and effortlessly structured.",
            ],
          },
          {
            type: "examples",
            title: "Connecting the dots: 〜というわけだ",
            items: [
              {
                jp: "なるほど、お湯の温度を少し下げて淹れているから、苦味が抑えられているというわけですね。",
                markup:
                  "なるほど、お{湯|ゆ}の{温度|おんど}を{少|すこ}し{下|さ}げて{淹|い}れているから、{苦味|にがみ}が{抑|おさ}えられているというわけですね。",
                en: "I see—so because you brew it at a slightly lower water temperature, the bitterness is kept in check!",
                literal:
                  "Indeed, because brewing lowering water temperature slightly, bitterness is suppressed—so that's the reason.",
              },
              {
                jp: "割引クーポンを使えば、実質半額で買えるというわけだ。",
                markup:
                  "{割引|わりびき}クーポンを{使|つか}えば、{実質半額|じっしつはんがく}で{買|か}えるというわけだ。",
                en: "So that means if you use the discount coupon, you can effectively buy it for half price.",
                literal: "If using the discount coupon, it means one can buy at effectively half price.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-206-toiuwakedewanai",
        heading: "2. 〜というわけではない — Nuanced Disclaimers ('It's Not That...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Just as important as stating a conclusion is **preventing a misunderstanding**. Flip `というわけだ` into the negative and you get **`Plain form + というわけではない`** (`というわけではない`, spoken **`というわけじゃない`**): **'it is not the case that... / I don't mean that...'**.",
              "This is one of the single most polite, diplomatic phrases in Japanese workplace and everyday life! Instead of a blunt 'no', you soften the edges: `甘いものが嫌いというわけではないが、今はコーヒーだけでいい` ('It's not that I dislike sweets, it's just that right now coffee alone is fine') or `反対しているというわけではないのですが、予算が少し心配です` ('It's not that I'm opposed to it, I'm just a bit concerned about the budget'). Notice how it almost always sets up a balanced `が / けれど` follow-up.",
            ],
          },
          {
            type: "examples",
            title: "Diplomatic disclaimers: 〜というわけではない",
            items: [
              {
                jp: "高ければ必ず品質が良いというわけではない。",
                markup: "{高|たか}ければ{必|かなら}ず{品質|ひんしつ}が{良|よ}いというわけではない。",
                en: "It isn't necessarily the case that if something is expensive, the quality is always good.",
                literal: "It is not the logic that if expensive, quality is necessarily good.",
              },
              {
                jp: "やる気がないというわけではないのですが、今週は少し疲れがたまっています。",
                markup:
                  "やる{気|き}がないというわけではないのですが、{今週|こんしゅう}は{少|すこ}し{疲|つか}れがたまっています。",
                en: "It's not that I lack motivation—it's just that fatigue has built up a bit this week.",
                literal: "It is not that there is no motivation, but this week tiredness has accumulated.",
              },
            ],
          },
          {
            type: "scene",
            title: "Mochi's Shocking Age Reveal",
            location: "Kissaten Kohaku counter, Sunday 2:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、そういえばもちって今何歳なんですか？すごく毛並みがツヤツヤですよね！",
                markup:
                  "{健司|けんじ}さん、そういえばもちって{今何歳|いまなんさい}なんですか？すごく{毛並|けな}みがツヤツヤですよね！",
                en: "Kenji-san, come to think of it, how old is Mochi now? His coat is so glossy!",
              },
              {
                speaker: "Kenji-san",
                jp: "もちはね、今年の春で十四歳になったんだよ。",
                markup: "もちはね、{今年|ことし}の{春|はる}で{十四歳|じゅうよんさい}になったんだよ。",
                en: "Mochi actually turned fourteen this spring.",
              },
              {
                speaker: "Leo",
                jp: "ええっ！？あんなに元気に走り回ってるのに、もう十四歳とは！信じられません！",
                markup:
                  "ええっ！？あんなに{元気|げんき}に{走|はし}り{回|まわ}ってるのに、もう{十四歳|じゅうよんさい}とは！{信|しん}じられません！",
                en: "Whaat?! To think he's already fourteen when he runs around with so much energy! I can't believe it!",
              },
              {
                speaker: "Kenji-san",
                jp: "毎日規則正しく昼寝してるからね。つまり、よく寝るのが長生きの秘訣というわけさ。",
                markup:
                  "{毎日規則正|まいにちきそくただ}しく{昼寝|ひるね}してるからね。つまり、よく{寝|ね}るのが{長生|ながい}きの{秘訣|ひけつ}というわけさ。",
                en: "He takes his naps on a strict schedule every day, after all. In other words, sleeping well is the secret to a long life!",
              },
            ],
            punchline: "Mochi is 14 years old (`十四歳とは!`)—officially Leo's senior in both age and Tokyo wisdom.",
          },
        ],
      },
      {
        id: "n1-206-towa",
        heading: "3. 〜とは — Genuine Surprise at an Unexpected Fact ('To Think That...!')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you hear a fact that genuinely catches you off guard—a friend winning a national prize, a quiet café being fifty years old, or Mochi turning fourteen—N1 ends the sentence with **`Plain form / Noun + とは`** (`とは`, literally a shortened form of `とは驚いた / とは思わなかった`): **'to think that X! / I can't believe that X!'**.",
              "Notice the emotional punch of leaving `驚いた` ('I'm shocked') unspoken at the end: `まさか彼が優勝するとは！` ('To think that he of all people would win!'), `こんなに近くに名店があったとは` ('To think there was such a famous shop this close by!'). You can also use it in the middle of a sentence (`〜とは驚いた / 〜とは思わなかった`), yet closing right on **`とは！`** is the crispest, most expressive N1 exclamation.",
            ],
          },
          {
            type: "examples",
            title: "Genuine surprise: 〜とは",
            items: [
              {
                jp: "一年前までひらがなも読めなかった彼が、N1に合格するとは！",
                markup:
                  "{一年前|いちねんまえ}までひらがなも{読|よ}めなかった{彼|かれ}が、N1に{合格|ごうかく}するとは！",
                en: "To think that he, who couldn't even read hiragana a year ago, passed JLPT N1!",
                literal: "That he who couldn't read even hiragana until a year ago passes N1!",
              },
              {
                jp: "こんなに静かな住宅街に、創業五十年の老舗があるとは知らなかった。",
                markup:
                  "こんなに{静|しず}かな{住宅街|じゅうたくがい}に、{創業五十年|そうぎょうごじゅうねん}の{老舗|しにせ}があるとは{知|し}らなかった。",
                en: "I had no idea that a fifty-year-old historic shop was tucked away in such a quiet residential neighborhood.",
                literal: "I did not know that a 50-year-old shop existed in such a quiet residential area.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜というわけだ for Simple Physical Observations!",
            wrong: {
              jp: "あ、外を見て。雨が降っているというわけだ。",
              markup: "あ、{外|そと}を{見|み}て。{雨|あめ}が{降|ふ}っているというわけだ。",
              literal: "Oh, look outside. So logically that means it's raining (unnatural!).",
            },
            right: {
              jp: "あ、湿度が急に上がったと思ったら、雨が降ってきたというわけか。",
              markup:
                "あ、{湿度|しつど}が{急|きゅう}に{上|あ}がったと{思|おも}ったら、{雨|あめ}が{降|ふ}ってきたというわけか。",
              en: "Oh, I wondered why the humidity suddenly jumped—so it started raining, that's why!",
            },
            explanation:
              "**`〜というわけだ`** always wraps up a **logical connection, explanation, or realization**—never a raw, standalone visual observation!",
          },
          {
            type: "scene",
            title: "The Secret Behind Kenji-san's Toast",
            location: "Kissaten Kohaku, Sunday 2:30 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "健司さん、この厚切りトースト、外はカリカリで中はふわふわ！特別なオーブンを使ってるんですか？",
                markup:
                  "{健司|けんじ}さん、この{厚切|あつぎ}りトースト、{外|そと}はカリカリで{中|なか}はふわふわ！{特別|とくべつ}なオーブンを{使|つか}ってるんですか？",
                en: "Kenji-san, this thick-cut toast is crispy outside and fluffy inside! Do you use a special oven?",
              },
              {
                speaker: "Kenji-san",
                jp: "いや、高級な機械というわけではないんだよ。焼く前に表面に霧吹きでほんの少し水をかけるだけさ。",
                markup:
                  "いや、{高級|こうきゅう}な{機械|きかい}というわけではないんだよ。{焼|や}く{前|まえ}に{表面|ひょうめん}に{霧吹|きりふ}きでほんの{少|すこ}し{水|みず}をかけるだけさ。",
                en: "No, it's not that it's a fancy machine. I just lightly mist the surface with a tiny bit of water before toasting.",
              },
              {
                speaker: "Leo",
                jp: "へえっ、そんな簡単なコツでこんなに美味しくなるとは！今日帰ったらすぐ試してみます！",
                markup:
                  "へえっ、そんな{簡単|かんたん}なコツでこんなに{美味|おい}しくなるとは！{今日帰|きょうかえ}ったらすぐ{試|ため}してみます！",
                en: "Whoa, to think such a simple trick makes it this delicious! I'm trying that the second I get home today!",
              },
            ],
            punchline: "N1 grammar + real Tokyo kissaten toast hacks—truly 一石二鳥.",
          },
        ],
      },
      {
        id: "n1-206-comparison",
        heading: "4. Logic, Disclaimers & Surprise at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "These three compact patterns are among the highest-frequency conversational and reading tools in all of Japanese. **`〜というわけだ`** connects the dots and summarizes the logical takeaway ('so *that's* why / that means'). **`〜というわけではない`** gently corrects an assumption or softens a refusal ('it's not that...').",
              "And **`〜とは`** delivers crisp, heartfelt surprise at an unexpected fact ('to think that...!'). Notice how naturally all three work together in real dialogue: you hear a surprising fact (`とは！`), ask for the reason, receive a nuanced clarification (`というわけではない`), and nod with a satisfied conclusion (`というわけですね！`). Master this three-step rhythm, and your Japanese conversations will flow with effortless native logic and emotional warmth. On the JLPT N1, pay close attention to how `というわけではない` creates **partial negation** rather than total rejection: when an author writes `反対しているというわけではない` ('it's not that I'm opposed') or `簡単だというわけではない` ('it's not that it's easy'), they are deliberately carving out a balanced middle ground before introducing their real main point after `が` or `しかし`. Likewise, `というわけだ` often appears in the final sentence of an explanatory paragraph to summarize a multi-step cause-and-effect chain into one crisp takeaway—making it a golden signpost when you are scanning a long N1 reading passage for the author's conclusion. And whenever a friend drops a jaw-dropping reveal, ending your reaction with a crisp `〜とは！` captures genuine, understated Japanese amazement far more naturally than a textbook exclamation. Keep all three patterns ready in your active toolkit—they are among the highest-mileage connectors you will use every single day in real Japanese life. Notice too how `というわけではない` pairs naturally with polite workplace hedging when you want to decline an extra task or question a schedule without sounding defensive (`協力したくないというわけではないのですが、今週は手一杯でして`), and how `というわけだ` gives presentations a crisp, satisfying sense of closure when you tie your data back to your main proposal. Together with the heartfelt surprise of `〜とは！`, these three compact expressions cover logic, diplomacy, and genuine emotion in every conversation. Practice using `というわけだ` to summarize a story, `というわけではない` to soften a polite clarification, and `〜とは！` to react naturally to surprising news whenever you chat with friends or read modern Japanese fiction.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Three-Step Conversation Flow",
            body: "• **Connect the dots / summarize logic** → `Plain form + というわけだ`\n• **Soften a disclaimer / partial negation** → `Plain form + というわけではない`\n• **Express genuine surprise at a fact** → `Plain form / Noun + とは！`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "というわけだ",
        reading: "というわけだ",
        meaning: "so that's why / so that means / in other words",
        note: "Summarizes a logical conclusion or realization.",
      },
      {
        word: "というわけではない",
        reading: "というわけではない",
        meaning: "it is not that... / not necessarily",
        note: "Diplomatic disclaimer softening a 'no' or preventing misunderstanding.",
      },
      {
        word: "とは",
        reading: "とは",
        meaning: "to think that...! / I can't believe that...!",
        note: "Sentence-ending exclamation of genuine surprise.",
      },
      {
        word: "秘訣",
        reading: "ひけつ",
        meaning: "secret / key to success",
        note: "Classic partner of というわけだ (長生きの秘訣というわけだ).",
      },
      {
        word: "実質",
        reading: "じっしつ",
        meaning: "effectively / in substance / virtually",
        note: "High-frequency N1 business & news noun (実質半額).",
      },
      {
        word: "創業",
        reading: "そうぎょう",
        meaning: "founding of a business or shop",
        note: "Seen on shop signs across Japan (創業五十年).",
      },
      {
        word: "霧吹き",
        reading: "きりふき",
        meaning: "spray bottle / mister",
        note: "Useful everyday household noun.",
      },
      {
        word: "毛並み",
        reading: "けなみ",
        meaning: "coat of fur (of a cat or dog)",
        note: "Essential vocabulary for praising Mochi!",
      },
    ],
    miniChecks: [
      {
        id: "n1-206-check-1",
        prompt: "Fill in the blank: つまり、全員が賛成したから企画が通った（　）ですね。",
        choices: ["というわけ", "とは", "ともなく", "までだ"],
        answerIndex: 0,
        explanation:
          "**`というわけですね`** summarizes a logical conclusion ('so that means the proposal passed because everyone agreed!').",
      },
      {
        id: "n1-206-check-2",
        prompt: "Fill in the blank: 英語が全く話せない（　）が、ビジネス会議はまだ難しい。",
        choices: ["というわけだ", "というわけではない", "とは", "までだ"],
        answerIndex: 1,
        explanation:
          "**`というわけではない`** gives a **nuanced disclaimer** ('it's not that I can't speak English at all, but...').",
      },
      {
        id: "n1-206-check-3",
        prompt: "Fill in the blank: まさかあの静かな彼がロックバンドのボーカルだった（　）！",
        choices: ["というわけだ", "というわけではない", "とは", "までだ"],
        answerIndex: 2,
        explanation:
          "**`〜とは！`** expresses **genuine surprise at an unexpected fact** ('to think that quiet guy was a rock-band vocalist!').",
      },
      {
        id: "n1-206-check-4",
        prompt: "Which sentence uses 〜というわけではない most naturally?",
        choices: [
          "辛い料理が食べられないというわけではないが、甘口のほうが好きだ。",
          "雨が降ったというわけではない、傘をさした。",
          "駅に着いたというわけではない、切符を買った。",
          "おはようございますというわけではない。",
        ],
        answerIndex: 0,
        explanation: "**`食べられないというわけではないが〜`** diplomatically clarifies a nuanced preference.",
      },
    ],
    takeaway:
      "Wrap up explanations and react like a native: **`というわけだ`** to connect the dots, **`というわけではない`** for diplomatic disclaimers, and **`とは！`** for heartfelt surprise at an unexpected fact.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare というわけだ, というわけではない, and とは",
        reason: "See how logic, disclaimers, and surprise shape real Japanese dialogue.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 nouns (秘訣・実質・創業)",
        reason: "Reinforce high-frequency vocabulary from everyday explanations.",
      },
    ],
  },

  "expressive-endings-sa-wa-zo": {
    slug: "expressive-endings-sa-wa-zo",
    hook: {
      setting:
        "Tuesday evening; Leo and Mika are reading a Japanese novel aloud at the kitchen table and acting out the characters",
      text: "Open any Japanese novel, manga, or anime script, and you immediately notice how **a single syllable at the end of a sentence paints an entire personality**. Breezy, shrugging **`さ`**. Soft, warm—or Kansai emphatic—**`わ`**. Bold, determined **`ぞ`** and cool buddy **`ぜ`**. And exasperated, 'I told you already!' **`ってば`** and **`ったら`**. Mastering these expressive sentence-ending particles unlocks the living voice of Japanese fiction and real-life banter.",
    },
    sections: [
      {
        id: "n1-207-sa-wa",
        heading: "1. さ & わ — Breezy Confidence & Softened (or Kansai) Emphasis",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`さ`** is the breezy, casual cousin of `よ`. It adds a light, shrugging **'well, obviously / you know / no big deal'** vibe: `大丈夫さ` ('It'll be fine, no worries'), `そんなの当たり前さ` ('Well, that's obvious!'). In Tokyo casual speech, you also hear `さ` mid-sentence as a friendly filler (`昨日さ、駅前でさ...`, 'Hey, yesterday, at the station...'). Note that `さ` is strictly casual—never use it with your boss or clients!",
              "**`わ`** has **two distinct personalities** in modern Japan, and knowing both is essential for reading fiction and traveling! In standard Tokyo fiction and polite feminine speech, rising-intonation **`わ`** softens an assertion with warmth and poise: `本当にきれいだわ` ('It's truly lovely'), `私も行くわ` ('I'll go too'). Meanwhile, in **Kansai dialect** (and increasingly in casual speech across Japan by speakers of all genders), falling-intonation **`わ`** is a lively, neutral **emphatic `よ`**: `これ、めっちゃ美味しいわ！` ('Man, this is super delicious!').",
            ],
          },
          {
            type: "examples",
            title: "Breezy さ & two-faced わ",
            items: [
              {
                jp: "失敗したって気にすることないさ。次があるよ。",
                markup: "{失敗|しっぱい}したって{気|き}にすることないさ。{次|つぎ}があるよ。",
                en: "No need to sweat it even if you messed up. There's always next time.",
                literal: "Even if failed, nothing to mind (breezy さ). There is a next time.",
              },
              {
                jp: "あ、今日は風が涼しくて気持ちいいわね。",
                markup: "あ、{今日|きょう}は{風|かぜ}が{涼|すず}しくて{気持|きも}ちいいわね。",
                en: "Oh, the breeze is so cool and pleasant today, isn't it?",
                literal: "Oh, today the wind is cool and feels good (warm わね).",
              },
            ],
          },
        ],
      },
      {
        id: "n1-207-zo-ze",
        heading: "2. ぞ & ぜ — Bold Determination, Warnings & Buddy Energy",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step into manga, action novels, and spirited banter, and **`ぞ`** and **`ぜ`** are everywhere:",
              "**`ぞ`** is bold, forceful, and emphatic. It has two classic uses: **pumping yourself up** (`よし、今日も頑張るぞ！`, 'Alright, I'm gonna crush it today!') and **issuing a sharp warning** (`危ないぞ！`, 'Watch out!'; `急がないと遅れるぞ！`, 'Hurry up or we'll be late!'). Even people who rarely use `ぞ` with others often use it in **self-talk** (`よし、やるぞ！`).",
              "**`ぜ`** is cooler, chummier, and slightly swaggering—classic **close-friend buddy energy**: `行こうぜ！` ('Let's roll!'), `最高だぜ！` ('This is awesome, man!'). Because both `ぞ` and `ぜ` are strong and rough-edged, you should **recognize them effortlessly in fiction and speech**, while saving them for close friends or self-pep-talks rather than formal settings.",
            ],
          },
          {
            type: "examples",
            title: "Pep-talks, warnings & buddy energy",
            items: [
              {
                jp: "よし、今日こそこの難問を自力で解いてみせるぞ！",
                markup: "よし、{今日|きょう}こそこの{難問|なんもん}を{自力|じりき}で{解|と}いてみせるぞ！",
                en: "Alright, today's the day I solve this tough problem on my own!",
                literal: "Alright, today for sure I will solve this hard problem by my own power (determined ぞ)!",
              },
              {
                jp: "ほら、そろそろ出発しようぜ。電車に遅れるよ。",
                markup: "ほら、そろそろ{出発|しゅっぱつ}しようぜ。{電車|でんしゃ}に{遅|おく}れるよ。",
                en: "Come on, let's head out already. We'll miss the train.",
                literal: "Hey, let's depart soon (buddy ぜ). We'll be late for the train.",
              },
            ],
          },
          {
            type: "scene",
            title: "Reading a Novel Aloud",
            location: "Leo's living room, Tuesday 8:00 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "「よし、今夜こそ犯人を見つけるぞ！」——おっ、やっぱり「ぞ」がつくと一気に探偵っぽいね！",
                markup:
                  "「よし、{今夜|こんや}こそ{犯人|はんにん}を{見|み}つけるぞ！」——おっ、やっぱり「ぞ」がつくと{一気|いっき}に{探偵|たんてい}っぽいね！",
                en: "'Alright, tonight's the night I catch the culprit!' —Whoa, adding 'zo' instantly makes it sound like a detective!",
              },
              {
                speaker: "Mika",
                jp: "じゃあ次は相棒のセリフ読むね。「焦るなって、相棒。証拠は必ず見つかるさ」——どう？",
                markup:
                  "じゃあ{次|つぎ}は{相棒|あいぼう}のセリフ{読|よ}むね。「{焦|あせ}るなって、{相棒|あいぼう}。{証拠|しょうこ}は{必|かなら}ず{見|み}つかるさ」——どう？",
                en: "Then I'll read the sidekick's line next. 'Don't rush, partner. We'll definitely find the evidence.' —How was that?",
              },
              {
                speaker: "Leo",
                jp: "めちゃくちゃ上手い！あ、ちょっと待って、もちが小説の上に座っちゃった……こら、もちったら！",
                markup:
                  "めちゃくちゃ{上手|うま}い！あ、ちょっと{待|ま}って、もちが{小説|しょうせつ}の{上|うえ}に{座|すわ}っちゃった……こら、もちったら！",
                en: "Super good! Oh, hold on, Mochi just sat right on top of the novel... Hey, Mochi, come on!",
              },
              {
                speaker: "Mika",
                jp: "「どいてってば！」って言っても全然動かないね、あはは。",
                markup: "「どいてってば！」って{言|い}っても{全然動|ぜんぜんうご}かないね、あはは。",
                en: "Even when you say 'move already!' he doesn't budge an inch, hahaha.",
              },
            ],
            punchline: "Mochi ignores ぞ, ぜ, さ, and ってば with equal royal indifference.",
          },
        ],
      },
      {
        id: "n1-207-tteba-ttara",
        heading: "3. 〜ってば & 〜ったら — 'I Told You Already!' & Exasperated Affection",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone isn't listening—or is being adorably stubborn—spoken Japanese reaches for **`〜ってば`** (`ってば`, short for `と言えば`) and **`〜ったら`** (`ったら`, short for `と言ったら`):",
              "**`〜ってば`** means **'I told you already! / come on, seriously!'**: `もう分かったってば！` ('I *said* I got it already!'), `早く起きてってば！` ('Wake up already!'). It shows lively impatience when repeating yourself to a friend or family member.",
              "**`〜ったら`** works both at the end of a sentence (`もう、知らないったら！`, 'Ugh, I don't care anymore!') and right after a **person's name** (`レオったら、また鍵忘れてるよ！`, 'Oh Leo, you forgot your keys *again*!'). Notice the affectionate, exasperated warmth—it is the sound of someone who knows you well enough to roll their eyes and smile at the same time.",
            ],
          },
          {
            type: "examples",
            title: "Impatient banter: 〜ってば & 〜ったら",
            items: [
              {
                jp: "もう大丈夫だってば！そんなに心配しなくても平気だよ。",
                markup: "もう{大丈夫|だいじょうぶ}だってば！そんなに{心配|しんぱい}しなくても{平気|へいき}だよ。",
                en: "I told you I'm fine already! You don't need to worry so much.",
                literal: "I say it's fine already! Even without worrying so much, I'm okay.",
              },
              {
                jp: "もう、レオったら、また靴下を片方だけ脱ぎっぱなしにしてる！",
                markup: "もう、レオったら、また{靴下|くつした}を{片方|かたほう}だけ{脱|ぬ}ぎっぱなしにしてる！",
                en: "Honestly, Leo, you left just one sock lying around again!",
                literal: "Honestly, speaking of Leo, again leaving just one sock taken off!",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Use さ, ぞ, ぜ, or ってば in Polite Workplace Speech!",
            wrong: {
              jp: "部長、明日の会議は十時からだぞ。",
              markup: "{部長|ぶちょう}、{明日|あした}の{会議|かいぎ}は{十時|じゅうじ}からだぞ。",
              literal: "Buchō, tomorrow's meeting is at 10, ya hear me?! (career-ending!).",
            },
            right: {
              jp: "部長、明日の会議は十時からとなっております。",
              markup: "{部長|ぶちょう}、{明日|あした}の{会議|かいぎ}は{十時|じゅうじ}からとなっております。",
              en: "Buchō, tomorrow's meeting is scheduled to begin at ten o'clock.",
            },
            explanation:
              "All six particles in this lesson (**`さ・わ・ぞ・ぜ・ってば・ったら`**) are **casual/expressive**—essential for reading fiction, manga, and intimate banter, but strictly off-limits in formal business keigo!",
          },
          {
            type: "scene",
            title: "Pre-Exam Pep Talk",
            location: "Outside the station, Wednesday morning",
            lines: [
              {
                speaker: "Leo",
                jp: "よし、今日も仕事が終わったら過去問を一回分解くぞ！",
                markup:
                  "よし、{今日|きょう}も{仕事|しごと}が{終|お}わったら{過去問|かこもん}を{一回分解|いっかいぶんと}くぞ！",
                en: "Alright, after work today I'm gonna knock out a full past exam!",
              },
              {
                speaker: "Mika",
                jp: "いい気合だね！でも無理して夜更かししないでね。",
                markup: "いい{気合|きあい}だね！でも{無理|むり}して{夜更|よふ}かししないでね。",
                en: "Great spirit! Just don't push yourself and stay up too late, okay?",
              },
              {
                speaker: "Leo",
                jp: "分かってるってば！ちゃんと十二時には寝るさ。",
                markup: "{分|わ}かってるってば！ちゃんと{十二時|じゅうにじ}には{寝|ね}るさ。",
                en: "I got it already! I'll definitely be in bed by midnight, no worries.",
              },
            ],
            punchline: "Self-talk ぞ + casual ってば + breezy さ = effortless natural Tokyo banter.",
          },
        ],
      },
      {
        id: "n1-207-comparison",
        heading: "4. Six Expressive Sentence Endings at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you read Japanese novels, watch anime, or listen to JLPT N1 dialogues, sentence-ending particles are your **instant character radar**. **`さ`** signals breezy, casual confidence. **`わ`** signals either soft warmth (rising tone) or lively Kansai emphasis (falling tone). **`ぞ`** signals bold determination, self-pep-talks, or sharp warnings, while **`ぜ`** brings relaxed buddy swagger.",
              "And **`〜ってば`** and **`〜ったら`** signal playful impatience or exasperated affection between people who know each other well. Recognizing these six voices immediately lets you feel the exact relationship, age gap, and emotional temperature of any Japanese scene without ever needing stage directions. As you transition from textbooks into native Japanese novels, manga, podcasts, and TV dramas, pay special attention to how writers use these six tiny syllables to distinguish speakers even when no speaker name is written on the page: a breezy `さ` signals a laid-back confidant, a warm rising `わ` signals poise or affection, a falling Kansai `わ` signals lively everyday energy, a bold `ぞ` signals determination or a warning, a casual `ぜ` signals close buddy banter, and `ってば / ったら` signals playful impatience between people who know each other inside out. Remember the golden rule of register: enjoy recognizing all six in fiction and intimate friendships, while keeping your workplace and formal Japanese safely anchored in polite `です・ます` and keigo. Mastering both sides of that register switch is what makes your Japanese sound truly alive, natural, and culturally fluent. Try reading a page of your favorite Japanese manga or light novel aloud this week and underlining every sentence-ending particle (`さ`, `わ`, `ぞ`, `ぜ`, `ってば`, `ったら`)—you will immediately hear how each character's personality, warmth, and energy jump off the page with just one tiny syllable at the end of the line. Once your ear tunes into those subtle endings, reading unadapted Japanese fiction and enjoying real-life Tokyo banter becomes twice as vivid, humorous, and deeply rewarding every single time you open a book or chat with friends.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Character Voice Cheat Sheet",
            body: "• **Breezy / 'no big deal'** → `さ`\n• **Soft warmth (rising) / Kansai emphasis (falling)** → `わ`\n• **Determined pep-talk / bold warning** → `ぞ`\n• **Close-friend buddy swagger** → `ぜ`\n• **Impatient 'I told you already!'** → `〜ってば`\n• **Exasperated affection ('oh, Name!')** → `〜ったら`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "さ",
        reading: "さ",
        meaning: "breezy casual assertion ('you know / no worries')",
        note: "Casual counterpart of よ; also used mid-sentence as a filler.",
      },
      {
        word: "わ",
        reading: "わ",
        meaning: "softened emphasis (Tokyo) / lively emphasis (Kansai)",
        note: "Intonation changes the nuance completely.",
      },
      {
        word: "ぞ",
        reading: "ぞ",
        meaning: "bold emphasis / self-pep-talk / sharp warning",
        note: "よし、頑張るぞ！ ('Alright, let's do this!').",
      },
      {
        word: "ぜ",
        reading: "ぜ",
        meaning: "cool, chummy buddy emphasis",
        note: "行こうぜ！ ('Let's go, man!').",
      },
      {
        word: "ってば",
        reading: "ってば",
        meaning: "I told you already! / come on!",
        note: "Casual contraction of と言えば.",
      },
      {
        word: "ったら",
        reading: "ったら",
        meaning: "honestly! / oh, [Name]!",
        note: "Casual contraction of と言ったら; affectionate exasperation.",
      },
      {
        word: "セリフ",
        reading: "せりふ",
        meaning: "line of dialogue (in a play, film, or novel)",
        note: "Often written in katakana; kanji is 台詞.",
      },
      {
        word: "自力で",
        reading: "じりきで",
        meaning: "by one's own strength / on one's own",
        note: "Useful N1 expression for independent problem-solving.",
      },
    ],
    miniChecks: [
      {
        id: "n1-207-check-1",
        prompt: "Which particle best fits a determined self-pep-talk: 「よし、明日こそ早起きする（　）！」",
        choices: ["ぞ", "ってば", "ったら", "とは"],
        answerIndex: 0,
        explanation: "**`ぞ`** is the classic particle for **pumping yourself up** (`よし、早起きするぞ！`).",
      },
      {
        id: "n1-207-check-2",
        prompt: "What nuance does 「もう、分かったってば！」 express?",
        choices: [
          "Polite formal agreement to a client",
          "Lively impatience ('I told you I got it already!')",
          "Quiet literary regret",
          "Kansai-style amazement",
        ],
        answerIndex: 1,
        explanation: "**`〜ってば`** expresses **impatient repetition** between friends or family.",
      },
      {
        id: "n1-207-check-3",
        prompt: "Which phrase shows exasperated affection right after a friend's name?",
        choices: ["レオぞ", "レオぜ", "レオったら", "レオさ"],
        answerIndex: 2,
        explanation: "**`[Name] + ったら`** expresses **affectionate exasperation** ('Oh Leo, honestly!').",
      },
      {
        id: "n1-207-check-4",
        prompt: "Where are さ, ぞ, ぜ, and ってば appropriate?",
        choices: [
          "In formal emails to clients",
          "In novels, manga, self-talk, and casual banter with close friends",
          "In legal contracts and bylaws",
          "In opening speeches at company ceremonies",
        ],
        answerIndex: 1,
        explanation:
          "All of these are **casual, expressive particles**—vital for fiction and close banter, never for formal keigo.",
      },
    ],
    takeaway:
      "Hear the living voice of Japanese fiction and banter: **`さ`** (breezy), **`わ`** (warm or Kansai emphatic), **`ぞ`** (determined/warning), **`ぜ`** (buddy swagger), **`ってば`** ('I told you already!'), and **`ったら`** (affectionate exasperation).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Read dialogue excerpts with expressive sentence endings",
        reason: "Practice hearing character voice and emotional subtext without translations.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review fiction & banter vocabulary (セリフ・相棒・自力)",
        reason: "Build fluency for reading unadapted novels and manga.",
      },
    ],
  },

  "yojijukugo-metaphorical-verbs": {
    slug: "yojijukugo-metaphorical-verbs",
    hook: {
      setting:
        "Thursday afternoon at the office; Buchō sums up a three-month product launch in four crisp kanji: 試行錯誤",
      text: "Why spend twenty words saying 'trying different approaches repeatedly and learning from mistakes' when Japanese compresses the entire journey into four crisp kanji: **`試行錯誤`** (`しこうさくご`)? Today Leo masters the **four-character idioms (`四字熟語`)** and **body-part metaphorical idioms** (`目が回る`, `手を抜く`, `腹が立つ`) that actually appear in modern Tokyo workplaces, newspapers, and JLPT N1 exams.",
    },
    sections: [
      {
        id: "n1-208-yojijukugo",
        heading: "1. High-Frequency 四字熟語 — Four Kanji, One Whole Paragraph",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`四字熟語`** (`よじじゅくご`, four-character idiomatic compounds) are Japanese's ultimate compression algorithm. Forget memorizing obscure ancient idioms nobody uses—focus first on the **everyday N1 workhorses** you will actually hear in meetings and read in news articles:",
              "• **`試行錯誤`** (`しこうさくご`, 'trial and error'): literally 'try-action, mix-mistake'. Used constantly in tech, design, and cooking (`試行錯誤を繰り返す`).\n• **`臨機応変`** (`りんきおうへん`, 'playing it by ear / adapting flexibly to the situation'): a top Japanese workplace virtue (`臨機応変に対応する`).\n• **`一石二鳥`** (`いっせきにちょう`, 'killing two birds with one stone'): literally 'one stone, two birds'—used in both casual and formal speech!\n• **`自業自得`** (`じごうじとく`, 'you reap what you sow / serves you right'): literally 'own deed, own result'—classic for wry karma.",
              "Notice how each `四字熟語` breaks cleanly into **two 2-kanji halves** (`試行` + `錯誤`, `一石` + `二鳥`). Once you see the 2+2 structure, even brand-new `四字熟語` on the JLPT N1 become easy to decode on sight!",
            ],
          },
          {
            type: "examples",
            title: "Four powerhouse 四字熟語 in action",
            items: [
              {
                jp: "試行錯誤を重ねた結果、ようやく使いやすいデザインにたどり着いた。",
                markup:
                  "{試行錯誤|しこうさくご}を{重|かさ}ねた{結果|けっか}、ようやく{使|つか}いやすいデザインにたどり{着|つ}いた。",
                en: "As a result of repeated trial and error, we finally arrived at a user-friendly design.",
                literal: "As a result of piling up trial-and-error, we finally arrived at an easy-to-use design.",
              },
              {
                jp: "現場ではマニュアル通りだけでなく、臨機応変な対応が求められる。",
                markup:
                  "{現場|げんば}ではマニュアル{通|どお}りだけでなく、{臨機応変|りんきおうへん}な{対応|たいおう}が{求|もと}められる。",
                en: "On site, you're expected not only to follow the manual, but also to respond flexibly to the situation.",
                literal: "On site, not only as-per-manual, flexible-to-occasion response is required.",
              },
              {
                jp: "自転車で通勤すれば、交通費も浮くし運動にもなって一石二鳥だ。",
                markup:
                  "{自転車|じてんしゃ}で{通勤|つうきん}すれば、{交通費|こうつうひ}も{浮|う}くし{運動|うんどう}にもなって{一石二鳥|いっせきにちょう}だ。",
                en: "If I commute by bicycle, I save on transit fare and get exercise too—two birds with one stone!",
                literal: "If commuting by bike, transit cost is saved and it becomes exercise—one stone two birds.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-208-body-idioms",
        heading: "2. Body-Part Idioms & Metaphorical Verbs — Everyday Vividness",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "While `四字熟語` shine in formal prose, **body-part idioms (`慣用句`)** power everyday spoken Japanese! Because Japanese maps emotions and effort directly onto the body, learning them by body part makes them unforgettable:",
              "• **Eyes (`目`)**: **`目が回る`** ('so busy my head is spinning'), **`目が高い`** ('to have a sharp eye for quality').\n• **Hands (`手`)**: **`手を抜く`** ('to cut corners / slack off'), **`手が離せない`** ('can't step away—my hands are full').\n• **Stomach (`腹`)**: **`腹が立つ`** ('to get angry / feel indignant'), **`腹を割って話す`** ('to have a heart-to-heart, open talk').\n• **Face/Ears (`顔・耳`)**: **`顔が広い`** ('to be well-connected / know lots of people'), **`耳が痛い`** ('a criticism that hits painfully close to home').",
              "Watch how naturally these idioms plug into everyday sentences: `忙しくて目が回る` sounds ten times more vivid than `とても忙しい`, and `手を抜かずに仕上げる` ('finish without cutting corners') is pure Tokyo craftsmanship.",
            ],
          },
          {
            type: "examples",
            title: "Body-part idioms in real speech",
            items: [
              {
                jp: "年末の繁忙期は、毎日目が回るほど忙しい。",
                markup: "{年末|ねんまつ}の{繁忙期|はんぼうき}は、{毎日目|まいにちめ}が{回|まわ}るほど{忙|いそが}しい。",
                en: "During the year-end rush, every day is so busy my head is spinning.",
                literal: "Year-end busy season is busy to the extent that eyes spin every day.",
              },
              {
                jp: "どんなに小さな仕事でも、決して手を抜かずに丁寧に取り組むべきだ。",
                markup:
                  "どんなに{小|ちい}さな{仕事|しごと}でも、{決|けっ}して{手|て}を{抜|ぬ}かずに{丁寧|ていねい}に{取|と}り{組|く}むべきだ。",
                en: "No matter how small the task, you should never cut corners and always approach it carefully.",
                literal: "However small a job, one should tackle it carefully without pulling out one's hand.",
              },
              {
                jp: "生活習慣を改めなさいと言われると、夜更かし続きの私には耳が痛い。",
                markup:
                  "{生活習慣|せいかつしゅうかん}を{改|あらた}めなさいと{言|い}われると、{夜更|よふ}かし{続|つづ}きの{私|わたし}には{耳|みみ}が{痛|いた}い。",
                en: "When people tell me to fix my lifestyle habits, it hits painfully close to home since I've been staying up late.",
                literal: "When told to reform lifestyle habits, to late-night-staying me, ears hurt.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Office Launch Retrospective",
            location: "Office meeting room, Thursday 4:00 PM",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "皆さん、今月の新機能リリースお疲れさまでした！試行錯誤の連続でしたが、見事に成功しましたね。",
                markup:
                  "{皆|みな}さん、{今月|こんげつ}の{新機能|しんきのう}リリースお{疲|つか}れさまでした！{試行錯誤|しこうさくご}の{連続|れんぞく}でしたが、{見事|みごと}に{成功|せいこう}しましたね。",
                en: "Everyone, great work on this month's new feature launch! It was nonstop trial and error, yet it succeeded brilliantly.",
              },
              {
                speaker: "Sato-san",
                jp: "ありがとうございます！直前のトラブルにも、チーム全員で臨機応変に対応できたのが大きかったです。",
                markup:
                  "ありがとうございます！{直前|ちょくぜん}のトラブルにも、チーム{全員|ぜんいん}で{臨機応変|りんきおうへん}に{対応|たいおう}できたのが{大|おお}きかったです。",
                en: "Thank you! Being able to respond flexibly as a whole team to the last-minute glitch made a huge difference.",
              },
              {
                speaker: "Leo",
                jp: "本当に目が回るほど忙しかったですが、誰も手を抜かずにやり切れて良かったです！",
                markup:
                  "{本当|ほんとう}に{目|め}が{回|まわ}るほど{忙|いそが}しかったですが、{誰|だれ}も{手|て}を{抜|ぬ}かずにやり{切|き}れて{良|よ}かったです！",
                en: "It was truly busy enough to make our heads spin, yet I'm so glad nobody cut corners and we saw it through!",
              },
            ],
            punchline:
              "Four kanji (`試行錯誤`, `臨機応変`) + two body idioms (`目が回る`, `手を抜く`) = fluent Tokyo office Japanese.",
          },
        ],
      },
      {
        id: "n1-208-register-pitfall",
        heading: "3. Matching Idiom Register in Speech vs. Prose",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "A common trap for advanced learners is dropping a **heavy literary `四字熟語`** into a casual chat—or using a **blunt karma idiom** like `自業自得` when someone actually wants sympathy! Remember: `一石二鳥` and `臨機応変` sound natural almost everywhere, whereas `自業自得` is sharp and unforgiving ('serves you right!').",
              "Similarly, body-part idioms like `耳が痛い` ('hits close to home') and `腹を割って話す` ('talk openly heart-to-heart') work beautifully in both spoken conversation and essays, adding human warmth that dry textbook synonyms can never match.",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 自業自得 When Comforting a Sad Friend!",
            wrong: {
              jp: "風邪をひいて辛いの？薄着だったから自業自得だね、お大事に！",
              markup:
                "{風邪|かぜ}をひいて{辛|つら}いの？{薄着|うすぎ}だったから{自業自得|じごうじとく}だね、お{大事|だいじ}に！",
              literal: "Feeling awful with a cold? You dressed lightly so serves you right, get well soon!",
            },
            right: {
              jp: "夜更かしして寝坊したんだから、これは自業自得だよね……反省しよう。",
              markup:
                "{夜更|よふ}かしして{寝坊|ねぼう}したんだから、これは{自業自得|じごうじとく}だよね……{反省|はんせい}しよう。",
              en: "I stayed up late and overslept, so I brought this on myself... time to reflect.",
            },
            explanation:
              "**`自業自得`** is blunt and harsh ('serves you right')—use it playfully about **yourself** or for clear-cut karma, not when someone is genuinely hurting!",
          },
          {
            type: "scene",
            title: "Ears Hurting at Kissaten Kohaku",
            location: "Kissaten Kohaku, Thursday 7:00 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえレオ、健司さんって本当に顔が広いよね！商店街の人がみんな挨拶していくよ。",
                markup:
                  "ねえレオ、{健司|けんじ}さんって{本当|ほんとう}に{顔|かお}が{広|ひろ}いよね！{商店街|しょうてんがい}の{人|ひと}がみんな{挨拶|あいさつ}していくよ。",
                en: "Hey Leo, Kenji-san really is well-connected, isn't he? Everyone on the shopping street stops to say hello.",
              },
              {
                speaker: "Leo",
                jp: "うん、それに豆を選ぶ目も高いしね。あ、僕も明日から早寝早起きして勉強しようかな。",
                markup:
                  "うん、それに{豆|まめ}を{選|えら}ぶ{目|め}も{高|たか}いしね。あ、{僕|ぼく}も{明日|あした}から{早寝早起|はやねはやお}きして{勉強|べんきょう}しようかな。",
                en: "Yeah, plus he has a sharp eye for picking beans. Oh, maybe I should start going to bed early and waking up early to study tomorrow.",
              },
              {
                speaker: "Mika",
                jp: "うっ……昨日の夜二時までドラマ見てた私には耳が痛い話だよ……",
                markup:
                  "うっ……{昨日|きのう}の{夜二時|よるにじ}までドラマ{見|み}てた{私|わたし}には{耳|みみ}が{痛|いた}い{話|はなし}だよ……",
                en: "Oof... That hits painfully close to home for someone who watched dramas until 2 a.m. last night...",
              },
            ],
            punchline: "Nothing makes a friend's ears hurt (`耳が痛い`) faster than casually mentioning 早寝早起き.",
          },
        ],
      },
      {
        id: "n1-208-comparison",
        heading: "4. Four-Character & Body-Part Idioms at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Idioms are where N1 vocabulary turns from memorization into pure joy. **`四字熟語`** like **`試行錯誤`** (trial and error), **`臨機応変`** (adapting flexibly), **`一石二鳥`** (two birds with one stone), and **`自業自得`** (reaping what you sow) compress entire concepts into four punchy kanji.",
              "Meanwhile, **body-part idioms** (`目が回る`, `手を抜く`, `腹が立つ`, `顔が広い`, `耳が痛い`) bring instant vividness and humor to everyday speech. Keep splitting every new `四字熟語` into 2+2 kanji halves and picturing every body-part idiom literally in your head—you will remember them effortlessly for life. Even better, notice how `四字熟語` and body-part idioms complement each other across registers: in a formal project retrospective or newspaper editorial, `試行錯誤` and `臨機応変` convey crisp analytical polish, whereas in a lively conversation over coffee, `目が回る`, `手を抜く`, `顔が広い`, and `耳が痛い` make your Japanese sound warm, vivid, and unmistakably human. Whenever you encounter an unfamiliar four-character compound on the JLPT N1, pause for two seconds, split it down the middle into two two-kanji words, and let the kanji meanings guide you—you will be amazed how many brand-new idioms you can decode accurately on the very first read. Pair that kanji intuition with a handful of vivid body-part idioms, and your N1 vocabulary will feel both sharp and effortlessly expressive. Remember too that knowing the register of each idiom—using `試行錯誤` and `臨機応変` in meetings, `一石二鳥` anywhere, `目が回る` and `耳が痛い` in warm conversation, and saving `自業自得` for playful self-roasting or clear karma—ensures your Japanese always lands with the exact tone you intended—whether you are leading a Tokyo office retrospective, reading a newspaper editorial, or trading lighthearted banter over coffee with friends. As a quick bonus habit, whenever you hear a native speaker use a body-part idiom like `手を抜く`, `腹が立つ`, or `耳が痛い`, picture the physical image for one second—pulling your hand out of the work, your stomach rising in anger, your ears stinging from a true remark. That visual anchor makes Japanese idioms stick effortlessly and prepares you for the final two capstone lessons of the entire Kōza journey from Zero to JLPT N1 mastery.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "N1 Idiom Power List",
            body: "• **四字熟語**: `試行錯誤` (trial & error) · `臨機応変` (flexible adaptation) · `一石二鳥` (two birds, one stone) · `自業自得` (reap what you sow)\n• **Body Idioms**: `目が回る` (head-spinningly busy) · `手を抜く` (cut corners) · `腹が立つ` (get angry) · `顔が広い` (well-connected) · `耳が痛い` (hits close to home)",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "試行錯誤",
        reading: "しこうさくご",
        meaning: "trial and error",
        note: "High-frequency workplace & essay 四字熟語.",
      },
      {
        word: "臨機応変",
        reading: "りんきおうへん",
        meaning: "adapting flexibly to the situation / playing it by ear",
        note: "Often used as 臨機応変に対応する.",
      },
      {
        word: "一石二鳥",
        reading: "いっせきにちょう",
        meaning: "killing two birds with one stone",
        note: "Natural in both casual and formal Japanese.",
      },
      {
        word: "自業自得",
        reading: "じごうじとく",
        meaning: "reaping what you sow / serves you right",
        note: "Blunt karma idiom; use carefully!",
      },
      {
        word: "目が回る",
        reading: "めがまわる",
        meaning: "to be dizzyingly busy / head spinning",
        note: "目が回るほど忙しい.",
      },
      {
        word: "手を抜く",
        reading: "てをぬく",
        meaning: "to cut corners / slack off",
        note: "手を抜かずに ('without cutting corners').",
      },
      {
        word: "顔が広い",
        reading: "かおがひろい",
        meaning: "to be well-connected / know many people",
        note: "Literally 'one's face is wide'.",
      },
      {
        word: "耳が痛い",
        reading: "みみがいたい",
        meaning: "to hit painfully close to home (a true criticism)",
        note: "Literally 'one's ears hurt'.",
      },
    ],
    miniChecks: [
      {
        id: "n1-208-check-1",
        prompt: "Which 四字熟語 means 'adapting flexibly to the situation as it unfolds'?",
        choices: ["試行錯誤", "臨機応変", "一石二鳥", "自業自得"],
        answerIndex: 1,
        explanation: "**`臨機応変`** (`りんきおうへん`) means **adapting flexibly to circumstances on the spot**.",
      },
      {
        id: "n1-208-check-2",
        prompt: "What does 「手を抜く」 mean?",
        choices: [
          "To wash one's hands thoroughly",
          "To cut corners / slack off on a task",
          "To shake hands with a partner",
          "To be well-connected",
        ],
        answerIndex: 1,
        explanation: "**`手を抜く`** means **'to cut corners / do a half-hearted job'**.",
      },
      {
        id: "n1-208-check-3",
        prompt: "When do you say 「耳が痛い」?",
        choices: [
          "When music is too loud at a concert",
          "When someone's criticism or advice hits painfully close to home because it's true",
          "When you hear wonderful praise",
          "When you are dizzyingly busy",
        ],
        answerIndex: 1,
        explanation: "**`耳が痛い`** means **a valid criticism hits painfully close to home**.",
      },
      {
        id: "n1-208-check-4",
        prompt: "Which 四字熟語 means 'trial and error'?",
        choices: ["一石二鳥", "自業自得", "試行錯誤", "臨機応変"],
        answerIndex: 2,
        explanation: "**`試行錯誤`** (`しこうさくご`) means **trial and error**.",
      },
    ],
    takeaway:
      "Pack paragraphs into four kanji and vivid imagery: master **`試行錯誤`**, **`臨機応変`**, **`一石二鳥`**, and **`自業自得`** alongside everyday body-part idioms like **`目が回る`**, **`手を抜く`**, **`顔が広い`**, and **`耳が痛い`**.",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill high-frequency 四字熟語 & idioms",
        reason: "Lock in the readings and 2+2 kanji breakdowns of essential N1 idioms.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice body-part 慣用句 in context",
        reason: "Make vivid idioms like 目が回る and 耳が痛い part of your active vocabulary.",
      },
    ],
  },
};
