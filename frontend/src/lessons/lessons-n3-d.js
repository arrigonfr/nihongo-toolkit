// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "cause-okage-sei-kotokara": {
    slug: "cause-okage-sei-kotokara",
    hook: {
      setting: "Monday, 8:42 AM — Inokashira Line platform at Kichijōji Station, then a glass-walled conference room",
      text: "Leo's Monday morning starts with a crime scene: his alarm clock sits silently on his nightstand, its battery dead as a Victorian doorknob. Sprinting to Kichijōji Station with one shoe half-laced and a crumpled presentation deck clutched to his chest, he barely slides through the closing doors of the express train. *Because of* that dead battery—**`目覚まし時計が壊れたせいで`**—he arrives at the office with exactly four minutes to spare before his quarterly design pitch. Ten minutes later, however, the room breaks into warm applause. Buchō Takahashi nods appreciatively at the crisp slide transitions, and Sato-san asks for a copy of the handout. Why? Not because Leo magically became a genius overnight—it's **`ミカさんが昨日ノートをまとめてくれたおかげで`** ('*thanks to* Mika organizing my notes yesterday!'). In Japanese, you don't just dump every cause into one bland 'because.' You choose whether to hand out a **bouquet of gratitude (`おかげで`)** or a **parking ticket of blame (`せいで`)**—and when you're explaining how a place got its name or why a detective drew a conclusion, you reach for sleek, analytical **`ことから`** and formal **`なぜなら・そのために`**.",
    },
    sections: [
      {
        id: "okage-vs-sei",
        heading: "1. Bouquets vs. Parking Tickets: 〜おかげで and 〜せいで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "English lets 'because of' do double duty for both miracles and disasters. Japanese insists on emotional clarity! **`〜おかげで / 〜おかげだ`** (literally 'in the protective shade of…', `お陰`) gives **warm credit** for a **good result**. **`〜せいで / 〜せいだ`** (blame / fault) assigns **responsibility for a bad, annoying, or regrettable result**.",
              "Both **`おかげ`** and **`せい`** behave grammatically like **nouns**, so their attachment rules are identical and wonderfully predictable: **plain-form verbs and い-adjectives** attach directly (`手伝ってくれたおかげで`, `雨が降ったせいで`, `安いせいで`), **な-adjectives** take **`な`** (`静かなおかげで`, `複雑なせいで`), and **nouns** take **`の`** (`ミカさんのおかげで`, `事故のせいで`). When placed at the end of a sentence as the main predicate, they become **`〜おかげだ / おかげです`** ('It's all thanks to…') and **`〜せいだ / せいです`** ('It's all because of…').",
              "Watch out for one hilariously common social trap: **ironic `おかげで`**! Occasionally, a frustrated speaker will sarcastically say `君のおかげで大変だったよ` ('Thanks to *you*, that was a disaster!'), just like sarcastic English 'thanks a lot.' On the JLPT N3 exam and in polite workplace Japanese, however, **`おかげで`** is almost always sincere gratitude, while **`せいで`** handles complaints and excuses. Also remember never to use **`せいで`** for someone's kindness, and avoid blaming a boss directly with `部長のせいで` unless you enjoy updating your résumé on your lunch break!",
            ],
          },
          {
            type: "examples",
            title: "Bouquets vs. Parking Tickets — Examples",
            items: [
              {
                jp: "毎日少しずつ漢字を復習したおかげで、新聞が前より読めるようになった。",
                markup:
                  "{毎日|まいにち}{少|すこ}しずつ{漢字|かんじ}を{復習|ふくしゅう}したおかげで、{新聞|しんぶん}が{前|まえ}より{読|よ}めるようになった。",
                en: "Thanks to reviewing kanji a little every day, I've become able to read newspapers better than before.",
                literal: "every-day little-by-little kanji review-did thanks-to, newspaper before-than can-read became",
              },
              {
                jp: "寝不足のせいで、会議の途中で頭が真っ白になってしまった。",
                markup:
                  "{寝不足|ねぶそく}のせいで、{会議|かいぎ}の{途中|とちゅう}で{頭|あたま}が{真|ま}っ{白|しろ}になってしまった。",
                en: "Because of a lack of sleep, my mind went completely blank in the middle of the meeting.",
                literal: "sleep-deprivation-of fault-by, meeting-of middle-in head pure-white became-regrettably",
              },
              {
                jp: "このチームが成功したのは、メンバー全員が協力し合ったおかげです。",
                markup:
                  "このチームが{成功|せいこう}したのは、メンバー{全員|ぜんいん}が{協力|きょうりょく}し{合|あ}ったおかげです。",
                en: "The reason this team succeeded is all thanks to every member cooperating together.",
                literal: "this team succeeded-thing-as-for, member all cooperated-each-other thanks-is",
              },
            ],
          },
        ],
      },
      {
        id: "kotokara-origin-inference",
        heading: "2. How Names Are Born & Clues Add Up: 〜ことから",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now step into the crisp, observant world of **`〜ことから`** ('from the fact that…' / 'because of the fact that…'). While `から` and `ので` give everyday reasons, **`〜ことから`** shines in two classic JLPT N3 situations: **(1) explaining how a name, nickname, or reputation originated**, and **(2) drawing a logical inference or conclusion from an observable clue**.",
              "Picture a café named Kohaku (`琥珀`, amber) because its house pour-over glows like amber sunlight: **`コーヒーが琥珀色に輝くことから、『琥珀』と名付けられた`** ('From the fact that the coffee shines amber, it was named Kohaku'). Or picture a detective noticing wet footprints by the doorway and concluding it must have started raining: **`靴が濡れていることから、外は雨が降っていると分かった`** ('From the fact that his shoes were wet, I realized it was raining outside').",
              "Grammar-wise, **`ことから`** attaches to **plain-form clauses** (remembering `な` for な-adjectives and `の` or `である` for nouns: `静かなことから`, `駅前であることから`). Notice that the result clause is almost always an **objective fact, naming, realization, or widespread judgment**—never a personal command or invitation like 'Let's eat!' (`〜ことから、食べましょう` is unnatural!).",
            ],
          },
          {
            type: "examples",
            title: "How Names Are Born & Clues Add Up — Examples",
            items: [
              {
                jp: "この通りは春に桜が並ぶことから、『さくら通り』と呼ばれている。",
                markup:
                  "この{通|とお}りは{春|はる}に{桜|さくら}が{並|なら}ぶことから、『さくら{通|どお}り』と{呼|よ}ばれている。",
                en: "From the fact that cherry trees line this street in spring, it is called 'Sakura Street.'",
                literal: "this street spring-in cherry-blossoms line-up fact-from, Sakura-Street as is-called",
              },
              {
                jp: "彼の発音がとても自然なことから、日本に長く住んでいたと分かった。",
                markup:
                  "{彼|かれ}の{発音|はつおん}がとても{自然|しぜん}なことから、{日本|にほん}に{長|なが}く{住|す}んでいたと{分|わ}かった。",
                en: "From the fact that his pronunciation was so natural, I could tell he had lived in Japan for a long time.",
                literal: "his pronunciation very natural-na fact-from, Japan-in long lived-had that understood",
              },
            ],
          },
        ],
      },
      {
        id: "nazenara-sonotameni",
        heading: "3. Formal Essays & Clear Presentations: なぜなら and そのために",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you're giving a business presentation, writing an essay, or answering a 'Why?' question clearly in formal Japanese, two structural bridges make your logic sparkle: **`なぜなら〜からだ`** ('That is because…') and **`そのために`** ('For that reason / As a result of that').",
              "**`なぜなら`** (or its slightly softer twin **`なぜかというと`**) introduces an explanation *after* you've already stated your main claim—and it loves pairing with **`〜からだ / 〜からです`** at the end of the sentence like bookends! State your conclusion first (`この計画をおすすめします`), then open the curtain with `なぜなら、費用を半分に減らせるからです` ('Because we can cut costs in half'). Without that closing **`からだ`**, a `なぜなら` sentence feels like a musical chord that never resolves.",
              "**`そのために`** (or simply **`そのため`**) works in the opposite direction: **Cause sentence first. Period. Then `そのため（に）、` + Objective Result sentence.** It's the formal, report-ready cousin of `だから`—perfect for news broadcasts, announcements, and Leo's presentation slides (`台風の接近が予想されています。そのため、明日のイベントは中止となりました` — 'A typhoon approach is expected. For that reason, tomorrow's event has been canceled').",
            ],
          },
          {
            type: "examples",
            title: "Formal Essays & Clear Presentations — Examples",
            items: [
              {
                jp: "私は朝の散歩を毎日続けている。なぜなら、一日の集中力が全然違うからだ。",
                markup:
                  "{私|わたし}は{朝|あさ}の{散歩|さんぽ}を{毎日|まいにち}{続|つづ}けている。なぜなら、{一日|いちにち}の{集中力|しゅうちゅうりょく}が{全然|ぜんぜん}{違|ちが}うからだ。",
                en: "I keep up my morning walk every day. The reason is that my focus for the whole day is completely different.",
                literal:
                  "I morning-of walk every-day continuing-am. Why-if, one-day-of concentration totally differs because-is",
              },
              {
                jp: "昨夜、広い範囲で大雨が降った。そのため、一部の電車に遅れが出ている。",
                markup:
                  "{昨夜|さくや}、{広|ひろ}い{範囲|はんい}で{大雨|おおあめ}が{降|ふ}った。そのため、{一部|いちぶ}の{電車|でんしゃ}に{遅|おく}れが{出|で}ている。",
                en: "Last night, heavy rain fell over a wide area. Because of that, delays are occurring on some train lines.",
                literal: "last-night, wide range-in heavy-rain fell. That-reason, part-of trains-on delay emerging-is",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Pick the Right Cause Tool in Two Seconds",
            body: "Good result + gratitude → おかげで. Bad result + blame → せいで. Origin of a name or deduction from a clue → ことから. Claim first, then formal reason → なぜなら〜からだ. Cause first, then formal outcome → そのため（に）.",
          },
        ],
      },
      {
        id: "pitch-victory-scene",
        heading: "4. Story Time: The Four-Minute Miracle & The Amber Legend",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Celebrate Leo's Monday survival at Kissaten Kohaku—where gratitude (`おかげで`), alarm-clock slander (`せいで`), café folklore (`ことから`), and crisp presentation logic (`なぜなら〜からだ` and `そのため`) all share one celebratory counter.",
              "Listen closely as you read both scenes for how naturally each connector shifts the emotional lens. In Scene 1, Leo swings from apologetic panic (`せいで`) to glowing gratitude (`おかげで`) within the exact same breath, and Buchō Takahashi models polished business-Japanese logic with `なぜなら〜からです` and `そのため`. In Scene 2, Kenji-san reveals the quiet origin story of Kissaten Kohaku's name using `ことから`—the exact textbook pattern JLPT N3 loves to test in short cultural reading passages. Notice how none of these four connectors feel interchangeable once you feel their emotional temperature!",
            ],
          },
          {
            type: "scene",
            title: "Scene 1",
            location: "Conference Room B — Post-Pitch Debrief",
            lines: [
              {
                speaker: "Leo",
                jp: "高橋部長、さっきはギリギリですみませんでした。目覚まし時計の電池が切れたせいで、危うく遅刻するところでした。",
                markup:
                  "{高橋部長|たかはしぶちょう}、さっきはギリギリですみませんでした。{目覚まし時計|めざましどけい}の{電池|でんち}が{切|き}れたせいで、{危|あや}うく{遅刻|ちこく}するところでした。",
                en: "Manager Takahashi, I'm sorry for cutting it so close earlier. Because my alarm clock's battery died, I nearly ended up late.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "間に合ったから問題ないよ。それより、発表がとても分かりやすかったね。来月の案はレオ君の企画に決めたよ。",
                markup:
                  "{間|ま}に{合|あ}ったから{問題|もんだい}ないよ。それより、{発表|はっぴょう}がとても{分|わ}かりやすかったね。{来月|らいげつ}の{案|あん}はレオ{君|くん}の{企画|きかく}に{決|き}めたよ。",
                en: "You made it on time, so no problem. More importantly, your presentation was super clear. We've chosen your proposal for next month's plan.",
              },
              {
                speaker: "Leo",
                jp: "本当ですか！実は昨日、友人が資料の順番を一緒に見直してくれたおかげなんです。",
                markup:
                  "{本当|ほんとう}ですか！{実|じつ}は{昨日|きのう}、{友人|ゆうじん}が{資料|しりょう}の{順番|じゅんばん}を{一緒|いっしょ}に{見直|みなお}してくれたおかげなんです。",
                en: "Really?! Honestly, it's all thanks to a friend who reviewed the slide order with me yesterday.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "いい仲間がいるんだね。なぜなら、数字の見せ方が前回よりずっと説得力があったからだよ。そのため、役員会にもそのまま提出できる。",
                markup:
                  "いい{仲間|なかま}がいるんだね。なぜなら、{数字|すうじ}の{見|み}せ{方|かた}が{前回|ぜんかい}よりずっと{説得力|せっとくりょく}があったからだよ。そのため、{役員会|やくいんかい}にもそのまま{提出|ていしゅつ}できる。",
                en: "You've got great friends. That's because the way you presented the numbers was far more persuasive than last time. For that reason, we can submit it directly to the executive board as is.",
              },
            ],
          },
          {
            type: "scene",
            title: "Scene 2",
            location: "Kissaten Kohaku — Victory Pudding & Naming Lore",
            lines: [
              {
                speaker: "Mika",
                jp: "採用おめでとう！ほら、私のメモのおかげでしょ？今日はプリンおごってね。",
                markup:
                  "{採用|さいよう}おめでとう！ほら、{私|わたし}のメモのおかげでしょ？{今日|きょう}はプリンおごってね。",
                en: "Congrats on getting it approved! See, it was thanks to my notes, right? Treat me to pudding today!",
              },
              {
                speaker: "Leo",
                jp: "もちろん！でも朝は本当に焦ったよ。電池切れのせいで、靴下も左右ちょっと色が違うんだ……。",
                markup:
                  "もちろん！でも{朝|あさ}は{本当|ほんとう}に{焦|あせ}ったよ。{電池切|でんちぎ}れのせいで、{靴下|くつした}も{左右|さゆう}ちょっと{色|いろ}が{違|ちが}うんだ……。",
                en: "Of course! I really panicked this morning, though. Because of the dead battery, my left and right socks are even slightly different colors…",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、それもいい記念だね。ちなみにこの店、夕方に日が差すとカップの中が琥珀色に見えることから『琥珀』と名付けたんだよ。",
                markup:
                  "はは、それもいい{記念|きねん}だね。ちなみにこの{店|みせ}、{夕方|ゆうがた}に{日|ひ}が{差|さ}すとカップの{中|なか}が{琥珀色|こはくいろ}に{見|み}えることから『{琥珀|こはく}』と{名付|なづ}けたんだよ。",
                en: "Haha, that makes a great souvenir memory. By the way, from the fact that the inside of the cup glows amber when the evening sun shines in, I named this shop 'Kohaku.'",
              },
              {
                speaker: "Mika",
                jp: "素敵！常連さんがみんな笑顔で帰ることから、ここが吉祥寺で一番幸せな喫茶店だって分かりますね。",
                markup:
                  "{素敵|すてき}！{常連|じょうれん}さんがみんな{笑顔|えがお}で{帰|かえ}ることから、ここが{吉祥寺|きちじょうじ}で{一番|いちばん}{幸|しあわ}せな{喫茶店|きっさてん}だって{分|わ}かりますね。",
                en: "Lovely! From the fact that all the regulars leave smiling, you can tell this is the happiest coffee shop in Kichijōji.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Mixing up おかげで and せいで on positive vs. negative outcomes",
            wrong: {
              jp: "風邪をひいたおかげで、楽しみにしていた旅行に行けなくなった。",
              markup: "{風邪|かぜ}をひいたおかげで、{楽|たの}しみにしていた{旅行|りょこう}に{行|い}けなくなった。",
              literal: "Sounds like you're gratefully thanking a cold for ruining your vacation!",
            },
            right: {
              jp: "風邪をひいたせいで、楽しみにしていた旅行に行けなくなった。",
              markup: "{風邪|かぜ}をひいたせいで、{楽|たの}しみにしていた{旅行|りょこう}に{行|い}けなくなった。",
              en: "Because I caught a cold, I couldn't go on the trip I had been looking forward to.",
            },
            explanation:
              "Missing a trip you looked forward to is a regrettable result, so use せいで (blame), not おかげで (gratitude). Reserve おかげで for outcomes you are genuinely glad happened.",
          },
          {
            type: "pitfall",
            title: "Dropping からだ at the end of a なぜなら sentence",
            wrong: {
              jp: "電車で行きます。なぜなら、車より早い。",
              markup: "{電車|でんしゃ}で{行|い}きます。なぜなら、{車|くるま}より{早|はや}い。",
              literal: "Leaves なぜなら hanging without its closing からだ / からです.",
            },
            right: {
              jp: "電車で行きます。なぜなら、車より早いからです。",
              markup: "{電車|でんしゃ}で{行|い}きます。なぜなら、{車|くるま}より{早|はや}いからです。",
              en: "I'm going by train. That's because it's faster than driving.",
            },
            explanation:
              "なぜなら works as a matched pair with 〜からだ / 〜からです (or 〜のだ / 〜のです) at the end of the clause. Always close the loop!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "おかげで",
        reading: "おかげで",
        meaning: "thanks to ~ (positive cause)",
        note: "N+の / な-adj+な / plain clause + おかげで",
      },
      {
        word: "せいで",
        reading: "せいで",
        meaning: "because of ~ / due to the fault of ~ (negative cause)",
        note: "N+の / な-adj+な / plain clause + せいで",
      },
      {
        word: "〜ことから",
        reading: "〜ことから",
        meaning: "from the fact that ~ (origin of a name / inference)",
        note: "Plain clause + ことから; formal & objective",
      },
      {
        word: "なぜなら〜からだ",
        reading: "なぜなら〜からだ",
        meaning: "because ~ / the reason is that ~",
        note: "States the reason after a claim; pairs with からだ",
      },
      {
        word: "そのため（に）",
        reading: "そのため（に）",
        meaning: "for that reason / consequently",
        note: "Formal sentence connector between cause and result",
      },
      {
        word: "目覚まし時計",
        reading: "めざましどけい",
        meaning: "alarm clock",
        note: "Literally 'eye-waking clock'",
      },
      {
        word: "寝不足",
        reading: "ねぶそく",
        meaning: "lack of sleep / sleep deprivation",
        note: "Common pairing: 寝不足のせいで",
      },
      {
        word: "説得力",
        reading: "せっとくりょく",
        meaning: "persuasiveness / convincing power",
        note: "説得力がある = persuasive",
      },
      {
        word: "名付ける",
        reading: "なづける",
        meaning: "to name / to christen",
        note: "Often seen in passive: 〜ことから…と名付けられた",
      },
    ],
    miniChecks: [
      {
        id: "n3-l87-q1",
        prompt: "Which connector best fits: 「先生の丁寧なアドバイス（　　）、無事に合格できました。」?",
        choices: ["のせいで", "のおかげで", "のあまり", "の途中で"],
        answerIndex: 1,
        explanation:
          "Passing an exam is a happy result achieved through someone's help, so 〜のおかげで is the exact match.",
      },
      {
        id: "n3-l87-q2",
        prompt: "Which sentence uses 〜ことから in its signature JLPT N3 role?",
        choices: [
          "お腹がすいたことから、ラーメンを食べましょう。",
          "葉が星の形に似ていることから、この木は『星の木』と呼ばれている。",
          "雨が降っていることから、傘を持って行きなさい。",
          "忙しいことから、今日は手伝ってください。",
        ],
        answerIndex: 1,
        explanation:
          "〜ことから excels at explaining the origin of a name or drawing an objective inference—not issuing commands or invitations.",
      },
      {
        id: "n3-l87-q3",
        prompt:
          "Complete the formal explanation: 「早起きをおすすめします。なぜなら、朝は頭がすっきりしている（　　）。」",
        choices: ["せいだ", "からだ", "おかげで", "ことから"],
        answerIndex: 1,
        explanation: "なぜなら pairs as a matched set with 〜からだ / 〜からです at the end of the sentence.",
      },
      {
        id: "n3-l87-q4",
        prompt: "What is the role of そのため in 「大雪が降った。そのため、高速道路が通行止めになった。」?",
        choices: [
          "To express warm gratitude",
          "To show a formal cause-and-effect bridge ('For that reason / Consequently')",
          "To contradict the previous sentence",
          "To express an unexpected instant reaction",
        ],
        answerIndex: 1,
        explanation:
          "そのため（に） connects a preceding cause sentence to its objective result in formal speech or writing.",
      },
    ],
    takeaway:
      "Never treat all causes alike in N3 Japanese: hand out gratitude with 〜おかげで, assign blame with 〜せいで, explain naming origins and clue-based deductions with 〜ことから, and structure crisp formal arguments with なぜなら〜からだ and そのため（に）.",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi (Vocabulary)",
        action: "Review N3 cause & workplace vocabulary",
        reason:
          "Reinforce high-frequency nouns like 寝不足, 説得力, and 集中力 that appear right alongside おかげで and せいで.",
      },
      {
        file: "fumitoki.html",
        name: "Fumitoki (Sentence Breakdown)",
        action: "Analyze formal cause clauses",
        reason: "Paste sentences using ことから, なぜなら, and そのため to inspect how clauses link together.",
      },
    ],
  },
  "purpose-tame-youni-niwa": {
    slug: "purpose-tame-youni-niwa",
    hook: {
      setting: "Tuesday evening — Kichijōji Bookshop, then a quiet corner table at Kissaten Kohaku",
      text: "Leo stands in front of the paperback wall at Kichijōji Bookshop, holding a fat Japanese mystery novel like a sacred relic. 'Next year,' he announces to Mika, 'I'm saving money **in order to travel to Hokkaido** (`北海道へ旅行するために`), AND I'm reading two pages every night **so that I can read this novel without a dictionary** (`辞書なしで読めるように`)!' Wait a second—why did Leo use **`ために`** for traveling to Hokkaido, and **`ように`** for being able to read a novel?! Welcome to the single most famous JLPT N3 grammar showdown: **controllable purpose (`ために`) vs. goal-state (`ように`)**! Once you crack that distinction, we'll also add two sleek N3 power-tools right beside it: **`〜には`** ('in order to achieve X, here is what it takes') and **`〜上で`** ('after doing X first / when it comes to doing X').",
    },
    sections: [
      {
        id: "tame-vs-youni",
        heading: "1. Volition vs. State: The Clean Rule for 〜ために vs. 〜ように",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Learners agonize over **`〜ために`** vs. **`〜ように`** for years, yet the core rule fits on a single coaster! Ask yourself one simple question about the verb right before `ために / ように`: **Is it a controllable, intentional action you can just decide to do, OR is it a state / potential / non-volitional outcome you can only work *toward*?**",
              "Use **`V(dictionary) / N+の + ために`** for **intentional, volitional actions** (and benefiting a noun: `家族のために` 'for my family'): `日本へ行くために貯金する` ('save money in order to go to Japan'), `合格するために勉強する` ('study in order to pass'—notice `合格する` is treated as a goal action you aim to accomplish with the same subject!). Notice one crucial rule: in `AためにB`, **the subject of A and B must be the same person**.",
              "Use **`V(potential / non-volitional / ない) + ように`** when the goal is a **potential verb (`読める`, `話せる`), a negative prevention (`忘れない`, `風邪をひかない`), a non-volitional state (`分かる`, `聞こえる`, `治る`), or a DIFFERENT subject's action** (`みんなに聞こえるように大きい声で話す` — 'speak loudly so that everyone can hear'). You can't snap your fingers and *will* yourself to 'not forget' or 'be understood by others'—you do action B *so that* state A comes true!",
            ],
          },
          {
            type: "examples",
            title: "Volition vs. State — Examples",
            items: [
              {
                jp: "来年の夏に北海道へ旅行するために、毎月二万円ずつ貯金している。",
                markup:
                  "{来年|らいねん}の{夏|なつ}に{北海道|ほっかいどう}へ{旅行|りょこう}するために、{毎月|まいつき}{二万円|にまんえん}ずつ{貯金|ちょきん}している。",
                en: "In order to travel to Hokkaido next summer, I'm saving 20,000 yen every month.",
                literal: "next-year-of summer-in Hokkaido-to travel order-to, every-month 20000-yen-each saving-am",
              },
              {
                jp: "大事な予定を忘れないように、スマホのカレンダーにすぐメモした。",
                markup: "{大事|だいじ}な{予定|よてい}を{忘|わす}れないように、スマホのカレンダーにすぐメモした。",
                en: "So that I wouldn't forget the important appointment, I jotted it right into my phone calendar.",
                literal: "important schedule not-forget so-that, smartphone-of calendar-in immediately noted",
              },
              {
                jp: "後ろの席の人にも見えるように、スライドの文字を大きくしました。",
                markup:
                  "{後|うし}ろの{席|せき}の{人|ひと}にも{見|み}えるように、スライドの{文字|もじ}を{大|おお}きくしました。",
                en: "I made the text on the slides larger so that people in the back seats can see it too.",
                literal: "back-of seat-of people-to-also can-be-seen so-that, slide-of letters big made",
              },
            ],
          },
        ],
      },
      {
        id: "niwa-what-it-takes",
        heading: "2. What It Takes to Achieve a Goal: 〜には",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet **`V(dictionary) / N + には`** ('in order to do X / for doing X'). Think of **`〜には`** as the **requirement spotlight**: the first half states a goal or destination, and the second half states **what is needed, required, or effective** to get there—often ending with words like **`必要だ`** ('necessary'), **`かかる`** ('takes time/money'), **`いい`** ('good/best'), or **`欠かせない`** ('indispensable').",
              "Compare: `駅へ行くために走る` ('I run in order to get to the station' — my personal action) vs. **`駅へ行くには、このバスに乗るのが一番早いです`** ('To get to the station, taking this bus is the fastest way' — general requirement/advice). Whenever you're giving practical advice, quoting a price/duration, or listing prerequisites (`N3に合格するには、毎日の積み重ねが大切だ`), **`〜には`** sounds way crisper and more natural than `〜ためには`!",
            ],
          },
          {
            type: "examples",
            title: "What It Takes to Achieve a Goal — Examples",
            items: [
              {
                jp: "ここから空港へ行くには、急行電車で一時間ほどかかります。",
                markup:
                  "ここから{空港|くうこう}へ{行|い}くには、{急行電車|きゅうこうでんしゃ}で{一時間|いちじかん}ほどかかります。",
                en: "To get to the airport from here, it takes about an hour by express train.",
                literal: "here-from airport-to go-in-order-to, express-train-by one-hour-about takes",
              },
              {
                jp: "自然で分かりやすい日本語を話すには、たくさん聞くことが欠かせない。",
                markup:
                  "{自然|しぜん}で{分|わ}かりやすい{日本語|にほんご}を{話|はな}すには、たくさん{聞|き}くことが{欠|か}かせない。",
                en: "In order to speak natural, clear Japanese, listening a lot is indispensable.",
                literal: "natural-and easy-to-understand Japanese speak-for, lots listening indispensable",
              },
            ],
          },
        ],
      },
      {
        id: "uede-upon-and-in-doing",
        heading: "3. Two Hats of 〜上で: 'After Doing First' & 'When It Comes To'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet one of N3's most versatile formal connectors: **`〜上で`** (`うえで`), which wears **two crisp hats** depending on the tense right in front of it!",
              "**Hat 1: `Vた + 上で` ('after doing A first / upon doing A').** Here, action A is a **necessary foundation or preparation step** before you deliberately carry out action B—like reading the contract before signing, or consulting your family before deciding: **`家族とよく相談した上で、返事をします`** ('After consulting carefully with my family, I will give you my answer'). Never use it for random everyday sequences like 'after brushing my teeth, I went to bed'—it always implies a thoughtful, formal prerequisite!",
              "**Hat 2: `V(dictionary) / N+の + 上で` ('in doing X / when it comes to X / for the purpose of X').** Here, `上で` frames the **area or goal** in which something is useful, important, or problematic: **`仕事を進める上で、コミュニケーションが一番大切だ`** ('When it comes to moving work forward, communication is the most important thing'). Spot the tense right before `上で`—**past `た` = prerequisite step; dictionary/noun = in the process of / for the purpose of**!",
            ],
          },
          {
            type: "examples",
            title: "Two Hats of 〜上で — Examples",
            items: [
              {
                jp: "契約書の内容をよく確認した上で、こちらにサインをお願いします。",
                markup:
                  "{契約書|けいやくしょ}の{内容|ないよう}をよく{確認|かくにん}した{上|うえ}で、こちらにサインをお{願|ねが}いします。",
                en: "Please sign here after thoroughly checking the contents of the contract.",
                literal: "contract-of contents well confirmed-upon, here-on signature please",
              },
              {
                jp: "日本で一人暮らしをする上で、ゴミの分別ルールを知っておくと安心だ。",
                markup:
                  "{日本|にほん}で{一人暮|ひとりぐ}らしをする{上|うえ}で、ゴミの{分別|ぶんべつ}ルールを{知|し}っておくと{安心|あんしん}だ。",
                en: "When it comes to living alone in Japan, knowing the trash-sorting rules gives you peace of mind.",
                literal:
                  "Japan-in living-alone do-in-context-of, trash-of sorting rules know-in-advance-if reassuring-is",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "The 1-Second 上で Check",
            body: "Vた + 上で = 'after carefully completing A first, then B' (prerequisite). Vる / Nの + 上で = 'in doing X / when it comes to X' (context or purpose).",
          },
        ],
      },
      {
        id: "hokkaido-and-novel-scene",
        heading: "4. Story Time: The Mystery Novel Pact & Hokkaido Budget",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pull up a chair at Kissaten Kohaku as Leo maps out his twin goals—reading a Japanese mystery novel and funding a Hokkaido summer trip—while Mika and Kenji-san effortlessly weave `ために`, `ように`, `には`, and both hats of `上で` into the conversation.",
              "Notice how each grammar pattern plays its own distinct role in the dialogue: `旅行するために` marks Leo's deliberate, controllable trip plan; `読めるように` and `途中で挫折しないように` aim at a potential/negative state he can only nurture through daily habits; `行くには` introduces the practical budget and planning advice; and `内容を確かめた上で` vs. `小説を読む上で` showcase the exact two hats of `上で` back to back. Once you hear them side by side like this, the N3 purpose family clicks permanently!",
            ],
          },
          {
            type: "scene",
            title: "Scene 1",
            location: "Kissaten Kohaku — The Paperback Challenge",
            lines: [
              {
                speaker: "Leo",
                jp: "見てよ、ミカさん！来年の夏に北海道へ旅行するために、今日から貯金を始めたんだ。それと、この小説が辞書なしで読めるように、毎晩二ページずつ読むよ！",
                markup:
                  "{見|み}てよ、ミカさん！{来年|らいねん}の{夏|なつ}に{北海道|ほっかいどう}へ{旅行|りょこう}するために、{今日|きょう}から{貯金|ちょきん}を{始|はじ}めたんだ。それと、この{小説|しょうせつ}が{辞書|じしょ}なしで{読|よ}めるように、{毎晩|まいばん}{二|に}ページずつ{読|よ}むよ！",
                en: "Look, Mika! In order to travel to Hokkaido next summer, I started saving money today. And so that I can read this novel without a dictionary, I'm going to read two pages every night!",
              },
              {
                speaker: "Mika",
                jp: "おお、気合入ってるね！でも、途中で挫折しないように、最初は知っている単語が多い章から読むといいよ。",
                markup:
                  "おお、{気合|きあい}{入|はい}ってるね！でも、{途中|とちゅう}で{挫折|ざせつ}しないように、{最初|さいしょ}は{知|し}っている{単語|たんご}が{多|おお}い{章|しょう}から{読|よ}むといいよ。",
                en: "Whoa, you're fired up! Just so you don't burn out midway, it's good to start with a chapter that has lots of words you already know.",
              },
              {
                speaker: "Kenji-san",
                jp: "長い小説を読む上で、分からない言葉を全部調べすぎないことも大事だよ。流れを楽しみながら読むには、少し飛ばすくらいがちょうどいい。",
                markup:
                  "{長|なが}い{小説|しょうせつ}を{読|よ}む{上|うえ}で、{分|わ}からない{言葉|ことば}を{全部|ぜんぶ}{調|しら}べすぎないことも{大事|だいじ}だよ。{流|なが}れを{楽|たの}しみながら{読|よ}むには、{少|すこ}し{飛|と}ばすくらいがちょうどいい。",
                en: "When it comes to reading a long novel, not looking up every single unknown word is important too. To read while enjoying the flow, skipping a little is just right.",
              },
              {
                speaker: "Leo",
                jp: "なるほど！じゃあ最初の十ページを試し読みした上で、自分のペースを決めることにします。",
                markup:
                  "なるほど！じゃあ{最初|さいしょ}の{十|じゅう}ページを{試|ため}し{読|よ}みした{上|うえ}で、{自分|じぶん}のペースを{決|き}めることにします。",
                en: "I see! Then after test-reading the first ten pages, I'll decide on my own pace.",
              },
            ],
          },
          {
            type: "scene",
            title: "Scene 2",
            location: "Planning the Hokkaido Route",
            lines: [
              {
                speaker: "Mika",
                jp: "ところで北海道って広いよ？三日間で札幌と小樽を回るには、ホテルの場所を先に決める必要があるね。",
                markup:
                  "ところで{北海道|ほっかいどう}って{広|ひろ}いよ？{三日間|みっかかん}で{札幌|さっぽろ}と{小樽|おたる}を{回|まわ}るには、ホテルの{場所|ばしょ}を{先|さき}に{決|き}める{必要|ひつよう}があるね。",
                en: "By the way, Hokkaido is huge, you know? To cover Sapporo and Otaru in three days, you'll need to decide your hotel location first.",
              },
              {
                speaker: "Leo",
                jp: "うん、予算と電車の時間をちゃんと比べた上で予約するつもり。おいしいスープカレーを食べるために、今から節約がんばるぞ！",
                markup:
                  "うん、{予算|よさん}と{電車|でんしゃ}の{時間|じかん}をちゃんと{比|くら}べた{上|うえ}で{予約|よやく}するつもり。おいしいスープカレーを{食|た}べるために、{今|いま}から{節約|せつやく}がんばるぞ！",
                en: "Yeah, I plan to book after properly comparing the budget and train times. In order to eat delicious soup curry, I'm going to work hard at saving starting right now!",
              },
              {
                speaker: "Kenji-san",
                jp: "旅行を成功させる上で、一番の敵は『深夜のコンビニスイーツ』かもしれないね。ほら、コーヒーお代わり。",
                markup:
                  "{旅行|りょこう}を{成功|せいこう}させる{上|うえ}で、{一番|いちばん}の{敵|てき}は『{深夜|しんや}のコンビニスイーツ』かもしれないね。ほら、コーヒーお{代|か}わり。",
                en: "When it comes to making a trip succeed, the number-one enemy might be 'late-night convenience-store sweets.' Here, a coffee refill.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Using ために with a potential or negative prevention verb",
            wrong: {
              jp: "忘れないために、ノートに書いておきます。",
              markup: "{忘|わす}れないために、ノートに{書|か}いておきます。",
              literal: "Negative prevention goals cannot take ために.",
            },
            right: {
              jp: "忘れないように、ノートに書いておきます。",
              markup: "{忘|わす}れないように、ノートに{書|か}いておきます。",
              en: "I'll write it down in my notebook so that I don't forget.",
            },
            explanation:
              "Negative goals (〜ない) and potential verbs (読める, 話せる, 見える) take 〜ように, NOT 〜ために.",
          },
          {
            type: "pitfall",
            title: "Using ために when the two clauses have different subjects",
            wrong: {
              jp: "子どもが分かるために、やさしい言葉で説明した。",
              markup: "{子|こ}どもが{分|わ}かるために、やさしい{言葉|ことば}で{説明|せつめい}した。",
              literal: "Non-volitional 分かる + different subjects clash with ために.",
            },
            right: {
              jp: "子どもが分かるように、やさしい言葉で説明した。",
              markup: "{子|こ}どもが{分|わ}かるように、やさしい{言葉|ことば}で{説明|せつめい}した。",
              en: "I explained it in simple words so that children could understand.",
            },
            explanation:
              "First, 分かる is non-volitional; second, 'children' (subject of A) and 'I' (subject of B) are different people. Both reasons require 〜ように!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ために",
        reading: "〜ために",
        meaning: "in order to ~ / for the sake of ~ (volitional, same subject)",
        note: "V(dict) / N+の + ために",
      },
      {
        word: "〜ように",
        reading: "〜ように",
        meaning: "so that ~ (potential, negative, non-volitional, or different subject)",
        note: "V(potential/non-volitional/ない) + ように",
      },
      {
        word: "〜には",
        reading: "〜には",
        meaning: "to do ~ / in order to ~ (what is required or effective)",
        note: "Often followed by 必要だ, かかる, いい, 欠かせない",
      },
      {
        word: "〜た上で",
        reading: "〜たうえで",
        meaning: "after doing ~ first / upon doing ~",
        note: "Formal prerequisite action before the main decision",
      },
      {
        word: "〜上で",
        reading: "〜うえで",
        meaning: "in doing ~ / when it comes to ~",
        note: "V(dict) / N+の + 上で",
      },
      {
        word: "貯金する",
        reading: "ちょきんする",
        meaning: "to save money",
        note: "Literally 'store money'",
      },
      {
        word: "挫折する",
        reading: "ざせつする",
        meaning: "to give up midway / suffer a setback",
        note: "途中で挫折しないように = so you don't burn out midway",
      },
      {
        word: "欠かせない",
        reading: "かかせない",
        meaning: "indispensable / essential",
        note: "Frequent partner of 〜には and 〜上で",
      },
      {
        word: "節約する",
        reading: "せつやくする",
        meaning: "to economize / cut back on spending",
        note: "Everyday partner of 貯金する",
      },
    ],
    miniChecks: [
      {
        id: "n3-l88-q1",
        prompt: "Choose the natural completion: 「日本語のニュースが聞き取れる（　　）、毎朝ラジオを聞いている。」",
        choices: ["ために", "ように", "上で", "せいで"],
        answerIndex: 1,
        explanation: "聞き取れる ('be able to catch by ear') is a potential verb, so it requires 〜ように.",
      },
      {
        id: "n3-l88-q2",
        prompt: "Which sentence uses 〜ために correctly?",
        choices: [
          "風邪が治るために薬を飲んだ。",
          "みんなに聞こえるためにマイクを使った。",
          "自分の店を開くために、十年間お金を貯めた。",
          "忘れないためにメモを取った。",
        ],
        answerIndex: 2,
        explanation:
          "開く ('open a shop') is a volitional action with the same subject ('I'), so 〜ために is spot-on. The other three are non-volitional, potential/different-subject, or negative.",
      },
      {
        id: "n3-l88-q3",
        prompt: "What does 〜た上で mean in 「全員の意見を聞いた上で、結論を出します。」?",
        choices: [
          "Without listening to everyone's opinions",
          "After first listening to everyone's opinions, we will reach a conclusion",
          "Because everyone had the same opinion",
          "Even if nobody shares an opinion",
        ],
        answerIndex: 1,
        explanation: "Vた + 上で marks a careful prerequisite step completed before taking the main action.",
      },
      {
        id: "n3-l88-q4",
        prompt: "Pick the best fit: 「健康を保つ（　　）、十分な睡眠と運動が欠かせません。」",
        choices: ["には", "せいで", "おかげで", "ことから"],
        answerIndex: 0,
        explanation: "V(dict) + には highlights what is required or essential (欠かせない) to achieve a goal.",
      },
    ],
    takeaway:
      "Use 〜ために for intentional actions with the same subject, 〜ように for potential, negative, non-volitional, or other-subject goals, 〜には to state what a goal requires, and 〜上で (past = after doing first; non-past = when it comes to) for polished N3 precision.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "Katsuyō (Conjugation)",
        action: "Check potential & negative verb forms",
        reason: "Fast recall of potential (読める, 話せる) and ない forms makes choosing 〜ように effortless.",
      },
      {
        file: "goi.html",
        name: "Goi (Vocabulary)",
        action: "Drill N3 planning & goal verbs",
        reason:
          "Practice verbs like 確認する, 相談する, 貯金する, and 節約する that pair naturally with 上で and ために.",
      },
    ],
  },
  "so-much-that-amari-kekka": {
    slug: "so-much-that-amari-kekka",
    hook: {
      setting: "Thursday evening — A cozy izakaya banquet room near Kichijōji Station, right before Leo's toast",
      text: "Every Japanese welcome party has one terrifying ritual: the impromptu speech (`乾杯の挨拶`). Leo has practiced his opening pun seventeen times in the bathroom mirror. Then thirty pairs of eyes turn toward him, a microphone is thrust into his hand, and—**`緊張のあまり`** (*out of sheer nervousness*)—his carefully crafted joke evaporates into thin air, leaving him saying, 'Let's all… become delicious!' Wait—don't panic! Half a second later, the entire room bursts out laughing, Buchō Takahashi raises his mug first, and **in the end (`結局`)**, Leo's accidental comedy becomes the highlight of the night. Today's lesson gives you the complete emotional arc of **overwhelming causes (`あまり・あまりにも`)** and **satisfying or dramatic conclusions (`結果・結局・ついに`)**.",
    },
    sections: [
      {
        id: "amari-and-amarinimo",
        heading: "1. Overwhelmed by Emotion: 〜あまり and あまりにも",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "At N5, `あまり〜ない` meant 'not very.' At N3, **`あまり`** flips on its dramatic cape and means **'so much that… / out of sheer excess of…'**! When an emotion, condition, or effort becomes so extreme that it triggers an unintended reaction (often slightly embarrassing, surprising, or beyond your control), **`〜あまり（に）`** is the exact literary-yet-vivid tool you need.",
              "Look at how cleanly **`〜あまり`** attaches: **`N + の + あまり`** (`緊張のあまり` 'out of sheer nervousness', `嬉しさのあまり` 'out of sheer joy', `驚きのあまり` 'in utter shock'), **`V(dictionary / た) + あまり`** (`考えすぎたあまり` 'from overthinking so much'), and **`な-adj + な + あまり`**. Notice that the second half is almost always an **unplanned, involuntary result** (`涙が出た`, `声が出なかった`, `倒れてしまった`)—never a calm, calculated plan!",
              "Its emphatic cousin **`あまりにも〜（ので / て）`** ('way too… / so excessively…') sits right in front of adjectives, nouns, or verbs to amplify the shock: **`あまりにも景色が美しくて、言葉が出なかった`** ('The scenery was so overwhelmingly beautiful that no words came out!').",
            ],
          },
          {
            type: "examples",
            title: "Overwhelmed by Emotion — Examples",
            items: [
              {
                jp: "合格の知らせを聞いて、嬉しさのあまり飛び上がってしまった。",
                markup:
                  "{合格|ごうかく}の{知|し}らせを{聞|き}いて、{嬉|うれ}しさのあまり{飛|と}び{上|あ}がってしまった。",
                en: "Hearing the news that I passed, I jumped up out of sheer joy.",
                literal: "passing-of news hearing, happiness-of excess-from jumped-up-unintentionally",
              },
              {
                jp: "仕事に集中しすぎたあまり、終電の時間をうっかり逃してしまった。",
                markup:
                  "{仕事|しごと}に{集中|しゅうちゅう}しすぎたあまり、{終電|しゅうでん}の{時間|じかん}をうっかり{逃|のが}してしまった。",
                en: "From focusing way too hard on work, I accidentally missed the last train.",
                literal: "work-on focused-too-much excess-from, last-train-of time inadvertently missed",
              },
              {
                jp: "その店のラーメンはあまりにもおいしくて、次の日もまた行ってしまった。",
                markup: "その{店|みせ}のラーメンはあまりにもおいしくて、{次|つぎ}の{日|ひ}もまた{行|い}ってしまった。",
                en: "That shop's ramen was so insanely delicious that I ended up going back the very next day too.",
                literal: "that shop-of ramen way-too delicious-and, next day-also again went",
              },
            ],
          },
        ],
      },
      {
        id: "kekka-sustained-outcome",
        heading: "2. After All That Effort: 〜た結果 and Nの結果",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now shift from sudden overwhelm to **the concrete result of a real process**: **`Vた + 結果`** or **`N + の + 結果`** ('as a result of…'). Use **`結果`** when someone investigated, debated, practiced, or experimented over time—and an objective outcome emerged at the end.",
              "Think of doctor checkups (`検査の結果`), team meetings (`話し合った結果`), or months of training (`毎日練習した結果`). Because **`結果`** reports an actual outcome that already happened, the main verb at the end is almost always in the **past tense** (`〜た`), and you don't use it for future requests or commands.",
            ],
          },
          {
            type: "examples",
            title: "After All That Effort — Examples",
            items: [
              {
                jp: "チームで何度も話し合った結果、新しいデザインを採用することになった。",
                markup:
                  "チームで{何度|なんど}も{話|はな}し{合|あ}った{結果|けっか}、{新|あたら}しいデザインを{採用|さいよう}することになった。",
                en: "As a result of discussing it many times as a team, it was decided that we would adopt the new design.",
                literal: "team-as many-times discussed result, new design adopt decided-became",
              },
              {
                jp: "半年かけて調査した結果、面白い傾向が見えてきた。",
                markup:
                  "{半年|はんとし}かけて{調査|ちょうさ}した{結果|けっか}、{面白|おもしろ}い{傾向|けいこう}が{見|み}えてきた。",
                en: "As a result of investigating over half a year, an interesting trend came into view.",
                literal: "half-year spending investigated result, interesting trend visible-came",
              },
            ],
          },
        ],
      },
      {
        id: "kekkyoku-vs-tsuini",
        heading: "3. After All vs. At Long Last: 結局 vs. ついに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "English translates both **`結局`** (`けっきょく`) and **`ついに`** as 'in the end / finally,' which makes them classic N3 trap twins! Yet their **emotional flavors** are night and day.",
              "**`結局`** means **'after all / ultimately / when all was said and done'**—often after a long debate, hesitation, or roundabout detour. It frequently carries a realistic, slightly wry shrug: 'We argued for two hours about where to eat, and **`結局`** ended up at our usual ramen shop!' (`さんざん迷ったけれど、結局いつもの店にした`).",
              "**`ついに`** means **'at long last / finally (after a long wait or dramatic buildup)'**—carrying genuine **weight, emotion, or climax**! It works for triumphant breakthroughs (`ついに富士山に登った！` 'I finally climbed Mt. Fuji!') *and* for heavy, long-feared turning points (`ついにその日が来てしまった` 'That day has finally arrived'). Notice that **`ついに`** pairs best with a **big milestone**, never with trivial everyday chores (don't say `ついに歯を磨いた` unless you haven't brushed since 2019!).",
            ],
          },
          {
            type: "examples",
            title: "After All vs. At Long Last — Examples",
            items: [
              {
                jp: "三時間も迷ったけれど、結局いちばん最初に見たコートを買った。",
                markup:
                  "{三時間|さんじかん}も{迷|まよ}ったけれど、{結局|けっきょく}いちばん{最初|さいしょ}に{見|み}たコートを{買|か}った。",
                en: "I agonized for three whole hours, yet in the end I bought the very first coat I saw.",
                literal: "three-hours-even hesitated-but, after-all very first saw coat bought",
              },
              {
                jp: "何年も夢見ていた自分のカフェを、ついにオープンすることができた。",
                markup: "{何年|なんねん}も{夢見|ゆめみ}ていた{自分|じぶん}のカフェを、ついにオープンすることができた。",
                en: "I was finally able to open my own café that I had dreamed of for years.",
                literal: "many-years-even dreamed-of own café, at-long-last open-do could",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "結局 vs. ついに vs. やっと",
            body: "結局 = after twists, hesitation, or debate ('when all was said and done'). ついに = dramatic milestone or long-awaited climax (positive OR negative). やっと = warm relief after hard effort ('phew, finally made it!').",
          },
        ],
      },
      {
        id: "izakaya-toast-scene",
        heading: "4. Story Time: The Toast That Accidentally Stole the Show",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step into the lively tatami room of Izakaya Take-chan as Leo survives his first company toast—putting `緊張のあまり`, `あまりにも`, `練習した結果`, `結局`, and `ついに` through a hilarious real-life workout.",
              "Notice the emotional rhythm across both scenes: first, the build-up of nerves (`緊張のあまり`) and overwhelming warmth (`あまりにも温かくて`); then the concrete payoff of preparation (`練習した結果`); and finally the comic contrast between realistic **`結局`** ('after all that practicing, I went completely off-script!') and triumphant **`ついに`** ('at long last, you've officially debuted as our team's toastmaster!'). That contrast is pure N3 gold.",
              "Keep one extra listening clue in mind as you read: **`〜あまり`** loves pairing with **abstract emotion nouns** (`嬉しさのあまり`, `悔しさのあまり`, `驚きのあまり`, `不安のあまり`)—notice how turning an い-adjective into a `-さ` noun (`嬉しい → 嬉しさ`, `恥ずかしい → 恥ずかしさ`) lets you drop it right before `のあまり` effortlessly! Meanwhile, whenever you see **`〜た結果`** in an N3 reading passage, expect an **objective, factual summary** of what happened after a trial, survey, or experiment—never a wish or command. Master the difference between emotional overflow (`あまり`), concrete process payoff (`結果`), wry bottom-line wrap-up (`結局`), and dramatic climax (`ついに`), and every Japanese story you tell will land with real comedic and emotional timing!",
            ],
          },
          {
            type: "scene",
            title: "Scene 1",
            location: "Izakaya Banquet Room — Microphone Meltdown",
            lines: [
              {
                speaker: "Leo",
                jp: "えー、本日はお集まりいただき……あ、あの、みんなで楽しく、おいしくなりましょう！乾杯！",
                markup:
                  "えー、{本日|ほんじつ}はお{集|あつ}まりいただき……あ、あの、みんなで{楽|たの}しく、おいしくなりましょう！{乾杯|かんぱい}！",
                en: "Uh, thank you for gathering today… um, let's all happily… become delicious! Cheers!",
              },
              {
                speaker: "Sato-san",
                jp: "ぶはっ！『おいしくなりましょう』って、私たちが料理になるの！？最高だよ、レオ君！乾杯！",
                markup:
                  "ぶはっ！『おいしくなりましょう』って、{私|わたし}たちが{料理|りょうり}になるの！？{最高|さいこう}だよ、レオ{君|くん}！{乾杯|かんぱい}！",
                en: "Pffft! 'Let's become delicious'—are WE turning into the food?! That's brilliant, Leo! Cheers!",
              },
              {
                speaker: "Leo",
                jp: "うう……緊張のあまり、鏡の前で十七回も練習した挨拶が全部飛んでしまいました……。",
                markup:
                  "うう……{緊張|きんちょう}のあまり、{鏡|かがみ}の{前|まえ}で{十七回|じゅうななかい}も{練習|れんしゅう}した{挨拶|あいさつ}が{全部|ぜんぶ}{飛|と}んでしまいました……。",
                en: "Ugh… out of sheer nervousness, the speech I practiced seventeen times in front of the mirror completely flew out of my head…",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "いいじゃないか。場があまりにも和やかになったおかげで、新人もすぐ打ち解けたよ。結局、飾らない一言が一番効くんだな。",
                markup:
                  "いいじゃないか。{場|ば}があまりにも{和|なご}やかになったおかげで、{新人|しんじん}もすぐ{打|う}ち{解|と}けたよ。{結局|けっきょく}、{飾|かざ}らない{一言|ひとこと}が{一番|いちばん}{効|き}くんだな。",
                en: "What's wrong with that? Because the atmosphere became so overwhelmingly warm, even the new hires relaxed right away. In the end, an unscripted line works best.",
              },
            ],
          },
          {
            type: "scene",
            title: "Scene 2",
            location: "Walking Home Past Kichijōji Park",
            lines: [
              {
                speaker: "Mika",
                jp: "それで、一週間も準備した結果、『おいしくなりましょう』で伝説を作ったわけ？",
                markup:
                  "それで、{一週間|いっしゅうかん}も{準備|じゅんび}した{結果|けっか}、『おいしくなりましょう』で{伝説|でんせつ}を{作|つく}ったわけ？",
                en: "So as a result of preparing for a whole week, you created a legend with 'let's become delicious'?",
              },
              {
                speaker: "Leo",
                jp: "笑わないでよ！でも、みんながあまりにも優しくて、恥ずかしさのあまり泣きそうだったのに、結局すごく楽しかったんだ。",
                markup:
                  "{笑|わら}わないでよ！でも、みんながあまりにも{優|やさ}しくて、{恥|は}ずかしさのあまり{泣|な}きそうだったのに、{結局|けっきょく}すごく{楽|たの}しかったんだ。",
                en: "Don't laugh! Everyone was so overwhelmingly kind, though, that even though I almost cried out of sheer embarrassment, in the end I had a blast.",
              },
              {
                speaker: "Mika",
                jp: "よかったね！これでレオ君もついに日本の飲み会マスターの仲間入りだ。",
                markup:
                  "よかったね！これでレオ{君|くん}もついに{日本|にほん}の{飲|の}み{会|かい}マスターの{仲間入|なかまい}りだ。",
                en: "Good for you! With this, you've finally joined the ranks of Japanese nomikai masters.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Using 〜あまり with an intentional, calm plan",
            wrong: {
              jp: "日本語が上手になりたいあまり、毎日三時間勉強しようと思う。",
              markup:
                "{日本語|にほんご}が{上手|じょうず}になりたいあまり、{毎日|まいにち}{三時間|さんじかん}{勉強|べんきょう}しようと{思|おも}う。",
              literal: "〜あまり cannot pair with a calm volitional plan like 〜しようと思う.",
            },
            right: {
              jp: "日本語が上手になりたいあまり、夜遅くまで勉強しすぎて寝坊してしまった。",
              markup:
                "{日本語|にほんご}が{上手|じょうず}になりたいあまり、{夜遅|よるおそ}くまで{勉強|べんきょう}しすぎて{寝坊|ねぼう}してしまった。",
              en: "Wanting so badly to get good at Japanese, I studied way too late and overslept.",
            },
            explanation:
              "〜あまり expresses an extreme state spilling over into an unintended or dramatic outcome (often paired with 〜てしまった), not a calm future resolution.",
          },
          {
            type: "pitfall",
            title: "Using ついに for a minor, unremarkable routine",
            wrong: {
              jp: "昨日は忙しかったが、ついにコンビニでおにぎりを買った。",
              markup: "{昨日|きのう}は{忙|いそが}しかったが、ついにコンビニでおにぎりを{買|か}った。",
              literal: "Makes buying an onigiri sound like scaling Mt. Everest!",
            },
            right: {
              jp: "昨日は忙しくて店を回れず、結局コンビニでおにぎりを買った。",
              markup:
                "{昨日|きのう}は{忙|いそが}しくて{店|みせ}を{回|まわ}れず、{結局|けっきょく}コンビニでおにぎりを{買|か}った。",
              en: "Yesterday I was too busy to check out restaurants, so in the end I bought a rice ball at the convenience store.",
            },
            explanation:
              "Buying a convenience-store onigiri is a practical fallback ('after all / in the end' → 結局), not a dramatic climax (ついに).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜あまり",
        reading: "〜あまり",
        meaning: "so much that ~ / out of sheer excess of ~",
        note: "Nの / V(dict・た) / な-adjな + あまり",
      },
      {
        word: "あまりにも",
        reading: "あまりにも",
        meaning: "way too ~ / so overwhelmingly ~",
        note: "Strong adverbial intensifier before adjectives or verbs",
      },
      {
        word: "〜た結果",
        reading: "〜たけっか",
        meaning: "as a result of ~",
        note: "Reports the concrete outcome of a process or effort",
      },
      {
        word: "結局",
        reading: "けっきょく",
        meaning: "in the end / after all / ultimately",
        note: "Often follows hesitation, debate, or a detour",
      },
      {
        word: "ついに",
        reading: "ついに",
        meaning: "finally / at long last (dramatic milestone)",
        note: "Used for major breakthroughs or long-awaited turning points",
      },
      {
        word: "緊張",
        reading: "きんちょう",
        meaning: "nervousness / tension",
        note: "Classic N3 pair: 緊張のあまり",
      },
      {
        word: "和やか",
        reading: "なごやか",
        meaning: "warm / harmonious / relaxed (atmosphere)",
        note: "な-adjective; 和やかな雰囲気",
      },
      {
        word: "打ち解ける",
        reading: "うちとける",
        meaning: "to open up / warm up to someone",
        note: "Ichidan verb; natural for social gatherings",
      },
      {
        word: "仲間入り",
        reading: "なかまいり",
        meaning: "joining the ranks / becoming one of the group",
        note: "〜の仲間入りをする",
      },
    ],
    miniChecks: [
      {
        id: "n3-l89-q1",
        prompt: "Fill the blank: 「急いでいた（　　）、家の鍵を閉めるのを忘れてしまった。」",
        choices: ["おかげで", "あまり", "上で", "には"],
        answerIndex: 1,
        explanation: "Vた + あまり expresses being so rushed that an unintended mistake happened.",
      },
      {
        id: "n3-l89-q2",
        prompt: "Which sentence uses 結局 most naturally?",
        choices: [
          "何年も練習して、結局オリンピックで金メダルを取った！",
          "いろいろな店を調べたけれど、結局いつもの喫茶店に落ち着いた。",
          "結局のあまり、声が出なかった。",
          "結局、明日晴れますように。",
        ],
        answerIndex: 1,
        explanation:
          "結局 shines after deliberation or searching ('after all that, we ended up back at our usual café'). The Olympic gold medal calls for ついに!",
      },
      {
        id: "n3-l89-q3",
        prompt: "Which clause naturally completes 「病院で詳しく検査した結果、〜」?",
        choices: [
          "ゆっくり休んでください。",
          "特に異常はないことが分かった。",
          "もっと運動しましょう。",
          "病院へ行くつもりだ。",
        ],
        answerIndex: 1,
        explanation: "〜た結果 reports an objective outcome that emerged from the process—usually in past tense.",
      },
      {
        id: "n3-l89-q4",
        prompt: "What nuance does あまりにも add in 「その映画はあまりにも感動的で、最後まで涙が止まらなかった」?",
        choices: [
          "The movie was not very moving.",
          "The movie was overwhelmingly / excessively moving.",
          "The movie was only moving at the very end.",
          "The movie was shorter than expected.",
        ],
        answerIndex: 1,
        explanation:
          "Unlike N5 あまり〜ない ('not very'), あまりにも intensifies a positive or negative degree to an overwhelming level.",
      },
    ],
    takeaway:
      "Capture emotional overflow with 〜あまり and あまりにも, report hard-earned process outcomes with 〜た結果, shrug at roundabout endings with 結局, and spotlight long-awaited milestones with ついに.",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi (Vocabulary)",
        action: "Study N3 emotion & outcome nouns",
        reason: "Pair nouns like 緊張, 驚き, 喜び, and 調査 directly with 〜のあまり and 〜の結果.",
      },
      {
        file: "kanji-kuizu.html",
        name: "Kanji Quiz",
        action: "Drill N3 kanji in 結果・結局・緊張",
        reason: "Lock in the high-frequency kanji compounds that appear constantly in N3 reading passages.",
      },
    ],
  },
  "timing-uchini-saichuu-tochuu": {
    slug: "timing-uchini-saichuu-tochuu",
    hook: {
      setting: "Saturday morning — Leo's tiny kitchen, then the walk down Nakamichi-dōri toward Kichijōji Station",
      text: "Saturday morning is a masterclass in Japanese timing—and Leo manages to trigger four different N3 time expressions before 10:00 AM! First, Mika texts a warning about his buttered toast: **`冷めないうちに食べてね`** ('Eat it *before* it gets cold!'). Next, the exact second he steps into the shower with shampoo in his eyes, his phone rings—**`シャワーを浴びている最中に`** ('right in the middle of showering!'). Minutes later, walking to the station, he spots Kenji-san carrying a giant box of roasted beans **`駅へ向かう途中で`** ('on the way to the station'). And when they pass a sign on the community bulletin board reading **`ご利用の際に`** ('on the occasion of using this facility'), all four N3 timing tools snap into crystal focus!",
    },
    sections: [
      {
        id: "uchini-fleeting-window",
        heading: "1. Catch the Window Before It Closes: 〜うちに and 〜ないうちに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`〜うちに`** ('while… / before…') is all about **fleeting windows of opportunity**—doing something *while* a favorable condition still holds, **before** it inevitably changes! Think of hot ramen (`温かいうちに`), youth (`若いうちに`), or living in Japan (`日本にいるうちに`). If you wait too long, the moment passes!",
              "Its negative twin **`Vない + うちに`** translates seamlessly as **'before [unwanted change] happens'**: `雨が降らないうちに帰ろう` ('Let's head home before it starts raining'), `忘れないうちにメモしよう` ('Let's jot it down before I forget'). Attachment follows standard noun-modifier rules (`Vる / Vている / Vない`, `い-adj`, `な-adj + な`, `N + の` + `うちに`).",
              "Bonus N3 superpower: **`Vている + うちに`** also describes a **gradual, unconscious change** that sneaks up on you while you're absorbed in an activity—like `日本語で日記を書いているうちに、漢字が自然に覚えられた` ('While keeping a diary in Japanese, I gradually picked up kanji without even noticing!').",
            ],
          },
          {
            type: "examples",
            title: "Catch the Window Before It Closes — Examples",
            items: [
              {
                jp: "外が暗くならないうちに、洗濯物を取り込んでおこう。",
                markup: "{外|そと}が{暗|くら}くならないうちに、{洗濯物|せんたくもの}を{取|と}り{込|こ}んでおこう。",
                en: "Let's bring the laundry inside before it gets dark outside.",
                literal: "outside dark-not-become while-before, laundry bring-in-in-advance-let's",
              },
              {
                jp: "日本に住んでいるうちに、一度は京都の紅葉を見に行きたい。",
                markup:
                  "{日本|にほん}に{住|す}んでいるうちに、{一度|いちど}は{京都|きょうと}の{紅葉|こうよう}を{見|み}に{行|い}きたい。",
                en: "While I'm living in Japan, I want to go see Kyoto's autumn leaves at least once.",
                literal: "Japan-in living-am while, one-time-at-least Kyoto-of autumn-leaves see-to want-to-go",
              },
              {
                jp: "何度も聴いているうちに、その曲の歌詞をすっかり覚えてしまった。",
                markup:
                  "{何度|なんど}も{聴|き}いているうちに、その{曲|きょく}の{歌詞|かし}をすっかり{覚|おぼ}えてしまった。",
                en: "While listening to it over and over, I ended up memorizing the song's lyrics completely.",
                literal: "many-times listening-was while, that song-of lyrics completely memorized",
              },
            ],
          },
        ],
      },
      {
        id: "saichuu-awkward-interruption",
        heading: "2. Right at the Peak (Usually Interrupted!): 〜最中に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet **`〜最中に / 〜最中だ`** (`さいちゅうに` — literally 'at the very peak/midst of'). Unlike gentle `間に` ('during'), **`〜最中に`** zooms in on the **dead center of an active, ongoing event**—and 90% of the time on JLPT N3, **something unexpected or inconvenient interrupts it!**",
              "Attach **`最中に`** to **`Vている`** (`シャワーを浴びている最中に` 'right in the middle of taking a shower') or an **action noun + の** (`会議の最中に` 'right in the middle of the meeting', `食事の最中に` 'right in the middle of dinner'). Remember: because `最中に` requires an activity with a clear peak in progress, **never use it with static states** like `日本にいる最中に` or `休みの最中に`—those belong to `間に` or `うちに`!",
            ],
          },
          {
            type: "examples",
            title: "Right at the Peak (Usually Interrupted!) — Examples",
            items: [
              {
                jp: "大事なプレゼンの最中に、突然プロジェクターの電源が切れてしまった。",
                markup:
                  "{大事|だいじ}なプレゼンの{最中|さいちゅう}に、{突然|とつぜん}プロジェクターの{電源|でんげん}が{切|き}れてしまった。",
                en: "Right in the middle of an important presentation, the projector suddenly lost power.",
                literal: "important presentation-of dead-middle-in, suddenly projector-of power cut-off-regrettably",
              },
              {
                jp: "ちょうどご飯を食べている最中に、宅配便が届いた。",
                markup:
                  "ちょうどご{飯|はん}を{食|た}べている{最中|さいちゅう}に、{宅配便|たくはいびん}が{届|とど}いた。",
                en: "Right in the middle of eating dinner, a delivery package arrived.",
                literal: "just meal eating-am peak-middle-in, home-delivery arrived",
              },
            ],
          },
        ],
      },
      {
        id: "tochuu-and-saini",
        heading: "3. On the Way & Formal Occasions: 〜途中で and 〜際に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`〜途中で / 〜途中に`** (`とちゅうで・とちゅうに`) means **'on the way to… / halfway through…'**. Use it for **journeys from A to B** (`学校へ行く途中で` 'on the way to school', `帰る途中で` 'on the way home') or **unfinished processes** (`映画を見ている途中で寝てしまった` 'I fell asleep halfway through the movie'). Attach it to **`V(dictionary / ている)`** or **`N + の`** (`通勤の途中で`).",
              "Notice the tiny nuance between **`途中で`** (marks the place/stage where you perform an action: `帰る途中で牛乳を買った` — 'I bought milk on the way home') and **`途中に`** (often points to a location or sudden event along the route: `駅の途中にパン屋がある` — 'There's a bakery on the way to the station').",
              "Finally, meet polite, official **`〜際に / 〜際は`** (`さいに` — 'on the occasion of / when'). It is the formal, business-and-signage twin of `とき（に）`, attaching to **`V(dictionary / た)`** or **`N + の`**: **`お帰りの際は、忘れ物にご注意ください`** ('When heading home, please watch out for forgotten belongings'). You will spot **`際に`** on every train announcement, hotel elevator, and application form in Japan!",
            ],
          },
          {
            type: "examples",
            title: "On the Way & Formal Occasions — Examples",
            items: [
              {
                jp: "会社から帰る途中で、駅前のパン屋に寄ってクロワッサンを買った。",
                markup:
                  "{会社|かいしゃ}から{帰|かえ}る{途中|とちゅう}で、{駅前|えきまえ}のパン{屋|や}に{寄|よ}ってクロワッサンを{買|か}った。",
                en: "On the way home from work, I stopped by the bakery in front of the station and bought croissants.",
                literal: "company-from return way-on, station-front bakery-at stop-by croissant bought",
              },
              {
                jp: "海外へ旅行される際には、パスポートの有効期限をご確認ください。",
                markup:
                  "{海外|かいがい}へ{旅行|りょこう}される{際|さい}には、パスポートの{有効期限|ゆうこうきげん}をご{確認|かくにん}ください。",
                en: "When traveling abroad, please verify your passport's expiration date.",
                literal: "overseas-to travel-honorific occasion-on, passport-of expiration-date verify-please",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four N3 Timing Lenses Side by Side",
            body: "うちに = before a window closes (or gradual change). 最中に = right at the peak of an active event (usually interrupted). 途中で = on the way / halfway through. 際に = formal 'when / on the occasion of'.",
          },
        ],
      },
      {
        id: "saturday-morning-scene",
        heading: "4. Story Time: Cold Toast, Mid-Shower Calls & Roasted Beans",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Follow Leo's chaotic Saturday morning from his breakfast table to Nakamichi-dōri as `うちに`, `最中に`, `途中で`, and `際に` turn one ordinary errand into an unforgettable N3 timing showcase.",
              "Pay special attention to how smoothly the four timing expressions divide up the morning: `冷めないうちに` and `雨が降らないうちに` urge action before a window shuts; `シャワーを浴びている最中に` captures the classic comic interruption; `駅へ向かう途中で` frames a chance street encounter; and `お出かけの際に` brings authentic polite Japanese signage and customer-service tone into the scene. Notice also how `話しているうちに` slips in the gradual-change use of `うちに`—giving you every N3 nuance in one compact story!",
              "One final JLPT N3 exam tip before you jump into the scenes: compare **`〜間に`** (N4) with **`〜うちに`** (N3)! Both can translate as 'while,' yet **`間に`** is neutral about time passing (`夏休みの間に旅行する` — 'travel during summer vacation'), whereas **`うちに`** adds a subtle sense of **urgency or change** (`若いうちに旅行する` — 'travel *while you're still young*, before that chapter slips away!'). Similarly, **`途中で`** marks *where* along a journey or process something happened, while **`最中に`** spotlights *how awkward or sudden* the interruption was right at peak action—and **`際に`** elevates everyday 'when' into polished business or signage Japanese you'll hear every single day on Tokyo trains, hotel elevators, and official announcements. Keep all four timing lenses handy and you'll never miss a single N3 time nuance!",
            ],
          },
          {
            type: "scene",
            title: "Scene 1",
            location: "Leo's Apartment — The Mid-Shower Phone Ring",
            lines: [
              {
                speaker: "Leo",
                jp: "もしもし、ミカさん？ごめん、ちょうどシャワーを浴びている最中だったんだ！髪に泡がついたまま出ちゃった。",
                markup:
                  "もしもし、ミカさん？ごめん、ちょうどシャワーを{浴|あ}びている{最中|さいちゅう}だったんだ！{髪|かみ}に{泡|あわ}がついたまま{出|で}ちゃった。",
                en: "Hello, Mika? Sorry, I was right in the middle of taking a shower! I answered with foam still in my hair.",
              },
              {
                speaker: "Mika",
                jp: "あはは、ごめんごめん！今日のフリーマーケット、雨が降らないうちに早めに行こうと思って。あ、朝ごはんは冷めないうちにちゃんと食べてね。",
                markup:
                  "あはは、ごめんごめん！{今日|きょう}のフリーマーケット、{雨|あめ}が{降|ふ}らないうちに{早|はや}めに{行|い}こうと{思|おも}って。あ、{朝|あさ}ごはんは{冷|さ}めないうちにちゃんと{食|た}べてね。",
                en: "Ahaha, sorry, sorry! For today's flea market, I figured we should go early before it starts raining. Oh, and make sure you eat breakfast before it gets cold!",
              },
              {
                speaker: "Leo",
                jp: "了解！じゃあ三十分後に駅でね。急いで支度するよ。",
                markup:
                  "{了解|りょうかい}！じゃあ{三十分後|さんじっぷんご}に{駅|えき}でね。{急|いそ}いで{支度|したく}するよ。",
                en: "Got it! See you at the station in thirty minutes. I'll hurry and get ready.",
              },
            ],
          },
          {
            type: "scene",
            title: "Scene 2",
            location: "Nakamichi-dōri — Chance Encounter with Kenji-san",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "おや、レオ君！駅へ向かう途中かい？今日はずいぶん元気そうだね。",
                markup:
                  "おや、レオ{君|くん}！{駅|えき}へ{向|む}かう{途中|とちゅう}かい？{今日|きょう}はずいぶん{元気|げんき}そうだね。",
                en: "Oh, Leo! On your way to the station? You look awfully energetic today.",
              },
              {
                speaker: "Leo",
                jp: "健司さん、おはようございます！ミカさんとフリマに行くんです。あ、その箱、重そうですね。店の前まで持ちますよ！",
                markup:
                  "{健司|けんじ}さん、おはようございます！ミカさんとフリマに{行|い}くんです。あ、その{箱|はこ}、{重|おも}そうですね。{店|みせ}の{前|まえ}まで{持|も}ちますよ！",
                en: "Good morning, Kenji-san! I'm heading to a flea market with Mika. Oh, that box looks heavy—let me carry it to your shop!",
              },
              {
                speaker: "Kenji-san",
                jp: "ありがとう、助かるよ。ほら、ちょうど焙煎したばかりの豆なんだ。お帰りの際に、ぜひお店にも寄っていきなさい。",
                markup:
                  "ありがとう、{助|たす}かるよ。ほら、ちょうど{焙煎|ばいせん}したばかりの{豆|まめ}なんだ。お{帰|かえ}りの{際|さい}に、ぜひお{店|みせ}にも{寄|よ}っていきなさい。",
                en: "Thanks, that's a huge help. Look, these are freshly roasted beans. On your way back, please be sure to stop by the shop too.",
              },
              {
                speaker: "Leo",
                jp: "わあ、いい香り！健司さんと話しているうちに、コーヒーが飲みたくてたまらなくなってきました。",
                markup:
                  "わあ、いい{香|かお}り！{健司|けんじ}さんと{話|はな}しているうちに、コーヒーが{飲|の}みたくてたまらなくなってきました。",
                en: "Whoa, what a great aroma! While chatting with you, Kenji-san, I've become overwhelmingly eager for a cup of coffee.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Using 最中に with a static state instead of an active event",
            wrong: {
              jp: "日本にいる最中に、たくさんの友達を作りたい。",
              markup: "{日本|にほん}にいる{最中|さいちゅう}に、たくさんの{友達|ともだち}を{作|つく}りたい。",
              literal: "Static states like いる cannot take 最中に.",
            },
            right: {
              jp: "日本にいるうちに、たくさんの友達を作りたい。",
              markup: "{日本|にほん}にいるうちに、たくさんの{友達|ともだち}を{作|つく}りたい。",
              en: "While I'm in Japan, I want to make lots of friends.",
            },
            explanation:
              "最中に only works with active, ongoing events (食事の最中, 会議の最中, 浴びている最中) and usually signals an interruption. For a period/opportunity window like 'while in Japan,' use うちに (or 間に).",
          },
          {
            type: "pitfall",
            title: "Using 際に for casual, unplanned interruptions",
            wrong: {
              jp: "寝ている際に、大きな地震が起きた。",
              markup: "{寝|ね}ている{際|さい}に、{大|おお}きな{地震|じしん}が{起|お}きた。",
              literal: "際に sounds stiff and unnatural for sudden mid-sleep interruptions.",
            },
            right: {
              jp: "寝ている最中に、大きな地震が起きた。",
              markup: "{寝|ね}ている{最中|さいちゅう}に、{大|おお}きな{地震|じしん}が{起|お}きた。",
              en: "Right in the middle of sleeping, a big earthquake struck.",
            },
            explanation:
              "際に is formal and used for planned or official occasions (ご来店の際に, 申し込む際に). For a sudden interruption mid-activity, 最中に is the natural choice.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜うちに",
        reading: "〜うちに",
        meaning: "while ~ / before ~ (fleeting window or gradual change)",
        note: "Vる・ている・ない / い-adj / な-adjな / Nの + うちに",
      },
      {
        word: "〜最中に",
        reading: "〜さいちゅうに",
        meaning: "right in the middle of ~ (often interrupted)",
        note: "Vている / action-Nの + 最中に",
      },
      {
        word: "〜途中で",
        reading: "〜とちゅうで",
        meaning: "on the way to ~ / halfway through ~",
        note: "V(dict・ている) / Nの + 途中で",
      },
      {
        word: "〜際に",
        reading: "〜さいに",
        meaning: "when ~ / on the occasion of ~ (formal)",
        note: "V(dict・た) / Nの + 際に; common in signage & business",
      },
      {
        word: "冷める",
        reading: "さめる",
        meaning: "to cool down (food, tea, enthusiasm)",
        note: "Ichidan verb; 冷めないうちに = before it gets cold",
      },
      {
        word: "洗濯物",
        reading: "せんたくもの",
        meaning: "laundry / clothes to wash or dry",
        note: "洗濯物を取り込む = bring the laundry in",
      },
      {
        word: "宅配便",
        reading: "たくはいびん",
        meaning: "home parcel delivery",
        note: "Classic N3 interruption: 食事の最中に宅配便が届いた",
      },
      {
        word: "有効期限",
        reading: "ゆうこうきげん",
        meaning: "expiration date (passport, ticket, coupon)",
        note: "Frequent in formal 際に notices",
      },
      {
        word: "支度する",
        reading: "したくする",
        meaning: "to get ready / make preparations",
        note: "Everyday word for getting ready to head out",
      },
    ],
    miniChecks: [
      {
        id: "n3-l90-q1",
        prompt: "Choose the best fit: 「忘れない（　　）、今のうちにノートにメモしておこう。」",
        choices: ["最中に", "うちに", "途中で", "際に"],
        answerIndex: 1,
        explanation: "Vない + うちに means 'before [forgetting] happens'—catching the window before it closes.",
      },
      {
        id: "n3-l90-q2",
        prompt: "Which timing expression fits best: 「大事な電話をしている（　　）、急にスマホの充電が切れた！」?",
        choices: ["うちに", "最中に", "際に", "おかげで"],
        answerIndex: 1,
        explanation:
          "A sudden interruption right at the peak of an active phone call is the textbook home of 〜最中に.",
      },
      {
        id: "n3-l90-q3",
        prompt: "Complete the formal station announcement: 「お降りの（　　）、足元にご注意ください。」",
        choices: ["最中に", "うちに", "際は", "途中で"],
        answerIndex: 2,
        explanation: "お降りの際は ('When getting off [the train]') is classic formal 際に / 際は usage.",
      },
      {
        id: "n3-l90-q4",
        prompt: "What is happening in 「散歩しているうちに、いつの間にか雨が止んでいた」?",
        choices: [
          "The rain interrupted the walk.",
          "While walking, the rain gradually stopped without the speaker noticing.",
          "The speaker went home before it rained.",
          "The speaker stopped halfway through the walk.",
        ],
        answerIndex: 1,
        explanation:
          "Vている + うちに also captures a gradual, unnoticed change occurring while another activity is underway.",
      },
    ],
    takeaway:
      "Master all four N3 time lenses: catch fleeting opportunities (or gradual changes) with 〜うちに, mark awkward mid-action interruptions with 〜最中に, describe journeys or half-finished actions with 〜途中で, and handle formal occasions with 〜際に.",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi (Vocabulary)",
        action: "Review N3 daily-life & formal notice terms",
        reason: "Reinforce 宅配便, 有効期限, 支度, and 洗濯物 alongside their natural timing connectors.",
      },
      {
        file: "fumitoki.html",
        name: "Fumitoki (Sentence Breakdown)",
        action: "Compare N3 time clauses side by side",
        reason: "Inspect how うちに, 最中に, 途中で, and 際に attach to verbs and nouns in full sentences.",
      },
    ],
  },
};
