/**
 * JLPT N1 — Batch 7 (Lessons 181–184)
 *
 * 181. unintended-triggers-sobakara  — そばから・た弾みに・た拍子に・かと思いきや・とっさに
 * 182. milestones-osakaini-kawakiri  — を境に・を皮切りに・を機に・を限りに・てからというもの
 * 183. time-frames-ohikaete-katsute  — を控えて・を経て・折に・あらかじめ・かつて・もはや
 * 184. dual-actions-katawara-gatera  — かたわら・かたがた・がてら・を兼ねて・ながらに / ながらの
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "unintended-triggers-sobakara": {
    slug: "unintended-triggers-sobakara",
    hook: {
      setting: "Saturday afternoon at Leo's apartment; kanji flashcards scattered like confetti across the floor",
      text: "Leo has been studying N1 kanji for three hours. Every time he memorizes a character, the previous one quietly packs its bags and leaves his brain. He stands up to stretch, knocks his elbow into his mug in the momentum of turning, catches it by pure split-second reflex, thinks he is completely safe—and then watches Mochi bat the entire stack of flashcards off the table. Welcome to N1's grammar of frustrating undoings, accidental chain reactions, fake-out plot twists, and instant reflexes.",
    },
    sections: [
      {
        id: "n1-181-sobakara",
        heading: "1. 〜そばから — Undone As Fast As You Do It",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every language learner knows the Sisyphean misery of memorizing a word only to forget it five seconds later. In Japanese, **`〜そばから`** captures that exact sensation of **action B repeatedly undoing action A almost immediately after A happens**. Literally, `そば` means 'right beside / right next to', so `A そばから B` paints a picture of B waiting right beside A to ruin it the moment A finishes.",
              "Grammatically, attach **`そばから`** to the **dictionary form** or **た-form** of a verb: `覚えるそばから忘れる` ('forget as fast as I memorize') or `片付けたそばから散らかす` ('mess it up the second I tidy it'). Notice two crucial N1 rules that exam writers love to test. First, **`〜そばから` describes a repeated, frustrating pattern**, not a one-time dramatic incident. You would not use it for a single lightning strike, because its whole emotional flavor is 'ugh, this keeps happening over and over!' Second, the outcome is almost always **negative or exasperating**—cleaning up after toddlers, spending money the instant payday arrives, or watching freshly typed notes vanish from your memory.",
              "Compare `〜そばから` with `〜や否や` from Lesson 180. `や否や` is a formal, one-time literary trigger ('the instant the bell rang, the doors flew open'). `そばから` is domestic, recurring, and deeply relatable: it is the grammar of a leaking bucket. Whenever you feel like you are bailing water out of a boat with a teaspoon, `そばから` is your exact phrase.",
            ],
          },
          {
            type: "examples",
            title: "The leaking bucket of 〜そばから",
            items: [
              {
                jp: "新しい漢字を覚えるそばから忘れてしまう。",
                markup: "{新|あたら}しい{漢字|かんじ}を{覚|おぼ}えるそばから{忘|わす}れてしまう。",
                en: "I forget new kanji as fast as I memorize them.",
                literal: "Right from beside memorizing new kanji, I end up forgetting them.",
              },
              {
                jp: "部屋を片付けたそばから、猫がおもちゃを散らかす。",
                markup: "{部屋|へや}を{片付|かたづ}けたそばから、{猫|ねこ}がおもちゃを{散|ち}らかす。",
                en: "The second I tidy the room, the cat scatters toys everywhere again.",
                literal: "Right from beside having tidied the room, the cat scatters toys.",
              },
              {
                jp: "給料が入るそばから使っていたら、いつまでも貯金できない。",
                markup:
                  "{給料|きゅうりょう}が{入|はい}るそばから{使|つか}っていたら、いつまでも{貯金|ちょきん}できない。",
                en: "If you spend your paycheck the instant it comes in, you'll never save money.",
                literal: "If spending right from beside salary entering, cannot save forever.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Quick Form Check: 〜そばから",
            body: "**Verb (dictionary / た-form) + そばから**\n• Always describes a **recurring, exasperating cycle** where B immediately undoes or follows A.\n• Avoid using it for a single one-off event or a deliberate plan.",
          },
        ],
      },
      {
        id: "n1-181-hazumi-hyoshi",
        heading: "2. 〜た弾みに・〜た拍子に — Accidental Chain Reactions",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sometimes nothing is undone on purpose—physics simply ambushes you. When one small physical movement accidentally triggers an unintended second event through sheer momentum or timing, N1 gives you a beloved pair: **`〜た弾みに`** (`たはずみに`) and **`〜た拍子に`** (`たひょうしに`).",
              "**`弾み`** (`はずみ`) means 'bounce, momentum, impulse'. When you say `転んだ弾みにスマホを落とした` ('in the momentum of falling, I dropped my phone'), you can almost feel the kinetic energy transferring from your stumble to your phone flying across the pavement. **`拍子`** (`ひょうし`) originally comes from musical beat or rhythm—the exact split-second 'beat' on which something happens. Saying `振り返った拍子にコップを倒した` ('in the split-second motion of turning around, I knocked over the glass') highlights the unlucky timing of the movement.",
              "In everyday and JLPT N1 usage, the two are largely interchangeable, and both share three strict rules. First, they attach to **Verb た-form** (or **Noun + の + 弾みに / 拍子に**, such as `くしゃみの拍子に`, 'in the jolt of a sneeze'). Second, **clause B must be unintentional and unexpected**—you can break a chair, drop your keys, pull a muscle, or accidentally blurt out a secret (`会話の弾みで`, a related idiom), but you can never put a deliberate decision, request, or command in clause B. Third, clause A is a brief, momentary physical action or shock—standing up, sneezing, braking hard, opening a door—never a long, slow state like 'living in Tokyo for five years'.",
            ],
          },
          {
            type: "examples",
            title: "Momentum & unlucky timing in action",
            items: [
              {
                jp: "急ブレーキをかけた弾みに、後部座席の荷物が全部前に落ちた。",
                markup:
                  "{急|きゅう}ブレーキをかけた{弾|はず}みに、{後部座席|こうぶざせき}の{荷物|にもつ}が{全部|ぜんぶ}{前|まえ}に{落|お}ちた。",
                en: "With the momentum of slamming on the brakes, all the luggage in the back seat tumbled forward.",
                literal: "In the bounce/momentum of applying sudden brakes, back-seat luggage all fell forward.",
              },
              {
                jp: "立ち上がった拍子に、棚の角で頭をぶつけてしまった。",
                markup:
                  "{立|た}ち{上|あ}がった{拍子|ひょうし}に、{棚|たな}の{角|かど}で{頭|あたま}をぶつけてしまった。",
                en: "The moment I stood up, I accidentally banged my head on the corner of the shelf.",
                literal: "On the beat of having stood up, I ended up bumping my head on the shelf corner.",
              },
              {
                jp: "くしゃみをした拍子に、腰を痛めてしまった。",
                markup: "くしゃみをした{拍子|ひょうし}に、{腰|こし}を{痛|いた}めてしまった。",
                en: "I threw out my back just from sneezing.",
                literal: "On the beat of having sneezed, I ended up hurting my lower back.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Flashcard Avalanche",
            location: "Leo's living room, Saturday 3:15 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ！覚えるそばから忘れるんだけど、この「鬱」って漢字、画数多すぎない？",
                markup:
                  "うわっ！{覚|おぼ}えるそばから{忘|わす}れるんだけど、この「{鬱|うつ}」って{漢字|かんじ}、{画数|かくすう}{多|おお}すぎない？",
                en: "Ugh! I forget them as fast as I memorize them—seriously, doesn't this kanji 'utsu' have way too many strokes?",
              },
              {
                speaker: "Mika",
                jp: "あはは、無理に暗記しようとして力みすぎだよ。ほら、お茶でも飲みなよ。",
                markup:
                  "あはは、{無理|むり}に{暗記|あんき}しようとして{力|りき}みすぎだよ。ほら、お{茶|ちゃ}でも{飲|の}みなよ。",
                en: "Haha, you're tensing up too much trying to brute-force memorize it. Here, have some tea.",
              },
              {
                speaker: "Leo",
                jp: "あ、ありがとう——うわっ！振り向いた拍子に肘がマグカップに当たった！",
                markup:
                  "あ、ありがとう——うわっ！{振|ふ}り{向|む}いた{拍子|ひょうし}に{肘|ひじ}がマグカップに{当|あ}たった！",
                en: "Oh, thanks—whoa! My elbow hit the mug just as I turned around!",
              },
              {
                speaker: "Mika",
                jp: "ナイスキャッチ！とっさに片手で受け止めたね！",
                markup: "ナイスキャッチ！とっさに{片手|かたて}で{受|う}け{止|と}めたね！",
                en: "Nice catch! You grabbed it one-handed by pure reflex!",
              },
            ],
            punchline: "Leo's reflexes are JLPT N1 level; his mug placement is still JLPT N5.",
          },
        ],
      },
      {
        id: "n1-181-katoomoikiya-tossani",
        heading: "3. 〜かと思いきや & とっさに — Plot Twists & Split-Second Reflexes",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Just when you think you know how a sentence—or a story—is going to end, Japanese pulls the rug out from under you with **`〜かと思いきや`** (`かとおもいきや`). It translates vividly as **'just when I thought A... (contrary to all expectation) B!'** The archaic-sounding `きや` adds a lively, theatrical, slightly wry storytelling flair, as if the narrator is leaning across the table to tell you a great plot twist.",
              "Attach **`〜かと思いきや`** to the **plain form** of verbs, adjectives, or nouns (`だ` is usually dropped after nouns/な-adjectives: `晴れかと思いきや`, 'just when I thought it was sunny...'). Notice how it differs from N2's `〜かと思ったら`. While `〜かと思ったら` often describes rapid alternation ('one minute it's raining, the next it's sunny'), **`〜かと思いきや` specifically spotlights a mistaken assumption being overturned**. You genuinely expected A to hold true, and reality laughed and delivered B instead.",
              "And when reality throws a curveball, you react **`とっさに`** ('on the spur of the moment / instantaneously / by reflex'). **`とっさに`** is an adverb (also used as **`とっさの + Noun`**, like `とっさの判断`, 'split-second judgment'). It describes an unpremeditated, instinctive reaction in a sudden crisis or surprise—shielding your face, blurting out an excuse, or catching a falling mug before your conscious brain has even finished loading.",
            ],
          },
          {
            type: "examples",
            title: "Plot twists & reflexes",
            items: [
              {
                jp: "雨が止んだかと思いきや、さっきより激しく降り出した。",
                markup: "{雨|あめ}が{止|や}んだかと{思|おも}いきや、さっきより{激|はげ}しく{降|ふ}り{出|だ}した。",
                en: "Just when I thought the rain had stopped, it started pouring even harder than before.",
                literal: "Just when thinking 'did the rain stop?', it began falling more fiercely than earlier.",
              },
              {
                jp: "厳しい上司かと思いきや、話してみると意外にユーモアがある人だった。",
                markup:
                  "{厳|きび}しい{上司|じょうし}かと{思|おも}いきや、{話|はな}してみると{意外|いがい}にユーモアがある{人|ひと}だった。",
                en: "I thought he was a strict boss, but when I actually talked to him, he turned out to have a surprising sense of humor.",
                literal:
                  "Just when thinking 'strict boss?', upon trying talking, he was unexpectedly a humorous person.",
              },
              {
                jp: "自転車が飛び出してきたので、とっさにハンドルを切った。",
                markup: "{自転車|じてんしゃ}が{飛|と}び{出|だ}してきたので、とっさにハンドルを{切|き}った。",
                en: "A bicycle darted out, so I instinctively swerved the steering wheel.",
                literal: "Because a bicycle jumped out, instantaneously I turned the wheel.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Put Intentional Plans After 〜た拍子に!",
            wrong: {
              jp: "駅に着いた拍子に、友達にお土産を買おうと思った。",
              markup:
                "{駅|えき}に{着|つ}いた{拍子|ひょうし}に、{友達|ともだち}にお{土産|みやげ}を{買|か}おうと{思|おも}った。",
              literal: "On the accidental momentum of arriving at the station, I decided to buy a souvenir.",
            },
            right: {
              jp: "駅に着いた拍子に、切符を落としてしまった。",
              markup: "{駅|えき}に{着|つ}いた{拍子|ひょうし}に、{切符|きっぷ}を{落|お}としてしまった。",
              en: "Just as I stepped off at the station, I accidentally dropped my ticket.",
            },
            explanation:
              "**`〜た拍子に`** and **`〜た弾みに`** strictly require an **unintentional, accidental result** triggered by physical momentum or timing—never a deliberate plan or decision.",
          },
          {
            type: "scene",
            title: "Mochi's Plot Twist",
            location: "Leo's living room, ten seconds later",
            lines: [
              {
                speaker: "Leo",
                jp: "ふぅ、危なかった……これで一安心かと思いきや——",
                markup: "ふぅ、{危|あぶ}なかった……これで{一安心|ひとあんしん}かと{思|おも}いきや——",
                en: "Phew, that was close... Just when I thought I could breathe easy—",
              },
              {
                speaker: "Mika",
                jp: "あ！もちが単語カードの山に飛び乗った！",
                markup: "あ！もちが{単語|たんご}カードの{山|やま}に{飛|と}び{乗|の}った！",
                en: "Oh! Mochi just jumped onto the pile of flashcards!",
              },
              {
                speaker: "Leo",
                jp: "待って、とっさに止めようとした弾みに、全部床に散らばったんだけど！？",
                markup:
                  "{待|ま}って、とっさに{止|と}めようとした{弾|はず}みに、{全部|ぜんぶ}{床|ゆか}に{散|ち}らばったんだけど！？",
                en: "Wait, in the momentum of instinctively trying to stop him, they all scattered across the floor?!",
              },
              {
                speaker: "Mika",
                jp: "拾うそばからもちがまた蹴ってるよ。今日はもうお茶にしよう。",
                markup: "{拾|ひろ}うそばからもちがまた{蹴|け}ってるよ。{今日|きょう}はもうお{茶|ちゃ}にしよう。",
                en: "Mochi's kicking them away as fast as you pick them up. Let's just have tea today.",
              },
            ],
            punchline: "Mochi has mastered all four N1 grammar points purely through chaos.",
          },
        ],
      },
      {
        id: "n1-181-comparison",
        heading: "4. Choosing the Right Trigger in N1 Reading & Listening",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you encounter these four expressions in JLPT N1 reading passages or rapid-fire listening dialogues, your fastest shortcut is to ask **what kind of cause-and-effect link** the speaker is describing. Is it an **endless, exasperating loop** where the second action keeps undoing the first? That is **`〜そばから`**. Is it a **one-time physical slip** where body momentum or unlucky timing accidentally caused a mishap? Reach for **`〜た弾みに`** or **`〜た拍子に`**.",
              "Is the speaker **setting up an expectation and then gleefully overturning it**? That is **`〜かと思いきや`**—your cue to brace for a twist in the second half of the sentence. And is someone **reacting in a fraction of a second before conscious thought can catch up**? That is **`とっさに`** (or **`とっさの + Noun`**). Keep those four mental snapshots side by side, and you will never mix them up on exam day or in real Tokyo conversations.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "N1 Exam Shortcut: The Four-Way Trigger Test",
            body: "• **Repeated frustrating loop** → `〜そばから` (Verb dict/た-form)\n• **Accidental physical chain reaction** → `〜た弾みに / 〜た拍子に` (Verb た-form; unintended result only)\n• **Mistaken assumption overturned** → `〜かと思いきや` (Plain form)\n• **Split-second instinctive reflex** → `とっさに` (Adverb)",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "そばから",
        reading: "そばから",
        meaning: "as fast as / no sooner than (repeatedly undone)",
        note: "Verb dict/た-form + そばから; expresses exasperation at a recurring cycle.",
      },
      {
        word: "弾みに",
        reading: "はずみに",
        meaning: "in the momentum / jolt of (accidentally)",
        note: "Verb た-form + 弾みに; physical force triggers an unintended result.",
      },
      {
        word: "拍子に",
        reading: "ひょうしに",
        meaning: "in the split-second motion / beat of (accidentally)",
        note: "Verb た-form + 拍子に; unlucky timing triggers an unintended event.",
      },
      {
        word: "かと思いきや",
        reading: "かとおもいきや",
        meaning: "just when I thought... (plot twist!)",
        note: "Plain form + かと思いきや; overturns a mistaken assumption with flair.",
      },
      {
        word: "とっさに",
        reading: "とっさに",
        meaning: "instantly / by reflex / on the spur of the moment",
        note: "Adverb; also とっさの + Noun (e.g., とっさの判断).",
      },
      {
        word: "散らかす",
        reading: "ちらかす",
        meaning: "to scatter / make a mess of",
        note: "Transitive verb; classic partner of 片付けたそばから.",
      },
      {
        word: "受け止める",
        reading: "うけとめる",
        meaning: "to catch / absorb / take seriously",
        note: "Used both physically (catching a falling mug) and figuratively (accepting criticism).",
      },
      {
        word: "一安心",
        reading: "ひとあんしん",
        meaning: "moment of relief / breathing easy",
        note: "Often followed by かと思いきや right before a plot twist!",
      },
    ],
    miniChecks: [
      {
        id: "n1-181-check-1",
        prompt: "Fill in the blank: 新しい単語を（　）そばから忘れてしまう。",
        choices: ["覚える", "覚えて", "覚えよう", "覚えられる"],
        answerIndex: 0,
        explanation:
          "**`〜そばから`** attaches to the **dictionary form** or **た-form** of a verb (`覚えるそばから` / `覚えたそばから`).",
      },
      {
        id: "n1-181-check-2",
        prompt: "Which ending is grammatical after 「振り返った拍子に、」?",
        choices: [
          "友達に手を振ろうと思った。",
          "花瓶に肘が当たって割ってしまった。",
          "ゆっくりコーヒーを飲んでください。",
          "明日の予定を思い出すつもりだ。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜た拍子に`** requires an **unintentional, accidental consequence** triggered by the movement (`肘が当たって割ってしまった`).",
      },
      {
        id: "n1-181-check-3",
        prompt: "What nuance does 「これで合格かと思いきや、まだ面接が残っていた」 express?",
        choices: [
          "A calm, expected next step in a schedule",
          "A mistaken assumption overturned by a surprising twist",
          "An accidental physical collision",
          "A repeated habit that happens every day",
        ],
        answerIndex: 1,
        explanation:
          "**`〜かと思いきや`** highlights a **surprise reversal** of what you genuinely assumed was true ('just when I thought I'd passed, there was still an interview left!').",
      },
      {
        id: "n1-181-check-4",
        prompt: "Which sentence uses とっさに most naturally?",
        choices: [
          "半年かけてとっさに卒業論文を書いた。",
          "ボールが顔に飛んできたので、とっさに両手で防いだ。",
          "毎週日曜日にとっさに散歩をする。",
          "とっさに日本語が上手になりたい。",
        ],
        answerIndex: 1,
        explanation:
          "**`とっさに`** means **'instantly / by split-second reflex'** in response to a sudden event (`ボールが飛んできたので、とっさに防いだ`).",
      },
    ],
    takeaway:
      "Capture life's chaotic micro-moments at N1 level: **`〜そばから`** for frustratingly repeated undoings, **`〜た弾みに / 〜た拍子に`** for accidental chain reactions from momentum or timing, **`〜かと思いきや`** for wry plot twists that overturn assumptions, and **`とっさに`** for split-second reflexes.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare そばから, 拍子に, and かと思いきや in context",
        reason: "See how real Japanese narratives separate recurring habits from one-off accidental triggers.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 accidental and reflex vocabulary",
        reason: "Reinforce 弾み, 拍子, とっさに, and 散らかす alongside everyday action verbs.",
      },
    ],
  },

  "milestones-osakaini-kawakiri": {
    slug: "milestones-osakaini-kawakiri",
    hook: {
      setting: "Kenji-san's café, Sunday evening; a cracked ceramic mug sits on the counter like a retiring champion",
      text: "Every life—and every café—has before-and-after moments. The historic typhoon that reshaped the neighborhood river (`を境に`). The Kyoto pop-up that kicked off a nationwide coffee tour (`を皮切りに`). The quiet decision to retire a twenty-year-old chipped mug after today (`今日を限りに`). And the lasting shift in Leo's Japanese ever since he started chatting with regulars (`てからというもの`). Let's master N1's five milestone markers.",
    },
    sections: [
      {
        id: "n1-182-sakai-kini",
        heading: "1. 〜を境に & 〜を機に — Watersheds & Turning Points",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you want to draw a crisp dividing line between 'the world before X' and 'the world after X', N1 gives you **`〜を境に`** (`をさかいに`, also **`〜を境として`**). The kanji **`境`** means 'border' or 'boundary'. Picture a mountain pass: on one side, the weather is sunny; cross the ridge, and suddenly it is snowing. In the same way, `Noun + を境に` marks a **major watershed event or point in time** after which a situation, trend, or era changed dramatically—for better or for worse.",
              "Right beside it sits **`〜を機に`** (`をきに`, formal variant of `をきっかけに`, also **`〜を契機に`**). Here, **`機`** means 'opportunity' or 'turning point'. While **`を境に`** describes an **objective before-and-after shift** (sales dropped after that year, the climate changed after that storm), **`を機に`** usually highlights a **positive or deliberate new start** sparked by a milestone event: 'taking his retirement as an opportunity, he moved to the countryside' or 'taking the merger as a turning point, the company revamped its strategy'.",
              "On the JLPT N1, keeping these two apart is a breeze if you ask one question: *Is the sentence drawing a stark before/after contrast on a graph (`を境に`), or is someone seizing a milestone as a launchpad for a new chapter (`を機に`)?*",
            ],
          },
          {
            type: "examples",
            title: "Watersheds vs. launchpads",
            items: [
              {
                jp: "あの大地震を境に、防災に対する人々の意識が大きく変わった。",
                markup:
                  "あの{大地震|だいじしん}を{境|さかい}に、{防災|ぼうさい}に{対|たい}する{人々|ひとびと}の{意識|いしき}が{大|おお}きく{変|か}わった。",
                en: "With that major earthquake as the watershed, people's awareness of disaster preparedness changed dramatically.",
                literal:
                  "With that great earthquake as the border, people's awareness toward disaster prevention changed greatly.",
              },
              {
                jp: "結婚を機に、長年住み慣れた東京を離れることにした。",
                markup:
                  "{結婚|けっこん}を{機|き}に、{長年|ながねん}{住|す}み{慣|な}れた{東京|とうきょう}を{離|はな}れることにした。",
                en: "Taking my marriage as a turning point, I decided to leave Tokyo, where I had lived for years.",
                literal: "With marriage as the opportunity, I decided to leave long-lived Tokyo.",
              },
              {
                jp: "この峠を境に、気候も言葉もがらりと変わる。",
                markup: "この{峠|とうげ}を{境|さかい}に、{気候|きこう}も{言葉|ことば}もがらりと{変|か}わる。",
                en: "Beyond this mountain pass, both the climate and the local dialect change completely.",
                literal: "With this mountain pass as the boundary, both climate and language change completely.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-182-kawakiri",
        heading: "2. 〜を皮切りに — Kicking Off a Chain Reaction",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If `を境に` is a border and `を機に` is a turning point, **`〜を皮切りに`** (`をかわきりに`, also **`〜を皮切りとして`**) is the **first domino**. Literally, `皮切り` (`かわきり`) comes from traditional moxibustion (`お灸`), where the very first pinch of moxa burned on the skin—breaking through the surface—was the hardest part; once that first one was done, the rest followed in rapid succession.",
              "Today, `Noun + を皮切りに` means **'starting with X (and followed by a wave of similar events)'**. It is everywhere in journalism, entertainment, and business: 'starting with Tokyo, the band launched a 20-city tour'; 'starting with that one hit novel, a wave of adaptations flooded cinemas'; 'starting with the Kyoto pop-up, Kenji-san's beans spread to cafés across Kansai'.",
              "Notice the essential N1 constraint: **what follows `を皮切りに` must be a series or expansion of similar things**—never a single isolated event. You cannot say 'starting with breakfast, I went to bed.' You need momentum, scale, and a chain reaction!",
            ],
          },
          {
            type: "examples",
            title: "The first domino: 〜を皮切りに",
            items: [
              {
                jp: "東京公演を皮切りに、全国二十か所でコンサートツアーが行われる。",
                markup:
                  "{東京公演|とうきょうこうえん}を{皮切|かわき}りに、{全国|ぜんこく}{二十|にじゅう}か{所|しょ}でコンサートツアーが{行|おこな}われる。",
                en: "Kicking off with the Tokyo show, a concert tour will be held in twenty venues nationwide.",
                literal: "With the Tokyo performance as the kickoff, a concert tour is held in 20 places nationwide.",
              },
              {
                jp: "その店の成功を皮切りに、商店街に新しいカフェが次々とオープンした。",
                markup:
                  "その{店|みせ}の{成功|せいこう}を{皮切|かわき}りに、{商店街|しょうてんがい}に{新|あたら}しいカフェが{次々|つぎつぎ}とオープンした。",
                en: "Starting with that shop's success, new cafés opened one after another along the shopping street.",
                literal: "With that shop's success as the first domino, new cafés opened one after another.",
              },
            ],
          },
          {
            type: "scene",
            title: "Retiring the Legendary Mug",
            location: "Kenji-san's café counter, closing time",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "レオ君、実はこのマグカップ、今日を限りに引退させることにしたんだ。",
                markup:
                  "レオ{君|くん}、{実|じつ}はこのマグカップ、{今日|きょう}を{限|かぎ}りに{引退|いんたい}させることにしたんだ。",
                en: "Leo, actually, I've decided to retire this mug as of today.",
              },
              {
                speaker: "Leo",
                jp: "ええっ！？二十年前に店を開いたときからの相棒じゃないですか！",
                markup:
                  "ええっ！？{二十年前|にじゅうねんまえ}に{店|みせ}を{開|ひら}いたときからの{相棒|あいぼう}じゃないですか！",
                en: "Whaat?! Isn't that your partner since you opened the shop twenty years ago?!",
              },
              {
                speaker: "Kenji-san",
                jp: "そうなんだ。でも先週ヒビが入ったのを機に、棚に飾ることにしたよ。",
                markup:
                  "そうなんだ。でも{先週|せんしゅう}ヒビが{入|はい}ったのを{機|き}に、{棚|たな}に{飾|かざ}ることにしたよ。",
                en: "It is. But taking last week's crack as a turning point, I decided to display it on the shelf instead.",
              },
              {
                speaker: "Mika",
                jp: "このカップでコーヒーを飲んでからというもの、うちの店のファンになったお客さん、多いよね。",
                markup:
                  "このカップでコーヒーを{飲|の}んでからというもの、うちの{店|みせ}のファンになったお{客|きゃく}さん、{多|おお}いよね。",
                en: "Ever since drinking coffee from that cup, so many customers became regulars here, didn't they?",
              },
            ],
            punchline: "Even a ceramic mug gets a formal N1 retirement ceremony at Kenji-san's café.",
          },
        ],
      },
      {
        id: "n1-182-kagiri-tekaratoiumono",
        heading: "3. 〜を限りに & 〜てからというもの — Final Curtains & Lasting Shifts",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every chapter eventually reaches its final page, and **`〜を限りに`** (`をかぎりに`) is the dignified, emphatic way to mark that **absolute final cutoff**: 'as of X (and never again after that)'. Attach it to a **time/date noun** like `今日を限りに` ('effective today'), `今月を限りに` ('as of the end of this month'), or `この試合を限りに` ('after this final match'). It carries unmistakable finality—retiring from a sport, closing a beloved shop, or swearing off late-night ramen forever.",
              "Finally, **`〜てからというもの`** (`てからというもの`) looks *forward* from a past milestone to the present: **'ever since doing X, a completely new, lasting state has continued without stopping'**. Attach it to **Verb て-form**: `日本に来てからというもの` ('ever since coming to Japan'), `犬を飼い始めてからというもの` ('ever since we started keeping a dog').",
              "Why use `〜てからというもの` instead of plain `〜てから`? Plain `〜てから` can describe any sequence ('after eating dinner, I watched TV'). **`〜てからというもの`** specifically emphasizes that **one event triggered an ongoing, noticeable transformation** in daily life or feelings—so clause B must describe a continuing state or repeated pattern, never a single one-off past action.",
            ],
          },
          {
            type: "examples",
            title: "Final cutoffs & lasting transformations",
            items: [
              {
                jp: "今月末を限りに、この古い商店街の書店は閉店することになった。",
                markup:
                  "{今月末|こんげつまつ}を{限|かぎ}りに、この{古|ふる}い{商店街|しょうてんがい}の{書店|しょてん}は{閉店|へいてん}することになった。",
                en: "As of the end of this month, this old bookstore on the shopping street will close its doors for good.",
                literal: "With the end of this month as the limit, this old shopping-street bookstore closes.",
              },
              {
                jp: "毎朝走るようになってからというもの、体調が驚くほど良くなった。",
                markup:
                  "{毎朝|まいあさ}{走|はし}るようになってからというもの、{体調|たいちょう}が{驚|おどろ}くほど{良|よ}くなった。",
                en: "Ever since I started running every morning, my physical condition has improved remarkably.",
                literal: "Ever since coming to run every morning, my health has become surprisingly good.",
              },
              {
                jp: "子どもが生まれてからというもの、夫婦の会話はすっかり子どものことばかりになった。",
                markup:
                  "{子|こ}どもが{生|う}まれてからというもの、{夫婦|ふうふ}の{会話|かいわ}はすっかり{子|こ}どものことばかりになった。",
                en: "Ever since our child was born, our conversations as a couple have been completely about the baby.",
                literal: "Ever since the child was born, the couple's conversations became solely about the child.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜てからというもの for a Single One-Time Action!",
            wrong: {
              jp: "家に帰ってからというもの、すぐにお風呂に入った。",
              markup: "{家|いえ}に{帰|かえ}ってからというもの、すぐにお{風呂|ふろ}に{入|はい}った。",
              literal: "Ever since returning home, I immediately took a bath (once).",
            },
            right: {
              jp: "家に帰ってからというもの、一歩も外に出ていない。",
              markup: "{家|いえ}に{帰|かえ}ってからというもの、{一歩|いっぽ}も{外|そと}に{出|で}ていない。",
              en: "Ever since I got home, I haven't stepped outside even once.",
            },
            explanation:
              "**`〜てからというもの`** marks a **lasting, continuing change** since a turning point—not a simple one-off next step (use plain `〜てから` for that).",
          },
          {
            type: "scene",
            title: "The Kyoto Pop-Up Effect",
            location: "Kenji-san's café, putting the retired mug on the display shelf",
            lines: [
              {
                speaker: "Leo",
                jp: "そういえば健司さん、去年の京都のイベントを皮切りに、いろんな街から声がかかってますよね？",
                markup:
                  "そういえば{健司|けんじ}さん、{去年|きょねん}の{京都|きょうと}のイベントを{皮切|かわき}りに、いろんな{街|まち}から{声|こえ}がかかってますよね？",
                en: "Come to think of it, Kenji-san, starting with last year's Kyoto event, you've been getting invitations from all kinds of cities, right?",
              },
              {
                speaker: "Kenji-san",
                jp: "おかげさまでね。あのイベントを境に、豆の通販も急に増えたんだよ。",
                markup:
                  "おかげさまでね。あのイベントを{境|さかい}に、{豆|まめ}の{通販|つうはん}も{急|きゅう}に{増|ふ}えたんだよ。",
                en: "Thankfully, yes. With that event as the turning point, online bean orders suddenly jumped too.",
              },
              {
                speaker: "Mika",
                jp: "しかもレオがここでアルバイトを始めてからというもの、海外のお客さんも増えたよね！",
                markup:
                  "しかもレオがここでアルバイトを{始|はじ}めてからというもの、{海外|かいがい}のお{客|きゃく}さんも{増|ふ}えたよね！",
                en: "And ever since Leo started helping out here, overseas customers have increased too!",
              },
              {
                speaker: "Leo",
                jp: "いや、それは僕が英語メニューを作ったからじゃなくて、もちの看板猫効果ですよ！",
                markup:
                  "いや、それは{僕|ぼく}が{英語|えいご}メニューを{作|つく}ったからじゃなくて、もちの{看板猫|かんばんねこ}{効果|こうか}ですよ！",
                en: "No, that's not because I made an English menu—that's purely the Mochi mascot-cat effect!",
              },
            ],
            punchline: "Every great business milestone in Tokyo eventually traces back to a cat.",
          },
        ],
      },
      {
        id: "n1-182-comparison",
        heading: "4. Five Milestone Markers Side by Side",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Because all five patterns in this lesson attach to turning points on a timeline, JLPT N1 questions love to put three or four of them in the same multiple-choice list. The secret to picking the right answer in two seconds is to look at **the shape of the timeline after the noun**:",
              "If the timeline shows **Before ≠ After** (an objective shift in data, climate, or attitude), pick **`〜を境に`**. If someone **seizes the event as a launchpad** to start a new chapter, pick **`〜を機に`**. If the event is **Domino #1** followed by a wave of similar events (`次々と`, `全国各地で`), pick **`〜を皮切りに`**. If the event is the **final curtain** (`引退`, `閉店`, `やめる`), pick **`〜を限りに`**. And if the sentence uses a **Verb て-form** to describe a **lasting, ongoing change ever since**, pick **`〜てからというもの`**.",
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "N1 Timeline Cheat Sheet",
            body: "• **Before / After dividing line** → `Noun + を境に`\n• **Deliberate new start / opportunity** → `Noun + を機に`\n• **First domino of a series** → `Noun + を皮切りに`\n• **Absolute final cutoff** → `Time Noun + を限りに`\n• **Lasting state ever since** → `Verb て-form + からというもの`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "を境に",
        reading: "をさかいに",
        meaning: "with X as the watershed / dividing line",
        note: "Noun + を境に; marks a stark before-and-after shift.",
      },
      {
        word: "を機に",
        reading: "をきに",
        meaning: "taking X as a turning point / opportunity",
        note: "Noun + を機に; formal launchpad for a deliberate new chapter.",
      },
      {
        word: "を皮切りに",
        reading: "をかわきりに",
        meaning: "starting with X (kicking off a series)",
        note: "Noun + を皮切りに; must be followed by a wave/series of similar events.",
      },
      {
        word: "を限りに",
        reading: "をかぎりに",
        meaning: "as of X (final cutoff, never again)",
        note: "Time/date Noun + を限りに; marks a definitive ending or retirement.",
      },
      {
        word: "てからというもの",
        reading: "てからというもの",
        meaning: "ever since (triggering a lasting change)",
        note: "Verb て-form + からというもの; requires a continuing state in clause B.",
      },
      {
        word: "引退する",
        reading: "いんたいする",
        meaning: "to retire (from active duty/sports/stage)",
        note: "Frequent partner of 今日を限りに and 今シーズンを限りに.",
      },
      {
        word: "契機",
        reading: "けいき",
        meaning: "turning point / trigger / opportunity (formal)",
        note: "Used in 〜を契機に, the formal synonym of 〜を機に.",
      },
      {
        word: "峠",
        reading: "とうげ",
        meaning: "mountain pass / peak / critical point",
        note: "Both literal (この峠を境に) and figurative (峠を越える, 'get past the worst').",
      },
    ],
    miniChecks: [
      {
        id: "n1-182-check-1",
        prompt: "Fill in the blank: 大阪での展示会（　）、全国で巡回展が始まった。",
        choices: ["を限りに", "を皮切りに", "てからというもの", "そばから"],
        answerIndex: 1,
        explanation:
          "**`を皮切りに`** marks the **first event that kicks off a series** (`大阪での展示会を皮切りに`, 'starting with the Osaka exhibition, a nationwide tour began').",
      },
      {
        id: "n1-182-check-2",
        prompt: "Which phrase best expresses 'effective today, I am quitting smoking for good'?",
        choices: [
          "今日を皮切りにタバコをやめる。",
          "今日を限りにタバコをやめる。",
          "今日を経てタバコをやめる。",
          "今日を境にタバコを始める。",
        ],
        answerIndex: 1,
        explanation: "**`今日を限りに`** expresses an **absolute final cutoff** ('as of today, and never again').",
      },
      {
        id: "n1-182-check-3",
        prompt: "How does 〜を機に differ from 〜を境に?",
        choices: [
          "を機に is only for negative disasters, while を境に is only for happy events.",
          "を機に frames an event as a deliberate opportunity/launchpad for a new start; を境に draws an objective before-and-after boundary.",
          "They are completely unrelated and cannot take nouns.",
          "を機に can only be used with weather.",
        ],
        answerIndex: 1,
        explanation:
          "**`を機に`** highlights seizing a milestone as an opportunity for a new step, whereas **`を境に`** marks an objective before-and-after dividing line.",
      },
      {
        id: "n1-182-check-4",
        prompt: "Which sentence correctly uses 〜てからというもの?",
        choices: [
          "駅に着いてからというもの、改札を出た。",
          "この街に引っ越してからというもの、毎日がとても充実している。",
          "昼ごはんを食べてからというもの、会議に出た。",
          "本を買ってからというもの、すぐレジを離れた。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜てからというもの`** requires a **lasting, continuing state** (`毎日がとても充実している`), not a single one-off action.",
      },
    ],
    takeaway:
      "Map every major turning point with N1 precision: **`を境に`** for before-and-after watersheds, **`を機に`** for deliberate new chapters, **`を皮切りに`** for the first domino of a series, **`を限りに`** for final curtains, and **`てからというもの`** for lasting transformations ever since.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Contrast を境に, を機に, を皮切りに, and を限りに",
        reason: "Spot how news articles and biographies frame turning points and final retirements.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill N1 formal milestone vocabulary",
        reason: "Practice 契機, 引退, 巡回, and 防災 alongside these grammar frames.",
      },
    ],
  },

  "time-frames-ohikaete-katsute": {
    slug: "time-frames-ohikaete-katsute",
    hook: {
      setting: "A quiet evening on the riverside bench, two weeks before the December JLPT N1 exam",
      text: "With the big exam right ahead (`試験を控えて`), after months of late-night study (`数か月の勉強を経て`), Leo looks back at the day he once couldn't read a single train sign (`かつて`). That nervous beginner is no longer here (`もはや`). Whether you are writing a formal email, reading a newspaper editorial, or reflecting on a long journey, these six N1 time-frame expressions give your Japanese effortless narrative gravity.",
    },
    sections: [
      {
        id: "n1-183-hikaete-hete",
        heading: "1. 〜を控えて & 〜を経て — Right Ahead Of vs. Having Passed Through",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of a timeline as a bridge. **`〜を控えて`** (`をひかえて`) stands just *before* a major event, looking forward with anticipation or preparation: **'with X right ahead / on the eve of X'**. The verb `控える` literally means to hold back or wait in the wings, so `試験を控えて` ('with the exam just around the corner') or `本番を控えて` ('ahead of the live performance') conveys that tingling pre-event focus—checking your notes, rehearsing lines, or taking care not to catch a cold. You can also use it as a modifier: **`Noun + を控えた + Noun`** (`出発を控えた選手たち`, 'the athletes ahead of their departure').",
              "On the *other* side of the bridge stands **`〜を経て`** (`をへて`), from the verb `経る` (`へる`, 'to pass through / undergo'). It means **'after passing through X / via X / after a process of X'**. It is the gold standard of formal Japanese for describing time elapsed (`十年の歳月を経て`, 'after ten years'), institutional steps (`厳しい審査を経て`, 'after passing strict screening'), or geographic routes (`シンガポールを経て帰国した`, 'returned home via Singapore').",
              "Notice the neat symmetry: **`を控えて`** looks *toward* an upcoming milestone, while **`を経て`** looks *back* over the stages, years, or hurdles already crossed to reach the present result.",
            ],
          },
          {
            type: "examples",
            title: "Looking ahead (を控えて) & looking back (を経て)",
            items: [
              {
                jp: "大事なプレゼンを控えて、レオは昨夜遅くまで原稿を見直していた。",
                markup:
                  "{大事|だいじ}なプレゼンを{控|ひか}えて、レオは{昨夜|さくや}{遅|おそ}くまで{原稿|げんこう}を{見直|みなお}していた。",
                en: "With an important presentation right ahead, Leo was revising his script until late last night.",
                literal: "Holding an important presentation right ahead, Leo reviewed his draft until late last night.",
              },
              {
                jp: "何度も議論を重ねた末、長い調整を経てようやく合意に達した。",
                markup:
                  "{何度|なんど}も{議論|ぎろん}を{重|かさ}ねた{末|すえ}、{長|なが}い{調整|ちょうせい}を{経|へ}てようやく{合意|ごうい}に{達|たっ}した。",
                en: "After repeated debates and a long period of coordination, they finally reached an agreement.",
                literal:
                  "At the end of piling up debates, passing through long coordination, they finally reached agreement.",
              },
              {
                jp: "開業を控えた新しいホテルでは、最終点検が行われている。",
                markup:
                  "{開業|かいぎょう}を{控|ひか}えた{新|あたら}しいホテルでは、{最終点検|さいしゅうてんけん}が{行|おこな}われている。",
                en: "At the new hotel about to open, final inspections are underway.",
                literal: "At the new hotel holding opening right ahead, final inspections are being conducted.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-183-orini-arakajime",
        heading: "2. 〜折に & あらかじめ — Formal 'On the Occasion Of' & 'In Advance'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In polite business Japanese, announcements, and formal letters, plain `〜とき` can feel a little too casual. Enter **`〜折に`** (`おりに`, also **`〜折には`** / **`〜折は`**): **'on the occasion of / when'**. Attach it to **Verb plain form** (especially dictionary or た-form) or **Noun + の + 折に** (`ご来日の折には`, 'on the occasion of your visit to Japan'; `近くにお越しの折は`, 'whenever you happen to be in the neighborhood').",
              "There is a warm, gracious elegance to `折に`. It is not used for routine daily chores like brushing your teeth; it shines when referring to a **special visit, seasonal greeting, or rare opportunity**—'when you next visit Kyoto, please drop by' or 'on the occasion of our meeting last month'.",
              "Paired naturally with `を控えて` and `折に` is the formal adverb **`あらかじめ`** (`予め`), meaning **'beforehand / in advance'**. It is the crisp, polished cousin of `前もって`. You will see it on every Japanese booking form, train notice, and business email: `あらかじめご了承ください` ('please understand in advance') and `あらかじめ予約しておく` ('reserve in advance').",
            ],
          },
          {
            type: "examples",
            title: "Gracious timing & advance preparation",
            items: [
              {
                jp: "お近くにお越しの折には、ぜひお立ち寄りください。",
                markup: "お{近|ちか}くにお{越|こ}しの{折|おり}には、ぜひお{立|た}ち{寄|よ}りください。",
                en: "Whenever you happen to be in the neighborhood, please do drop by.",
                literal: "On the occasion of your coming nearby, by all means please stop by.",
              },
              {
                jp: "当日の混雑を避けるため、チケットはあらかじめオンラインで購入してください。",
                markup:
                  "{当日|とうじつ}の{混雑|こんざつ}を{避|さ}けるため、チケットはあらかじめオンラインで{購入|こうにゅう}してください。",
                en: "To avoid crowds on the day, please purchase your tickets online in advance.",
                literal: "In order to avoid same-day crowding, please purchase tickets beforehand online.",
              },
            ],
          },
          {
            type: "scene",
            title: "Two Weeks Before the Exam",
            location: "Riverside bench at sunset",
            lines: [
              {
                speaker: "Mika",
                jp: "いよいよ試験を控えて、緊張してきた？",
                markup: "いよいよ{試験|しけん}を{控|ひか}えて、{緊張|きんちょう}してきた？",
                en: "With the exam finally right around the corner, are you starting to get nervous?",
              },
              {
                speaker: "Leo",
                jp: "うん、でもあらかじめ会場までのルートも確認したし、準備は万端だよ。",
                markup:
                  "うん、でもあらかじめ{会場|かいじょう}までのルートも{確認|かくにん}したし、{準備|じゅんび}は{万端|ばんたん}だよ。",
                en: "Yeah, but I already checked the route to the test center in advance, so I'm completely ready.",
              },
              {
                speaker: "Mika",
                jp: "すごい成長だよね。かつてはコンビニのレジでも固まってたのに。",
                markup: "すごい{成長|せいちょう}だよね。かつてはコンビニのレジでも{固|かた}まってたのに。",
                en: "That's huge growth, you know. Once upon a time, you used to freeze up even at a convenience store register.",
              },
              {
                speaker: "Leo",
                jp: "もはや昔の僕じゃないからね！……と言いつつ、明日の模試でボロボロだったら笑って。",
                markup:
                  "もはや{昔|むかし}の{僕|ぼく}じゃないからね！……と{言|い}いつつ、{明日|あした}の{模試|もし}でボロボロだったら{笑|わら}って。",
                en: "I'm no longer the old me! ...Though if I get crushed on tomorrow's mock test, feel free to laugh.",
              },
            ],
            punchline: "Confidence in N1 grammar is always one mock exam away from humility.",
          },
        ],
      },
      {
        id: "n1-183-katsute-mohaya",
        heading: "3. かつて & もはや — 'Once Upon a Time' vs. 'No Longer / Already'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To give a narrative real historical or emotional sweep, N1 relies on two iconic adverbs: **`かつて`** (`曾て`) and **`もはや`** (`最早`).",
              "**`かつて`** means **'once / formerly / in the past'**—and it almost always implies that **things are different now**. You can use it as an adverb (`かつてここには海があった`, 'once, there was a sea here') or as a noun modifier **`かつての + Noun`** (`かつてのライバル`, 'a former rival'; `かつてない規模`, 'an unprecedented scale'—a super-frequent N1 collocation!). Unlike casual `昔`, `かつて` has a literary, documentary, or reflective resonance.",
              "**`もはや`** means **'already / by now / no longer'**—with a strong sense that **a point of no return has been crossed**. With a negative predicate, it means 'no longer' (`もはや時間は残っていない`, 'there is no longer any time left'). With a positive predicate, it means 'already / practically' (`もはや手遅れだ`, 'it is already too late'; `もはや家族同然だ`, 'they are practically family by now'). Compared to everyday `もう`, `もはや` is dramatic, decisive, and slightly solemn—perfect for essays, speeches, and movie trailers.",
            ],
          },
          {
            type: "examples",
            title: "Past glory (かつて) & decisive present (もはや)",
            items: [
              {
                jp: "かつては小さな漁村だったこの町も、今では人気の観光地になっている。",
                markup:
                  "かつては{小|ちい}さな{漁村|ぎょそん}だったこの{町|まち}も、{今|いま}では{人気|にんき}の{観光地|かんこうち}になっている。",
                en: "This town, which was once a small fishing village, has now become a popular tourist destination.",
                literal:
                  "This town that formerly was a small fishing village also, by now has become a popular tourist spot.",
              },
              {
                jp: "ここまで証拠がそろっては、もはや言い逃れはできない。",
                markup: "ここまで{証拠|しょうこ}がそろっては、もはや{言|い}い{逃|のが}れはできない。",
                en: "With this much evidence gathered, there is no longer any way to talk your way out of it.",
                literal: "With evidence assembled this far, no longer can make excuses.",
              },
              {
                jp: "数年の歳月を経て、かつてのライバルたちはもはやかけがえのない仲間になっていた。",
                markup:
                  "{数年|すうねん}の{歳月|さいげつ}を{経|へ}て、かつてのライバルたちはもはやかけがえのない{仲間|なかま}になっていた。",
                en: "After several years had passed, the former rivals had by now become irreplaceable comrades.",
                literal:
                  "Passing through several years of time, the former rivals had already become irreplaceable companions.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use もはや for Trivial Everyday 'Already'!",
            wrong: {
              jp: "あ、もはや昼ごはんを食べたよ。",
              markup: "あ、もはや{昼|ひる}ごはんを{食|た}べたよ。",
              literal: "Oh, I have no-longer/solemnly eaten lunch already.",
            },
            right: {
              jp: "あ、もう昼ごはんを食べたよ。",
              markup: "あ、もう{昼|ひる}ごはんを{食|た}べたよ。",
              en: "Oh, I already ate lunch.",
            },
            explanation:
              "**`もはや`** is formal and dramatic—used for decisive shifts, limits, or serious realizations (`もはや手遅れだ`, `もはや無視できない`). For casual 'already', stick to **`もう`**!",
          },
          {
            type: "scene",
            title: "Buchō's Formal Speech",
            location: "Office conference room, Friday afternoon",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "来月の新サービス開始を控えて、今日は最終確認を行います。",
                markup:
                  "{来月|らいげつ}の{新|しん}サービス{開始|かいし}を{控|ひか}えて、{今日|きょう}は{最終確認|さいしゅうかくにん}を{行|おこな}います。",
                en: "With next month's new service launch right ahead, we'll conduct our final check today.",
              },
              {
                speaker: "Sato-san",
                jp: "半年の開発期間を経て、ようやくここまで来ましたね。",
                markup: "{半年|はんとし}の{開発期間|かいはつきかん}を{経|へ}て、ようやくここまで{来|き}ましたね。",
                en: "After six months of development, we've finally made it this far.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "ええ。かつてない挑戦でしたが、もはや成功を疑う者はいません。",
                markup:
                  "ええ。かつてない{挑戦|ちょうせん}でしたが、もはや{成功|せいこう}を{疑|うたが}う{者|もの}はいません。",
                en: "Indeed. It was an unprecedented challenge, yet no one doubts its success any longer.",
              },
              {
                speaker: "Leo",
                jp: "（小声で）部長、かっこよすぎて映画の予告編みたいですね……",
                markup:
                  "（{小声|こごえ}で）{部長|ぶちょう}、かっこよすぎて{映画|えいが}の{予告編|よこくへん}みたいですね……",
                en: "(Whispering) Buchō sounds so cool it's like a movie trailer...",
              },
            ],
            punchline: "Combine を控えて, を経て, かつてない, and もはや, and any Tuesday meeting sounds like an epic.",
          },
        ],
      },
      {
        id: "n1-183-comparison",
        heading: "4. Register & Direction on the Narrative Timeline",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice how every expression in this lesson sits firmly in **polished, written, or formal spoken Japanese**. You will hear them in NHK news broadcasts, company town halls, museum plaques, and JLPT N1 essays. To keep them crystal clear, picture yourself standing at the present moment:",
              "Looking **forward** at an imminent milestone, you prepare **`〜を控えて`** and arrange details **`あらかじめ`**. Looking **backward** over the years or hurdles you already crossed, you say **`〜を経て`** and reflect on how things **`かつて`** used to be. Looking **right at the present**, you mark a decisive threshold with **`もはや`**—and when you invite someone gracefully for a future occasion, you use **`〜折に(は)`**. Together, these six markers let you narrate past, present, and future with the clarity and polish of a seasoned Japanese writer.",
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Spotting N1 Time Frames in Real News",
            body: "Japanese newspaper leads often pack an entire backstory into a single opening sentence: **`長年の交渉を経て`** ('after years of negotiation') + **`来月の開業を控えて`** ('ahead of next month's opening') + **`かつてない規模の`** ('of unprecedented scale'). Once you recognize these building blocks, dense N1 articles unfold smoothly.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "を控えて",
        reading: "をひかえて",
        meaning: "with X right ahead / on the eve of X",
        note: "Noun + を控えて / を控えた + Noun; anticipates an upcoming event.",
      },
      {
        word: "を経て",
        reading: "をへて",
        meaning: "after passing through / via / after (time/process)",
        note: "Noun + を経て; formal marker of elapsed time, stages, or route.",
      },
      {
        word: "折に",
        reading: "おりに",
        meaning: "on the occasion of / when (formal)",
        note: "Verb plain / Noun の + 折に(は); polite and gracious.",
      },
      {
        word: "あらかじめ",
        reading: "あらかじめ",
        meaning: "beforehand / in advance",
        note: "Formal adverb; staple of notices, bookings, and business emails.",
      },
      {
        word: "かつて",
        reading: "かつて",
        meaning: "once / formerly / in the past",
        note: "Also かつての + Noun ('former') and かつてない ('unprecedented').",
      },
      {
        word: "もはや",
        reading: "もはや",
        meaning: "already / by now / no longer (decisive, formal)",
        note: "Signals a dramatic threshold or point of no return.",
      },
      {
        word: "歳月",
        reading: "さいげつ",
        meaning: "years / passage of time (literary)",
        note: "Classic partner of を経て: 長い歳月を経て ('after many years').",
      },
      {
        word: "手遅れ",
        reading: "ておくれ",
        meaning: "too late / past the point of remedy",
        note: "High-frequency partner of もはや: もはや手遅れだ.",
      },
    ],
    miniChecks: [
      {
        id: "n1-183-check-1",
        prompt: "Fill in the blank: 大事な試合（　）、選手たちは緊張した面持ちで練習を続けている。",
        choices: ["を経て", "を控えて", "を限りに", "そばから"],
        answerIndex: 1,
        explanation: "**`を控えて`** means **'with (an upcoming event) right ahead'** (`大事な試合を控えて`).",
      },
      {
        id: "n1-183-check-2",
        prompt: "Fill in the blank: 厳しい審査（　）、ついに新薬の承認が下りた。",
        choices: ["を控えて", "を経て", "を皮切りに", "の折に"],
        answerIndex: 1,
        explanation:
          "**`を経て`** marks **passing through a process, stage, or period of time** (`厳しい審査を経て`, 'after passing through strict screening').",
      },
      {
        id: "n1-183-check-3",
        prompt: "Which phrase means 'an unprecedented scale'?",
        choices: ["もはや規模", "かつてない規模", "あらかじめ規模", "折にの規模"],
        answerIndex: 1,
        explanation:
          "**`かつてない`** (`かつて + ない`) is a high-frequency N1 expression meaning **'unprecedented / never before seen'**.",
      },
      {
        id: "n1-183-check-4",
        prompt: "Which sentence uses もはや naturally?",
        choices: [
          "もはや駅に着いたから、改札で待ってるね。",
          "ここまで被害が広がっては、もはや個人の力では解決できない。",
          "もはや明日テストがある。",
          "もはやコーヒーを一杯飲みたい。",
        ],
        answerIndex: 1,
        explanation:
          "**`もはや`** is formal and decisive, fitting serious realizations like **`もはや個人の力では解決できない`** ('can no longer be solved by an individual alone').",
      },
    ],
    takeaway:
      "Frame formal timelines with narrative polish: **`を控えて`** for events right ahead, **`を経て`** for journeys and stages passed through, **`折に`** and **`あらかじめ`** for gracious business timing, **`かつて`** for 'once upon a time', and **`もはや`** for decisive 'no longer / by now'.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Read formal timelines with を控えて and を経て",
        reason: "Practice parsing news and essay leads that pack an entire backstory into one clause.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 formal adverbs (かつて・もはや・あらかじめ)",
        reason: "Lock in register differences between everyday adverbs and their N1 counterparts.",
      },
    ],
  },

  "dual-actions-katawara-gatera": {
    slug: "dual-actions-katawara-gatera",
    hook: {
      setting:
        "Sunday morning; Kenji-san is roasting beans while drafting a neighborhood essay, and Leo is walking Mochi while picking up milk",
      text: "Humans—especially busy ones in Tokyo—rarely do just one thing at a time. Kenji-san runs a café while writing essays on the side (`経営するかたわら`). Leo takes a walk while picking up milk (`散歩がてら`). Buchō hosts a dinner that doubles as a farewell party (`送別会を兼ねて`). And Mochi naps with the exact same royal posture he has had since kittenhood (`昔ながらの`). Let's master N1's five ways to layer two roles, two errands, or two timelines into one smooth sentence.",
    },
    sections: [
      {
        id: "n1-184-katawara",
        heading: "1. 〜かたわら — Doing a Side Pursuit Alongside Your Main Role",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone balances a **main occupation or long-term responsibility (A)** with a **secondary activity or passion (B)**, N1 uses **`〜かたわら`** (`傍ら`, literally 'at the side of'). Attach it to **Verb dictionary form** or **Noun + の + かたわら**: `会社で働くかたわら、小説を書いている` ('while working at a company, she writes novels on the side') or `育児のかたわら、資格の勉強を続けている` ('alongside raising kids, he keeps studying for a certification').",
              "Here is the key JLPT N1 distinction: **`〜かたわら` is strictly for long-term parallel roles or ongoing side pursuits**, NOT for two simultaneous micro-actions happening in the same five minutes! You cannot say `テレビを見るかたわら、ポテトチップスを食べる` ('eat chips on the side of watching TV'—use `ながら` for that!). Think of `かたわら` as a bio-blurb grammar: 'By day, A; on the side, B.'",
            ],
          },
          {
            type: "examples",
            title: "Main role + side pursuit: 〜かたわら",
            items: [
              {
                jp: "健司さんはカフェを経営するかたわら、地元の雑誌にエッセイを連載している。",
                markup:
                  "{健司|けんじ}さんはカフェを{経営|けいえい}するかたわら、{地元|じもと}の{雑誌|ざっし}にエッセイを{連載|れんさい}している。",
                en: "Alongside running his café, Kenji-san writes a serialized essay column for a local magazine.",
                literal: "At the side of managing a café, Kenji-san serializes essays in a local magazine.",
              },
              {
                jp: "彼女は大学で教鞭をとるかたわら、翻訳家としても活躍している。",
                markup:
                  "{彼女|かのじょ}は{大学|だいがく}で{教鞭|きょうべん}をとるかたわら、{翻訳家|ほんやくか}としても{活躍|かつやく}している。",
                en: "While teaching at a university, she is also active as a translator.",
                literal: "At the side of teaching at university, she is active as a translator too.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-184-gatera-katagata-kanete",
        heading: "2. 〜がてら・〜かたがた・〜を兼ねて — Combining Two Purposes",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now shrink the time scale from a career down to a single outing or event. When you kill two birds with one stone, N1 offers a three-tier ladder of formality:",
              "**`〜がてら`** is the breezy, everyday choice for **combining a casual outing with a side errand**: 'while out doing A, also do B'. Attach it to **Verb ます-stem** or **action Noun**: `散歩がてら牛乳を買ってくる` ('I'll pick up milk while out on a walk') or `遊びがてら様子を見に行く` ('drop by to check in while out visiting'). Notice that A is usually a light, enjoyable, or movement-based activity (`散歩`, `ドライブ`, `買い物`, `花見`).",
              "**`〜かたがた`** is the **formal, polite cousin** of `がてら`, almost exclusively used for **social courtesies, greetings, and business visits**: `お礼かたがたご挨拶に伺いました` ('I came to pay my respects and also express my thanks') or `報告かたがたお目にかかりたい` ('I'd like to meet to give my report as well'). Attach it directly to a **formal action Noun** (`お礼`, `ご挨拶`, `お見舞い`, `報告`).",
              "**`〜を兼ねて`** (`をかねて`) means **'doubling as / serving both purpose A and purpose B'**. It is the cleanest, most versatile choice for **events, spaces, or trips that serve two equal roles**: `送別会を兼ねて食事会を開く` ('hold a dinner party that also serves as a farewell party') or `運動を兼ねて自転車で通勤する` ('commute by bike, doubling as exercise').",
            ],
          },
          {
            type: "examples",
            title: "Three ways to kill two birds with one stone",
            items: [
              {
                jp: "散歩がてら、駅前のパン屋で焼きたてのパンを買ってきた。",
                markup: "{散歩|さんぽ}がてら、{駅前|えきまえ}のパン{屋|や}で{焼|や}きたてのパンを{買|か}ってきた。",
                en: "While out on a walk, I picked up freshly baked bread at the bakery by the station.",
                literal: "Combining with a walk, I bought fresh bread at the station bakery.",
              },
              {
                jp: "先日の御礼かたがた、新年のご挨拶に伺いました。",
                markup:
                  "{先日|せんじつ}の{御礼|おれい}かたがた、{新年|しんねん}のご{挨拶|あいさつ}に{伺|うかが}いました。",
                en: "I came to offer New Year's greetings as well as to thank you for the other day.",
                literal: "Combining with thanks for the other day, I humbly visited for New Year's greetings.",
              },
              {
                jp: "新入社員の歓迎会を兼ねて、部署全員でランチに行った。",
                markup:
                  "{新入社員|しんにゅうしゃいん}の{歓迎会|かんげいかい}を{兼|か}ねて、{部署全員|ぶしょぜんいん}でランチに{行|い}った。",
                en: "The whole department went out for lunch, which also doubled as a welcome party for the new hire.",
                literal: "Doubling as the new employee's welcome party, the whole department went to lunch.",
              },
            ],
          },
          {
            type: "scene",
            title: "Errands, Essays & Double-Purpose Dinners",
            location: "Kenji-san's café, Sunday 10:30 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "おはようございます！散歩がてら、頼まれてた牛乳買ってきましたよ。",
                markup:
                  "おはようございます！{散歩|さんぽ}がてら、{頼|たの}まれてた{牛乳|ぎゅうにゅう}{買|か}ってきましたよ。",
                en: "Good morning! I picked up the milk you asked for while out on my walk.",
              },
              {
                speaker: "Kenji-san",
                jp: "ありがとう、助かるよ。ちょうど今、店を経営するかたわら書いてるエッセイが書き終わったところなんだ。",
                markup:
                  "ありがとう、{助|たす}かるよ。ちょうど{今|いま}、{店|みせ}を{経営|けいえい}するかたわら{書|か}いてるエッセイが{書|か}き{終|お}わったところなんだ。",
                en: "Thanks, you're a lifesaver. I actually just finished the essay I've been writing on the side of running the shop.",
              },
              {
                speaker: "Mika",
                jp: "あ、そういえば来週、高橋部長が試験の激励会を兼ねて食事会を開いてくれるって！",
                markup:
                  "あ、そういえば{来週|らいしゅう}、{高橋部長|たかはしぶちょう}が{試験|しけん}の{激励会|げきれいかい}を{兼|か}ねて{食事会|しょくじかい}を{開|ひら}いてくれるって！",
                en: "Oh, by the way, Buchō Takahashi said he's hosting a dinner next week that doubles as a pep-rally for your exam!",
              },
              {
                speaker: "Leo",
                jp: "えっ、本当ですか！？じゃあ僕もお礼かたがた、手土産を持っていかないと！",
                markup:
                  "えっ、{本当|ほんとう}ですか！？じゃあ{僕|ぼく}もお{礼|れい}かたがた、{手土産|てみやげ}を{持|も}っていかないと！",
                en: "Whoa, really?! Then I'd better bring a small gift as a way of saying thanks too!",
              },
            ],
            punchline:
              "Leo just stacked がてら, かたわら, を兼ねて, and かたがた in thirty seconds without breaking a sweat.",
          },
        ],
      },
      {
        id: "n1-184-nagarani",
        heading: "3. 〜ながらに・〜ながらの — Unchanged As-Is / From Birth",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet a poetic cousin of `ながら` that does *not* mean 'while doing X': **`〜ながらに`** (adverbial) and **`〜ながらの`** (noun modifier). Together they mean **'remaining just as it was / unchanged from that state / from birth'**.",
              "You will encounter this pattern in cherished, evocative collocations across Japanese literature, travel writing, and everyday speech: **`昔ながらの製法`** ('traditional, old-fashioned method, unchanged from the old days'), **`生まれながらの天才`** ('a born genius—a genius from birth'), **`涙ながらに語る`** ('speak through tears / while in tears'), and **`居ながらにして`** ('without even leaving one's seat / from the comfort of home').",
              "Notice how `〜ながらに / 〜ながらの` freezes a state in place—tradition preserved across centuries, a talent carried from birth, or emotion held throughout a speech. It is compact, vivid, and unmistakably N1.",
            ],
          },
          {
            type: "examples",
            title: "Unchanged states & classic collocations",
            items: [
              {
                jp: "この老舗の和菓子屋は、昔ながらの製法を今も守り続けている。",
                markup:
                  "この{老舗|しにせ}の{和菓子屋|わがしや}は、{昔|むかし}ながらの{製法|せいほう}を{今|いま}も{守|まも}り{続|つづ}けている。",
                en: "This long-established Japanese sweets shop still preserves its traditional, old-fashioned method to this day.",
                literal: "This old wagashi shop continues protecting the as-of-old manufacturing method even now.",
              },
              {
                jp: "彼女は涙ながらに、支えてくれた家族への感謝を語った。",
                markup:
                  "{彼女|かのじょ}は{涙|なみだ}ながらに、{支|ささ}えてくれた{家族|かぞく}への{感謝|かんしゃ}を{語|かた}った。",
                en: "Through tears, she spoke of her gratitude to the family who had supported her.",
                literal: "Remaining in tears, she spoke gratitude toward her supporting family.",
              },
              {
                jp: "インターネットのおかげで、自宅に居ながらにして世界中の美術館を見学できる。",
                markup:
                  "インターネットのおかげで、{自宅|じたく}に{居|い}ながらにして{世界中|せかいじゅう}の{美術館|びじゅつかん}を{見学|けんがく}できる。",
                en: "Thanks to the internet, you can tour museums around the world without even leaving home.",
                literal: "Thanks to the internet, remaining seated at home, one can tour museums worldwide.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜かたわら for Short Everyday Multitasking!",
            wrong: {
              jp: "音楽を聴くかたわら、皿を洗った。",
              markup: "{音楽|おんがく}を{聴|き}くかたわら、{皿|さら}を{洗|あら}った。",
              literal: "Alongside the long-term career of listening to music, I washed dishes.",
            },
            right: {
              jp: "音楽を聴きながら、皿を洗った。",
              markup: "{音楽|おんがく}を{聴|き}きながら、{皿|さら}を{洗|あら}った。",
              en: "I washed the dishes while listening to music.",
            },
            explanation:
              "**`〜かたわら`** is strictly for **long-term parallel roles** (working + writing, studying + working part-time). For short simultaneous actions, use plain **`〜ながら`**!",
          },
          {
            type: "scene",
            title: "Traditional Pudding & Born Nappers",
            location: "Kenji-san's café, afternoon break",
            lines: [
              {
                speaker: "Mika",
                jp: "うわあ、このプリン、昔ながらの固めタイプだ！最高！",
                markup: "うわあ、このプリン、{昔|むかし}ながらの{固|かた}めタイプだ！{最高|さいこう}！",
                en: "Whoa, this pudding is the old-fashioned firm style! The best!",
              },
              {
                speaker: "Kenji-san",
                jp: "先代から受け継いだレシピをそのまま作ってるからね。",
                markup: "{先代|せんだい}から{受|う}け{継|つ}いだレシピをそのまま{作|つく}ってるからね。",
                en: "I make it straight from the recipe handed down from the previous owner.",
              },
              {
                speaker: "Leo",
                jp: "見てください、もちは窓際で丸くなって……あれは生まれながらの昼寝の達人ですね。",
                markup:
                  "{見|み}てください、もちは{窓際|まどぎわ}で{丸|まる}くなって……あれは{生|う}まれながらの{昼寝|ひるね}の{達人|たつじん}ですね。",
                en: "Look at Mochi curled up by the window... that is a born master of napping.",
              },
              {
                speaker: "Mika",
                jp: "ほんと、居ながらにして癒やしを届けてくれるよね。",
                markup: "ほんと、{居|い}ながらにして{癒|い}やしを{届|とど}けてくれるよね。",
                en: "Seriously, he delivers comfort without even moving from his spot.",
              },
            ],
            punchline: "Some talents are studied for years; Mochi's are strictly 生まれながら.",
          },
        ],
      },
      {
        id: "n1-184-comparison",
        heading: "4. Choosing the Right Dual-Action Pattern",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When two activities or states overlap in Japanese, N1 expects you to match both the **time scale** and the **social register**. For **two long-term roles** (a day job plus a creative passion or study goal), use **`〜かたわら`**. For **a casual outing plus a quick side errand**, use **`〜がてら`**. For **a formal business or social visit** combining thanks and greetings, upgrade to **`〜かたがた`**.",
              "When **a single event, trip, or object serves two equal purposes**, reach for **`〜を兼ねて`**. And when you want to describe **a state preserved unchanged from the past or from birth**, use **`〜ながらに / 〜ながらの`** (`昔ながらの`, `生まれながらの`, `涙ながらに`, `居ながらにして`). Master this five-way map, and you can express any layered action, dual-purpose gathering, or enduring tradition in Japanese with effortless N1 nuance and natural register control. Next time you read a Japanese magazine profile or business invitation, watch how smoothly these five connectors pack two worlds into one clause.",
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Comparison: Time Scale & Formality",
            body: "• **Long-term main role + side pursuit** → `〜かたわら`\n• **Casual outing + side errand** → `〜がてら`\n• **Formal courtesy visit (two purposes)** → `〜かたがた`\n• **Event / trip / space doubling as B** → `〜を兼ねて`\n• **Unchanged state / from birth** → `〜ながらに / 〜ながらの`",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "かたわら",
        reading: "かたわら",
        meaning: "alongside / on the side of (a main role)",
        note: "Verb dict / Noun の + かたわら; long-term parallel pursuits only.",
      },
      {
        word: "がてら",
        reading: "がてら",
        meaning: "while out doing A, also doing B (casual)",
        note: "Verb ます-stem / Noun + がてら; e.g., 散歩がてら.",
      },
      {
        word: "かたがた",
        reading: "かたがた",
        meaning: "combining with / also for the purpose of (formal)",
        note: "Formal action Noun + かたがた; e.g., お礼かたがた.",
      },
      {
        word: "を兼ねて",
        reading: "をかねて",
        meaning: "doubling as / serving both purposes",
        note: "Noun + を兼ねて; versatile for events, trips, and dual-purpose spaces.",
      },
      {
        word: "昔ながらの",
        reading: "むかしながらの",
        meaning: "traditional / unchanged from the old days",
        note: "Classic 〜ながらの collocation; also 生まれながらの, 涙ながらに.",
      },
      {
        word: "居ながらにして",
        reading: "いながらにして",
        meaning: "without even leaving one's seat / from home",
        note: "Fixed N1 idiom using 〜ながらに.",
      },
      {
        word: "老舗",
        reading: "しにせ",
        meaning: "long-established traditional shop",
        note: "Frequent partner of 昔ながらの製法 ('traditional method').",
      },
      {
        word: "教鞭をとる",
        reading: "きょうべんをとる",
        meaning: "to teach / stand at the lectern (formal)",
        note: "Formal N1 idiom often paired with かたわら.",
      },
    ],
    miniChecks: [
      {
        id: "n1-184-check-1",
        prompt: "Fill in the blank: 彼は会社で働く（　）、週末にボランティア活動をしている。",
        choices: ["がてら", "かたがた", "かたわら", "ながらに"],
        answerIndex: 2,
        explanation:
          "**`かたわら`** expresses doing a **long-term side pursuit** alongside a main job or responsibility (`会社で働くかたわら`).",
      },
      {
        id: "n1-184-check-2",
        prompt: "Which phrase is most appropriate for a formal business visit combining thanks and greetings?",
        choices: [
          "お礼がてらご挨拶に伺いました。",
          "お礼かたがたご挨拶に伺いました。",
          "お礼かたわらご挨拶に伺いました。",
          "お礼ながらにご挨拶に伺いました。",
        ],
        answerIndex: 1,
        explanation:
          "**`かたがた`** is the formal, courteous choice for business and social visits (`お礼かたがたご挨拶に伺いました`).",
      },
      {
        id: "n1-184-check-3",
        prompt: "Fill in the blank: 運動（　）、毎日一駅分歩くことにしている。",
        choices: ["を兼ねて", "かたがた", "ながらに", "を限りに"],
        answerIndex: 0,
        explanation:
          "**`を兼ねて`** means **'doubling as / serving two purposes'** (`運動を兼ねて`, 'for exercise as well').",
      },
      {
        id: "n1-184-check-4",
        prompt: "What does 「生まれながらの才能」 mean?",
        choices: [
          "A talent acquired after many years of training",
          "A natural talent one has had from birth",
          "A talent practiced on the side of a day job",
          "A talent that disappeared in childhood",
        ],
        answerIndex: 1,
        explanation:
          "**`生まれながらの`** means **'from birth / innate / born'** (`生まれながらの才能`, 'a natural-born talent').",
      },
    ],
    takeaway:
      "Layer roles, errands, and states effortlessly: **`かたわら`** for long-term side pursuits, **`がてら`** for casual double-errands, **`かたがた`** for formal courteous visits, **`を兼ねて`** for dual-purpose events, and **`ながらに / ながらの`** for unchanged states from the past or from birth.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare かたわら, がてら, かたがた, and を兼ねて",
        reason: "See how formality and time scale determine which dual-action pattern sounds natural.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice classic ながらの / ながらに idioms",
        reason: "Lock in 昔ながらの, 生まれながらの, 涙ながらに, and 居ながらにして.",
      },
    ],
  },
};
