/**
 * JLPT N1 — Batch 8 (Lessons 185–188)
 *
 * 185. point-of-no-return-tarasaigo — たら最後・たが最後・ばそれまでだ・さもないと・ても知らない・たら〜たで・たら〜ところだ
 * 186. thresholds-tonaruto-toareba  — となると・となれば・とあれば・にかかっては・にかかれば・にかかっている
 * 187. depending-on-ikan-n1         — いかんだ・いかんでは・いかんによっては・いかんにかかわらず・によらず・ようによっては
 * 188. formal-cause-yueni-toatte    — ゆえに・とあって・こととて・ばこそ・もので
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "point-of-no-return-tarasaigo": {
    slug: "point-of-no-return-tarasaigo",
    hook: {
      setting: "Thursday 4:50 PM at the office; Leo is hovering over the 'Send All' button with a secret birthday plan",
      text: "Some mistakes can be undone with a polite email. Others cross a point of no return. Tell the office chatterbox a secret, and it is game over (`話したが最後`). Lose the client's trust once, and everything you built is finished (`失えばそれまでだ`). Back up that spreadsheet right now—otherwise (`さもないと`), don't blame me (`ても知らない`)! And if Mika hadn't grabbed Leo's mouse at the last second, he would have emailed the birthday surprise to Buchō himself (`たら〜ところだった`).",
    },
    sections: [
      {
        id: "n1-185-tarasaigo-soremadeda",
        heading: "1. 〜たら最後 / たが最後 & 〜ばそれまでだ — Points of No Return",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When Japanese wants to warn you that **once action A happens, an unstoppable, disastrous chain of events is guaranteed**, N1 reaches for **`〜たら最後`** (`たらさいご`) or its slightly more dramatic twin **`〜たが最後`** (`たがさいご`). Literally, `最後` means 'the end', so `話したら最後` means 'once you tell them, that's the end of it—there's no going back!' Notice that clause B is almost always **bad, irreversible, or out of control**: the secret spreads everywhere, the video game eats your entire weekend, or the cat refuses to leave your laptop.",
              "Right beside it sits **`〜ばそれまでだ`** (also **`〜たらそれまでだ`**). Here, `それまでだ` means 'that's all / that's the end of the road'. While **`〜たら最後`** focuses on an **unstoppable negative chain reaction** that starts after A, **`〜ばそれまでだ`** emphasizes that **all prior effort, value, or hope becomes instantly meaningless** if A occurs: `どんなに準備しても、当日寝坊したらそれまでだ` ('no matter how much you prepare, if you oversleep on the day, it's all over!').",
              "Both patterns are favorites on JLPT N1 because they pack huge emotional punch into just a few syllables. Think of `たら最後` as 'once you push that button, the avalanche begins', and `ばそれまでだ` as 'if that happens, everything else goes down the drain.'",
            ],
          },
          {
            type: "examples",
            title: "Crossing the point of no return",
            items: [
              {
                jp: "あの人に秘密を話したが最後、翌日には会社中に広まってしまう。",
                markup:
                  "あの{人|ひと}に{秘密|ひみつ}を{話|はな}したが{最後|さいご}、{翌日|よくじつ}には{会社中|かいしゃじゅう}に{広|ひろ}まってしまう。",
                en: "Once you tell that person a secret, it's game over—by the next day it'll have spread across the whole company.",
                literal:
                  "Having told a secret to that person is the end; by next day it spreads throughout the company.",
              },
              {
                jp: "どんなに素晴らしい計画でも、実行されなければそれまでだ。",
                markup: "どんなに{素晴|すば}らしい{計画|けいかく}でも、{実行|じっこう}されなければそれまでだ。",
                en: "No matter how brilliant a plan is, if it isn't executed, it's all for nothing.",
                literal: "Even a wonderful plan, if not executed, it ends right there.",
              },
              {
                jp: "このゲームは一度始めたら最後、朝までやめられなくなる。",
                markup: "このゲームは{一度|いちど}{始|はじ}めたら{最後|さいご}、{朝|あさ}までやめられなくなる。",
                en: "Once you start this game, there's no turning back—you won't be able to stop until morning.",
                literal: "This game, once started is the end; you become unable to quit until morning.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-185-samonaito-temoshiranai",
        heading: "2. さもないと & 〜ても知らない — Stern Warnings & 'Don't Blame Me!'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you need a crisp, emphatic **'otherwise / or else'** in formal writing, speeches, or stern warnings, N1 uses **`さもないと`** (or its literary sibling `さもなければ`). It connects a command, advice, or urgent requirement in sentence A with the unpleasant consequence in sentence B: `今すぐバックアップを取りなさい。さもないとデータが消えるよ` ('Back it up right now. Otherwise, your data will vanish!'). Compared to everyday `そうしないと`, **`さもないと`** carries sharper urgency and tension.",
              "And when someone refuses to listen to your perfectly reasonable warning, you wash your hands of the outcome with **`〜ても知らない(よ)`** (`てもしらない`, literally 'even if X happens, I don't know!'). In natural English, it means **'don't come crying to me if X happens! / don't blame me when X goes wrong!'** It is spoken, lively, and slightly exasperated—classic parent, friend, or exasperated coworker energy.",
            ],
          },
          {
            type: "examples",
            title: "Stern warnings & washing your hands of the mess",
            items: [
              {
                jp: "締め切りまでに提出してください。さもないと審査の対象外になります。",
                markup:
                  "{締|し}め{切|き}りまでに{提出|ていしゅつ}してください。さもないと{審査|しんさ}の{対象外|たいしょうがい}になります。",
                en: "Please submit it by the deadline. Otherwise, it will be excluded from consideration.",
                literal: "Please submit by deadline. If not so, it becomes outside the scope of screening.",
              },
              {
                jp: "そんなに薄着で出かけたら、風邪をひいても知らないよ。",
                markup: "そんなに{薄着|うすぎ}で{出|で}かけたら、{風邪|かぜ}をひいても{知|し}らないよ。",
                en: "If you go out dressed that lightly, don't blame me when you catch a cold!",
                literal: "If you go out in such light clothes, even if you catch a cold I don't know!",
              },
            ],
          },
          {
            type: "scene",
            title: "The Birthday Surprise Almost-Disaster",
            location: "Leo's desk, 4:52 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "ちょっと待ってレオ！そのメールの宛先、高橋部長も入ってない！？",
                markup:
                  "ちょっと{待|ま}ってレオ！そのメールの{宛先|あてさき}、{高橋部長|たかはしぶちょう}も{入|はい}ってない！？",
                en: "Hold on, Leo! Isn't Buchō Takahashi in the recipients list of that email?!",
              },
              {
                speaker: "Leo",
                jp: "うわっ！全員返信になってた！ミカが止めてくれなかったら、サプライズが台無しになるところだった！",
                markup:
                  "うわっ！{全員返信|ぜんいんへんしん}になってた！ミカが{止|と}めてくれなかったら、サプライズが{台無|だいな}しになるところだった！",
                en: "Whoa! It was set to Reply All! If you hadn't stopped me, the surprise would have been ruined!",
              },
              {
                speaker: "Mika",
                jp: "本当に危なかったね。部長に見られたら最後、一か月の準備が水の泡だよ。",
                markup:
                  "{本当|ほんとう}に{危|あぶ}なかったね。{部長|ぶちょう}に{見|み}られたら{最後|さいご}、{一|いっ}か{月|げつ}の{準備|じゅんび}が{水|みず}の{泡|あわ}だよ。",
                en: "That was seriously close. Once Buchō sees it, it's over—a whole month of prep down the drain.",
              },
              {
                speaker: "Leo",
                jp: "ちゃんと宛先を確認しないとね。さもないと、次は本当にクビになっても知らないって言われそう……",
                markup:
                  "ちゃんと{宛先|あてさき}を{確認|かくにん}しないとね。さもないと、{次|つぎ}は{本当|ほんとう}にクビになっても{知|し}らないって{言|い}われそう……",
                en: "I really need to check the recipients. Otherwise, next time you'll tell me 'don't blame me if you get fired!'...",
              },
            ],
            punchline: "Mika's reflexes saved both a birthday party and Leo's career.",
          },
        ],
      },
      {
        id: "n1-185-tara-tade-tokoroda",
        heading: "3. 〜たら〜たで & Counterfactual 〜たら〜ところだった",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To round out our N1 conditional toolkit, meet two subtle, ultra-natural `たら` patterns that textbooks rarely explain together:",
              "First, **`〜たら〜たで`** (`Verb たら + same Verb た + で`) means **'if X happens, well, that brings its own set of issues/realities too'**. Picture someone complaining about their job, then adding: `仕事が忙しすぎても困るが、暇になったらなったで不安になる` ('Being too busy is tough, yet if it *does* get slow, well, *that* makes me anxious too!'). It captures that wry, human truth that every option has a catch—or, occasionally, a silver lining.",
              "Second, **`〜たら〜ところだった`** (also **`〜ば〜ところだった`**) is Japanese's classic **counterfactual 'would have been (thank goodness it didn't!)'**. Attach `ところだった` to a **Verb dictionary form** (`遅刻するところだった`, 'I would have been late'; `大怪我をするところだった`, 'I would have been badly injured'). It always expresses relief—or a shudder—at a narrow escape from a bad outcome that *almost* happened.",
            ],
          },
          {
            type: "examples",
            title: "Every coin has two sides & narrow escapes",
            items: [
              {
                jp: "一人暮らしに憧れていたが、実際に始めてみたらみたで、家事が想像以上に大変だった。",
                markup:
                  "{一人暮|ひとりぐ}らしに{憧|あこが}れていたが、{実際|じっさい}に{始|はじ}めてみたらみたで、{家事|かじ}が{想像以上|そうぞういじょう}に{大変|たいへん}だった。",
                en: "I had dreamed of living alone, yet once I actually started, well, the housework turned out to be way harder than I imagined.",
                literal:
                  "I longed for living alone, but trying starting it, in having started it, chores were harder than imagined.",
              },
              {
                jp: "あと五分出発が遅れていたら、最終電車に乗り遅れるところだった。",
                markup:
                  "あと{五分|ごふん}{出発|しゅっぱつ}が{遅|おく}れていたら、{最終電車|さいしゅうでんしゃ}に{乗|の}り{遅|おく}れるところだった。",
                en: "If we had left five minutes later, we would have missed the last train.",
                literal: "If departure had been delayed five more minutes, it was the point of missing the last train.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜たら最後 for Happy, Desirable Outcomes!",
            wrong: {
              jp: "この試験に合格したら最後、みんなでお祝いしよう！",
              markup: "この{試験|しけん}に{合格|ごうかく}したら{最後|さいご}、みんなでお{祝|いわ}いしよう！",
              literal: "Once you pass this exam, it's doomed—let's celebrate!",
            },
            right: {
              jp: "この試験に合格したら、みんなでお祝いしよう！",
              markup: "この{試験|しけん}に{合格|ごうかく}したら、みんなでお{祝|いわ}いしよう！",
              en: "Once you pass this exam, let's all celebrate!",
            },
            explanation:
              "**`〜たら最後 / 〜たが最後`** is strictly for **undesirable, unstoppable negative consequences**—never for happy plans or celebrations!",
          },
          {
            type: "scene",
            title: "The Endless Vacation Dilemma",
            location: "Kenji-san's café, Friday evening",
            lines: [
              {
                speaker: "Leo",
                jp: "あー、一か月くらい休みが欲しいなあ。毎日勉強と仕事でヘトヘトですよ。",
                markup:
                  "あー、{一|いっ}か{月|げつ}くらい{休|やす}みが{欲|ほ}しいなあ。{毎日|まいにち}{勉強|べんきょう}と{仕事|しごと}でヘトヘトですよ。",
                en: "Ahh, I want like a whole month off. I'm wiped out from studying and working every day.",
              },
              {
                speaker: "Kenji-san",
                jp: "ははは、でも実際に一か月休みをもらったらもらったで、三日目には退屈すると思うよ。",
                markup:
                  "ははは、でも{実際|じっさい}に{一|いっ}か{月|げつ}{休|やす}みをもらったらもらったで、{三日目|みっかめ}には{退屈|たいくつ}すると{思|おも}うよ。",
                en: "Hahaha, but if you actually got a month off, well, I bet you'd be bored by day three.",
              },
              {
                speaker: "Mika",
                jp: "しかもレオの場合、ゲームを始めたら最後、一か月が一瞬で消えるでしょ。",
                markup:
                  "しかもレオの{場合|ばあい}、ゲームを{始|はじ}めたら{最後|さいご}、{一|いっ}か{月|げつ}が{一瞬|いっしゅん}で{消|き}えるでしょ。",
                en: "Plus in Leo's case, once he starts a video game, it's over—the whole month will vanish in a flash.",
              },
              {
                speaker: "Leo",
                jp: "うっ……否定できないのが悔しいです。",
                markup: "うっ……{否定|ひてい}できないのが{悔|くや}しいです。",
                en: "Ugh... It hurts that I can't even deny it.",
              },
            ],
            punchline: "Kenji-san knows human psychology; Mika knows Leo's Steam library.",
          },
        ],
      },
      {
        id: "n1-185-summary-map",
        heading: "4. Keeping All Six N1 Conditionals Distinct",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you see a conditional blank on the JLPT N1, check the **emotional color of the second clause** first. If clause B describes an **unstoppable disaster** triggered by A, choose **`〜たら最後 / たが最後`**. If clause B declares that **all prior effort becomes pointless**, choose **`〜ばそれまでだ / たらそれまでだ`**.",
              "If sentence A is an **urgent instruction** followed by 'or else', choose **`さもないと`**. If the speaker is saying **'don't blame me if you ignore my advice'**, choose **`〜ても知らない`**. If the speaker repeats the verb to say **'even if X happens, that brings its own reality'** choose **`〜たら〜たで`**. And if the speaker is sighing in relief at **a bad outcome that almost happened**, choose **`〜たら〜ところだった`**.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "N1 Point-of-No-Return Cheat Sheet",
            body: "• **Unstoppable bad chain reaction** → `〜たら最後 / たが最後`\n• **All effort becomes meaningless** → `〜ばそれまでだ / たらそれまでだ`\n• **Formal 'otherwise / or else'** → `さもないと`\n• **'Don't blame me if...'** → `〜ても知らない`\n• **'If X happens, well, that has its own catch'** → `〜たら〜たで`\n• **Narrow escape ('would have...')** → `〜たら〜ところだった`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "たら最後",
        reading: "たらさいご",
        meaning: "once X happens, it's all over (unstoppable bad result)",
        note: "Also たが最後; strictly negative/irreversible outcome.",
      },
      {
        word: "ばそれまでだ",
        reading: "ばそれまでだ",
        meaning: "if X happens, that's the end of it / all for nothing",
        note: "Also たらそれまでだ; emphasizes wasted effort or finality.",
      },
      {
        word: "さもないと",
        reading: "さもないと",
        meaning: "otherwise / or else (stern warning)",
        note: "Formal/urgent counterpart of そうしないと.",
      },
      {
        word: "ても知らない",
        reading: "てもしらない",
        meaning: "don't blame me if... / I won't take responsibility",
        note: "Spoken warning when someone ignores advice.",
      },
      {
        word: "たら〜たで",
        reading: "たら〜たで",
        meaning: "if X happens, well, that brings its own issues/reality",
        note: "Repeats the same verb: 行ったら行ったで, 暇になったらなったで.",
      },
      {
        word: "たら〜ところだった",
        reading: "たら〜ところだった",
        meaning: "if X had happened, Y would have happened (narrow escape)",
        note: "Verb dict + ところだった; expresses relief at avoiding disaster.",
      },
      {
        word: "台無し",
        reading: "だいなし",
        meaning: "ruined / spoiled completely",
        note: "Frequent partner of たら最後 and たら〜ところだった.",
      },
      {
        word: "水の泡",
        reading: "みずのあわ",
        meaning: "coming to nothing / down the drain",
        note: "Idiom literally meaning 'bubbles on water'; classic with ばそれまでだ.",
      },
    ],
    miniChecks: [
      {
        id: "n1-185-check-1",
        prompt: "Fill in the blank: 彼にお金を貸した（　）、二度と返ってこないよ。",
        choices: ["が最後", "ところだった", "かたわら", "を機に"],
        answerIndex: 0,
        explanation:
          "**`〜たが最後`** (or `〜たら最後`) expresses a **point of no return** leading to an inevitable bad outcome ('once you lend him money, you'll never see it again').",
      },
      {
        id: "n1-185-check-2",
        prompt: "Fill in the blank: どんなに才能があっても、努力をやめてしまえば（　）。",
        choices: ["それまでだ", "さもないと", "ところだった", "ても知らない"],
        answerIndex: 0,
        explanation: "**`〜ばそれまでだ`** means **'if X happens, that's the end of it / all for nothing'**.",
      },
      {
        id: "n1-185-check-3",
        prompt: "Which sentence correctly uses counterfactual 〜たら〜ところだった?",
        choices: [
          "明日晴れたら、公園へ行くところだった。",
          "君が教えてくれなかったら、大失敗するところだった。",
          "毎日勉強したら、合格するところだった。",
          "ドアを開けたら、猫が寝ているところだった。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜たら〜ところだった`** expresses a **narrow escape from a bad outcome that would have happened** (`大失敗するところだった`).",
      },
      {
        id: "n1-185-check-4",
        prompt: "What does 「そんなに夜更かしして、明日寝坊しても知らないよ」 mean?",
        choices: [
          "I don't know what time you will wake up tomorrow.",
          "Don't blame me if you oversleep tomorrow after staying up so late!",
          "Even if you oversleep tomorrow, nobody will notice.",
          "You should stay up late so you don't oversleep.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ても知らない(よ)`** is a lively spoken warning meaning **'don't blame me / don't come crying to me if...'**.",
      },
    ],
    takeaway:
      "Master N1's highest-stakes conditionals: **`たら最後 / たが最後`** for unstoppable disasters, **`ばそれまでだ`** for effort going to waste, **`さもないと`** and **`ても知らない`** for sharp warnings, **`たら〜たで`** for double-edged realities, and **`たら〜ところだった`** for narrow escapes.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare たら最後, ばそれまでだ, and たら〜ところだった",
        reason: "See how N1 conditionals signal finality, warnings, and narrow escapes in real text.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 idioms like 水の泡 and 台無し",
        reason: "Pair these classic idioms with point-of-no-return grammar for natural expression.",
      },
    ],
  },

  "thresholds-tonaruto-toareba": {
    slug: "thresholds-tonaruto-toareba",
    hook: {
      setting:
        "Monday morning in the office; Buchō announces a free business trip to Hokkaido, and suddenly everyone has a passport ready",
      text: "Ordinarily, nobody volunteers for extra weekend work. Yet **when it comes to** a free trip to Hokkaido (`となると`), every hand shoots up! **If it's for** Kenji-san's café (`とあれば`), Leo will gladly wake up at 5 a.m. And **in Kenji-san's hands** (`健司さんにかかれば`), even cheap supermarket beans taste like a five-star pour-over—because everything **hinges on** the roast (`焙煎にかかっている`). Let's master N1's four high-stakes threshold patterns.",
    },
    sections: [
      {
        id: "n1-186-tonaruto-toareba",
        heading: "1. 〜となると / となれば & 〜とあれば — 'When It Comes To' & 'If It's For That'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday Japanese, `〜なら` handles ordinary 'if'. At JLPT N1, when a situation crosses a **serious, special, or game-changing threshold** that completely alters how people think or act, you upgrade to **`〜となると`** (or **`〜となれば`**) and **`〜とあれば`**.",
              "**`〜となると / となれば`** means **'when it comes to X / if it actually reaches the stage of X'**. Attach it to **Verb/Adjective plain form** or **Noun** (`引っ越しとなると`, 'when it comes to actually moving'; `プロになるとなれば`, 'if it's a matter of going pro'). It signals that the stakes just jumped: 'Normally I don't mind, *but when it comes to money*, everyone gets serious.'",
              "**`〜とあれば`** goes one step further into **wholehearted willingness or special effort**: **'if it is for the sake of X / if X is the reason, then naturally (I'll do anything / no effort is spared)'**. For example: `子どものためとあれば、親はどんな苦労もいとわない` ('If it's for their child, a parent will spare no hardship') or `無料とあれば、行列に並ぶ人も多い` ('If it's free, plenty of people will gladly line up').",
            ],
          },
          {
            type: "examples",
            title: "Raising the stakes: 〜となると & 〜とあれば",
            items: [
              {
                jp: "普段はのんびりしている彼も、仕事となると人が変わったように真剣になる。",
                markup:
                  "{普段|ふだん}はのんびりしている{彼|かれ}も、{仕事|しごと}となると{人|ひと}が{変|か}わったように{真剣|しんけん}になる。",
                en: "Even he, who is usually laid-back, becomes like a completely different person when it comes to work.",
                literal:
                  "Even he who is normally relaxed, when it becomes work, becomes serious as if a different person.",
              },
              {
                jp: "北海道出張がタダとあれば、普段は遠慮する社員まで次々と手を挙げた。",
                markup:
                  "{北海道出張|ほっかいどうしゅっちょう}がタダとあれば、{普段|ふだん}は{遠慮|えんりょ}する{社員|しゃいん}まで{次々|つぎつぎ}と{手|て}を{挙|あ}げた。",
                en: "When it's a free trip to Hokkaido, even employees who usually hold back raised their hands one after another.",
                literal:
                  "If it is that a Hokkaido business trip is free, even shy employees raised hands one after another.",
              },
              {
                jp: "大切な友人の頼みとあれば、断るわけにはいかない。",
                markup: "{大切|たいせつ}な{友人|ゆうじん}の{頼|たの}みとあれば、{断|ことわ}るわけにはいかない。",
                en: "If it's a favor for a dear friend, I simply cannot refuse.",
                literal: "If it is a request of an important friend, I cannot afford to refuse.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-186-nikakattewa",
        heading: "2. 〜にかかっては / にかかれば — 'Once in X's Hands...'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Some people—and some forces—are so skilled, powerful, or overwhelming that **the moment something falls into their hands, the outcome is completely transformed**. That is **`〜にかかっては`** (and its close variants **`〜にかかれば`**, **`〜にかかると`**, **`〜にかかったら`**), attached directly to a **Noun** (usually a person, expert, or powerful force).",
              "Watch how flexible its two directions are! In a **positive/admiring** sentence, **`〜にかかれば`** means 'in the hands of a master like X, even something impossible becomes easy': `プロの料理人にかかれば、余り物でもごちそうになる` ('In a pro chef's hands, even leftovers become a feast!'). In a **negative/overwhelming** sentence, **`〜にかかっては`** means 'up against X, nobody stands a chance': `彼の鋭い質問にかかっては、どんな言い訳も通用しない` ('Up against his sharp questioning, no excuse holds water!').",
              "Notice that **`にかかれば`** leans slightly more toward admiring hypotheticals ('just hand it to X and watch!'), while **`にかかっては`** leans toward 'when faced with X, resistance is futile'—though both share the same core image of something falling into X's hands.",
            ],
          },
          {
            type: "examples",
            title: "In the hands of a master (or an unstoppable force)",
            items: [
              {
                jp: "健司さんにかかれば、スーパーの安い豆でも極上のコーヒーに変わる。",
                markup:
                  "{健司|けんじ}さんにかかれば、スーパーの{安|やす}い{豆|まめ}でも{極上|ごくじょう}のコーヒーに{変|か}わる。",
                en: "In Kenji-san's hands, even cheap supermarket beans transform into an exquisite cup of coffee.",
                literal:
                  "If it falls into Kenji-san's hands, even cheap supermarket beans change into top-grade coffee.",
              },
              {
                jp: "どんな難問も、あのベテラン技術者にかかるとあっという間に解決してしまう。",
                markup:
                  "どんな{難問|なんもん}も、あのベテラン{技術者|ぎじゅつしゃ}にかかるとあっという{間|ま}に{解決|かいけつ}してしまう。",
                en: "No matter how tough the problem, once it's in that veteran engineer's hands, it's solved in no time.",
                literal: "Any hard problem, when falling into that veteran engineer's hands, gets solved in a blink.",
              },
              {
                jp: "大型台風にかかっては、頑丈な看板もひとたまりもない。",
                markup:
                  "{大型台風|おおがたたいふう}にかかっては、{頑丈|がんじょう}な{看板|かんばん}もひとたまりもない。",
                en: "Up against a massive typhoon, even a sturdy sign doesn't stand a chance.",
                literal: "When falling into a large typhoon's hands, even a sturdy sign cannot hold out.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Supermarket Bean Challenge",
            location: "Kenji-san's café, Tuesday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、これ近所のスーパーで買った一番安い豆なんですけど、美味しく淹れられますか？",
                markup:
                  "{健司|けんじ}さん、これ{近所|きんじょ}のスーパーで{買|か}った{一番安|いちばんやす}い{豆|まめ}なんですけど、{美味|おい}しく{淹|い}れられますか？",
                en: "Kenji-san, these are the cheapest beans from the local supermarket—can you actually brew them well?",
              },
              {
                speaker: "Kenji-san",
                jp: "ほほう、挑戦状だね。よし、コーヒーのこととあれば腕が鳴るよ。",
                markup: "ほほう、{挑戦状|ちょうせんじょう}だね。よし、コーヒーのこととあれば{腕|うで}が{鳴|な}るよ。",
                en: "Oh-ho, a challenge, huh? Alright, if it's about coffee, I'm itching to show what I can do.",
              },
              {
                speaker: "Mika",
                jp: "（一口飲んで）うそっ！？健司さんにかかれば、こんな豆まで専門店みたいになるの！？",
                markup:
                  "（{一口|ひとくち}{飲|の}んで）うそっ！？{健司|けんじ}さんにかかれば、こんな{豆|まめ}まで{専門店|せんもんてん}みたいになるの！？",
                en: "(Taking a sip) No way?! In Kenji-san's hands, even these beans taste like a specialty café?!",
              },
              {
                speaker: "Kenji-san",
                jp: "豆の質も大事だけど、最終的な味は挽き方とお湯の温度にかかっているんだよ。",
                markup:
                  "{豆|まめ}の{質|しつ}も{大事|だいじ}だけど、{最終的|さいしゅうてき}な{味|あじ}は{挽|ひ}き{方|かた}とお{湯|ゆ}の{温度|おんど}にかかっているんだよ。",
                en: "Bean quality matters too, of course, but the final flavor hinges on the grind and water temperature.",
              },
            ],
            punchline: "Kenji-san's pour-over technique just broke the laws of grocery economics.",
          },
        ],
      },
      {
        id: "n1-186-nikakatteiru",
        heading: "3. 〜にかかっている — Everything Hinges On One Key Factor",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Don't confuse **`〜にかかっては`** ('in X's hands') with **`〜にかかっている`** ('depends on / hinges on X')! They use the exact same verb `かかる` ('to hang / rest upon'), yet their grammar roles are completely different.",
              "**`A は B にかかっている`** means **'A depends entirely on B / the fate of A rests on B'**. It almost always appears at the **end of a sentence** as the main predicate, and A is something high-stakes: success (`成功`), the future (`将来`), victory (`勝敗`), or the outcome of a project (`プロジェクトの行方`). For example: `試合の勝敗は、最後の十分間にかかっている` ('The outcome of the match hinges on the final ten minutes').",
              "You can also attach **`にかかっている`** to an embedded question (`〜かどうか + にかかっている`): `合格できるかどうかは、これからの努力にかかっている` ('Whether you pass or not depends on your effort from here on').",
            ],
          },
          {
            type: "examples",
            title: "High-stakes dependence: 〜にかかっている",
            items: [
              {
                jp: "このプロジェクトが成功するかどうかは、チームの連携にかかっている。",
                markup: "このプロジェクトが{成功|せいこう}するかどうかは、チームの{連携|れんけい}にかかっている。",
                en: "Whether this project succeeds hinges on the team's coordination.",
                literal: "Whether this project succeeds hangs upon the team's coordination.",
              },
              {
                jp: "会社の将来は、来月の新商品発表にかかっていると言っても過言ではない。",
                markup:
                  "{会社|かいしゃ}の{将来|しょうらい}は、{来月|らいげつ}の{新商品発表|しんしょうひんはっぴょう}にかかっていると{言|い}っても{過言|かごん}ではない。",
                en: "It is no exaggeration to say that the company's future depends on next month's new product launch.",
                literal: "Even saying the company's future hangs on next month's launch is not an exaggeration.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up にかかっては and にかかっている!",
            wrong: {
              jp: "この計画の成功は、リーダーの判断力にかかってはいる。",
              markup: "この{計画|けいかく}の{成功|せいこう}は、リーダーの{判断力|はんだんりょく}にかかってはいる。",
              literal: "The success of this plan is in-the-hands-of-is the leader's judgment (ungrammatical blend).",
            },
            right: {
              jp: "この計画の成功は、リーダーの判断力にかかっている。",
              markup: "この{計画|けいかく}の{成功|せいこう}は、リーダーの{判断力|はんだんりょく}にかかっている。",
              en: "The success of this plan hinges on the leader's judgment.",
            },
            explanation:
              "Use **`A は B にかかっている`** at the end of a sentence for 'A depends on B'. Use **`B にかかっては / にかかれば`** in the middle of a sentence for 'once in B's hands / up against B'.",
          },
          {
            type: "scene",
            title: "The Hokkaido Pitch",
            location: "Office meeting room, Wednesday morning",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "来月の北海道支社との合同企画ですが、成功するかどうかは初回プレゼンにかかっています。",
                markup:
                  "{来月|らいげつ}の{北海道支社|ほっかいどうししゃ}との{合同企画|ごうどうきかく}ですが、{成功|せいこう}するかどうかは{初回|しょかい}プレゼンにかかっています。",
                en: "Regarding next month's joint project with the Hokkaido branch, whether it succeeds hinges on the opening presentation.",
              },
              {
                speaker: "Sato-san",
                jp: "緊張しますね。でも、レオ君の資料作成スキルにかかれば、きっと大丈夫ですよ！",
                markup:
                  "{緊張|きんちょう}しますね。でも、レオ{君|くん}の{資料作成|しりょうさくせい}スキルにかかれば、きっと{大丈夫|だいじょうぶ}ですよ！",
                en: "That's nerve-wracking. Still, in the hands of Leo's slide-making skills, we'll surely be fine!",
              },
              {
                speaker: "Leo",
                jp: "えっ、急にハードル上がりましたね！？でも北海道のラーメンとあれば、全力で頑張ります！",
                markup:
                  "えっ、{急|きゅう}にハードル{上|あ}がりましたね！？でも{北海道|ほっかいどう}のラーメンとあれば、{全力|ぜんりょく}で{頑張|がんば}ります！",
                en: "Whoa, the bar just shot up out of nowhere?! Still, if Hokkaido ramen is on the line, I'll give it everything I've got!",
              },
            ],
            punchline: "Motivation in Tokyo offices: 50% professional pride, 50% regional ramen.",
          },
        ],
      },
      {
        id: "n1-186-comparison",
        heading: "4. Four High-Stakes Patterns at a Glance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "All four expressions in this lesson elevate an ordinary sentence into **high-stakes N1 Japanese**. Notice their exact roles: **`〜となると / となれば`** marks the moment a topic gets serious ('when it comes to X...'). **`〜とあれば`** highlights extraordinary willingness for a special reason ('if it's for X, I'll gladly...').",
              "Meanwhile, **`〜にかかっては / にかかれば`** spotlights someone's unmatched skill or an overwhelming force ('once in X's hands...'), and **`〜にかかっている`** sits at the end of the sentence to declare what everything depends on ('hinges on X'). Keep those four slots clear, and you will ace both N1 grammar drills and real-world persuasive Japanese. On the exam, pay close attention to sentence position and emotional tone: `となると` pivots to serious stakes, `とあれば` signals enthusiastic commitment, `にかかれば` admires mastery, and `にかかっている` closes the sentence by naming the decisive factor that determines success or failure. Practice reading these patterns aloud in context so the rhythm of high-stakes Japanese becomes second nature whenever you switch from casual conversation to persuasive professional speech or formal exam reading.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Slot Check",
            body: "• **Stakes just got serious** → `〜となると / となれば`\n• **Willing to go all-out for a special reason** → `〜とあれば`\n• **In X's skilled/overwhelming hands** → `〜にかかっては / にかかれば`\n• **Everything hinges on X (predicate)** → `A は B にかかっている`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "となると",
        reading: "となると",
        meaning: "when it comes to / if it reaches the point of",
        note: "Also となれば; signals a shift to higher stakes.",
      },
      {
        word: "とあれば",
        reading: "とあれば",
        meaning: "if it is for / if that's the reason (willing to go all-out)",
        note: "Highlights special effort or enthusiasm for a worthy cause.",
      },
      {
        word: "にかかっては",
        reading: "にかかっては",
        meaning: "up against X / once in X's hands",
        note: "Variants: にかかれば, にかかると, にかかったら.",
      },
      {
        word: "にかかっている",
        reading: "にかかっている",
        meaning: "depends on / hinges on / rests upon",
        note: "Predicate pattern: A は B にかかっている.",
      },
      {
        word: "極上",
        reading: "ごくじょう",
        meaning: "exquisite / finest / top-grade",
        note: "Great N1 adjective/noun for food, craft, and hospitality.",
      },
      {
        word: "ひとたまりもない",
        reading: "ひとたまりもない",
        meaning: "cannot stand a chance / easily overwhelmed",
        note: "Classic partner of 〜にかかっては.",
      },
      {
        word: "腕が鳴る",
        reading: "うでがなる",
        meaning: "to be itching to show one's skill",
        note: "Idiom literally meaning 'one's arm hums'; great with とあれば.",
      },
      {
        word: "連携",
        reading: "れんけい",
        meaning: "coordination / cooperation / teamwork",
        note: "High-frequency business N1 noun.",
      },
    ],
    miniChecks: [
      {
        id: "n1-186-check-1",
        prompt: "Fill in the blank: 普段は冷静な彼も、家族のこと（　）必死になる。",
        choices: ["となると", "にかかっている", "を限りに", "そばから"],
        answerIndex: 0,
        explanation:
          "**`となると`** means **'when it comes to...'**, highlighting a sharp shift in attitude when a high-stakes topic arises.",
      },
      {
        id: "n1-186-check-2",
        prompt: "Fill in the blank: あの天才外科医（　）、どんな難しい手術も成功するに違いない。",
        choices: ["にかかっている", "にかかれば", "とあれば", "を境に"],
        answerIndex: 1,
        explanation:
          "**`にかかれば`** means **'in the hands of...'**, expressing admiration for someone's unmatched skill.",
      },
      {
        id: "n1-186-check-3",
        prompt: "Fill in the blank: この企画が通るかどうかは、今日のプレゼン（　）。",
        choices: ["にかかっては", "とあれば", "にかかっている", "となると"],
        answerIndex: 2,
        explanation: "**`A は B にかかっている`** is the predicate pattern meaning **'A hinges on / depends on B'**.",
      },
      {
        id: "n1-186-check-4",
        prompt: "Which sentence best uses 〜とあれば?",
        choices: [
          "雨とあれば、傘を忘れた。",
          "大好きなアーティストのライブとあれば、遠くても必ず駆けつける。",
          "昨日とあれば、とても寒かった。",
          "駅とあれば、電車が止まった。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜とあれば`** expresses **going out of one's way for a special reason** (`大好きなアーティストのライブとあれば`).",
      },
    ],
    takeaway:
      "Handle high-stakes thresholds with N1 flair: **`となると / となれば`** when a topic gets serious, **`とあれば`** when you'll go all-out for a special reason, **`にかかっては / にかかれば`** for unmatched skill or force, and **`にかかっている`** for what everything hinges on.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Distinguish にかかっては from にかかっている",
        reason: "Practice spotting whether かかる is framing an agent's skill or a high-stakes dependency.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill N1 business & craft vocabulary",
        reason: "Reinforce 連携, 極上, 挑戦状, and ひとたまりもない in context.",
      },
    ],
  },

  "depending-on-ikan-n1": {
    slug: "depending-on-ikan-n1",
    hook: {
      setting:
        "Saturday morning at the train station; an official outdoor festival notice is posted on the board in crisp N1 Japanese",
      text: "Open any Japanese official notice, contract, or exam guideline and you will meet **`いかん`** (`如何`). 'Depending on weather conditions' (`天候いかんによっては`), the festival may move indoors. 'Regardless of the outcome' (`結果のいかんを問わず`), all participants receive a certificate. And 'depending on how you phrase it' (`言いようによっては`), even blunt feedback can sound encouraging. Let's decode N1's formal dependence and neutrality toolkit.",
    },
    sections: [
      {
        id: "n1-187-ikanda",
        heading: "1. 〜いかんだ / いかんでは / いかんによっては — Formal 'Depending On'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**`いかん`** (`如何`) is a classical Japanese word meaning 'how / what state / what condition'. At JLPT N1, it survives as the ultra-formal backbone of **`〜いかんだ`**, **`〜いかんでは`**, and **`〜いかんによっては`**—all meaning **'depending on X'**. Attach it directly to a **Noun** (or **Noun + の + いかん**): `結果いかんだ` ('depends on the result'), `天候のいかんによっては` ('depending on the weather conditions').",
              "Notice the two sentence positions: **`A は B(の)いかんだ`** works as the **sentence-ending predicate**, just like `A は B 次第だ` ('A depends on B'), only more formal and written (`採用するかどうかは、面接の結果いかんだ`, 'Whether we hire them depends on the interview results'). Meanwhile, **`B(の)いかんでは / いかんによっては`** works as a **mid-sentence clause** ('depending on B, outcome C may happen': `状況いかんによっては、計画を見直す必要がある`, 'Depending on the situation, we may need to revise the plan').",
              "Because `いかん` is formal and official, pair it with **serious, abstract nouns** like `結果`, `天候`, `状況`, `対応`, `条件`, or `努力`—never casual everyday items like 'depending on what's for lunch'. Notice also that `の` before `いかん` is optional: both `結果いかんだ` and `結果のいかんだ` are completely standard in formal Japanese, though `結果のいかんを問わず` with `の` is especially common in legal and institutional notices. Think of `いかん` as the tuxedo version of `次第`: whenever a spokesperson steps up to a podium or an organizer prints an official policy banner, `いかん` is the word that signals 'this is an official condition, not a casual whim.'",
            ],
          },
          {
            type: "examples",
            title: "Official & formal 'depending on'",
            items: [
              {
                jp: "イベントを予定通り開催できるかどうかは、当日の天候いかんだ。",
                markup:
                  "イベントを{予定通|よていどお}り{開催|かいさい}できるかどうかは、{当日|とうじつ}の{天候|てんこう}いかんだ。",
                en: "Whether the event can be held as scheduled depends on the weather on the day.",
                literal: "Whether can hold the event as scheduled is how-the-weather-is of that day.",
              },
              {
                jp: "交渉の進め方いかんによっては、来月中に契約がまとまる可能性もある。",
                markup:
                  "{交渉|こうしょう}の{進|すす}め{方|かた}いかんによっては、{来月中|らいげつちゅう}に{契約|けいやく}がまとまる{可能性|かのうせい}もある。",
                en: "Depending on how the negotiations proceed, there is a chance the contract could be finalized within next month.",
                literal:
                  "Depending on the how of advancing negotiations, there is possibility of contract concluding next month.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-187-ikannikakawarazu-niyorazu",
        heading: "2. 〜いかんにかかわらず / いかんを問わず & 〜によらず — Formal 'Regardless Of'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Flip `いかん` into reverse and you get N1's most authoritative ways to say **'regardless of X / no matter what X may be'**: **`〜(の)いかんにかかわらず`**, **`〜(の)いかんを問わず`** (`いかんをとわず`), and **`〜(の)いかんによらず`**. All three mean essentially the same thing and appear constantly in legal rules, HR policies, and public announcements: `理由のいかんを問わず、返金はいたしかねます` ('Regardless of the reason, we cannot offer refunds').",
              "You can also drop `いかん` and use **`Noun + によらず`** directly for a clean, formal **'regardless of X'**—especially with categories like age, gender, nationality, or weather: `年齢や性別によらず、誰でも応募できる` ('Regardless of age or gender, anyone can apply'). Notice how **`によらず`** feels slightly sleeker than `にかかわらず`, while adding **`いかん`** (`結果のいかんを問わず`) adds extra legal/official weight.",
            ],
          },
          {
            type: "examples",
            title: "Formal neutrality & rules",
            items: [
              {
                jp: "理由のいかんを問わず、提出期限を過ぎた書類は受理されません。",
                markup:
                  "{理由|りゆう}のいかんを{問|と}わず、{提出期限|ていしゅつきげん}を{過|す}ぎた{書類|しょるい}は{受理|じゅり}されません。",
                en: "Regardless of the reason, documents submitted past the deadline will not be accepted.",
                literal: "Not asking the how-of-reason, documents past the deadline are not accepted.",
              },
              {
                jp: "試合の結果のいかんにかかわらず、最後まで全力を尽くした選手たちに拍手を送りたい。",
                markup:
                  "{試合|しあい}の{結果|けっか}のいかんにかかわらず、{最後|さいご}まで{全力|ぜんりょく}を{尽|つ}くした{選手|せんしゅ}たちに{拍手|はくしゅ}を{送|おく}りたい。",
                en: "Regardless of the outcome of the match, I want to applaud the athletes who gave their all until the very end.",
                literal: "Not relating to the how-of-match-result, I want to send applause to the athletes.",
              },
              {
                jp: "この講座は、国籍や経験の有無によらず、どなたでも参加できます。",
                markup:
                  "この{講座|こうざ}は、{国籍|こくせき}や{経験|けいけん}の{有無|うむ}によらず、どなたでも{参加|さんか}できます。",
                en: "Anyone can join this course regardless of nationality or prior experience.",
                literal: "This course, not depending on nationality or presence of experience, anyone can join.",
              },
            ],
          },
          {
            type: "scene",
            title: "Decoding the Festival Notice",
            location: "Station plaza bulletin board, Saturday 9:00 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわ、この地域フェスティバルの案内、めちゃくちゃN1文法だらけだよ！",
                markup:
                  "うわ、この{地域|ちいき}フェスティバルの{案内|あんない}、めちゃくちゃN1{文法|ぶんぽう}だらけだよ！",
                en: "Whoa, this local festival notice is packed with N1 grammar!",
              },
              {
                speaker: "Mika",
                jp: "どれどれ？「天候のいかんによっては屋内会場に変更いたします」——あ、雨なら体育館になるってことね。",
                markup:
                  "どれどれ？「{天候|てんこう}のいかんによっては{屋内会場|おくないかいじょう}に{変更|へんこう}いたします」——あ、{雨|あめ}なら{体育館|たいいくかん}になるってことね。",
                en: "Let's see... 'Depending on weather conditions, we will move to the indoor venue'—oh, so if it rains it's in the gym.",
              },
              {
                speaker: "Leo",
                jp: "次も見て！「年齢・国籍によらず、どなたでも参加可能」だって。もちも入れるかな？",
                markup:
                  "{次|つぎ}も{見|み}て！「{年齢|ねんれい}・{国籍|こくせき}によらず、どなたでも{参加可能|さんかかのう}」だって。もちも{入|はい}れるかな？",
                en: "Look at the next line! 'Open to anyone regardless of age or nationality.' Think Mochi can come in?",
              },
              {
                speaker: "Mika",
                jp: "一番下に「ペットの同伴は理由のいかんを問わずご遠慮ください」って書いてあるよ。",
                markup:
                  "{一番下|いちばんした}に「ペットの{同伴|どうはん}は{理由|りゆう}のいかんを{問|と}わずご{遠慮|えんりょ}ください」って{書|か}いてあるよ。",
                en: "At the very bottom it says: 'Please refrain from bringing pets regardless of the reason.'",
              },
            ],
            punchline: "Even Mochi's charm cannot defeat 理由のいかんを問わず.",
          },
        ],
      },
      {
        id: "n1-187-youniyottewa",
        heading: "3. 〜ようによっては / 〜ようでは — 'Depending On How You Do It'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "While `いかん` attaches to nouns, what if the outcome depends on **the *way* you perform a verb**—how you phrase it, how you look at it, or how you use it? That is **`Verb ます-stem + ようによっては`** (and **`〜ようでは`**): **'depending on how one does X'**.",
              "You already know `〜よう` as 'way of doing' (`言いよう`, 'way of saying'; `見よう`, 'way of looking'; `使いよう`, 'way of using'). Add `によっては`, and you get a wonderfully nuanced N1 expression: `言いようによっては、相手を傷つけることもある` ('Depending on how you phrase it, you can end up hurting the other person') or `この道具は使いようによっては非常に便利だ` ('Depending on how you use it, this tool is super handy').",
              "Watch the subtle flavor difference: **`〜ようによっては`** is neutral or optimistic ('it *could* turn out great—or badly—depending on the method'), whereas **`〜ようでは`** often leans slightly cautionary or critical ('if your way of doing it is like *that*, things won't go well'). A classic N1 favorite is `考えようによっては` ('depending on how you think about it / looking at it another way'), which softens bad news and reframes setbacks as opportunities. Likewise, `捉えようによっては` ('depending on how you interpret it') and `工夫のしようによっては` ('depending on how creatively you approach it') appear frequently in essays and workplace coaching. Whenever you want to show that the outcome is not fixed in stone—that technique, attitude, or phrasing can flip the result—`Verb ます-stem + ようによっては` is your sharpest N1 tool.",
            ],
          },
          {
            type: "examples",
            title: "It's all in the method: 〜ようによっては",
            items: [
              {
                jp: "同じアドバイスでも、言いようによっては相手を励ますことも傷つけることもある。",
                markup:
                  "{同|おな}じアドバイスでも、{言|い}いようによっては{相手|あいて}を{励|はげ}ますことも{傷|きず}つけることもある。",
                en: "Even with the exact same advice, depending on how you phrase it, it can either encourage or hurt the other person.",
                literal: "Even the same advice, depending on the way of saying, can encourage or hurt the partner.",
              },
              {
                jp: "失敗も考えようによっては、次につながる貴重な経験になる。",
                markup:
                  "{失敗|しっぱい}も{考|かんが}えようによっては、{次|つぎ}につながる{貴重|きちょう}な{経験|けいけん}になる。",
                en: "Even failure, depending on how you look at it, becomes valuable experience for next time.",
                literal: "Even failure, depending on the way of thinking, becomes precious experience leading to next.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Attach 〜ようによっては to Nouns or Dictionary Form!",
            wrong: {
              jp: "天気ようによっては、中止になる。",
              markup: "{天気|てんき}ようによっては、{中止|ちゅうし}になる。",
              literal: "Depending on the way of weather (ungrammatical).",
            },
            right: {
              jp: "天候のいかんによっては、中止になる。",
              markup: "{天候|てんこう}のいかんによっては、{中止|ちゅうし}になる。",
              en: "Depending on the weather conditions, it will be canceled.",
            },
            explanation:
              "**`〜ようによっては`** only attaches to a **Verb ます-stem** (`言いようによっては`, `使いようによっては`). For **Nouns** like `天候` or `結果`, use **`〜(の)いかんによっては`**!",
          },
          {
            type: "scene",
            title: "Reframing a Tough Mock Exam",
            location: "Kenji-san's café, Saturday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、さっきの模試、読解でボロボロでした……もうダメかもしれません。",
                markup:
                  "{健司|けんじ}さん、さっきの{模試|もし}、{読解|どっかい}でボロボロでした……もうダメかもしれません。",
                en: "Kenji-san, I got crushed on the reading section of that mock test... Maybe I'm doomed.",
              },
              {
                speaker: "Kenji-san",
                jp: "まあまあ、落ち込まないで。結果のいかんにかかわらず、本番前に弱点が分かったのは収穫だよ。",
                markup:
                  "まあまあ、{落|お}ち{込|こ}まないで。{結果|けっか}のいかんにかかわらず、{本番前|ほんばんまえ}に{弱点|じゃくてん}が{分|わ}かったのは{収穫|しゅうかく}だよ。",
                en: "Now, now, don't feel down. Regardless of the score, discovering your weak spots before the real exam is a win.",
              },
              {
                speaker: "Mika",
                jp: "そうだよ！受け止めようによっては、今日の失敗が一番のラッキーになるよ。",
                markup:
                  "そうだよ！{受|う}け{止|と}めようによっては、{今日|きょう}の{失敗|しっぱい}が{一番|いちばん}のラッキーになるよ。",
                en: "Exactly! Depending on how you take it, today's stumble could be your biggest stroke of luck.",
              },
            ],
            punchline: "N1 grammar lesson #187: even a bad mock score sounds inspiring with 受け止めようによっては.",
          },
        ],
      },
      {
        id: "n1-187-comparison",
        heading: "4. Formal Dependence vs. Neutrality Map",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how cleanly this lesson splits into **two halves**: **dependence** ('it depends on X') and **neutrality** ('it does NOT depend on X'). For **Noun-based dependence**, use **`Noun + (の)いかんだ`** (predicate) or **`Noun + (の)いかんによっては / いかんでは`** (clause). For **Verb-method dependence**, use **`Verb ます-stem + ようによっては`**.",
              "For **formal neutrality** ('regardless of X'), use **`Noun + (の)いかんにかかわらず / いかんを問わず / いかんによらず`** or the sleeker **`Noun + によらず`**. Once you spot whether the sentence says *depends on* or *regardless of*—and whether it attaches to a *noun* or a *verb stem*—every JLPT N1 question in this family solves itself. In real life, you will see these exact phrases on university application forms, train delay notices, concert tickets, and company HR guidelines across Japan, so recognizing them instantly saves both exam time and everyday confusion. Remember one last quick check: `いかん` never takes a verb directly, and `ようによっては` never takes a noun directly—keeping that part-of-speech boundary crisp guarantees you will never fall for an N1 grammar distractor, even under strict exam time pressure when every second counts and dense official Japanese prose tries to trip you up.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: いかん & ようによっては",
            body: "• **Depends on (Noun, predicate)** → `Noun + (の)いかんだ`\n• **Depends on (Noun, clause)** → `Noun + (の)いかんによっては / いかんでは`\n• **Regardless of (Noun, formal)** → `Noun + (の)いかんにかかわらず / いかんを問わず / によらず`\n• **Depends on how one does (Verb)** → `Verb ます-stem + ようによっては / ようでは`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "いかんだ",
        reading: "いかんだ",
        meaning: "depends on (formal predicate)",
        note: "Noun + (の)いかんだ; formal counterpart of 次第だ.",
      },
      {
        word: "いかんによっては",
        reading: "いかんによっては",
        meaning: "depending on (formal clause)",
        note: "Also いかんでは; pairs with 天候, 結果, 状況, 対応.",
      },
      {
        word: "いかんを問わず",
        reading: "いかんをとわず",
        meaning: "regardless of / no matter what (official)",
        note: "Synonyms: いかんにかかわらず, いかんによらず.",
      },
      {
        word: "によらず",
        reading: "によらず",
        meaning: "regardless of (formal, sleek)",
        note: "Noun + によらず; e.g., 年齢・性別によらず.",
      },
      {
        word: "ようによっては",
        reading: "ようによっては",
        meaning: "depending on how one does X",
        note: "Verb ます-stem + ようによっては (言いようによっては, 考えようによっては).",
      },
      {
        word: "受理する",
        reading: "じゅりする",
        meaning: "to accept / receive officially (documents, applications)",
        note: "Common in formal rules with いかんを問わず.",
      },
      {
        word: "有無",
        reading: "うむ",
        meaning: "presence or absence / whether or not",
        note: "Frequent partner of によらず: 経験の有無によらず.",
      },
      {
        word: "収穫",
        reading: "しゅうかく",
        meaning: "harvest / gain / valuable takeaway",
        note: "Used both literally for crops and figuratively for learning gains.",
      },
    ],
    miniChecks: [
      {
        id: "n1-187-check-1",
        prompt: "Fill in the blank: この計画を進めるかどうかは、明日の会議の結果（　）。",
        choices: ["いかんだ", "ようによっては", "によらず", "を問わず"],
        answerIndex: 0,
        explanation:
          "**`Noun + いかんだ`** is the formal sentence-ending predicate meaning **'depends on...'** (`結果いかんだ`).",
      },
      {
        id: "n1-187-check-2",
        prompt: "Fill in the blank: 理由の（　）、無断欠勤は認められません。",
        choices: ["いかんによっては", "いかんを問わず", "ようによっては", "いかんだ"],
        answerIndex: 1,
        explanation: "**`理由のいかんを問わず`** means **'regardless of the reason'** in official rules and policies.",
      },
      {
        id: "n1-187-check-3",
        prompt: "Fill in the blank: 同じ事実でも、見（　）全く違う意味になる。",
        choices: ["いかんによっては", "ようによっては", "によらず", "いかんを問わず"],
        answerIndex: 1,
        explanation:
          "**`Verb ます-stem + ようによっては`** means **'depending on how one does X'** (`見ようによっては`, 'depending on how you look at it').",
      },
      {
        id: "n1-187-check-4",
        prompt: "Which sentence uses によらず naturally?",
        choices: [
          "雨によらず、傘を持っていった。",
          "経験の有無によらず、やる気のある方を歓迎します。",
          "食べようによらず、美味しい。",
          "昨日によらず、今日も暑い。",
        ],
        answerIndex: 1,
        explanation:
          "**`経験の有無によらず`** means **'regardless of whether you have experience'**—natural, formal, and exact.",
      },
    ],
    takeaway:
      "Read and write official Japanese with confidence: **`いかんだ / いかんによっては`** for formal noun-based dependence, **`いかんにかかわらず / いかんを問わず / によらず`** for authoritative neutrality, and **`Verb ます-stem + ようによっては`** for 'depending on how you do it'.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Decode formal notices using いかん and によらず",
        reason: "Practice reading real official announcements and policy sentences at N1 speed.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Review formal policy vocabulary (受理・有無・天候)",
        reason: "Master the exact nouns that collocate with いかん on the JLPT N1.",
      },
    ],
  },

  "formal-cause-yueni-toatte": {
    slug: "formal-cause-yueni-toatte",
    hook: {
      setting:
        "Sunday 9:05 AM outside a famous neighborhood bakery; the 'Sold Out' sign is already hanging on the door",
      text: "Not every 'because' wears the same coat. Why did the bakery sell out by 9 a.m.? Because it's a special holiday (`祝日とあって`). Why did Kenji-san give Leo honest, tough feedback? Precisely because he believes in him (`期待すればこそ`). Why does a classical proverb sound so majestic? **`ゆえに`**. And why does Leo politely apologize for being late? Soft, humble **`もので`** and old-fashioned **`こととて`**. Let's master N1's five distinct shades of cause.",
    },
    sections: [
      {
        id: "n1-188-yueni-kototote",
        heading: "1. 〜ゆえに & 〜こととて — Grand Cause vs. Humble Excuse",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start at the top of the literary mountain: **`〜ゆえに`** (`故に`, also **`〜ゆえ`** or **`Noun + の + ゆえに`**). It is the classical, majestic equivalent of `〜だから / 〜ために`: **'therefore / because of / on account of'**. You know it from René Descartes's famous Japanese translation: `我思う、ゆえに我あり` ('I think, therefore I am'). In modern N1 essays, biographies, and speeches, it links a deep, weighty reason to a serious consequence: `若さゆえの過ち` ('a mistake born of youth') or `貧しさゆえに大学を諦めた` ('because of poverty, he gave up on university').",
              "Now step into a traditional, polite letter and meet **`〜こととて`** (`こととて`), a refined, slightly old-fashioned way to offer a **humble excuse or explanation**: **'because it is a matter of X / being unaccustomed to X (please forgive...)'**. Attach it to **Verb/Adjective plain form** or **Noun + の + こととて**: `不慣れなこととて、ご迷惑をおかけしました` ('Being inexperienced as I am, I caused you trouble') or `急なこととて、十分な準備ができませんでした` ('Because it was so sudden, we could not prepare adequately'). You will rarely say `こととて` over ramen, yet it pops up in formal speeches, N1 reading passages, and traditional correspondence.",
            ],
          },
          {
            type: "examples",
            title: "Literary gravity (ゆえに) & humble apology (こととて)",
            items: [
              {
                jp: "彼はその誠実さゆえに、周囲から厚い信頼を寄せられている。",
                markup:
                  "{彼|かれ}はその{誠実|せいじつ}さゆえに、{周囲|しゅうい}から{厚|あつ}い{信頼|しんらい}を{寄|よ}せられている。",
                en: "Because of his sincerity, he enjoys deep trust from everyone around him.",
                literal: "He, on account of that sincerity, has deep trust gathered from surroundings.",
              },
              {
                jp: "なにぶん不慣れなこととて、行き届かない点もあろうかと存じますが、何卒ご容赦ください。",
                markup:
                  "なにぶん{不慣|ふな}れなこととて、{行|い}き{届|とど}かない{点|てん}もあろうかと{存|ぞん}じますが、{何卒|なにとぞ}ご{容赦|ようしゃ}ください。",
                en: "Being quite unaccustomed to this, there may be shortcomings, so please kindly forgive us.",
                literal: "Being an unaccustomed matter, I humbly think there may be imperfect points; please forgive.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-188-toatte",
        heading: "2. 〜とあって — Special-Occasion Cause ('Because It's Such a Special X...')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Why is the bakery sold out at 9 a.m.? Why are ten thousand fans standing in the rain? Because of a **special, out-of-the-ordinary situation**—and Japanese journalism's favorite way to explain it is **`〜とあって`**. Attach it to **Noun** or **Verb/Adjective plain form** (`連休とあって`, 'being a long holiday weekend'; `人気俳優が来るとあって`, 'because a popular actor is coming').",
              "Notice the unmistakable N1 flavor of **`〜とあって`**: it is **objective, observational, and always tied to a special occasion or unusual circumstance** that naturally explains a big crowd, high excitement, or extraordinary result. You would never use `とあって` for a personal excuse ('I was late because I overslept') or a command ('study because you have a test'). It is the voice of a TV reporter standing in front of a buzzing crowd! Compare it with `〜だけあって` ('as expected of X'): while `だけあって` praises inherent quality ('as expected of a famous chef, the soup is amazing'), **`〜とあって`** focuses on the **special external circumstance** ('because it's the chef's final night before retirement, reservations sold out in seconds').",
            ],
          },
          {
            type: "examples",
            title: "The TV-reporter cause: 〜とあって",
            items: [
              {
                jp: "三連休の初日とあって、空港のロビーは早朝から多くの旅行客でにぎわっていた。",
                markup:
                  "{三連休|さんれんきゅう}の{初日|しょにち}とあって、{空港|くうこう}のロビーは{早朝|そうちょう}から{多|おお}くの{旅行客|りょこうきゃく}でにぎわっていた。",
                en: "Being the first day of a three-day weekend, the airport lobby was bustling with travelers from early morning.",
                literal:
                  "With it being the first day of a three-day weekend, the airport lobby bustled from early morning.",
              },
              {
                jp: "年に一度の大セールとあって、開店前から長い行列ができた。",
                markup:
                  "{年|ねん}に{一度|いちど}の{大|おお}セールとあって、{開店前|かいてんまえ}から{長|なが}い{行列|ぎょうれつ}ができた。",
                en: "Since it was the once-a-year big sale, a long line formed even before the store opened.",
                literal: "With it being a once-a-year big sale, a long queue formed from before opening.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Sold-Out Croissant Mystery",
            location: "Outside Boulangerie Sakura, Sunday 9:05 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ええっ、もう「完売」の札が出てる！？まだ九時五分だよ！？",
                markup: "ええっ、もう「{完売|かんばい}」の{札|ふだ}が{出|で}てる！？まだ{九時五分|くじごふん}だよ！？",
                en: "Whaat, the 'Sold Out' sign is already up?! It's only 9:05!",
              },
              {
                speaker: "Mika",
                jp: "あー、昨日テレビで紹介されたばかりとあって、朝から大行列だったみたいだね。",
                markup:
                  "あー、{昨日|きのう}テレビで{紹介|しょうかい}されたばかりとあって、{朝|あさ}から{大行列|だいぎょうれつ}だったみたいだね。",
                en: "Ahh, since it was just featured on TV yesterday, it looks like there was a huge line from early morning.",
              },
              {
                speaker: "Leo",
                jp: "くそっ、僕が寝坊したもので、間に合わなかった……ごめん、ミカ。",
                markup: "くそっ、{僕|ぼく}が{寝坊|ねぼう}したもので、{間|ま}に{合|あ}わなかった……ごめん、ミカ。",
                en: "Darn it, because I overslept, we didn't make it in time... Sorry, Mika.",
              },
              {
                speaker: "Mika",
                jp: "いいよいいよ。健司さんのカフェでトースト食べよう！",
                markup: "いいよいいよ。{健司|けんじ}さんのカフェでトースト{食|た}べよう！",
                en: "It's totally fine! Let's go eat toast at Kenji-san's café instead!",
              },
            ],
            punchline: "TV fame (`とあって`) beats Leo's alarm clock (`もので`) every single time.",
          },
        ],
      },
      {
        id: "n1-188-bakoso-monode",
        heading: "3. 〜ばこそ & 〜もので — 'Precisely Because' vs. Soft Apologetic 'Because'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to spotlight **the one and only heartfelt reason** behind an action—especially when that action might look strict or surprising on the surface—N1 gives you **`〜ばこそ`** (Verb/Adj ば-form + `こそ`, or Noun + `であればこそ`). It translates warmly as **'precisely because / only because'**: `あなたのことを思えばこそ、厳しいことも言うのです` ('It is precisely because I care about you that I say tough things too'). Notice the emotional sincerity: `ばこそ` cuts through misunderstanding to reveal the true motive.",
              "Finally, step down into gentle, polite everyday speech with **`〜もので`** (also **`〜ものですから`**). Attach it to **plain form** (`な` before `もので` for な-adjectives/Nouns: `急だったもので`, `初めてなもので`). It is a **soft, slightly apologetic 'because'** used to explain why something happened—especially when excusing a small mistake, declining politely, or explaining an unavoidable circumstance: `道が混んでいたもので、遅れてしまいました` ('Because the roads were jammed, I ended up being late'). Unlike `から`, which can sound blunt, **`もので`** softens the edge and invites the listener's understanding.",
            ],
          },
          {
            type: "examples",
            title: "Heartfelt motive (ばこそ) & soft explanation (もので)",
            items: [
              {
                jp: "君の将来を期待すればこそ、あえて厳しい指摘をしたんだよ。",
                markup:
                  "{君|きみ}の{将来|しょうらい}を{期待|きたい}すればこそ、あえて{厳|きび}しい{指摘|してき}をしたんだよ。",
                en: "It's precisely because I have high hopes for your future that I deliberately gave you tough feedback.",
                literal: "Precisely if expecting your future, I dared to make a strict point.",
              },
              {
                jp: "急な用事が入ったもので、今日はこれで失礼させていただきます。",
                markup:
                  "{急|きゅう}な{用事|ようじ}が{入|はい}ったもので、{今日|きょう}はこれで{失礼|しつれい}させていただきます。",
                en: "Because an urgent errand came up, please excuse me for leaving now.",
                literal: "Being that an urgent errand entered, today I humbly take my leave with this.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜とあって for Ordinary Personal Excuses!",
            wrong: {
              jp: "財布を忘れたとあって、ランチを買えなかった。",
              markup: "{財布|さいふ}を{忘|わす}れたとあって、ランチを{買|か}えなかった。",
              literal: "With it being the special occasion of forgetting my wallet, I couldn't buy lunch.",
            },
            right: {
              jp: "財布を忘れたもので、ランチを買えなかった。",
              markup: "{財布|さいふ}を{忘|わす}れたもので、ランチを{買|か}えなかった。",
              en: "Because I forgot my wallet, I couldn't buy lunch.",
            },
            explanation:
              "**`〜とあって`** is for **special, notable public/situational circumstances** (holidays, sales, celebrity visits). For personal, apologetic reasons, use **`〜もので`**!",
          },
          {
            type: "scene",
            title: "Kenji-san's Honest Feedback",
            location: "Kenji-san's café, Sunday 10:00 AM",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "レオ君、さっきの敬語のスピーチ原稿、少し厳しく赤ペンを入れすぎたかな。",
                markup:
                  "レオ{君|くん}、さっきの{敬語|けいご}のスピーチ{原稿|げんこう}、{少|すこ}し{厳|きび}しく{赤|あか}ペンを{入|い}れすぎたかな。",
                en: "Leo, I wonder if I went a little too hard with the red pen on your keigo speech draft earlier.",
              },
              {
                speaker: "Leo",
                jp: "いえ、とんでもないです！不慣れなこととて、自分では気づけないミスばかりでした。",
                markup:
                  "いえ、とんでもないです！{不慣|ふな}れなこととて、{自分|じぶん}では{気|き}づけないミスばかりでした。",
                en: "No, not at all! Being inexperienced as I am, it was full of mistakes I couldn't spot myself.",
              },
              {
                speaker: "Kenji-san",
                jp: "レオ君の実力を信じればこそ、本番で完璧に決めてほしくてね。",
                markup:
                  "レオ{君|くん}の{実力|じつりょく}を{信|しん}じればこそ、{本番|ほんばん}で{完璧|かんぺき}に{決|き}めてほしくてね。",
                en: "It's precisely because I believe in your ability that I want you to nail it on the big day.",
              },
            ],
            punchline: "Nothing makes red-pen corrections feel warmer than a heartfelt 信じればこそ.",
          },
        ],
      },
      {
        id: "n1-188-comparison",
        heading: "4. Five Shades of 'Because' Side by Side",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every single pattern in this lesson translates loosely as 'because', yet **none of them are interchangeable** on the JLPT N1. Match the register and the speaker's stance: **`〜ゆえに`** is grand, classical, and literary. **`〜こととて`** is traditional, humble, and apologetic.",
              "**`〜とあって`** is the objective TV-reporter voice explaining a crowd or buzz caused by a special occasion. **`〜ばこそ`** spotlights a single heartfelt motive ('precisely because...'). And **`〜もので`** is your gentle, polite everyday cushion for personal explanations and apologies. Master these five coats of 'because', and your Japanese will sound effortlessly nuanced in any room—whether you are reading a philosophical essay, writing a formal business apology, narrating a bustling holiday street scene, or offering sincere encouragement to a close friend. On JLPT N1 reading passages, spotting which of these five connectors the author chose immediately tells you their emotional stance: solemn reflection (`ゆえに`), traditional humility (`こととて`), journalistic observation (`とあって`), passionate conviction (`ばこそ`), or polite personal rapport (`もので`). Keep a mental ear out for these five nuances whenever you read Japanese editorials, watch NHK news reports, or listen to formal workplace speeches—you will start hearing them everywhere, and your own explanations will sound dramatically more natural, persuasive, and intentional in every social setting.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Coats of 'Because' at N1",
            body: "• **Grand / literary / classical cause** → `〜ゆえに`\n• **Old-fashioned humble excuse** → `〜こととて`\n• **Special-occasion / public-buzz cause** → `〜とあって`\n• **Sole heartfelt motive ('precisely because')** → `〜ばこそ`\n• **Soft, polite personal explanation** → `〜もので / 〜ものですから`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "ゆえに",
        reading: "ゆえに",
        meaning: "therefore / because of (literary, classical)",
        note: "Also 〜ゆえの + Noun (e.g., 若さゆえの過ち).",
      },
      {
        word: "とあって",
        reading: "とあって",
        meaning: "because it is (a special occasion/situation)",
        note: "Objective, journalistic; explains crowds, excitement, or big results.",
      },
      {
        word: "こととて",
        reading: "こととて",
        meaning: "because it is a matter of (humble, old-fashioned excuse)",
        note: "Often paired with 不慣れな, 急な, 初めての.",
      },
      {
        word: "ばこそ",
        reading: "ばこそ",
        meaning: "precisely because / only because",
        note: "Verb/Adj ば-form + こそ; highlights a single heartfelt motive.",
      },
      {
        word: "もので",
        reading: "もので",
        meaning: "because (soft, polite personal explanation)",
        note: "Polite version: ものですから; softens apologies and excuses.",
      },
      {
        word: "完売",
        reading: "かんばい",
        meaning: "sold out completely",
        note: "Common in news and shop signs with とあって.",
      },
      {
        word: "誠実さ",
        reading: "せいじつさ",
        meaning: "sincerity / honesty / integrity",
        note: "Abstract noun that pairs naturally with ゆえに.",
      },
      {
        word: "ご容赦ください",
        reading: "ごようしゃください",
        meaning: "please kindly forgive / excuse (formal)",
        note: "Classic polite closing paired with 〜こととて.",
      },
    ],
    miniChecks: [
      {
        id: "n1-188-check-1",
        prompt: "Fill in the blank: 人気歌手の最後のコンサート（　）、チケットは数分で完売した。",
        choices: ["とあって", "ばこそ", "もので", "こととて"],
        answerIndex: 0,
        explanation:
          "**`〜とあって`** explains a big crowd or sold-out result caused by a **special occasion** (`最後のコンサートとあって`).",
      },
      {
        id: "n1-188-check-2",
        prompt: "Fill in the blank: あなたのことを大切に思え（　）、本当のことを言ったのです。",
        choices: ["とあって", "ばこそ", "ゆえに", "もので"],
        answerIndex: 1,
        explanation: "**`〜ばこそ`** emphasizes the **sole heartfelt motive** ('precisely because I care about you').",
      },
      {
        id: "n1-188-check-3",
        prompt: "Which sentence uses 〜ゆえに most naturally?",
        choices: [
          "お腹が空いたゆえに、コンビニでおにぎりを買ったよ。",
          "彼はその優しさゆえに、時に決断を迷うことがある。",
          "明日雨ゆえに、ピクニックを中止しようね。",
          "バスが遅れたゆえに、ごめんね。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ゆえに`** is formal and literary, fitting abstract traits and serious reflections (`その優しさゆえに`).",
      },
      {
        id: "n1-188-check-4",
        prompt: "Which phrase politely softens a personal excuse for being late?",
        choices: [
          "電車が止まったもので、遅れてしまいました。",
          "電車が止まったとあって、遅れてしまいました。",
          "電車が止まればこそ、遅れてしまいました。",
          "電車が止まったゆえに、遅れてしまいました。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜もので`** (or `〜ものですから`) is the soft, polite way to give a personal explanation or apology.",
      },
    ],
    takeaway:
      "Choose the right coat of 'because' at N1: **`ゆえに`** for literary gravity, **`こととて`** for humble formal excuses, **`とあって`** for special-occasion buzz, **`ばこそ`** for heartfelt 'precisely because', and **`もので`** for soft, polite explanations.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast ゆえに, とあって, ばこそ, and もので",
        reason: "See how register and speaker stance completely transform the flavor of 'because' in Japanese.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice formal apology & news vocabulary",
        reason: "Reinforce 完売, 誠実さ, 不慣れ, and ご容赦ください.",
      },
    ],
  },
};
