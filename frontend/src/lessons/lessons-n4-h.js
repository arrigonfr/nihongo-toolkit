// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "expressive-adverbs-yatto-sasuga": {
    slug: "expressive-adverbs-yatto-sasuga",
    hook: {
      setting: "5:25 p.m. · Kissaten Kohaku, right after Leo opens the email saying he PASSED his N4 practice exam",
      text: "Leo pumps both fists in the air: after three months of late-night flashcards, he **finally** passed (**`やっと合格した！`**)! Outside, the spring sky **suddenly** breaks open with golden sunshine (**`急に晴れた`**), Kenji-san pours a celebratory Ethiopian single-origin that makes Mika sigh **'As expected of Kenji-san!'** (**`さすが健司さん！`**), and Leo invites the whole crew to his new apartment **'by all means!'** (**`ぜひ来てください！`**). Today's four compact, high-impact N4 adverbs—**`やっと`**, **`急に`**, **`さすが`**, and **`ぜひ`**—inject pure relief, surprise, genuine praise, and warm enthusiasm into any Japanese sentence.",
    },
    sections: [
      {
        id: "relief-yatto-and-sudden-kyuuni",
        heading: "Relief After Effort (やっと) & Sudden Shifts (急に)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "1. **`やっと` = 'finally / at last / barely (after long waiting or hard effort!)'**: Notice the unmistakable emotional relief baked into **`やっと`**! You use it when you waited a long time, worked hard, or just barely cleared a hurdle:\n   • **`三か月勉強して、やっとN4の模擬試験に合格しました！`** ('After studying for three months, I finally passed the N4 mock exam!')\n   • **`三十分待って、やっとバスが来ました`** ('After waiting thirty minutes, the bus finally came!')\n   • **`忙しかった仕事がやっと終わりました`** ('The busy work finally finished!').\n   *(Quick nuance check: use **`やっと`** for happy relief or overcoming effort—never for a sad or dreaded ending like 'My friend finally left'!)*",
              "2. **`急に (きゅうに)` = 'suddenly / abruptly / out of nowhere!'**: Built from the な-adjective `急` ('urgent/sudden') + adverbial `に`, **`急に`** captures any sharp, unexpected twist in weather, health, mood, or plans:\n   • **`さっきまで晴れていたのに、急に雨が降り出しました`** ('Even though it was sunny a second ago, it suddenly started raining!')\n   • **`急に用事ができて、行けなくなってしまいました`** ('An errand suddenly came up, so I ended up unable to go.')\n   • **`十月になって、急に寒くなりましたね`** ('Now that it's October, it suddenly got cold, didn't it!').",
            ],
          },
          {
            type: "examples",
            title: "Capturing Relief (やっと) & Sudden Twists (急に)",
            items: [
              {
                jp: "何度も練習して、やっと漢字を全部覚えました！",
                markup: "{何度|なんど}も{練習|れんしゅう}して、やっと{漢字|かんじ}を{全部|ぜんぶ}{覚|おぼ}えました！",
                en: "After practicing over and over, I finally memorized all the kanji!",
                literal: "Many-times practicing, at-last kanji all memorized!",
              },
              {
                jp: "電車が急に止まって、びっくりしました。",
                markup: "{電車|でんしゃ}が{急|きゅう}に{止|と}まって、びっくりしました。",
                en: "The train stopped suddenly and startled me.",
                literal: "Train suddenly stopping, was-surprised.",
              },
              {
                jp: "やっと週末ですね！今週は本当によく頑張りました。",
                markup:
                  "やっと{週末|しゅうまつ}ですね！{今週|こんしゅう}は{本当|ほんとう}によく{頑張|がんば}りました。",
                en: "It's finally the weekend! We really worked hard this week.",
                literal: "At-last weekend is-right! This-week truly well worked-hard.",
              },
            ],
          },
        ],
      },
      {
        id: "praise-sasuga-and-enthusiasm-zehi",
        heading: "Genuine Praise (さすが!) & Warm Enthusiasm (ぜひ!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "3. **`さすが` = 'as expected of ~! / truly worthy of ~!'**: This is one of Japan's single warmest, most prized compliments! Use **`さすが`** when someone (or a famous place/product) lives up to their stellar reputation:\n   • **Stand-alone cheer**: **`さすがですね！`** ('As expected of you!' / 'Classic you—amazing!')\n   • **Before a person/noun**: **`さすが健司さん、このコーヒー最高です！`** ('As expected of Kenji-san, this coffee is the best!'), **`さすが京都、古いお寺がたくさんありますね`** ('True to Kyoto's reputation, there are so many historic temples!').\n   • **Formal `さすがは` / `さすがに`**: **`さすがはプロですね`** ('Truly a pro!'). *(One cultural guardrail: NEVER say `さすが私！` seriously about yourself—save `さすが` for praising others, places, or iconic brands!)*",
              "4. **`ぜひ` = 'by all means! / definitely! / please do!'**: **`ぜひ`** is pure, warm enthusiasm—and it **ALWAYS pairs with requests, desires, or invitations (`てください`, `たいです`, `ましょう`)**, NEVER with plain past facts!\n   • **`今度、ぜひ遊びに来てください！`** ('Please definitely come hang out sometime!')\n   • **`日本にいる間に、ぜひ北海道へ行ってみたいです`** ('While I'm in Japan, I'd definitely love to visit Hokkaido!')\n   • **`えっ、いいんですか？ぜひお願いします！`** ('Wait, really? Yes, by all means, please!').",
            ],
          },
          {
            type: "pitfall",
            title: "Never Pair ぜひ With a Past-Tense Fact (Only With Wishes, Requests & Invitations)!",
            wrong: {
              jp: "昨日、ぜひ京都へ行きました。",
              markup: "{昨日|きのう}、ぜひ{京都|きょうと}へ{行|い}きました。",
              literal: "ぜひ expresses enthusiastic hope/request, not a past-tense fact.",
            },
            right: {
              jp: "来月、ぜひ京都へ行きたいです！（or ぜひ京都へ行ってみてください！）",
              markup:
                "{来月|らいげつ}、ぜひ{京都|きょうと}へ{行|い}きたいです！（or ぜひ{京都|きょうと}へ{行|い}ってみてください！）",
              en: "Next month I'd definitely love to go to Kyoto! (Or: Please definitely try going to Kyoto!)",
            },
            explanation:
              "ぜひ strictly pairs with desires (〜たい), polite requests/invitations (〜てください / 〜ましょう), or eager acceptance (ぜひお願いします!).",
          },
          {
            type: "examples",
            title: "Spreading Warmth & Praise With さすが & ぜひ",
            items: [
              {
                jp: "さすがミカさん、いつも説明がわかりやすいですね！",
                markup: "さすがミカさん、いつも{説明|せつめい}がわかりやすいですね！",
                en: "As expected of Mika, your explanations are always so clear!",
                literal: "As-expected Mika-san, always explanation easy-to-understand is-right!",
              },
              {
                jp: "おいしいお店を見つけたら、ぜひ教えてくださいね。",
                markup: "おいしいお{店|みせ}を{見|み}つけたら、ぜひ{教|おし}えてくださいね。",
                en: "If you find a delicious shop, please definitely let me know!",
                literal: "Delicious shop find-once, by-all-means tell-me-please.",
              },
              {
                jp: "週末のパーティー、ぜひ参加したいです！",
                markup: "{週末|しゅうまつ}のパーティー、ぜひ{参加|さんか}したいです！",
                en: "I'd definitely love to join the weekend party!",
                literal: "Weekend's party, by-all-means participate-want!",
              },
            ],
          },
        ],
      },
      {
        id: "four-adverbs-nuance-check",
        heading: "Why These Four Adverbs Transform Your Japanese Instantly",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think about how flat a sentence feels without expressive adverbs: `合格しました` ('I passed'), `来てください` ('Please come'), `おいしいです` ('It's delicious'). Now drop in ONE single N4 adverb: **`やっと合格しました！`** ('I *finally* passed after all that hard work!'), **`ぜひ来てください！`** ('Please *by all means* come—I'd truly love to see you!'), **`さすが健司さん、おいしいです！`** ('*Just as expected of Kenji-san*, this is delicious!').",
              "Notice that **`やっと`**, **`急に`**, **`さすが`**, and **`ぜひ`** require zero complex verb conjugations—yet they immediately signal emotional intelligence, warmth, and cultural fluency to every native speaker you meet!",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four High-Impact N4 Adverbs at a Glance",
            body: "• **`やっと`**: at last / finally (happy relief after waiting or effort)\n• **`急に`**: suddenly / abruptly (weather, plans, emotions)\n• **`さすが`**: as expected of ~! (warm, genuine praise for others/places)\n• **`ぜひ`**: by all means / definitely (strictly with `たい`, `てください`, `ましょう`, or `お願いします`!)",
          },
        ],
      },
      {
        id: "celebrating-mock-exam-scene",
        heading: "Celebrating Leo's N4 Mock Exam Pass at Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Raise a celebratory mug of pour-over coffee with Leo, Mika, and Kenji-san at Kissaten Kohaku—hearing `やっと`, `急に`, `さすが`, and `ぜひ` shine across one joyful afternoon.",
              "Before you clink mugs, catch two subtle, super-useful distinctions that make these four adverbs shine even brighter! First, compare **`やっと`** ('finally / at last — after long effort or waiting') with **`ようやく`** (its slightly more formal cousin you'll spot in news and essays) and **`ついに`** ('at last — often dramatic, usable for *both* happy wins and sad endings'). Whenever you're expressing personal relief—finally finishing a tough chapter, finally catching a late bus, finally getting over a cold—**`やっと`** is warm, natural, and universally loved!",
              "Second, notice how **`さすがに`** (adding `に` to `さすが`) adds a gentle, relatable twist meaning **'even for someone as tough/skilled as X, this is a bit much!'** For example: `毎日十時間勉強したら、さすがに疲れたよ` ('After studying ten hours a day, even I got tired!'). And remember **`ぜひ`**'s best friend in polite replies: when someone invites you to a dinner, festival, or trip, answering **`わあ、ぜひ行きたいです！`** ('Whoa, I'd definitely love to go!') or **`ぜひお願いします！`** ('Yes, by all means, please!') immediately radiates warmth and genuine appreciation.",
              "Notice too how **`急に`** pairs effortlessly with Lesson 59's sudden-burst verbs (`急に降り出した`, `急に笑い出した`) and Lesson 21's `くなる / になる` (`急に寒くなった`, `急に静かになった`). Tuck all four adverbs into your daily speech and watch how instantly your Japanese gains real rhythm, warmth, and emotional punch! Even better, notice how **`さすが`** works equally well for places, seasons, and everyday moments (`さすが日本、電車が時間通りだ！` — 'True to Japan's reputation, the train is right on time!'), while **`やっと`** turns any small daily triumph into a warm shared celebration with friends, coworkers, and café regulars.",
            ],
          },
          {
            type: "scene",
            title: "The Results Email Arrives!",
            location: "Kissaten Kohaku · Late Afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "やったー！！ミカ、健司さん！やっとN4の模擬試験に合格しました！",
                markup:
                  "やったー！！ミカ、{健司|けんじ}さん！やっとN4の{模擬試験|もぎしけん}に{合格|ごうかく}しました！",
                en: "Yes!! Mika, Kenji-san! I finally passed the N4 mock exam!",
              },
              {
                speaker: "Mika",
                jp: "わあ、おめでとう！毎日コツコツ勉強していたもんね。さすがレオだよ！",
                markup: "わあ、おめでとう！{毎日|まいにち}コツコツ{勉強|べんきょう}していたもんね。さすがレオだよ！",
                en: "Whoa, congrats! You were studying steadily every day, after all. Just as expected of you, Leo!",
              },
              {
                speaker: "Kenji-san",
                jp: "素晴らしい！お祝いに特別な豆を淹れてあげよう。あ、外を見てごらん、急に雲が晴れてきれいな夕焼けが出てきたよ！",
                markup:
                  "{素晴|すば}らしい！お{祝|いわ}いに{特別|とくべつ}な{豆|まめ}を{淹|い}れてあげよう。あ、{外|そと}を{見|み}てごらん、{急|きゅう}に{雲|くも}が{晴|は}れてきれいな{夕焼|ゆうや}けが{出|で}てきたよ！",
                en: "Wonderful! I'll brew some special beans to celebrate. Oh, look outside—the clouds suddenly cleared and a gorgeous sunset appeared!",
              },
              {
                speaker: "Leo",
                jp: "わあ、本当だ！今度の日曜日、僕の新しい部屋でお祝いパーティーをするので、お二人もぜひ来てください！",
                markup:
                  "わあ、{本当|ほんとう}だ！{今度|こんど}の{日曜日|にちようび}、{僕|ぼく}の{新|あたら}しい{部屋|へや}でお{祝|いわ}いパーティーをするので、お{二人|ふたり}もぜひ{来|き}てください！",
                en: "Whoa, really! This coming Sunday I'm throwing a celebration party at my new apartment, so please definitely come, both of you!",
              },
            ],
            punchline:
              "Kenji-san grinned and replied 'ぜひ行かせていただくよ！'—promising to bring his legendary homemade cheesecake.",
          },
          {
            type: "scene",
            title: "Toast to the Final Stretch of N4",
            location: "Kissaten Kohaku · Golden Sunset Light",
            lines: [
              {
                speaker: "Mika",
                jp: "うーん、このエチオピア豆、フルーティーで最高！さすが健司さんの焙煎だね。",
                markup:
                  "うーん、このエチオピア{豆|まめ}、フルーティーで{最高|さいこう}！さすが{健司|けんじ}さんの{焙煎|ばいせん}だね。",
                en: "Mmm, these Ethiopian beans are fruity and the best! Classic Kenji-san roasting!",
              },
              {
                speaker: "Leo",
                jp: "本当に！N4の文法もあと四つだけだから、最後までしっかり復習して、ぜひ本番も一発で合格したいです！",
                markup:
                  "{本当|ほんとう}に！N4の{文法|ぶんぽう}もあと{四|よっ}つだけだから、{最後|さいご}までしっかり{復習|ふくしゅう}して、ぜひ{本番|ほんばん}も{一発|いっぱつ}で{合格|ごうかく}したいです！",
                en: "Truly! There are only four N4 grammar lessons left, so I'll review solidly to the end and definitely want to pass the real exam on the first try too!",
              },
              {
                speaker: "Kenji-san",
                jp: "その意気だよ！応援しているからね。",
                markup: "その{意気|いき}だよ！{応援|おうえん}しているからね。",
                en: "That's the spirit! I'm rooting for you!",
              },
            ],
            punchline:
              "Four final powerhouse lessons stand between Leo and JLPT N4 graduation: Passive, Causative, Honorific Keigo, and Humble Keigo—let's go!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "やっと",
        reading: "やっと",
        meaning: "finally, at last, barely (relief after effort)",
        note: "やっと合格した！ = I finally passed!",
      },
      {
        word: "急に",
        reading: "きゅうに",
        meaning: "suddenly, abruptly",
        note: "急に雨が降り出した = It suddenly started raining",
      },
      {
        word: "さすが",
        reading: "さすが",
        meaning: "as expected of ~, truly worthy of ~",
        note: "Warm compliment for people, places, or craftsmanship",
      },
      {
        word: "ぜひ",
        reading: "ぜひ",
        meaning: "by all means, definitely",
        note: "Pairs ONLY with wishes (たい), requests (てください), or invitations",
      },
      {
        word: "模擬試験",
        reading: "もぎしけん",
        meaning: "mock exam, practice test",
        note: "模擬 (mock/simulated) + 試験 (exam)",
      },
      {
        word: "夕焼け",
        reading: "ゆうやけ",
        meaning: "sunset glow, evening sky",
        note: "きれいな夕焼け = gorgeous sunset",
      },
      {
        word: "一発で",
        reading: "いっぱつで",
        meaning: "on the very first try, in one shot",
        note: "一発で合格する = pass on the first attempt",
      },
      {
        word: "応援する",
        reading: "おうえんする",
        meaning: "to cheer for, root for, support",
        note: "応援しています！ = I'm rooting for you!",
      },
      { word: "参加する", reading: "さんかする", meaning: "to participate, join", note: "パーティーに参加する" },
      {
        word: "素晴らしい",
        reading: "すばらしい",
        meaning: "wonderful, splendid, magnificent",
        note: "Heartfelt praise",
      },
    ],
    miniChecks: [
      {
        id: "l70-check-yatto",
        prompt: "After waiting forty minutes for the train in the cold, it arrives at last! Which adverb fits best?",
        choices: ["急に", "ぜひ", "やっと", "さすが"],
        answerIndex: 2,
        explanation: "やっと expresses warm relief after long waiting or hard effort: やっと電車が来ました！",
      },
      {
        id: "l70-check-zehi",
        prompt: "Which sentence uses ぜひ CORRECTLY?",
        choices: [
          "昨日、ぜひラーメンを食べました。",
          "来週、ぜひ遊びに来てくださいね！",
          "さっき、ぜひ雨が降り出しました。",
          "去年、ぜひ日本に住んでいました。",
        ],
        answerIndex: 1,
        explanation: "ぜひ pairs strictly with requests, invitations, or future desires—never past facts!",
      },
      {
        id: "l70-check-sasuga",
        prompt:
          "Your friend who lived in Italy cooks an extraordinary plate of carbonara. What is the most natural Japanese compliment?",
        choices: [
          "やっとおいしいですね！",
          "急においしいですね！",
          "さすがですね！すごくおいしいです！",
          "ぜひおいしいですね！",
        ],
        answerIndex: 2,
        explanation:
          "さすがですね！ ('Just as expected of you!') praises someone for living up to their great reputation.",
      },
      {
        id: "l70-check-kyuuni",
        prompt:
          "Fill in the blank: 天気がよかったのに、___ 強い風が吹き始めました ('Even though the weather was nice, a strong wind suddenly started blowing').",
        choices: ["ぜひ", "さすが", "急に", "やっと"],
        answerIndex: 2,
        explanation: "急に expresses a sudden, unexpected shift: 急に強い風が吹き始めました.",
      },
    ],
    takeaway:
      "Bring real emotional color to everyday Japanese with four compact N4 adverbs: やっと for warm relief after waiting or hard work, 急に for sudden unexpected shifts, さすが for genuine admiration of someone's skill or reputation, and ぜひ strictly paired with enthusiastic wishes, invitations, and polite requests across Tokyo—turning plain textbook updates into warm, vivid, genuinely human Japanese whether you are celebrating a hard-won exam pass, reacting to sudden rain, praising a master barista, or inviting friends over.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N4 expressive adverbs",
        reason: "Lock in やっと, 急に, さすが, ぜひ, and other high-impact modifiers.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Explore celebratory & exam vocabulary",
        reason: "Check readings for 模擬試験, 夕焼け, 応援, and 素晴らしい.",
      },
    ],
  },

  "passive-voice-n4": {
    slug: "passive-voice-n4",
    hook: {
      setting:
        "6:20 p.m. · Stepping off a packed Chūō Line commuter train into a sudden cloudburst without an umbrella",
      text: "Leo just survived the ultimate Tokyo bad-luck double feature: on the crowded train, someone stepped on his sneaker (`足を踏まれた`), and the second he walked out of Kichijōji Station, he got rained on (`雨に降られた`)! Wait—in English you can say 'My foot was stepped on,' yet you would NEVER say 'I was rained on by the rain!' Welcome to **Japanese Passive Voice (`受身形`)**: not only does it handle clean direct passives ('was praised by my boss' — `部長にほめられた`, 'is made in Japan' — `日本で作られている`), it also powers Japan's famous **adversative ('suffering') passive** for venting whenever life mildly inconveniences you!",
    },
    sections: [
      {
        id: "passive-conjugation",
        heading: "Building the Passive Form (受身形) Across All Three Verb Groups",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Good news first: just like potential verbs, **every single passive verb becomes a regular Ichidan verb** (`ほめられる` → `ほめられます / ほめられた`)! And you ALREADY know the stem because it uses the exact same **`-a` column** as the `ない`-form!",
              "Learn the three clean recipes:\n1. **Godan verbs**: shift final **`-u` to the `-a` column** + **`れる`**! (And just like `ない`-form, bare **`う`** shifts to **`わ`**!)\n   • `ほめる` is Ichidan; Godan examples: `叱る` (scold) → **`叱られる`**, `踏む` (step on) → **`踏まれる`**, `降る` (rain falls) → **`降られる`**, `書く` (write) → **`書かれる`**, `使う` (use) → **`使われる`**!\n2. **Ichidan verbs**: drop `る`, add **`られる`**! (Identical in form to Ichidan potential—context and particle `に` always make it 100% clear!)\n   • `ほめる` (praise) → **`ほめられる`**, `食べる` (eat) → **`食べられる`**, `見る` (see) → **`見られる`**.\n3. **Irregular verbs**:\n   • `する` → **`される`** (`招待される` — be invited!)\n   • `来る (くる)` → **`来られる (こられる)`**.",
              "Remember the **#1 particle of passive sentences**: the person or thing who *did* the action to you is ALWAYS marked with **`に`** ('by ~'): **`部長にほめられました`** ('I was praised *by* Buchō!'), **`知らない人に足を踏まれました`** ('I had my foot stepped on *by* a stranger!').",
            ],
          },
          {
            type: "examples",
            title: "Direct Passives ('Was Praised / Built / Invited') With に",
            items: [
              {
                jp: "発表がうまくいって、部長にほめられました！",
                markup: "{発表|はっぴょう}がうまくいって、{部長|ぶちょう}にほめられました！",
                en: "My presentation went well, and I was praised by Buchō!",
                literal: "Presentation going-well, manager-by was-praised!",
              },
              {
                jp: "このお寺は三百年前に建てられました。",
                markup: "このお{寺|てら}は{三百年前|さんびゃくねんまえ}に{建|た}てられました。",
                en: "This temple was built three hundred years ago.",
                literal: "This temple as-for, 300-years-ago-at was-built.",
                note: "When the builder isn't named, passive shines for history and landmarks!",
              },
              {
                jp: "来週、友達の結婚式に招待されました。",
                markup: "{来週|らいしゅう}、{友達|ともだち}の{結婚式|けっこんしき}に{招待|しょうたい}されました。",
                en: "I was invited to my friend's wedding next week.",
                literal: "Next-week, friend's wedding-to was-invited.",
                note: "Irregular する → される (招待される).",
              },
              {
                jp: "この本は世界中の人に読まれています。",
                markup: "この{本|ほん}は{世界中|せかいじゅう}の{人|ひと}に{読|よ}まれています。",
                en: "This book is read by people all over the world.",
                literal: "This book world-over's people-by is-being-read.",
              },
            ],
          },
        ],
      },
      {
        id: "suffering-passive",
        heading: "Japan's Famous 'Suffering Passive': 雨に降られた & 足を踏まれた",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet the quirk that makes every Japanese learner smile once they get it! In Japanese, you can turn **EVEN INTRANSITIVE VERBS** like `降る` (rain falls), `泣く` (cry), or `来る` (come) into the **passive voice** to express **'Ugh, this happened to me and it was super inconvenient!'**",
              "Look at these classic Tokyo commute & daily-life gems:\n• **`帰り道、急に雨に降られて濡れてしまいました`** ('On my way home, I got caught in a sudden rainstorm and got soaked!' — literally: *I was rained on by the rain!*)\n• **`満員電車で足を踏まれました`** ('I got my foot stepped on in the packed train!')\n• **`もちにケーキを食べられてしまった！`** ('Mochi ate my cake on me!!' — notice how **`ケーキを`** stays marked with `を`, while the culprit `もち` takes `に`!)\n• **`夜中に隣の人に騒がれて、眠れなかった`** ('My neighbor made noise in the middle of the night and ruined my sleep!').",
              "Why does Japanese love the suffering passive so much? Because Japanese prefers keeping **YOU (the speaker)** as the consistent topic of your own story! Instead of jumping subjects ('The rain fell. Then I got wet. Then a stranger stepped on me'), you keep **'I'** at the center of the whole story: 'I got rained on, got stepped on, and finally made it home!'",
            ],
          },
          {
            type: "pitfall",
            title: "Use に (Not を!) for the Culprit / Doer in a Passive Sentence!",
            wrong: {
              jp: "私は犬をかまれました。弟をパソコンを使われました。",
              markup: "{私|わたし}は{犬|いぬ}をかまれました。{弟|おとうと}をパソコンを{使|つか}われました。",
              literal: "Marking the doer with を instead of に flips the meaning backward!",
            },
            right: {
              jp: "私は犬にかまれました。弟にパソコンを使われました。",
              markup: "{私|わたし}は{犬|いぬ}にかまれました。{弟|おとうと}にパソコンを{使|つか}われました。",
              en: "I was bitten by a dog. My little brother used my laptop on me.",
            },
            explanation:
              "In passive sentences, the victim/recipient is は (or が), the doer/culprit ALWAYS takes に (犬に, 弟に), and any possessed object keeps を (パソコンを使われた).",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Direct Passive vs. Suffering Passive",
            body: "• **Direct Passive**: `[Receiver] は [Doer] に [V-passive]` (`部長にほめられた`, `友達に招待された`)\n• **Suffering Passive (Possession)**: `(私は) [Doer] に [My Thing] を [V-passive]` (`知らない人に足を踏まれた`, `もちにケーキを食べられた`)\n• **Suffering Passive (Intransitive)**: `(私は) [Event] に [V-passive]` (`雨に降られた` — got rained on!)",
          },
        ],
      },
      {
        id: "passive-for-created-works",
        heading: "Bonus N4 Detail: Using によって for Famous Creators & Inventors",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In museums, guidebooks, and history blurbs, you will often spot **`によって`** ('by [creator/inventor]') replacing **`に`** when talking about **books, paintings, buildings, or inventions**: **`この小説は夏目漱石によって書かれました`** ('This novel was written by Natsume Sōseki'), **`この橋は百年前に建てられました`** ('This bridge was built a hundred years ago'). Knowing both everyday **`に`** and historical **`によって`** lets you read Tokyo museum plaques like a breeze!",
            ],
          },
        ],
      },
      {
        id: "chuo-line-rain-story",
        heading: "Surviving the Rush-Hour Chūō Line & Cloudburst",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Dry off with Leo at Kissaten Kohaku after a comedically unlucky evening commute—hearing direct passives (`ほめられた`, `招待された`) and suffering passives (`踏まれた`, `降られた`, `食べられた`) bounce back and forth with total naturalness.",
              "Before you read Leo's tragicomic commute recap, clear up the **#1 beginner question about passive verbs**: *'Wait—for Ichidan verbs like `食べる` and `見る`, the passive (`食べられる`, `見られる`) looks 100% IDENTICAL to the potential form (`食べられる` = can eat, `見られる` = can see)! How on earth do I tell them apart?!'* Easy—look at the **particles** and **context**!\n• **Potential (`can do`)** marks the thing with **`が`** and has NO doer marked with `に`: **`私は納豆が食べられます`** ('I can eat natto!').\n• **Passive (`be done to`)** marks the doer/culprit with **`に`**: **`もちにケーキを食べられました`** ('My cake was eaten by Mochi!').",
              "Also notice how naturally the passive voice works in Japanese news, guidebooks, and everyday descriptions when the doer is unknown or unimportant—like **`このお寺は三百年前に建てられました`** ('This temple was built 300 years ago'), **`日本語は世界中で勉強されています`** ('Japanese is studied all over the world'), or **`この公園は多くの人に愛されています`** ('This park is loved by many people'). Once you feel comfortable with both direct passives and Japan's expressive suffering passive, an entire world of authentic Japanese storytelling opens right up! Remember our quick two-step check anytime you build a passive sentence: first, shift Godan `-u` to `-a` + `れる` (or Ichidan `る` → `られる`, `する` → `される`, `来る` → `こられる`); second, mark the person or force doing the action with **`に`** (or **`によって`** for famous creators and authors), keeping **`を`** on any affected possession like `足を踏まれた` or `ケーキを食べられた`. With those two habits locked in, you'll handle rush-hour commutes, museum plaques, and workplace praise like a natural!",
            ],
          },
          {
            type: "scene",
            title: "The Unluckiest Twenty-Minute Commute",
            location: "Kissaten Kohaku · 6:30 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "うわっ、レオ、ずぶ濡れじゃない！一体どうしたの？",
                markup: "うわっ、レオ、ずぶ{濡|ぬ}れじゃない！{一体|いったい}どうしたの？",
                en: "Whoa, Leo, you're soaked to the bone! What on earth happened?",
              },
              {
                speaker: "Leo",
                jp: "聞いてよ！満員電車で知らない人に足を踏まれるし、駅を出たら急に雨に降られるし、今日は散々だったよ！",
                markup:
                  "{聞|き}いてよ！{満員電車|まんいんでんしゃ}で{知|し}らない{人|ひと}に{足|あし}を{踏|ふ}まれるし、{駅|えき}を{出|で}たら{急|きゅう}に{雨|あめ}に{降|ふ}られるし、{今日|きょう}は{散々|さんざん}だったよ！",
                en: "Listen to this! On the packed train I got my foot stepped on by a stranger, AND when I left the station I suddenly got rained on—today was awful!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、それは災難だったね！でも、さっき佐藤さんから聞いたよ。会議で部長にほめられたそうじゃないか！",
                markup:
                  "はは、それは{災難|さいなん}だったね！でも、さっき{佐藤|さとう}さんから{聞|き}いたよ。{会議|かいぎ}で{部長|ぶちょう}にほめられたそうじゃないか！",
                en: "Haha, what a string of bad luck! Though I just heard from Sato-san—apparently you were praised by Buchō in the meeting!",
              },
              {
                speaker: "Leo",
                jp: "あ、そうなんです！それで帰りにケーキを買ったんですが……あ、テーブルに置いたケーキ、もちに少しなめられちゃったかも！",
                markup:
                  "あ、そうなんです！それで{帰|かえ}りにケーキを{買|か}ったんですが……あ、テーブルに{置|お}いたケーキ、もちに{少|すこ}しなめられちゃったかも！",
                en: "Oh, yes! So I bought cake on the way home… wait, the cake I put on the table—Mochi might have just licked a bit of it on me!",
              },
            ],
            punchline:
              "Mochi sat beside the cake box with a tiny dot of whipped cream on her nose—100% caught red-pawed.",
          },
          {
            type: "scene",
            title: "Reading a Historic Plaque at Inokashira",
            location: "Inokashira Park · Next Sunny Morning",
            lines: [
              {
                speaker: "Leo",
                jp: "ねえミカ、この公園の看板、読めるよ！『この公園は百年以上前に開かれ、今でも多くの人に愛されています』だって！",
                markup:
                  "ねえミカ、この{公園|こうえん}の{看板|かんばん}、{読|よ}めるよ！『この{公園|こうえん}は{百年以上前|ひゃくねんいじょうまえ}に{開|ひら}かれ、{今|いま}でも{多|おお}くの{人|ひと}に{愛|あい}されています』だって！",
                en: "Hey Mika, I can read this park sign! It says, 'This park was opened over a hundred years ago and is still loved by many people today!'",
              },
              {
                speaker: "Mika",
                jp: "おお、受身形がスラスラ読めてるね！ちなみに来月、私の従妹の結婚式に招待されたんだ。レオも二次会に来る？",
                markup:
                  "おお、{受身形|うけみけい}がスラスラ{読|よ}めてるね！ちなみに{来月|らいげつ}、{私|わたし}の{従妹|いとこ}の{結婚式|けっこんしき}に{招待|しょうたい}されたんだ。レオも{二次会|にじかい}に{来|く}る？",
                en: "Ooh, you're reading passive forms smoothly! By the way, next month I was invited to my cousin's wedding. Want to come to the after-party too, Leo?",
              },
              {
                speaker: "Leo",
                jp: "えっ、本当？ぜひ行きたいよ！今度こそ雨に降られないといいなあ！",
                markup:
                  "えっ、{本当|ほんとう}？ぜひ{行|い}きたいよ！{今度|こんど}こそ{雨|あめ}に{降|ふ}られないといいなあ！",
                en: "Wait, really? I'd definitely love to go! Next time let's hope we don't get rained on!",
              },
            ],
            punchline:
              "From crowded commuter trains to historic park plaques, Japanese passive voice just unlocked an entire new layer of expression.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "受身形 (〜られる / 〜れる)",
        reading: "うけみけい",
        meaning: "passive voice",
        note: "Godan -aれる; Ichidan -られる; する → される; 来る → こられる",
      },
      {
        word: "雨に降られる",
        reading: "あめにふられる",
        meaning: "to get caught in the rain (suffering passive)",
        note: "Japan's #1 classic adversative passive!",
      },
      {
        word: "足を踏まれる",
        reading: "あしをふまれる",
        meaning: "to get one's foot stepped on",
        note: "Possessed body part keeps を; culprit takes に",
      },
      {
        word: "ほめる / ほめられる",
        reading: "ほめる / ほめられる",
        meaning: "to praise / to be praised",
        note: "部長にほめられました",
      },
      {
        word: "叱る / 叱られる",
        reading: "しかる / しかられる",
        meaning: "to scold / to be scolded",
        note: "Godan る → 叱られる",
      },
      {
        word: "招待する / 招待される",
        reading: "しょうたいする",
        meaning: "to invite / to be invited (formal event)",
        note: "結婚式に招待された",
      },
      {
        word: "満員電車",
        reading: "まんいんでんしゃ",
        meaning: "packed rush-hour train",
        note: "満員 (full capacity) + 電車 (train)",
      },
      {
        word: "散々 (な)",
        reading: "さんざん",
        meaning: "terrible, disastrous, awful (day/experience)",
        note: "今日は散々だった = Today was rough!",
      },
      {
        word: "災難",
        reading: "さいなん",
        meaning: "misfortune, string of bad luck",
        note: "それは災難だったね = That was tough luck!",
      },
      {
        word: "〜によって",
        reading: "〜によって",
        meaning: "by [creator / author / inventor]",
        note: "Used in formal passives for created works",
      },
    ],
    miniChecks: [
      {
        id: "l71-check-godan-pass",
        prompt: "What is the passive form of the Godan verb 踏む (ふむ — 'to step on')?",
        choices: ["踏めれる", "踏まれる", "踏られる", "踏みれる"],
        answerIndex: 1,
        explanation: "Godan verbs shift final -u to the -a column + れる: 踏む (mu) → 踏まれる (mareru).",
      },
      {
        id: "l71-check-rain",
        prompt: "How do you naturally say 'I got caught in the rain on my way home' using the suffering passive?",
        choices: [
          "帰り道、雨を降られました。",
          "帰り道、雨に降られました。",
          "帰り道、雨で降られました。",
          "帰り道、雨が降りましたられました。",
        ],
        answerIndex: 1,
        explanation: "In passive sentences, the agent/cause (雨) is always marked with に: 雨に降られました.",
      },
      {
        id: "l71-check-suru-pass",
        prompt: "How do you say 'I was invited (招待する) to the party'?",
        choices: [
          "パーティーに招待しられました。",
          "パーティーに招待されました。",
          "パーティーに招待すられました。",
          "パーティーに招待せられました。",
        ],
        answerIndex: 1,
        explanation: "Irregular する becomes される in passive voice: 招待されました.",
      },
      {
        id: "l71-check-possessed",
        prompt: "Which sentence correctly says 'My little sister ate my cake on me'?",
        choices: [
          "妹をケーキに食べられました。",
          "妹にケーキを食べられました。",
          "妹がケーキに食べられました。",
          "妹にケーキが食べられました。",
        ],
        answerIndex: 1,
        explanation:
          "The culprit takes に (妹に) and the affected object keeps を (ケーキを): 妹にケーキを食べられました.",
      },
    ],
    takeaway:
      "Build Japanese passive verbs cleanly (Godan -aれる, Ichidan -られる, する→される, 来る→こられる, marking the doer with に) to handle both direct passives (部長にほめられた, 招待された) and Japan's expressive suffering passive (雨に降られた, 足を踏まれた) whenever life throws a surprise your way—while using によって for historic creators and authors, and telling Ichidan passive apart from potential instantly by spotting the culprit's に particle every time you read or listen to Japanese.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill Passive Form across all verb groups",
        reason: "Practice Godan -aれる and Ichidan -られる until they flow automatically.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect passive particles に and を in context",
        reason: "See how direct and suffering passives organize real Japanese sentences.",
      },
    ],
  },

  "causative-and-causative-passive-n4": {
    slug: "causative-and-causative-passive-n4",
    hook: {
      setting:
        "11:15 a.m. · A riverside summer barbecue park in western Tokyo, where Leo volunteered to help organize the office outing",
      text: "Volunteering for the office summer BBQ puts Leo on BOTH ends of Japanese's **Causative Form (`使役形`)** in a single afternoon! First, he politely asks Buchō Takahashi, **`私に準備をさせてください`** ('Please **let** me handle the prep!'). Ten minutes later, Sato-san cheerfully makes him haul a ten-kilo bag of charcoal up a hill, leaving Leo groaning to Mika, **`重い炭を運ばせられたよ！`** ('I **was made to** carry heavy charcoal!'). Today we master all three steps cleanly: **Causative (`させる` — make vs. let)**, polite permission **`〜させてください`**, and **Causative-Passive (`させられる` — be made to do)**!",
    },
    sections: [
      {
        id: "causative-conjugation",
        heading: "Make vs. Let: Building the Causative Form (させる / せる)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Just like passive verbs, **every causative verb becomes a regular Ichidan verb** (`食べさせる` → `食べさせます / 食べさせた`) and uses the exact same **`-a` column** for Godan verbs!",
              "Learn the three clean recipes:\n1. **Godan verbs**: shift final **`-u` to `-a`** (bare **`う` → `わ`**) + **`せる`**!\n   • `行く` → **`行かせる`**, `飲む` → **`飲ませる`**, `運ぶ` → **`運ばせる`**, `買う` → **`買わせる`**, `待つ` → **`待たせる`** (`お待たせしました！` — 'Sorry to have made you wait!' You've heard that everywhere!).\n2. **Ichidan verbs**: drop `る`, add **`させる`**!\n   • `食べる` → **`食べさせる`**, `見る` → **`見させる`**, `休む` is Godan (`休ませる`); `寝る` → **`寝させる`**.\n3. **Irregular verbs**:\n   • `する` → **`させる`** (`勉強させる`)\n   • `来る (くる)` → **`来させる (こさせる)`**.",
              "Now here is the coolest insight: the **EXACT same causative verb means BOTH 'MAKE someone do' AND 'LET someone do!'** Context tells you which one—and watch the particles:\n• With a **transitive verb** (already has `を`), the person you make/let act takes **`に`**: **`母は弟に野菜を食べさせた`** ('Mom *made* my little brother eat vegetables'), **`部長は私に休みを取らせてくれた`** ('Buchō kindly *let* me take a day off!').\n• With an **intransitive verb** (no `を`), **`を`** tends to mean *make* (`子供を泣かせた` — made the kid cry), while **`に`** tends to mean *let* (`子供に自由に遊ばせた` — let the kid play freely)!",
            ],
          },
          {
            type: "examples",
            title: "Making & Letting With the Causative Form",
            items: [
              {
                jp: "お待たせしました！すぐ始めましょう。",
                markup: "お{待|ま}たせしました！すぐ{始|はじ}めましょう。",
                en: "Sorry to have kept you waiting! Let's start right away.",
                literal: "Honorably made-wait! Right-away let's-start.",
                note: "Everyday Tokyo greeting built directly from 待つ → 待たせる!",
              },
              {
                jp: "母は毎日、弟に部屋を掃除させます。",
                markup: "{母|はは}は{毎日|まいにち}、{弟|おとうと}に{部屋|へや}を{掃除|そうじ}させます。",
                en: "My mom makes my little brother clean his room every day.",
                literal: "Mom every-day, younger-brother-to room clean-makes.",
              },
              {
                jp: "部長は私に好きなプロジェクトを選ばせてくれました。",
                markup: "{部長|ぶちょう}は{私|わたし}に{好|す}きなプロジェクトを{選|えら}ばせてくれました。",
                en: "Buchō kindly let me choose my favorite project!",
                literal: "Manager me-to favorite project choose-let-for-me.",
                note: "Adding てくれる makes 'kindly LET me do ~' crystal-clear!",
              },
            ],
          },
        ],
      },
      {
        id: "polite-permission-sasete-kudasai",
        heading: "Polite & Proactive Permission: 〜させてください / 〜させていただけませんか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is the single most useful real-world office and daily phrase from the entire causative chapter: put the causative into **`て`-form + `ください`** (or extra-polite **`ていただけませんか`**) to say **'Please let me do V!'**",
              "• **`私にやらせてください！`** ('Please let me do it!')\n• **`少し考えさせてください`** ('Please let me think about it for a bit!')\n• **`今日は少し早めに帰らせていただけませんか`** ('Could you kindly let me head home a bit early today?')\n• **`自己紹介をさせてください`** ('Please allow me to introduce myself!')",
              "Notice why **`〜させてください`** sounds ten times more gracious and professional in Japan than bare `帰ってもいいですか`! It humbles yourself as asking for the listener's generous permission—making it a secret weapon in offices, interviews, and polite conversations!",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use Causative Directly to Bosses as 'Make You Do' — Use 〜させてください for 'Let ME Do'!",
            wrong: {
              jp: "部長にこの資料を読ませます。",
              markup: "{部長|ぶちょう}にこの{資料|しりょう}を{読|よ}ませます。",
              literal: "Sounds like 'I will FORCE the department manager to read this handout!'",
            },
            right: {
              jp: "部長にこの資料を読んでいただきます。（or 私に説明させてください。）",
              markup:
                "{部長|ぶちょう}にこの{資料|しりょう}を{読|よ}んでいただきます。（or {私|わたし}に{説明|せつめい}させてください。）",
              en: "I'll have Buchō kindly read this handout. (Or: Please let me explain it.)",
            },
            explanation:
              "Causative 'make someone do' is strictly top-down (parent→child, boss→staff). Toward superiors, use causative ONLY to ask permission for YOURSELF: 〜させてください ('Please let me...').",
          },
        ],
      },
      {
        id: "causative-passive-saserareru",
        heading: "Being Made to Do Something: Causative-Passive (させられる / される)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now combine Lesson 71 (**Passive**) + Lesson 72 (**Causative**) into one hilarious, expressive powerhouse: **Causative-Passive (`使役受身形`)** = **'to be MADE / FORCED to do V (against your will!)'**!",
              "Formation is super logical—literally take the causative (`食べさせる`, `運ばせる`) and turn THAT into passive (`食べさせられる`, `運ばせられる`)! Even better, for **most Godan verbs** (except `-す` verbs!), native speakers almost always use a **sleek short form: `-a` column + `される`**!\n• **Ichidan**: drop `る` + **`させられる`** (`食べる` → **`食べさせられる`** — be made to eat)\n• **Irregular**: `する` → **`させられる`** (`残業させられた` — was made to work overtime!), `来る` → **`来させられる (こさせられる)`**\n• **Godan (short form!)**: `-a` column + **`される`** (`待つ` → **`待たされる`** — be made to wait!, `運ぶ` → **`運ばされる`** — be made to carry!, `飲む` → **`飲まされる`** — be made to drink!, `買う` → **`買わされる`** — be made to buy!). *(Godan `-す` verbs like `話す` keep full **`話させられる`** so they don't repeat `ささ`!)*",
              "Hear how vividly this captures every reluctant groan in life: **`一時間も待たされたよ！`** ('I was made to wait a whole hour!'), **`子供のころ、毎日ピアノを練習させられた`** ('When I was a kid, I was made to practice piano every day!').",
            ],
          },
          {
            type: "examples",
            title: "Polite 〜させてください & Reluctant Causative-Passive (〜させられる)",
            items: [
              {
                jp: "すみません、少し考えさせていただけませんか。",
                markup: "すみません、{少|すこ}し{考|かんが}えさせていただけませんか。",
                en: "Excuse me, could you please let me think about it for a little while?",
                literal: "Excuse-me, a-bit think-let-could-I-receive?",
              },
              {
                jp: "子供のころ、母に嫌いなピーマンを食べさせられました。",
                markup: "{子供|こども}のころ、{母|はは}に{嫌|きら}いなピーマンを{食|た}べさせられました。",
                en: "When I was a kid, my mom made me eat green peppers I hated.",
                literal: "Child's time, mom-by disliked green-peppers was-made-to-eat.",
              },
              {
                jp: "人気の店だったので、外で一時間も待たされました！",
                markup: "{人気|にんき}の{店|みせ}だったので、{外|そと}で{一時間|いちじかん}も{待|ま}たされました！",
                en: "Because it was a popular shop, we were made to wait outside for a whole hour!",
                literal: "Popular shop-was-because, outside-at 1-hour-even was-made-to-wait!",
                note: "Godan short causative-passive: 待たせられる → 待たされる!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Causative Family Cheat Sheet",
            body: "• **Make / Let**: Godan `-aせる`, Ichidan `-させる`, `する→させる`, `来る→こさせる`\n• **Polite 'Please let me'**: `〜させてください` / `〜させていただけませんか`\n• **Be made to (reluctant)**: Ichidan `-させられる`, `する→させられる`, Godan short **`-aされる`** (`待たされる`, `運ばされる`)",
          },
        ],
      },
      {
        id: "office-summer-bbq-scene",
        heading: "Surviving the Office Summer Barbecue",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Head to the Tama River barbecue lawn with Leo, Buchō Takahashi, Sato-san, and Mika—watching `させてください`, `させてくれる`, and `運ばされた` turn a sunny team outing into an unforgettable N4 masterclass.",
              "Before the charcoal lights up, lock in one tiny detail that makes **Causative-Passive** conjugation 100% stress-free! Remember why Godan verbs (except `-す` verbs) love the sleek short form **`-aされる`** (`待たされる`, `運ばされる`, `買わされる`, `飲まされる`, `書かされる`, `行かされる`): saying full `待たせられる` or `運ばせられる` is completely grammatical, yet it's a mouthful of `せら` syllables—so in everyday speech, 95% of Japanese speakers shrink it right down to **`待たされる`** and **`運ばされる`**! Only Godan **`-す`** verbs (`話す` → `話させられる`, `出す` → `出させられる`) keep the full form so they don't stumble into *hanasasareru*.",
              "And pause to appreciate how polite **`〜させてください`** (and extra-polite **`〜させていただけませんか`**) upgrades your workplace Japanese overnight! Whether volunteering for a task (`ぜひ私にやらせてください！`), asking for a moment to think (`少し考えさせてください`), or requesting early leave (`早めに帰らせていただけませんか`), asking someone to *let* you do something is one of the most respectful, proactive habits in Japanese business culture. Keep all three causative gears clearly separated in your head—**`〜させる`** for 'make / let' (adding **`〜てくれる`** whenever someone kindly lets you do something!), **`〜させてください / 〜させていただけませんか`** for polite proactive permission, and **`〜させられる`** (Godan short **`-aされる`**) for reluctant 'was made to do' stories—and you'll navigate everything from summer barbecues and family memories to Tokyo conference rooms with effortless poise.",
            ],
          },
          {
            type: "scene",
            title: "Volunteering for Grill Duty",
            location: "Tama River BBQ Park · Sunny Saturday Morning",
            lines: [
              {
                speaker: "Leo",
                jp: "部長、おはようございます！今日は焼きそばの担当、ぜひ僕にやらせてください！",
                markup:
                  "{部長|ぶちょう}、おはようございます！{今日|きょう}は{焼|や}きそばの{担当|たんとう}、ぜひ{僕|ぼく}にやらせてください！",
                en: "Good morning Buchō! Today please definitely let me handle the yakisoba grill duty!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "おお、頼もしいね！じゃあ、レオくんに任せるよ。あ、火起こしは佐藤くんに手伝わせようか。",
                markup:
                  "おお、{頼|たの}もしいね！じゃあ、レオくんに{任|まか}せるよ。あ、{火起|ひお}こしは{佐藤|さとう}くんに{手伝|てつだ}わせようか。",
                en: "Ooh, dependable! Then I'll leave it to you, Leo. Oh, shall I have Sato help you start the fire?",
              },
              {
                speaker: "Sato-san",
                jp: "任せてください！レオさん、まずはこの炭を向こうのテーブルまで運びましょう。",
                markup:
                  "{任|まか}せてください！レオさん、まずはこの{炭|すみ}を{向|む}こうのテーブルまで{運|はこ}びましょう。",
                en: "Leave it to me! Leo, first let's carry this charcoal over to that table.",
              },
              {
                speaker: "Leo (smiling nervously)",
                jp: "は、はい！思ったより重いですね……！",
                markup: "は、はい！{思|おも}ったより{重|おも}いですね……！",
                en: "Y-yes! It's heavier than I thought…!",
              },
            ],
            punchline: "Leo volunteered for yakisoba—and immediately earned a surprise upper-body charcoal workout.",
          },
          {
            type: "scene",
            title: "Recapping the BBQ Over Iced Coffee",
            location: "Kissaten Kohaku · Sunday Afternoon",
            lines: [
              {
                speaker: "Mika",
                jp: "昨日の会社バーベキュー、どうだった？楽しかった？",
                markup: "{昨日|きのう}の{会社|かいしゃ}バーベキュー、どうだった？{楽|たの}しかった？",
                en: "How was your company barbecue yesterday? Was it fun?",
              },
              {
                speaker: "Leo",
                jp: "すごく楽しかったよ！最初、佐藤さんに重い炭を二袋も運ばされて筋肉痛だけどね！",
                markup:
                  "すごく{楽|たの}しかったよ！{最初|さいしょ}、{佐藤|さとう}さんに{重|おも}い{炭|すみ}を{二袋|ふたふくろ}も{運|はこ}ばされて{筋肉痛|きんにくつう}だけどね！",
                en: "It was super fun! Though at first I was made to carry two whole bags of heavy charcoal by Sato-san, so I'm sore!",
              },
              {
                speaker: "Mika",
                jp: "あはは！でも、部長がレオに焼きそばを作らせてくれたんでしょ？みんなおいしいって言ってた？",
                markup:
                  "あはは！でも、{部長|ぶちょう}がレオに{焼|や}きそばを{作|つく}らせてくれたんでしょ？みんなおいしいって{言|い}ってた？",
                en: "Ahaha! Still, Buchō let you cook the yakisoba, right? Did everyone say it was delicious?",
              },
              {
                speaker: "Leo",
                jp: "うん！『来年もレオくんに頼もう』って言われたよ。来年は少し涼しい季節に開催させてほしいなあ！",
                markup:
                  "うん！『{来年|らいねん}もレオくんに{頼|たの}もう』って{言|い}われたよ。{来年|らいねん}は{少|すこ}し{涼|すず}しい{季節|きせつ}に{開催|かいさい}させてほしいなあ！",
                en: "Yep! They said 'Let's ask Leo again next year too.' Next year I hope they let us hold it in a slightly cooler season!",
              },
            ],
            punchline:
              "Causative, polite させてください, and causative-passive 運ばされた—all conquered in one smoky summer afternoon.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "使役形 (〜させる / 〜せる)",
        reading: "しえきけい",
        meaning: "causative form ('make / let someone do ~')",
        note: "Godan -aせる; Ichidan -させる; する → させる; 来る → こさせる",
      },
      {
        word: "〜させてください",
        reading: "〜させてください",
        meaning: "Please let me do ~",
        note: "Extra polite: 〜させていただけませんか",
      },
      {
        word: "使役受身形 (〜させられる / 〜される)",
        reading: "しえきうけみけい",
        meaning: "causative-passive ('be made/forced to do ~')",
        note: "Godan short form: -aされる (待たされる, 運ばされる)",
      },
      {
        word: "お待たせしました",
        reading: "おまたせしました",
        meaning: "Sorry to have kept you waiting!",
        note: "Polite causative of 待つ",
      },
      { word: "炭", reading: "すみ", meaning: "charcoal", note: "BBQ staple" },
      {
        word: "火起こし",
        reading: "ひおこし",
        meaning: "starting a fire (grill/campfire)",
        note: "火 (fire) + 起こし (starting)",
      },
      {
        word: "筋肉痛",
        reading: "きんにくつう",
        meaning: "muscle soreness, sore muscles",
        note: "筋肉 (muscle) + 痛 (pain)",
      },
      {
        word: "頼もしい",
        reading: "たのもしい",
        meaning: "reliable, dependable, reassuring",
        note: "Great workplace compliment!",
      },
      { word: "自己紹介", reading: "じこしょうかい", meaning: "self-introduction", note: "自己紹介をさせてください" },
      { word: "開催する", reading: "かいさいする", meaning: "to hold, host (an event)", note: "イベントを開催する" },
    ],
    miniChecks: [
      {
        id: "l72-check-causative-godan",
        prompt: "What is the causative form ('make/let drink') of the Godan verb 飲む (のむ)?",
        choices: ["飲ませる", "飲みさせる", "飲める", "飲まれる"],
        answerIndex: 0,
        explanation: "Godan verbs shift final -u to the -a column + せる: 飲む (mu) → 飲ませる (maseru).",
      },
      {
        id: "l72-check-sasetekudasai",
        prompt: "How do you politely say 'Please let me think (考える — Ichidan) about it for a moment'?",
        choices: [
          "少し考えらせてください。",
          "少し考えさせてください。",
          "少し考えせてください。",
          "少し考えられてください。",
        ],
        answerIndex: 1,
        explanation: "Ichidan verbs drop る and add させる → て-form: 考えさせてください.",
      },
      {
        id: "l72-check-caus-pass",
        prompt:
          "Which sentence means 'I was made to wait (待つ) for two hours' using the natural Godan short causative-passive?",
        choices: [
          "二時間も待たせました！",
          "二時間も待たされました！",
          "二時間も待たれました！",
          "二時間も待てられました！",
        ],
        answerIndex: 1,
        explanation:
          "Godan short causative-passive shifts to the -a column + される: 待つ → 待たされる → 待たされました!",
      },
      {
        id: "l72-check-make-vs-let",
        prompt: "What makes 部長は私に休ませてくれました clearly mean 'kindly LET me rest' (not 'forced me')?",
        choices: [
          "Because 休む is an irregular verb.",
          "Because 〜てくれました expresses gratitude for a kind favor ('kindly let me').",
          "Because 部長 is marked with に.",
          "Because causative verbs never mean 'make.'",
        ],
        answerIndex: 1,
        explanation: "Pairing the causative with 〜てくれる signals grateful permission ('kindly let me do ~').",
      },
    ],
    takeaway:
      "Master all three causative gears cleanly: build 〜させる / 〜せる (Godan -aせる, Ichidan -させる) for both 'make' and 'let' (using 〜てくれる for grateful 'kindly let me'), ask gracious permission with 〜させてください / 〜させていただけませんか, and vent about reluctant chores with causative-passive 〜させられる (Godan short 〜aされる, keeping full 〜させられる only on -す verbs like 話させられる)—remembering never to aim top-down 'make you do' causatives at bosses or strangers, and using 〜させてください instead whenever you politely ask to take the initiative at work or with friends across Tokyo—whether grilling yakisoba or presenting new ideas at the office.",
    practiceTools: [
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Drill Causative & Causative-Passive forms",
        reason: "Practice Godan -aせる / -aされる and Ichidan -させる / -させられる side by side.",
      },
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Compare passive vs. causative verb tables",
        reason: "Inspect full conjugation rows for tricky verbs like 待つ, 運ぶ, する, and 来る.",
      },
    ],
  },

  "first-steps-honorific-keigo": {
    slug: "first-steps-honorific-keigo",
    hook: {
      setting:
        "2:00 p.m. · Main lobby of Leo's office building, welcoming an important client from Kyoto alongside Buchō Takahashi",
      text: "You hear **Honorific Keigo (`尊敬語 — sonkeigo`)** every single day in Japan—from train conductors announcing **`黄色い線の内側にお下がりください`** ('Please step behind the yellow line') to café hosts greeting you with **`いらっしゃいませ！`**. Yet the first time a real VIP client visits Leo's office, keigo can feel like stepping onto a red carpet in hiking boots! Relax: at JLPT N4, you do NOT need to memorize fifty palace verbs. Just **four core honorific patterns**—**`いらっしゃる`**, **`なさる`**, **`お + Vます + になる`**, and **`お + Vます + ください`**—unlock 90% of real-world Tokyo honorifics!",
    },
    sections: [
      {
        id: "golden-rule-of-keigo",
        heading: "The Golden Rule of Honorific Keigo: Elevate OTHERS, Never Yourself!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before you learn a single honorific word, etch ONE unbreakable rule in gold: **Honorific language (`尊敬語`) elevates the OTHER person's actions (clients, guests, bosses, teachers, elders)—NEVER your own actions!** Calling yourself `いらっしゃいます` would be like rolling out a red carpet for yourself and bowing to your own reflection!",
              "Meet the **two VIP irregular honorific verbs** that replace five of Japanese's most common verbs:\n1. **`いらっしゃる` (polite: `いらっしゃいます`)** = Honorific for **ALL THREE of `いる` (be), `行く` (go), AND `来る` (come)!**\n   • `田中様はいらっしゃいますか` ('Is Mr. Tanaka here / in?')\n   • `京都からいらっしゃいましたか` ('Did you come from Kyoto?')\n   • `どちらへいらっしゃいますか` ('Where are you heading?')\n   *(Yes—`いらっしゃいませ！` at every shop in Japan is literally the polite imperative of `いらっしゃる`: 'Please honorably come in!')*\n2. **`なさる` (polite: `なさいます`)** = Honorific for **`する` (to do)!**\n   • `お飲み物は何になさいますか` ('What will you have to drink?' — remember the bakery clerk in Lesson 15!)\n   • `ご旅行はいつなさいますか` ('When will you take your trip?')\n   *(Notice the tiny polite shift on both: `いらっしゃる` → **`いらっしゃいます`**, `なさる` → **`なさいます`**—the `る` softens to `い` before `ます`!)*",
              "Also keep three famous cousins in your listening ear: **`召し上がる`** (honorific for `食べる / 飲む` — eat/drink), **`おっしゃる`** (honorific for `言う` — say), and **`ご覧になる`** (honorific for `見る` — look/see).",
            ],
          },
          {
            type: "examples",
            title: "Core Honorific Verbs in Offices, Shops & Daily Life",
            items: [
              {
                jp: "部長は今、会議室にいらっしゃいます。",
                markup: "{部長|ぶちょう}は{今|いま}、{会議室|かいぎしつ}にいらっしゃいます。",
                en: "Buchō is in the conference room right now.",
                literal: "Manager now conference-room-in honorably-is.",
                note: "いらっしゃる replaces いる (be), 行く (go), and 来る (come).",
              },
              {
                jp: "お飲み物はコーヒーと紅茶、どちらになさいますか。",
                markup: "お{飲|の}み{物|もの}はコーヒーと{紅茶|こうちゃ}、どちらになさいますか。",
                en: "For your drink, will you have coffee or black tea?",
                literal: "Honorable-drink coffee and black-tea, which-to honorably-do-?",
                note: "なさる → なさいます replaces する.",
              },
              {
                jp: "どうぞ、こちらの和菓子を召し上がってください。",
                markup: "どうぞ、こちらの{和菓子|わがし}を{召|め}し{上|あ}がってください。",
                en: "Please go ahead and enjoy these Japanese sweets.",
                literal: "Please, these Japanese-sweets honorably-eat-please.",
              },
            ],
          },
        ],
      },
      {
        id: "productive-o-ni-naru",
        heading: "The Universal Honorific Formula: お + V(ます-stem) + になる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "What about regular verbs like `読む` (read), `書く` (write), `待つ` (wait), `帰る` (return), or `使う` (use) that don't have a special irregular honorific twin? You don't have to memorize a single new verb—just drop ANY regular verb's **`ます`-stem** into one sleek frame: **`お + V(ます-stem) + になります`**!",
              "• `読みます` → **`お読みになります`** ('honorably read'): `こちらの資料はもうお読みになりましたか` ('Have you already read this document?')\n• `帰ります` → **`お帰りになります`** ('honorably go home'): `先生はもうお帰りになりましたよ` ('The teacher already went home.')\n• `使います` → **`お使いになります`** ('honorably use'): `こちらをお使いになりますか` ('Will you use this one?')\n• `待ちます` → **`お待ちになります`** ('honorably wait').",
              "*(Two tiny guardrails: never use `お〜になる` on one-mora stems like `見る` or `寝る`—use `ご覧になる` / `お休みになる`—and never stack it on `する` compounds like `勉強する`—those use **`ご + [Noun] + なさる`**, like `ご利用になります` / `ご説明なさる`!)*",
            ],
          },
          {
            type: "pitfall",
            title: "NEVER Use Honorific いらっしゃる or お〜になる for YOUR OWN Actions!",
            wrong: {
              jp: "私は明日、京都へいらっしゃいます。もう資料をお読みになりました。",
              markup:
                "{私|わたし}は{明日|あした}、{京都|きょうと}へいらっしゃいます。もう{資料|しりょう}をお{読|よ}みになりました。",
              literal: "Elevating your own actions to VIP royalty status!",
            },
            right: {
              jp: "私は明日、京都へ参ります（行きます）。もう資料を読みました。",
              markup:
                "{私|わたし}は{明日|あした}、{京都|きょうと}へ{参|まい}ります（{行|い}きます）。もう{資料|しりょう}を{読|よ}みました。",
              en: "I will go to Kyoto tomorrow. I already read the document.",
            },
            explanation:
              "Honorific verbs (いらっしゃる, なさる, お〜になる) ONLY describe the actions of respected others (clients, guests, bosses, teachers)—never yourself!",
          },
        ],
      },
      {
        id: "honorific-request-o-kudasai",
        heading: "Polite Invitations & Announcements: お + V(ます-stem) + ください",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet the honorific request you hear literally **every single day** on Tokyo trains, in cafés, and in office lobbies: **`お + V(ます-stem) + ください`** (or **`ご + [2-kanji する-noun] + ください`**)!",
              "• **`どうぞお座りください`** ('Please have a seat!')\n• **`少々お待ちください`** ('Please wait just a moment!')\n• **`足元にご注意ください`** ('Please watch your step!' — heard on every Japanese escalator and train door!)\n• **`こちらにお名前をご記入ください`** ('Please fill in your name here.')\n• **`お気をつけてお帰りください`** ('Please take care on your way home!').",
              "Look how much smoother and more hospitable **`どうぞお座りください`** sounds than plain `座ってください`! You can start using `少々お待ちください` and `どうぞお座りください` immediately—every Japanese listener will be genuinely impressed.",
            ],
          },
          {
            type: "examples",
            title: "Everyday Honorific Requests (お〜ください & ご〜ください)",
            items: [
              {
                jp: "どうぞ、こちらのいすにお座りください。",
                markup: "どうぞ、こちらのいすにお{座|すわ}りください。",
                en: "Please go ahead and have a seat in this chair.",
                literal: "Please, this chair-in honorably-sit-please.",
              },
              {
                jp: "ただいま確認しますので、少々お待ちください。",
                markup: "ただいま{確認|かくにん}しますので、{少々|しょうしょう}お{待|ま}ちください。",
                en: "I will check right now, so please wait just a moment.",
                literal: "Right-now confirm-because, a-little honorably-wait-please.",
              },
              {
                jp: "電車が参ります。黄色い線の内側にお下がりください。",
                markup:
                  "{電車|でんしゃ}が{参|まい}ります。{黄色|きいろ}い{線|せん}の{内側|うちがわ}にお{下|さ}がりください。",
                en: "A train is approaching. Please step back behind the yellow line.",
                literal: "Train approaches. Yellow line's inside-to honorably-step-back-please.",
                note: "Heard at virtually every station platform in Japan!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Your Four Core N4 Honorific Tools (For OTHERS Only!)",
            body: "• **`いらっしゃる` (`いらっしゃいます`)**: be / go / come\n• **`なさる` (`なさいます`)**: do\n• **`お + V(ます-stem) + になる`**: universal honorific (`お読みになる`, `お帰りになる`)\n• **`お + V(ます-stem) + ください` / `ご + N + ください`**: polite hospitality request (`お座りください`, `お待ちください`, `ご注意ください`)",
          },
        ],
      },
      {
        id: "welcoming-kyoto-client-scene",
        heading: "Welcoming an Important Guest From Kyoto",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Put on your crispest office smile and step into the lobby with Leo as he welcomes Mr. Nakamura—a longtime client visiting from Kyoto—using all four N4 honorific patterns with calm grace.",
              "Before Mr. Nakamura steps through the revolving glass doors, take comfort in one giant reassuring truth about **Honorific Keigo (`尊敬語`)**: native Japanese speakers themselves practice keigo throughout their twenties when they join their first company! Nobody expects an N4 learner to recite flawless palace speech on day one. What *does* make an enormous impression—and instantly unlocks 90% of announcements, hotel greetings, and client meetings—is recognizing **`いらっしゃる`**, **`なさる`**, **`召し上がる`**, **`おっしゃる`**, and **`ご覧になる`** when people say them to you, and being able to produce clean, warm hospitality staples like **`どうぞお座りください`** ('Please have a seat'), **`少々お待ちください`** ('Please wait just a moment'), and **`部長は会議室にいらっしゃいます`** ('Buchō is in the conference room').",
              "Notice one sneaky detail in the lobby dialogue too: when Mr. Nakamura asks `高橋部長はもういらっしゃいますか` ('Is Manager Takahashi already in?'), Leo replies **`はい、ただいま参りますので`** ('Yes, he'll be right here!'). Why did Leo use humble **`参ります`** instead of honorific **`いらっしゃいます`** for his *own* boss? Because when speaking to an **outside client (`そと`)**, your own company and even your own boss count as your **in-group (`うち`)**—so you speak humbly about your own team! We'll explore that exact `うち / そと` humble magic even more deeply in Lesson 74! For now, keep our four N4 honorific pillars right at the front of your mind—**`いらっしゃる`** (`be / go / come`), **`なさる`** (`do`), **`お + V(ます-stem) + になる`** for regular verbs, and **`お + V(ます-stem) + ください / ご + N + ください`** for warm hospitality—always remembering to aim honorifics strictly at respected others (clients, guests, bosses, elders) and never at yourself. Suddenly every Tokyo train announcement, hotel lobby greeting, and café menu reads like a friendly invitation!",
            ],
          },
          {
            type: "scene",
            title: "Greeting Mr. Nakamura in the Lobby",
            location: "Leo's Office Building · 1st Floor Reception Lobby",
            lines: [
              {
                speaker: "Leo",
                jp: "中村様、本日は遠くからいらっしゃいまして、ありがとうございます！どうぞ、こちらの応接室へお入りください。",
                markup:
                  "{中村様|なかむらさま}、{本日|ほんじつ}は{遠|とお}くからいらっしゃいまして、ありがとうございます！どうぞ、こちらの{応接室|おうせつしつ}へお{入|はい}りください。",
                en: "Mr. Nakamura, thank you for coming all this way today! Please go ahead and step into this reception room.",
              },
              {
                speaker: "Mr. Nakamura",
                jp: "お招きいただきありがとうございます。高橋部長はもういらっしゃいますか。",
                markup:
                  "お{招|まね}きいただきありがとうございます。{高橋部長|たかはしぶちょう}はもういらっしゃいますか。",
                en: "Thank you for inviting me. Is Manager Takahashi already in?",
              },
              {
                speaker: "Leo",
                jp: "はい、ただいま参りますので、どうぞお座りになって少々お待ちください。お飲み物はお茶とコーヒー、どちらになさいますか。",
                markup:
                  "はい、ただいま{参|まい}りますので、どうぞお{座|すわ}りになって{少々|しょうしょう}お{待|ま}ちください。お{飲|の}み{物|もの}はお{茶|ちゃ}とコーヒー、どちらになさいますか。",
                en: "Yes, he'll be right here, so please have a seat and wait just a moment. For your drink, would you prefer tea or coffee?",
              },
              {
                speaker: "Mr. Nakamura",
                jp: "では、温かいお茶をお願いします。しかし、レオさんは本当に日本語がお上手ですね！",
                markup:
                  "では、{温|あたた}かいお{茶|ちゃ}をお{願|ねが}いします。しかし、レオさんは{本当|ほんとう}に{日本語|にほんご}がお{上手|じょうず}ですね！",
                en: "Then hot tea, please. Really though, your Japanese is truly impressive, Leo!",
              },
            ],
            punchline:
              "Buchō Takahashi walked in ten seconds later beaming with pride—Leo had just handled his first VIP greeting without a single stutter.",
          },
          {
            type: "scene",
            title: "Hearing Honorifics on the Train Ride Home",
            location: "Chūō Line · Kichijōji Platform",
            lines: [
              {
                speaker: "Station Announcement",
                jp: "まもなく一番線に電車が参ります。危ないですから、黄色い点字ブロックの内側にお下がりください。",
                markup:
                  "まもなく{一番線|いちばんせん}に{電車|でんしゃ}が{参|まい}ります。{危|あぶ}ないですから、{黄色|きいろ}い{点字|てんじ}ブロックの{内側|うちがわ}にお{下|さ}がりください。",
                en: "A train will shortly arrive at Track 1. For your safety, please step back behind the yellow tactile blocks.",
              },
              {
                speaker: "Leo",
                jp: "ねえミカ、今までただのBGMだった駅のアナウンスが、今日全部はっきり聞こえたよ！『お下がりください』も敬語なんだね！",
                markup:
                  "ねえミカ、{今|いま}までただのBGMだった{駅|えき}のアナウンスが、{今日|きょう}{全部|ぜんぶ}はっきり{聞|き}こえたよ！『お{下|さ}がりください』も{敬語|けいご}なんだね！",
                en: "Hey Mika, the station announcements that used to be background music all came through crystal clear today! 'Osagari kudasai' is honorific keigo too!",
              },
              {
                speaker: "Mika",
                jp: "そうそう！明日のレッスンで謙譲語と丁寧語を覚えたら、いよいよN4完全制覇だね！",
                markup:
                  "そうそう！{明日|あした}のレッスンで{謙譲語|けんじょうご}と{丁寧語|ていねいご}を{覚|おぼ}えたら、いよいよN4{完全制覇|かんぜんせいは}だね！",
                en: "Yep, yep! Once you learn humble and polite keigo in tomorrow's lesson, you'll finally have conquered 100% of N4!",
              },
            ],
            punchline: "One final lesson left in Stage 3—let's step into Lesson 74 and finish JLPT N4 in style!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "尊敬語",
        reading: "そんけいご",
        meaning: "honorific language (elevating others)",
        note: "NEVER used for your own actions!",
      },
      {
        word: "いらっしゃる",
        reading: "いらっしゃる",
        meaning: "to be / go / come (honorific)",
        note: "Polite: いらっしゃいます (from いる / 行く / 来る)",
      },
      { word: "なさる", reading: "なさる", meaning: "to do (honorific)", note: "Polite: なさいます (from する)" },
      {
        word: "お〜になる",
        reading: "お〜になる",
        meaning: "honorific verb frame (お + Vます + になる)",
        note: "お読みになる, お帰りになる, お使いになる",
      },
      {
        word: "お〜ください / ご〜ください",
        reading: "お〜ください",
        meaning: "please honorably do ~",
        note: "お座りください, お待ちください, ご注意ください",
      },
      {
        word: "召し上がる",
        reading: "めしあがる",
        meaning: "to eat / drink (honorific)",
        note: "どうぞ召し上がってください = Please enjoy!",
      },
      {
        word: "おっしゃる / ご覧になる",
        reading: "おっしゃる / ごらんになる",
        meaning: "to say / to see or look (honorific)",
        note: "High-frequency recognition pair",
      },
      {
        word: "応接室",
        reading: "おうせつしつ",
        meaning: "reception room, guest meeting room",
        note: "Standard Japanese office room for clients",
      },
      {
        word: "少々",
        reading: "しょうしょう",
        meaning: "a little, a moment (polite)",
        note: "少々お待ちください = Please wait just a moment",
      },
      {
        word: "点字ブロック",
        reading: "てんじブロック",
        meaning: "yellow tactile paving blocks",
        note: "Heard on every Japanese train platform",
      },
    ],
    miniChecks: [
      {
        id: "l73-check-irassharu",
        prompt: "Which single honorific verb replaces ALL THREE of いる (be), 行く (go), and 来る (come)?",
        choices: ["なさる", "いらっしゃる", "召し上がる", "おっしゃる"],
        answerIndex: 1,
        explanation: "いらっしゃる (polite: いらっしゃいます) is the honorific verb for いる, 行く, and 来る.",
      },
      {
        id: "l73-check-oninaru",
        prompt: "How do you honorifically ask a respected professor 'Have you already read (読む) this book?'",
        choices: [
          "先生、もうこの本をお読みになりましたか。",
          "先生、もうこの本をお読むになりましたか。",
          "先生、もうこの本をご読みになりましたか。",
          "先生、もうこの本を読んでになりましたか。",
        ],
        answerIndex: 0,
        explanation: "Place the verb's ます-stem inside お〜になる: お読みになりましたか.",
      },
      {
        id: "l73-check-self-ban",
        prompt: "Why is 私は明日、大阪へいらっしゃいます WRONG?",
        choices: [
          "いらっしゃいます is only for past tense.",
          "Honorific keigo (いらっしゃる) can NEVER be used for your own actions.",
          "大阪 requires に instead of へ.",
          "いらっしゃいます only means 'to eat.'",
        ],
        answerIndex: 1,
        explanation: "Honorific keigo elevates others (clients, guests, bosses)—never yourself!",
      },
      {
        id: "l73-check-okudasai",
        prompt: "How do you politely invite a guest to wait a moment using お〜ください?",
        choices: ["少々お待ちください。", "少々お待つください。", "少々お待ちになるください。", "少々ご待ちください。"],
        answerIndex: 0,
        explanation: "Snap お and ください around the verb's ます-stem: 少々お待ちください.",
      },
    ],
    takeaway:
      "Elevate respected others—and NEVER yourself—with four core N4 honorifics: いらっしゃる (be/go/come), なさる (do), the universal frame お + V(ます-stem) + になる (お読みになる, お帰りになる), and polite hospitality requests お + V(ます-stem) + ください / ご + N + ください (お座りください, 少々お待ちください)—plus recognizing everyday hospitality favorites like 召し上がる, おっしゃる, and ご覧になる so every train announcement, café menu, and client lobby greeting across Japan opens right up to you with warm clarity—turning once-intimidating formal Japanese into everyday warm hospitality across Japan.",
    practiceTools: [
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Look up honorific verbs & polite nouns",
        reason: "Check readings and examples for いらっしゃる, なさる, 召し上がる, and おっしゃる.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect real honorific signs & greetings",
        reason: "Paste train announcements or hospitality phrases to see keigo structures clearly.",
      },
    ],
  },

  "first-steps-humble-keigo": {
    slug: "first-steps-humble-keigo",
    hook: {
      setting:
        "3:40 p.m. · Checking into a serene wooden Kyoto ryokan inn, right before Leo's celebratory N4 graduation weekend",
      text: "Welcome to the **JLPT N4 Grand Finale — Lesson 74**! Stepping across the tatami entryway of a traditional Kyoto ryokan, Leo hears the smiling innkeeper greet him with **`ようこそいらっしゃいました。お部屋はこちらでございます`** ('Welcome! Your room is right this way'), and Leo introduces himself smoothly with **`レオと申します。よろしくお願いいたします！`** ('My name is Leo—pleased to meet you!'). Today we complete your N4 keigo bridge with the polite and humble counterparts to Lesson 73: ultra-polite **`ございます` / `でございます`** and humble **`いたします`**—officially graduating you from **Stage 3 (JLPT N4)** into **Stage 4 (JLPT N3)**!",
    },
    sections: [
      {
        id: "gozaimasu-and-de-gozaimasu",
        heading: "Ultra-Polite Existence & Copula: ございます & でございます",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Surprise—you have been speaking ultra-polite **Teineigo (`丁寧語` — formal polite speech)** since Lesson 1! **`おはようございます`**, **`ありがとうございます`**, and **`おめでとうございます`** ALL end in **`ございます`**!",
              "Now see the two clean jobs **`ございます`** handles everywhere in Japanese shops, hotels, trains, and offices:\n1. **`ございます`** = Ultra-polite equivalent of **`あります`** ('to exist / to have'):\n   • **`お手洗いは二階にございます`** ('The restroom is located on the 2nd floor.')\n   • **`何かご質問はございますか`** ('Do you have any questions?')\n   • **`お時間ございますか`** ('Do you have a moment?')\n   *(Note: **`ございます`** is strictly for **inanimate things and abstract ideas**—just like `あります`!)*\n2. **`でございます`** = Ultra-polite equivalent of **`です`** ('is / am / are'):\n   • **`こちらが本日のメニューでございます`** ('This right here is today's menu.')\n   • **`お部屋は三百二号室でございます`** ('Your room is Room 302.')\n   • **`お会計は千五百円でございます`** ('Your total is 1,500 yen.')\n   • **`私はABC会社のレオでございます`** ('I am Leo from ABC Company' — classic business phone greeting!).",
              "Because **`ございます` and `でございます`** simply polish the entire sentence rather than elevating a person, you CAN safely use them for your own company, your own shop, or neutral facts—just like a ryokan host or airline attendant!",
            ],
          },
          {
            type: "examples",
            title: "Hearing ございます & でございます Across Japan",
            items: [
              {
                jp: "お荷物はフロントでお預かりいたします。お手洗いはあちらにございます。",
                markup: "お{荷物|にもつ}はフロントでお{預|あず}かりいたします。お{手洗|てあら}いはあちらにございます。",
                en: "We will hold your luggage at the front desk. The restroom is over there.",
                literal: "Luggage front-desk-at humbly-hold. Restroom over-there-at politely-exists.",
              },
              {
                jp: "こちらが京都名物の抹茶パフェでございます。",
                markup: "こちらが{京都名物|きょうとめいぶつ}の{抹茶|まっちゃ}パフェでございます。",
                en: "This here is Kyoto's famous matcha parfait.",
                literal: "This-side Kyoto-specialty matcha-parfait politely-is.",
              },
              {
                jp: "何かご不明な点はございますか。",
                markup: "{何|なに}かご{不明|ふめい}な{点|てん}はございますか。",
                en: "Are there any points that are unclear / any questions?",
                literal: "Something unclear point politely-exists-?",
                note: "Heard at the end of almost every presentation and hotel check-in!",
              },
            ],
          },
        ],
      },
      {
        id: "humble-itashimasu",
        heading: "Humble 'To Do' (謙譲語): いたします (Lowering Your Own Actions)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Lesson 73, **Honorific Keigo (`尊敬語`)** lifted the OTHER person UP (`いらっしゃる`, `なさる`, `お〜になる`). Now meet its mirror image: **Humble Keigo (`謙譲語 — kenjōgo`)**, which politely lowers **YOUR OWN actions** to show respect to the guest, client, or elder!",
              "Your #1 N4 humble superstar is **`いたす` (polite: `いたします`)**—the humble equivalent of **`する` (`します`)**! Look how many iconic everyday Japanese phrases you immediately recognize once you know `いたします` = humble `します`:\n• **`よろしくお願いいたします！`** (humble upgrade of `よろしくお願いします` — 'I humbly ask for your kind favor / pleased to meet you!')\n• **`失礼いたします`** (humble upgrade of `失礼します` — 'Excuse me' when entering a room, ending a phone call, or leaving work!)\n• **`ご説明いたします`** ('I will humbly explain it to you')\n• **`ご案内いたします`** ('I will gladly show you the way')\n• **`すぐ確認いたします`** ('I will check right away!').",
              "And pair `いたします` with two famous humble cousins you will meet even deeper in Stage 4 (N3) and Stage 5 (N2): **`参ります (まいります)`** (humble `行く / 来る` — 'I will go/come') and **`申します (もうします)`** (humble `言う` — 'My name is / I am called': **`レオと申します`**!).",
            ],
          },
          {
            type: "pitfall",
            title: "NEVER Use Humble いたします for the OTHER Person's Actions!",
            wrong: {
              jp: "中村様は明日、東京へ参りますか。お茶をいたしますか。",
              markup:
                "{中村様|なかむらさま}は{明日|あした}、{東京|とうきょう}へ{参|まい}りますか。お{茶|ちゃ}をいたしますか。",
              literal: "Accidentally humbling the VIP client instead of elevating them!",
            },
            right: {
              jp: "中村様は明日、東京へいらっしゃいますか。お茶になさいますか。",
              markup:
                "{中村様|なかむらさま}は{明日|あした}、{東京|とうきょう}へいらっしゃいますか。お{茶|ちゃ}になさいますか。",
              en: "Will Mr. Nakamura go to Tokyo tomorrow? Will you have tea?",
            },
            explanation:
              "Humble verbs (いたします, 参ります, 申します) are strictly for YOUR OWN (or your in-group's) actions; honorific verbs (いらっしゃる, なさる) are strictly for RESPECTED OTHERS.",
          },
        ],
      },
      {
        id: "n4-keigo-mirror-table",
        heading: "Your Complete N4 Keigo Mirror (Honorific vs. Humble vs. Polite)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Look at this crisp little mirror and realize how far you've come from hiragana Lesson 2! With just **six high-frequency keigo anchors**, you can already walk into a Kyoto ryokan, greet a Tokyo client, and read every train announcement with poise:\n• **Be / Go / Come**: Plain `いる/行く/来る` → Honorific **`いらっしゃる`** (others) / Humble **`参る`** (me)\n• **Do**: Plain `する` → Honorific **`なさる`** (others) / Humble **`いたす`** (me)\n• **Say**: Plain `言う` → Honorific **`おっしゃる`** (others) / Humble **`申す`** (me)\n• **Exist (things) / Copula**: Plain `ある / だ` → Ultra-polite **`ございます / でございます`**.",
              "In Stage 4 (N3) and Stage 5 (N2), we'll expand your keigo into full conference-room fluency—for now, owning this mirror means you have officially mastered **every single core grammar point of JLPT N4!**",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Three-Way N4 Keigo Compass",
            body: "• **Honorific (Others UP)**: `いらっしゃる`, `なさる`, `お〜になる`, `お〜ください`\n• **Humble (Me DOWN)**: `いたします`, `参ります`, `〜と申します` (`失礼いたします`, `よろしくお願いいたします`)\n• **Ultra-Polite (Polish Everything)**: `ございます` (`ある`), `でございます` (`です`)",
          },
        ],
      },
      {
        id: "kyoto-ryokan-n4-finale",
        heading: "Checking Into a Kyoto Ryokan — And Graduating JLPT N4!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step across the cedar threshold of a quiet Kyoto ryokan with Leo and Mika as they celebrate finishing every single lesson of Stage 3 (JLPT N4)—hearing `ございます`, `でございます`, `いたします`, and `申します` flow in warm, authentic hospitality.",
              "Before you slip off your shoes on the ryokan stone entryway, take a second to notice how **`ございます`**, **`でございます`**, and **`いたします`** work together as a three-piece hospitality orchestra! When the innkeeper says **`レオ様でございますね`** ('Mr. Leo, indeed'), **`夜十一時まででございます`** ('Open until 11:00 p.m.'), and **`お部屋へご案内いたします`** ('I will gladly guide you to your room'), she is simultaneously polishing every fact with **`でございます`** and humbly lowering her own service actions with **`いたします`**—wrapping every guest in that unmistakable feeling of Japanese *omotenashi* (wholehearted hospitality).",
              "And look back for one proud moment at everything you have conquered across all **34 lessons of Stage 3 (JLPT N4)**! You moved from basic N5 survival sentences into plain-form friendships, nested clauses (`と思う`, `かどうか`, `という`), relative clauses, potential verbs, directional favors (`てくれる / てもらう / ていただけませんか`), all four conditionals (`と / ば / たら / なら`), volitional plans, transitive/intransitive pairs, phase verbs, precision timing (`ところ / たばかり / までに / 間 / 間に`), certainty and appearance (`はず / そうだ / ようだ / みたいだ / らしい`), passives, causatives, and your first real steps into honorific and humble keigo. Raise a bowl of Kyoto matcha with Leo and Mika—you have officially mastered **JLPT N4**! Take a breath and enjoy how naturally polite **`ございます / でございます`** and humble **`いたします / 参ります / 申します`** now sound in your ears—every innkeeper greeting, department-store announcement, and polite business introduction in Japan just snapped into clear focus, paving a wide, confident bridge straight into **Stage 4 · Real-World Texture (JLPT N3)**!",
            ],
          },
          {
            type: "scene",
            title: "Warm Welcome at the Kyoto Ryokan",
            location: "Traditional Wooden Ryokan · Higashiyama, Kyoto",
            lines: [
              {
                speaker: "Innkeeper",
                jp: "ようこそいらっしゃいました。ご予約のお名前をお伺いしてもよろしいでしょうか。",
                markup:
                  "ようこそいらっしゃいました。ご{予約|よやく}のお{名前|なまえ}をお{伺|うかが}いしてもよろしいでしょうか。",
                en: "Welcome! May I humbly ask the name on your reservation?",
              },
              {
                speaker: "Leo",
                jp: "初めまして、レオと申します。本日、二名で予約いたしました。よろしくお願いいたします！",
                markup:
                  "{初|はじ}めまして、レオと{申|もう}します。{本日|ほんじつ}、{二名|にめい}で{予約|よやく}いたしました。よろしくお{願|ねが}いいたします！",
                en: "Nice to meet you, my name is Leo. I made a reservation for two today. Pleased to be in your care!",
              },
              {
                speaker: "Innkeeper",
                jp: "レオ様でございますね。ありがとうございます。ただいまお部屋へご案内いたします。お荷物は私がお持ちいたしますね。",
                markup:
                  "レオ{様|さま}でございますね。ありがとうございます。ただいまお{部屋|へや}へご{案内|あんない}いたします。お{荷物|にもつ}は{私|わたし}がお{持|も}ちいたしますね。",
                en: "Mr. Leo, indeed. Thank you very much. I will gladly guide you to your room right now. I'll carry your bags for you.",
              },
              {
                speaker: "Mika",
                jp: "ありがとうございます！あ、露天風呂は何時まで利用できますか。",
                markup: "ありがとうございます！あ、{露天風呂|ろてんぶろ}は{何時|なんじ}まで{利用|りよう}できますか。",
                en: "Thank you so much! Oh, until what time can we use the open-air hot spring bath?",
              },
              {
                speaker: "Innkeeper",
                jp: "夜十一時まででございます。お食事は六時半にご用意いたしますので、ごゆっくりお過ごしください。",
                markup:
                  "{夜十一時|よるじゅういちじ}まででございます。お{食事|しょくじ}は{六時半|ろくじはん}にご{用意|ようい}いたしますので、ごゆっくりお{過|す}ごしください。",
                en: "It is open until 11:00 p.m. We will prepare dinner at 6:30, so please relax and enjoy your stay.",
              },
            ],
            punchline:
              "The innkeeper bowed gracefully and slid the shoji door open—revealing a glowing maple garden right outside their tatami veranda.",
          },
          {
            type: "scene",
            title: "Toast on the Tatami Veranda — Onward to JLPT N3!",
            location: "Ryokan Veranda · Overlooking Autumn Maples",
            lines: [
              {
                speaker: "Mika",
                jp: "すごいよ、レオ！さっきの『レオと申します。よろしくお願いいたします』、完全に日本のビジネスマンみたいだったよ！",
                markup:
                  "すごいよ、レオ！さっきの『レオと{申|もう}します。よろしくお{願|ねが}いいたします』、{完全|かんぜん}に{日本|にほん}のビジネスマンみたいだったよ！",
                en: "Amazing, Leo! Your 'My name is Leo, pleased to meet you' just now sounded completely like a Japanese business pro!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！日本に来たばかりのころはコンビニのおにぎりすら読めなかったのに、やっとN4の全レッスンを終えることができたんだね！",
                markup:
                  "ありがとう！{日本|にほん}に{来|き}たばかりのころはコンビニのおにぎりすら{読|よ}めなかったのに、やっとN4の{全|ぜん}レッスンを{終|お}えることができたんだね！",
                en: "Thanks! When I had just arrived in Japan I couldn't even read a convenience-store rice ball, and now I've finally been able to finish every single N4 lesson!",
              },
              {
                speaker: "Mika",
                jp: "本当によく頑張ったね！じゃあ、まずは京都の抹茶で乾杯して、来週からはいよいよN3の世界へ進もう！",
                markup:
                  "{本当|ほんとう}によく{頑張|がんば}ったね！じゃあ、まずは{京都|きょうと}の{抹茶|まっちゃ}で{乾杯|かんぱい}して、{来週|らいしゅう}からはいよいよN3の{世界|せかい}へ{進|すす}もう！",
                en: "You truly worked so hard! First let's toast with Kyoto matcha, and starting next week let's finally step into the world of JLPT N3!",
              },
            ],
            punchline:
              "Two bowls of frothy Kyoto matcha clinked under the red maple leaves—congratulations on completing 100% of Stage 3 (JLPT N4)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "ございます",
        reading: "ございます",
        meaning: "to exist, to have (ultra-polite ある)",
        note: "お手洗いは二階にございます",
      },
      {
        word: "でございます",
        reading: "でございます",
        meaning: "is / am / are (ultra-polite です)",
        note: "こちらがメニューでございます",
      },
      {
        word: "いたします",
        reading: "いたします",
        meaning: "to do (humble する)",
        note: "ご案内いたします, 失礼いたします, よろしくお願いいたします",
      },
      {
        word: "謙譲語 / 丁寧語",
        reading: "けんじょうご / ていねいご",
        meaning: "humble language / polite language",
        note: "Humbling yourself vs. polishing the sentence",
      },
      {
        word: "申します",
        reading: "もうします",
        meaning: "to be called, to say (humble 言う)",
        note: "レオと申します = My name is Leo",
      },
      {
        word: "参ります",
        reading: "まいります",
        meaning: "to go / come (humble 行く / 来る)",
        note: "ただいま参ります = I'll be right there",
      },
      {
        word: "失礼いたします",
        reading: "しつれいいたします",
        meaning: "Excuse me (entering, leaving, ending a call)",
        note: "Polite office essential!",
      },
      {
        word: "ご不明な点",
        reading: "ごふめいなてん",
        meaning: "unclear points, questions",
        note: "ご不明な点はございますか",
      },
      {
        word: "露天風呂",
        reading: "ろてんぶろ",
        meaning: "open-air hot spring bath",
        note: "Iconic Kyoto ryokan highlight",
      },
      {
        word: "乾杯",
        reading: "かんぱい",
        meaning: "Cheers! / Toast!",
        note: "抹茶で乾杯しよう！ = Let's toast with matcha!",
      },
    ],
    miniChecks: [
      {
        id: "l74-check-degozaimasu",
        prompt: "Which phrase is the ultra-polite equivalent of こちらが今日のメニューです ('This is today's menu')?",
        choices: [
          "こちらが今日のメニューにございます。",
          "こちらが今日のメニューでございます。",
          "こちらが今日のメニューいたします。",
          "こちらが今日のメニューいらっしゃいます。",
        ],
        answerIndex: 1,
        explanation: "でございます is the ultra-polite equivalent of です (while ございます replaces あります).",
      },
      {
        id: "l74-check-itashimasu",
        prompt: "You want to humbly tell a visiting client 'I will check right away (確認する).' Which is right?",
        choices: [
          "すぐ確認なさいます。",
          "すぐ確認いたします。",
          "すぐ確認いらっしゃいます。",
          "すぐ確認でございます。",
        ],
        answerIndex: 1,
        explanation: "For YOUR OWN action toward a respected guest, use humble いたします: すぐ確認いたします.",
      },
      {
        id: "l74-check-moushimasu",
        prompt: "How do you humbly introduce your name ('My name is Leo') to a Kyoto ryokan host or business client?",
        choices: ["レオとおっしゃいます。", "レオと申します。", "レオとなさいます。", "レオとございます。"],
        answerIndex: 1,
        explanation: "申します is the humble form of 言う used for your own name: レオと申します.",
      },
      {
        id: "l74-check-gozaimasu-aru",
        prompt: "A hotel clerk tells you 'The elevator is over there.' Which verb replaces あります?",
        choices: [
          "エレベーターはあちらにいたします。",
          "エレベーターはあちらにございます。",
          "エレベーターはあちらになさいます。",
          "エレベーターはあちらに申します。",
        ],
        answerIndex: 1,
        explanation: "ございます is the ultra-polite equivalent of あります for inanimate objects and locations.",
      },
    ],
    takeaway:
      "Congratulations on completing 100% of Stage 3 · Everyday Momentum (JLPT N4)! With ultra-polite ございます / でございます and humble いたします, 参ります, and 申します complementing Lesson 73's honorifics, you now own all 34 JLPT N4 lessons—from plain forms and conditionals to passives, causatives, and first-step keigo—and are ready to step boldly into Stage 4 · Real-World Texture (JLPT N3)—carrying every tool you need to read, travel, work, and build real friendships across Japan with confidence, warmth, and genuine fluency every single day!",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Challenge the full JLPT N4 vocabulary pool",
        reason: "Celebrate graduating Stage 3 with a comprehensive N4 vocabulary session.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Conjugation Practice",
        action: "Review every N4 verb conjugation",
        reason: "Keep potential, volitional, passive, and causative forms razor-sharp for Stage 4 (N3).",
      },
    ],
  },
};
