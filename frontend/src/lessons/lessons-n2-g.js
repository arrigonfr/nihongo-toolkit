// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "just-because-and-tedemo": {
    slug: "just-because-and-tedemo",
    hook: {
      setting: "Wednesday evening · Debating a limited-edition anime figurine at a Kichijōji curry diner",
      text: "Leo's coworker Kenta proudly announces he **went so far as to skip dinner for a week** (**`一週間も食事を抜いてまで`**) just to snag a rare limited figurine! Mika immediately fires back: '**Just because** it's rare doesn't mean you should starve yourself (**`珍しいからと言って、体を壊していいわけじゃない`**)!' Kenta shrugs, '**Because**, I wanted it **even if I had to** cut corners (**`だって、節約してでも欲しかったんだもん`**)!'—and Mika narrows her eyes: 'You preach about health **even though** you skipped dinner (**`健康オタクのくせして`**)!' Five punchy JLPT N2 patterns for challenging assumptions, extreme resolve, and sharp spoken banter!",
    },
    sections: [
      {
        id: "karatoitte-and-datte",
        heading: "1. Challenging Assumptions (〜からと言って) & Casual 'Because / Even' (だって)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone jumps from Fact A to an extreme conclusion B, JLPT N2 lets you calmly pump the brakes with **`[Plain clause] + からと言って〜ない / 〜とは限らない / 〜わけではない`** ('just because A, it doesn't follow that B!')!",
              "**`高いからと言って、必ずしも美味しいとは限らない`** ('Just because it's expensive doesn't necessarily mean it's delicious'), **`日本に長く住んでいるからと言って、敬語が完璧なわけではない`** ('Just because someone has lived in Japan a long time doesn't mean their keigo is flawless'), **`忙しいからと言って、睡眠を削っていいわけではない`** ('Just because you're busy doesn't mean it's okay to cut sleep'). Notice how **`からと言って`** almost ALWAYS closes with a **partial negation** (`とは限らない`, `わけではない`, `〜ない`)!",
              "Meanwhile, in lively spoken Japanese, **`だって`** wears two super-common everyday hats: (1) **Sentence-opening casual 'Well, because…!'** (`だって時間がなかったんだもん！` — 'Well, because I didn't have time!'), and (2) **Noun + `だって` = emphatic casual 'even ~'** (`プロだって間違うことがある` — 'Even pros make mistakes sometimes!', `私だって頑張ってるよ` — 'Even *I* am trying hard too!').",
            ],
          },
          {
            type: "examples",
            title: "Pushing Back (〜からと言って) & Casual Defenses (だって)",
            items: [
              {
                jp: "一度失敗したからと言って、すぐにあきらめる必要はないよ。",
                markup: "{一度|いちど}{失敗|しっぱい}したからと{言|い}って、すぐにあきらめる{必要|ひつよう}はないよ。",
                en: "Just because you failed once doesn't mean you need to give up right away.",
                literal: "Once failed because-saying, immediately give-up need exists-not.",
              },
              {
                jp: "だって、あんなにおいしそうなケーキを見たら誰だって食べたくなるよ！",
                markup: "だって、あんなにおいしそうなケーキを{見|み}たら{誰|だれ}だって{食|た}べたくなるよ！",
                en: "Well, because if you see a cake looking that delicious, even anyone would want to eat it!",
                literal: "Because, that-much delicious-looking cake see-if anyone-even want-to-eat-becomes!",
              },
            ],
          },
        ],
      },
      {
        id: "kuseshite-colloquial-sting",
        heading: "2. Sharp Spoken Side-Eye: 〜くせして",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember N3's critical **`〜くせに`** ('even though [they have the nerve to…]')? Meet its **even punchier, more colloquial spoken twin `〜くせして`**! Attachment is identical (`V plain`, `い-adj`, `な-adj + な`, `N + の` + `くせして`), and it ALWAYS packs a **sharp teasing or scolding sting** toward a person with the same subject in both clauses:",
              "**`自分は何も手伝わないくせして、文句ばかり言っている`** ('Even though he doesn't help at all himself, he does nothing but complain!'), **`甘いものが大好きなくせして、みんなの前では平気な顔をしている`** ('Even though he loves sweets, he plays it cool in front of everyone!'). Just like `くせに`, keep **`くせして`** strictly for casual chats—never aim it at a boss, client, or inanimate weather!",
            ],
          },
          {
            type: "examples",
            title: "Colloquial Criticism & Teasing With 〜くせして",
            items: [
              {
                jp: "泳げないくせして、深いプールに飛び込もうとするから危ないよ！",
                markup: "{泳|およ}げないくせして、{深|ふか}いプールに{飛|と}び{込|こ}もうとするから{危|あぶ}ないよ！",
                en: "Even though you can't swim, you try to dive into the deep pool—that's dangerous!",
                literal: "Cannot-swim despite-nerve, deep pool-into try-to-dive-so dangerous!",
              },
              {
                jp: "本当はすごく緊張しているくせして、余裕そうな顔をしているね。",
                markup:
                  "{本当|ほんとう}はすごく{緊張|きんちょう}しているくせして、{余裕|よゆう}そうな{顔|かお}をしているね。",
                en: "Even though you're actually super nervous, you're putting on a totally relaxed face, aren't you!",
                literal: "Truth-is very nervous-being despite-nerve, relaxed-looking face making-are.",
              },
            ],
          },
        ],
      },
      {
        id: "tedemo-vs-temade",
        heading: "3. Extreme Effort: 'Even If I Have To' (〜てでも) vs. 'Going So Far As To' (〜てまで)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is one of JLPT N2's most rewarding contrast pairs—both attach directly to the **`て`-form** and spotlight an **extreme sacrifice A in order to achieve B**, yet their **speaker attitude** is completely different!",
              "• **`Vて + でも`** ('EVEN IF I have to do [extreme measure A], I'm determined to achieve B!'): expresses **YOUR OWN fierce willpower or urgent goal**—so the second half is almost always **volitional desire or determination (`〜たい`, `〜つもりだ`, `〜てみせる`)**! **`借金をしてでも、自分の店を開きたい`** ('Even if I have to borrow money, I want to open my own shop!'), **`徹夜してでも、明日までに仕上げます`** ('Even if I have to pull an all-nighter, I'll finish it by tomorrow!').\n• **`Vて + まで`** ('going SO FAR AS TO do [extreme A] just for B?!'): looks **from the outside with surprise, disbelief, or criticism** at an extreme action! **`食事を抜いてまで、限定グッズを買うなんて信じられない`** ('Going so far as to skip meals just to buy limited merch—I can't believe it!'), **`うそをついてまで勝ちたいとは思わない`** ('I don't want to win if it means going so far as to lie').",
              "Instant 1-second test: **Fierce 'I'm willing to do X to get Y!'** → **`〜てでも`**. **Shocked/critical 'Going all the way to X just for Y?!'** → **`〜てまで`**!",
            ],
          },
          {
            type: "examples",
            title: "Fierce Will (〜てでも) vs. Shocked Extreme (〜てまで)",
            items: [
              {
                jp: "どんなに高いチケットを買ってでも、あのバンドの解散ライブだけは観に行きたい！",
                markup:
                  "どんなに{高|たか}いチケットを{買|か}ってでも、あのバンドの{解散|かいさん}ライブだけは{観|み}に{行|い}きたい！",
                en: "Even if I have to buy an expensive ticket, I really want to go see that band's farewell concert!",
                literal: "No-matter-how expensive ticket buying-even, that band's farewell-live-only want-to-go-see!",
              },
              {
                jp: "無理をして体調を崩してまで、残業を続けるべきではない。",
                markup:
                  "{無理|むり}をして{体調|たいちょう}を{崩|くず}してまで、{残業|ざんぎょう}を{続|つづ}けるべきではない。",
                en: "You should not keep working overtime to the point of overdoing it and ruining your health.",
                literal: "Overdoing health ruining-even-up-to, overtime continue should-not.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "〜てでも vs. 〜てまで in One Glance",
            body: "〜てでも = YOUR OWN fierce determination ('even if I have to do X, I will do Y!'). 〜てまで = amazed or critical view of an extreme sacrifice ('going so far as to do X just for Y?!').",
          },
        ],
      },
      {
        id: "figurine-debate-scene",
        heading: "4. Story Time: The Limited-Edition Figurine Debate",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pull up a chair at the Kichijōji curry diner as Kenta defends his rare-figurine budget against Leo and Mika—watching **`てまで`**, **`からと言って`**, **`だって`**, **`てでも`**, and **`くせして`** turn a friendly dinner debate into pure N2 gold!",
              "Listen closely to how naturally all five patterns snap into real spoken rhythm across both scenes: Leo reacts with wide-eyed shock using **`食事を抜いてまで`** ('going so far as to skip meals?!'); Mika pushes back cleanly with **`珍しいからと言って、健康を犠牲にしていいわけじゃない`**; Kenta defends his collector passion with **`だって`** and **`節約してでも欲しかった`**; and Mika lands the teasing knockout with **`健康オタクのくせして`**!",
              "Before you dig into your curry alongside Leo, lock in one extra JLPT N2 exam check: **`〜からと言って`** almost always teams up with a **softened or partial negative** at the end of the sentence (`〜とは限らない`, `〜わけではない`, `〜ていいわけではない`, `〜ない`). Whenever you spot `からと言って` near the start of a long reading sentence, immediately jump to the end to see what overgeneralization the author is politely dismantling! And remember that **`だって`** works cleanly both as a casual sentence opener ('Well, because!') and right after a noun ('even ~')—making it one of the most expressive words in spoken Tokyo Japanese.",
            ],
          },
          {
            type: "scene",
            title: "Skipping Dinner for a Figurine?!",
            location: "Kichijōji Curry Diner · Wednesday 7:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "えっ、ケンタ君、その限定フィギュアを買うために一週間も夜ごはんを抜いてまでお金を貯めたの！？",
                markup:
                  "えっ、ケンタ{君|くん}、その{限定|げんてい}フィギュアを{買|か}うために{一週間|いっしゅうかん}も{夜|よる}ごはんを{抜|ぬ}いてまでお{金|かね}を{貯|た}めたの！？",
                en: "Wait, Kenta, you went so far as to skip dinner for a whole week just to save money for that limited figurine?!",
              },
              {
                speaker: "Kenta",
                jp: "だって、世界で五百体しかない超レアモデルなんだよ！少し節約してでも手に入れたかったんだ！",
                markup:
                  "だって、{世界|せかい}で{五百体|ごひゃくたい}しかない{超|ちょう}レアモデルなんだよ！{少|すこ}し{節約|せつやく}してでも{手|て}に{入|い}れたかったんだ！",
                en: "Well, because it's an ultra-rare model with only 500 made in the world! Even if I had to cut back a bit, I really wanted to get my hands on it!",
              },
              {
                speaker: "Mika",
                jp: "珍しいからと言って、ご飯を食べずにふらふらになっていいわけじゃないでしょ！普段みんなに『栄養バランスが大事』って説教してる健康オタクのくせして！",
                markup:
                  "{珍|めずら}しいからと{言|い}って、ご{飯|はん}を{食|た}べずにふらふらになっていいわけじゃないでしょ！{普段|ふだん}みんなに『{栄養|えいよう}バランスが{大事|だいじ}』って{説教|せっきょう}してる{健康|けんこう}オタクのくせして！",
                en: "Just because it's rare doesn't mean it's okay to go without food until you're dizzy! Even though you're the health nut who normally lectures everyone about balanced nutrition!",
              },
            ],
            punchline:
              "Kenta sheepishly ordered a double-vegetable curry to prove his health-nut credentials were still intact.",
          },
          {
            type: "scene",
            title: "Passions Worth Defending",
            location: "Curry Diner Table · 7:40 p.m.",
            lines: [
              {
                speaker: "Kenta",
                jp: "ぐっ、痛いところを突かれた……。でもレオ君だって、欲しい絶版マンガが見つかったら遠くまで探しに行ってでも買うでしょ？",
                markup:
                  "ぐっ、{痛|いた}いところを{突|つ}かれた……。でもレオ{君|くん}だって、{欲|ほ}しい{絶版|ぜっぱん}マンガが{見|み}つかったら{遠|とお}くまで{探|さが}しに{行|い}ってでも{買|か}うでしょ？",
                en: "Oof, you hit a sore spot… Still, even you, Leo—if you found an out-of-print manga you wanted, you'd buy it even if you had to go search far away, right?",
              },
              {
                speaker: "Leo",
                jp: "あはは、それは否定できないな！まあ、趣味を楽しむこと自体は素敵だけど、体を壊してまで無理するのはやめようね。",
                markup:
                  "あはは、それは{否定|ひてい}できないな！まあ、{趣味|しゅみ}を{楽|たの}しむこと{自体|じたい}は{素敵|すてき}だけど、{体|からだ}を{壊|こわ}してまで{無理|むり}するのはやめようね。",
                en: "Ahaha, I can't deny that! Well, enjoying a hobby itself is awesome, yet let's not overdo it to the point of ruining our health, okay?",
              },
              {
                speaker: "Mika",
                jp: "そうそう！今度からは『毎日百円ずつ貯金』みたいに、健康的な方法で手に入れようね！",
                markup:
                  "そうそう！{今度|こんど}からは『{毎日百円|まいにちひゃくえん}ずつ{貯金|ちょきん}』みたいに、{健康的|けんこうてき}な{方法|ほうほう}で{手|て}に{入|い}れようね！",
                en: "Exactly! From next time, let's get them in a healthy way like saving 100 yen a day!",
              },
            ],
            punchline:
              "Kenta proudly placed his tiny collector box beside his water glass—and promised never to skip dinner again.",
          },
          {
            type: "pitfall",
            title: "Don't Swap 〜てでも (Fierce Goal) and 〜てまで (Shocked/Critical Extreme)!",
            wrong: {
              jp: "うそをついてでも勝ちたいとは思わない。",
              markup: "うそをついてでも{勝|か}ちたいとは{思|おも}わない。",
              literal:
                "Criticizing or rejecting an extreme sacrifice ('even going so far as to lie') takes 〜てまで, not 〜てでも!",
            },
            right: {
              jp: "うそをついてまで勝ちたいとは思わない。",
              markup: "うそをついてまで{勝|か}ちたいとは{思|おも}わない。",
              en: "I don't want to win if it means going so far as to lie.",
            },
            explanation:
              "Use 〜てでも for positive determination ('even if I have to X, I WILL do Y'). Use 〜てまで when criticizing, rejecting, or marveling at an extreme measure!",
          },
          {
            type: "pitfall",
            title: "Don't End 〜からと言って With a Simple Positive Conclusion!",
            wrong: {
              jp: "安いからと言って、昨日三つも買った。",
              markup: "{安|やす}いからと{言|い}って、{昨日三|きのうみっ}つも{買|か}った。",
              literal: "からと言って challenges a hasty conclusion and needs a negative/partial-negative ending!",
            },
            right: {
              jp: "安いからと言って、必要ないものまで買うべきではない。",
              markup: "{安|やす}いからと{言|い}って、{必要|ひつよう}ないものまで{買|か}うべきではない。",
              en: "Just because it's cheap doesn't mean you should buy things you don't even need.",
            },
            explanation:
              "For a straightforward reason ('because it was cheap, I bought three'), use ので or から. Reserve 〜からと言って for dismantling overgeneralizations!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜からと言って",
        reading: "〜からといって",
        meaning: "just because ~ (doesn't mean...)",
        note: "Pairs with とは限らない / わけではない / 〜ない",
      },
      {
        word: "だって",
        reading: "だって",
        meaning: "well because...! (opener) / even ~ (after noun)",
        note: "Casual spoken emphasis",
      },
      {
        word: "〜くせして",
        reading: "〜くせして",
        meaning: "even though ~ (sharp colloquial criticism)",
        note: "Colloquial twin of 〜くせに; friends only!",
      },
      {
        word: "〜てでも",
        reading: "〜てでも",
        meaning: "even if I have to ~ (fierce determination)",
        note: "徹夜してでも仕上げる",
      },
      {
        word: "〜てまで",
        reading: "〜てまで",
        meaning: "going so far as to ~ (shocked/critical extreme)",
        note: "食事を抜いてまで買う",
      },
      {
        word: "説教する",
        reading: "せっきょうする",
        meaning: "to lecture / preach at someone",
        note: "みんなに説教する",
      },
      { word: "絶版", reading: "ぜっぱん", meaning: "out of print (books/manga)", note: "絶版マンガ" },
      { word: "否定する", reading: "ひていする", meaning: "to deny / negate / refute", note: "それは否定できない" },
      {
        word: "解散",
        reading: "かいさん",
        meaning: "disbanding / breakup (band, group)",
        note: "解散ライブ = farewell concert",
      },
    ],
    miniChecks: [
      {
        id: "n2-l137-q1",
        prompt: "Choose the fierce determination marker: 「多少無理を（　　）、今回のチャンスだけはつかみたい！」",
        choices: ["してでも", "してまで", "したくせして", "したからと言って"],
        answerIndex: 0,
        explanation:
          "Expressing your own fierce willpower ('even if I have to push myself a bit, I want to grab this chance!') uses 〜てでも.",
      },
      {
        id: "n2-l137-q2",
        prompt: "Fill the blank for shocked criticism: 「他人に迷惑をかけて（　　）目立ちたいとは思わない。」",
        choices: ["まで", "でも", "くせして", "だって"],
        answerIndex: 0,
        explanation: "Rejecting an extreme measure ('going so far as to inconvenience others') uses 〜てまで.",
      },
      {
        id: "n2-l137-q3",
        prompt: "Complete the assumption-buster: 「有名な店の料理だから（　　）、自分の口に合うとは限らない。」",
        choices: ["と言って", "くせして", "てでも", "てまで"],
        answerIndex: 0,
        explanation:
          "〜からと言って〜とは限らない ('just because it's from a famous restaurant doesn't guarantee it suits my taste') is a classic N2 pair!",
      },
      {
        id: "n2-l137-q4",
        prompt: "Which sentence uses 〜くせして naturally in casual speech?",
        choices: [
          "自分も遅れたくせして、僕のことばかり責めるんだよ！",
          "雨が降っているくせして、蒸し暑いね。",
          "部長は忙しいくせして、いつも親切ですね。",
          "このかばんは安いくせして、丈夫だ。",
        ],
        answerIndex: 0,
        explanation:
          "〜くせして strictly criticizes a person (same subject in both clauses) in casual speech—never weather, praise, or bosses!",
      },
    ],
    takeaway:
      "Debate with real N2 punch: dismantle overgeneralizations with 〜からと言って, defend casually with だって, tease sharply with 〜くせして, declare fierce resolve with 〜てでも, and call out extreme sacrifices with 〜てまで.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare てでも vs. てまで in full sentences",
        reason: "Notice how the ending verb (willpower vs. disbelief/rejection) locks in the right choice.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 debate & collector vocabulary",
        reason: "Reinforce 説教, 絶版, 否定, and 解散.",
      },
    ],
  },

  "on-the-other-hand-hanmen": {
    slug: "on-the-other-hand-hanmen",
    hook: {
      setting: "Thursday evening · Weighing apartment listings near Kichijōji Station over two iced coffees",
      text: "Leo is helping his friend Daiki compare apartments near Kichijōji Station—and discovers how Japanese balances two sides of the exact same coin! 'Living right by the station is super convenient, **yet on the other hand** (**`便利な反面 / 一方で`**) the train noise is loud! **Conversely** (**`逆に`**), a quiet place takes fifteen minutes to walk—though **granted** (**`もっとも`**), walking is good exercise!' Later, trying too hard to fall asleep early actually keeps Leo **even more wide awake** (**`かえって目が冴えてしまった`**)! Seven essential JLPT N2 contrast and reversal connectors in one sharp lesson!",
    },
    sections: [
      {
        id: "ippoude-and-hanmen",
        heading: "1. Two Sides of the Same Coin: 〜一方で and 〜反面",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you're writing a balanced essay, weighing pros and cons, or comparing two contrasting trends, JLPT N2 leans constantly on **`〜一方で`** (`いっぽうで`) and **`〜反面`** (`はんめん`, literally 'the flip side'):",
              "• **`〜反面`** ('on the flip side / while on the other hand…'): spotlights **two OPPOSITE qualities inside the EXACT SAME thing or person** (typically one pro + one con)! **`この仕事はやりがいがある反面、責任も重い`** ('While this job is rewarding, on the flip side the responsibility is heavy too'), **`都会は便利な反面、自然が少ない`** ('While the city is convenient, on the flip side there is little nature').\n• **`〜一方で`** ('on the other hand / while at the same time…'): even broader! Works BOTH for **two opposite sides of one thing** (`便利な一方で騒音もある`) AND for **comparing two DIFFERENT groups or parallel trends** (`若者がSNSでニュースを読む一方で、高齢者は新聞を読む人が多い` — 'While young people read news on social media, on the other hand many seniors read newspapers').",
              "Attachment for both is clean noun-modifier style: **plain verbs, い-adjectives, な-adjectives (`+ な / である`), and nouns (`+ の / である`)** + `一方で / 反面`!",
            ],
          },
          {
            type: "examples",
            title: "Balancing Pros & Cons With 〜反面 & 〜一方で",
            items: [
              {
                jp: "キャッシュレス決済は便利な反面、使いすぎてしまいやすいという弱点もある。",
                markup:
                  "キャッシュレス{決済|けっさい}は{便利|べんり}な{反面|はんめん}、{使|つか}いすぎてしまいやすいという{弱点|じゃくてん}もある。",
                en: "While cashless payment is convenient, on the flip side it also has the weakness of making it easy to overspend.",
                literal: "Cashless payment convenient flip-side, overspend-easy-is weakness-also exists.",
              },
              {
                jp: "彼は仕事では厳しい一面を見せる一方で、プライベートではとても優しい父親だ。",
                markup:
                  "{彼|かれ}は{仕事|しごと}では{厳|きび}しい{一面|いちめん}を{見|み}せる{一方|いっぽう}で、プライベートではとても{優|やさ}しい{父親|ちちおや}だ。",
                en: "While he shows a strict side at work, on the other hand in his private life he's a super gentle father.",
                literal: "He work-at strict one-side shows other-hand, private-in very kind father-is.",
              },
            ],
          },
        ],
      },
      {
        id: "gyakuni-vs-kaette",
        heading: "2. Clean Reversal (逆に) vs. Ironic Backfire (かえって)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "English translates both **`逆に`** (`ぎゃくに`) and **`かえって`** as 'on the contrary,' which makes them classic N2 trap twins—yet their **real meanings** are crystal-clear!",
              "• **`逆に`** ('conversely / the other way around / flipped 180 degrees'): states a **clean reversal of direction, roles, or expectations**! **`慰めるつもりが、逆に励まされてしまった`** ('I meant to comfort her, yet conversely I ended up getting cheered up by her!'), **`前は朝型だったけど、今は逆に夜型だ`** ('I used to be a morning person, yet now conversely I'm a night owl').\n• **`かえって`** ('contrary to expectations, it actually made things EVEN MORE [unexpected/ironic]!'): spotlights an **ironic backfire or surprising better/worse twist**! **`早く寝ようと意識しすぎたら、かえって目が冴えてしまった`** ('When I tried too hard to sleep early, on the contrary I became even more wide awake!'), **`少し遠回りしたほうが、信号が少なくてかえって早いよ`** ('Taking a slight detour has fewer lights so it's actually even faster!').",
            ],
          },
          {
            type: "examples",
            title: "Role Reversals (逆に) vs. Ironic Backfires (かえって)",
            items: [
              {
                jp: "親切のつもりで手伝ったら、かえって相手の仕事の邪魔をしてしまった。",
                markup:
                  "{親切|しんせつ}のつもりで{手伝|てつだ}ったら、かえって{相手|あいて}の{仕事|しごと}の{邪魔|じゃま}をしてしまった。",
                en: "When I helped out meaning to be kind, on the contrary I ended up getting in the way of their work.",
                literal:
                  "Kindness intention-with helped-when, ironically other-person's work hindrance did-regrettably.",
              },
              {
                jp: "兄は背が高いが、逆に弟は小柄で俊敏だ。",
                markup:
                  "{兄|あに}は{背|せ}が{高|たか}いが、{逆|ぎゃく}に{弟|おとうと}は{小柄|こがら}で{俊敏|しゅんびん}だ。",
                en: "The older brother is tall, whereas conversely the younger brother is small-framed and agile.",
                literal: "Older-brother height tall-but, conversely younger-brother compact-and agile-is.",
              },
            ],
          },
        ],
      },
      {
        id: "mottomo-sorenanoni-sorenishitemo",
        heading: "3. Smart Sentence Openers: もっとも・それなのに・それにしても",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out Lesson 138 with three sleek sentence-opening connectors that give your spoken opinions and N2 essays effortless flow:",
              "• **`もっとも`** ('though admittedly / mind you / granted…'): adds a **fair, thoughtful exception or footnote** right after your main claim! **`この店は毎日営業している。もっとも、台風の日だけは休みになる`** ('This shop is open every day. Mind you, on typhoon days alone it closes').\n• **`それなのに`** ('and yet / even so [with clear frustration or disappointment!]'): **`あんなに何度も約束した。それなのに、彼はまた忘れていた`** ('He promised so many times. And yet, he forgot again!').\n• **`それにしても`** ('even so / still, you have to admit… [stepping back in genuine awe or disbelief]'): **`今日は台風が近いからね。それにしても、すごい風だなあ！`** ('Well, a typhoon is close today. Even so, what an unbelievable wind!').",
            ],
          },
          {
            type: "examples",
            title: "Qualifying & Stepping Back With もっとも・それなのに・それにしても",
            items: [
              {
                jp: "新しいオフィスは広くて快適だ。もっとも、家からは少し遠くなったけれど。",
                markup:
                  "{新|あたら}しいオフィスは{広|ひろ}くて{快適|かいてき}だ。もっとも、{家|いえ}からは{少|すこ}し{遠|とお}くなったけれど。",
                en: "The new office is spacious and comfortable. Mind you, it did get a bit farther from my home, though.",
                literal: "New office spacious-and comfortable-is. Granted, home-from a-little far-became-but.",
              },
              {
                jp: "今週は仕事が立て込んでいた。それにしても、一週間があっという間だったなあ。",
                markup:
                  "{今週|こんしゅう}は{仕事|しごと}が{立|た}て{込|こ}んでいた。それにしても、{一週間|いっしゅうかん}があっという{間|ま}だったなあ。",
                en: "Work was packed this week. Even so, the week really flew by in the blink of an eye!",
                literal: "This-week work crowded-was. Even-so, one-week blink-of-eye was!",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three Sentence Openers in Three Seconds",
            body: "もっとも = fair footnote ('mind you / granted...'). それなのに = frustrated contrast ('and yet!'). それにしても = stepping back in awe/disbelief ('even so, wow...').",
          },
        ],
      },
      {
        id: "apartment-hunting-scene",
        heading: "4. Story Time: Daiki's Kichijōji Apartment Hunt",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Spread out Kichijōji apartment floor plans at Kissaten Kohaku with Leo and Daiki—watching **`反面`**, **`一方で`**, **`逆に`**, **`かえって`**, **`もっとも`**, **`それなのに`**, and **`それにしても`** make every pro, con, and ironic twist crystal clear!",
              "Listen closely to how naturally all seven connectors organize a real-life decision across both scenes: Daiki weighs the station-front studio with **`便利な反面、騒音が気になる`**; Leo contrasts two neighborhoods with **`駅前が賑やかな一方で、公園側は静か`**; Mika points out the surprising benefit of walking with **`かえって健康にいい`** and flips the angle with **`逆に`**; and Daiki adds a fair footnote with **`もっとも`** before stepping back in awe with **`それにしても吉祥寺って人気だね！`**.",
              "Keep one awesome JLPT N2 reading habit in mind before you check the floor plans: whenever you see **`反面`** or **`一方で`** in an N2 essay, the author is presenting a **balanced two-sided analysis**—and the author's real conclusion usually comes right in the NEXT sentence after **`もっとも`** or **`しかし`**! Train your eyes to spot these seven bridge words and long N2 arguments unfold like a neat outline.",
            ],
          },
          {
            type: "scene",
            title: "Weighing Two Kichijōji Floor Plans",
            location: "Kissaten Kohaku · Thursday 6:45 p.m.",
            lines: [
              {
                speaker: "Daiki",
                jp: "ねえレオ、この駅徒歩三分の物件どう思う？通勤に超便利な反面、線路が近くて電車の音が気になりそうなんだよね。",
                markup:
                  "ねえレオ、この{駅徒歩三分|えきとほさんぷん}の{物件|ぶっけん}どう{思|おも}う？{通勤|つうきん}に{超便利|ちょうべんり}な{反面|はんめん}、{線路|せんろ}が{近|ちか}くて{電車|でんしゃ}の{音|おと}が{気|き}になりそうなんだよね。",
                en: "Hey Leo, what do you think of this place three minutes from the station? While it's super convenient for commuting, on the flip side it's near the tracks so train noise looks bothersome.",
              },
              {
                speaker: "Leo",
                jp: "たしかにね。北口はお店が多くて賑やかな一方で、公園寄りの南側はすごく静かで落ち着いてるよ。十五分歩くけど、毎日散歩できてかえって健康にいいかも！",
                markup:
                  "たしかにね。{北口|きたぐち}はお{店|みせ}が{多|おお}くて{賑|にぎ}やかな{一方|いっぽう}で、{公園寄|こうえんよ}りの{南側|みなみがわ}はすごく{静|しず}かで{落|お}ち{着|つ}いてるよ。{十五分|じゅうごふん}{歩|ある}くけど、{毎日散歩|まいにちさんぽ}できてかえって{健康|けんこう}にいいかも！",
                en: "True. While the north exit has lots of shops and is lively, on the other hand the south side near the park is super quiet and peaceful. It's a fifteen-minute walk, yet getting a daily stroll might actually be even better for your health!",
              },
              {
                speaker: "Daiki",
                jp: "なるほど！もっとも、雨の日の朝だけはちょっと大変そうだけどね。それにしても、吉祥寺って本当にどのエリアも魅力的だなあ。",
                markup:
                  "なるほど！もっとも、{雨|あめ}の{日|ひ}の{朝|あさ}だけはちょっと{大変|たいへん}そうだけどね。それにしても、{吉祥寺|きちじょうじ}って{本当|ほんとう}にどのエリアも{魅力的|みりょくてき}だなあ。",
                en: "I see! Mind you, rainy mornings alone look a bit tough. Even so, every single area of Kichijōji really is charming!",
              },
            ],
            punchline: "Daiki circled the sunny park-side studio—just six minutes on foot from Kissaten Kohaku.",
          },
          {
            type: "scene",
            title: "The Ironic Sleep Backfire",
            location: "Kohaku Counter · 7:10 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "あ、ダイキ君、引っ越し決まりそう？よかったね！……あれ、レオ君はなんだか眠そうだね？",
                markup:
                  "あ、ダイキ{君|くん}、{引|ひ}っ{越|こ}し{決|き}まりそう？よかったね！……あれ、レオ{君|くん}はなんだか{眠|ねむ}そうだね？",
                en: "Oh Daiki, looks like your move is getting settled? Nice! …Wait, Leo, you look kinda sleepy?",
              },
              {
                speaker: "Leo",
                jp: "うん、昨日は早く寝ようと思って十時に布団に入ったんだ。それなのに、意識しすぎたせいでかえって目が冴えて二時まで眠れなかったよ……。",
                markup:
                  "うん、{昨日|きのう}は{早|はや}く{寝|ね}ようと{思|おも}って{十時|じゅうじ}に{布団|ふとん}に{入|はい}ったんだ。それなのに、{意識|いしき}しすぎたせいでかえって{目|め}が{冴|さ}えて{二時|にじ}まで{眠|ねむ}れなかったよ……。",
                en: "Yeah, yesterday I climbed into bed at ten planning to sleep early. And yet, because I tried too hard, on the contrary I became even more wide awake and couldn't sleep until two…",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、眠ろうと焦るほど眠れないものさ。逆に、開き直って少し本でも読んだほうがすぐ眠くなるよ。",
                markup:
                  "はは、{眠|ねむ}ろうと{焦|あせ}るほど{眠|ねむ}れないものさ。{逆|ぎゃく}に、{開|ひら}き{直|なお}って{少|すこ}し{本|ほん}でも{読|よ}んだほうがすぐ{眠|ねむ}くなるよ。",
                en: "Haha, the more you rush to sleep, the less you can. Conversely, giving up on forcing it and reading a bit of a book makes you fall asleep right away.",
              },
            ],
            punchline: "Leo immediately switched to Kenji-san's decaf herbal blend for the rest of the evening.",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜反面 When Comparing Two Completely Different People or Groups!",
            wrong: {
              jp: "兄が医者になった反面、弟は音楽家になった。",
              markup: "{兄|あに}が{医者|いしゃ}になった{反面|はんめん}、{弟|おとうと}は{音楽家|おんがくか}になった。",
              literal: "反面 compares two opposite sides of the SAME subject—for two different people, use 一方で!",
            },
            right: {
              jp: "兄が医者になった一方で、弟は音楽家になった。",
              markup: "{兄|あに}が{医者|いしゃ}になった{一方|いっぽう}で、{弟|おとうと}は{音楽家|おんがくか}になった。",
              en: "While the older brother became a doctor, on the other hand the younger brother became a musician.",
            },
            explanation:
              "Use 〜反面 strictly for two contrasting qualities within ONE thing/person (便利な反面、騒音がある). Use 〜一方で for BOTH one subject OR two separate subjects!",
          },
          {
            type: "pitfall",
            title: "Don't Use かえって When There Is No Ironic Contrast With Expectations!",
            wrong: {
              jp: "雨が降ったので、かえって傘をさした。",
              markup: "{雨|あめ}が{降|ふ}ったので、かえって{傘|かさ}をさした。",
              literal: "Opening an umbrella in rain is completely expected—not an ironic backfire!",
            },
            right: {
              jp: "近道をしたつもりが、工事中でかえって時間がかかってしまった。",
              markup: "{近道|ちかみち}をしたつもりが、{工事中|こうじちゅう}でかえって{時間|じかん}がかかってしまった。",
              en: "I meant to take a shortcut, yet because of construction it ironically ended up taking even longer.",
            },
            explanation:
              "かえって ALWAYS spotlights an ironic reversal where an action produces the opposite—or even stronger opposite—of what you expected!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜一方で",
        reading: "〜いっぽうで",
        meaning: "on the other hand / while ~ (same or different subjects)",
        note: "北口は賑やかな一方で南側は静かだ",
      },
      {
        word: "〜反面",
        reading: "〜はんめん",
        meaning: "on the flip side (two sides of the SAME thing)",
        note: "便利な反面、騒音がある",
      },
      {
        word: "逆に",
        reading: "ぎゃくに",
        meaning: "conversely / the other way around",
        note: "慰めるつもりが逆に励まされた",
      },
      {
        word: "かえって",
        reading: "かえって",
        meaning: "on the contrary / ironically even more ~",
        note: "急いだら、かえって遅れた",
      },
      {
        word: "もっとも",
        reading: "もっとも",
        meaning: "though admittedly / mind you / granted",
        note: "Adds a fair footnote or exception",
      },
      {
        word: "それなのに",
        reading: "それなのに",
        meaning: "and yet / even so (frustrated contrast)",
        note: "約束した。それなのに忘れた。",
      },
      {
        word: "それにしても",
        reading: "それにしても",
        meaning: "even so / still... (awe or disbelief)",
        note: "それにしてもすごい風だ！",
      },
      {
        word: "物件",
        reading: "ぶっけん",
        meaning: "real-estate property / apartment listing",
        note: "駅徒歩三分の物件",
      },
      {
        word: "立て込む",
        reading: "たてこむ",
        meaning: "to be packed/crowded with work or tasks",
        note: "仕事が立て込んでいる",
      },
    ],
    miniChecks: [
      {
        id: "n2-l138-q1",
        prompt:
          "Choose the ironic backfire adverb: 「安く済ませようと古い部品を使ったら、（　　）修理代が高くついた。」",
        choices: ["かえって", "もっとも", "それにしても", "反面"],
        answerIndex: 0,
        explanation: "Trying to save money and ironically ending up paying MORE is the textbook home of かえって!",
      },
      {
        id: "n2-l138-q2",
        prompt:
          "Fill the blank for two contrasting sides of one job: 「フリーランスは時間の自由が利く（　　）、収入が不安定になりやすい。」",
        choices: ["反面", "かえって", "それなのに", "もっとも"],
        answerIndex: 0,
        explanation: "Balancing a pro and con inside the exact same subject (freelancing) takes 〜反面 (or 〜一方で).",
      },
      {
        id: "n2-l138-q3",
        prompt:
          "Which opener adds a fair footnote/exception: 「この公園は一年中無料で入れる。（　　）、動物園エリアだけは入場料が必要だ。」?",
        choices: ["もっとも", "それなのに", "かえって", "逆に"],
        answerIndex: 0,
        explanation:
          "もっとも ('mind you / though admittedly') smoothly introduces a small exception right after a broad statement.",
      },
      {
        id: "n2-l138-q4",
        prompt:
          "Complete the frustrated contrast: 「一か月も前から何度も確認した。（　　）、当日になって手配ミスが見つかった。」",
        choices: ["それなのに", "もっとも", "かえって", "一方で"],
        answerIndex: 0,
        explanation: "それなのに ('and yet / even so!') expresses frustration when an expected result is betrayed.",
      },
    ],
    takeaway:
      "Balance complex N2 arguments with total clarity: weigh pros and cons with 〜反面 (same subject) and 〜一方で (same or different subjects), contrast roles with 逆に, spotlight ironic twists with かえって, and steer discourse smoothly with もっとも, それなのに, and それにしても.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare 反面 vs. 一方で & 逆に vs. かえって",
        reason: "See how these seven connectors organize real N2 essays and debates.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 apartment & workplace vocabulary",
        reason: "Reinforce 物件, 決済, 弱点, and 立て込む.",
      },
    ],
  },

  "not-only-formal-bakari-ka": {
    slug: "not-only-formal-bakari-ka",
    hook: {
      setting: "Friday evening · Writing a glowing neighborhood magazine review of Kissaten Kohaku",
      text: "Leo has been asked to write a short Japanese guest column about his favorite Tokyo café! Instead of repeating everyday `だけでなく` three times, Mika shows him the **three formal JLPT N2 escalation pillars** that make Japanese journalism, essays, and speeches sing: '**Not only** locals, **but even** travelers from Kyoto drop by (**`地元のお客さんばかりか、京都からの旅行者まで`**)!' 'The aroma is loved **not merely** in Kichijōji, **but across** all of Tokyo (**`吉祥寺のみならず、東京中で`**)!' 'And **needless to say** the coffee (**`コーヒーはもとより`**), the homemade pudding is unforgettable!'",
    },
    sections: [
      {
        id: "bakarika-surprising-escalation",
        heading: "1. Surprising Escalation: 〜ばかりか〜も / 〜まで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of **`〜ばかりか`** ('not only A, but even B!') as the **dramatic, slightly surprised big sibling of `だけでなく`**! While `だけでなく` calmly adds a second fact, **`ばかりか`** leans forward and says: *'Not only did A happen—can you believe EVEN B happened too?!'*",
              "It works equally brilliantly for **amazing achievements** (`彼女は英語ばかりか、中国語や韓国語まで流暢に話す` — 'Not only English, she even speaks Chinese and Korean fluently!') AND **compounding disasters** (`電車が遅れたばかりか、途中で止まってしまった` — 'Not only was the train delayed, it even stopped dead midway!'). Attachment is clean: **plain verbs, い-adjectives, な-adjectives (`+ な / である`), and bare nouns (`N + ばかりか`, NO `の`!)**.",
            ],
          },
          {
            type: "examples",
            title: "Dramatic Escalation With 〜ばかりか",
            items: [
              {
                jp: "その新人選手は国内大会で優勝したばかりか、世界記録まで更新した。",
                markup:
                  "その{新人選手|しんじんせんしゅ}は{国内大会|こくないたいかい}で{優勝|ゆうしょう}したばかりか、{世界記録|せかいきろく}まで{更新|こうしん}した。",
                en: "Not only did that rookie athlete win the national tournament, they even broke the world record.",
                literal: "That rookie national-tournament-at won not-only, world-record-even updated.",
              },
              {
                jp: "この町は景色が美しいばかりか、住んでいる人たちも驚くほど温かい。",
                markup:
                  "この{町|まち}は{景色|けしき}が{美|うつく}しいばかりか、{住|す}んでいる{人|ひと}たちも{驚|おどろ}くほど{温|あたた}かい。",
                en: "Not only is this town's scenery beautiful, the people living here are astonishingly warm too.",
                literal: "This town scenery beautiful not-only, living people-also astonishingly warm.",
              },
            ],
          },
        ],
      },
      {
        id: "nominarazu-formal-written",
        heading: "2. Crisp Written & Speech Elegance: 〜のみならず",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Built directly on formal **`のみ`** ('only') + classical negative **`ならず`** ('not being'), **`〜のみならず〜も`** ('not only A, but also B') is the **undisputed champion of formal essays, news reports, academic papers, and executive speeches**!",
              "**`この技術は日本のみならず、世界中の医療現場で活用されている`** ('This technology is utilized not only in Japan, but in medical sites all over the world'), **`コストを削減できるのみならず、環境への負荷も減らせる`** ('Not only can it cut costs, it can also reduce the burden on the environment'). Notice its crisp, objective dignity—save **`のみならず`** for writing, presentations, and formal speech rather than casual chats over fries (`ポテトのみならずナゲットも食べたい` sounds like a Victorian duke at a drive-through!).",
            ],
          },
          {
            type: "examples",
            title: "Executive & Essay Polish With 〜のみならず",
            items: [
              {
                jp: "この映画は子どもたちのみならず、大人の観客からも高い評価を得ている。",
                markup:
                  "この{映画|えいが}は{子|こ}どもたちのみならず、{大人|おとな}の{観客|かんきゃく}からも{高|たか}い{評価|ひょうか}を{得|え}ている。",
                en: "This film is earning high acclaim not only from children, but from adult audiences as well.",
                literal: "This movie children not-only, adult audiences-from-also high evaluation gaining-is.",
              },
              {
                jp: "早朝のウォーキングは体力づくりになるのみならず、気分転換にも効果的だ。",
                markup:
                  "{早朝|そうちょう}のウォーキングは{体力|たいりょく}づくりになるのみならず、{気分転換|きぶんてんかん}にも{効果的|こうかてき}だ。",
                en: "Early-morning walking not only builds stamina, it is also effective for refreshing one's mood.",
                literal: "Early-morning walking stamina-building becomes not-only, mood-refresh-for-also effective-is.",
              },
            ],
          },
        ],
      },
      {
        id: "wamotoyori-from-the-start",
        heading: "3. Formal 'Goes Without Saying': N + はもとより",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet the sleek formal twin of N3's `〜はもちろん`: **`N + はもとより〜も / 〜まで`** ('needless to say A from the start, and B as well!')!",
              "**`この旅館は料理はもとより、温泉の泉質も素晴らしい`** ('At this ryokan, needless to say the cuisine, the quality of the hot-spring water is wonderful too'), **`日本語はもとより、日本の歴史や文化にも深い関心がある`** ('Needless to say the Japanese language, I also have a deep interest in Japanese history and culture'). Notice that **`はもとより`** attaches strictly to **nouns** (`N + はもとより`) and elevates any presentation, review, or essay instantly!",
            ],
          },
          {
            type: "examples",
            title: "Formal Baselines With 〜はもとより",
            items: [
              {
                jp: "この地域は観光名所はもとより、隠れた名店が多いことでも知られている。",
                markup:
                  "この{地域|ちいき}は{観光名所|かんこうめいしょ}はもとより、{隠|かく}れた{名店|めいてん}が{多|おお}いことでも{知|し}られている。",
                en: "Needless to say for its famous sightseeing spots, this area is also known for its abundance of hidden gem shops.",
                literal:
                  "This area sightseeing-spots needless-to-say, hidden great-shops many-thing-for-also is-known.",
              },
              {
                jp: "新製品は機能性はもとより、デザインの美しさも高く評価された。",
                markup:
                  "{新製品|しんせいひん}は{機能性|きのうせい}はもとより、デザインの{美|うつく}しさも{高|たか}く{評価|ひょうか}された。",
                en: "Needless to say for its functionality, the new product was also highly praised for the beauty of its design.",
                literal: "New-product functionality needless-to-say, design-of beauty-also highly was-evaluated.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three Formal N2 Escalation Pillars",
            body: "〜ばかりか = 'not only A, but even (surprising!) B' (pairs well with 〜まで). 〜のみならず = crisp formal/written 'not only A, but also B'. Nはもとより = formal 'needless to say A from the start, and B too!'",
          },
        ],
      },
      {
        id: "kohaku-magazine-column-scene",
        heading: "4. Story Time: Polishing Leo's Kichijōji Magazine Column",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Lean over Leo's laptop at Kissaten Kohaku as Mika helps him upgrade his rough draft for the local Kichijōji web magazine—replacing plain `だけでなく` with **`ばかりか`**, **`のみならず`**, and **`はもとより`** until the article gleams like a published feature!",
              "Listen closely to how much richer Leo's prose becomes the instant those three pillars click into place: **`地元のお客さんのみならず、遠方からのファンにも`** gives the opening sentence genuine editorial dignity; **`味や香りはもとより、居心地の良さも`** sets coffee as the obvious baseline before praising the atmosphere; and **`常連さんと仲良くなれるばかりか、看板猫まで挨拶してくれる`** delivers the charming, surprising punchline!",
              "Keep one quick JLPT N2 grammar detail firmly in mind as you read both scenes: **`〜ばかりか`** and **`〜のみならず`** can attach to **nouns, adjectives, AND verbs** (`美味しいばかりか`, `安いのみならず`, `地元のみならず`), whereas **`〜はもとより`** attaches **ONLY to nouns** (`味はもとより`, `日本はもとより`, `仕事はもとより`). Spot a verb right before the blank on JLPT N2, and you can immediately cross `はもとより` off your list!",
              "Let's also lock in the exact emotional and stylistic difference between all three pillars so your Japanese essays, reviews, and presentations always strike the right chord. First, **`〜ばかりか`** carries genuine surprise or dramatic emphasis—it works wonderfully when the second point makes the reader's eyebrows jump (`優勝したばかりか、世界記録まで更新した`, `遅刻したばかりか、謝りもしなかった`). Second, **`〜のみならず`** is calm, objective, and authoritative—the exact connector you hear in news broadcasts, academic abstracts, and executive keynotes when expanding scope cleanly from one group to a wider audience (`国内のみならず、海外でも高い評価を得ている`).",
              "Third, **`〜はもとより`** treats the first noun as an obvious, taken-for-granted starting point—literally 'from the very foundation'—before shining a respectful spotlight on the second point (`機能性はもとより、デザインの美しさも評価された`). Notice how pairing these three formal escalation pillars across a single article eliminates repetitive textbook phrasing and gives your writing authentic Japanese editorial rhythm! Now lean over Leo's laptop at Kissaten Kohaku and watch his Kichijōji web-magazine column come alive.",
              "You will also notice one delightful real-world payoff as soon as you master these three structures: Japanese newspaper columns, travel essays, museum audio guides, and product reviews use them constantly to build persuasive momentum from sentence to sentence. Whether you are recommending a beloved neighborhood coffee shop, writing a formal business proposal, or reading a dense JLPT N2 passage under time pressure, recognizing how **`ばかりか`**, **`のみならず`**, and **`はもとより`** stack ideas lets you follow the author's exact argument without ever losing your place or missing a single nuance!",
            ],
          },
          {
            type: "scene",
            title: "Upgrading the Draft Column",
            location: "Kissaten Kohaku · Friday 5:30 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、吉祥寺ウェブマガジンの寄稿文を書いてるんだけど、『だけでなく』が三回も続いちゃって単調なんだよね……。",
                markup:
                  "ミカさん、{吉祥寺|きちじょうじ}ウェブマガジンの{寄稿文|きこうぶん}を{書|か}いてるんだけど、『だけでなく』が{三回|さんかい}も{続|つづ}いちゃって{単調|たんちょう}なんだよね……。",
                en: "Mika, I'm writing my guest column for the Kichijōji web magazine, yet I used dake de naku three times in a row so it sounds monotonous…",
              },
              {
                speaker: "Mika",
                jp: "おお、出番だね！最初の文は『地元の常連客のみならず、遠方から訪れるコーヒー好きにも愛されている』にしたら、一気に雑誌っぽくなるよ！",
                markup:
                  "おお、{出番|でばん}だね！{最初|さいしょ}の{文|ぶん}は『{地元|じもと}の{常連客|じょうれんきゃく}のみならず、{遠方|えんぽう}から{訪|おとず}れるコーヒー{好|ず}きにも{愛|あい}されている』にしたら、{一気|いっき}に{雑誌|ざっし}っぽくなるよ！",
                en: "Ooh, time to shine! If you make the opening sentence 'Loved not only by local regulars, but also by coffee lovers visiting from afar,' it immediately sounds magazine-ready!",
              },
              {
                speaker: "Leo",
                jp: "わあ、本当だ！じゃあ二文目は『自家焙煎の香りはもとより、厚切りトーストとプリンの美味しさも格別だ』にしよう！",
                markup:
                  "わあ、{本当|ほんとう}だ！じゃあ{二文目|にぶんめ}は『{自家焙煎|じかばいせん}の{香|かお}りはもとより、{厚切|あつぎ}りトーストとプリンの{美味|おい}しさも{格別|かくべつ}だ』にしよう！",
                en: "Whoa, seriously! Then for the second sentence, let's write 'Needless to say the aroma of the house roast, the deliciousness of the thick toast and pudding is extraordinary too!'",
              },
            ],
            punchline: "Two edits later, Leo's draft sounded like it belonged in a Tokyo lifestyle magazine.",
          },
          {
            type: "scene",
            title: "Adding the Surprising Mochi Punchline",
            location: "Kohaku Window Table · 5:50 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "最後にちょっと楽しいオチを入れようよ！『運がよければ、マスターの優しい笑顔に出会えるばかりか、看板猫のもちまで膝に挨拶しに来てくれる』とかどう？",
                markup:
                  "{最後|さいご}にちょっと{楽|たの}しいオチを{入|い}れようよ！『{運|うん}がよければ、マスターの{優|やさ}しい{笑顔|えがお}に{出会|であ}えるばかりか、{看板猫|かんばんねこ}のもちまで{膝|ひざ}に{挨拶|あいさつ}しに{来|く}てくれる』とかどう？",
                en: "Let's put a fun punchline at the end! How about 'If you're lucky, not only will you meet the master's warm smile, even the shop cat Mochi will come greet your lap'?",
              },
              {
                speaker: "Leo",
                jp: "最高！よし、健司さんにも読んでチェックしてもらおう！……健司さん、この記事、いかがですか？",
                markup:
                  "{最高|さいこう}！よし、{健司|けんじ}さんにも{読|よ}んでチェックしてもらおう！……{健司|けんじ}さん、この{記事|きじ}、いかがですか？",
                en: "Awesome! Alright, let's have Kenji-san read and check it too! …Kenji-san, how does this article look?",
              },
              {
                speaker: "Kenji-san",
                jp: "ほほう……これは素晴らしい文章だね！言葉選びが美しいばかりか、お店への愛情まで伝わってくるよ。",
                markup:
                  "ほほう……これは{素晴|すば}らしい{文章|ぶんしょう}だね！{言葉選|ことばえら}びが{美|うつく}しいばかりか、お{店|みせ}への{愛情|あいじょう}まで{伝|つた}わってくるよ。",
                en: "Hoho… this is wonderful writing! Not only is the word choice lovely, even your affection for the shop comes right through!",
              },
            ],
            punchline: "The column went live Sunday morning—and drew three new readers from Kyoto by Tuesday.",
          },
          {
            type: "pitfall",
            title: "Never Attach 〜はもとより Directly to a Verb!",
            wrong: {
              jp: "日本語を話すはもとより、漢字も書ける。",
              markup: "{日本語|にほんご}を{話|はな}すはもとより、{漢字|かんじ}も{書|か}ける。",
              literal: "はもとより ONLY attaches to NOUNS (nominalize with こと or use a noun like 日本語会話)!",
            },
            right: {
              jp: "日本語の会話はもとより、漢字の読み書きも得意だ。",
              markup:
                "{日本語|にほんご}の{会話|かいわ}はもとより、{漢字|かんじ}の{読|よ}み{書|か}きも{得意|とくい}だ。",
              en: "Needless to say Japanese conversation, they are also skilled at reading and writing kanji.",
            },
            explanation: "Use N + はもとより strictly after nouns. For verb clauses, use 〜ばかりか or 〜のみならず!",
          },
          {
            type: "pitfall",
            title: "Don't Put の Between a Noun and ばかりか / のみならず!",
            wrong: {
              jp: "日本ののみならず、世界中で人気がある。",
              markup: "{日本|にほん}ののみならず、{世界中|せかいじゅう}で{人気|にんき}がある。",
              literal: "Nouns attach DIRECTLY to のみならず and ばかりか with NO の!",
            },
            right: {
              jp: "日本のみならず、世界中で人気がある。",
              markup: "{日本|にほん}のみならず、{世界中|せかいじゅう}で{人気|にんき}がある。",
              en: "It is popular not only in Japan, but all over the world.",
            },
            explanation: "Drop の cleanly after nouns: 日本のみならず, 英語ばかりか, 地元のみならず!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ばかりか",
        reading: "〜ばかりか",
        meaning: "not only A, but even (surprisingly!) B",
        note: "Pairs well with 〜まで / 〜も",
      },
      {
        word: "〜のみならず",
        reading: "〜のみならず",
        meaning: "not only A, but also B (formal/written)",
        note: "Essays, news, speeches; drops の on N",
      },
      {
        word: "〜はもとより",
        reading: "〜はもとより",
        meaning: "needless to say A from the start, and B too",
        note: "N only! Formal twin of 〜はもちろん",
      },
      {
        word: "更新する",
        reading: "こうしんする",
        meaning: "to break/renew (a record) / update",
        note: "世界記録を更新する",
      },
      {
        word: "気分転換",
        reading: "きぶんてんかん",
        meaning: "refreshing one's mood / change of pace",
        note: "気分転換になる",
      },
      { word: "寄稿文", reading: "きこうぶん", meaning: "contributed article / guest column", note: "雑誌の寄稿文" },
      { word: "単調（な）", reading: "たんちょう", meaning: "monotonous / flat / repetitive", note: "単調な文章" },
      { word: "遠方", reading: "えんぽう", meaning: "far away / distant place (formal)", note: "遠方から訪れる" },
      {
        word: "機能性",
        reading: "きのうせい",
        meaning: "functionality / practical performance",
        note: "機能性はもとより",
      },
    ],
    miniChecks: [
      {
        id: "n2-l139-q1",
        prompt:
          "Choose the formal written 'not only' marker: 「このシステムは操作が簡単な（　　）、安全性も極めて高い。」",
        choices: ["のみならず", "はもとより", "反面", "かえって"],
        answerIndex: 0,
        explanation:
          "な-adj (簡単な) + のみならず ('not only easy to operate, but also extremely secure') is crisp formal N2 prose!",
      },
      {
        id: "n2-l139-q2",
        prompt: "Fill the blank for a surprising escalation: 「彼は謝らなかった（　　）、人のせいにまでし始めた！」",
        choices: ["ばかりか", "はもとより", "に越したことはない", "もっとも"],
        answerIndex: 0,
        explanation:
          "Vた + ばかりか + 〜まで expresses shock ('not only did he not apologize, he even blamed someone else!').",
      },
      {
        id: "n2-l139-q3",
        prompt: "Complete the formal baseline: 「当館は展示内容（　　）、建物自体の美しさも見どころです。」",
        choices: ["はもとより", "ばかりか", "のみならず", "てでも"],
        answerIndex: 0,
        explanation:
          "N + はもとより ('needless to say the exhibits themselves, the building's beauty is a highlight too') sets the obvious baseline.",
      },
      {
        id: "n2-l139-q4",
        prompt: "Which sentence is grammatically INCORRECT?",
        choices: [
          "この曲は若者のみならず、幅広い世代に愛されている。",
          "彼女は歌が上手なばかりか、作詞作曲まで手がけている。",
          "ピアノを弾くはもとより、バイオリンも演奏できる。",
          "この町は自然の豊かさはもとより、交通の便も良い。",
        ],
        answerIndex: 2,
        explanation: "〜はもとより only attaches to NOUNS—never directly to a dictionary-form verb like 弾く!",
      },
    ],
    takeaway:
      "Elevate 'not only… but also' for N2 essays, reviews, and speeches: spotlight surprising escalations with 〜ばかりか, write with crisp editorial polish using 〜のみならず, and frame obvious baselines formally with Nはもとより.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare ばかりか, のみならず & はもとより",
        reason: "Notice how noun vs. verb attachments work cleanly across all three formal escalation pillars.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 journalism & review vocabulary",
        reason: "Reinforce 寄稿文, 単調, 遠方, 機能性, and 更新する.",
      },
    ],
  },

  "moreover-and-on-top-of-that": {
    slug: "moreover-and-on-top-of-that",
    hook: {
      setting: "Monday, 8:55 a.m. · Leo's comically snowballed Monday morning commute, plus an official office notice",
      text: "Some Mondays just refuse to quit! **In addition to** a dead alarm (**`目覚ましの故障に加えて`**), Leo's train stalled for ten minutes—**moreover** (**`その上`**) a sudden drizzle started, **and furthermore** (**`しかも`**) he forgot his umbrella, **and to make matters worse** (**`おまけに`**) he stepped out the door wearing one navy sock and one gray sock! When he finally reaches his desk, he sees a crisp HR email ending with **`なお、本日の会議は11時に変更となりました`** ('**Note also that** today's meeting has moved to 11:00!'). Five ultra-practical JLPT N2 additive connectors—**`に加えて`**, **`その上`**, **`しかも`**, **`おまけに`**, and **`なお`**!",
    },
    sections: [
      {
        id: "nikuwaete-and-nao",
        heading: "1. Formal Additions (〜に加えて) & Official 'Note Also That' (なお)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two sleek, professional additions that appear on virtually every Japanese news report, business email, and public announcement:",
              "• **`N + に加えて / に加え`** (`にくわえて` — 'in addition to ~ / on top of ~'): stacks a **second major factor** onto an already significant first factor! **`円安に加えて、原材料費の高騰も続いている`** ('In addition to the weak yen, soaring raw-material costs are continuing too'), **`英語力に加えて、チームをまとめる力も求められる`** ('In addition to English ability, the ability to unite a team is also required').\n• **`なお、〜`** ('furthermore / please note also that…'): the **classic Japanese business-email and signage addendum**! Placed at the start of a final sentence or paragraph, **`なお`** neatly adds a **helpful supplementary detail, exception, or reminder**: **`明日の説明会は午後二時開始です。なお、受付は三十分前から行います`** ('Tomorrow's briefing starts at 2:00 p.m. Note also that reception opens thirty minutes prior').",
            ],
          },
          {
            type: "examples",
            title: "Formal Stacking (〜に加えて) & Email Addenda (なお)",
            items: [
              {
                jp: "今年の夏は猛暑に加えて、急な雷雨も多く発生している。",
                markup:
                  "{今年|ことし}の{夏|なつ}は{猛暑|もうしょ}に{加|くわ}えて、{急|きゅう}な{雷雨|らいう}も{多|おお}く{発生|はっせい}している。",
                en: "This summer, in addition to intense heat, sudden thunderstorms have also been occurring frequently.",
                literal: "This-year summer intense-heat adding-to, sudden thunderstorms-also many occurring-are.",
              },
              {
                jp: "来週のイベントは予定どおり開催いたします。なお、雨天の場合は室内会場に変更となります。",
                markup:
                  "{来週|らいしゅう}のイベントは{予定|よてい}どおり{開催|かいさい}いたします。なお、{雨天|うてん}の{場合|ばあい}は{室内会場|しつないかいじょう}に{変更|へんこう}となります。",
                en: "Next week's event will be held as scheduled. Please note that in the event of rain, it will move to an indoor venue.",
                literal:
                  "Next-week event on-schedule humbly-hold. Furthermore-note, rainy-weather case-in indoor-venue-to change becomes.",
              },
            ],
          },
        ],
      },
      {
        id: "sonoue-and-shikamo",
        heading: "2. Stacking Matching Points: その上 and しかも",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In both speech and essays, **`その上`** (`そのうえ`) and **`しかも`** are your #1 sentence connectors for piling a **second impressive (or frustrating!) detail** right on top of the first—always pointing in the **SAME emotional direction** (Good + Good, or Bad + Bad):",
              "• **`その上`** ('on top of that / moreover'): smoothly stacks another matching quality or event (`このアパートは駅に近い。その上、近くに大きな公園もある` — 'This apartment is close to the station. On top of that, there's a big park nearby too').\n• **`しかも`** ('and furthermore / what's more — adding a punchier, more specific detail!'): **`この店は美味しい。しかも、値段も千円以下だ！`** ('This shop is delicious. What's more, the price is under 1,000 yen too!'), **`彼は遅刻した。しかも、大事な資料まで家に忘れてきた`** ('He was late. And what's more, he even left the key documents at home!'). Notice how **`しかも`** can also sharpen a **single trait** (`駅前に新しい店ができた。しかも二十四時間営業らしい！`).",
            ],
          },
          {
            type: "examples",
            title: "Building Momentum With その上 & しかも",
            items: [
              {
                jp: "このパソコンは軽くて持ち運びやすい。その上、バッテリーも一日中持つ。",
                markup:
                  "このパソコンは{軽|かる}くて{持|も}ち{運|はこ}びやすい。その{上|うえ}、バッテリーも{一日中|いちにちじゅう}{持|も}つ。",
                en: "This laptop is light and easy to carry. On top of that, the battery lasts all day long too.",
                literal: "This PC light-and easy-to-carry. That-top-on, battery-also all-day lasts.",
              },
              {
                jp: "昨日の試験は難しかった。しかも、時間が足りなくて最後の問題が解けなかった。",
                markup:
                  "{昨日|きのう}の{試験|しけん}は{難|むずか}しかった。しかも、{時間|じかん}が{足|た}りなくて{最後|さいご}の{問題|もんだい}が{解|と}けなかった。",
                en: "Yesterday's exam was hard. What's more, I ran out of time and couldn't solve the last question.",
                literal: "Yesterday's exam difficult-was. Furthermore, time lacking last question could-not-solve.",
              },
            ],
          },
        ],
      },
      {
        id: "omakeni-bonus-or-last-straw",
        heading: "3. 'As a Bonus!' OR 'To Make Matters Worse!': おまけに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet **`おまけに`**—named after **`おまけ`** (that delightful little freebie/extra treat a shopkeeper tosses into your bag)! In lively spoken Japanese, **`おまけに`** adds a **final extra kicker**—either a **delightful bonus** OR the **hilarious last straw in a comedy of errors**:",
              "• **Lucky bonus**: **`安く買えたよ！おまけに可愛いエコバッグまでついてきた！`** ('I bought it cheap—and as a bonus, a cute tote bag came with it too!').\n• **To make matters worse (comedy of errors!)**: **`道に迷った上に雨が降ってきて、おまけにスマホの電池まで切れた！`** ('On top of getting lost, rain started pouring, and to make matters worse even my phone battery died!'). Keep **`おまけに`** for vivid storytelling and conversation—for formal business reports, switch to **`に加えて`** or **`なお`**!",
            ],
          },
          {
            type: "examples",
            title: "Lucky Kickers & Last Straws With おまけに",
            items: [
              {
                jp: "このホテルは部屋が広いし、おまけに無料の朝食バイキングまでついている！",
                markup:
                  "このホテルは{部屋|へや}が{広|ひろ}いし、おまけに{無料|むりょう}の{朝食|ちょうしょく}バイキングまでついている！",
                en: "This hotel has spacious rooms, and as a bonus it even includes a free breakfast buffet!",
                literal: "This hotel room spacious-and, bonus-on-top free breakfast-buffet-even attached-is!",
              },
              {
                jp: "財布を忘れてしまった。おまけに定期券まで別のカバンに入れっぱなしだった。",
                markup:
                  "{財布|さいふ}を{忘|わす}れてしまった。おまけに{定期券|ていきけん}まで{別|べつ}のカバンに{入|い}れっぱなしだった。",
                en: "I forgot my wallet. And to make matters worse, I left my commuter pass sitting in a different bag too.",
                literal: "Wallet forgot-regrettably. To-make-worse commuter-pass-even other bag-in left-inside-was.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Five Additive Connectors by Formality",
            body: "Formal writing/emails: Nに加えて ('in addition to N') & なお ('note also that...'). Balanced speech & essays: その上 ('on top of that') & しかも ('what's more'). Vivid spoken storytelling: おまけに ('as a bonus / to make matters worse!').",
          },
        ],
      },
      {
        id: "snowball-monday-scene",
        heading: "4. Story Time: The Snowballing Monday & The Lucky HR Email",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Laugh along with Leo and Sato-san as Leo recounts his comically cursed Monday morning commute—watching **`に加えて`**, **`その上`**, **`しかも`**, **`おまけに`**, and formal **`なお`** all shine in one unforgettable morning!",
              "Listen closely to how cleanly the register shifts between Leo's breathless story and the official HR email: Leo piles up his morning disasters using **`目覚ましの電池切れに加えて`**, **`その上`**, **`しかも`**, and the hilarious punchline **`おまけに靴下が左右バラバラ！`**; then Sato-san reads the official company notice aloud with crisp **`なお、本日の会議は十一時に変更となりました`**—saving Leo's morning with two whole extra hours to breathe!",
              "Keep one key JLPT N2 exam check in mind as you read: **`なお`** ALWAYS introduces a **supplementary note, condition, or side-reminder** at the end of an announcement or explanation—NEVER a dramatic contradiction (that's `しかし` or `もっとも`)! Master that subtle difference and you will read every Japanese business email, event flyer, and JLPT N2 notice like a seasoned pro. Meanwhile, enjoy watching Leo's snowballing Monday morning commute turn into a heartwarming office rescue—powered by **`に加えて`**, **`その上`**, **`しかも`**, **`おまけに`**, and one lifesaving **`なお`** email from HR that gives him two welcome hours to catch his breath, dry his shoes, sip hot coffee, and smile!",
            ],
          },
          {
            type: "scene",
            title: "The Comically Cursed Commute",
            location: "7th Floor Office Desk · Monday 8:58 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "はあ、はあ……佐藤さん、今朝はもう散々でした！目覚ましの故障に加えて、中央線が信号トラブルで十分も止まったんです。",
                markup:
                  "はあ、はあ……{佐藤|さとう}さん、{今朝|けさ}はもう{散々|さんざん}でした！{目覚|めざ}ましの{故障|こしょう}に{加|くわ}えて、{中央線|ちゅうおうせん}が{信号|しんごう}トラブルで{十分|じゅっぷん}も{止|と}まったんです。",
                en: "Huff, puff… Sato-san, this morning was a total disaster! In addition to my alarm failing, the Chūō Line stopped for ten whole minutes from a signal issue.",
              },
              {
                speaker: "Sato-san",
                jp: "うわあ、月曜の朝から大変だったね！それでも始業前に間に合ったからすごいよ。",
                markup:
                  "うわあ、{月曜|げつよう}の{朝|あさ}から{大変|たいへん}だったね！それでも{始業前|しぎょうまえ}に{間|ま}に{合|あ}ったからすごいよ。",
                en: "Whoa, what a rough Monday morning! Still, making it before work started is impressive!",
              },
              {
                speaker: "Leo",
                jp: "いや、まだ続きがあるんです……。その上、駅を出たら急に雨が降ってきて、しかも傘を忘れてたんです。おまけに慌てすぎて、靴下が片方紺色で片方グレーなんです……！",
                markup:
                  "いや、まだ{続|つづ}きがあるんです……。その{上|うえ}、{駅|えき}を{出|で}たら{急|きゅう}に{雨|あめ}が{降|ふ}ってきて、しかも{傘|かさ}を{忘|わす}れてたんです。おまけに{慌|あわ}てすぎて、{靴下|くつした}が{片方|かたほう}{紺色|こんいろ}で{片方|かたほう}グレーなんです……！",
                en: "No, there's more… On top of that, right when I stepped out of the station it suddenly rained, and furthermore I'd forgotten my umbrella. And to make matters worse, I rushed so hard that one sock is navy and the other is gray…!",
              },
            ],
            punchline:
              "Sato-san glanced down at Leo's ankles and burst out laughing—calling it 'avant-garde Monday fashion.'",
          },
          {
            type: "scene",
            title: "The Lifesaving 'なお' Email",
            location: "Leo's Desk · 9:05 a.m.",
            lines: [
              {
                speaker: "Sato-san",
                jp: "あ、レオ君、さっきの全体メール見た？『本日の企画会議は予定どおり実施します。なお、開始時刻は午前十一時に変更となりました』だって！",
                markup:
                  "あ、レオ{君|くん}、さっきの{全体|ぜんたい}メール{見|み}た？『{本日|ほんじつ}の{企画会議|きかくかいぎ}は{予定|よてい}どおり{実施|じっし}します。なお、{開始時刻|かいしじこく}は{午前十一時|ごぜんじゅういちじ}に{変更|へんこう}となりました』だって！",
                en: "Oh Leo, did you see the all-staff email from earlier? It says 'Today's planning meeting will be held as scheduled. Note also that the start time has changed to 11:00 a.m.'!",
              },
              {
                speaker: "Leo",
                jp: "えっ、本当に！？九時半からだと思って全力ダッシュしてきたのに……でも助かりました！これで落ち着いて資料を見直せます！",
                markup:
                  "えっ、{本当|ほんとう}に！？{九時半|くじはん}からだと{思|おも}って{全力|ぜんりょく}ダッシュしてきたのに……でも{助|たす}かりました！これで{落|お}ち{着|つ}いて{資料|しりょう}を{見直|みなお}せます！",
                en: "Wait, really?! I sprinted at full speed thinking it started at 9:30… still, what a relief! Now I can review my slides calmly!",
              },
              {
                speaker: "Sato-san",
                jp: "よかったね！ほら、温かいコーヒー淹れてきたよ。しかも今日は特別にクッキーのおまけ付き！ゆっくり息を整えなよ。",
                markup:
                  "よかったね！ほら、{温|あたた}かいコーヒー{淹|い}れてきたよ。しかも{今日|きょう}は{特別|とくべつ}にクッキーのおまけ{付|つ}き！ゆっくり{息|いき}を{整|ととの}えなよ。",
                en: "Good for you! Here, I brewed you hot coffee. What's more, today it specially comes with a bonus cookie! Catch your breath slowly.",
              },
            ],
            punchline:
              "One hot coffee, one bonus cookie, and one lifesaving なお email turned a cursed Monday right around.",
          },
          {
            type: "pitfall",
            title: "Don't Use おまけに in Formal Business Reports or Academic Essays!",
            wrong: {
              jp: "今年の売上は前年比15%増となった。おまけに新規顧客も大幅に増加した。",
              markup:
                "{今年|ことし}の{売上|うりあげ}は{前年比|ぜんねんひ}15%{増|ぞう}となった。おまけに{新規顧客|しんきこきゃく}も{大幅|おおはば}に{増加|ぞうか}した。",
              literal: "おまけに sounds playful and colloquial—far too casual for a formal financial report!",
            },
            right: {
              jp: "今年の売上は前年比15%増となった。その上、新規顧客も大幅に増加した。",
              markup:
                "{今年|ことし}の{売上|うりあげ}は{前年比|ぜんねんひ}15%{増|ぞう}となった。その{上|うえ}、{新規顧客|しんきこきゃく}も{大幅|おおはば}に{増加|ぞうか}した。",
              en: "This year's sales grew 15% year-on-year. Moreover, new customers increased substantially as well.",
            },
            explanation:
              "Keep おまけに for vivid everyday storytelling. In formal reports and presentations, use その上, さらに, に加えて, or なお!",
          },
          {
            type: "pitfall",
            title: "Don't Use その上 or しかも to Connect Two Opposite Qualities!",
            wrong: {
              jp: "このレストランは料理がとても美味しい。しかも、値段が高すぎる。",
              markup:
                "このレストランは{料理|りょうり}がとても{美味|おい}しい。しかも、{値段|ねだん}が{高|たか}すぎる。",
              literal: "しかも stacks points in the SAME direction (good+good or bad+bad)—not a pro vs. a con!",
            },
            right: {
              jp: "このレストランは料理がとても美味しい。しかも、値段も手頃だ。",
              markup:
                "このレストランは{料理|りょうり}がとても{美味|おい}しい。しかも、{値段|ねだん}も{手頃|てごろ}だ。",
              en: "This restaurant's food is super delicious. What's more, the prices are reasonable too!",
            },
            explanation:
              "Stack matching pros or matching cons with その上, しかも, and おまけに. To contrast a pro with a con, use しかし, ただし, or もっとも!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜に加えて",
        reading: "〜にくわえて",
        meaning: "in addition to ~ / on top of ~ (formal)",
        note: "N + に加えて / に加え",
      },
      {
        word: "なお",
        reading: "なお",
        meaning: "furthermore / please note also that ~ (addendum)",
        note: "Business emails, flyers, announcements",
      },
      {
        word: "その上",
        reading: "そのうえ",
        meaning: "on top of that / moreover (same direction)",
        note: "Good+Good or Bad+Bad",
      },
      {
        word: "しかも",
        reading: "しかも",
        meaning: "and furthermore / what's more (punchier detail)",
        note: "美味しい。しかも安い！",
      },
      {
        word: "おまけに",
        reading: "おまけに",
        meaning: "as a bonus / to make matters worse! (spoken)",
        note: "Lively storytelling & conversation",
      },
      { word: "猛暑", reading: "もうしょ", meaning: "intense/scorching summer heat", note: "猛暑に加えて" },
      { word: "雨天", reading: "うてん", meaning: "rainy weather (formal notices)", note: "雨天の場合は中止" },
      { word: "手頃（な）", reading: "てごろ", meaning: "reasonable / affordable / handy", note: "値段も手頃だ" },
      { word: "高騰", reading: "こうとう", meaning: "sharp rise / soaring (prices, costs)", note: "原材料費の高騰" },
    ],
    miniChecks: [
      {
        id: "n2-l140-q1",
        prompt:
          "Choose the formal notice addendum: 「申請書の提出期限は金曜です。（　　）、郵送の場合は当日消印有効です。」",
        choices: ["なお", "おまけに", "かえって", "それなのに"],
        answerIndex: 0,
        explanation: "なお ('Note also that…') is the exact formal addendum marker for official notices and emails!",
      },
      {
        id: "n2-l140-q2",
        prompt: "Fill the blank: 「急な坂道（　　）、向かい風まで強くて自転車が進まなかった。」",
        choices: ["に加えて", "はもとより", "なお", "もっとも"],
        answerIndex: 0,
        explanation:
          "Stacking a second physical factor directly onto a noun ('in addition to the steep hill') uses N + に加えて.",
      },
      {
        id: "n2-l140-q3",
        prompt: "Which sentence uses しかも naturally?",
        choices: [
          "駅前に新しい図書館ができた。しかも夜九時まで開いているらしい！",
          "駅前に新しい図書館ができた。しかも駅から遠くて不便だ。",
          "駅前に新しい図書館ができた。しかも昨日は雨だった。",
          "駅前に新しい図書館ができた。しかも行かないほうがいい。",
        ],
        answerIndex: 0,
        explanation: "しかも adds a punchier, matching-direction detail ('what's more, it's open until 9 p.m.!').",
      },
      {
        id: "n2-l140-q4",
        prompt: "What does おまけに add in 「道に迷って遅刻した。おまけに大事な傘まで電車に忘れた」?",
        choices: [
          "A formal footnote",
          "A 'to make matters worse' final kicker in spoken storytelling",
          "A polite exception",
          "An ironic improvement",
        ],
        answerIndex: 1,
        explanation:
          "おまけに delivers either a lucky extra bonus or a 'to make matters worse!' final kicker in conversation.",
      },
    ],
    takeaway:
      "Stack extra facts across every register at JLPT N2: use Nに加えて and なお for crisp formal reports and email addenda, その上 and しかも for matching-direction escalation, and おまけに for lucky bonuses or hilarious last-straw stories.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 formal notice & weather terms",
        reason: "Reinforce 猛暑, 雨天, 手頃, and 高騰.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare に加えて, その上, しかも & なお",
        reason: "See how each additive connector matches its exact sentence position and formality.",
      },
    ],
  },
};
