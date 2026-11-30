// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "compound-verbs-part-1": {
    slug: "compound-verbs-part-1",
    hook: {
      setting:
        "Friday noon · Tackling a legendary 'jumbo bowl' at a Kichijōji ramen shop, then polishing a team proposal",
      text: "Here is the biggest vocabulary cheat code in intermediate Japanese: instead of memorizing 500 separate verbs, snap **five reusable suffixes** straight onto ANY verb's **`ます`-stem**! Watch Leo conquer a mountain of ramen to the very last drop (**`食べ切る`**), admit there are **too many pages to finish reading** tonight (**`読み切れない`**), **rewrite** a messy email (**`書き直す`**), **talk things out together** with Sato-san (**`話し合う`**), and finally **polish the proposal to completion** (**`作り上げる`**). Welcome to Compound Verbs Part 1!",
    },
    sections: [
      {
        id: "kiru-and-kirenai",
        heading: "1. All the Way to the Finish (〜切る) vs. Too Much to Finish (〜切れない)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Snap **`〜切る`** (`きる` — literally 'cut cleanly through') onto a verb's **`ます`-stem** to mean **'do something completely to the very end!'** Picture finishing a marathon (**`走り切る`**), reading a 600-page novel cover to cover (**`読み切る`**), draining your phone battery to 0% (**`使い切る`**), or being 100% exhausted (**`疲れ切る`**)!",
              "Now flip it into negative potential **`〜切れない`** (`きれない`), and you get one of the most expressive phrases in Japanese: **'there's so much of it that I can't possibly finish!'** **`こんなにたくさん、一人では食べ切れないよ`** ('There's so much here, I can't possibly finish eating it alone!'), **`数え切れないほどの星`** ('stars too numerous to count!'), **`言い切れない`** ('can't say for 100% certain'). One stem + `切る / 切れない` instantly unlocks dozens of vivid intermediate verbs!",
            ],
          },
          {
            type: "examples",
            title: "Finishing 100% (〜切る) vs. Overwhelming Amount (〜切れない)",
            items: [
              {
                jp: "初めてのフルマラソンだったけれど、最後まで自分の足で走り切った！",
                markup:
                  "{初|はじ}めてのフルマラソンだったけれど、{最後|さいご}まで{自分|じぶん}の{足|あし}で{走|はし}り{切|き}った！",
                en: "It was my first full marathon, yet I ran all the way to the finish line on my own two feet!",
                literal: "First full-marathon was-but, end-until own feet-on ran-completely!",
              },
              {
                jp: "机の上に積み上がった書類は、今日中にはとても読み切れない。",
                markup:
                  "{机|つくえ}の{上|うえ}に{積|つ}み{上|あ}がった{書類|しょるい}は、{今日中|きょうじゅう}にはとても{読|よ}み{切|き}れない。",
                en: "I can't possibly finish reading the documents piled up on my desk by the end of today.",
                literal: "Desk-of top-on piled-up documents, today-within cannot-possibly read-completely.",
              },
            ],
          },
        ],
      },
      {
        id: "ageru-and-naosu",
        heading: "2. Polish to Completion (〜上げる) & Do Over Better (〜直す)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Two more workplace-and-craft superstars snap right onto the **`ます`-stem**:",
              "• **`V(ます-stem) + 上げる`** (`あげる` — transitive; intransitive twin **`〜上がる`**): means **'bring a creation all the way up to a finished masterpiece!'** **`レポートを書き上げる`** ('finish writing the report'), **`みんなで企画を作り上げる`** ('build the project up to completion together'), **`パンがこんがり焼き上がった`** ('the bread finished baking to a golden brown!'). Notice how **`〜上げる`** celebrates a proud, completed artifact!\n• **`V(ます-stem) + 直す`** (`なおす` — 'redo [action] properly / try again to fix it'): **`メールを書き直す`** ('rewrite the email'), **`計画を見直す`** ('re-examine / revise the plan'), **`考え直す`** ('rethink / reconsider'), **`やり直す`** ('redo from scratch'). Unlike `もう一度`, **`〜直す`** specifically implies **fixing or improving** the first attempt!",
            ],
          },
          {
            type: "examples",
            title: "Completing Creations (〜上げる) & Polishing Again (〜直す)",
            items: [
              {
                jp: "三か月かけて、ようやく新しいアプリの試作品を作り上げた。",
                markup:
                  "{三か月|さんかげつ}かけて、ようやく{新|あたら}しいアプリの{試作品|しさくひん}を{作|つく}り{上|あ}げた。",
                en: "Spending three months, we finally finished building the prototype of the new app.",
                literal: "Three-months spending, finally new app-of prototype built-up-to-completion.",
              },
              {
                jp: "誤字がいくつか見つかったので、提出前に企画書を書き直した。",
                markup:
                  "{誤字|ごじ}がいくつか{見|み}つかったので、{提出前|ていしゅつまえ}に{企画書|きかくしょ}を{書|か}き{直|なお}した。",
                en: "Because a few typos turned up, I rewrote the proposal before submitting it.",
                literal: "Typos several were-found-so, before-submission proposal rewrote.",
              },
            ],
          },
        ],
      },
      {
        id: "au-mutual-action",
        heading: "3. Doing It Together / Mutually: V(ます-stem) + 合う",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, snap **`〜合う`** (`あう` — literally 'meet / fit together') onto a **`ます`-stem** to mean **'do [action] mutually with each other!'** **`話し合う`** ('discuss with each other'), **`助け合う`** ('help one another'), **`笑い合う`** ('laugh together'), **`支え合う`** ('support each other'), **`見つめ合う`** ('gaze into each other's eyes').",
              "Notice how warm, collaborative, and human **`〜合う`** makes your Japanese sound—instead of dry one-way actions, two or more people are sharing the moment together!",
            ],
          },
          {
            type: "examples",
            title: "Mutual Actions With 〜合う",
            items: [
              {
                jp: "困ったときはお互いに助け合うのが、このチームのいいところだ。",
                markup: "{困|こま}ったときはお{互|たが}いに{助|たす}け{合|あ}うのが、このチームのいいところだ。",
                en: "Helping each other out when in trouble is what's great about this team.",
                literal: "Troubled time-at mutually help-each-other-thing, this team's good point-is.",
              },
              {
                jp: "二人は顔を見合わせて、思わず吹き出して笑い合った。",
                markup:
                  "{二人|ふたり}は{顔|かお}を{見合|みあ}わせて、{思|おも}わず{吹|ふ}き{出|だ}して{笑|わら}い{合|あ}った。",
                en: "The two looked at each other's faces, burst out laughing involuntarily, and laughed together.",
                literal: "Two-people faces looked-at-each-other, involuntarily burst-out laughed-together.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "All Four Plug Right Into the ます-Stem!",
            body: "Vます-stem + 切る (finish 100%) / 切れない (too much to finish) · + 上げる (complete a creation) · + 直す (redo to improve) · + 合う (do mutually together).",
          },
        ],
      },
      {
        id: "jumbo-ramen-and-proposal-scene",
        heading: "4. Story Time: The Jumbo Ramen Challenge & Team Proposal",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Cheer Leo on as he faces a legendary Kichijōji jumbo ramen bowl at lunch and then teams up with Sato-san to finish a client proposal—watching **`食べ切る`**, **`食べ切れない`**, **`書き直す`**, **`話し合う`**, and **`作り上げる`** click effortlessly!",
              "Listen closely to how much punch these compound verbs save compared to wordy English translations: one clean word like **`食べ切った`** carries 'ate every single bite all the way to the bottom'; **`見直す`** packs 're-examine and improve'; **`話し合う`** brings warm back-and-forth teamwork; and **`作り上げた`** celebrates the pride of finishing a real project together. Once you start spotting `〜切る`, `〜上げる`, `〜直す`, and `〜合う` on verb stems, your Japanese reading speed jumps up immediately!",
              "Before you grab your chopsticks for Leo's jumbo ramen challenge, notice two bonus meanings of **`〜切る`** and **`〜直す`** that show up everywhere in real Tokyo life! First, **`〜切る`** doesn't just finish physical meals or marathons—it also expresses **100% conviction or extreme intensity**: **`彼は絶対に大丈夫だと言い切った`** ('He declared with 100% certainty that it's fine!'), **`毎日残業が続いて疲れ切った`** ('With overtime continuing every day, I'm completely drained!'), and **`信用し切る`** ('trust someone 100%').",
              "Second, watch how **`見直す`** carries a super-warm second meaning beyond 'proofreading/revising a document': when applied to a person (`レオ君を見直したよ！`), **`見直す`** means **'to see someone in a brand-new, much more impressed light!'** ('I have a whole new respect for you!'). Pair that with collaborative **`〜合う`** (`認め合う` 'recognize each other', `譲り合う` 'yield to one another politely') and **`〜上げる`** (`仕上げる` 'put the finishing touches on'), and your intermediate verb vocabulary practically doubles overnight!",
              "One more practical conjugation reminder before you dig into Leo's jumbo ramen bowl: every compound verb conjugates just like its **second half**! **`〜切る`** (`きる`) is a Group 1 u-verb (`食べ切らない`, `食べ切った`, `食べ切れる`), **`〜上げる`** (`あげる`) is a Group 2 ru-verb (`作り上げない`, `作り上げた`), **`〜直す`** (`なおす`) is a Group 1 u-verb (`書き直さない`, `書き直した`), and **`〜合う`** (`あう`) is a Group 1 u-verb (`話し合わない`, `話し合った`). Master those four endings and you can conjugate hundreds of compound verbs without ever checking a chart!",
              "Think of compound verbs like snapping precision lenses onto a camera: the first verb tells you *what* you are doing (`食べ`, `書き`, `話し`, `作り`), and the second verb tells you *how* it finishes—completely to the end (`切る`), up into a polished creation (`上げる`), redone to fix flaws (`直す`), or shared mutually between people (`合う`). Watch Leo put all four lenses to work across lunch and his afternoon proposal below—and notice how naturally Sato-san and Leo trade `食べ切る`, `書き直す`, `話し合う`, and `作り上げる` without ever sounding wordy or textbook-stiff! Once you start hearing these four compound verb endings in real conversations and workplace meetings, you'll wonder how you ever spoke Japanese without them—every verb you already know instantly becomes four times as expressive, helping you speak more concisely, write cleaner emails, and understand native conversations at full Tokyo speed! Step into Ramen Ichiban and cheer Leo on right now as he tackles the legendary jumbo bowl.",
            ],
          },
          {
            type: "scene",
            title: "The Legendary Jumbo Ramen Bowl",
            location: "Ramen Ichiban · Friday 12:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ、大盛りを頼んだら想像の二倍くらいあるよ！これ、本当に食べ切れるかな……。",
                markup:
                  "うわっ、{大盛|おおも}りを{頼|たの}んだら{想像|そうぞう}の{二倍|にばい}くらいあるよ！これ、{本当|ほんとう}に{食|た}べ{切|き}れるかな……。",
                en: "Whoa, I ordered a large and it's about twice what I imagined! Can I really finish eating all of this…?",
              },
              {
                speaker: "Sato-san",
                jp: "あはは、食べ切れなかったら無理しないでいいんだよ？僕も最初は半分でギブアップしたから！",
                markup:
                  "あはは、{食|た}べ{切|き}れなかったら{無理|むり}しないでいいんだよ？{僕|ぼく}も{最初|さいしょ}は{半分|はんぶん}でギブアップしたから！",
                en: "Ahaha, if you can't finish it all, you don't need to force yourself, okay? Even I gave up halfway the first time!",
              },
              {
                speaker: "Leo",
                jp: "……ふうっ！チャーシューもスープも全部食べ切ったぞ！午後もこれで頑張れる！",
                markup:
                  "……ふうっ！チャーシューもスープも{全部|ぜんぶ}{食|た}べ{切|き}ったぞ！{午後|ごご}もこれで{頑張|がんば}れる！",
                en: "…Whew! I finished every last bit of the chashu and broth! With this I can power through the afternoon too!",
              },
            ],
            punchline: "The ramen chef gave Leo a quiet, respectful nod from behind the steaming counter.",
          },
          {
            type: "scene",
            title: "Polishing the Proposal Together",
            location: "Office Desk · 4:30 p.m.",
            lines: [
              {
                speaker: "Sato-san",
                jp: "レオ君、さっきのメール案、少し表現が硬いところがあるから、一緒に話し合って書き直そうか。",
                markup:
                  "レオ{君|くん}、さっきのメール{案|あん}、{少|すこ}し{表現|ひょうげん}が{硬|かた}いところがあるから、{一緒|いっしょ}に{話|はな}し{合|あ}って{書|か}き{直|なお}そうか。",
                en: "Leo, parts of that draft email are a bit stiff—shall we talk it over together and rewrite it?",
              },
              {
                speaker: "Leo",
                jp: "ぜひお願いします！構成も見直したほうがよさそうですね。",
                markup: "ぜひお{願|ねが}いします！{構成|こうせい}も{見直|みなお}したほうがよさそうですね。",
                en: "Yes, please! It looks like we should revise the structure too.",
              },
              {
                speaker: "Sato-san",
                jp: "よし、完璧！みんなで助け合って、最高の企画書を作り上げたね！",
                markup:
                  "よし、{完璧|かんぺき}！みんなで{助|たす}け{合|あ}って、{最高|さいこう}の{企画書|きかくしょ}を{作|つく}り{上|あ}げたね！",
                en: "Alright, flawless! Helping each other out, we built an awesome proposal to completion!",
              },
            ],
            punchline: "Both the jumbo ramen and the quarterly proposal were conquered before 5:30 p.m.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜直す for Simple Repetition With No Improvement!",
            wrong: {
              jp: "この映画が大好きなので、明日また見直したいです。",
              markup: "この{映画|えいが}が{大好|だいす}きなので、{明日|あした}また{見直|みなお}したいです。",
              literal: "見直す means 'review to fix/re-evaluate,' not 'rewatch for fun.'",
            },
            right: {
              jp: "この映画が大好きなので、明日もう一度見たいです。",
              markup: "この{映画|えいが}が{大好|だいす}きなので、{明日|あした}もう{一度|いちど}{見|み}たいです。",
              en: "I love this movie so much, so I want to watch it one more time tomorrow.",
            },
            explanation:
              "〜直す implies fixing, revising, or improving a previous attempt (書き直す, 見直す, やり直す). To simply enjoy something again, use もう一度!",
          },
          {
            type: "pitfall",
            title: "Remember the Transitive/Intransitive Pair 〜上げる vs. 〜上がる!",
            wrong: {
              jp: "おいしいケーキがきれいに焼き上げた。",
              markup: "おいしいケーキがきれいに{焼|や}き{上|あ}げた。",
              literal: "With subject particle が ('the cake finished baking'), use intransitive 〜上がる!",
            },
            right: {
              jp: "おいしいケーキがきれいに焼き上がった。",
              markup: "おいしいケーキがきれいに{焼|や}き{上|あ}がった。",
              en: "The delicious cake finished baking beautifully.",
            },
            explanation:
              "Someone finishes making X (を) → 〜上げる (ケーキを焼き上げた). X finishes coming together (が) → 〜上がる (ケーキが焼き上がった)!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜切る",
        reading: "〜きる",
        meaning: "to do completely to the end",
        note: "食べ切る, 走り切る, 使い切る, 疲れ切る",
      },
      {
        word: "〜切れない",
        reading: "〜きれない",
        meaning: "too much to finish / cannot completely ~",
        note: "食べ切れない, 数え切れない",
      },
      {
        word: "〜上げる／上がる",
        reading: "〜あげる／あがる",
        meaning: "to finish creating / come to completion",
        note: "作り上げる, 書き上げる, 焼き上がる",
      },
      {
        word: "〜直す",
        reading: "〜なおす",
        meaning: "to redo properly / revise / reconsider",
        note: "書き直す, 見直す, 考え直す",
      },
      {
        word: "〜合う",
        reading: "〜あう",
        meaning: "to do mutually / together with each other",
        note: "話し合う, 助け合う, 笑い合う",
      },
      { word: "試作品", reading: "しさくひん", meaning: "prototype / trial product", note: "試作品を作り上げる" },
      {
        word: "構成",
        reading: "こうせい",
        meaning: "structure / composition / organization",
        note: "企画書の構成を見直す",
      },
      { word: "大盛り", reading: "おおもり", meaning: "large serving / extra-large portion", note: "ラーメンの大盛り" },
      { word: "吹き出す", reading: "ふきだす", meaning: "to burst out laughing / spout out", note: "思わず吹き出す" },
    ],
    miniChecks: [
      {
        id: "n3-l108-q1",
        prompt: "Choose the right compound verb: 「空には（　　）ほどの星が輝いていた。」",
        choices: ["数え切れない", "数え直す", "数え合う", "数え上げる"],
        answerIndex: 0,
        explanation: "数え切れない ('too many to finish counting / countless') is an iconic 〜切れない phrase!",
      },
      {
        id: "n3-l108-q2",
        prompt: "Fill the blank: 「レポートに計算ミスがあったので、もう一度（　　）ことにした。」",
        choices: ["書き直す", "書き合う", "書き切る", "書き上がる"],
        answerIndex: 0,
        explanation: "Fixing a mistake by writing it over again takes Vます-stem + 直す (書き直す).",
      },
      {
        id: "n3-l108-q3",
        prompt: "Which sentence uses 〜上がる (intransitive) correctly?",
        choices: [
          "ついに新しいパンフレットが刷り上がった。",
          "ついに新しいパンフレットを刷り上がった。",
          "彼が新しいパンフレットが刷り上げた。",
          "新しいパンフレットが刷り直した。",
        ],
        answerIndex: 0,
        explanation:
          "With subject particle が ('the brochure finished printing'), intransitive 〜上がる is the exact match.",
      },
      {
        id: "n3-l108-q4",
        prompt: "What does 支え合う mean?",
        choices: [
          "To redo supporting",
          "To support one another mutually",
          "To finish supporting completely",
          "To be unable to support",
        ],
        answerIndex: 1,
        explanation:
          "Vます-stem + 合う means doing the action mutually with each other (支え合う = support each other).",
      },
    ],
    takeaway:
      "Multiply your Japanese verb power instantly by snapping four suffixes onto any verb's ます-stem: 〜切る / 〜切れない (finish 100% / too much to finish), 〜上げる / 〜上がる (complete a creation), 〜直す (redo to improve), and 〜合う (do together mutually).",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice ます-stems for compound verbs",
        reason: "Every compound verb in Part 1 and Part 2 starts with the exact ます-stem.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 compound verbs in context",
        reason: "Reinforce 見直す, 話し合う, 作り上げる, and 数え切れない.",
      },
    ],
  },

  "compound-verbs-part-2": {
    slug: "compound-verbs-part-2",
    hook: {
      setting: "Saturday rainy afternoon · Curled up at Kissaten Kohaku with a half-read mystery novel",
      text: "Leo stares at his **half-read mystery novel** (**`読みかけの小説`**), **deep in thought** (**`考え込む`**) about who stole the diamond! Across the counter, Mika **starts to say** a spoiler (**`言いかける`**) and quickly claps a hand over her mouth, while Kenji-san admires Leo's determination to **stick with** his Japanese reading habit **to the very end** (**`やり通す`**)—even when a plot twist feels **hard to believe** (**`信じがたい`**). Four more high-leverage N3 compound-verb suffixes—**`込む`**, **`かける`**, **`通す`**, and **`がたい`**!",
    },
    sections: [
      {
        id: "komu-depth-and-inward",
        heading: "1. Moving Inward & Going Deep: V(ます-stem) + 込む",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Snap **`〜込む`** (`こむ`) onto a **`ます`-stem** and picture an arrow plunging **deep inside**! It wears two vivid, intuitive meanings:",
              "1. **Physical movement inward**: **`プールに飛び込む`** ('dive into the pool'), **`電車に駆け込む`** ('dash into the train'), **`荷物を運び込む`** ('carry luggage inside').\n2. **Doing something deeply, thoroughly, or intensely**: **`考え込む`** ('sink deep into thought'), **`話し込む`** ('get absorbed in a long, deep chat'), **`黙り込む`** ('fall deeply silent'), **`煮込む`** ('simmer stew deeply so the flavors soak in!'). Once you feel that 'deeply inward' core image, **`〜込む`** compounds practically translate themselves!",
            ],
          },
          {
            type: "examples",
            title: "Plunging Inward & Going Deep With 〜込む",
            items: [
              {
                jp: "喫茶店で友達と話し込んでいたら、気づけばもう夕方だった。",
                markup:
                  "{喫茶店|きっさてん}で{友達|ともだち}と{話|はな}し{込|こ}んでいたら、{気|き}づけばもう{夕方|ゆうがた}だった。",
                en: "While absorbed in a deep chat with my friend at the coffee shop, before I knew it, it was already evening.",
                literal: "Coffee-shop-at friend-with talked-deeply-while, noticed-when already evening-was.",
              },
              {
                jp: "じっくり煮込んだビーフシチューは、お肉がほろほろに柔らかい。",
                markup: "じっくり{煮込|にこ}んだビーフシチューは、お{肉|にく}がほろほろに{柔|やわ}らかい。",
                en: "The slowly simmered beef stew has meat that's fall-apart tender.",
                literal: "Slowly boiled-deeply beef-stew, meat fall-apart tender-is.",
              },
            ],
          },
        ],
      },
      {
        id: "kakeru-half-done-and-verge",
        heading: "2. Half-Done & On the Verge Of: V(ます-stem) + かける",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`V(ます-stem) + かける`** is one of Japanese's coolest storytelling tools! It means **'started doing X and left it halfway done'** OR **'on the very verge of X happening (almost!)'**:",
              "• **Half-finished noun modifier (`Vます-stem + かけの + N`)**: **`読みかけの本`** ('a half-read book'), **`食べかけのパン`** ('a half-eaten piece of bread'), **`書きかけのメール`** ('a half-written email').\n• **Started / interrupted / almost (`〜かける / 〜かけた`)**: **`何か言いかけて、やめた`** ('She started to say something, then stopped'), **`寝坊して電車に乗り遅れかけた`** ('I overslept and almost missed the train!'), **`火が消えかけている`** ('The fire is on the verge of going out').",
            ],
          },
          {
            type: "examples",
            title: "Half-Finished States & Close Calls With 〜かける",
            items: [
              {
                jp: "机の上に読みかけのミステリー小説が開いたまま置いてある。",
                markup:
                  "{机|つくえ}の{上|うえ}に{読|よ}みかけのミステリー{小説|しょうせつ}が{開|ひら}いたまま{置|お}いてある。",
                en: "A half-read mystery novel is sitting open on the desk.",
                literal: "Desk-of top-on read-halfway mystery-novel open-as-is placed-exists.",
              },
              {
                jp: "凍った道でうっかり滑りかけたが、手すりをつかんで助かった。",
                markup: "{凍|こお}った{道|みち}でうっかり{滑|すべ}りかけたが、{手|て}すりをつかんで{助|たす}かった。",
                en: "I almost slipped on the icy road, yet I grabbed the handrail and saved myself.",
                literal: "Frozen road-on inadvertently slip-verge-did-but, handrail grabbing was-saved.",
              },
            ],
          },
        ],
      },
      {
        id: "toosu-and-gatai",
        heading: "3. Sticking Through (〜通す) & Psychologically Hard To (〜がたい)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out Compound Verbs Part 2 with two strong, expressive N3 suffixes:",
              "• **`V(ます-stem) + 通す`** (`とおす` — 'carry through stubbornly / stick with X from start to finish'): **`一度決めたことは最後までやり通す`** ('Once I decide something, I see it through to the end!'), **`自分の意見を通す / 押し通す`** ('push one's own opinion through'), **`一晩中起き通した`** ('stayed awake all night long'). Unlike `〜切る` (which focuses on depleting/finishing an amount), **`〜通す`** highlights **grit, willpower, and persistence**!\n• **`V(ます-stem) + がたい`** ('psychologically / emotionally hard to ~' — formal い-adjective!): **`信じがたい話`** ('a hard-to-believe story'), **`許しがたい行為`** ('an unforgivable act'), **`忘れがたい思い出`** ('an unforgettable memory'), **`理解しがたい`** ('hard to comprehend'). Notice the awesome contrast with N4's **`〜にくい`**: `歩きにくい靴` = physically awkward to walk in; `信じがたい` / `忘れがたい` = **mentally or emotionally** hard to do (never say `歩きがたい靴`!).",
            ],
          },
          {
            type: "examples",
            title: "Willpower (〜通す) & Emotional Difficulty (〜がたい)",
            items: [
              {
                jp: "どんなに難しくても、一度引き受けた仕事は最後までやり通したい。",
                markup:
                  "どんなに{難|むずか}しくても、{一度|いちど}{引|ひ}き{受|う}けた{仕事|しごと}は{最後|さいご}までやり{通|とお}したい。",
                en: "No matter how hard it is, I want to see a job I've accepted all the way through to the end.",
                literal: "No-matter-how difficult-even, once accepted job end-until do-through-want.",
              },
              {
                jp: "京都の静かな竹林を歩いた朝は、今でも忘れがたい思い出だ。",
                markup:
                  "{京都|きょうと}の{静|しず}かな{竹林|ちくりん}を{歩|ある}いた{朝|あさ}は、{今|いま}でも{忘|わす}れがたい{思|おも}い{出|で}だ。",
                en: "The morning I walked through Kyoto's quiet bamboo grove is still an unforgettable memory even now.",
                literal: "Kyoto-of quiet bamboo-grove walked morning, now-even hard-to-forget memory-is.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "〜にくい vs. 〜がたい in One Second",
            body: "〜にくい = physical or practical difficulty (読みにくい字 'hard-to-read handwriting', 歩きにくい靴). 〜がたい = deep emotional, moral, or psychological difficulty (信じがたい, 許しがたい, 忘れがたい, 想像しがたい)!",
          },
        ],
      },
      {
        id: "mystery-novel-scene",
        heading: "4. Story Time: The Half-Read Mystery & Near-Spoiler",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Settle into a rainy Saturday afternoon at Kissaten Kohaku as Leo wrestles with the final chapters of his Japanese mystery novel—putting **`読みかけ`**, **`考え込む`**, **`言いかける`**, **`やり通す`**, and **`信じがたい`** right into action!",
              "Watch how vividly these four compound-verb suffixes paint the scene without needing long explanations: **`読みかけの小説`** instantly tells us the bookmark is stuck halfway; **`考え込んでいる`** pictures Leo furrowing his brow deep in deduction; **`犯人の名前を言いかけた`** captures Mika's hilariously close spoiler call; **`信じがたいトリック`** delivers the formal, dramatic mystery-novel punch; and **`やり通す`** celebrates Leo's grit in finishing his first full Japanese novel cover to cover!",
              "Let's also lock in two super-helpful real-life nuances across Part 1 and Part 2 of compound verbs! First, compare **`〜切る`** (Lesson 108) with **`〜通す`** (today): if you finish a 400-page book (`読み切る`), you're focusing on **reaching 100% completion of the pages**; if you stick with a tough promise or principle despite obstacles (`約束を守り通す`, `自分の意見を押し通す`, `最後までやり通す`), **`〜通す`** shines the spotlight on **unbending persistence and willpower** from beginning to end!",
              "Second, notice how versatile **`〜込む`** is in everyday Tokyo signage and daily life: you'll see **`駆け込み乗車はおやめください`** ('Please refrain from dashing onto closing trains!') on every single subway platform, **`申し込み`** (`申し込む` — 'apply / sign up') on every web form, and **`思い込む`** ('be firmly convinced / assume wrongly') in mystery novels and conversations alike. Put **`込む`**, **`かける`**, **`通す`**, and **`がたい`** alongside Part 1's four suffixes, and you now command the complete JLPT N3 compound-verb engine!",
              "Just like Part 1, check the quick conjugation group of each second half so you can inflect them smoothly in real time: **`〜込む`** (`こむ`) is a Group 1 u-verb (`考え込まない`, `考え込んだ`), **`〜かける`** is a Group 2 ru-verb (`言いかけない`, `言いかけた`), **`〜通す`** (`とおす`) is a Group 1 u-verb (`やり通さない`, `やり通した`), and **`〜がたい`** behaves as a crisp **い-adjective** (`信じがたい話`, `信じがたくなる`, `忘れがたかった`). Once you spot these eight compound suffixes automatically, long N3 reading passages suddenly feel lighter, sharper, and way more vivid!",
              "Even better, notice how **`〜かける`** also pops up in everyday polite conversation when you start speaking to someone (`話しかける` — 'strike up a conversation with someone') or call out across a street (`声をかける` / `呼びかける`). Together with deep immersion (`込む`), stubborn persistence (`通す`), and heartfelt emotional difficulty (`がたい`), you now have the full N3 compound-verb toolkit ready for both mysteries and everyday Tokyo life—so grab a cozy corner seat beside Leo, keep your hands ready to block Mika's spoilers, and watch all four suffixes shine in both scenes below! Notice how vividly each compound verb conveys emotion, timing, and nuance in just one compact word, turning ordinary descriptions into crisp, memorable Japanese storytelling that feels completely natural from the very first listen—whether you're reading a thrilling mystery novel, chatting over hot coffee, or cheering on a friend's big goal on a rainy Saturday afternoon at Kissaten Kohaku with friends and a purring shop cat curled up right beside your notebook!",
            ],
          },
          {
            type: "scene",
            title: "Deep in Detective Mode",
            location: "Kissaten Kohaku · Saturday 3:10 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "あれ、レオ君、さっきから黙り込んでどうしたの？あ、その読みかけのミステリー小説、いよいよクライマックスなんだ！",
                markup:
                  "あれ、レオ{君|くん}、さっきから{黙|だま}り{込|こ}んでどうしたの？あ、その{読|よ}みかけのミステリー{小説|しょうせつ}、いよいよクライマックスなんだ！",
                en: "Hey Leo, you've been deeply silent for a while—what's up? Oh, that half-read mystery novel of yours is finally at the climax!",
              },
              {
                speaker: "Leo",
                jp: "うん、どうしても犯人が分からなくて考え込んじゃってさ……。誰が時計を盗んだのか、手がかりが信じがたいくらい複雑なんだよ！",
                markup:
                  "うん、どうしても{犯人|はんにん}が{分|わ}からなくて{考|かんが}え{込|こ}んじゃってさ……。{誰|だれ}が{時計|とけい}を{盗|ぬす}んだのか、{手|て}がかりが{信|しん}じがたいくらい{複雑|ふくざつ}なんだよ！",
                en: "Yeah, I just can't figure out the culprit so I got deep in thought… The clues for who stole the watch are unbelievably intricate!",
              },
              {
                speaker: "Mika",
                jp: "ああー、その本、私去年読んだよ！実はね、犯人はあの執事……あっ、ごめん！うっかり言いかけた！",
                markup:
                  "ああー、その{本|ほん}、{私|わたし}{去年|きょねん}{読|よ}んだよ！{実|じつ}はね、{犯人|はんにん}はあの{執事|しつじ}……あっ、ごめん！うっかり{言|い}いかけた！",
                en: "Aaah, I read that book last year! Actually, the culprit is that butl—oh, sorry! I almost accidentally blurted it out!",
              },
            ],
            punchline: "Leo clapped both hands over his ears just in time to save the final thirty pages.",
          },
          {
            type: "scene",
            title: "Seeing the First Novel Through",
            location: "Kohaku Window Seat · 4:15 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "はは、危ないところだったね。でもレオ君、分厚い日本語の小説を最後までやり通そうとしているのは本当に立派だよ。",
                markup:
                  "はは、{危|あぶ}ないところだったね。でもレオ{君|くん}、{分厚|ぶあつ}い{日本語|にほんご}の{小説|しょうせつ}を{最後|さいご}までやり{通|とお}そうとしているのは{本当|ほんとう}に{立派|りっぱ}だよ。",
                en: "Haha, that was a close call. Still, Leo, trying to see a thick Japanese novel all the way through to the end is truly admirable.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！今日中に読み切ったら、僕にとって忘れがたい一冊になりそうです。",
                markup:
                  "ありがとうございます！{今日中|きょうじゅう}に{読|よ}み{切|き}ったら、{僕|ぼく}にとって{忘|わす}れがたい{一冊|いっさつ}になりそうです。",
                en: "Thank you! If I finish reading it by the end of today, it looks like it'll become an unforgettable book for me.",
              },
              {
                speaker: "Mika",
                jp: "読み終わったら、感想をたっぷり話し込もうね！ほら、食べかけのスコーンも冷めないうちに食べちゃいなよ。",
                markup:
                  "{読|よ}み{終|お}わったら、{感想|かんそう}をたっぷり{話|はな}し{込|こ}もうね！ほら、{食|た}べかけのスコーンも{冷|さ}めないうちに{食|た}べちゃいなよ。",
                en: "Once you finish reading, let's get absorbed in a long chat about our impressions! Here, eat your half-eaten scone before it cools down too.",
              },
            ],
            punchline:
              "At 9:40 p.m. that night, Leo closed the back cover—and texted Mika five shocked exclamation marks.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜がたい for Everyday Physical Difficulty!",
            wrong: {
              jp: "このペンは細すぎて書きがたいです。",
              markup: "このペンは{細|ほそ}すぎて{書|か}きがたいです。",
              literal: "Physical awkwardness of a pen uses 〜にくい, never 〜がたい.",
            },
            right: {
              jp: "このペンは細すぎて書きにくいです。",
              markup: "このペンは{細|ほそ}すぎて{書|か}きにくいです。",
              en: "This pen is too thin and hard to write with.",
            },
            explanation:
              "〜がたい is reserved for psychological, emotional, or intellectual difficulty (信じがたい, 許しがたい, 受け入れがたい, 忘れがたい). Physical awkwardness takes 〜にくい!",
          },
          {
            type: "pitfall",
            title: "Use Vます-Stem + かけの + N (Not かけるの + N) for Half-Done Objects!",
            wrong: {
              jp: "テーブルの上に飲みかけるのコーヒーがある。",
              markup: "テーブルの{上|うえ}に{飲|の}みかけるのコーヒーがある。",
              literal: "Half-done noun modifiers drop る: 飲みかけのコーヒー.",
            },
            right: {
              jp: "テーブルの上に飲みかけのコーヒーがある。",
              markup: "テーブルの{上|うえ}に{飲|の}みかけのコーヒーがある。",
              en: "There's a half-drunk cup of coffee on the table.",
            },
            explanation:
              "Turn Vます-stem + かける into a noun modifier by using the stem かけ + の: 飲みかけのコーヒー, 読みかけの本, 食べかけのパン!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜込む",
        reading: "〜こむ",
        meaning: "to move into / do deeply or thoroughly",
        note: "考え込む, 話し込む, 飛び込む, 煮込む",
      },
      {
        word: "〜かける／かけの",
        reading: "〜かける／かけの",
        meaning: "half-done / start to ~ / almost ~",
        note: "読みかけの本, 言いかけた, 忘れかけた",
      },
      {
        word: "〜通す",
        reading: "〜とおす",
        meaning: "to carry through / stick with to the end",
        note: "やり通す, 押し通す, 守り通す",
      },
      {
        word: "〜がたい",
        reading: "〜がたい",
        meaning: "psychologically/emotionally hard to ~",
        note: "信じがたい, 忘れがたい, 許しがたい",
      },
      { word: "手がかり", reading: "てがかり", meaning: "clue / lead / key to a mystery", note: "手がかりを見つける" },
      { word: "黙り込む", reading: "だまりこむ", meaning: "to fall deeply silent", note: "さっきから黙り込んでいる" },
      { word: "分厚い", reading: "ぶあつい", meaning: "thick / bulky (books, steaks, walls)", note: "分厚い小説" },
      { word: "竹林", reading: "ちくりん", meaning: "bamboo grove / bamboo forest", note: "京都の竹林" },
      { word: "手すり", reading: "てすり", meaning: "handrail / banister", note: "手すりをつかむ" },
    ],
    miniChecks: [
      {
        id: "n3-l109-q1",
        prompt: "Choose the natural phrase for 'a half-written letter':",
        choices: ["書きかけの手紙", "書き込むの手紙", "書き通すの手紙", "書きがたい手紙"],
        answerIndex: 0,
        explanation: "V(ます-stem) + かけの + Noun expresses a half-finished state (書きかけの手紙).",
      },
      {
        id: "n3-l109-q2",
        prompt: "Fill the blank: 「彼があんなうそをつくなんて、どうしても（　　）。」",
        choices: ["信じがたい", "信じ込む", "信じかける", "信じ通す"],
        answerIndex: 0,
        explanation: "Psychologically hard to believe uses V(ます-stem) + がたい (信じがたい).",
      },
      {
        id: "n3-l109-q3",
        prompt: "What does やり通す emphasize in 「決めた目標を最後までやり通した」?",
        choices: [
          "Doing it halfway and stopping",
          "Seeing it stubbornly through from start to finish",
          "Redoing it because of a mistake",
          "Doing it accidentally",
        ],
        answerIndex: 1,
        explanation: "〜通す highlights grit and persistence all the way through to the end.",
      },
      {
        id: "n3-l109-q4",
        prompt: "Which sentence uses 〜込む naturally?",
        choices: [
          "カフェで昔の友達と三時間も話し込んでしまった。",
          "この靴は小さくて歩き込む。",
          "食べ込むのパンを机に置いた。",
          "信じ込むがたい話だ。",
        ],
        answerIndex: 0,
        explanation: "話し込む means getting deeply absorbed in a long conversation!",
      },
    ],
    takeaway:
      "Complete your N3 compound-verb toolkit: 〜込む for inward movement and deep immersion, 〜かける / 〜かけの for half-done states and near-misses, 〜通す for sticking through with grit, and 〜がたい for deep psychological or emotional difficulty.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Practice ます-stem recall for compound verbs",
        reason: "Snapping 込む, かける, 通す, and がたい onto any ます-stem becomes automatic.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N3 mystery & reading vocabulary",
        reason: "Reinforce 手がかり, 黙り込む, 分厚い, and 忘れがたい.",
      },
    ],
  },

  "intent-wazato-wazawaza-tsui": {
    slug: "intent-wazato-wazawaza-tsui",
    hook: {
      setting: "Monday afternoon · Watching Mochi knock a pen off the counter at Kissaten Kohaku",
      text: "Four tiny Japanese adverbs reveal the **exact hidden intention** behind any human—or feline!—action. Did Mochi knock Leo's pen onto the floor **on purpose** (**`わざと`**)? Did Kenji-san **go out of his way** to save the last blueberry muffin for Leo (**`わざわざ`**)? Why did Leo **unintentionally** buy two cakes at the station (**`つい`**) right after a **sudden, random thought** crossed his mind (**`ふと`**)? Nail **`わざと`**, **`わざわざ`**, **`つい`**, and **`ふと`** and you'll read between the lines of Japanese conversation like a mind reader!",
    },
    sections: [
      {
        id: "wazato-vs-wazawaza",
        heading: "1. On Purpose (わざと) vs. Going Out of Your Way (わざわざ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "They look almost identical—just one extra syllable!—yet mixing up **`わざと`** and **`わざわざ`** can accidentally turn a warm 'thank you' into an accusation! Here is the crystal-clear split:",
              "• **`わざと`** = **'deliberately / on purpose'** (especially when pretending, teasing, or doing something slightly mischievous or surprising—the direct opposite of `うっかり` 'accidentally'!): **`わざと負けてあげた`** ('I lost on purpose for them'), **`わざと聞こえないふりをした`** ('He pretended not to hear on purpose!'), **`わざとじゃないんです、ごめんなさい！`** ('I didn't do it on purpose, I'm sorry!').\n• **`わざわざ`** = **'going out of one's way / taking the extra trouble to…'**: shines in **warm gratitude** (`わざわざ来てくれてありがとう！` 'Thank you for coming all this way!'), **polite reassurance** (`わざわざお気遣いなく` 'Please don't go out of your way'), and **occasionally mild disbelief** (`わざわざそこまで行くの？` 'You're going all the way there just for that?!'). Never thank your boss with `わざと来てくださってありがとうございます` unless you want them laughing all week!",
            ],
          },
          {
            type: "examples",
            title: "Mischief (わざと) vs. Extra Effort (わざわざ)",
            items: [
              {
                jp: "弟とゲームをするとき、楽しませるためにわざと負けてあげることもある。",
                markup: "{弟|おとうと}とゲームをするとき、{楽|たの}しませるためにわざと{負|ま}けてあげることもある。",
                en: "When I play games with my younger brother, sometimes I lose on purpose so he has fun.",
                literal: "Younger-brother-with game do time, entertain-for on-purpose lose-for-him-also-do.",
              },
              {
                jp: "お忙しい中、わざわざ駅まで迎えに来てくださってありがとうございます。",
                markup:
                  "お{忙|いそが}しい{中|なか}、わざわざ{駅|えき}まで{迎|むか}えに{来|き}てくださってありがとうございます。",
                en: "Thank you so much for going out of your way to pick me up at the station while you're so busy.",
                literal: "Busy midst-in, out-of-your-way station-to pick-up-came-for-me thank-you.",
              },
            ],
          },
        ],
      },
      {
        id: "tsui-and-futo",
        heading: "2. 'Oops, Couldn't Help It' (つい) & 'Suddenly Occurred to Me' (ふと)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two wonderfully subtle two-mora adverbs that native speakers use every single day:",
              "• **`つい`** = **'unintentionally / without meaning to / couldn't resist'**—almost always paired with **`〜てしまう`** to express a tiny, relatable human slip! **`ダイエット中なのに、ついケーキを買ってしまった`** ('Even though I'm on a diet, I couldn't resist buying cake!'), **`面白くて、つい夜更かししてしまった`** ('It was so fun I ended up staying up late without meaning to'), **`つい本音を言ってしまった`** ('I accidentally blurted out my true feelings').\n• **`ふと`** = **'suddenly / casually / out of the blue (a gentle, quiet moment)'**—always paired with **mental or sensory verbs** like `思い出す` ('remember'), `気付く` ('notice'), `見る` ('glance'), or `思う` ('think')! **`空を見上げたら、ふと故郷を思い出した`** ('Looking up at the sky, I suddenly remembered my hometown'), **`ふと時計を見たら、もう十時だった`** ('Glancing casually at the clock, it was already ten!'). Never use `ふと` for loud, violent shocks like earthquakes—that's `突然` (`とつぜん`)!",
            ],
          },
          {
            type: "examples",
            title: "Human Slips (つい) & Gentle Moments (ふと)",
            items: [
              {
                jp: "セール品を見ると、必要ないのにまたつい買ってしまう。",
                markup: "セール{品|ひん}を{見|み}ると、{必要|ひつよう}ないのにまたつい{買|か}ってしまう。",
                en: "Whenever I see sale items, even though I don't need them, I end up buying them without meaning to.",
                literal: "Sale-items see-when, needed-not-though again inadvertently buy-regrettably.",
              },
              {
                jp: "電車の中でふと窓の外を見たら、きれいな虹が出ていた。",
                markup:
                  "{電車|でんしゃ}の{中|なか}でふと{窓|まど}の{外|そと}を{見|み}たら、きれいな{虹|にじ}が{出|で}ていた。",
                en: "When I happened to glance out the train window, a beautiful rainbow had appeared.",
                literal: "Train-of inside-in spontaneously window-outside looked-when, pretty rainbow appeared-had.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Intentions in Four Words",
            body: "わざと = on purpose (deliberate/mischievous). わざわざ = going out of one's way (extra trouble/thoughtfulness). つい = oops / couldn't resist (+ てしまう). ふと = gently & spontaneously occurring to you (思い出す, 見る, 気付く).",
          },
        ],
      },
      {
        id: "mochi-pen-scene",
        heading: "3. Story Time: Mochi's Pen Crime & The Saved Blueberry Muffin",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Watch all four intention adverbs collide in one cozy afternoon at Kissaten Kohaku—from Mochi's suspiciously deliberate paw swipe (`わざと`) to Kenji-san's thoughtful kindness (`わざわざ`), Leo's sweet-tooth slip (`つい`), and Mika's gentle nostalgic realization (`ふと`)!",
              "Listen closely for the emotional contrast between **`わざと`** and **`わざわざ`** in Scene 1: Leo accuses Mochi with **`わざと落としたでしょ`** ('you knocked it down on purpose!'), then immediately thanks Kenji-san with **`わざわざ取っておいてくださったんですか`** ('you went out of your way to save it for me?!'). Notice how swapping those two words would sound hilariously wrong! And in Scene 2, **`つい`** + **`〜てしまった`** captures Leo's irresistible bakery stop while **`ふと`** softens Mika's sudden memory of last autumn's festival.",
            ],
          },
          {
            type: "scene",
            title: "The Suspect With Velvet Paws",
            location: "Kissaten Kohaku · Monday 4:20 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あーっ！もち、今ぼくのペンをわざとカウンターから落としたでしょ！目を見ながらゆっくり押したよね！？",
                markup:
                  "あーっ！もち、{今|いま}ぼくのペンをわざとカウンターから{落|お}としたでしょ！{目|め}を{見|み}ながらゆっくり{押|お}したよね！？",
                en: "Aah! Mochi, you just knocked my pen off the counter on purpose, didn't you! You slowly pushed it while staring right into my eyes!!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、もちは構ってほしいとき、わざといたずらするんだよ。ほらレオ君、最後のブルーベリーマフィン、君のためにわざわざ取っておいたよ。",
                markup:
                  "はは、もちは{構|かま}ってほしいとき、わざといたずらするんだよ。ほらレオ{君|くん}、{最後|さいご}のブルーベリーマフィン、{君|きみ}のためにわざわざ{取|と}っておいたよ。",
                en: "Haha, when Mochi wants attention, he causes mischief on purpose. Here Leo, I went out of my way to save the last blueberry muffin for you.",
              },
              {
                speaker: "Leo",
                jp: "わあ、わざわざありがとうございます！実は駅のパン屋でもいい匂いに負けて、ついクロワッサンも買っちゃったんですけど……両方食べます！",
                markup:
                  "わあ、わざわざありがとうございます！{実|じつ}は{駅|えき}のパン{屋|や}でもいい{匂|にお}いに{負|ま}けて、ついクロワッサンも{買|か}っちゃったんですけど……{両方|りょうほう}{食|た}べます！",
                en: "Whoa, thank you for going out of your way! Honestly I lost to the great aroma at the station bakery and ended up buying a croissant without meaning to… I'll eat both!",
              },
            ],
            punchline: "Mochi purred loudly—clearly satisfied that his deliberate pen-drop got everyone's attention.",
          },
          {
            type: "scene",
            title: "A Sudden Autumn Memory",
            location: "Kohaku Window Counter · 4:45 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえ、さっきふと窓の外の金木犀を見たら、去年の秋祭りのことを思い出しちゃった。",
                markup:
                  "ねえ、さっきふと{窓|まど}の{外|そと}の{金木犀|きんもくせい}を{見|み}たら、{去年|きょねん}の{秋祭|あきまつ}りのことを{思|おも}い{出|だ}しちゃった。",
                en: "Hey, just now when I happened to glance at the sweet osmanthus outside the window, I suddenly remembered last year's autumn festival.",
              },
              {
                speaker: "Leo",
                jp: "ああ、あのとき屋台が楽しすぎて、つい焼きそばを二パックも食べたんだっけ！",
                markup:
                  "ああ、あのとき{屋台|やたい}が{楽|たの}しすぎて、つい{焼|や}きそばを{二|に}パックも{食|た}べたんだっけ！",
                en: "Oh, back then the food stalls were so fun I accidentally ate two whole packs of yakisoba, didn't I!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、美味しいものの前では誰だってつい財布のひもが緩むものさ。",
                markup:
                  "はは、{美味|おい}しいものの{前|まえ}では{誰|だれ}だってつい{財布|さいふ}のひもが{緩|ゆる}むものさ。",
                en: "Haha, in front of delicious food, anyone's purse strings loosen up without meaning to.",
              },
            ],
            punchline: "Outside, the golden autumn breeze drifted right past the café door.",
          },
          {
            type: "pitfall",
            title: "Never Thank Someone Using わざと Instead of わざわざ!",
            wrong: {
              jp: "遠いところからわざと来てくれてありがとう！",
              markup: "{遠|とお}いところからわざと{来|き}てくれてありがとう！",
              literal: "Sounds like 'Thanks for coming maliciously/mischievously from far away!'",
            },
            right: {
              jp: "遠いところからわざわざ来てくれてありがとう！",
              markup: "{遠|とお}いところからわざわざ{来|き}てくれてありがとう！",
              en: "Thank you for going out of your way to come from so far away!",
            },
            explanation:
              "Extra effort or thoughtful trouble ALWAYS uses わざわざ. Save わざと strictly for deliberate/intentional acts (often playful or mischievous).",
          },
          {
            type: "pitfall",
            title: "Don't Use ふと for Loud, Dramatic External Shocks!",
            wrong: {
              jp: "歩いていたら、ふと大きな雷が落ちた。",
              markup: "{歩|ある}いていたら、ふと{大|おお}きな{雷|かみなり}が{落|お}ちた。",
              literal: "ふと is strictly for quiet, gentle thoughts or casual glances—not thunderbolts!",
            },
            right: {
              jp: "歩いていたら、突然大きな雷が落ちた。",
              markup: "{歩|ある}いていたら、{突然|とつぜん}{大|おお}きな{雷|かみなり}が{落|お}ちた。",
              en: "While I was walking, a huge lightning bolt suddenly struck.",
            },
            explanation:
              "Use 突然 (とつぜん) or 急に for abrupt external events. Reserve ふと for quiet, spontaneous thoughts, memories, or glances (ふと思い出す, ふと気付く, ふと見る).",
          },
        ],
      },
      {
        id: "n3-adverb-check-tips",
        heading: "4. Quick Listening Tip: Spot the Pairing Verb!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "On JLPT N3 listening and vocabulary sections, you can identify these four adverbs in under two seconds just by scanning the **ending of the sentence**:",
              "• Spot **`〜てしまう / 〜ちゃった`** with a relatable mistake or temptation (`つい食べすぎた`, `つい眠ってしまった`) → **`つい`**!\n• Spot **`ありがとう / すみません / 来てくれた`** thanking someone for extra trouble → **`わざわざ`**!\n• Spot **`〜じゃない`** ('I didn't mean to!') or **`ふりをする / 負ける / 間違える`** → **`わざと`**!\n• Spot **`思い出す / 気付く / 目に入る / 見上げる`** in a calm reflective moment → **`ふと`**!",
              "Also keep one delightful bonus nuance of **`わざわざ`** in your pocket for natural Japanese conversation: when someone does something thoughtful for you—like bringing omiyage souvenirs from their trip or walking you to the station—opening your thank-you with **`わざわざありがとうございます！`** or **`わざわざすみません！`** immediately shows that you *noticed* and *appreciate* the extra effort they put in! Conversely, if you want to gently reassure a friend not to go out of their way for you, **`わざわざ来なくても大丈夫だよ`** ('You don't need to come all this way, really!') sounds warm, considerate, and unmistakably natural. Four tiny adverbs—massive boost in real-world social sensitivity!",
              "And notice how **`つい`** compares with its close cousin **`うっかり`** ('carelessly / absentmindedly'): **`うっかり`** is purely a slip of attention (`うっかり名前を忘れた` — 'I carelessly forgot their name'), whereas **`つい`** carries that relatable **'I couldn't resist / I got carried away!'** pull (`つい夜更かししてしまった`, `つい甘いものを買ってしまった`). Spot that difference and you'll catch the exact emotional subtext in every Japanese dialogue!",
              "Try testing yourself this week whenever something tiny happens in your own day: did you do it on purpose (**`わざと`**), did someone go out of their way for you (**`わざわざ`**), did you give in to a harmless temptation (**`つい`**), or did a warm memory quietly drift into your mind (**`ふと`**)? Those four tiny adverbs instantly add genuine emotional depth to every story you tell in Japanese—and make understanding native speakers twice as fun and rewarding, whether you're teasing a mischievous cat or thanking a thoughtful café owner for saving your favorite blueberry muffin after a long, busy Monday afternoon in Kichijōji! Keep listening for all four in every Japanese conversation, drama, and podcast you hear.",
            ],
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "わざと",
        reading: "わざと",
        meaning: "on purpose / deliberately (often playful/mischievous)",
        note: "わざとじゃない = it wasn't on purpose",
      },
      {
        word: "わざわざ",
        reading: "わざわざ",
        meaning: "going out of one's way / taking extra trouble",
        note: "わざわざありがとう！",
      },
      {
        word: "つい",
        reading: "つい",
        meaning: "unintentionally / couldn't resist (+ てしまう)",
        note: "つい買ってしまう",
      },
      {
        word: "ふと",
        reading: "ふと",
        meaning: "suddenly / spontaneously (quiet thought or glance)",
        note: "ふと思い出す, ふと気付く",
      },
      { word: "いたずら", reading: "いたずら", meaning: "mischief / prank", note: "いたずらをする = play a prank" },
      {
        word: "本音",
        reading: "ほんね",
        meaning: "true feelings / honest inner thoughts",
        note: "つい本音を言ってしまう",
      },
      {
        word: "金木犀",
        reading: "きんもくせい",
        meaning: "fragrant olive / sweet osmanthus (autumn flower)",
        note: "Iconic scent of Japanese autumn!",
      },
      {
        word: "財布のひもが緩む",
        reading: "さいふのひもがゆるむ",
        meaning: "purse strings loosen (spending freely)",
        note: "Classic Japanese idiom",
      },
      {
        word: "構う",
        reading: "かまう",
        meaning: "to pay attention to / fuss over / mind",
        note: "構ってほしい = wants attention",
      },
    ],
    miniChecks: [
      {
        id: "n3-l110-q1",
        prompt: "Choose the warm thank-you adverb: 「雨の中、（　　）届けてくださってありがとうございます。」",
        choices: ["わざと", "わざわざ", "つい", "ふと"],
        answerIndex: 1,
        explanation: "Thanking someone for taking extra trouble to deliver something in the rain requires わざわざ!",
      },
      {
        id: "n3-l110-q2",
        prompt: "Fill the blank: 「急いでいたので、（　　）傘を電車に忘れてしまった。」",
        choices: ["わざと", "わざわざ", "つい", "ふと"],
        answerIndex: 2,
        explanation: "An unintended slip paired with 〜てしまった takes つい (or うっかり).",
      },
      {
        id: "n3-l110-q3",
        prompt: "Which sentence uses ふと naturally?",
        choices: [
          "カフェでコーヒーを飲んでいたら、ふと小学生の頃の友達を思い出した。",
          "ふと大きな爆発音が聞こえた。",
          "ふと来てくれてありがとう。",
          "ふとテストで満点を取るために毎日勉強した。",
        ],
        answerIndex: 0,
        explanation: "ふと captures a quiet, spontaneous memory or realization popping gently into mind.",
      },
      {
        id: "n3-l110-q4",
        prompt: "What does 「わざとじゃないんです！」 mean?",
        choices: [
          "I went out of my way for you!",
          "I didn't do it on purpose!",
          "I suddenly remembered!",
          "I couldn't resist!",
        ],
        answerIndex: 1,
        explanation: "わざとじゃない = 'It wasn't on purpose / I didn't mean to!'",
      },
    ],
    takeaway:
      "Read human (and cat!) intentions like a pro: わざと for deliberate or mischievous acts, わざわざ for going out of one's way, つい for irresistible or accidental slips, and ふと for gentle, spontaneous thoughts and glances.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N3 high-frequency adverbs",
        reason: "Lock in わざと, わざわざ, つい, ふと, and 突然 so you never hesitate in listening tests.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare intention adverbs in full sentences",
        reason: "Spot how ending verbs (てしまう, ありがとう, 思い出す) mirror each adverb.",
      },
    ],
  },

  "spoken-nuance-tamono-kke": {
    slug: "spoken-nuance-tamono-kke",
    hook: {
      setting:
        "Evening · Sipping dark roast at Kissaten Kohaku as Kenji-san pulls out a faded photo album of 1980s Kichijōji",
      text: "Kenji-san flips open a vintage photo album and smiles warmly: 'Back in my twenties, I **used to go** to that jazz bar every Friday!' (**`よく行ったものだ`**). Leo leans in, then suddenly taps his forehead: 'Wait—**what day was** Sato-san's birthday **again**?! (**`何日だっけ？`**) I **heard** he loves matcha cake (**`抹茶ケーキが好きなんだって`**)—hey, **isn't that** the exact shop right across the street (**`あそこのお店じゃない？`**)? **I wonder if** they still have some left (**`残っているのでしょうか`**)?' Five deeply natural spoken-Japanese nuance endings in one warm evening!",
    },
    sections: [
      {
        id: "tamono-da-nostalgia",
        heading: "1. Warm Nostalgia ('Back Then, I Used To…'): 〜たものだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you look back fondly at a **repeated habit from the distant past** ('ah, back then I used to…'), attach **`ものだ`** (polite: **`ものです`**) to the **plain past verb (`Vた`)**! **`子どもの頃、夏休みは毎日川で泳いだものだ`** ('When I was a kid, I used to swim in the river every day during summer break'), **`学生時代はよくこの喫茶店に通ったものだ`** ('Back in my student days, I used to frequent this coffee shop all the time').",
              "Notice two crisp rules for nostalgic **`〜たものだ`**: (1) It ONLY works for **repeated past habits over a period of time**—never a single one-time event (`昨日ラーメンを食べたものだ` is ungrammatical!). (2) It pairs naturally with adverbs like **`よく`** ('often') and **`昔は`** ('back in the old days'), wrapping the memory in a warm golden glow!",
            ],
          },
          {
            type: "examples",
            title: "Fond Memories With 〜たものだ",
            items: [
              {
                jp: "昔は友達と夜遅くまで将来の夢を語り合ったものだ。",
                markup:
                  "{昔|むかし}は{友達|ともだち}と{夜遅|よるおそ}くまで{将来|しょうらい}の{夢|ゆめ}を{語|かた}り{合|あ}ったものだ。",
                en: "Back in the old days, I used to talk late into the night with friends about our dreams for the future.",
                literal: "Long-ago friends-with night-late-until future-of dreams talked-together-used-to.",
              },
              {
                jp: "祖母の家に行くと、いつも手作りのスイカゼリーを食べさせてくれたものです。",
                markup:
                  "{祖母|そぼ}の{家|いえ}に{行|い}くと、いつも{手作|てづく}りのスイカゼリーを{食|た}べさせてくれたものです。",
                en: "Whenever I visited my grandmother's house, she used to always treat me to homemade watermelon jelly.",
                literal: "Grandmother's house-to go-when, always handmade watermelon-jelly let-me-eat-used-to.",
              },
            ],
          },
        ],
      },
      {
        id: "kke-and-ndatte",
        heading: "2. Fuzzy Memory Checks (〜っけ) & Casual Hearsay (〜んだって)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step straight into real, unscripted Tokyo conversation with two endings you will hear ten times a day:",
              "• **`〜っけ`** ('…was it again? / …didn't I?'): attaches to **past plain forms (`Vた`, `だった`, `かった`)** or polite `でした` when you **once knew something and are trying to jog your fuzzy memory**—either talking to yourself OR checking with a friend! **`明日の集合時間、何時だっけ？`** ('What time was tomorrow's meeting time again?'), **`あれ、家の鍵閉めたっけ？`** ('Wait—did I lock the front door?!'), **`あの人の名前、田中さんでしたっけ？`** ('Was their name Tanaka-san again?'). Remember: NEVER use `っけ` for brand-new facts you never knew in the first place!\n• **`〜んだって`** (casual spoken twin of **`〜そうだ`** — 'I heard that… / apparently…'): **`来月から駅前に新しい本屋ができるんだって！`** ('I heard a new bookstore is opening in front of the station next month!'), **`ミカさん、今週末京都へ行くんだって`** ('Apparently Mika is going to Kyoto this weekend'). Attaches to plain forms (nouns and な-adjectives take **`な`**: `休みないんだって` / `静かなんだって`).",
            ],
          },
          {
            type: "examples",
            title: "Jogging Memory (〜っけ) & Sharing News (〜んだって)",
            items: [
              {
                jp: "あれ、この店の定休日は火曜日だったっけ、水曜日だったっけ？",
                markup:
                  "あれ、この{店|みせ}の{定休日|ていきゅうび}は{火曜日|かようび}だったっけ、{水曜日|すいようび}だったっけ？",
                en: "Wait—was this shop's regular closing day Tuesday again, or Wednesday?",
                literal: "Huh, this shop's regular-holiday Tuesday was-again, Wednesday was-again?",
              },
              {
                jp: "佐藤さん、来月から新しいプロジェクトのリーダーになるんだって！",
                markup: "{佐藤|さとう}さん、{来月|らいげつ}から{新|あたら}しいプロジェクトのリーダーになるんだって！",
                en: "I heard Sato-san is becoming the leader of the new project starting next month!",
                literal: "Sato-san, next-month-from new project-of leader becomes-I-heard!",
              },
            ],
          },
        ],
      },
      {
        id: "janai-and-nodeshouka",
        heading: "3. Surprise Confirmation (〜じゃない) & Polite Wondering (〜のでしょうか)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, compare two wonderful question-and-confirmation endings at opposite ends of the politeness scale:",
              "• **Rising-tone **`〜じゃない（か）`** ('Isn't that…?! / Hey, look…!')**: expresses **warm surprise, sudden realization, or friendly confirmation**—NOT negation! **`わあ、すごく上手に描けたじゃない！`** ('Whoa, you drew that super well, didn't you!'), **`あ、あそこにいるのレオ君じゃない？`** ('Hey, isn't that Leo over there?!').\n• **`〜のでしょうか`** ('I wonder if… / Could it be that…?'): the **ultra-polite, soft, indirect way to ask a question or voice a thoughtful wonder** in business emails, speeches, and essays! **`この計画は本当に実現できるのでしょうか`** ('I wonder whether this plan can truly be realized?'), **`何時ごろ到着されるのでしょうか`** ('Around what time might you be arriving?'). Compare blunt `いつ来ますか` with graceful `いつごろいらっしゃるのでしょうか`—instant N3/business elegance!",
            ],
          },
          {
            type: "examples",
            title: "Friendly Confirmation (じゃない) & Graceful Questions (のでしょうか)",
            items: [
              {
                jp: "すごい！昨日のテスト、満点だったじゃない！おめでとう！",
                markup: "すごい！{昨日|きのう}のテスト、{満点|まんてん}だったじゃない！おめでとう！",
                en: "Awesome! You got a perfect score on yesterday's test, didn't you! Congrats!",
                literal: "Amazing! Yesterday-of test, full-marks was-isn't-it! Congrats!",
              },
              {
                jp: "こちらの書類は、いつまでに提出すればよろしいのでしょうか。",
                markup: "こちらの{書類|しょるい}は、いつまでに{提出|ていしゅつ}すればよろしいのでしょうか。",
                en: "By when should I submit these documents, I wonder?",
                literal: "These documents, when-by submit-if would-be-good wonder-question?",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Why Rising Intonation Changes Everything on じゃない!",
            body: "With flat/falling tone, 食べないじゃない / 本じゃない is a plain negative. With lively rising tone (上手じゃない！ / 彼じゃない？), it flips into warm surprise or 'Hey, isn't that...?!'—listen for the melody!",
          },
        ],
      },
      {
        id: "photo-album-scene",
        heading: "4. Story Time: 1980s Kichijōji & Sato-san's Birthday Surprise",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Flip through Kenji-san's faded 1980s Kichijōji album at Kissaten Kohaku—hearing **`たものだ`**, **`っけ`**, **`んだって`**, **`じゃない`**, and polite **`のでしょうか`** bring warmth, humor, and real-life Tokyo cadence to the counter!",
              "Listen closely to how effortlessly the register glides from casual friends to polite respect: Kenji-san wraps his youth in nostalgic **`よく通ったものだ`**; Leo checks his fuzzy memory with **`何日だったっけ`** and shares office gossip with **`抹茶ケーキが好きなんだって`**; Mika spots the bakery across the street with surprised **`あそこのお店じゃない？`**; and Leo asks the shop clerk—or wonders aloud politely—with **`まだ残っているのでしょうか`**! Master these five endings and your spoken Japanese stops sounding like a textbook and starts sounding unmistakably alive.",
              "Before you flip open Kenji-san's vintage photo album, keep one quick social-register map in mind for today's five endings! **`〜っけ`** and **`〜んだって`** belong warmly to **casual conversation with friends, family, and close coworkers** (with a boss or client, upgrade `〜っけ` to `〜でしたでしょうか` and `〜んだって` to `〜と伺っております` / `〜そうです`). Meanwhile, **`〜たものだ / 〜たものです`** and **`〜のでしょうか`** glide gracefully across **both polite speech and written essays**—giving you the exact emotional warmth for nostalgic stories and the exact dignified softness for respectful questions!",
              "Also notice one cute everyday nuance of **`〜っけ`**: you can use it both **aloud to yourself** (`あれ、傘どこに置いたっけ…` — 'Hmm, where did I put my umbrella again…') and **directly to a friend** (`ねえ、駅前のカフェ何時までだったっけ？` — 'Hey, until what time was that café by the station open again?'). Pair that with Kenji-san's warm **`〜たものだ`** memories and graceful **`〜のでしょうか`**, and your spoken Japanese will flow with unmistakable authenticity—right down to the casual banter, friendly surprises, and warm nostalgia you'll hear every single evening in a cozy neighborhood kissaten across Tokyo, from Kichijōji to Shimokitazawa and beyond—let's open Kenji-san's faded photo album together right now!",
            ],
          },
          {
            type: "scene",
            title: "Memories of Old Kichijōji",
            location: "Kissaten Kohaku · Wednesday 7:20 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "ほら、これ見てごらん。四十年前の吉祥寺駅前だよ。若い頃は毎週末、このレコード屋によく通ったものだ。",
                markup:
                  "ほら、これ{見|み}てごらん。{四十年前|よんじゅうねんまえ}の{吉祥寺駅前|きちじょうじえきまえ}だよ。{若|わか}い{頃|ころ}は{毎週末|まいしゅうまつ}、このレコード{屋|や}によく{通|かよ}ったものだ。",
                en: "Look, take a peek at this. It's Kichijōji Station forty years ago. When I was young, I used to visit this record shop every weekend.",
              },
              {
                speaker: "Leo",
                jp: "わあ、すごい！健司さん、今の僕と変わらないくらい若いじゃないですか！ギターも弾いていたんですか？",
                markup:
                  "わあ、すごい！{健司|けんじ}さん、{今|いま}の{僕|ぼく}と{変|か}わらないくらい{若|わか}いじゃないですか！ギターも{弾|ひ}いていたんですか？",
                en: "Whoa, awesome! Kenji-san, you're practically as young as me right now, aren't you! You used to play guitar too?",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、当時は仲間と公園でよく歌ったものだよ。懐かしいなあ。",
                markup:
                  "はは、{当時|とうじ}は{仲間|なかま}と{公園|こうえん}でよく{歌|うた}ったものだよ。{懐|なつ}かしいなあ。",
                en: "Haha, back then I used to sing in the park with my buddies all the time. How nostalgic!",
              },
            ],
            punchline: "Even Mika snapped a quick mental picture of twenty-year-old rock-star Kenji-san.",
          },
          {
            type: "scene",
            title: "Planning Sato-san's Birthday Cake",
            location: "Kohaku Table · 7:40 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、そういえば佐藤さんの誕生日、今週の金曜日だったっけ？",
                markup:
                  "あ、そういえば{佐藤|さとう}さんの{誕生日|たんじょうび}、{今週|こんしゅう}の{金曜日|きんようび}だったっけ？",
                en: "Oh, speaking of which—was Sato-san's birthday this Friday again?",
              },
              {
                speaker: "Mika",
                jp: "うん、そうだよ！しかも高橋部長の話によると、佐藤さんって濃厚な抹茶ケーキが大好きなんだって。",
                markup:
                  "うん、そうだよ！しかも{高橋部長|たかはしぶちょう}の{話|はなし}によると、{佐藤|さとう}さんって{濃厚|のうこう}な{抹茶|まっちゃ}ケーキが{大好|だいす}きなんだって。",
                en: "Yep, that's right! Plus according to Manager Takahashi, I heard Sato-san absolutely loves rich matcha cake.",
              },
              {
                speaker: "Leo",
                jp: "あっ、それなら駅前のパティスリーが有名じゃない？金曜日の夕方に買いに行っても、まだ残っているのでしょうか……健司さん、予約したほうがいいですよね？",
                markup:
                  "あっ、それなら{駅前|えきまえ}のパティスリーが{有名|ゆうめい}じゃない？{金曜日|きんようび}の{夕方|ゆうがた}に{買|か}いに{行|い}っても、まだ{残|のこ}っているのでしょうか……{健司|けんじ}さん、{予約|よやく}したほうがいいですよね？",
                en: "Oh, in that case isn't the patisserie by the station famous for it? I wonder if any will still be left if we go buy it Friday evening… Kenji-san, we should reserve one, shouldn't we?",
              },
            ],
            punchline: "Kenji-san nodded wisely—and Leo immediately reserved a whole Kyoto-matcha cake for Friday.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜たものだ for a Single Recent Event!",
            wrong: {
              jp: "昨日、初めてスカイツリーに登ったものだ。",
              markup: "{昨日|きのう}、{初|はじ}めてスカイツリーに{登|のぼ}ったものだ。",
              literal: "たものだ only recalls repeated habits from the distant past, never a one-off yesterday event.",
            },
            right: {
              jp: "子どもの頃は、毎年家族で海に泳ぎに行ったものだ。",
              markup:
                "{子|こ}どもの{頃|ころ}は、{毎年|まいとし}{家族|かぞく}で{海|うみ}に{泳|およ}ぎに{行|い}ったものだ。",
              en: "When I was a child, I used to go swimming at the ocean with my family every year.",
            },
            explanation:
              "Nostalgic 〜たものだ requires a repeated, habitual experience from the past (often paired with よく, いつも, or 毎年).",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜っけ for Brand-New Questions You Never Knew!",
            wrong: {
              jp: "すみません、初めまして。お名前は何でしたっけ？",
              markup: "すみません、{初|はじ}めまして。お{名前|なまえ}は{何|なん}でしたっけ？",
              literal: "You can't 'try to recall' a stranger's name you've never heard before!",
            },
            right: {
              jp: "すみません、初めまして。お名前をお伺いしてもよろしいでしょうか。",
              markup: "すみません、{初|はじ}めまして。お{名前|なまえ}をお{伺|うかが}いしてもよろしいでしょうか。",
              en: "Excuse me, nice to meet you. May I ask your name?",
            },
            explanation:
              "〜っけ specifically signals 'I knew this before, help me remember!' For a first-time question, use standard polite questions like 〜でしょうか.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜たものだ",
        reading: "〜たものだ",
        meaning: "used to ~ (warm nostalgia for past habits)",
        note: "よく通ったものだ; repeated past habits only",
      },
      {
        word: "〜っけ",
        reading: "〜っけ",
        meaning: "...was it again? (checking fuzzy memory)",
        note: "何時だっけ？ / 鍵閉めたっけ？",
      },
      {
        word: "〜んだって",
        reading: "〜んだって",
        meaning: "I heard that ~ / apparently ~ (casual hearsay)",
        note: "Spoken casual twin of 〜そうだ",
      },
      {
        word: "〜じゃない（か）",
        reading: "〜じゃない（か）",
        meaning: "isn't that ~?! (warm surprise/confirmation)",
        note: "Spoken with lively rising intonation",
      },
      {
        word: "〜のでしょうか",
        reading: "〜のでしょうか",
        meaning: "I wonder if ~ / could it be ~? (polite soft question)",
        note: "Graceful business & essay question form",
      },
      { word: "当時", reading: "とうじ", meaning: "at that time / back in those days", note: "当時はよく歌ったものだ" },
      {
        word: "懐かしい",
        reading: "なつかしい",
        meaning: "nostalgic / brings back fond memories",
        note: "Classic companion to 〜たものだ",
      },
      { word: "濃厚（な）", reading: "のうこう", meaning: "rich / thick / intense (flavor)", note: "濃厚な抹茶ケーキ" },
      { word: "定休日", reading: "ていきゅうび", meaning: "regular closing day (of a shop)", note: "水曜日が定休日" },
    ],
    miniChecks: [
      {
        id: "n3-l111-q1",
        prompt: "Choose the nostalgic habit ending: 「学生時代は、お金がなくてよく学食のカレーを食べた（　　）。」",
        choices: ["ものだ", "っけ", "んだって", "のでしょうか"],
        answerIndex: 0,
        explanation: "Reminiscing fondly about a repeated past habit uses Vた + ものだ.",
      },
      {
        id: "n3-l111-q2",
        prompt: "You want to double-check a fact you forgot: 「あれ、ミーティングの部屋、302号室（　　）？」",
        choices: ["だものだ", "だったっけ", "なんだって", "ものですか"],
        answerIndex: 1,
        explanation: "Checking fuzzy memory ('was it Room 302 again?') uses 〜だったっけ / 〜だっけ.",
      },
      {
        id: "n3-l111-q3",
        prompt: "What does 「わあ、すごくきれいになったじゃない！」 express?",
        choices: [
          "It didn't become clean at all.",
          "Warm surprise: 'Whoa, it turned out super clean, didn't it!'",
          "I heard someone else cleaned it.",
          "I wonder if it will get clean.",
        ],
        answerIndex: 1,
        explanation: "Spoken with rising/exclamatory tone, 〜じゃない expresses warm surprise and confirmation!",
      },
      {
        id: "n3-l111-q4",
        prompt: "Which sentence uses 〜のでしょうか for a polite, indirect question?",
        choices: [
          "次の電車は何時に出発するのでしょうか。",
          "次の電車は何時に出発したっけ。",
          "次の電車は何時に出発するんだって。",
          "次の電車は何時に出発したものだ。",
        ],
        answerIndex: 0,
        explanation: "〜のでしょうか softens a question into polite, graceful wondering.",
      },
    ],
    takeaway:
      "Speak with authentic Tokyo warmth and nuance: reminisce with 〜たものだ, jog fuzzy memory with 〜っけ, share casual news with 〜んだって, confirm with lively 〜じゃない, and ask graceful polite questions with 〜のでしょうか.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare casual vs. polite sentence endings",
        reason: "See how っけ, んだって, and のでしょうか shift register effortlessly.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N3 conversation & memory vocabulary",
        reason: "Reinforce 当時, 懐かしい, 濃厚, and 定休日.",
      },
    ],
  },

  "vagueness-nanka-ittai-nakanaka": {
    slug: "vagueness-nanka-ittai-nakanaka",
    hook: {
      setting: "Friday evening · Celebrating the final lesson of JLPT N3 at Kissaten Kohaku!",
      text: "Welcome to **Lesson 112 — the grand finale of JLPT N3!** Raising a celebratory cup at Kissaten Kohaku, Mika praises Leo's Japanese—and Leo modestly hedges, 'Someone **like me** still has a long way to go!' (**`僕なんかまだまだだよ`**). Then he asks, 'Want **coffee or something** (**`コーヒーか何か`**) to celebrate?'—before Kenji-san grins and delivers the ultimate N3 compliment: 'Leo, your Japanese is **surprisingly impressive** (**`なかなか上手になったね`**)!' Wait—what **on earth** (**`一体`**) happened to N5's negative `なかなか〜ない`?! Unlock **`なんか・なんて・など`**, **`か何か`**, **`一体`**, and **positive `なかなか`** to graduate JLPT N3 in style!",
    },
    sections: [
      {
        id: "nanka-nante-nado-kananika",
        heading: "1. Humble Hedging & Casual Examples: なんか・なんて・など & 〜か何か",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Japanese conversation loves keeping things soft, modest, and unpushy! Meet the four-piece hedging family you hear constantly in everyday life:",
              "• **`N + なんか`** (casual spoken) / **`N + など`** (polite/written): lists a **modest example** ('things like ~ / for example ~') OR **humbly downplays oneself** (`私なんかまだまだです` — 'Someone like me still has a long way to go!', `コーヒーなんかどう？` — 'How about coffee or something?'). Careful: never attach `なんか` to a boss or honored guest (`社長なんか` sounds dismissive!).\n• **`〜なんて`** ('such a thing as… / to think that…!'): adds **surprise, emotion, or light dismissal** (`N3を全部終わらせるなんてすごい！` — 'To think you finished all of N3—amazing!', `あんなに簡単だなんて思わなかった` — 'I never imagined it would be that easy!').\n• **`N + か何か`** (`かなにか` — '[noun] or something'): the friendliest, lowest-pressure way to make a suggestion or vague guess (`週末に映画か何か見に行かない？` — 'Want to go see a movie or something this weekend?', `風邪か何かひいたのかな` — 'I wonder if I caught a cold or something').",
            ],
          },
          {
            type: "examples",
            title: "Modest Examples & Soft Suggestions",
            items: [
              {
                jp: "私なんかまだまだですが、これからも毎日楽しく勉強を続けます。",
                markup:
                  "{私|わたし}なんかまだまだですが、これからも{毎日|まいにち}{楽|たの}しく{勉強|べんきょう}を{続|つづ}けます。",
                en: "Someone like me still has a long way to go, yet I'll keep studying happily every day from here on too.",
                literal: "Me-like still-still-am-but, from-now-on every-day happily study continue.",
              },
              {
                jp: "ちょっと疲れたね。近くのカフェでお茶か何か飲んで休まない？",
                markup:
                  "ちょっと{疲|つか}れたね。{近|ちか}くのカフェでお{茶|ちゃ}か{何|なに}か{飲|の}んで{休|やす}まない？",
                en: "We're a bit tired, huh. Want to take a break and have tea or something at a nearby café?",
                literal: "A-little tired-huh. Nearby café-at tea-or-something drinking won't-rest?",
              },
            ],
          },
        ],
      },
      {
        id: "ittai-what-on-earth",
        heading: "2. 'What on Earth?!': Emphatic Question Opener 一体",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an ordinary question isn't strong enough to express your **bafflement, urgency, or exasperation**, drop **`一体`** (`いったい` — 'on earth / in the world') right before a question word (`何`, `どこ`, `誰`, `いつ`, `どうして`, `いくら`)!",
              "**`一体どうしたんですか？！`** ('What on earth happened?!'), **`鍵は一体どこへ消えたんだろう`** ('Where in the world could my keys have vanished to?!'), **`この行列は一体何のために並んでいるの？`** ('What on earth are people lining up in this line for?!'). Notice: **`一体`** ALWAYS pairs with a **question word**—never use it in a plain yes/no statement!",
            ],
          },
          {
            type: "examples",
            title: "Adding Real Drama to Questions With 一体",
            items: [
              {
                jp: "さっきまでここにあったノートが、一体どこへ行ってしまったんだろう。",
                markup: "さっきまでここにあったノートが、{一体|いったい}どこへ{行|い}ってしまったんだろう。",
                en: "Where on earth could the notebook that was right here a moment ago have gone?",
                literal: "Moment-ago-until here-at existed notebook, on-earth where-to went-regrettably-wonder.",
              },
              {
                jp: "一体どうしてこんなに急に気温が下がったのか、ニュースで調べてみよう。",
                markup:
                  "{一体|いったい}どうしてこんなに{急|きゅう}に{気温|きおん}が{下|さ}がったのか、ニュースで{調|しら}べてみよう。",
                en: "Let's check the news to see why on earth the temperature dropped so suddenly like this.",
                literal: "On-earth why this-much suddenly temperature dropped-question, news-on let's-check.",
              },
            ],
          },
        ],
      },
      {
        id: "positive-vs-negative-nakanaka",
        heading: "3. The Two Faces of なかなか: 'Pretty Impressive!' vs. 'Not Easily'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back at N5, you learned **`なかなか〜ない`** ('not easily / takes forever': `バスがなかなか来ない` 'The bus just won't come!'). Now unlock its **super-useful positive twin at N3**: when **`なかなか`** appears with a **POSITIVE adjective or verb**, it means **'quite / pretty / surprisingly impressive!'**",
              "**`この店のカレー、なかなか美味しいね！`** ('This shop's curry is pretty darn delicious!'), **`レオ君の日本語、なかなか上手になったね！`** ('Leo, your Japanese has gotten quite impressive!'), **`なかなかいいアイデアじゃない？`** ('Isn't that a pretty great idea?!').",
              "One subtle social tip: because positive **`なかなか`** carries a slightly **evaluative 'better than expected!'** flavor, it is awesome for praising food, ideas, peers, or juniors—just avoid using it to evaluate your boss's speech (`部長のスピーチ、なかなか良かったです` sounds like you're grading your manager!).",
            ],
          },
          {
            type: "examples",
            title: "Both Sides of なかなか",
            items: [
              {
                jp: "初めて作ったとは思えないくらい、なかなか本格的な味だね！",
                markup:
                  "{初|はじ}めて{作|つく}ったとは{思|おも}えないくらい、なかなか{本格的|ほんかくてき}な{味|あじ}だね！",
                en: "It's such a surprisingly authentic flavor that I can't believe it's your first time making it!",
                literal: "First-time made cannot-think extent, quite authentic flavor-is!",
              },
              {
                jp: "駅前の新しいお店は人気すぎて、なかなか予約が取れない。",
                markup:
                  "{駅前|えきまえ}の{新|あたら}しいお{店|みせ}は{人気|にんき}すぎて、なかなか{予約|よやく}が{取|と}れない。",
                en: "The new shop by the station is so popular that I can't easily get a reservation.",
                literal: "Station-front new shop too-popular-and, not-easily reservation cannot-get.",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Congratulations on Reaching Lesson 112 — JLPT N3 Complete!",
            body: "You just crossed the entire intermediate bridge from Zero through N5, N4, and all 38 lessons of JLPT N3! Next up in Stage 5 (JLPT N2): business keigo, newspaper prose, subtle social precision, and advanced nuance.",
          },
        ],
      },
      {
        id: "n3-graduation-scene",
        heading: "4. Story Time: Toasting the End of JLPT N3 at Kissaten Kohaku!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Raise a steaming siphon cup with Leo, Mika, Kenji-san, and Mochi as they celebrate finishing the entire JLPT N3 journey—weaving **`なんか`**, **`なんて`**, **`か何か`**, **`一体`**, and both faces of **`なかなか`** into one unforgettable Stage 4 finale!",
              "Listen closely to how naturally these subtle nuance words make the celebration feel 100% authentic: Leo uses **`僕なんかまだまだ`** to stay humble and **`ケーキか何か`** for a relaxed treat; Mika marvels with **`N3までやり通すなんてすごい`** ('To think you saw it all the way through N3—amazing!'); **`一体どうやって`** brings playful comic disbelief; and Kenji-san crowns the night with warm positive **`なかなか立派な日本語だ`** ('pretty darn impressive Japanese!'). Take a bow—you've officially mastered all 38 lessons of JLPT N3!",
              "Take one proud look back at how far you've traveled before raising your glass with Leo and Mika! Back in Stage 1 (Zero), you were learning how to read your very first hiragana shapes and order a single coffee at Kissaten Kohaku. Now, at the end of Stage 4 (JLPT N3), you can trace subtle reasons, frame formal presentations, decode compound verbs on sight, read between the lines of human intent, and hedge politely like a real Tokyo regular. Every single tool you've built across these 112 lessons is your launchpad straight into **Stage 5 · JLPT N2**—so raise your cup, celebrate this huge milestone with the whole Kichijōji crew, and get ready for the next chapter!",
            ],
          },
          {
            type: "scene",
            title: "The N3 Celebration Toast",
            location: "Kissaten Kohaku · Friday 7:30 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ君、N3の範囲を全部クリアしたんだって！？一年でここまでやり通すなんて、本当にすごいよ！一体どうやって時間を作ったの？",
                markup:
                  "レオ{君|くん}、N3の{範囲|はんい}を{全部|ぜんぶ}クリアしたんだって！？{一年|いちねん}でここまでやり{通|とお}すなんて、{本当|ほんとう}にすごいよ！{一体|いったい}どうやって{時間|じかん}を{作|つく}ったの？",
                en: "Leo, I heard you cleared the entire N3 curriculum?! To think you saw it all the way through here in a year—that's truly amazing! How on earth did you make the time?",
              },
              {
                speaker: "Leo",
                jp: "いやあ、僕なんかまだまだだよ！最初は文法がなかなか覚えられなくて焦ったけど、毎日少しずつ続けたおかげかな。",
                markup:
                  "いやあ、{僕|ぼく}なんかまだまだだよ！{最初|さいしょ}は{文法|ぶんぽう}がなかなか{覚|おぼ}えられなくて{焦|あせ}ったけど、{毎日|まいにち}{少|すこ}しずつ{続|つづ}けたおかげかな。",
                en: "Aw, someone like me still has a long way to go! At first I panicked because I couldn't easily memorize the grammar, yet I guess it's thanks to keeping at it little by little every day.",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、謙遜しなくていいよ。最近のレオ君の会話、なかなか自然で立派な日本語になってきたじゃないか！今日はお祝いに、特別なブレンドか何か淹れてあげよう。",
                markup:
                  "はは、{謙遜|けんそん}しなくていいよ。{最近|さいきん}のレオ{君|くん}の{会話|かいわ}、なかなか{自然|しぜん}で{立派|りっぱ}な{日本語|にほんご}になってきたじゃないか！{今日|きょう}はお{祝|いわ}いに、{特別|とくべつ}なブレンドか{何|なに}か{淹|い}れてあげよう。",
                en: "Haha, no need to be so modest. Lately your conversation has become pretty darn natural and impressive Japanese, hasn't it! Today, to celebrate, let me brew a special blend or something for you.",
              },
            ],
            punchline:
              "Kenji-san brought out his prized blue-mountain beans—and Mochi hopped onto the counter for the toast.",
          },
          {
            type: "scene",
            title: "Looking Ahead to JLPT N2",
            location: "Kohaku Counter · 8:05 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "うわあ、この特別ブレンド、香りも味もなかなか贅沢ですね！……次はついにN2の敬語や新聞表現に挑戦だ！",
                markup:
                  "うわあ、この{特別|とくべつ}ブレンド、{香|かお}りも{味|あじ}もなかなか{贅沢|ぜいたく}ですね！……{次|つぎ}はついにN2の{敬語|けいご}や{新聞表現|しんぶんひょうげん}に{挑戦|ちょうせん}だ！",
                en: "Whoa, this special blend has quite a luxurious aroma and flavor! …Next up, I'm finally taking on N2 keigo and newspaper expressions!",
              },
              {
                speaker: "Mika",
                jp: "おう、頼もしい！会議室の敬語なんか最初は緊張するかもしれないけど、レオ君ならすぐ慣れるよ！",
                markup:
                  "おう、{頼|たの}もしい！{会議室|かいぎしつ}の{敬語|けいご}なんか{最初|さいしょ}は{緊張|きんちょう}するかもしれないけど、レオ{君|くん}ならすぐ{慣|な}れるよ！",
                en: "Ooh, dependable! Conference-room keigo and the like might feel nerve-wracking at first, yet you'll get used to it in no time, Leo!",
              },
              {
                speaker: "Leo",
                jp: "ありがとう！よし、明日からも楽しく走り切るぞ！乾杯！",
                markup: "ありがとう！よし、{明日|あした}からも{楽|たの}しく{走|はし}り{切|き}るぞ！{乾杯|かんぱい}！",
                en: "Thanks! Alright, from tomorrow on too, let's keep running happily all the way! Cheers!",
              },
            ],
            punchline:
              "Stage 4 (JLPT N3) complete—next stop: Stage 5 (JLPT N2) and the conference-room elevator of keigo!",
          },
          {
            type: "pitfall",
            title: "Don't Attach なんか to a Superior or Honored Guest!",
            wrong: {
              jp: "社長なんか、いつもお忙しいですね。",
              markup: "{社長|しゃちょう}なんか、いつもお{忙|いそが}しいですね。",
              literal: "なんか downplays the noun before it—never use it on a boss or respected person!",
            },
            right: {
              jp: "社長は、いつもお忙しいですね。／ 私なんかまだまだです。",
              markup: "{社長|しゃちょう}は、いつもお{忙|いそが}しいですね。／ {私|わたし}なんかまだまだです。",
              en: "The president is always busy. / Someone like me still has a long way to go.",
            },
            explanation:
              "Use なんか to modestly downplay yourself (私なんか) or toss out casual examples (コーヒーなんか). Never aim it at people you want to show respect to!",
          },
          {
            type: "pitfall",
            title: "Don't Use 一体 Without a Question Word!",
            wrong: {
              jp: "今日は一体とても寒いです。",
              markup: "{今日|きょう}は{一体|いったい}とても{寒|さむ}いです。",
              literal: "一体 only intensifies questions containing a question word (何, どこ, 誰, どうして).",
            },
            right: {
              jp: "今日は一体どうしてこんなに寒いんだろう。",
              markup: "{今日|きょう}は{一体|いったい}どうしてこんなに{寒|さむ}いんだろう。",
              en: "Why on earth is it this cold today, I wonder?",
            },
            explanation:
              "Always pair 一体 with a question word (一体何, 一体どこ, 一体誰, 一体どうして) to express 'what/where/who/why on earth?!'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜なんか／など",
        reading: "〜なんか／など",
        meaning: "things like ~ / someone like ~ (humble/casual)",
        note: "私なんかまだまだ / コーヒーなんか",
      },
      {
        word: "〜なんて",
        reading: "〜なんて",
        meaning: "such a thing as ~ / to think that ~!",
        note: "やり通すなんてすごい！",
      },
      {
        word: "〜か何か",
        reading: "〜かなにか",
        meaning: "[noun] or something (soft, low-pressure)",
        note: "お茶か何か飲まない？",
      },
      {
        word: "一体",
        reading: "いったい",
        meaning: "on earth / in the world (with question words)",
        note: "一体どうして？ / 一体どこへ？",
      },
      {
        word: "なかなか",
        reading: "なかなか",
        meaning: "quite / surprisingly good (pos.) vs. not easily (neg.)",
        note: "なかなか美味しい vs. なかなか来ない",
      },
      { word: "範囲", reading: "はんい", meaning: "scope / range (of a test or topic)", note: "N3の範囲を全部クリア" },
      {
        word: "謙遜する",
        reading: "けんそんする",
        meaning: "to be modest / humble oneself",
        note: "謙遜しなくていいよ",
      },
      {
        word: "贅沢（な）",
        reading: "ぜいたく",
        meaning: "luxurious / extravagant / a real treat",
        note: "なかなか贅沢な時間",
      },
      { word: "行列", reading: "ぎょうれつ", meaning: "line / queue of people", note: "長い行列" },
    ],
    miniChecks: [
      {
        id: "n3-l112-q1",
        prompt: "What does なかなか mean in 「彼のプレゼンはなかなか説得力があったね」?",
        choices: [
          "It wasn't persuasive at all.",
          "It was quite / surprisingly persuasive.",
          "It took forever to start.",
          "It was too short.",
        ],
        answerIndex: 1,
        explanation:
          "Paired with a positive predicate (説得力があった), なかなか means 'quite / surprisingly impressive!'",
      },
      {
        id: "n3-l112-q2",
        prompt: "Complete the exasperated question: 「（　　）誰がこんなところに傘を置いたんだろう。」",
        choices: ["一体", "なかなか", "か何か", "なんか"],
        answerIndex: 0,
        explanation: "一体 pairs with question words (一体誰 = 'who on earth?!').",
      },
      {
        id: "n3-l112-q3",
        prompt:
          "Fill the blank for a friendly, low-pressure suggestion: 「帰り道にコンビニでアイス（　　）買って帰ろうよ。」",
        choices: ["か何か", "一体", "なかなか", "こそ"],
        answerIndex: 0,
        explanation: "N + か何か ('ice cream or something') makes a light, relaxed suggestion.",
      },
      {
        id: "n3-l112-q4",
        prompt: "Which sentence uses 〜なんて to express warm amazement?",
        choices: [
          "一年で漢字を千個も覚えるなんて、本当にすごい努力だね！",
          "社長なんて、明日お休みですか。",
          "今日はなんて晴れている。",
          "一体なんて時間ですか。",
        ],
        answerIndex: 0,
        explanation:
          "Plain clause + なんて highlights amazement or disbelief ('to think you memorized 1,000 kanji in a year!').",
      },
    ],
    takeaway:
      "You've completed all 38 lessons of JLPT N3! Speak with effortless natural nuance using なんか / なんて / など and 〜か何か for modest hedging, 一体 for dramatic questions, and both positive ('pretty impressive!') and negative ('not easily') なかなか.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review full JLPT N3 vocabulary deck",
        reason: "Celebrate finishing Stage 4 by testing your recall across all N3 themes.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Practice breaking down full N3 sentences",
        reason: "Combine every N3 connector, compound verb, and nuance ending before stepping into JLPT N2!",
      },
    ],
  },
};
