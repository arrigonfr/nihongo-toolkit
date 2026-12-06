/**
 * JLPT N1 — Batch 9 (Lessons 189–192)
 *
 * 189. pretexts-and-layered-causes  — こともあって・と相まって・ときている・にかこつけて・にかまけて・をいいことに
 * 190. appearances-and-regret-temae — 手前・だろうに・ものを・たつもりはない・たことにする / たことになる
 * 191. legal-and-policy-framing-n1  — を踏まえて・に即して・に則って・に照らして・を前提として・にまつわる
 * 192. itaru-family-n1              — に至る・に至るまで・に至っても・に至っては・に先駆けて・にあって
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "pretexts-and-layered-causes": {
    slug: "pretexts-and-layered-causes",
    hook: {
      setting:
        "Friday afternoon at the office; Daiki is back from a 'Kyoto business trip' with four ramen shop stamps in his notebook",
      text: "Real life rarely runs on a single clean cause. Sometimes two factors combine to create magic—like autumn foliage paired with cool air (`と相まって`). Sometimes a sneaky excuse is hiding in plain sight: using a business trip as a pretext to hit Kyoto ramen shops (`出張にかこつけて`), neglecting emails while absorbed in a new game (`ゲームにかまけて`), or taking unfair advantage of an empty office (`上司がいないのをいいことに`). Let's master N1's six layered-cause and opportunism patterns.",
    },
    sections: [
      {
        id: "n1-189-combined-causes",
        heading: "1. 〜こともあって・〜と相まって・〜ときている — Layered & Combined Causes",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an outcome has **more than one contributing reason**, N1 gives you three distinct connectors to layer causes smoothly. Start with **`〜こともあって`** ('partly because X / combined with the fact that X'). Attach it to **Verb/Adjective plain form** or **Noun + の / である + こともあって**: `雨が降っていたこともあって、客足は少なかった` ('Partly because it was raining, foot traffic was light'). It gently implies there were other factors too, making your explanation sound balanced, objective, and journalistic.",
              "Next, upgrade to **`〜と相まって`** (`とあいまって`), one of the most elegant N1 written expressions. Literally, `相待つ` means 'wait on / complement each other', so **`A と相まって`** means **'combined with A / working hand in hand with A, (creating a magnified effect)'**. Attach it to a **Noun** (`美しい夜景と相まって`, 'combined with the gorgeous night view'; `円安と相まって`, 'coupled with the weak yen'). Notice that `と相まって` always describes **synergy**—two forces amplifying each other, whether positively (scenery + music) or negatively (inflation + heatwave).",
              "Finally, meet the lively, colloquial **`〜ときている`** (or **`〜ときては`**): **'on top of everything else, it's X, so naturally...'**. It carries a wry, slightly exasperated spoken tone: `今日は暑い上に湿気も高いときているから、外に出たくない` ('Today is hot and, on top of that, super humid, so I don't want to go outside!').",
            ],
          },
          {
            type: "examples",
            title: "Stacking causes from balanced to synergistic",
            items: [
              {
                jp: "週末だったこともあって、駅前のカフェは朝から満席だった。",
                markup:
                  "{週末|しゅうまつ}だったこともあって、{駅前|えきまえ}のカフェは{朝|あさ}から{満席|まんせき}だった。",
                en: "Partly because it was the weekend, the café by the station was full from the morning.",
                literal: "Also having the fact that it was the weekend, the station café was full from morning.",
              },
              {
                jp: "紅葉の美しさと相まって、古い寺の庭園は息をのむほど幻想的だった。",
                markup:
                  "{紅葉|こうよう}の{美|うつく}しさと{相|あい}まって、{古|ふる}い{寺|てら}の{庭園|ていえん}は{息|いき}をのむほど{幻想的|げんそうてき}だった。",
                en: "Combined with the beauty of the autumn leaves, the old temple garden was breathtakingly magical.",
                literal:
                  "Working together with the beauty of autumn foliage, the old temple garden was breathtakingly fantastical.",
              },
              {
                jp: "給料日前なのに急な出費が重なったときているから、今月は節約するしかない。",
                markup:
                  "{給料日前|きゅうりょうびまえ}なのに{急|きゅう}な{出費|しゅっぴ}が{重|かさ}なったときているから、{今月|こんげつ}は{節約|せつやく}するしかない。",
                en: "It's right before payday and, on top of that, sudden expenses piled up, so I have no choice but to save this month.",
                literal: "Because it comes as sudden expenses piling up before payday, there is only economizing.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-189-kakotsukete-kamakete",
        heading: "2. 〜にかこつけて & 〜にかまけて — Sneaky Pretexts vs. Neglecting Duties",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now we leave neutral causes behind and enter the deliciously human world of **excuses and distractions**. First up: **`Noun + にかこつけて`** ('using X as a pretext / under the guise of X'). When someone uses a respectable official reason A to sneak in a personal agenda B, `にかこつけて` catches them red-handed: `出張にかこつけて、京都のラーメン屋を四軒も回った` ('Using a business trip as a pretext, he visited four ramen shops in Kyoto!'). Notice the slightly critical or playful tone—it always implies that B was the *real* motive all along.",
              "Right beside it sits **`Noun + にかまけて`** ('too absorbed in X / using X as an excuse to neglect Y'). While `にかこつけて` is about **sneaking in a bonus**, **`にかまけて`** is about **neglecting a duty or important responsibility** because you are wrapped up in something else: `仕事にかまけて、家族との時間を疎かにしていた` ('Too wrapped up in work, I neglected time with my family') or `ゲームにかまけてメールの返信を忘れた` ('Too absorbed in a game, I forgot to reply to my emails').",
              "On the JLPT N1, these two look almost identical in kana (`にかこつけて` vs. `にかまけて`), so lock in this memory hook: **`かこつけて`** has `つけて` ('attach'—attaching a hidden motive to a pretext), while **`かまけて`** has `まけて` ('lose'—losing track of your duties because you're absorbed in something else!).",
            ],
          },
          {
            type: "examples",
            title: "Pretexts (にかこつけて) vs. neglect (にかまけて)",
            items: [
              {
                jp: "取材にかこつけて、有名な温泉旅館に泊まってきたらしい。",
                markup:
                  "{取材|しゅざい}にかこつけて、{有名|ゆうめい}な{温泉旅館|おんせんりょかん}に{泊|と}まってきたらしい。",
                en: "Apparently he stayed at a famous hot-spring inn under the pretext of doing an interview.",
                literal: "Using news-gathering as a pretext, he apparently stayed at a famous onsen ryokan.",
              },
              {
                jp: "日々の忙しさにかまけて、両親に連絡するのをすっかり忘れていた。",
                markup:
                  "{日々|ひび}の{忙|いそが}しさにかまけて、{両親|りょうしん}に{連絡|れんらく}するのをすっかり{忘|わす}れていた。",
                en: "Caught up in my daily busyness, I completely forgot to contact my parents.",
                literal: "Absorbed in daily busyness, I completely forgot contacting my parents.",
              },
            ],
          },
          {
            type: "scene",
            title: "Daiki's 'Market Research' in Kyoto",
            location: "Office break room, Friday 3:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ダイキさん、京都出張お疲れさまでした！お土産ありがとうございます。",
                markup:
                  "ダイキさん、{京都出張|きょうとしゅっちょう}お{疲|つか}れさまでした！お{土産|みやげ}ありがとうございます。",
                en: "Daiki-san, welcome back from your Kyoto business trip! Thanks for the souvenirs.",
              },
              {
                speaker: "Mika",
                jp: "ちょっと待って、そのノートに貼ってあるスタンプ、全部京都のラーメン屋じゃない！？",
                markup:
                  "ちょっと{待|ま}って、そのノートに{貼|は}ってあるスタンプ、{全部|ぜんぶ}{京都|きょうと}のラーメン{屋|や}じゃない！？",
                en: "Wait a second—aren't all those stamps in your notebook from Kyoto ramen shops?!",
              },
              {
                speaker: "Daiki",
                jp: "いや、これは市場調査の一環で……出張にかこつけて食べ歩いたわけじゃないよ！",
                markup:
                  "いや、これは{市場調査|しじょうちょうさ}の{一環|いっかん}で……{出張|しゅっちょう}にかこつけて{食|た}べ{歩|ある}いたわけじゃないよ！",
                en: "No, this is part of market research... I definitely didn't use the business trip as a pretext to go food-hopping!",
              },
              {
                speaker: "Mika",
                jp: "しかも部長が不在なのをいいことに、さっきから三十分も休憩室にいるよね？",
                markup:
                  "しかも{部長|ぶちょう}が{不在|ふざい}なのをいいことに、さっきから{三十分|さんじゅっぷん}も{休憩室|きゅうけいしつ}にいるよね？",
                en: "Plus, taking unfair advantage of Buchō being out, you've been hanging out in the break room for thirty minutes now, haven't you?",
              },
            ],
            punchline: "Daiki's Kyoto 'market research' just got audited by Mika.",
          },
        ],
      },
      {
        id: "n1-189-oiikotoni",
        heading: "3. 〜をいいことに — Taking Unfair Advantage of a Situation",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone spots a convenient loophole, a kind person's generosity, or a lack of supervision—and **exploits it shamelessly**—N1 calls them out with **`〜をいいことに`** ('taking advantage of X / using X as a convenient excuse to do something selfish'). Attach it to **Verb/Adjective plain form + の + をいいことに** or **Noun + をいいことに**: `親が甘いことをいいことに、毎日遅くまで遊んでいる` ('Taking advantage of his parents being lenient, he stays out playing late every day').",
              "Notice that **`〜をいいことに`** is **always critical or disapproving** of the person's opportunism. You would never use it to praise a smart business strategy or a wholesome favor. It is the exact grammar for calling out someone who abuses a quiet office, a kind colleague, or a sunny loophole!",
            ],
          },
          {
            type: "examples",
            title: "Calling out opportunism: 〜をいいことに",
            items: [
              {
                jp: "彼が優しいのをいいことに、面倒な仕事を全部押し付けるのはよくない。",
                markup:
                  "{彼|かれ}が{優|やさ}しいのをいいことに、{面倒|めんどう}な{仕事|しごと}を{全部|ぜんぶ}{押|お}し{付|つ}けるのはよくない。",
                en: "It's wrong to take advantage of his kindness and dump all the tedious work on him.",
                literal: "Making it a good thing that he is kind, pushing all troublesome work onto him is not good.",
              },
              {
                jp: "誰も見ていないのをいいことに、ごみをポイ捨てする人がいる。",
                markup: "{誰|だれ}も{見|み}ていないのをいいことに、ごみをポイ{捨|す}てする{人|ひと}がいる。",
                en: "Some people take advantage of nobody watching and litter.",
                literal: "Making it a good thing that nobody is watching, there are people who litter.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up にかこつけて and にかまけて!",
            wrong: {
              jp: "仕事にかこつけて、家族との約束を忘れてしまった。",
              markup: "{仕事|しごと}にかこつけて、{家族|かぞく}との{約束|やくそく}を{忘|わす}れてしまった。",
              literal: "Using work as a pretext, I accidentally forgot my promise to my family.",
            },
            right: {
              jp: "仕事にかまけて、家族との約束を忘れてしまった。",
              markup: "{仕事|しごと}にかまけて、{家族|かぞく}との{約束|やくそく}を{忘|わす}れてしまった。",
              en: "Too wrapped up in work, I ended up forgetting my promise to my family.",
            },
            explanation:
              "Use **`にかまけて`** when being **absorbed in X causes you to neglect Y**. Use **`にかこつけて`** when you **deliberately use X as a pretext to do sneaky bonus Y**.",
          },
          {
            type: "scene",
            title: "Mochi's Opportunism",
            location: "Leo's apartment, Saturday morning",
            lines: [
              {
                speaker: "Leo",
                jp: "あー、昨日はN1の過去問にかまけて、洗濯物を畳むのをすっかり忘れてた！",
                markup:
                  "あー、{昨日|きのう}はN1の{過去問|かこもん}にかまけて、{洗濯物|せんたくもの}を{畳|たた}むのをすっかり{忘|わす}れてた！",
                en: "Ugh, I was so wrapped up in N1 past exams yesterday that I completely forgot to fold the laundry!",
              },
              {
                speaker: "Mika",
                jp: "うわ、見て！もちが暖かい洗濯物の上で気持ちよさそうに寝てるよ。",
                markup:
                  "うわ、{見|み}て！もちが{暖|あたた}かい{洗濯物|せんたくもの}の{上|うえ}で{気持|きも}ちよさそうに{寝|ね}てるよ。",
                en: "Whoa, look! Mochi's sleeping blissfully on top of the warm laundry.",
              },
              {
                speaker: "Leo",
                jp: "畳んでないのをいいことに、自分のベッドにしてるじゃん！日差しの暖かさと相まって、絶対起きないなこれ。",
                markup:
                  "{畳|たた}んでないのをいいことに、{自分|じぶん}のベッドにしてるじゃん！{日差|ひざ}しの{暖|あたた}かさと{相|あい}まって、{絶対|ぜったい}{起|お}きないなこれ。",
                en: "Taking advantage of it being unfolded, he turned it into his own bed! Combined with the warm sunlight, there's zero chance he's waking up.",
              },
            ],
            punchline: "Warm laundry + sunlight (`と相まって`) = an immovable cat.",
          },
        ],
      },
      {
        id: "n1-189-comparison",
        heading: "4. Six Layered-Cause & Pretext Patterns at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Split this lesson cleanly into **two trios** and you will never confuse them on the JLPT N1. The **neutral/combined-cause trio** explains how factors stack up: **`〜こともあって`** ('partly because'), **`〜と相まって`** ('working synergistically with'), and **`〜ときている`** ('and on top of that...').",
              "The **excuse/opportunism trio** judges human motives: **`〜にかこつけて`** ('using X as a sneaky pretext to do Y'), **`〜にかまけて`** ('too absorbed in X, neglecting duty Y'), and **`〜をいいことに`** ('taking unfair advantage of convenient condition X'). Check whether the speaker is **explaining synergy** or **calling out an excuse**, and the right N1 choice jumps right off the page. In real Japanese conversations and news commentary, these six patterns are also a masterclass in tone control: `こともあって` and `と相まって` keep your analysis calm and objective, whereas `にかこつけて`, `にかまけて`, and `をいいことに` deliver crisp, unmistakable social critique without needing a single harsh adjective.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick N1 Cheat Sheet: Synergy vs. Sneaky Excuses",
            body: "• **Partly because (balanced)** → `〜こともあって`\n• **Synergistically combined with** → `Noun + と相まって`\n• **On top of that (colloquial)** → `〜ときている`\n• **Using X as a pretext for Y** → `Noun + にかこつけて`\n• **Absorbed in X, neglecting Y** → `Noun + にかまけて`\n• **Taking unfair advantage of X** → `〜(の)をいいことに`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "こともあって",
        reading: "こともあって",
        meaning: "partly because / combined with the fact that",
        note: "Balanced, objective way to cite one of multiple reasons.",
      },
      {
        word: "と相まって",
        reading: "とあいまって",
        meaning: "combined with / working hand in hand with",
        note: "Noun + と相まって; describes synergy amplifying an effect.",
      },
      {
        word: "ときている",
        reading: "ときている",
        meaning: "on top of everything else / and to make matters worse",
        note: "Colloquial, slightly exasperated spoken connector.",
      },
      {
        word: "にかこつけて",
        reading: "にかこつけて",
        meaning: "using X as a pretext / under the guise of X",
        note: "Noun + にかこつけて; implies a hidden personal motive.",
      },
      {
        word: "にかまけて",
        reading: "にかまけて",
        meaning: "too absorbed in X (neglecting duty Y)",
        note: "Noun + にかまけて; always pairs with neglecting a responsibility.",
      },
      {
        word: "をいいことに",
        reading: "をいいことに",
        meaning: "taking unfair advantage of X",
        note: "Critical tone toward opportunistic behavior.",
      },
      {
        word: "疎かにする",
        reading: "おろそかにする",
        meaning: "to neglect / slight / treat carelessly",
        note: "Classic N1 verb paired with 〜にかまけて.",
      },
      {
        word: "押し付ける",
        reading: "おしつける",
        meaning: "to force onto / dump (work) on someone",
        note: "Frequent partner of 〜をいいことに.",
      },
    ],
    miniChecks: [
      {
        id: "n1-189-check-1",
        prompt: "Fill in the blank: 優れたデザインと使いやすさ（　）、この商品は大ヒットした。",
        choices: ["にかまけて", "と相まって", "をいいことに", "にかこつけて"],
        answerIndex: 1,
        explanation:
          "**`と相まって`** expresses **synergy** between two factors working hand in hand (`デザインと使いやすさと相まって`).",
      },
      {
        id: "n1-189-check-2",
        prompt: "Fill in the blank: 彼は病気の見舞い（　）、実は観光を楽しんできたらしい。",
        choices: ["にかこつけて", "にかまけて", "と相まって", "こともあって"],
        answerIndex: 0,
        explanation:
          "**`にかこつけて`** means **'using X as a pretext'** to pursue a hidden personal motive (`見舞いにかこつけて`).",
      },
      {
        id: "n1-189-check-3",
        prompt: "Fill in the blank: 仕事（　）、自分の健康管理をすっかり疎かにしてしまった。",
        choices: ["にかこつけて", "にかまけて", "と相まって", "ときている"],
        answerIndex: 1,
        explanation:
          "**`にかまけて`** means **'too wrapped up in X, neglecting Y'** (`仕事にかまけて健康管理を疎かにした`).",
      },
      {
        id: "n1-189-check-4",
        prompt: "Which sentence uses 〜をいいことに naturally?",
        choices: [
          "天気がいいのをいいことに、みんなでピクニックを楽しんだ。",
          "上司が出張でいないのをいいことに、彼は一日中スマホを見ていた。",
          "成績が上がったのをいいことに、さらに勉強を頑張った。",
          "駅が近いのをいいことに、毎日早く出社している。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜をいいことに`** is always **critical of selfish opportunism** (`上司がいないのをいいことにスマホを見ていた`).",
      },
    ],
    takeaway:
      "Separate synergy from sneaky excuses at N1: **`こともあって`**, **`と相まって`**, and **`ときている`** layer combined causes, while **`にかこつけて`** (pretext), **`にかまけて`** (neglect), and **`をいいことに`** (opportunism) expose human motives.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast にかこつけて, にかまけて, and をいいことに",
        reason: "Practice spotting subtle motive-judging grammar in N1 reading passages.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 verbs like 疎かにする and 押し付ける",
        reason: "Lock in the high-frequency verbs that naturally pair with these grammar frames.",
      },
    ],
  },

  "appearances-and-regret-temae": {
    slug: "appearances-and-regret-temae",
    hook: {
      setting:
        "Monday morning after Leo rashly boasted in front of the entire department that he could run a 10K marathon",
      text: "Having boasted in front of everyone (`みんなの手前`), Leo cannot back down now—even though he would have loved a quiet Sunday nap instead (`だろうに` / `ものを`). He didn't mean to make it sound like a challenge (`つもりはない`), and if his legs give out at kilometer three, can everyone just pretend that boast never happened (`なかったことにしよう`)? Welcome to N1's grammar of saving face, wistful regret, and social pretending.",
    },
    sections: [
      {
        id: "n1-190-temae",
        heading: "1. 〜手前 — Because of Appearances / Saving Face Before Others",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese social life, what you said or promised *in front of other people* creates a real, tangible obligation—and N1 captures it in one crisp word: **`〜手前`** (`てまえ`). Literally, `手前` means 'right in front of / facing someone', so **`Noun + の + 手前`** or **`Verb plain form + 手前`** means **'out of consideration for appearances before X / having said X in front of others, I can't very well...'**.",
              "Notice how naturally it fits both people (`世間の手前`, 'for the sake of public appearances'; `部下の手前`, 'in front of my subordinates') and prior promises (`大口を叩いた手前`, 'having talked so big'; `引き受けた手前`, 'having accepted the job'). Clause B almost always expresses **restraint, obligation, or reluctance to lose face**: 'I can't quit now', 'I can't show weakness', or 'I have to see it through.'",
            ],
          },
          {
            type: "examples",
            title: "Saving face & honoring your word: 〜手前",
            items: [
              {
                jp: "みんなの前で「絶対にやり遂げる」と宣言した手前、今さら諦めるわけにはいかない。",
                markup:
                  "みんなの{前|まえ}で「{絶対|ぜったい}にやり{遂|と}げる」と{宣言|せんげん}した{手前|てまえ}、{今|いま}さら{諦|あきら}めるわけにはいかない。",
                en: "Having declared in front of everyone that I'd definitely see it through, I can't give up now.",
                literal:
                  "Before having declared 'I will definitely accomplish it' in front of everyone, I cannot afford to give up now.",
              },
              {
                jp: "先輩の手前、弱音を吐くことはできなかった。",
                markup: "{先輩|せんぱい}の{手前|てまえ}、{弱音|よわね}を{吐|は}くことはできなかった。",
                en: "In front of my senpai, I couldn't bring myself to complain or show weakness.",
                literal: "Before appearances to my senpai, I could not utter weak words.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-190-darouni-monoo",
        heading: "2. 〜だろうに & 〜ものを — Wistful Regret & 'If Only...'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When reality falls short of what *could* have been, N1 lets you sigh with two poetic sentence-ending patterns: **`〜だろうに`** and **`〜ものを`**.",
              "**`〜だろうに`** (`〜だろう + に`, often paired with an 'if' clause like `〜ば〜だろうに` or `〜たら〜だろうに`) expresses **wistful regret, sympathy, or mild reproach**: **'it would have been X, yet (sadly it isn't)!'**. For example: `一言謝ればすぐに許してもらえただろうに` ('If he had just apologized once, he would have been forgiven right away—what a shame!').",
              "**`〜ものを`** carries an even richer literary sigh of **dissatisfaction or 'if only...'**: `もう少し早く出発していれば間に合ったものを` ('If only we had left a bit earlier, we would have made it!'). Both `だろうに` and `ものを` leave the sad actual outcome unspoken at the end of the sentence, which is why they sound so emotionally resonant in novels, dramas, and heartfelt conversations.",
            ],
          },
          {
            type: "examples",
            title: "Sighing over what might have been",
            items: [
              {
                jp: "素直に「助けて」と言えばよかっただろうに、彼は最後まで一人で抱え込んでしまった。",
                markup:
                  "{素直|すなお}に「{助|たす}けて」と{言|い}えばよかっただろうに、{彼|かれ}は{最後|さいご}まで{一人|ひとり}で{抱|かか}え{込|こ}んでしまった。",
                en: "He could have just honestly said 'help me,' yet he ended up carrying it all alone until the end.",
                literal: "It would have been good if he had honestly said 'help', yet he held it alone to the end.",
              },
              {
                jp: "事前に連絡してくれれば、駅まで迎えに行ったものを。",
                markup: "{事前|じぜん}に{連絡|れんらく}してくれれば、{駅|えき}まで{迎|むか}えに{行|い}ったものを。",
                en: "If only you had let me know in advance, I would have come to pick you up at the station!",
                literal:
                  "If you had contacted me in advance, I would have gone to meet you at the station (yet you didn't).",
              },
            ],
          },
          {
            type: "scene",
            title: "The Accidental 10K Boast",
            location: "Park running track, Saturday 7:00 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "はぁ、はぁ……静かに寝ていればよかったものを……なんで先週あんなこと言っちゃったんだろう。",
                markup:
                  "はぁ、はぁ……{静|しず}かに{寝|ね}ていればよかったものを……なんで{先週|せんしゅう}あんなこと{言|い}っちゃったんだろう。",
                en: "Huff, puff... If only I had just stayed asleep... Why on earth did I say that last week?",
              },
              {
                speaker: "Mika",
                jp: "あはは、飲み会で「十キロくらい余裕です！」って宣言した手前、もう引き返せないよね。",
                markup:
                  "あはは、{飲|の}み{会|かい}で「{十|じゅっ}キロくらい{余裕|よゆう}です！」って{宣言|せんげん}した{手前|てまえ}、もう{引|ひ}き{返|かえ}せないよね。",
                en: "Haha, having declared '10K is a piece of cake!' at the company party, there's no turning back now.",
              },
              {
                speaker: "Leo",
                jp: "いや、僕はそんな大口を叩いたつもりはないんだよ！場の空気でつい……",
                markup:
                  "いや、{僕|ぼく}はそんな{大口|おおぐち}を{叩|たた}いたつもりはないんだよ！{場|ば}の{空気|くうき}でつい……",
                en: "No, I didn't mean to boast like that! I just got carried away by the atmosphere...",
              },
              {
                speaker: "Mika",
                jp: "今さら「なかったことにしよう」は通じないよ。ほら、あと七キロ！",
                markup: "{今|いま}さら「なかったことにしよう」は{通|つう}じないよ。ほら、あと{七|なな}キロ！",
                en: "Trying to 'pretend it never happened' won't fly now. Come on, seven kilometers to go!",
              },
            ],
            punchline: "Nothing burns calories faster than 宣言した手前.",
          },
        ],
      },
      {
        id: "n1-190-tsumoriwanai-kotonisuru",
        heading: "3. 〜たつもりはない & 〜たことにする / たことになる — Denying Intent & Pretending",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone misinterprets your words or actions, **`Verb た-form + つもりはない`** lets you defend your intent firmly: **'I had no intention of doing X / I never meant to X'**. For example: `相手を傷つけたつもりはない` ('I never meant to hurt them') or `約束を破ったつもりはない` ('I didn't intend to break the promise'). Notice the subtle difference from `Verb dict + つもりはない` ('I have no intention of doing X in the future'): using the **た-form** looks *backward* at something you already did and denies that it was meant that way.",
              "And when you want to **treat something as if it happened (or never happened)**, use **`Verb た-form + ことにする`** ('pretend / decide to treat it as if X') and **`Verb た-form + ことになる`** ('amounts to / counts as X'). The most famous everyday phrase in this family is **`なかったことにする`** ('pretend it never happened / wipe the slate clean'). Meanwhile, `欠席したことになる` means 'it ends up counting as an absence'—an objective rule or social consequence.",
            ],
          },
          {
            type: "examples",
            title: "Denying intent & treating as if",
            items: [
              {
                jp: "批判したつもりはないのですが、きつい言い方になってしまったなら謝ります。",
                markup:
                  "{批判|ひはん}したつもりはないのですが、きつい{言|い}い{方|かた}になってしまったなら{謝|あやま}ります。",
                en: "I had no intention of criticizing you, but if my phrasing came across harshly, I apologize.",
                literal: "I have no intention of having criticized, but if it became harsh phrasing I apologize.",
              },
              {
                jp: "さっきの失言は、お互い聞かなかったことにしてくれないかな。",
                markup: "さっきの{失言|しつげん}は、お{互|たが}い{聞|き}かなかったことにしてくれないかな。",
                en: "Could we both just pretend you never heard that slip of the tongue earlier?",
                literal: "That slip of the tongue earlier, could we make it that we didn't hear it?",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜手前 for Positive, Carefree Reasons!",
            wrong: {
              jp: "友達の手前、一緒に楽しく映画を見た。",
              markup: "{友達|ともだち}の{手前|てまえ}、{一緒|いっしょ}に{楽|たの}しく{映画|えいが}を{見|み}た。",
              literal: "Because of appearances before my friend, I happily watched a movie.",
            },
            right: {
              jp: "友達の手前、怖くても平気なふりをした。",
              markup: "{友達|ともだち}の{手前|てまえ}、{怖|こわ}くても{平気|へいき}なふりをした。",
              en: "To save face in front of my friend, I pretended to be fine even though I was scared.",
            },
            explanation:
              "**`〜手前`** always carries **social pressure, restraint, or saving face**—never a relaxed, carefree reason!",
          },
          {
            type: "scene",
            title: "The Diplomatic Truce",
            location: "Kenji-san's café, Saturday 9:00 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ふぅ……なんとか十キロ走り切ったよ！健司さん、アイスコーヒーお願いします！",
                markup:
                  "ふぅ……なんとか{十|じゅっ}キロ{走|はし}り{切|き}ったよ！{健司|けんじ}さん、アイスコーヒーお{願|ねが}いします！",
                en: "Phew... Somehow I finished all 10 kilometers! Kenji-san, one iced coffee please!",
              },
              {
                speaker: "Kenji-san",
                jp: "おっ、お疲れさま！でも途中で二キロくらい歩いたんじゃないのかい？",
                markup:
                  "おっ、お{疲|つか}れさま！でも{途中|とちゅう}で{二|に}キロくらい{歩|ある}いたんじゃないのかい？",
                en: "Oh, nice work! Though didn't you walk about two kilometers in the middle?",
              },
              {
                speaker: "Leo",
                jp: "しっ！それは見なかったことにしてください！完走したことにすれば、心も軽いですから！",
                markup:
                  "しっ！それは{見|み}なかったことにしてください！{完走|かんそう}したことにすれば、{心|こころ}も{軽|かる}いですから！",
                en: "Shh! Please pretend you didn't see that! If we treat it as a full run, my conscience feels much lighter!",
              },
            ],
            punchline: "Technically Leo walked 2K; diplomatically he ran 10K (`完走したことにする`).",
          },
        ],
      },
      {
        id: "n1-190-comparison",
        heading: "4. Social Nuance & Regret at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how every pattern in this lesson lives in the **human, emotional side of N1 Japanese**—saving face, sighing over missed chances, clarifying misunderstandings, and gracefully wiping the slate clean. **`〜手前`** explains why social pressure keeps you from backing down. **`〜だろうに`** and **`〜ものを`** express wistful regret over what could have been.",
              "Meanwhile, **`〜たつもりはない`** defends your past intentions when someone misunderstands you, and **`〜たことにする / たことになる`** frames what we choose to pretend—or what officially counts—in social and institutional life. Master these five expressions and you will catch every subtle emotional undercurrent in Japanese novels, dramas, and workplace conversations. Notice also how often `〜手前` and `〜ものを` appear in character monologues: `手前` explains why a proud character refuses to ask for help, while `ものを` lets the narrator or a friend sigh gently over how much easier things would have been if they had just spoken up sooner. Meanwhile, keeping `〜たことにする` (a deliberate social agreement to pretend or move on) distinct from `〜たことになる` (an objective rule or automatic consequence, like an unexcused absence) ensures you always capture whether someone *chose* the fiction or simply *ended up* facing the official outcome, a distinction that JLPT N1 listening and reading questions test frequently in dialogue comprehension.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Form Check: Face, Regret & Pretending",
            body: "• **Saving face / social obligation** → `Noun の / Verb plain + 手前`\n• **Wistful regret ('would have been...')** → `〜だろうに` & `〜ものを`\n• **Denying past intent** → `Verb た-form + つもりはない`\n• **Pretending / treating as if** → `Verb た-form + ことにする` (deliberate) vs. `ことになる` (counts as)",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "手前",
        reading: "てまえ",
        meaning: "out of consideration for appearances / before others",
        note: "Noun の / Verb plain + 手前; expresses social pressure or saving face.",
      },
      {
        word: "だろうに",
        reading: "だろうに",
        meaning: "it would have been... (wistful regret)",
        note: "Often paired with ば / たら to sigh over a missed chance.",
      },
      {
        word: "ものを",
        reading: "ものを",
        meaning: "if only... / even though it would have been...",
        note: "Literary/emotional sentence ending expressing regret or reproach.",
      },
      {
        word: "たつもりはない",
        reading: "たつもりはない",
        meaning: "I never meant to / had no intention of having done X",
        note: "Looks backward at a past action to deny negative intent.",
      },
      {
        word: "なかったことにする",
        reading: "なかったことにする",
        meaning: "to pretend it never happened / wipe the slate clean",
        note: "Most famous idiom of 〜たことにする.",
      },
      {
        word: "弱音を吐く",
        reading: "よわねをはく",
        meaning: "to complain / show weakness / talk defeatist",
        note: "Classic idiom paired with 〜手前.",
      },
      {
        word: "大口を叩く",
        reading: "おおぐちをたたく",
        meaning: "to talk big / boast",
        note: "Frequent setup for 宣言した手前 situations!",
      },
      {
        word: "失言",
        reading: "しつげん",
        meaning: "slip of the tongue / verbal gaffe",
        note: "Often followed by 聞かなかったことにしてほしい.",
      },
    ],
    miniChecks: [
      {
        id: "n1-190-check-1",
        prompt: "Fill in the blank: 部下の（　）、ここで弱気な態度は見せられない。",
        choices: ["手前", "ものを", "と相まって", "にかまけて"],
        answerIndex: 0,
        explanation:
          "**`部下の手前`** means **'for the sake of appearances in front of my subordinates'**—saving face.",
      },
      {
        id: "n1-190-check-2",
        prompt: "Fill in the blank: もう少し早く相談してくれれば、力になれた（　）。",
        choices: ["手前", "ものを", "つもりはない", "ことにする"],
        answerIndex: 1,
        explanation:
          "**`〜ものを`** expresses **wistful regret** ('if only you had consulted me earlier, I could have helped!').",
      },
      {
        id: "n1-190-check-3",
        prompt: "What does 「悪気があって言ったつもりはない」 mean?",
        choices: [
          "I plan to say something mean later.",
          "I didn't mean to say it out of malice.",
          "Let's pretend I said something nice.",
          "I regret not saying it earlier.",
        ],
        answerIndex: 1,
        explanation:
          "**`Verb た-form + つもりはない`** denies negative intent regarding a past action ('I never meant to say it with ill will').",
      },
      {
        id: "n1-190-check-4",
        prompt: "Fill in the blank: 今日の小さなミスは、お互い（　）にしよう。",
        choices: ["なかったこと", "ある手前", "ないものを", "なかったつもり"],
        answerIndex: 0,
        explanation: "**`なかったことにする`** is the classic expression for **'pretend it never happened'**.",
      },
    ],
    takeaway:
      "Navigate N1's human undercurrents: **`〜手前`** for saving face before others, **`〜だろうに`** and **`〜ものを`** for wistful regret, **`〜たつもりはない`** for denying past intent, and **`〜たことにする / たことになる`** for pretending or official outcomes.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare 手前, だろうに, and ものを in stories",
        reason: "Spot how Japanese authors convey unspoken social pressure and regret.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice N1 idioms (弱音を吐く・大口を叩く)",
        reason: "Pair these expressive idioms with 〜手前 for natural, vivid Japanese.",
      },
    ],
  },

  "legal-and-policy-framing-n1": {
    slug: "legal-and-policy-framing-n1",
    hook: {
      setting:
        "Wednesday 10:00 AM in the executive conference room; Buchō Takahashi spreads a twenty-page policy proposal across the table",
      text: "Welcome to the language of Japanese boardrooms, courts, and newspapers. A strong proposal doesn't just say 'based on'—it distinguishes **taking past data into account** (`を踏まえて`), **in keeping with on-the-ground reality** (`現実に即して`), **following official regulations** (`規定に則って`), **checking against a standard** (`基準に照らして`), and **assuming a baseline condition** (`を前提として`). Add **`にまつわる`** for the stories surrounding a topic, and you have N1's complete analytical toolkit.",
    },
    sections: [
      {
        id: "n1-191-fumaete-zentei",
        heading: "1. 〜を踏まえて & 〜を前提として — Taking Into Account vs. On the Premise Of",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with the undisputed champion of Japanese business meetings: **`Noun + を踏まえて`** (`をふまえて`, also **`を踏まえた + Noun`**). Literally, `踏まえる` means 'to plant your feet firmly on'. So **`A を踏まえて B`** means **'taking A firmly into account / building on the basis of A, do B'**: `前回の調査結果を踏まえて、新しい戦略を立てた` ('Taking the previous survey results into account, we built a new strategy'). It signals thoughtful, evidence-based decision-making.",
              "Right beside it sits **`Noun + を前提として`** (`をぜんていとして`, also **`を前提に`**): **'on the premise of A / assuming A as a starting condition'**. While **`を踏まえて`** looks at **existing facts, feedback, or past results** that already happened, **`を前提として`** sets a **baseline assumption or condition** before a plan even begins: `長期的な協力を前提として契約を結ぶ` ('sign a contract on the premise of long-term cooperation').",
            ],
          },
          {
            type: "examples",
            title: "Evidence-based framing & baseline assumptions",
            items: [
              {
                jp: "顧客からのアンケート結果を踏まえて、サービスの改善案を作成した。",
                markup:
                  "{顧客|こきゃく}からのアンケート{結果|けっか}を{踏|ふ}まえて、サービスの{改善案|かいぜんあん}を{作成|さくせい}した。",
                en: "Taking the customer survey results into account, we drafted a service improvement plan.",
                literal: "Stepping firmly on customer survey results, we created a service improvement proposal.",
              },
              {
                jp: "この予算案は、来年度の売上が増加することを前提として組まれている。",
                markup:
                  "この{予算案|よさんあん}は、{来年度|らいねんど}の{売上|うりあげ}が{増加|ぞうか}することを{前提|ぜんてい}として{組|く}まれている。",
                en: "This budget proposal is built on the premise that next fiscal year's sales will increase.",
                literal: "This budget plan is assembled with next year's sales increasing as the premise.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-191-sokushite-nottotte-terashite",
        heading: "2. 〜に即して・〜に則って・〜に照らして — Reality, Rules & Standards",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "These three kanji verbs look similar in English ('based on / according to'), yet JLPT N1 tests their exact, surgical differences relentlessly:",
              "**`Noun + に即して`** (`にそくして`) means **'in keeping with / closely matching (reality, facts, the times, the actual situation)'**. Picture your plan hugging the ground of real life: `現実に即した計画` ('a realistic plan grounded in reality'), `時代に即した教育` ('education suited to the times').",
              "**`Noun + に則って`** (`にのっとって`) means **'in accordance with / strictly following (laws, regulations, traditions, protocols)'**. Here `則` means 'rule/law': `法律に則って処理する` ('process in accordance with the law'), `伝統的な作法に則って式を行う` ('conduct the ceremony following traditional etiquette').",
              "**`Noun + に照らして`** (`にてらして`) means **'in light of / by holding X up against a standard or precedent to judge it'**. Literally, `照らす` means 'to shine a light on': `社内規定に照らして判断する` ('judge in light of company regulations'), `過去の判例に照らして検討する` ('examine in light of past legal precedents'). Notice that **`に照らして`** almost always pairs with **judging, evaluating, or checking** (`判断する`, `検討する`, `考える`)!",
            ],
          },
          {
            type: "examples",
            title: "Three surgical precision tools",
            items: [
              {
                jp: "机上の空論ではなく、現場の実態に即した対策が求められている。",
                markup:
                  "{机上|きじょう}の{空論|くうろん}ではなく、{現場|げんば}の{実態|じったい}に{即|そく}した{対策|たいさく}が{求|もと}められている。",
                en: "Rather than armchair theories, measures grounded in on-site reality are needed.",
                literal: "Not desk theories, measures closely matching the actual state of the workplace are sought.",
              },
              {
                jp: "すべての手続きは、国際基準に則って厳格に進められた。",
                markup:
                  "すべての{手続き|てつづき}は、{国際基準|こくさいきじゅん}に{則|のっと}って{厳格|げんかく}に{進|すす}められた。",
                en: "All procedures were carried out strictly in accordance with international standards.",
                literal: "All procedures were strictly advanced following international standards.",
              },
              {
                jp: "新しい契約書の内容を、現行の法律に照らして慎重に確認した。",
                markup:
                  "{新|あたら}しい{契約書|けいやくしょ}の{内容|ないよう}を、{現行|げんこう}の{法律|ほうりつ}に{照|て}らして{慎重|しんちょう}に{確認|かくにん}した。",
                en: "We carefully verified the contents of the new contract in light of current laws.",
                literal: "Shining current law onto the new contract's contents, we carefully confirmed it.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Policy Proposal Review",
            location: "Executive conference room, Wednesday 10:15 AM",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "レオ君、今回のリモートワーク改定案、先月のアンケート結果を踏まえてよくまとまっているね。",
                markup:
                  "レオ{君|くん}、{今回|こんかい}のリモートワーク{改定案|かいていあん}、{先月|せんげつ}のアンケート{結果|けっか}を{踏|ふ}まえてよくまとまっているね。",
                en: "Leo, this remote-work revision proposal is well put together, taking last month's survey results into account.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！現場の実態に即した内容になるよう、各部署にヒアリングしました。",
                markup:
                  "ありがとうございます！{現場|げんば}の{実態|じったい}に{即|そく}した{内容|ないよう}になるよう、{各部署|かくぶしょ}にヒアリングしました。",
                en: "Thank you! I interviewed each department so it would match on-the-ground reality.",
              },
              {
                speaker: "Sato-san",
                jp: "念のため、労務規定に照らして問題がないかも法務部に確認しておきましょう。",
                markup:
                  "{念|ねん}のため、{労務規定|ろうむきてい}に{照|て}らして{問題|もんだい}がないかも{法務部|ほうむぶ}に{確認|かくにん}しておきましょう。",
                en: "Just to be safe, let's also have Legal check whether there are any issues in light of labor regulations.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "そうだね。ルールに則って進めつつ、全社員の同意を前提として来月から導入しよう。",
                markup:
                  "そうだね。ルールに{則|のっと}って{進|すす}めつつ、{全社員|ぜんしゃいん}の{同意|どうい}を{前提|ぜんてい}として{来月|らいげつ}から{導入|どうにゅう}しよう。",
                en: "Good idea. Let's proceed in accordance with the rules and roll it out next month on the premise of full employee agreement.",
              },
            ],
            punchline: "Four N1 policy patterns in sixty seconds—Leo officially speaks fluent Tokyo Boardroom.",
          },
        ],
      },
      {
        id: "n1-191-nimatsuwaru",
        heading: "3. 〜にまつわる — Stories, Legends & Memories Surrounding X",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To add a touch of warmth and storytelling to this analytical lesson, meet **`Noun + にまつわる + Noun`**: **'associated with / surrounding / connected to X'**. Literally, `まつわる` means 'to coil or twine around like ivy'. You will see it constantly in culture articles, museum guides, and documentaries: `この神社にまつわる伝説` ('legends surrounding this shrine'), `名前にまつわるエピソード` ('an anecdote connected to a name'), and `お金にまつわるトラブル` ('troubles surrounding money').",
              "Notice that **`にまつわる`** almost always modifies **story/event nouns** like `話`, `伝説`, `エピソード`, `思い出`, `謎`, or `噂`—never dry technical specs. It is the ivy of stories that grows around a place, object, or topic.",
            ],
          },
          {
            type: "examples",
            title: "Stories coiled around a topic: 〜にまつわる",
            items: [
              {
                jp: "この古い橋には、江戸時代にまつわる不思議な伝説が残っている。",
                markup:
                  "この{古|ふる}い{橋|はし}には、{江戸時代|えどじだい}にまつわる{不思議|ふしぎ}な{伝説|でんせつ}が{残|のこ}っている。",
                en: "A mysterious legend connected to the Edo period still remains about this old bridge.",
                literal: "At this old bridge, a mysterious legend coiling around the Edo period remains.",
              },
              {
                jp: "番組では、視聴者から寄せられた「初恋にまつわる思い出」が紹介された。",
                markup:
                  "{番組|ばんぐみ}では、{視聴者|しちょうしゃ}から{寄|よ}せられた「{初恋|はつこい}にまつわる{思|おも}い{出|で}」が{紹介|しょうかい}された。",
                en: "On the show, 'memories surrounding first love' sent in by viewers were introduced.",
                literal: "On the program, memories coiling around first love sent from viewers were introduced.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜に則って for Adapting to Reality!",
            wrong: {
              jp: "現場の現実 に則って、スケジュールを柔軟に変えた。",
              markup:
                "{現場|げんば}の{現実|げんじつ} に{則|のっと}って、スケジュールを{柔軟|じゅうなん}に{変|か}えた。",
              literal: "Strictly obeying the rules of on-site reality, we flexibly changed the schedule.",
            },
            right: {
              jp: "現場の実態に即して、スケジュールを柔軟に変えた。",
              markup: "{現場|げんば}の{実態|じったい}に{即|そく}して、スケジュールを{柔軟|じゅうなん}に{変|か}えた。",
              en: "In keeping with on-site reality, we flexibly adjusted the schedule.",
            },
            explanation:
              "**`に則って`** (`則` = rule) is for **obeying laws, rules, or traditions**. **`に即して`** (`即` = close to) is for **matching reality, facts, or the times**!",
          },
          {
            type: "scene",
            title: "Legends of the Neighborhood Shrine",
            location: "Walking back from the office past a tiny shrine",
            lines: [
              {
                speaker: "Mika",
                jp: "ねえレオ、この神社にまつわる面白い伝説、知ってる？",
                markup: "ねえレオ、この{神社|じんじゃ}にまつわる{面白|おもしろ}い{伝説|でんせつ}、{知|し}ってる？",
                en: "Hey Leo, do you know the fun legend surrounding this shrine?",
              },
              {
                speaker: "Leo",
                jp: "えっ、知らない！どんな話なの？",
                markup: "えっ、{知|し}らない！どんな{話|はなし}なの？",
                en: "Whoa, I don't! What kind of story is it?",
              },
              {
                speaker: "Mika",
                jp: "昔、ここで迷子の猫を助けた商人が大成功したんだって。だから受験生もよくお参りするんだよ。",
                markup:
                  "{昔|むかし}、ここで{迷子|まいご}の{猫|ねこ}を{助|たす}けた{商人|しょうにん}が{大成功|だいせいこう}したんだって。だから{受験生|じゅけんせい}もよくお{参|まい}りするんだよ。",
                en: "Long ago, a merchant who rescued a lost cat here became wildly successful. That's why exam-takers often pray here too.",
              },
              {
                speaker: "Leo",
                jp: "なるほど！じゃあ伝統的な作法に則って、しっかりN1合格をお願いして帰ろう！",
                markup:
                  "なるほど！じゃあ{伝統的|でんとうてき}な{作法|さほう}に{則|のっと}って、しっかりN1{合格|ごうかく}をお{願|ねが}いして{帰|かえ}ろう！",
                en: "I see! Then let's follow proper traditional etiquette and pray hard for passing N1 before heading home!",
              },
            ],
            punchline: "Between Mochi and the shrine legend, Leo's N1 luck is officially cat-backed.",
          },
        ],
      },
      {
        id: "n1-191-comparison",
        heading: "4. Six Analytical Framing Tools Side by Side",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you read Japanese white papers, legal columns, or JLPT N1 essays, these six frames are the **structural skeleton** of the argument. **`〜を踏まえて`** builds on past data or feedback. **`〜を前提として`** states the baseline assumption required before starting.",
              "**`〜に即して`** matches real-world facts, **`〜に則って`** obeys formal rules or traditions, and **`〜に照らして`** holds something up against a standard to judge it. Finally, **`〜にまつわる`** gathers the stories and legends coiled around a topic. Keep the kanji clues in mind (`踏` = step on, `即` = close to reality, `則` = rule, `照` = shine light on), and you will never mix them up. On the JLPT N1 reading section, these six frames also act as signposts for paragraph structure: whenever you spot `を踏まえて` or `に照らして`, you know the author is about to transition from raw background evidence straight into their core judgment or recommendation. Likewise, when a business email opens with `前回の打ち合わせを踏まえて` ('taking our previous meeting into account') or `社内規定に則って` ('in accordance with company regulations'), you can immediately gauge both the formality level and the exact logical bridge between the premise and the action item. Notice how `を前提として` also shows up in conditional caveats—for example, 'this estimate is provided on the premise that specifications do not change' (`仕様変更がないことを前提として`). Training your eye to separate past evidence (`を踏まえて`), starting assumptions (`を前提として`), real-world alignment (`に即して`), formal compliance (`に則って`), and standard-based evaluation (`に照らして`) turns dense Japanese policy documents into crystal-clear logic. Even better, try listening for these exact phrases in Japanese news interviews and corporate press conferences: spokespeople almost always use `を踏まえて` before announcing a policy shift, `に則って` to reassure the public that every legal procedure was followed, and `に照らして` when explaining why a committee approved or rejected a high-profile proposal. Once those five analytical verbs click into place, formal Japanese stops feeling intimidating and starts reading like a clean architectural blueprint. And whenever you want to pivot from dry policy back to human storytelling, `〜にまつわる` gives you the exact bridge to share the legends, memories, and anecdotes that bring any topic to life.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Kanji Memory Map for N1 Framing",
            body: "• **Taking into account (past data)** → `〜を踏まえて`\n• **On the premise / assumption of** → `〜を前提として`\n• **Matching reality / the times** → `〜に即して`\n• **Strictly following rules / traditions** → `〜に則って`\n• **Judging in light of a standard** → `〜に照らして`\n• **Stories / legends surrounding X** → `〜にまつわる`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "を踏まえて",
        reading: "をふまえて",
        meaning: "taking X into account / based on X",
        note: "Builds on existing data, feedback, or experience.",
      },
      {
        word: "を前提として",
        reading: "をぜんていとして",
        meaning: "on the premise of / assuming X",
        note: "Sets a baseline assumption before a plan begins.",
      },
      {
        word: "に即して",
        reading: "にそくして",
        meaning: "in keeping with / matching (reality, facts, the times)",
        note: "Pairs with 現実, 実態, 時代, 事実.",
      },
      {
        word: "に則って",
        reading: "にのっとって",
        meaning: "in accordance with / following (laws, rules, traditions)",
        note: "Pairs with 法律, 規定, 基準, 作法.",
      },
      {
        word: "に照らして",
        reading: "にてらして",
        meaning: "in light of / checking against (a standard or precedent)",
        note: "Pairs with 判断する, 検討する, 確認する.",
      },
      {
        word: "にまつわる",
        reading: "にまつわる",
        meaning: "associated with / surrounding (stories, legends, memories)",
        note: "Modifies 話, 伝説, エピソード, 思い出, 噂.",
      },
      {
        word: "机上の空論",
        reading: "きじょうのくうろん",
        meaning: "armchair theory / impractical desk theory",
        note: "Classic N1 four-character idiom contrasted with 実態に即した.",
      },
      {
        word: "実態",
        reading: "じったい",
        meaning: "actual state / on-the-ground reality",
        note: "Top collocation for 〜に即して.",
      },
    ],
    miniChecks: [
      {
        id: "n1-191-check-1",
        prompt: "Fill in the blank: 現行の法律（　）判断すると、この契約には問題がある。",
        choices: ["に照らして", "にまつわる", "を前提として", "にかまけて"],
        answerIndex: 0,
        explanation:
          "**`に照らして`** means **'in light of / checking against'** and naturally pairs with judging (`判断する`).",
      },
      {
        id: "n1-191-check-2",
        prompt: "Fill in the blank: 地域の歴史（　）古い言い伝えを調べている。",
        choices: ["に則って", "にまつわる", "を踏まえて", "に即して"],
        answerIndex: 1,
        explanation:
          "**`にまつわる`** modifies story/legend nouns (`古い言い伝え`, 'old folklore surrounding the region's history').",
      },
      {
        id: "n1-191-check-3",
        prompt: "Which phrase best means 'grounded in on-the-ground reality'?",
        choices: ["実態に則した計画", "実態に即した計画", "実態にまつわる計画", "実態を前提とした伝説"],
        answerIndex: 1,
        explanation: "**`実態に即した`** (`即` = close to reality) means **'grounded in / matching actual reality'**.",
      },
      {
        id: "n1-191-check-4",
        prompt: "Fill in the blank: 昨年の反省点（　）、今年のイベント運営を改善した。",
        choices: ["を踏まえて", "にまつわる", "に則って", "をいいことに"],
        answerIndex: 0,
        explanation: "**`を踏まえて`** means **'taking (past lessons/data) into account'** (`昨年の反省点を踏まえて`).",
      },
    ],
    takeaway:
      "Frame formal arguments with surgical N1 precision: **`を踏まえて`** (taking past data into account), **`を前提として`** (baseline assumption), **`に即して`** (matching reality), **`に則って`** (following rules), **`に照らして`** (judging in light of standards), and **`にまつわる`** (stories surrounding a topic).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare に即して, に則って, and に照らして",
        reason: "See how subtle kanji choices shift the analytical meaning of formal Japanese sentences.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill N1 policy & legal vocabulary (実態・規定・判例)",
        reason: "Master the exact nouns that collocate with these six framing patterns.",
      },
    ],
  },

  "itaru-family-n1": {
    slug: "itaru-family-n1",
    hook: {
      setting:
        "A newly revived shopping street in Tokyo; a tiny indie bookstore has sparked a neighborhood renaissance",
      text: "One verb—**`至る`** (`いたる`, 'to reach / arrive at')—powers four of the most important grammar structures on the JLPT N1! Watch how a single indie bookstore **eventually led to** a neighborhood revival (`に至る`), covering everything **all the way down to** handmade bookmarks (`に至るまで`), how **even when it reached** a crisis (`に至っても`) they never quit, and **as for** the owner (`店主 に至っては`), he even brews tea for browsers. Pair that with pioneering **`に先駆けて`** and situational **`にあって`**, and you are reading N1 journalism like a pro.",
    },
    sections: [
      {
        id: "n1-192-niitaru-made",
        heading: "1. 〜に至る & 〜に至るまで — Leading To & All the Way Down To",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`至る`** (`いたる`) is the formal, elevated cousin of `着く` or `届く`—meaning 'to reach an ultimate point'. In **`Verb dict / Noun + に至る`** (often **`〜に至った`** or **`〜に至る経緯`**), it traces **a long process culminating in a major, often serious result**: `話し合いの末、合意に至った` ('After discussions, they reached an agreement') or `ついに閉店するに至った` ('It finally came to the point of closing down'). Notice the journalistic gravity: you use `に至る` for milestones, breakthroughs, or crises—never for casually walking to the convenience store.",
              "Add `まで` and you get **`Noun + に至るまで`** ('all the way down to / even including X'): `内装から手作りのしおりに至るまで、すべて店主のこだわりが詰まっている` ('From the interior all the way down to the handmade bookmarks, everything is packed with the owner's care'). It highlights **astonishing thoroughness or wide scope**, showing that something reaches even the smallest, most unexpected detail.",
            ],
          },
          {
            type: "examples",
            title: "Culmination (に至る) & thorough scope (に至るまで)",
            items: [
              {
                jp: "小さな独立系書店の挑戦が、やがて商店街全体の活性化に至る大きな動きを生んだ。",
                markup:
                  "{小|ちい}さな{独立系書店|どくりつけいしょてん}の{挑戦|ちょうせん}が、やがて{商店街全体|しょうてんがいぜんたい}の{活性化|かっせいか}に{至|いた}る{大|おお}きな{動|うご}きを{生|う}んだ。",
                en: "The challenge of a small indie bookstore eventually sparked a major movement leading to the revival of the entire shopping street.",
                literal:
                  "A small indie bookstore's challenge birthed a big movement reaching the revitalization of the whole shopping street.",
              },
              {
                jp: "この旅館は、料理の盛り付けから部屋の生け花に至るまで、細部への気配りが素晴らしい。",
                markup:
                  "この{旅館|りょかん}は、{料理|りょうり}の{盛|も}り{付|つ}けから{部屋|へや}の{生|い}け{花|ばな}に{至|いた}るまで、{細部|さいぶ}への{気配|きくば}りが{素晴|すば}らしい。",
                en: "At this ryokan, from the plating of the food all the way down to the flower arrangements in the rooms, the attention to detail is wonderful.",
                literal:
                  "This ryokan, from food plating reaching down to room ikebana, attention to detail is wonderful.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-192-niitattemo-niitattewa",
        heading: "2. 〜に至っても & 〜に至っては — 'Even at This Stage' vs. 'Singling Out an Extreme'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now watch how changing a single particle on `至る` completely transforms the meaning—a classic JLPT N1 favorite!",
              "**`Noun + に至っても`** (`にいたっても`, often **`今に至っても`** or **`この段階に至っても`**) means **'even after reaching this late stage / even now, (still...)'**. It emphasizes **stubborn persistence or unchanged reality** despite how far things have progressed: `締め切り直前に至っても、計画はまだ決まっていない` ('Even having reached right before the deadline, the plan still isn't decided!').",
              "**`Noun + に至っては`** (`にいたっては`) means **'and when it comes to X (the most extreme example of all)...'**. It zooms in on **one standout, extreme case**—usually shocking, hilarious, or exasperating—to cap off a list: `みんな疲れていたが、ダイキに至っては立ったまま寝ていた` ('Everyone was exhausted, and as for Daiki, he was literally sleeping standing up!'). Notice the dramatic spotlight: `に至っては` always points to the most extreme member of the group.",
            ],
          },
          {
            type: "examples",
            title: "Stubborn persistence (に至っても) vs. extreme spotlight (に至っては)",
            items: [
              {
                jp: "十年以上たった今に至っても、あの日の感動は色あせていない。",
                markup:
                  "{十年以上|じゅうねんいじょう}たった{今|いま}に{至|いた}っても、あの{日|ひ}の{感動|かんどう}は{色|いろ}あせていない。",
                en: "Even now, more than ten years later, the emotion of that day has not faded.",
                literal: "Even reaching now after ten-plus years passed, that day's emotion has not faded.",
              },
              {
                jp: "この店はどれも美味しいが、季節限定のタルトに至っては開店十分で売り切れる。",
                markup:
                  "この{店|みせ}はどれも{美味|おい}しいが、{季節限定|きせつげんてい}のタルトに{至|いた}っては{開店十分|かいてんじゅっぷん}で{売|う}り{切|き}れる。",
                en: "Everything at this shop is delicious, and when it comes to the seasonal tart, it sells out within ten minutes of opening.",
                literal:
                  "Everything here is tasty, and reaching the seasonal tart, it sells out in 10 minutes of opening.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Indie Bookstore Revival",
            location: "Komorebi Books on the shopping street, Sunday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "わあ、素敵な本屋さんだね！棚の並べ方から手作りのしおりに至るまで、すごくおしゃれ！",
                markup:
                  "わあ、{素敵|すてき}な{本屋|ほんや}さんだね！{棚|たな}の{並|なら}べ{方|かた}から{手作|てづく}りのしおりに{至|いた}るまで、すごくおしゃれ！",
                en: "Whoa, what a lovely bookstore! From how the shelves are arranged all the way down to the handmade bookmarks, it's so stylish!",
              },
              {
                speaker: "Mika",
                jp: "実はここ、市内の他の店に先駆けて読書カフェを併設したんだって。",
                markup:
                  "{実|じつ}はここ、{市内|しない}の{他|ほか}の{店|みせ}に{先駆|さきが}けて{読書|どくしょ}カフェを{併設|へいせつ}したんだって。",
                en: "Actually, I heard this place opened an attached reading café ahead of every other shop in the city.",
              },
              {
                speaker: "Leo",
                jp: "すごい先見の明だね。奥のコーナーに至っては、畳の上で本が読めるようになってるよ！",
                markup:
                  "すごい{先見|せんけん}の{明|めい}だね。{奥|おく}のコーナーに{至|いた}っては、{畳|たたみ}の{上|うえ}で{本|ほん}が{読|よ}めるようになってるよ！",
                en: "What amazing foresight! And when it comes to the back corner, you can literally read on tatami mats!",
              },
              {
                speaker: "Mika",
                jp: "厳しい不況にあって、こうやって街を元気にするお店って本当にかっこいいよね。",
                markup:
                  "{厳|きび}しい{不況|ふきょう}にあって、こうやって{街|まち}を{元気|げんき}にするお{店|みせ}って{本当|ほんとう}にかっこいいよね。",
                en: "In the midst of a tough downturn, a shop that energizes the neighborhood like this is seriously cool.",
              },
            ],
            punchline: "Leo came for one N1 grammar book and left with three novels and a handmade bookmark.",
          },
        ],
      },
      {
        id: "n1-192-nisakigakete-niatte",
        heading: "3. 〜に先駆けて & 〜にあって — Pioneering Ahead & Standing in a Special Situation",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Round out this journalistic powerhouse lesson with two crisp N1 companions:",
              "**`Noun + に先駆けて`** (`にさきがけて`, also **`に先駆け`**) means **'ahead of / pioneering before / prior to X'**. Literally, `先駆ける` means 'to gallop ahead at the front of the pack'. It is used in two ways: **beating competitors to a breakthrough** (`他社に先駆けて新技術を開発した`, 'developed the new technology ahead of rival companies') or **launching a prelude event before a main event** (`正式オープンに先駆けて、プレオープンを行う`, 'hold a soft opening ahead of the grand opening').",
              "**`Noun + にあって`** (`にあって`, also **`にあっても`**) is the formal, dignified equivalent of `〜において / 〜の中で`, used specifically for **standing inside a special era, crisis, or role**: `困難な状況にあっても希望を失わない` ('not losing hope even amid difficult circumstances') or `リーダーの立場にあって、冷静な判断が求められる` ('being in the position of a leader, calm judgment is required').",
            ],
          },
          {
            type: "examples",
            title: "Pioneering ahead (に先駆けて) & standing amid a situation (にあって)",
            items: [
              {
                jp: "当社は業界他社に先駆けて、再生可能エネルギーの導入を進めた。",
                markup:
                  "{当社|とうしゃ}は{業界他社|ぎょうかいたしゃ}に{先駆|さきが}けて、{再生可能|さいせいかのう}エネルギーの{導入|どうにゅう}を{進|すす}めた。",
                en: "Ahead of other companies in the industry, our firm pushed forward the adoption of renewable energy.",
                literal:
                  "Our company, galloping ahead of industry rivals, advanced the introduction of renewable energy.",
              },
              {
                jp: "急速に変化する現代社会にあって、学び続ける姿勢がこれまで以上に重要だ。",
                markup:
                  "{急速|きゅうそく}に{変化|へんか}する{現代社会|げんだいしゃかい}にあって、{学|まな}び{続|つづ}ける{姿勢|しせい}がこれまで{以上|いじょう}に{重要|じゅうよう}だ。",
                en: "In today's rapidly changing society, a mindset of continuous learning is more important than ever.",
                literal:
                  "Standing within rapidly changing modern society, the attitude of continuing to learn is more important than before.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up 〜に至るまで and 〜に至っては!",
            wrong: {
              jp: "この映画は音楽から衣装に至っては、すべて完璧だった。",
              markup:
                "この{映画|えいが}は{音楽|おんがく}から{衣装|いしょう}に{至|いた}っては、すべて{完璧|かんぺき}だった。",
              literal: "This movie, from music as-for-extreme-costumes, everything was perfect.",
            },
            right: {
              jp: "この映画は音楽から衣装に至るまで、すべて完璧だった。",
              markup: "この映画は{音楽|おんがく}から{衣装|いしょう}に{至|いた}るまで、すべて{完璧|かんぺき}だった。",
              en: "This movie was perfect in every way, from the music all the way down to the costumes.",
            },
            explanation:
              "Use **`A から B に至るまで`** for **wide scope / thoroughness** ('from A all the way to B'). Use **`B に至っては`** to **single out one extreme standout example**!",
          },
          {
            type: "scene",
            title: "Ahead of the Exam Crowd",
            location: "Kenji-san's café, Sunday evening",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "レオ君、本番に先駆けて新しい単語帳まで作ったのかい？",
                markup:
                  "レオ{君|くん}、{本番|ほんばん}に{先駆|さきが}けて{新|あたら}しい{単語帳|たんごちょう}まで{作|つく}ったのかい？",
                en: "Leo, you even made a new vocab notebook ahead of the real exam?",
              },
              {
                speaker: "Leo",
                jp: "はい！基本文法から細かい慣用句に至るまで、苦手なところだけまとめました。",
                markup:
                  "はい！{基本文法|きほんぶんぽう}から{細|こま}かい{慣用句|かんようく}に{至|いた}るまで、{苦手|にがて}なところだけまとめました。",
                en: "Yes! From basic grammar all the way down to tricky idioms, I compiled just my weak spots.",
              },
              {
                speaker: "Mika",
                jp: "すごい気合だね。去年なんて、試験前日に至ってもまだ過去問を開いてなかったのに。",
                markup:
                  "すごい{気合|きあい}だね。{去年|きょねん}なんて、{試験前日|しけんぜんじつ}に{至|いた}ってもまだ{過去問|かこもん}を{開|ひら}いてなかったのに。",
                en: "What dedication! Last year, even on the day before the test, you hadn't opened a single past exam yet.",
              },
            ],
            punchline: "From procrastinator to pioneer—Leo's N1 character arc is complete.",
          },
        ],
      },
      {
        id: "n1-192-comparison",
        heading: "4. Mastering the Entire 至る Family & Companions",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Because the **`至る`** family shares the same kanji stem, JLPT N1 loves to test all four forms in a single question. Look at the **ending particle** to decode each one instantly:\n• **`に至る`** traces a process culminating in a major outcome.\n• **`に至るまで`** sweeps across a wide range all the way down to tiny details.\n• **`に至っても`** marks stubborn persistence even at a late stage.\n• And **`に至っては`** puts a spotlight on one extreme standout case.",
              "Add **`に先駆けて`** ('pioneering ahead of others / prior to a launch') and **`にあって`** ('standing amid a special era, crisis, or role'), and you have six of the most frequently tested formal expressions in JLPT N1 reading and grammar. Whenever you read a Japanese newspaper feature about a startup, a cultural revival, or a historic turning point, watch how naturally writers weave `に先駆けて`, `にあって`, and the `至る` family together to trace a story from its earliest spark all the way to its most unforgettable detail. A great way to practice is to read the opening paragraph of any NHK news feature and underline every `に〜て` connector: you will be amazed how often these exact six structures carry the entire narrative arc of formal Japanese journalism. Notice especially how `に至っては` always signals a sudden zoom-in to the most dramatic or extreme example in the paragraph, while `に至るまで` sweeps outward to emphasize total, head-to-toe thoroughness—mastering that contrast alone unlocks dozens of classic JLPT N1 reading and grammar questions effortlessly.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The 至る Family + Companions Cheat Sheet",
            body: "• **Culminating in / leading to** → `〜に至る / に至った`\n• **All the way down to (scope)** → `〜に至るまで`\n• **Even at this late stage** → `〜に至っても`\n• **Singling out an extreme case** → `〜に至っては`\n• **Pioneering ahead of / prior to** → `〜に先駆けて`\n• **Amid a special era / crisis / role** → `〜にあって`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "に至る",
        reading: "にいたる",
        meaning: "to lead to / culminate in / reach the point of",
        note: "Formal; traces a process to a major outcome (合意に至る).",
      },
      {
        word: "に至るまで",
        reading: "にいたるまで",
        meaning: "all the way down to / even including",
        note: "Often paired with から: A から B に至るまで.",
      },
      {
        word: "に至っても",
        reading: "にいたっても",
        meaning: "even after reaching (this stage) / even now",
        note: "Highlights stubborn persistence (今に至っても).",
      },
      {
        word: "に至っては",
        reading: "にいたっては",
        meaning: "and when it comes to X (the most extreme example)",
        note: "Spotlights one standout or shocking case.",
      },
      {
        word: "に先駆けて",
        reading: "にさきがけて",
        meaning: "ahead of / pioneering before / prior to",
        note: "Pairs with 他社, 世界, 正式オープン.",
      },
      {
        word: "にあって",
        reading: "にあって",
        meaning: "amid / in the midst of (a special era, crisis, or role)",
        note: "Formal counterpart of において / の中で.",
      },
      {
        word: "活性化",
        reading: "かっせいか",
        meaning: "revitalization / energization",
        note: "Frequent news N1 noun (商店街の活性化).",
      },
      {
        word: "先見の明",
        reading: "せんけんのめい",
        meaning: "foresight / vision",
        note: "Classic N1 idiom for someone who acts に先駆けて.",
      },
    ],
    miniChecks: [
      {
        id: "n1-192-check-1",
        prompt: "Fill in the blank: 彼は企画からデザインの細部（　）、すべて一人で手がけた。",
        choices: ["に至っては", "に至るまで", "に至っても", "に先駆けて"],
        answerIndex: 1,
        explanation:
          "**`A から B に至るまで`** expresses **thorough scope** ('from planning all the way down to the design details').",
      },
      {
        id: "n1-192-check-2",
        prompt: "Fill in the blank: 家族全員が風邪をひき、弟（　）四十度の高熱を出した。",
        choices: ["に至るまで", "に至っては", "に先駆けて", "にあって"],
        answerIndex: 1,
        explanation:
          "**`に至っては`** singles out the **most extreme standout case** (`弟に至っては四十度の高熱を出した`).",
      },
      {
        id: "n1-192-check-3",
        prompt: "Fill in the blank: この都市は全国（　）、新しい環境政策を導入した。",
        choices: ["に先駆けて", "に至っても", "に至っては", "を踏まえて"],
        answerIndex: 0,
        explanation: "**`全国に先駆けて`** means **'ahead of the rest of the country / pioneering nationwide'**.",
      },
      {
        id: "n1-192-check-4",
        prompt: "Fill in the blank: 厳しい経済状況（　）、その企業は黒字を維持し続けている。",
        choices: ["に至っては", "にあって", "に先駆けて", "に至るまで"],
        answerIndex: 1,
        explanation:
          "**`厳しい経済状況にあって`** means **'in the midst of tough economic conditions'**—formal situational framing.",
      },
    ],
    takeaway:
      "Own the entire **`至る`** family and its newsroom companions: **`に至る`** (culmination), **`に至るまで`** (wide scope), **`に至っても`** (still even now), **`に至っては`** (extreme spotlight), **`に先駆けて`** (pioneering ahead), and **`にあって`** (standing amid a special situation).",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Drill all four 至る structures in news articles",
        reason: "Practice telling に至る, に至るまで, に至っても, and に至っては apart at a glance.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Review N1 journalism vocabulary (活性化・先見の明・併設)",
        reason: "Reinforce the formal nouns that appear alongside に先駆けて and にあって.",
      },
    ],
  },
};
