// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "strong-negatives-mattaku-rokuni": {
    slug: "strong-negatives-mattaku-rokuni",
    hook: {
      setting:
        "Saturday afternoon · Leo's apartment floor, surrounded by twenty-seven wooden boards and one tiny Allen wrench",
      text: "Leo tries to assemble a brand-new flat-pack bookshelf **without properly reading** the manual (**`説明書をろくに読まないで`**)—and forty minutes later, the wobbly shelf refuses to line up **even one tiny bit** (**`ちっとも合わない / 少しも動かない`**)! He groans, 'I don't understand this diagram **at all** (**`全く分からない`**)—there isn't **even a single** screw left (**`一本として残っていない`**), and **nothing** is going right!' Mika steps in with a screwdriver, laughing: 'Hey, **there's nothing** to panic about (**`何も慌てることはないよ`**)!' Unlock JLPT N2's complete negative-emphasis toolkit: **`ちっとも・全く・少しも・何も〜ない`**, **`ろくに〜ない`**, and dramatic **`[Counter] + として〜ない`**!",
    },
    sections: [
      {
        id: "chittomo-mattaku-sukoshimo",
        heading: "1. Total Emphatic Zero: ちっとも・全く・少しも & 何も〜ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In N5, you met `ぜんぜん〜ない`. At JLPT N2, Japanese hands you four sharper, more expressive negative-concord adverbs (`呼応の副詞`) that each carry their own distinct emotional flavor:",
              "• **`ちっとも〜ない`** ('not one bit!'): **conversational and slightly exasperated/complaining**—when you expected progress and got zero! **`薬を飲んだのに、熱がちっとも下がらない`** ('Even though I took medicine, my fever hasn't dropped one bit!'), **`何度教えてもちっとも覚えない`** ('No matter how many times I teach it, he doesn't remember a bit!').\n• **`少しも〜ない`** ('not even a tiny bit'): **cleaner, calmer, and great in both speech and writing**! **`彼の態度は昔と少しも変わっていない`** ('His attitude hasn't changed even a tiny bit since the old days'), **`少しも怖くない`** ('Not scared even a bit!').\n• **`全く〜ない`** (`まったく〜ない` — 'completely not / not at all'): **firm, decisive, and emphatic** (`全く問題ありません` 'Not a problem at all!', `全く意味が分からない` 'I don't understand the meaning at all!'). Bonus: positive `全く` can also mean 'truly / completely' (`全く同じだ` 'completely identical', `全くもう！` 'Good grief!').\n• **`何も〜（こと・必要）はない`** ('there is no need at all to…'): **`何もそんなに謝ることはないよ`** ('There's no need at all to apologize that much!'), **`何も慌てる必要はない`** ('No need to panic at all!').",
            ],
          },
          {
            type: "examples",
            title: "Emphatic Negatives With ちっとも・少しも・全く・何も〜ない",
            items: [
              {
                jp: "毎日水をやっているのに、この観葉植物はちっとも大きくならない。",
                markup:
                  "{毎日|まいにち}{水|みず}をやっているのに、この{観葉植物|かんようしょくぶつ}はちっとも{大|おお}きくならない。",
                en: "Even though I water it every day, this houseplant hasn't grown one single bit.",
                literal: "Every-day water giving-though, this houseplant not-one-bit big-becomes-not.",
              },
              {
                jp: "十年ぶりに会ったのに、ミカさんの明るさは少しも変わっていなかった。",
                markup:
                  "{十年|じゅうねん}ぶりに{会|あ}ったのに、ミカさんの{明|あか}るさは{少|すこ}しも{変|か}わっていなかった。",
                en: "Even though we met for the first time in ten years, Mika's cheerfulness hadn't changed even a tiny bit.",
                literal: "Ten-years-first-time met-though, Mika's brightness little-even changed-had-not.",
              },
              {
                jp: "ちょっとしたミスなんだから、何もそんなに落ち込むことはないよ。",
                markup: "ちょっとしたミスなんだから、{何|なに}もそんなに{落|お}ち{込|こ}むことはないよ。",
                en: "It's just a tiny mistake, so there's no need at all to feel that down about it.",
                literal: "Tiny mistake is-because, nothing that-much feel-down thing-exists-not.",
              },
            ],
          },
        ],
      },
      {
        id: "rokuni-nai-insufficient",
        heading: "2. 'Barely / Not Properly': ろくに〜ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet one of JLPT N2's most wonderfully expressive—and slightly scolding!—adverbs: **`ろくに〜ない`** ('not properly / barely / hardly adequately')! Written with the old kanji `陸に` ('level/proper'), **`ろくに`** ALWAYS pairs with a **negative verb** to complain or lament that someone did something **half-baked or nowhere near properly**:",
              "**`今朝は忙しくて、朝ごはんもろくに食べられなかった`** ('I was so busy this morning I barely got to eat breakfast properly'), **`説明もろくに聞かないで始めちゃダメだよ`** ('You can't start without even listening properly to the instructions!'), **`風邪のせいで、昨夜はろくに眠れなかった`** ('Because of my cold, I could barely sleep properly last night'). Notice that **`ろくに`** ALWAYS carries a **negative or dissatisfied judgment**—never use it for a positive verb!",
            ],
          },
          {
            type: "examples",
            title: "Half-Baked Effort & Insufficient Rest With ろくに〜ない",
            items: [
              {
                jp: "部屋をろくに片付けもしないで、友達を呼んでしまった。",
                markup: "{部屋|へや}をろくに{片付|かたづ}けもしないで、{友達|ともだち}を{呼|よ}んでしまった。",
                en: "I invited my friends over without even tidying up the room properly.",
                literal: "Room properly tidy-even-not-doing, friends invited-regrettably.",
              },
              {
                jp: "試験前は緊張して、ろくに食事ものどを通らなかった。",
                markup:
                  "{試験前|しけんまえ}は{緊張|きんちょう}して、ろくに{食事|しょくじ}ものどを{通|とお}らなかった。",
                en: "Before the exam I was so nervous that I could barely even swallow food properly.",
                literal: "Before-exam nervous-and, properly meal-even throat passed-not.",
              },
            ],
          },
        ],
      },
      {
        id: "counter-toshite-nai",
        heading: "3. Dramatic Zero Exceptions: [Number 1 + Counter] + として〜ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to declare **'NOT EVEN A SINGLE ONE!'** with serious, literary, or dramatic weight, snap **`として〜ない`** onto **`1 + [Counter]`** (`一人として〜ない`, `一日として〜ない`, `一つとして〜ない`, `一冊として〜ない`)!",
              "**`あの日の出来事は、一日として忘れたことはない`** ('Not even a single day has passed where I forgot what happened that day'), **`会場には一人として遅刻した人はいなかった`** ('Not even a single person arrived late to the venue'), **`彼の作品には、一つとして無駄な場面がない`** ('In his work, there isn't even a single wasted scene'). Notice how crisp and elevated **`[1+Counter] + として〜ない`** sounds compared to casual `一つもない`—you will spot it constantly in N2 reading passages and speeches!",
            ],
          },
          {
            type: "examples",
            title: "Zero Exceptions With [Counter] + として〜ない",
            items: [
              {
                jp: "このチームには、一人として手を抜くメンバーはいない。",
                markup: "このチームには、{一人|ひとり}として{手|て}を{抜|ぬ}くメンバーはいない。",
                en: "In this team, there is not even a single member who cuts corners.",
                literal: "This team-in, one-person-as cutting-corners member exists-not.",
              },
              {
                jp: "健司さんが淹れるコーヒーには、一杯として妥協がない。",
                markup: "{健司|けんじ}さんが{淹|い}れるコーヒーには、{一杯|いっぱい}として{妥協|だきょう}がない。",
                en: "In the coffee Kenji-san brews, there isn't even a single cup with any compromise.",
                literal: "Kenji-san brews coffee-in, one-cup-as compromise exists-not.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Register Map for N2 Emphatic Negatives",
            body: "ちっとも〜ない = frustrated/spoken 'not one bit!'. 少しも〜ない = calm/versatile 'not even slightly'. 全く〜ない = firm 'completely not'. ろくに〜ない = 'barely / not properly'. [1+Counter]+として〜ない = formal/dramatic 'not even a single one!'",
          },
        ],
      },
      {
        id: "flatpack-bookshelf-scene",
        heading: "4. Story Time: The Flat-Pack Bookshelf Showdown",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sit cross-legged on Leo's living-room rug surrounded by wooden panels, dowels, and one suspiciously leftover bolt—watching **`ろくに〜ない`**, **`ちっとも〜ない`**, **`全く〜ない`**, **`少しも〜ない`**, **`何も〜ない`**, and **`一つとして〜ない`** rescue his weekend DIY adventure!",
              "Listen closely to how each negative adverb hits its exact emotional chord across both scenes: Mika immediately busts Leo for starting **`説明書をろくに読まないで`** ('without properly reading the manual!'); Leo complains with exasperated **`ちっとも合わない`** and **`全く分からない`**; Mika reassures him warmly with **`何も焦ることはないよ`** ('no need to panic at all!'); and once the bookshelf stands rock-solid, Leo admires it with **`少しもぐらつかない`** ('doesn't wobble even a tiny bit!') and dramatic **`一本として余らなかった`** ('not even a single screw was left over!').",
              "Keep one awesome JLPT N2 reading habit in your pocket before you pick up the Allen wrench: ALL of today's adverbs (`ちっとも`, `少しも`, `ろくに`, `[1+Counter]+として`) are strict **negative-concord partners**—the moment your eyes spot any of them at the start of a long N2 sentence, immediately scan the end for a negative verb (`〜ない`, `〜ません`, `〜ずに`). That single habit eliminates two wrong choices on JLPT N2 grammar questions in under three seconds!",
              "Also notice one super-useful everyday contrast between **`少しも〜ない`** and **`ちっとも〜ない`**: when you want to reassure someone politely in business or formal conversation ('Not a bother at all!' — **`少しも構いません`** / **`全く気にしておりません`**), reach for calm **`少しも`** or crisp **`全く`**. Save **`ちっとも`** for candid, slightly frustrated everyday chats with friends (`ちっとも終わらないよ！` — 'This isn't finishing one bit!'). Together with **`ろくに〜ない`** for half-baked effort, **`何も〜ことはない`** for warm reassurance, and **`一人として〜ない`** for dramatic zero exceptions, your N2 negative emphasis toolkit is 100% ready for real Tokyo life!",
              "Now sit down on the living-room floor beside Leo and Mika, flip Panel B back around the right way, and listen to how effortlessly all six negative emphasis patterns bring this chaotic flat-pack assembly story—and its triumphant zero-leftover-screw finale—to life, giving you total mastery of N2 negative nuance in every conversation and reading passage!",
            ],
          },
          {
            type: "scene",
            title: "Twenty-Seven Boards and Zero Progress",
            location: "Leo's Apartment · Saturday 2:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うーん……四十分も格闘してるのに、この棚の板がちっとも合わないんだよ！図面の意味も全く分からないし……。",
                markup:
                  "うーん……{四十分|よんじゅっぷん}も{格闘|かくとう}してるのに、この{棚|たな}の{板|いた}がちっとも{合|あ}わないんだよ！{図面|ずめん}の{意味|いみ}も{全|まった}く{分|わ}からないし……。",
                en: "Hmm… I've been wrestling with this for forty minutes, yet these shelf boards don't line up one bit! And I don't understand the diagram at all…",
              },
              {
                speaker: "Mika",
                jp: "あはは、ちょっと見せて！……ほらレオ君、説明書をろくに読まないで左右逆につけてるじゃん！",
                markup:
                  "あはは、ちょっと{見|み}せて！……ほらレオ{君|くん}、{説明書|せつめいしょ}をろくに{読|よ}まないで{左右逆|さゆうぎゃく}につけてるじゃん！",
                en: "Ahaha, let me see! …Look Leo, you didn't read the manual properly and attached the left and right sides backwards!",
              },
              {
                speaker: "Leo",
                jp: "うわっ、本当だ！ごめん、せっかく手伝いに来てくれたのに……。",
                markup: "うわっ、{本当|ほんとう}だ！ごめん、せっかく{手伝|てつだ}いに{来|き}てくれたのに……。",
                en: "Whoa, you're right! Sorry, even though you came all this way to help…",
              },
              {
                speaker: "Mika",
                jp: "いいっていいって！何もそんなに謝ることはないよ。最初から順番どおりにやり直せば十五分で終わるから！",
                markup:
                  "いいっていいって！{何|なに}もそんなに{謝|あやま}ることはないよ。{最初|さいしょ}から{順番|じゅんばん}どおりにやり{直|なお}せば{十五分|じゅうごふん}で{終|お}わるから！",
                en: "No worries at all! There's no need to apologize that much. If we redo it in order from the start, it'll be done in fifteen minutes!",
              },
            ],
            punchline: "Sure enough, flipping Panel B around made every single wooden dowel snap right into place.",
          },
          {
            type: "scene",
            title: "Rock-Solid & Zero Leftover Screws",
            location: "Leo's Apartment · 2:35 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "おおっ、完成！押しても少しもぐらつかないよ！しかもネジが一本として余らなかった！",
                markup:
                  "おおっ、{完成|かんせい}！{押|お}しても{少|すこ}しもぐらつかないよ！しかもネジが{一本|いっぽん}として{余|あま}らなかった！",
                en: "Whoa, finished! Even when I push it, it doesn't wobble even a tiny bit! Plus not even a single screw was left over!",
              },
              {
                speaker: "Mika",
                jp: "完璧！これならレオ君の積読マンガも全部きれいに収まるね。あ、今日はお昼もろくに食べてないからお腹ペコペコだよ〜！",
                markup:
                  "{完璧|かんぺき}！これならレオ{君|くん}の{積読|つんどく}マンガも{全部|ぜんぶ}きれいに{収|おさ}まるね。あ、{今日|きょう}はお{昼|ひる}もろくに{食|た}べてないからお{腹|なか}ペコペコだよ〜！",
                en: "Flawless! Now all your unread manga will fit neatly inside. Oh, I barely ate lunch properly today so I'm starving!",
              },
              {
                speaker: "Leo",
                jp: "よし、お礼に駅前で美味しいパスタをごちそうするよ！",
                markup: "よし、お{礼|れい}に{駅前|えきまえ}で{美味|おい}しいパスタをごちそうするよ！",
                en: "Alright, as a thank-you, let me treat you to delicious pasta by the station!",
              },
            ],
            punchline:
              "Every single manga volume found a neat new shelf—and Leo vowed to read page 1 of every manual first.",
          },
          {
            type: "pitfall",
            title: "Never Pair ろくに or ちっとも With a Positive Verb!",
            wrong: {
              jp: "昨日はろくに寝たので元気だ。／ 試験がちっとも簡単だった。",
              markup:
                "{昨日|きのう}はろくに{寝|ね}たので{元気|げんき}だ。／ {試験|しけん}がちっとも{簡単|かんたん}だった。",
              literal: "Both ろくに and ちっとも strictly require NEGATIVE endings!",
            },
            right: {
              jp: "昨日はろくに寝られなかったので眠い。／ 試験がちっとも簡単じゃなかった。",
              markup:
                "{昨日|きのう}はろくに{寝|ね}られなかったので{眠|ねむ}い。／ {試験|しけん}がちっとも{簡単|かんたん}じゃなかった。",
              en: "I could barely sleep properly yesterday so I'm sleepy. / The exam wasn't easy one bit.",
            },
            explanation:
              "ちっとも, 少しも, and ろくに ALWAYS require a negative predicate (〜ない / 〜なかった / 〜ずに).",
          },
          {
            type: "pitfall",
            title: "Always Use the Number '1' With [Counter] + として〜ない!",
            wrong: {
              jp: "会議には五人として来なかった。",
              markup: "{会議|かいぎ}には{五人|ごにん}として{来|こ}なかった。",
              literal:
                "[Counter] + として〜ない only uses '1' (一人として, 一日として, 一つとして) to mean 'not even ONE!'",
            },
            right: {
              jp: "会議には一人として遅れた人はいなかった。",
              markup: "{会議|かいぎ}には{一人|ひとり}として{遅|おく}れた{人|ひと}はいなかった。",
              en: "Not even a single person was late to the meeting.",
            },
            explanation:
              "To express zero exceptions ('not even one!'), pair the number 1 + counter with として〜ない (一人として, 一つとして, 一日として).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "ちっとも〜ない",
        reading: "ちっとも〜ない",
        meaning: "not one bit (conversational/exasperated)",
        note: "熱がちっとも下がらない",
      },
      {
        word: "少しも〜ない",
        reading: "すこしも〜ない",
        meaning: "not even a tiny bit (clean/versatile)",
        note: "少しも変わっていない",
      },
      {
        word: "全く〜ない",
        reading: "まったく〜ない",
        meaning: "not at all / completely not",
        note: "全く問題ありません",
      },
      {
        word: "何も〜ことはない",
        reading: "なにも〜ことはない",
        meaning: "there is no need at all to ~",
        note: "何もそんなに謝ることはない",
      },
      {
        word: "ろくに〜ない",
        reading: "ろくに〜ない",
        meaning: "not properly / barely / hardly adequately",
        note: "ろくに読まないで, ろくに眠れない",
      },
      {
        word: "［１＋助数詞］として〜ない",
        reading: "として〜ない",
        meaning: "not even a single [item/person/day]",
        note: "一人として〜ない, 一日として〜ない",
      },
      { word: "図面", reading: "ずめん", meaning: "diagram / blueprint / assembly drawing", note: "図面の意味" },
      { word: "妥協", reading: "だきょう", meaning: "compromise", note: "妥協がない = zero compromise" },
      { word: "ぐらつく", reading: "ぐらつく", meaning: "to wobble / be unsteady", note: "少しもぐらつかない" },
    ],
    miniChecks: [
      {
        id: "n2-l121-q1",
        prompt: "Choose the adverb for 'barely / without properly': 「忙しすぎて、今週は（　　）休めていない。」",
        choices: ["ろくに", "ぜひ", "おそらく", "まるで"],
        answerIndex: 0,
        explanation:
          "ろくに〜ない expresses that something was barely done or not done adequately ('haven't been able to rest properly').",
      },
      {
        id: "n2-l121-q2",
        prompt: "Complete the zero-exception statement: 「母の作った料理を、一日（　　）忘れたことはない。」",
        choices: ["として", "について", "にとって", "を通じて"],
        answerIndex: 0,
        explanation: "[1 + Counter] + として〜ない expresses 'not even a single day!'",
      },
      {
        id: "n2-l121-q3",
        prompt: "Fill the blank: 「ただの勘違いなんだから、（　　）そんなに気にすることはないよ。」",
        choices: ["何も", "ろくに", "一人として", "わざと"],
        answerIndex: 0,
        explanation: "何も〜ことはない softens worries ('there's no need at all to worry that much!').",
      },
      {
        id: "n2-l121-q4",
        prompt: "Which sentence is grammatically INCORRECT?",
        choices: [
          "何度練習しても、ちっとも上達しない。",
          "彼の優しさは昔と少しも変わっていない。",
          "昨日はろくに勉強したので、テストは満点だった。",
          "会場には一人として騒ぐ人はいなかった。",
        ],
        answerIndex: 2,
        explanation: "ろくに ALWAYS requires a negative ending—pairing it with positive 勉強した is ungrammatical!",
      },
    ],
    takeaway:
      "Sharpen N2 negative emphasis with precision: ちっとも〜ない (exasperated 'not one bit'), 少しも〜ない (calm 'not even slightly'), 全く〜ない (firm 'not at all'), 何も〜ことはない ('no need at all'), ろくに〜ない ('barely/not properly'), and [1+Counter]+として〜ない ('not even a single one!').",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 negative-concord adverbs",
        reason: "Fast recognition of ちっとも, 少しも, 全く, and ろくに boosts N2 reading and listening speed.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect negative-concord sentences",
        reason: "See how negative adverbs link across long clauses to their negative endings.",
      },
    ],
  },

  "merely-and-far-from-dokoroka": {
    slug: "merely-and-far-from-dokoroka",
    hook: {
      setting: "Monday afternoon · Office coffee break right in the middle of a massive launch crunch",
      text: "A visiting partner compliments Leo as a 'Japanese language genius,' and Leo quickly waves both hands in modest panic: 'No, no—I'm **merely** a learner (**`まだ学習者に過ぎません`**), and my knowledge is **nothing more than** the basics (**`基礎でしかない`**)!' Moments later, Sato-san jokes about taking a beach vacation this week, and Leo laughs: '**Far from** going on vacation (**`旅行どころか`**), I don't even have time to do laundry—right now is **definitely no time for** relaxing (**`休んでいるどころではない`**)!' Five razor-sharp JLPT N2 patterns for minimizing claims (**`に過ぎない・でしかない・のみ`**) and dramatic contrast (**`どころか・どころではない`**)!",
    },
    sections: [
      {
        id: "nisuginai-deshikanai-nomi",
        heading: "1. Dialing Things Down: 〜に過ぎない, 〜でしかない & Formal 〜のみ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In N5 you said 'only' with `だけ`. At JLPT N2, essays, presentations, and modest professionals use three sleek, sharper tools to say **'merely / nothing more than / no more than'**:",
              "• **`〜に過ぎない`** (`にすぎない` — 'merely / no more than ~'): attaches to **plain verbs, い-adjectives, な-adjectives (drop `だ`), and nouns**! **`これはまだ個人的な意見に過ぎない`** ('This is merely a personal opinion'), **`名前を知っているに過ぎない`** ('I merely know their name—nothing more'). Often paired with **`ただ`** or **`ほんの`** (`ただのうわさに過ぎない` — 'it's merely a rumor').\n• **`N + でしかない`** ('is nothing more than [noun]'): slightly more emphatic and evaluative than `に過ぎない`—often stressing that something shouldn't be overestimated (`テストの点数は目安でしかない` — 'Test scores are nothing more than a rough benchmark').\n• **`N / V(plain) + のみ`** ('only / solely'): the **crisp, formal written twin of `だけ`**! You see **`のみ`** on signs, rules, and academic writing everywhere: **`関係者のみ入場可能`** ('Authorized personnel only'), **`現金のみのお取り扱い`** ('Cash only'), **`残るは最終確認のみだ`** ('All that remains is the final check').",
            ],
          },
          {
            type: "examples",
            title: "Minimizing Claims With 〜に過ぎない・〜でしかない・〜のみ",
            items: [
              {
                jp: "今回の調査は、全体のほんの一部に過ぎない。",
                markup: "{今回|こんかい}の{調査|ちょうさ}は、{全体|ぜんたい}のほんの{一部|いちぶ}に{過|す}ぎない。",
                en: "This survey is merely a tiny fraction of the whole.",
                literal: "This-time-of survey, whole-of mere part-to exceeds-not.",
              },
              {
                jp: "それはまだ仮説でしかなく、十分な証拠があるわけではない。",
                markup: "それはまだ{仮説|かせつ}でしかなく、{十分|じゅうぶん}な{証拠|しょうこ}があるわけではない。",
                en: "That is nothing more than a hypothesis so far, and it doesn't mean there is sufficient evidence.",
                literal: "That still hypothesis-only-is-and, sufficient evidence exists-not-necessarily.",
              },
              {
                jp: "こちらの割引クーポンは、平日のランチタイムのみご利用いただけます。",
                markup:
                  "こちらの{割引|わりびき}クーポンは、{平日|へいじつ}のランチタイムのみご{利用|りよう}いただけます。",
                en: "This discount coupon may be used solely during weekday lunchtime.",
                literal: "This discount-coupon, weekday lunchtime-only humbly-use-can.",
              },
            ],
          },
        ],
      },
      {
        id: "dokoroka-dramatic-contrast",
        heading: "2. 'Far From A, Actually B!': 〜どころか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now swing to the opposite extreme! **`AどころかB`** ('far from A—in fact, B!') shatters Expectation A and replaces it with a **dramatically different reality B**—either **way worse** OR **way better**!",
              "• **Way worse than A**: **`貯金が増えるどころか、今月は赤字になってしまった`** ('Far from my savings growing, this month I went into the red!'), **`漢字どころか、ひらがなもまだ読めない`** ('Far from kanji, I can't even read hiragana yet!').\n• **Way better than A**: **`彼女は日本語が話せるどころか、小説まで書けるんだって！`** ('Far from just speaking Japanese, I heard she can even write novels!'), **`雨が止むどころか、晴れ間まで見えてきた`** ('Far from just stopping, patches of blue sky even came out!').",
              "Attachment is super clean: **plain verbs, い-adjectives, な-adjectives (`+ な` or bare), and nouns (no `の`!)** + **`どころか`**!",
            ],
          },
          {
            type: "examples",
            title: "Shattering Expectations With 〜どころか",
            items: [
              {
                jp: "昨日は暑かったどころか、夕方からはコートが必要なほど冷え込んだ。",
                markup:
                  "{昨日|きのう}は{暑|あつ}かったどころか、{夕方|ゆうがた}からはコートが{必要|ひつよう}なほど{冷|ひ}え{込|こ}んだ。",
                en: "Far from being hot yesterday, from evening onward it got so chilly you needed a coat.",
                literal: "Yesterday hot-was far-from, evening-from coat needed-extent chilled-down.",
              },
              {
                jp: "新しいカフェは空いているどころか、開店の三十分前から大行列だった。",
                markup:
                  "{新|あたら}しいカフェは{空|す}いているどころか、{開店|かいてん}の{三十分前|さんじゅっぷんまえ}から{大行列|だいぎょうれつ}だった。",
                en: "Far from being empty, the new café had a massive line starting thirty minutes before opening.",
                literal: "New café empty-is far-from, opening 30-minutes-before-from huge-line-was.",
              },
            ],
          },
        ],
      },
      {
        id: "dokorodewanai-no-time-for",
        heading: "3. 'No Time / Place / Situation For…': 〜どころではない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Close cousin to `どころか`, **`N / V(dictionary / ている) + どころではない`** (spoken: **`どころじゃない`**) means **'I'm in NO situation / mood / condition for X right now!'**—because something far more urgent, stressful, or overwhelming is happening!",
              "**`締め切り前日で、昼ごはんを食べているどころではない`** ('It's the day before the deadline—this is no time for eating lunch!'), **`高熱が出て、旅行どころではなくなってしまった`** ('I came down with a high fever, so a trip is completely out of the question now!'), **`財布を落として、映画どころじゃないよ！`** ('I dropped my wallet—I'm in no mood for a movie!').",
            ],
          },
          {
            type: "examples",
            title: "Out of the Question With 〜どころではない",
            items: [
              {
                jp: "部屋が散らかりすぎて、お客さんを呼ぶどころではない。",
                markup: "{部屋|へや}が{散|ち}らかりすぎて、お{客|きゃく}さんを{呼|よ}ぶどころではない。",
                en: "My room is way too messy—inviting guests over is completely out of the question.",
                literal: "Room too-messy-and, guests invite situation-is-not.",
              },
              {
                jp: "台風が直撃しそうなので、ピクニックどころではなくなった。",
                markup: "{台風|たいふう}が{直撃|ちょくげき}しそうなので、ピクニックどころではなくなった。",
                en: "Because a typhoon looks set to make a direct hit, a picnic is completely out of the question now.",
                literal: "Typhoon direct-hit-seems-so, picnic situation-not-became.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "どころか vs. どころではない in One Second",
            body: "AどころかB = compares A with shocking reality B ('far from A, actually B!'). Aどころではない = ends the clause to say 'this is NO time/mood for A right now!'",
          },
        ],
      },
      {
        id: "launch-crunch-scene",
        heading: "4. Story Time: Humble Modesty & The Launch-Week Crunch",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Drop by Leo's desk during launch week as a visiting client showers him with praise and Sato-san pitches an impossible beach getaway—putting **`に過ぎない`**, **`でしかない`**, **`のみ`**, **`どころか`**, and **`どころではない`** through a hilarious workplace workout!",
              "Listen closely to how naturally these five patterns balance modesty and comic drama: Leo politely downplays his skills with **`まだまだ学習者に過ぎません`** and **`ほんの入り口でしかない`**; the office break-room sign uses crisp formal **`社員のみ利用可`**; Sato-san's vacation daydream runs straight into Leo's **`旅行どころか`** and **`休んでいるどころじゃない`**; and Mika finishes with a positive **`どころか`** surprise ('far from struggling, you're even helping new hires now!')!",
              "Keep one extra JLPT N2 exam insight handy as you read: notice how **`〜に過ぎない`** and **`〜でしかない`** both minimize a claim, yet **`〜に過ぎない`** works smoothly after **verbs, adjectives, AND nouns** (`知っているに過ぎない`, `噂に過ぎない`), whereas **`〜でしかない`** attaches primarily to **nouns** (`ただの言い訳でしかない` — 'it's nothing more than an excuse!'). Meanwhile, **`〜のみならず`** ('not only ~' — the formal twin of `だけでなく`) is a bonus N2 cousin built right on **`のみ`** that you'll recognize effortlessly now!",
              "Watch one more subtle distinction between **`〜どころか`** and **`〜どころではない`** so you never hesitate on an exam or in conversation: **`AどころかB`** always needs **two contrasting halves**—it knocks down expectation A and immediately replaces it with surprising reality B (`休むどころか、休日まで働いている`). By contrast, **`Aどころではない`** sits right at the **end of the sentence** to declare that A is completely off the table right now (`今は旅行どころではない`). Now join Leo in the office lobby and break room to hear all five shine!",
              "Whether you're politely deflecting praise from a client (`学習者に過ぎません`), reading a crisp facility sign (`関係者のみ`), shattering an understatement (`初心者どころかプロだ`), or laughing off a beach invitation during launch week (`遊ぶどころじゃない`), these five N2 patterns give your Japanese razor-sharp precision and natural comedic timing—making both formal presentations and casual office banter feel completely effortless from start to finish in every situation, from Tokyo boardrooms to neighborhood coffee breaks, lunch counters, and everyday conversations with coworkers, mentors, clients, and friends!",
            ],
          },
          {
            type: "scene",
            title: "Modest Deflection in the Hallway",
            location: "Office Lobby · Monday 1:15 p.m.",
            lines: [
              {
                speaker: "Ms. Hayashi",
                jp: "レオさん、先ほどの発表は本当に見事でした！もう日本語は完璧ですね。",
                markup:
                  "レオさん、{先|さき}ほどの{発表|はっぴょう}は{本当|ほんとう}に{見事|みごと}でした！もう{日本語|にほんご}は{完璧|かんぺき}ですね。",
                en: "Leo, your presentation earlier was truly splendid! Your Japanese is already flawless.",
              },
              {
                speaker: "Leo",
                jp: "とんでもございません！僕はまだ一人の学習者に過ぎませんし、話せるのもほんの日常と業務の基本でしかないんです。",
                markup:
                  "とんでもございません！{僕|ぼく}はまだ{一人|ひとり}の{学習者|がくしゅうしゃ}に{過|す}ぎませんし、{話|はな}せるのもほんの{日常|にちじょう}と{業務|ぎょうむ}の{基本|きほん}でしかないんです。",
                en: "Not at all! I am merely a single learner, and what I can speak is nothing more than everyday and workplace basics.",
              },
              {
                speaker: "Ms. Hayashi",
                jp: "ご謙遜を！そんなふうに丁寧に受け答えできる時点で、初心者どころか立派なプロフェッショナルですよ。",
                markup:
                  "ご{謙遜|けんそん}を！そんなふうに{丁寧|ていねい}に{受|う}け{答|こた}えできる{時点|じてん}で、{初心者|しょしんしゃ}どころか{立派|りっぱ}なプロフェッショナルですよ。",
                en: "How modest! The moment you can respond that courteously, far from a beginner, you're a full-fledged professional!",
              },
            ],
            punchline: "Leo bowed deeply—secretly beaming all the way back to the seventh floor.",
          },
          {
            type: "scene",
            title: "No Time for a Beach Vacation",
            location: "7th Floor Break Room · 3:30 p.m.",
            lines: [
              {
                speaker: "Sato-san",
                jp: "ねえレオ君、今週末あたり海へ日帰り旅行でも行かない？あ、この冷蔵庫のアイスは『開発部のみ利用可』って書いてあるね。",
                markup:
                  "ねえレオ{君|くん}、{今週末|こんしゅうまつ}あたり{海|うみ}へ{日帰|ひがえ}り{旅行|りょこう}でも{行|い}かない？あ、この{冷蔵庫|れいぞうこ}のアイスは『{開発部|かいはつぶ}のみ{利用可|りようか}』って{書|か}いてあるね。",
                en: "Hey Leo, want to take a day trip to the beach around this weekend? Oh, the ice cream in this fridge says 'For Development Department use only.'",
              },
              {
                speaker: "Leo",
                jp: "佐藤さん、来週月曜が本番公開ですよ！旅行どころか、今週は洗濯する時間すら怪しいんです。今は海で遊ぶどころじゃないですよ！",
                markup:
                  "{佐藤|さとう}さん、{来週月曜|らいしゅうげつよう}が{本番公開|ほんばんこうかい}ですよ！{旅行|りょこう}どころか、{今週|こんしゅう}は{洗濯|せんたく}する{時間|じかん}すら{怪|あや}しいんです。{今|いま}は{海|うみ}で{遊|あそ}ぶどころじゃないですよ！",
                en: "Sato-san, next Monday is the production launch! Far from traveling, this week even finding time to do laundry is questionable. Right now is no time for hanging out at the beach!",
              },
              {
                speaker: "Sato-san",
                jp: "あはは、ごめんごめん！じゃあ公開が終わった再来週、ご褒美に行こう！残るは最終テストのみだ、頑張ろう！",
                markup:
                  "あはは、ごめんごめん！じゃあ{公開|こうかい}が{終|お}わった{再来週|さらいしゅう}、ご{褒美|ほうび}に{行|い}こう！{残|のこ}るは{最終|さいしゅう}テストのみだ、{頑張|がんば}ろう！",
                en: "Ahaha, sorry, sorry! Then let's go as a reward the week after next once launch is over! All that remains is final testing—let's do this!",
              },
            ],
            punchline:
              "They traded beach plans for two fresh espressos and crushed the final test checklist by Friday.",
          },
          {
            type: "pitfall",
            title: "Don't Put の Between a Noun and どころか / どころではない!",
            wrong: {
              jp: "病気で仕事のどころではない。／ 漢字のどころか、かなも読めない。",
              markup:
                "{病気|びょうき}で{仕事|しごと}のどころではない。／ {漢字|かんじ}のどころか、かなも{読|よ}めない。",
              literal: "Nouns snap DIRECTLY onto どころか and どころではない with NO の!",
            },
            right: {
              jp: "病気で仕事どころではない。／ 漢字どころか、かなも読めない。",
              markup: "{病気|びょうき}で{仕事|しごと}どころではない。／ {漢字|かんじ}どころか、かなも{読|よ}めない。",
              en: "I'm sick so work is out of the question. / Far from kanji, I can't even read kana.",
            },
            explanation:
              "Drop の cleanly after nouns before both どころか and どころではない (仕事どころではない, 旅行どころか).",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜に過ぎない When Praising Something as Huge or Amazing!",
            wrong: {
              jp: "このコンサートには五万人も集まったに過ぎない！",
              markup: "このコンサートには{五万人|ごまんにん}も{集|あつ}まったに{過|す}ぎない！",
              literal: "に過ぎない minimizes/downplays—it clashes with celebratory も ('as many as 50,000!')!",
            },
            right: {
              jp: "この小さなイベントの参加者は、まだ二十人に過ぎない。",
              markup: "この{小|ちい}さなイベントの{参加者|さんかしゃ}は、まだ{二十人|にじゅうにん}に{過|す}ぎない。",
              en: "The participants in this small event are still no more than twenty people.",
            },
            explanation:
              "〜に過ぎない and 〜でしかない always frame something as modest, small, or limited—never use them to boast!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に過ぎない",
        reading: "〜にすぎない",
        meaning: "merely ~ / no more than ~",
        note: "噂に過ぎない, 一部に過ぎない",
      },
      {
        word: "〜でしかない",
        reading: "〜でしかない",
        meaning: "is nothing more than ~ (emphatic minimizing)",
        note: "N + でしかない; 仮説でしかない",
      },
      {
        word: "〜のみ",
        reading: "〜のみ",
        meaning: "only / solely (formal written twin of だけ)",
        note: "関係者のみ, 平日のみ",
      },
      {
        word: "〜どころか",
        reading: "〜どころか",
        meaning: "far from A, actually B!",
        note: "Works for both way worse AND way better!",
      },
      {
        word: "〜どころではない",
        reading: "〜どころではない",
        meaning: "no time/mood/condition for ~ right now",
        note: "旅行どころではない, 遊ぶどころじゃない",
      },
      { word: "仮説", reading: "かせつ", meaning: "hypothesis / working theory", note: "仮説でしかない" },
      { word: "目安", reading: "めやす", meaning: "rough guide / benchmark / yardstick", note: "点数は目安でしかない" },
      {
        word: "直撃する",
        reading: "ちょくげきする",
        meaning: "to make a direct hit (typhoon, shock)",
        note: "台風が直撃する",
      },
      {
        word: "受け答え",
        reading: "うけこたえ",
        meaning: "responding / answering in conversation",
        note: "丁寧な受け答え",
      },
    ],
    miniChecks: [
      {
        id: "n2-l122-q1",
        prompt: "Choose the dramatic contrast marker: 「そのレストランは高い（　　）、むしろ安くて驚いた！」",
        choices: ["どころか", "どころではない", "に過ぎない", "のみ"],
        answerIndex: 0,
        explanation:
          "AどころかB ('far from being expensive, it was actually cheap!') shatters expectation A with reality B.",
      },
      {
        id: "n2-l122-q2",
        prompt: "Fill the blank: 「締め切りが迫っていて、今はコーヒーをゆっくり飲んでいる（　　）。」",
        choices: ["どころではない", "どころか", "に過ぎない", "でしかない"],
        answerIndex: 0,
        explanation: "Being in no situation/time for relaxing uses 〜どころではない.",
      },
      {
        id: "n2-l122-q3",
        prompt: "Complete the formal notice: 「この駐車場は、当店をご利用のお客様（　　）ご利用いただけます。」",
        choices: ["のみ", "どころか", "ろくに", "ちっとも"],
        answerIndex: 0,
        explanation: "Formal signage 'for customers of our shop ONLY' uses 〜のみ.",
      },
      {
        id: "n2-l122-q4",
        prompt: "What does 「それはまだ計画段階に過ぎない」 mean?",
        choices: [
          "It is far beyond the planning stage.",
          "It is merely still in the planning stage.",
          "It is no time for planning.",
          "It was never planned at all.",
        ],
        answerIndex: 1,
        explanation: "N + に過ぎない means 'is merely / is no more than ~.'",
      },
    ],
    takeaway:
      "Master N2 scale and contrast: dial claims down modestly with 〜に過ぎない, 〜でしかない, and formal 〜のみ; shatter expectations with AどころかB; and declare something totally out of the question with 〜どころではない.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 formal signage & essay terms",
        reason: "Reinforce 仮説, 目安, 直撃, and 受け答え.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare どころか vs. どころではない",
        reason: "Inspect how nouns and clauses attach directly without の.",
      },
    ],
  },

  "mono-family-part-1": {
    slug: "mono-family-part-1",
    hook: {
      setting: "Thursday late evening · Quiet closing hour at Kissaten Kohaku, steam rising from two siphon bulbs",
      text: "Wait until you see how much Japanese wisdom lives inside one humble two-syllable word: **`もの`** (`物` / 'thing')! Over late-night siphon coffee, Kenji-san glances at the wall clock and sighs warmly, 'Time really **flies, doesn't it**!' (**`月日が経つのは早いものだ`**), then gently reminds Leo, 'You **shouldn't** make light of small promises' (**`小さな約束を軽く見るものではない`**). Leo nods, admiring that Kenji-san's words have **something truly moving** about them (**`心に響くものがある`**)—then sheepishly admits he came late **because, well**, he missed his transfer (**`乗り換えに失敗したものだから`**). Welcome to **The `もの` Family Part 1**!",
    },
    sections: [
      {
        id: "monoda-vs-monodewanai",
        heading: "1. Timeless Wisdom & Deep Feeling (〜ものだ) vs. Moral 'Shouldn't' (〜ものではない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in N3, `Vた + ものだ` recalled nostalgic past habits (`よく通ったものだ`). At JLPT N2, **non-past `〜ものだ`** unlocks **three deeply human uses**:",
              "1. **General truth / how life naturally works**: **`人間は誰でも失敗するものだ`** ('Everyone makes mistakes—that's just human nature'), **`親はいつでも子どもを心配するものだ`** ('Parents naturally always worry about their children').\n2. **Warm exclamation / sigh of admiration**: **`一年が経つのは本当に早いものですね`** ('How fast a year flies, doesn't it!'), **`子どもが成長するのは嬉しいものだ`** ('How joyful it is to watch a child grow!').\n3. **Moral advice ('one should…') & its strong negative twin `〜ものではない` ('one shouldn't…')**: **`困ったときは助け合うものだ`** ('People ought to help one another when in trouble'), **`人の悪口を言うものではない`** ('You shouldn't speak ill of others!'), **`年上の人にそんな口をきくものではない`** ('One shouldn't talk to elders like that!').",
              "Notice the warm parental/mentor tone of **`〜ものではない`**: it appeals to **common sense and decency**, not cold legal fines—which is why Kenji-san and elders use it so gracefully!",
            ],
          },
          {
            type: "examples",
            title: "Life Wisdom (〜ものだ) & Common-Sense 'Shouldn't' (〜ものではない)",
            items: [
              {
                jp: "どんなに親しい仲でも、礼儀を忘れてはいけないものだ。",
                markup: "どんなに{親|した}しい{仲|なか}でも、{礼儀|れいぎ}を{忘|わす}れてはいけないものだ。",
                en: "No matter how close a relationship is, one really must never forget courtesy.",
                literal: "No-matter-how close relationship-even, courtesy forget-must-not thing-is.",
              },
              {
                jp: "どんなに怒っていても、相手を傷つけるような言葉を言うものではない。",
                markup:
                  "どんなに{怒|おこ}っていても、{相手|あいて}を{傷|きず}つけるような{言葉|ことば}を{言|い}うものではない。",
                en: "No matter how angry you are, you shouldn't say words that hurt the other person.",
                literal: "No-matter-how angry-are-even, other-person hurting-like words say thing-is-not.",
              },
            ],
          },
        ],
      },
      {
        id: "monogaaru-deep-impression",
        heading: "2. 'There Is Something Truly… About It': 〜ものがある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an artwork, performance, story, or person leaves a **deep, indescribable impression** on you, Japanese uses the wonderfully refined N2 phrase **`〜ものがある`** ('there is something truly [adj/verb] about it!')!",
              "**`彼の言葉には、どこか心に響くものがある`** ('There is something deeply moving about his words'), **`その古い町並みには、現代にはない美しいものがある`** ('That old townscape has a beauty that doesn't exist in the modern world'), **`毎日努力を続ける彼女の姿には、尊敬させるものがある`** ('There is something truly admirable about watching her keep working hard every day'). It attaches smoothly to **plain verbs, い-adjectives, and な-adjectives (`+ な`)**—giving book reviews, essays, and heartfelt compliments genuine literary elegance!",
            ],
          },
          {
            type: "examples",
            title: "Expressing Deep Impressions With 〜ものがある",
            items: [
              {
                jp: "何十年も使い込まれた道具には、新品にはない味わい深いものがある。",
                markup:
                  "{何十年|なんじゅうねん}も{使|つか}い{込|こ}まれた{道具|どうぐ}には、{新品|しんぴん}にはない{味|あじ}わい{深|ぶか}いものがある。",
                en: "Tools used thoroughly for decades have a deep charm that brand-new ones lack.",
                literal:
                  "Many-decades-even used-deeply tools-in, brand-new-in-not-existing tasteful-deep thing-exists.",
              },
              {
                jp: "あの映画のラストシーンには、何度見ても胸を打つものがある。",
                markup: "あの{映画|えいが}のラストシーンには、{何度|なんど}{見|み}ても{胸|むね}を{打|う}つものがある。",
                en: "There is something truly heart-stirring about the final scene of that movie no matter how many times I watch it.",
                literal: "That movie's last-scene-in, how-many-times watch-even chest-striking thing-exists.",
              },
            ],
          },
        ],
      },
      {
        id: "mono-monodakara-excuses",
        heading: "3. Soft Excuses & Justifications: Casual 〜もの / もん & Polite 〜ものだから",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet **`もの`**'s delightfully human everyday side—making a **gentle, slightly apologetic or playful excuse**!",
              "• **Polite / Everyday Excuse: `〜ものだから / 〜ものですから`** ('because, you see… [it couldn't be helped!]'): **`道が思ったより混んでいたものですから、遅れてしまいました`** ('Because the roads were more crowded than I expected, I ended up late…'), **`急な雨だったものだから、傘を持っていなくて…`** ('Because it was sudden rain, I didn't have an umbrella…'). Notice: NEVER use `ものだから` for commands or invitations (`寒いものだから、窓を閉めてください` is ungrammatical—it only explains an *unintended or unavoidable* outcome!).\n• **Playful Spoken `〜もの / 〜もん`**: placed right at the **end of a sentence** in casual speech (`だって美味しいんだもん！` — 'Well, *because* it's delicious!!', `知らなかったんだもの` — 'Well, I didn't know!'). Cute, warm, and heard constantly in daily life and anime!",
            ],
          },
          {
            type: "examples",
            title: "Soft Excuses With 〜ものだから & 〜もん",
            items: [
              {
                jp: "初めて伺う場所だったものですから、少し道に迷ってしまいました。",
                markup:
                  "{初|はじ}めて{伺|うかが}う{場所|ばしょ}だったものですから、{少|すこ}し{道|みち}に{迷|まよ}ってしまいました。",
                en: "Because it was my first time visiting this place, I ended up getting a little lost.",
                literal: "First-time humbly-visit place was-because-you-see, a-little way-on got-lost.",
              },
              {
                jp: "だって、限定メニューって書いてあったら頼みたくなるんだもん！",
                markup: "だって、{限定|げんてい}メニューって{書|か}いてあったら{頼|たの}みたくなるんだもん！",
                en: "Well, when it says 'limited-time menu,' of course you want to order it!",
                literal: "Because, limited-menu written-is-if want-to-order-becomes-you-know!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Four もの Patterns in Part 1",
            body: "〜ものだ = general truth / sigh of emotion. 〜ものではない = moral 'one shouldn't'. 〜ものがある = 'there is something truly [adj/V] about it'. 〜ものだから / 〜もん = soft, unavoidable excuse!",
          },
        ],
      },
      {
        id: "late-night-kohaku-wisdom-scene",
        heading: "4. Story Time: Closing-Hour Wisdom at Kissaten Kohaku",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step inside Kissaten Kohaku right before closing time as Leo hurries in with an apology (`ものだから`), Mika defends her late-night pudding order (`もん`), and Kenji-san shares timeless coffee-shop wisdom (`ものだ`, `ものではない`, and `ものがある`)!",
              "Listen closely to how naturally one single word—**`もの`**—glides across four completely different moods in just two minutes of conversation: Leo softens his late arrival with polite **`乗り換えに失敗したものですから`**; Kenji-san sighs warmly with **`一年が経つのは早いものだね`** and advises gently with **`焦って結論を出すものではない`**; Leo admires Kenji-san's words with **`心に響くものがあります`**; and Mika wraps up the night with playful **`美味しいんだもん！`**.",
              "Keep one key JLPT N2 exam trap in mind before you take a seat at the counter: **`〜ものだから`** ALWAYS explains a **real, unintended, or unavoidable past/current reason** (often paired with `〜てしまった`), so you will NEVER see an imperative, request, or intentional plan (`〜しよう`, `〜てください`) in the second half! Spot that rule and you'll separate `ものだから` from everyday `から / ので` in one second flat.",
              "And notice how **`〜ものがある`** elevates your everyday compliments and reviews from simple `すごい` or `感動した` into genuine intermediate-advanced Japanese! Whether you're praising a neighborhood craftsperson's tools (`味わい深いものがある`), a friend's quiet determination (`胸を打つものがある`), or a mentor's advice (`心に響くものがある`), that compact three-word ending signals thoughtful reflection and deep appreciation. Pull up a stool beside Leo and Mika at closing hour and enjoy Kenji-san's timeless Kichijōji wisdom—plus one very persuasive late-night pudding defense!",
              "Listen closely across both scenes below to how smoothly **`もの`** shifts from Leo's polite apology (`失敗したものですから`) to Kenji-san's warm life philosophy (`早いものだ`, `求めすぎるものではない`), Leo's heartfelt admiration (`心に響くものがあります`), and Mika's cheeky casual **`別腹なんだもん！`**—four distinct voices powered by one single word! Once you feel those four emotional gears, you'll recognize **`もの`** instantly in novels, interviews, workplace apologies, and late-night conversations across Japan, and you'll be completely ready to conquer the second half of the **`もの`** family in Lesson 124 with real fluency, warmth, natural poise, and lasting everyday confidence—whether you're sharing a quiet story or defending your favorite late-night caramel pudding at closing time!",
            ],
          },
          {
            type: "scene",
            title: "The Late-Night Siphon Chat",
            location: "Kissaten Kohaku · Thursday 9:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、ミカさん、遅くなってすみません！新宿駅で乗り換えに失敗したものですから、二十分も遅れてしまいました……。",
                markup:
                  "{健司|けんじ}さん、ミカさん、{遅|おそ}くなってすみません！{新宿駅|しんじゅくえき}で{乗|の}り{換|か}えに{失敗|しっぱい}したものですから、{二十分|にじゅっぷん}も{遅|おく}れてしまいました……。",
                en: "Kenji-san, Mika, sorry I'm late! Because I messed up my transfer at Shinjuku Station, I ended up twenty minutes behind…",
              },
              {
                speaker: "Kenji-san",
                jp: "気にしなくていいよ。新宿駅は慣れた人でも迷うものさ。それにしても、レオ君が吉祥寺に来てからもうすぐ二年だね。月日が経つのは本当に早いものだ。",
                markup:
                  "{気|き}にしなくていいよ。{新宿駅|しんじゅくえき}は{慣|な}れた{人|ひと}でも{迷|まよ}うものさ。それにしても、レオ{君|くん}が{吉祥寺|きちじょうじ}に{来|き}てからもうすぐ{二年|にねん}だね。{月日|つきひ}が{経|た}つのは{本当|ほんとう}に{早|はや}いものだ。",
                en: "Don't worry about it. Even people used to Shinjuku Station get lost—that's just how it is. Still, it's almost two years since you came to Kichijōji, Leo. Time really flies, doesn't it.",
              },
              {
                speaker: "Leo",
                jp: "本当ですね。最近、仕事の判断で迷うことも多くて……やっぱり経験が足りないのかなって落ち込んじゃうんです。",
                markup:
                  "{本当|ほんとう}ですね。{最近|さいきん}、{仕事|しごと}の{判断|はんだん}で{迷|まよ}うことも{多|おお}くて……やっぱり{経験|けいけん}が{足|た}りないのかなって{落|お}ち{込|こ}んじゃうんです。",
                en: "Truly. Lately I often hesitate on work decisions too… and I end up feeling down wondering if I still lack experience.",
              },
            ],
            punchline: "Kenji-san poured two steaming cups of dark roast with unhurried grace.",
          },
          {
            type: "scene",
            title: "Words That Strike a Chord",
            location: "Kohaku Counter · 9:30 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "迷うのは真剣に考えている証拠だよ。最初から完璧を求めすぎるものではない。一つずつ積み重ねていくものさ。",
                markup:
                  "{迷|まよ}うのは{真剣|しんけん}に{考|かんが}えている{証拠|しょうこ}だよ。{最初|さいしょ}から{完璧|かんぺき}を{求|もと}めすぎるものではない。{一|ひと}つずつ{積|つ}み{重|かさ}ねていくものさ。",
                en: "Hesitating is proof you're thinking seriously. You shouldn't demand perfection from the very start—you build it up one layer at a time.",
              },
              {
                speaker: "Leo",
                jp: "わあ……健司さんの言葉には、いつも本当に心に響くものがありますね。",
                markup:
                  "わあ……{健司|けんじ}さんの{言葉|ことば}には、いつも{本当|ほんとう}に{心|こころ}に{響|ひび}くものがありますね。",
                en: "Whoa… Kenji-san, there is always something truly moving about your words.",
              },
              {
                speaker: "Mika",
                jp: "うんうん、いい話！……あ、健司さん、閉店前だけどプリンもう一個いいですか？だって、夜のプリンは別腹なんだもん！",
                markup:
                  "うんうん、いい{話|はなし}！……あ、{健司|けんじ}さん、{閉店前|へいてんまえ}だけどプリンもう{一個|いっこ}いいですか？だって、{夜|よる}のプリンは{別腹|べつばら}なんだもん！",
                en: "Mm-hmm, great advice! …Oh, Kenji-san, I know it's right before closing, yet may I have one more pudding? Because night pudding goes to a separate stomach!",
              },
            ],
            punchline:
              "Kenji-san laughed and slid the final caramel pudding across the counter—proving wisdom and dessert go hand in hand.",
          },
          {
            type: "pitfall",
            title: "Never Follow 〜ものだから With a Command, Request, or Intention!",
            wrong: {
              jp: "今日は寒いものだから、温かいコートを着てください。",
              markup: "{今日|きょう}は{寒|さむ}いものだから、{温|あたた}かいコートを{着|き}てください。",
              literal: "ものだから explains an unavoidable/unintended excuse, never a request or command!",
            },
            right: {
              jp: "今日は思ったより寒かったものだから、途中でマフラーを買ってしまった。",
              markup:
                "{今日|きょう}は{思|おも}ったより{寒|さむ}かったものだから、{途中|とちゅう}でマフラーを{買|か}ってしまった。",
              en: "Because today was colder than I expected, I ended up buying a scarf on the way.",
            },
            explanation:
              "For polite requests or commands, use ので or から. Reserve 〜ものだから strictly for soft excuses explaining an unintended outcome!",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ものではない for Personal Plans ('I Won't Do It')!",
            wrong: {
              jp: "明日は忙しいので、パーティーに行くものではない。",
              markup: "{明日|あした}は{忙|いそが}しいので、パーティーに{行|い}くものではない。",
              literal:
                "ものではない states a general moral/common-sense rule ('people shouldn't'), not a personal schedule!",
            },
            right: {
              jp: "人の秘密を勝手に話すものではない。",
              markup: "{人|ひと}の{秘密|ひみつ}を{勝手|かって}に{話|はな}すものではない。",
              en: "One shouldn't go around telling other people's secrets without permission.",
            },
            explanation:
              "〜ものではない expresses universal moral advice or common sense ('one shouldn't ~'). For personal refusal, use 行かないつもりだ or 行くまい!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ものだ",
        reading: "〜ものだ",
        meaning: "that's just how ~ is / how [adj] ~ is! (wisdom/emotion)",
        note: "月日が経つのは早いものだ",
      },
      {
        word: "〜ものではない",
        reading: "〜ものではない",
        meaning: "one shouldn't ~ (moral/common-sense advice)",
        note: "人の悪口を言うものではない",
      },
      {
        word: "〜ものがある",
        reading: "〜ものがある",
        meaning: "there is something truly ~ about it",
        note: "心に響くものがある, 胸を打つものがある",
      },
      {
        word: "〜ものだから",
        reading: "〜ものだから",
        meaning: "because, you see... (soft unavoidable excuse)",
        note: "Polite: 〜ものですから; never with commands!",
      },
      {
        word: "〜もの／もん",
        reading: "〜もの／もん",
        meaning: "well, because...! (casual spoken excuse)",
        note: "だって美味しいんだもん！",
      },
      {
        word: "心に響く",
        reading: "こころにひびく",
        meaning: "to resonate deeply / strike a chord",
        note: "心に響く言葉",
      },
      {
        word: "味わい深い",
        reading: "あじわいぶかい",
        meaning: "rich in flavor / deeply charming / meaningful",
        note: "い-adjective; great with ものがある",
      },
      { word: "別腹", reading: "べつばら", meaning: "'a separate stomach' (for dessert!)", note: "甘いものは別腹！" },
      {
        word: "積み重ねる",
        reading: "つみかさねる",
        meaning: "to build up / accumulate layer by layer",
        note: "努力を積み重ねる",
      },
    ],
    miniChecks: [
      {
        id: "n2-l123-q1",
        prompt: "Choose the moral advice ending: 「人前で大きなため息ばかりつく（　　）。」",
        choices: ["ものではない", "ものだから", "ものがある", "どころか"],
        answerIndex: 0,
        explanation: "Common-sense social advice ('one shouldn't sigh loudly in front of others') uses 〜ものではない.",
      },
      {
        id: "n2-l123-q2",
        prompt: "Complete the refined praise: 「彼女の演奏には、聴く人の心を温かくする（　　）。」",
        choices: ["ものがある", "ものではない", "ものだから", "もん"],
        answerIndex: 0,
        explanation: "Expressing a deep, special quality ('something truly heartwarming') uses 〜ものがある.",
      },
      {
        id: "n2-l123-q3",
        prompt: "Which sentence uses 〜ものだから correctly?",
        choices: [
          "雨が降っているものだから、傘を持って行きなさい。",
          "道が渋滞していたものだから、予定より三十分遅れてしまった。",
          "時間がないものだから、早く食べましょう。",
          "美味しいものだから、ぜひ注文してください。",
        ],
        answerIndex: 1,
        explanation:
          "〜ものだから explains an unintended/unavoidable excuse (遅れてしまった)—never commands, invitations, or requests!",
      },
      {
        id: "n2-l123-q4",
        prompt: "What does 「子どもが育つのは早いものですね」 express?",
        choices: [
          "You shouldn't raise children quickly.",
          "A warm sigh of realization: 'How fast children grow up, don't they!'",
          "An excuse for being late.",
          "A strict rule.",
        ],
        answerIndex: 1,
        explanation: "Adjective + ものだ expresses warm, heartfelt exclamation or shared human realization.",
      },
    ],
    takeaway:
      "Unlock the first half of the N2 もの family: share timeless truths and warm sighs with 〜ものだ, give dignified advice with 〜ものではない, praise deep qualities with 〜ものがある, and offer soft excuses with 〜ものだから and casual 〜もん.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare all four もの patterns side by side",
        reason: "See how one noun (もの) transforms across wisdom, advice, impression, and excuses.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 expressive idioms like 心に響く & 別腹",
        reason: "Lock in rich phrases that pair naturally with ものがある and ものだ.",
      },
    ],
  },

  "mono-family-part-2": {
    slug: "mono-family-part-2",
    hook: {
      setting: "Friday evening · Recovering from a fiery ghost-pepper ramen dare at a Kichijōji noodle bar",
      text: "Wiping tears of fire from his eyes after surviving a 'Hell-Level 5' ghost-pepper ramen dare, Leo slams his water glass down and swears: '**As if I'd ever** eat that again!!' (**`二度と食べるものか！`**). Mika laughs: 'Well, **if you could** turn back time (**`時間を戻せるものなら`**), you'd still order it just to brag!' Walking back to Kissaten Kohaku, they also unpack the three classy essay-style **`もの`** patterns that power JLPT N2 reading passages: formal 'although' (**`ものの`**), 'that's what X really is' (**`というものだ`**), and balanced 'it's not necessarily the case that' (**`というものではない`**)!",
    },
    sections: [
      {
        id: "monoka-and-mononara",
        heading: "1. Fiery Denial (〜ものか / もんか) & Daring 'If Only / If You Dare' (〜ものなら)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start **The `もの` Family Part 2** with two wonderfully punchy, expressive spoken patterns:",
              "• **`〜ものか / 〜もんか`** ('as if I would EVER… / there's NO WAY…!'): attaches to **plain verbs, い-adjectives, and な-adjectives/nouns (`+ な`)** to fire off **vehement refusal or disbelief**! **`あんな失礼な店、二度と行くものか！`** ('As if I'd ever go to a rude shop like that again!'), **`こんなことで負けるもんか！`** ('No way am I losing over something like this!'), **`あんな高い時計、買えるものか`** ('As if I could ever afford a watch that expensive!').\n• **`〜ものなら`** wears **two super-vivid hats**:\n  1. **Potential verb + `ものなら` ('if I possibly could… [though it's unrealistic!]')**: **`やり直せるものなら、もう一度挑戦してみたい`** ('If I could possibly do it over, I'd love to try again!'), **`飛べるものなら、今すぐ飛んでいきたい`** ('If I could fly, I'd fly right over!').\n  2. **Regular verb + `ものなら` ('if you dare do X / if X ever happens, [terrible consequence]!')**: **`遅刻しようものなら、部長に雷を落とされる`** ('If you ever dare show up late, the manager will drop thunder on you!').",
            ],
          },
          {
            type: "examples",
            title: "Fiery Refusal (〜ものか) & Bold Hypotheticals (〜ものなら)",
            items: [
              {
                jp: "途中で投げ出すもんか！絶対に最後までやり抜いてみせる！",
                markup:
                  "{途中|とちゅう}で{投|な}げ{出|だ}すもんか！{絶対|ぜったい}に{最後|さいご}までやり{抜|ぬ}いてみせる！",
                en: "As if I'd ever quit halfway! I'm definitely going to see it through to the end!",
                literal: "Midway give-up as-if! Definitely end-until push-through-will-show!",
              },
              {
                jp: "もう一度学生時代に戻れるものなら、もっと海外旅行をしておきたい。",
                markup:
                  "もう{一度|いちど}{学生時代|がくせいじだい}に{戻|もど}れるものなら、もっと{海外旅行|かいがいりょこう}をしておきたい。",
                en: "If I could possibly return to my student days once more, I'd want to travel abroad more.",
                literal: "Once-more student-days-to can-return if-possible, more overseas-travel do-in-advance-want.",
              },
            ],
          },
        ],
      },
      {
        id: "monono-formal-although",
        heading: "2. Refined Written 'Although': 〜ものの",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet one of the single most common conjunctions in Japanese newspapers, business emails, and JLPT N2 reading passages: **`〜ものの`** ('although / even though — yet in reality…')! It is the **crisp, dignified, written twin of `〜けれども / 〜のに`**.",
              "**`春になったものの、まだ寒い日が続いている`** ('Although spring has arrived, cold days are still continuing'), **`新しいパソコンを買ったものの、使い方がよく分からない`** ('Although I bought a new computer, I don't really understand how to use it'), **`やる気はあるものの、なかなか時間が取れない`** ('Although I have motivation, I can't easily make time'). Notice that **`ものの`** attaches to **plain verbs, い-adjectives, な-adjectives (`+ な / である`), and nouns (`+ である`)**—and smoothly concedes Fact A before introducing an **unsatisfying or contrasting reality B**!",
            ],
          },
          {
            type: "examples",
            title: "Polished Contrast With 〜ものの",
            items: [
              {
                jp: "一生懸命準備したものの、本番では緊張して半分しか話せなかった。",
                markup:
                  "{一生懸命|いっしょうけんめい}{準備|じゅんび}したものの、{本番|ほんばん}では{緊張|きんちょう}して{半分|はんぶん}しか{話|はな}せなかった。",
                en: "Although I prepared with all my might, I got nervous during the real thing and could only say half of it.",
                literal: "All-might prepared although, real-performance-at nervous-and half-only could-speak-not.",
              },
              {
                jp: "その店は少し値段が高いものの、味もサービスも申し分ない。",
                markup:
                  "その{店|みせ}は{少|すこ}し{値段|ねだん}が{高|たか}いものの、{味|あじ}もサービスも{申|もう}し{分|ぶん}ない。",
                en: "Although that restaurant is a bit pricey, both its flavor and service are impeccable.",
                literal: "That shop a-bit price high although, flavor-also service-also fault-not.",
              },
            ],
          },
        ],
      },
      {
        id: "toiumonoda-and-dewanai",
        heading: "3. Defining Truth (〜というものだ) vs. Avoiding Oversimplification (〜というものではない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Complete the entire **`もの`** family with two analytical N2 gems that make your opinions sound razor-sharp:",
              "• **`〜というものだ`** ('THAT is what you really call ~ / that's truly ~!'): sums up a situation with warm or emphatic clarity! **`困ったときに支え合うのが、本当の友情というものだ`** ('Supporting each other in tough times—*that* is what true friendship really is!'), **`せっかくの休みに雨なんて、残念というものだ`** ('Rain on a precious day off—that really is a shame!').\n• **`〜というものではない`** ('it's not simply a matter of… / just doing X doesn't guarantee Y!'): **gently pushes back against an oversimplified extreme!** **`値段が高ければいいというものではない`** ('It's not true that as long as something is expensive, it's automatically good!'), **`謝れば済むというものではない`** ('It's not something that's settled just by apologizing!'), **`勉強は長時間やればいいというものではない`** ('Studying isn't simply a matter of putting in long hours—quality matters too!'). Spot that **`〜ばいいというものではない`** frame on JLPT N2—it shows up on almost every exam!",
            ],
          },
          {
            type: "examples",
            title: "Summing Up (というものだ) & Pushing Back (というものではない)",
            items: [
              {
                jp: "相手の気持ちを思いやることこそ、礼儀というものだ。",
                markup: "{相手|あいて}の{気持|きも}ちを{思|おも}いやることこそ、{礼儀|れいぎ}というものだ。",
                en: "Being considerate of the other person's feelings—precisely that is what courtesy truly is.",
                literal: "Other-person's feelings considering-precisely, courtesy called-thing-is.",
              },
              {
                jp: "仕事はただ早ければいいというものではない。正確さも大切だ。",
                markup:
                  "{仕事|しごと}はただ{早|はや}ければいいというものではない。{正確|せいかく}さも{大切|たいせつ}だ。",
                en: "Work isn't simply a matter of being fast. Accuracy is important too.",
                literal: "Work merely fast-if good called-thing-is-not. Accuracy-also precious-is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Complete もの Family Part 2 Map",
            body: "〜ものか / もんか = fiery 'as if I'd ever!'. 〜ものなら = 'if I possibly could' (potential) OR 'if you dare!' (warning). 〜ものの = formal written 'although'. 〜というものだ = 'that's what X really is'. 〜というものではない = 'it's not simply a matter of X!'",
          },
        ],
      },
      {
        id: "ghost-pepper-ramen-scene",
        heading: "4. Story Time: Surviving Hell-Level 5 Ramen & Essay Wisdom",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Grab a giant pitcher of ice water beside Leo and Mika after Leo's heroic—and hilarious—encounter with Hell-Level 5 ghost-pepper ramen, putting **`ものか`**, **`ものなら`**, **`ものの`**, **`というものだ`**, and **`というものではない`** into unforgettable action!",
              "Listen closely to how naturally the five **`もの`** patterns bounce between lively comedy and thoughtful N2 reflection: Leo swears off level-5 spice with fiery **`二度と食べるもんか！`**; Mika teases him with **`戻せるものなら`** ('if you could turn back time!'); Leo admits his hubris with refined **`完食したものの`** ('although I finished the bowl…'); and Kenji-san serves up soothing ice-cold milk with calm, wise **`辛ければいいというものではない`** ('spicier doesn't automatically mean better!') and **`それが青春というものさ`** ('that's what youth truly is!').",
              "With Part 1 and Part 2 complete, you now own **all nine major `もの` expressions** in JLPT N2! Whenever `もの` appears at the end of a clause, simply check the tiny particle right after it—`だ` (truth/sigh), `ではない` (moral rule), `がある` (deep quality), `だから` (excuse), `か` (fiery denial), `なら` (daring if), `の` (formal although)—and the exact meaning clicks in one second! Grab an ice-cold glass of milk and watch Leo recover from Hell-Level 5 ramen in both scenes below—seeing how naturally `ものか`, `ものなら`, `ものの`, `というものだ`, and `というものではない` flow from hilarious street banter straight into heartfelt café philosophy, unforgettable N2 fluency, and total reading confidence across every Japanese book, essay, interview, drama, podcast, novel, and morning newspaper article!",
            ],
          },
          {
            type: "scene",
            title: "Aftermath of Hell-Level 5",
            location: "Outside Ramen Enma · Friday 7:10 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "はあ、はあ……口の中が火事だ！あんな激辛ラーメン、二度と食べるもんか！",
                markup:
                  "はあ、はあ……{口|くち}の{中|なか}が{火事|かじ}だ！あんな{激辛|げきから}ラーメン、{二度|にど}と{食|た}べるもんか！",
                en: "Huff, puff… my mouth is on fire! As if I'd ever eat super-spicy ramen like that again!!",
              },
              {
                speaker: "Mika",
                jp: "あはは、でも意地で完食したものの、涙が止まってないじゃん！三十分前に戻せるものなら、普通の醤油ラーメンにしてたでしょ？",
                markup:
                  "あはは、でも{意地|いじ}で{完食|かんしょく}したものの、{涙|なみだ}が{止|と}まってないじゃん！{三十分前|さんじゅっぷんまえ}に{戻|もど}せるものなら、{普通|ふつう}の{醤油|しょうゆ}ラーメンにしてたでしょ？",
                en: "Ahaha, although you finished the whole bowl out of stubborn pride, your tears still haven't stopped! If you could turn back the clock thirty minutes, you'd have ordered regular soy-sauce ramen, right?",
              },
              {
                speaker: "Leo",
                jp: "うん、戻れるものなら迷わず醤油にするよ……！でも完食できたのは我ながらすごいよね？",
                markup:
                  "うん、{戻|もど}れるものなら{迷|まよ}わず{醤油|しょうゆ}にするよ……！でも{完食|かんしょく}できたのは{我|われ}ながらすごいよね？",
                en: "Yeah, if I could go back I'd pick soy sauce without hesitation…! Still, finishing the whole thing is pretty impressive if I do say so myself, right?",
              },
            ],
            punchline: "They sprinted two blocks straight to Kissaten Kohaku for emergency iced café au lait.",
          },
          {
            type: "scene",
            title: "Emergency Iced Milk & Café Wisdom",
            location: "Kissaten Kohaku · 7:25 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おや、レオ君、顔が真っ赤じゃないか！ほら、冷たい牛乳を飲みなさい。料理はただ辛ければいいというものではないからね。",
                markup:
                  "おや、レオ{君|くん}、{顔|かお}が{真|ま}っ{赤|か}じゃないか！ほら、{冷|つめ}たい{牛乳|ぎゅうにゅう}を{飲|の}みなさい。{料理|りょうり}はただ{辛|から}ければいいというものではないからね。",
                en: "Oh my, Leo, your face is bright red! Here, drink some cold milk. Cooking isn't simply a matter of 'the spicier, the better,' you know.",
              },
              {
                speaker: "Leo",
                jp: "ごくごく……生き返りました！挑戦してみたものの、自分の限界を痛感しましたよ。",
                markup:
                  "ごくごく……{生|い}き{返|かえ}りました！{挑戦|ちょうせん}してみたものの、{自分|じぶん}の{限界|げんかい}を{痛感|つうかん}しましたよ。",
                en: "Gulp gulp… I'm back from the dead! Although I gave it a shot, I keenly felt my own limits.",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、たまには無茶な挑戦をして笑い話を作るのも、若い頃の楽しみというものさ！",
                markup:
                  "はは、たまには{無茶|むちゃ}な{挑戦|ちょうせん}をして{笑|わら}い{話|ばなし}を{作|つく}るのも、{若|わか}い{頃|ころ}の{楽|たの}しみというものさ！",
                en: "Haha, occasionally taking on a wild challenge to create a funny story—that's truly what enjoying youth is all about!",
              },
            ],
            punchline:
              "Leo's tongue survived—and his Hell-Level 5 badge of honor became Kohaku's favorite Friday story.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ものの for Casual Spoken Banter Between Close Friends!",
            wrong: {
              jp: "ねえ、おやつを買ったものの、一緒に食べる？",
              markup: "ねえ、おやつを{買|か}ったものの、{一緒|いっしょ}に{食|た}べる？",
              literal: "ものの is formal/written AND requires a clear contrast—not a casual snack invitation!",
            },
            right: {
              jp: "健康のために毎日走り始めたものの、三日で筋肉痛になってしまった。",
              markup:
                "{健康|けんこう}のために{毎日|まいにち}{走|はし}り{始|はじ}めたものの、{三日|みっか}で{筋肉痛|きんにくつう}になってしまった。",
              en: "Although I started running every day for my health, I ended up sore after three days.",
            },
            explanation:
              "〜ものの introduces a genuine contrast between A and an unexpected/unsatisfying result B, with a slightly polished or written tone.",
          },
          {
            type: "pitfall",
            title: "Don't Mix Up 〜ものではない ('Shouldn't') With 〜というものではない ('Not Simply a Matter Of')!",
            wrong: {
              jp: "英語は単語を覚えればいいものではない。",
              markup: "{英語|えいご}は{単語|たんご}を{覚|おぼ}えればいいものではない。",
              literal:
                "Pushing back against an oversimplified claim ('just memorizing words isn't enough') needs というものではない!",
            },
            right: {
              jp: "英語はただ単語を覚えればいいというものではない。",
              markup: "{英語|えいご}はただ{単語|たんご}を{覚|おぼ}えればいいというものではない。",
              en: "Learning English isn't simply a matter of just memorizing vocabulary.",
            },
            explanation:
              "Moral 'shouldn't' → V(dict) + ものではない. 'It's not simply a matter of [X]!' → 〜ばいいというものではない!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ものか／もんか",
        reading: "〜ものか／もんか",
        meaning: "as if I'd ever ~! / no way! (fiery denial)",
        note: "二度と食べるもんか！",
      },
      {
        word: "〜ものなら",
        reading: "〜ものなら",
        meaning: "if I possibly could ~ / if you dare ~",
        note: "戻れるものなら / 遅刻しようものなら",
      },
      {
        word: "〜ものの",
        reading: "〜ものの",
        meaning: "although ~ / even though ~ (formal/written)",
        note: "準備したものの, 高いものの",
      },
      {
        word: "〜というものだ",
        reading: "〜というものだ",
        meaning: "that's what ~ really is / that's truly ~",
        note: "それが友情というものだ",
      },
      {
        word: "〜というものではない",
        reading: "〜というものではない",
        meaning: "it's not simply a matter of ~ (no guarantee)",
        note: "安ければいいというものではない",
      },
      {
        word: "完食する",
        reading: "かんしょくする",
        meaning: "to finish eating an entire dish/bowl",
        note: "激辛ラーメンを完食した",
      },
      {
        word: "申し分ない",
        reading: "もうしぶんない",
        meaning: "impeccable / flawless / nothing to complain about",
        note: "味もサービスも申し分ない",
      },
      {
        word: "痛感する",
        reading: "つうかんする",
        meaning: "to feel keenly / realize deeply",
        note: "自分の限界を痛感した",
      },
      { word: "意地", reading: "いじ", meaning: "stubborn pride / willpower / determination", note: "意地で完食する" },
    ],
    miniChecks: [
      {
        id: "n2-l124-q1",
        prompt: "Choose the fiery refusal: 「あんなうそつきを、二度と信じる（　　）！」",
        choices: ["ものか", "ものの", "ものなら", "ものだ"],
        answerIndex: 0,
        explanation: "Vehement denial ('as if I'd ever trust a liar like that again!') uses 〜ものか / 〜もんか.",
      },
      {
        id: "n2-l124-q2",
        prompt: "Fill the blank: 「新しい楽器を買った（　　）、忙しくて一度も弾けていない。」",
        choices: ["ものの", "ものか", "ものなら", "というものだ"],
        answerIndex: 0,
        explanation: "Formal/written 'although I bought a new instrument, I haven't played it once' uses 〜ものの.",
      },
      {
        id: "n2-l124-q3",
        prompt: "Complete the balanced rebuttal: 「プレゼントは、ただ高価であればいい（　　）。心が大切だ。」",
        choices: ["というものではない", "ものか", "ものの", "ものだから"],
        answerIndex: 0,
        explanation:
          "Pushing back against oversimplification ('it's not simply a matter of being expensive') uses 〜というものではない.",
      },
      {
        id: "n2-l124-q4",
        prompt: "What does 「やり直せるものなら、もう一度挑戦したい」 mean?",
        choices: [
          "As if I'd ever redo it!",
          "If I could possibly do it over, I'd want to try again.",
          "Although I redid it, I failed.",
          "One shouldn't redo things.",
        ],
        answerIndex: 1,
        explanation:
          "Potential verb + ものなら expresses an ardent, slightly unrealistic wish ('if I possibly could…').",
      },
    ],
    takeaway:
      "Complete the entire N2 もの family: fire off emphatic denials with 〜ものか / もんか, frame bold wishes or warnings with 〜ものなら, write polished 'although' clauses with 〜ものの, sum up truths with 〜というものだ, and push back against oversimplification with 〜というものではない.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare all nine もの expressions across Parts 1 & 2",
        reason: "Spot how the single particle after もの flips the meaning cleanly.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 essay & expressive vocabulary",
        reason: "Reinforce 完食, 申し分ない, 痛感する, and 意地.",
      },
    ],
  },
};
