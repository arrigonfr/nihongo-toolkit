/**
 * JLPT N1 Lessons — Batch 3 (Lessons 165–168).
 *
 * Covers:
 * - Lesson 165: No Need To & Formal Permission (までもない・には当たらない・には及ばない・ても差し支えない・ただ〜のみだ)
 * - Lesson 166: Worthy Of, Bearable & Easy to Imagine (に足る・に値する・に耐える・に難くない)
 * - Lesson 167: Not Entirely Impossible & Wistful Hopes (ないものでもない・ないとも限らない・と言えなくもない・ないものか)
 * - Lesson 168: Not in the Least & Never Once (でも何でもない・やしない・ためしがない・うちに入らない)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "no-need-mademonai-ataranai": {
    slug: "no-need-mademonai-ataranai",
    hook: {
      setting:
        "Tokyo Office Break Area · Wednesday afternoon · A new intern panicking over a single typo in an internal draft—and Sato-san calming him down with N1's coolest understated register",
      text: "When a brand-new intern accidentally spelled 'Kichijōji' wrong in an internal draft, he looked ready to resign on the spot. Sato-san simply handed him a warm cup of roasted green tea and delivered a masterclass in JLPT N1's calm, understated poise: 'It's nothing worth apologizing over (`謝るほどのことではない`),' 'there's no need to go so far as rewriting the whole deck (`作り直すまでもない`),' 'it's not even worth worrying about (`心配には及ばない`),' 'it's hardly surprising on your first week (`驚くには当たらない`),' 'you may go ahead and send the fixed version as is (`そのまま送っても差し支えない`),' and 'all we can do now is laugh it off (`ただ笑うのみだ`).' Six poised N1 expressions that turn panic into cool professionalism!",
    },
    sections: [
      {
        id: "mademonai-hodonokoto",
        heading: "1. 'No Need to Go That Far': 〜までもない / 〜までもなく and 〜ほどのことではない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In everyday Japanese, `〜なくてもいい` means 'you don't have to.' When you want to add that crisp, reassuring nuance of **'there is no need to go to all the trouble of doing X—it's trivial or obvious!'**, JLPT N1 uses **`Verb dictionary form + までもない`** (`までもない`) and its adverbial partner **`Verb dictionary form + までもなく`** (`までもなく`)!",
              "Look at how naturally **`までもない`** shrinks an oversized worry down to size: `わざわざタクシーに乗るまでもない、歩いて五分だよ` (no need to go so far as taking a taxi—it's a five-minute walk!); `こんな小さな傷、病院へ行くまでもないよ` (for a tiny scratch like this, there's no need to go all the way to the hospital!). And its written cousin **`までもなく`** shines in one iconic N1 set phrase: **`言うまでもなく`** ('needless to say / it goes without saying that...'). You will spot `言うまでもなく` and `調べるまでもなく` ('without even needing to look it up') in practically every Japanese editorial and business report!",
              "Right beside it sits **`Verb dictionary form / Noun + ほどのことではない`** (`ほどのことではない`), meaning **'it's nothing so serious as to warrant X / it's not a big enough deal to...'** It is the ultimate warm Japanese brush-off when someone thanks you excessively or apologizes over a tiny slip: **`お礼を言われるほどのことではありません`** (it's nothing worth being thanked for—think nothing of it!), **`謝るほどのことじゃないよ`** (it's nothing to apologize over!). Keeping both **`までもない`** and **`ほどのことではない`** in your pocket lets you reassure colleagues and friends with effortless Japanese grace.",
            ],
          },
          {
            type: "examples",
            title: "Shrinking Unnecessary Fuss Down to Size",
            items: [
              {
                jp: "社内用の下書きの誤字くらい、わざわざ会議を開いて謝罪するまでもないよ。",
                markup:
                  "{社内用|しゃないよう}の{下書|したが}きの{誤字|ごじ}くらい、わざわざ{会議|かいぎ}を{開|ひら}いて{謝罪|しゃざい}するまでもないよ。",
                en: "For a typo in an internal draft, there's no need to go so far as calling a meeting to apologize!",
                literal: "Internal-use draft typo about, purposely meeting opening apologize-extent-not-exists.",
              },
              {
                jp: "言うまでもなく、日々の小さな確認の積み重ねが大きな信頼につながる。",
                markup:
                  "{言|い}うまでもなく、{日々|ひび}の{小|ちい}さな{確認|かくにん}の{積|つ}み{重|かさ}ねが{大|おお}きな{信頼|しんらい}につながる。",
                en: "Needless to say, piling up small daily checks leads to lasting trust.",
                literal: "Saying-extent-not-existing, daily small checks' accumulation big trust to-connects.",
              },
              {
                jp: "ちょっと道案内をしただけですから、そんなにお礼を言われるほどのことではありません。",
                markup:
                  "ちょっと{道案内|みちあんない}をしただけですから、そんなにお{礼|れい}を{言|い}われるほどのことではありません。",
                en: "I only gave you quick directions, so it's really nothing worth thanking me so much over!",
                literal: "A-little directions did only because, that-much thanks be-said extent-matter is-not.",
              },
              {
                jp: "少し喉がイガイガするだけだから、仕事を休むほどのことじゃないよ。",
                markup:
                  "{少|すこ}し{喉|のど}がイガイガするだけだから、{仕事|しごと}を{休|やす}むほどのことじゃないよ。",
                en: "My throat is just a tiny bit scratchy, so it's nothing serious enough to take off work over.",
                literal: "Slightly throat scratchy-feels only because, work rest extent-matter is-not.",
              },
            ],
          },
        ],
      },
      {
        id: "ataranai-oyobanai-sashitsukaenai",
        heading:
          "2. Unwarranted, Unnecessary, Permitted & 'Only': 〜には当たらない, 〜には及ばない, 〜ても差し支えない, and ただ〜のみだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now compare two sleek formal twins that both mean 'there is no need to / it is not warranted': **`V-dict / Action Noun + には当たらない`** (`にはあたらない`) and **`V-dict / Action Noun + には及ばない`** (`にはおよばない`)!",
              "**`〜には当たらない`** specifically means **'does not warrant [that emotional reaction or judgment]!'** It pairs almost exclusively with reaction verbs like **`驚くには当たらない`** (hardly surprising—given the facts!), **`非難するには当たらない`** (doesn't deserve criticism), and **`嘆くには当たらない`** (no reason to lament). Meanwhile, **`〜には及ばない`** means **'there is no need to go to the trouble of [doing X]'**—especially in polite, reassuring classics like **`ご心配には及びません`** (there is no need for you to worry at all!) and **`お詫びには及びません`** (no apology is necessary!). Notice also a second famous meaning of `に及ばない`: 'cannot match / falls short of' (`彼の技術には到底及ばない` — I cannot possibly match his skill!).",
              "Next, meet the ultra-polite business-email permission phrase **`Verb て-form + も差し支えない`** (`てもさしつかえない` — literally 'even if you do X, there is no hindrance/problem'). It is the formal executive upgrade of `〜てもいいです`: `お急ぎであれば、先にメールでお送りいただいても差し支えありません` (if you are in a hurry, you may feel free to send it by email first); `匿名でご回答いただいても差し支えございません` (you may answer anonymously without any problem). Using `差し支えなければ` ('if it's no trouble / if you don't mind') before a delicate question is pure Tokyo workplace gold!",
              "Finally, close a solemn or decisive thought with **`ただ + Verb-dict + のみだ`** (`ただ〜のみだ`), meaning **'all we can do now is X / nothing remains but to X!'** `できる限りの準備はした。あとはただ本番で全力を尽くすのみだ` (we've done all the preparation we can; now all that remains is to give it our all on the big day!). Together, these six N1 expressions give you calm, commanding control over understatement, reassurance, polite permission, and quiet resolve in any Japanese workplace or speech.",
            ],
          },
          {
            type: "examples",
            title: "Calm Reassurance, Executive Permission & Quiet Resolve",
            items: [
              {
                jp: "あれだけ毎日練習していたのだから、彼女が大会で優勝しても驚くには当たらない。",
                markup:
                  "あれだけ{毎日|まいにち}{練習|れんしゅう}していたのだから、{彼女|かのじょ}が{大会|たいかい}で{優勝|ゆうしょう}しても{驚|おどろ}くには{当|あ}たらない。",
                en: "Considering how hard she practiced every single day, it's hardly surprising that she won the tournament.",
                literal:
                  "That-much every-day practicing-was because, she tournament at wins-even to-be-surprised does-not-warrant.",
              },
              {
                jp: "今回の件はすでに解決しておりますので、どうぞご心配には及びません。",
                markup:
                  "{今回|こんかい}の{件|けん}はすでに{解決|かいけつ}しておりますので、どうぞご{心配|しんぱい}には{及|およ}びません。",
                en: "This matter has already been resolved, so please, there is no need for you to worry at all.",
                literal: "This-time matter already resolved-is because, please honored-worry to does-not-reach.",
              },
              {
                jp: "差し支えなければ、今回の転職の理由を少しお聞かせいただけますか。",
                markup:
                  "{差|さ}し{支|つか}えなければ、{今回|こんかい}の{転職|てんしょく}の{理由|りゆう}を{少|すこ}しお{聞|き}かせいただけますか。",
                en: "If you don't mind, could you share a little about your reason for changing jobs this time?",
                literal: "Hindrance-if-none, this-time job-change's reason a-little could-you-let-me-hear?",
              },
              {
                jp: "書類はすべて提出し終えた。あとはただ合格発表を待つのみだ。",
                markup:
                  "{書類|しょるい}はすべて{提出|ていしゅつ}し{終|お}えた。あとはただ{合格発表|ごうかくはっぴょう}を{待|ま}つのみだ。",
                en: "I've finished submitting every single document. Now all that remains is to wait for the results announcement.",
                literal: "Documents all finished-submitting. Rest merely passing-announcement waiting-only is.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Mix Up には当たらない (Reaction) with には及ばない (Action)!",
            wrong: {
              jp: "軽い風邪ですから、わざわざお見舞いに来るには当たりません。",
              markup: "{軽|かる}い{風邪|かぜ}ですから、わざわざお{見舞|みま}いに{来|く}るには{当|あ}たりません。",
              literal: "Because it's a mild cold, it does not warrant the judgment of coming to visit.",
            },
            right: {
              jp: "軽い風邪ですから、わざわざお見舞いに来るには及びません（／来るまでもありません）。",
              markup:
                "{軽|かる}い{風邪|かぜ}ですから、わざわざお{見舞|みま}いに{来|く}るには{及|およ}びません（／{来|く}るまでもありません）。",
              en: "It's just a mild cold, so there's no need to go out of your way to visit me.",
            },
            explanation:
              "Use **`には当たらない`** for emotional reactions or criticisms (`驚く`, `非難する`, `嘆く`). Use **`には及ばない`** or **`までもない`** for unnecessary actions (`来る`, `心配する`, `謝る`).",
          },
        ],
      },
      {
        id: "intern-typo-scene",
        heading: "3. Story Scene: Rescuing the Panicked Intern",
        blocks: [
          {
            type: "scene",
            title: "The Great Internal Draft Typo",
            location: "Tokyo Office Break Area · Wednesday, 3:10 PM",
            lines: [
              {
                speaker: "Intern",
                jp: "佐藤さん、レオさん、大変です！さっき共有した社内向けスライドに誤字が二箇所もありました！本当に申し訳ありません！",
                markup:
                  "{佐藤|さとう}さん、レオさん、{大変|たいへん}です！さっき{共有|きょうゆう}した{社内向|しゃないむ}けスライドに{誤字|ごじ}が{二箇所|にかしょ}もありました！{本当|ほんとう}に{申|もう}し{訳|わけ}ありません！",
                en: "Sato-san, Leo-san, it's a disaster! The internal slides I just shared had two typos! I'm truly sorry!",
              },
              {
                speaker: "Sato-san",
                jp: "はは、落ち着いて！まだ社内レビュー用の下書きだから、そんなに真っ青になって謝るほどのことじゃないよ。心配には及ばないから。",
                markup:
                  "はは、{落|お}ち{着|つ}いて！まだ{社内|しゃない}レビュー{用|よう}の{下書|したが}きだから、そんなに{真|ま}っ{青|さお}になって{謝|あやま}るほどのことじゃないよ。{心配|しんぱい}には{及|およ}ばないから。",
                en: "Haha, take a breath! It's still just a draft for internal review, so it's nothing to turn pale and apologize over. There's no need to worry at all.",
              },
              {
                speaker: "Leo",
                jp: "そうそう！初週で誤字の一つや二つ、驚くには当たりませんよ！ファイルを作り直すまでもないので、そのまま修正版を上書きしても差し支えありませんよ。",
                markup:
                  "そうそう！{初週|しょしゅう}で{誤字|ごじ}の{一|ひと}つや{二|ふた}つ、{驚|おどろ}くには{当|あ}たりませんよ！ファイルを{作|つく}り{直|なお}すまでもないので、そのまま{修正版|しゅうせいばん}を{上書|うわが}きしても{差|さ}し{支|つか}えありませんよ。",
                en: "Exactly! A typo or two in your first week is hardly surprising! There's no need to rebuild the file—it's totally fine to overwrite it with the fixed version as is.",
              },
            ],
            punchline:
              "The intern exhaled so loudly that everyone at the adjacent desks laughed—and Leo realized he had officially graduated from 'panicked rookie' to 'calm senior.'",
          },
        ],
      },
      {
        id: "exam-eve-scene",
        heading: "4. Story Scene: The Night Before the Big Presentation",
        blocks: [
          {
            type: "scene",
            title: "All That Remains Is to Trust Your Prep",
            location: "Kissaten Kohaku · Thursday evening",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、明日の全社プレゼン、準備はばっちり？まだスライド直すの？",
                markup:
                  "レオ、{明日|あした}の{全社|ぜんしゃ}プレゼン、{準備|じゅんび}はばっちり？まだスライド{直|なお}すの？",
                en: "Leo, are you all set for tomorrow's all-hands presentation? Are you still tweaking the slides?",
              },
              {
                speaker: "Leo",
                jp: "いや、言うまでもなく細かい所はきりがないけど、もう十分やり切りました。あとはただ本番で堂々と話すのみです！",
                markup:
                  "いや、{言|い}うまでもなく{細|こま}かい{所|ところ}はきりがないけど、もう{十分|じゅうぶん}やり{切|き}りました。あとはただ{本番|ほんばん}で{堂々|どうどう}と{話|はな}すのみです！",
                en: "Nope—needless to say, you could tweak tiny details forever, but I've done plenty. Now all that remains is to speak confidently on stage!",
              },
              {
                speaker: "Kenji-san",
                jp: "よし、その気構えなら心配には及ばんな！もし差し支えなければ、本番前に一杯うちで深煎りを飲んでいくといい。",
                markup:
                  "よし、その{気構|きがま}えなら{心配|しんぱい}には{及|およ}ばんな！もし{差|さ}し{支|つか}えなければ、{本番前|ほんばんまえ}に{一杯|いっぱい}うちで{深煎|ふかい}りを{飲|の}んでいくといい。",
                en: "Good, with that attitude there's no need to worry at all! If you don't mind, stop by for a cup of dark roast before you go on!",
              },
            ],
            punchline:
              "Leo closed his laptop with a grin—knowing that calm understatement is the surest sign of true readiness.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Six Understated N1 Expressions",
            body: "• **V-dict + までもない / までもなく**: 'No need to go so far as...' (`言うまでもなく` = needless to say).\n• **V-dict / N + ほどのことではない**: 'Nothing big enough to warrant...' (`謝るほどのことではない`).\n• **V-dict / N + には当たらない**: 'Does not warrant [reaction/criticism]' (`驚くには当たらない`).\n• **V-dict / N + には及ばない**: 'No need to trouble yourself with...' (`ご心配には及びません`).\n• **V-て + も差し支えない**: Formal 'may feel free to / no hindrance' (`差し支えなければ`).\n• **ただ + V-dict + のみだ**: Solemn 'all that remains is to...' (`ただ待つのみだ`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "誤字",
        reading: "ごじ",
        meaning: "typo; misprinted character",
        note: "誤字脱字 = typos and missing characters",
      },
      {
        word: "差し支えない",
        reading: "さしつかえない",
        meaning: "no problem; no hindrance (formal)",
        note: "差し支えなければ = if you don't mind",
      },
      { word: "非難", reading: "ひなん", meaning: "criticism; condemnation; blame", note: "非難するには当たらない" },
      {
        word: "上書き",
        reading: "うわがき",
        meaning: "overwriting (a file)",
        note: "Everyday IT & office verb (する)",
      },
      {
        word: "匿名",
        reading: "とくめい",
        meaning: "anonymous; anonymity",
        note: "匿名で回答する = answer anonymously",
      },
      {
        word: "堂々と",
        reading: "どうどうと",
        meaning: "confidently; boldly; with poise",
        note: "堂々と話す = speak with confidence",
      },
      { word: "気構え", reading: "きがまえ", meaning: "mental readiness; attitude", note: "Similar to 心構え" },
      { word: "お見舞い", reading: "おみまい", meaning: "visiting someone who is ill", note: "お見舞いに行く" },
    ],
    miniChecks: [
      {
        id: "n1-165-check-1",
        prompt: "Which phrase naturally means 'needless to say' at the start of an essay sentence?",
        choices: ["言うには及ばず", "言うまでもなく", "言うほどのことではなく", "言っても差し支えなく"],
        answerIndex: 1,
        explanation:
          "**`言うまでもなく`** is the classic JLPT N1 set phrase meaning 'needless to say / it goes without saying.'",
      },
      {
        id: "n1-165-check-2",
        prompt: "Fill in the blank: 彼がこれだけ努力したのだから、合格しても（　）。",
        choices: ["驚くには当たらない", "驚くまでもなく", "驚いても差し支えない", "ただ驚くのみだ"],
        answerIndex: 0,
        explanation: "**`驚くには当たらない`** means 'it is hardly surprising / does not warrant surprise.'",
      },
      {
        id: "n1-165-check-3",
        prompt: "What does 「お気になさらないでください。ご心配には及びません」 communicate?",
        choices: [
          "You cannot match my level of worry.",
          "Please don't mind—there is no need for you to worry at all.",
          "All we can do now is worry.",
          "It is surprising that you are worried.",
        ],
        answerIndex: 1,
        explanation:
          "**`ご心配には及びません`** is a polite, reassuring formal way of saying 'there is no need to worry.'",
      },
      {
        id: "n1-165-check-4",
        prompt: "Which phrase politely asks permission before a personal question in a formal setting?",
        choices: ["差し支えなければ", "驚くには当たらなければ", "ただ聞けばのみだ", "ほどのことではなければ"],
        answerIndex: 0,
        explanation:
          "**`差し支えなければ`** ('if it causes no inconvenience / if you don't mind') is the gold standard of polite N1 cushioning.",
      },
    ],
    takeaway:
      "Master N1's calm, understated register: shrink unnecessary fuss with **`までもない / ほどのことではない`**, dismiss unwarranted reactions with **`には当たらない`**, reassure politely with **`には及ばない`**, grant formal permission with **`ても差し支えない`**, and express quiet resolve with **`ただ〜のみだ`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare には当たらない vs. には及ばない",
        reason: "Inspect paired sentences to lock in the reaction-vs.-action distinction tested on JLPT N1.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review polite workplace vocabulary",
        reason: "Practice 誤字, 匿名, 上書き, and 差し支えない for real Japanese emails and meetings.",
      },
    ],
  },

  "worthy-of-nitaru-niatai": {
    slug: "worthy-of-nitaru-niatai",
    hook: {
      setting:
        "Kichijōji Film Club & Dinner · Saturday night · Reviewing an unforgettable ramen masterpiece ('worthy of praise' — `賞賛に値する`) right after surviving a disastrous movie sequel ('unbearable to watch' — `見るに耐えない`)",
      text: "Leo and Mika had just walked out of a cinema in Kichijōji after sitting through a bafflingly bad action sequel. Over steaming bowls of handmade ramen next door, Mika summed up the entire evening using four crisp JLPT N1 evaluation gems: the movie's plot was **'unbearable to watch'** (`見るに耐えない`), its minor continuity goofs were **'not even worth mentioning'** (`取るに足らない`), the ramen chef's broth was **'truly worthy of praise'** (`賞賛に値する`), and it was **'easy to imagine'** (`想像に難くない`) why the shop had a line around the block. Four sleek `〜に + Verb` evaluators that make your Japanese reviews and essays sound razor-sharp!",
    },
    sections: [
      {
        id: "nitaru-niatai",
        heading: "1. Worthy, Unworthy & Deserving of Merit: 〜に足る, 〜に足らない, and 〜に値する",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To judge whether someone or something **measures up to a high standard**, JLPT N1 gives you two formal siblings: **`V-dict / Noun + に足る / に足りる`** (`にたる / にたりる`, negative **`に足らない / に足りない`**) and **`V-dict / Noun + に値する`** (`にあたいする`).",
              "**`〜に足る`** literally means 'sufficient for X'—so it translates as **'worthy of / enough to merit X.'** You see it constantly in formal evaluations and character references: **`信頼に足る人物`** (a person worthy of trust), **`尊敬に足る行動`** (conduct worthy of respect), **`満足するに足る結果`** (a result sufficient to satisfy). Its negative twin **`〜に足らない / 〜に足りない`** is even more famous thanks to one iconic N1 idiom: **`取るに足らない`** (`とるにたらない` — 'trivial / beneath notice / not even worth picking up!'), as in `取るに足らない小さなミス` (a trivial little mistake not worth fussing over) or `恐れるに足らない` (nothing to fear!).",
              "**`〜に値する`** literally means 'matches the value of X'—so it means **'truly deserves / is worthy of [praise, respect, attention, or criticism]!'** While `に足る` says something *meets the threshold*, **`に値する`** feels even warmer and more admiring—putting a genuine spotlight on **merit**: **`賞賛に値する`** (worthy of high praise), **`注目に値する`** (deserving of attention), **`特筆に値する`** (noteworthy / worth special mention), and **`批判に値する`** (deserving of criticism). Both patterns shine in book reviews, news analyses, and JLPT N1 reading passages!",
              "Notice a super practical distinction when you write or read Japanese evaluations: **`に足る`** often asks whether someone or something **clears a baseline bar of reliability or seriousness** (`信頼に足る人物`, `取るに足らない噂`), whereas **`に値する`** steps up to **award genuine merit, admiration, or serious scrutiny** (`賞賛に値する`, `特筆に値する`). Pairing them lets you separate trivial noise from true excellence in a single crisp sentence!",
            ],
          },
          {
            type: "examples",
            title: "Measuring Merit, Trustworthiness & Triviality",
            items: [
              {
                jp: "佐藤さんはどんな困難な場面でも冷静で、心から信頼に足るリーダーだ。",
                markup:
                  "{佐藤|さとう}さんはどんな{困難|こんなん}な{場面|ばめん}でも{冷静|れいせい}で、{心|こころ}から{信頼|しんらい}に{足|た}るリーダーだ。",
                en: "Sato-san stays calm in any difficult situation and is a leader truly worthy of wholehearted trust.",
                literal: "Sato-san any difficult scene in-even calm-being, heart-from trust to-suffice leader is.",
              },
              {
                jp: "そんな取るに足らない噂話に振り回される必要はないよ。",
                markup:
                  "そんな{取|と}るに{足|た}らない{噂話|うわさばなし}に{振|ふ}り{回|まわ}される{必要|ひつよう}はないよ。",
                en: "There's no need to get jerked around by such trivial gossip!",
                literal: "Such to-pick-up not-suffice gossip by be-swayed need not-exists.",
              },
              {
                jp: "このラーメン店のスープの深みと丁寧な仕事ぶりは、まさに賞賛に値する。",
                markup:
                  "このラーメン{店|てん}のスープの{深|ふか}みと{丁寧|ていねい}な{仕事|しごと}ぶりは、まさに{賞賛|しょうさん}に{値|あたい}する。",
                en: "The depth of this ramen shop's broth and their meticulous craftsmanship are truly worthy of praise.",
                literal: "This ramen-shop's soup depth and careful work-style, truly praise to-deserve.",
              },
              {
                jp: "若手研究者が発表した新しい省エネ技術は、世界的な注目に値する成果だ。",
                markup:
                  "{若手|わかて}{研究者|けんきゅうしゃ}が{発表|はっぴょう}した{新|あたら}しい{省|しょう}エネ{技術|ぎじゅつ}は、{世界的|せかいてき}な{注目|ちゅうもく}に{値|あたい}する{成果|せいか}だ。",
                en: "The new energy-saving technology announced by the young researcher is an achievement worthy of global attention.",
                literal:
                  "Young researcher announced new energy-saving tech, global attention to-deserve achievement is.",
              },
            ],
          },
        ],
      },
      {
        id: "nitaeru-nikatakunai",
        heading: "2. Built to Endure vs. Unbearable & Easy to Imagine: 〜に耐える / 〜に耐えない and 〜に難くない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two more sleek `〜に + Verb/Adj` N1 evaluators: **`〜に耐える / 〜に耐えない`** (`にたえる / にたえない`) and **`〜に難くない`** (`にかたくない`)!",
              "**`V-dict / Noun + に耐える`** means **'strong/good enough to withstand or hold up to X!'** You see it in both physical durability (`激しい揺れに耐える建築` — architecture able to withstand violent shaking) and artistic/intellectual quality (`長年の鑑賞に耐える名作` — a masterpiece that holds up to years of viewing; `厳しい批判に耐える論文` — a thesis that stands up to rigorous critique). Flip it to the negative **`〜に耐えない`** (`にたえない`) and you get **two dramatic N1 meanings**: (1) **'Too awful/painful to bear watching/hearing!'** (**`見るに耐えない`** — unbearable to watch; **`聞くに耐えない`** — unbearable to listen to), and (2) **With emotion nouns (`感謝`, `遺憾`, `同情`), 'overwhelmed with / deeply filled with!'** (**`感謝に耐えない`** — deeply grateful beyond words; **`遺憾に耐えない`** — deeply regrettable!). Context makes the split 100% obvious: `見る・聞く` = awful; `感謝・遺憾` = overwhelming emotion!",
              "Finally, **`V-dict / Action Noun + に難くない`** (`にかたくない` — literally 'not difficult to X') is a refined, understated way of saying **'it is easy to imagine / easy to guess!'** It appears almost exclusively with mental-inference verbs like **`想像に難くない`** (not hard to imagine) and **`推察に難くない`** (easy to surmise): `当時の彼の苦労は想像に難くない` (it is not hard to imagine the hardships he faced back then). It sounds polished, empathetic, and effortlessly literary!",
              "Step back and admire how cleanly this four-part JLPT N1 family works together: **`に足る / 取るに足らない`** measures whether something meets the standard, **`に値する`** awards true merit, **`に耐える / に耐えない`** tests endurance or expresses overwhelming emotion, and **`に難くない`** extends quiet, empathetic understanding. Whether you are reviewing a terrible movie sequel, praising a bowl of handmade ramen, or reading a dense Japanese newspaper editorial, these four patterns unlock instant critical precision!",
              "You will also notice how frequently these exact phrases appear in Japanese literary criticism, academic abstracts, restaurant reviews, and formal awards citations—because they let writers deliver sharp praise, honest disappointment, or thoughtful empathy with calm authority without ever sounding overly emotional, careless, or blunt in front of a discerning modern Japanese audience.",
            ],
          },
          {
            type: "examples",
            title: "Standing the Test of Time, Unbearable Flops & Easy-to-Imagine Empathy",
            items: [
              {
                jp: "何度読み返しても新しい発見がある、まさに時代の変化に耐える名作だ。",
                markup:
                  "{何度|なんど}{読|よ}み{返|かえ}しても{新|あたら}しい{発見|はっけん}がある、まさに{時代|じだい}の{変化|へんか}に{耐|た}える{名作|めいさく}だ。",
                en: "No matter how many times you reread it there are new discoveries—truly a masterpiece that withstands the test of time.",
                literal: "Many-times reread-even new discovery exists, truly era's change to-endure masterpiece is.",
              },
              {
                jp: "あの続編の脚本は、前作のファンとしては正直見るに耐えない出来だった。",
                markup:
                  "あの{続編|ぞくへん}の{脚本|きゃくほん}は、{前作|ぜんさく}のファンとしては{正直|しょうじき}{見|み}るに{耐|た}えない{出来|でき}だった。",
                en: "As a fan of the original, the script of that sequel was honestly unbearable to watch.",
                literal: "That sequel's script, previous-work fan as honestly to-watch cannot-endure quality was.",
              },
              {
                jp: "皆様の温かいご支援に対し、心より感謝に耐えません。",
                markup:
                  "{皆様|みなさま}の{温|あたた}かいご{支援|しえん}に{対|たい}し、{心|こころ}より{感謝|かんしゃ}に{耐|た}えません。",
                en: "For everyone's warm support, I am deeply grateful beyond words.",
                literal: "Everyone's warm honored-support toward, heart-from gratitude to-bear-cannot.",
              },
              {
                jp: "異国の地でゼロから店を立ち上げた苦労は、想像に難くない。",
                markup:
                  "{異国|いこく}の{地|ち}でゼロから{店|みせ}を{立|た}ち{上|あ}げた{苦労|くろう}は、{想像|そうぞう}に{難|かた}くない。",
                en: "It is not hard to imagine the hardship of launching a shop from scratch in a foreign land.",
                literal: "Foreign land in zero-from shop launched hardship, to-imagine is-not-difficult.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Misread 感謝に耐えない as 'I Can't Stand Gratitude'!",
            wrong: {
              jp: "「感謝に耐えません」＝「感謝されるのが嫌で我慢できません」（✕ 誤解！）",
              markup:
                "「{感謝|かんしゃ}に{耐|た}えません」＝「{感謝|かんしゃ}されるのが{嫌|いや}で{我慢|がまん}できません」（✕ {誤解|ごかい}！）",
              literal: "Misreading 'cannot bear gratitude' as hating being thanked!",
            },
            right: {
              jp: "「感謝に耐えません」＝「言葉にできないほど深く感謝しています」（○ 正解！）",
              markup:
                "「{感謝|かんしゃ}に{耐|た}えません」＝「{言葉|ことば}にできないほど{深|ふか}く{感謝|かんしゃ}しています」（○ {正解|せいかい}！）",
              en: "'I am overwhelmed with deep gratitude beyond words!'",
            },
            explanation:
              "When **`に耐えない`** follows a formal emotion noun (`感謝`, `遺憾`, `同情`), it means **'deeply filled with / overwhelmed by'**—the exact opposite of `見るに耐えない` ('too awful to watch')!",
          },
        ],
      },
      {
        id: "movie-ramen-scene",
        heading: "3. Story Scene: Terrible Sequel, Legendary Ramen",
        blocks: [
          {
            type: "scene",
            title: "Post-Movie Debrief in Kichijōji",
            location: "Kichijōji Ramen Counter · Saturday, 8:15 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "うう……さっきの映画の続編、前作があんなに面白かったのに、後半はちょっと見るに耐えない展開だったね。",
                markup:
                  "うう……さっきの{映画|えいが}の{続編|ぞくへん}、{前作|ぜんさく}があんなに{面白|おもしろ}かったのに、{後半|こうはん}はちょっと{見|み}るに{耐|た}えない{展開|てんかい}だったね。",
                en: "Ugh... that movie sequel just now—even though the first one was so good, the second half was honestly unbearable to watch.",
              },
              {
                speaker: "Leo",
                jp: "ですよね！CGの細かいアラなんて取るに足らないけど、主人公の性格が急に変わったのはちょっと……。監督も制作中はかなり苦労したんだろうなって、想像に難くないですけど。",
                markup:
                  "ですよね！CGの{細|こま}かいアラなんて{取|と}るに{足|た}らないけど、{主人公|しゅじんこう}の{性格|せいかく}が{急|きゅう}に{変|か}わったのはちょっと……。{監督|かんとく}も{制作中|せいさくちゅう}はかなり{苦労|くろう}したんだろうなって、{想像|そうぞう}に{難|かた}くないですけど。",
                en: "Right?! Minor CGI flaws are totally trivial, but the hero's personality changing out of nowhere was rough... though it's not hard to imagine the director had a tough time during production.",
              },
              {
                speaker: "Mika",
                jp: "まあ、その代わりにこの醤油ラーメンが賞賛に値する美味しさだから、今夜はチャラにしよう！",
                markup:
                  "まあ、その{代|か}わりにこの{醤油|しょうゆ}ラーメンが{賞賛|しょうさん}に{値|あたい}する{美味|おい}しさだから、{今夜|こんや}はチャラにしよう！",
                en: "Well, to make up for it, this shoyu ramen is delicious enough to be truly worthy of praise, so let's call tonight even!",
              },
            ],
            punchline:
              "One spoonful of golden broth instantly healed two hours of cinema trauma—proving great ramen always stands the test of time (`鑑賞に耐える`).",
          },
        ],
      },
      {
        id: "mentor-praise-scene",
        heading: "4. Story Scene: A Leader Worthy of Trust",
        blocks: [
          {
            type: "scene",
            title: "Coffee Shop Reflections on Mentorship",
            location: "Kissaten Kohaku · Sunday afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、うちの佐藤さんって本当に信頼に足る先輩なんですよ。どんなに忙しい時でも、後輩の質問を絶対に流さないんです。",
                markup:
                  "{健司|けんじ}さん、うちの{佐藤|さとう}さんって{本当|ほんとう}に{信頼|しんらい}に{足|た}る{先輩|せんぱい}なんですよ。どんなに{忙|いそが}しい{時|とき}でも、{後輩|こうはい}の{質問|しつもん}を{絶対|ぜったい}に{流|なが}さないんです。",
                en: "Kenji-san, Sato-san at my office is a senior truly worthy of trust. No matter how busy he is, he never brushes off a junior's question.",
              },
              {
                speaker: "Kenji-san",
                jp: "そりゃあいい先輩に恵まれたな！自分の仕事だけでも大変なはずなのに、後輩を育てる姿勢は尊敬に値するよ。",
                markup:
                  "そりゃあいい{先輩|せんぱい}に{恵|めぐ}まれたな！{自分|じぶん}の{仕事|しごと}だけでも{大変|たいへん}なはずなのに、{後輩|こうはい}を{育|そだ}てる{姿勢|しせい}は{尊敬|そんけい}に{値|あたい}するよ。",
                en: "You're lucky to have a senior like that! His own workload must be plenty tough, so that dedication to mentoring juniors is truly worthy of respect.",
              },
              {
                speaker: "Leo",
                jp: "はい！僕もいつか「信頼に足るエンジニア」って呼ばれるように頑張ります！",
                markup:
                  "はい！{僕|ぼく}もいつか「{信頼|しんらい}に{足|た}るエンジニア」って{呼|よ}ばれるように{頑張|がんば}ります！",
                en: "Yes! I'm going to work hard so that someday people call me an 'engineer worthy of trust' too!",
              },
            ],
            punchline:
              "Kenji-san gave Leo a quiet nod—the kind of understated approval worth more than a hundred loud compliments.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Crisp 〜に Evaluators",
            body: "• **〜に足る / に足らない**: Meets (or fails to meet) the standard (`信頼に足る`, `取るに足らない` = trivial).\n• **〜に値する**: Truly deserves merit/attention (`賞賛に値する`, `注目に値する`).\n• **〜に耐える / に耐えない**: Withstands (`鑑賞に耐える`) vs. unbearable (`見るに耐えない`) OR deeply filled with (`感謝に耐えない`).\n• **〜に難くない**: Easy to imagine/surmise (`想像に難くない`, `推察に難くない`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "取るに足らない",
        reading: "とるにたらない",
        meaning: "trivial; insignificant; beneath notice",
        note: "Iconic JLPT N1 idiom",
      },
      { word: "賞賛", reading: "しょうさん", meaning: "praise; admiration; acclaim", note: "Top partner for に値する" },
      {
        word: "続編",
        reading: "ぞくへん",
        meaning: "sequel (movie, book, game)",
        note: "Compare 前作 (ぜんさく = previous work)",
      },
      { word: "脚本", reading: "きゃくほん", meaning: "screenplay; script", note: "Film & theater essential" },
      {
        word: "鑑賞",
        reading: "かんしょう",
        meaning: "appreciation (of art, music, film)",
        note: "鑑賞に耐える = stands up to viewing",
      },
      {
        word: "遺憾",
        reading: "いかん",
        meaning: "regrettable; deplorable (formal)",
        note: "遺憾に耐えない = deeply regrettable",
      },
      {
        word: "推察",
        reading: "すいさつ",
        meaning: "surmise; inference; guessing",
        note: "推察に難くない = easy to surmise",
      },
      { word: "特筆", reading: "とくひつ", meaning: "special mention", note: "特筆に値する = noteworthy" },
    ],
    miniChecks: [
      {
        id: "n1-166-check-1",
        prompt: "What does 「取るに足らない問題」 mean?",
        choices: [
          "A problem worthy of global praise",
          "A trivial, insignificant problem not worth fussing over",
          "A problem unbearable to look at",
          "A problem that is hard to imagine",
        ],
        answerIndex: 1,
        explanation: "**`取るに足らない`** is a classic N1 idiom meaning 'trivial / insignificant / beneath notice.'",
      },
      {
        id: "n1-166-check-2",
        prompt: "Fill in the blank: 彼女の勇気ある行動は、心からの賞賛（　）。",
        choices: ["に難くない", "に値する", "に耐えない", "には当たらない"],
        answerIndex: 1,
        explanation: "**`賞賛に値する`** means 'truly worthy of heartfelt praise.'",
      },
      {
        id: "n1-166-check-3",
        prompt: "In 「当時の彼らの苦労は想像に難くない」, what does 想像に難くない mean?",
        choices: [
          "It is impossible to imagine.",
          "It is not hard to imagine (easy to imagine).",
          "It is unbearable to imagine.",
          "It is not worth imagining.",
        ],
        answerIndex: 1,
        explanation:
          "**`想像に難くない`** (`そうぞうにかたくない`) literally means 'not difficult to imagine'—a poised, empathetic N1 understatement.",
      },
      {
        id: "n1-166-check-4",
        prompt: "Which sentence uses に耐えない in the 'unbearable / awful' sense?",
        choices: [
          "皆様のご厚意に感謝に耐えません。",
          "暴言ばかりで、とても聞くに耐えない演説だった。",
          "この橋は強い地震に耐える設計になっている。",
          "信頼に耐える人物だ。",
        ],
        answerIndex: 1,
        explanation:
          "With perception verbs like `見る` and `聞く`, **`に耐えない`** (`聞くに耐えない`) means 'too awful/painful to bear listening to.'",
      },
    ],
    takeaway:
      "Evaluate quality, merit, and empathy with N1 polish: **`に足る / 取るに足らない`** for meeting standards vs. triviality, **`に値する`** for deserved praise or attention, **`に耐える / に耐えない`** for durability, unbearable flops, or overwhelming gratitude, and **`に難くない`** for 'easy to imagine.'",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Inspect 〜に evaluators in reviews",
        reason: "See how に足る, に値する, and に難くない appear in Japanese book and film criticism.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice formal evaluation nouns",
        reason: "Review 賞賛, 鑑賞, 遺憾, and 推察—the exact nouns that anchor JLPT N1 evaluation grammar.",
      },
    ],
  },

  "hedged-possibility-n1": {
    slug: "hedged-possibility-n1",
    hook: {
      setting:
        "Tokyo Office Strategy Meeting · Tuesday morning · Watching a classic Japanese debate where nobody says a blunt 'yes' or 'no'—only sleek double negatives and wistful hopes",
      text: "If you listen to a high-level Japanese strategy meeting or read an editorial column, you will quickly notice something fascinating: nobody loves a blunt 'Yes, 100%!' Instead, thoughtful speakers leave breathing room with **layered double negatives**: 'it's not impossible to do (`できないものでもない`),' 'it's not out of the question that it might rain (`降らないとも限らない`),' 'you could sort of call it a success (`成功と言えなくもない`),' and the wistful, heartfelt 'isn't there some way we could...? (`何とかならないものだろうか`).' Welcome to JLPT N1's art of diplomatic hedging and careful nuance!",
    },
    sections: [
      {
        id: "naimonodemonai-naitomokagiranai",
        heading: "1. Cautious Double Negatives: 〜ないものでもない and 〜ないとも限らない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Japanese, two negatives don't cancel out into a loud 'YES!'—they create a **measured, cautious, low-probability 'maybe / not entirely impossible.'** Start with two classic JLPT N1 double negatives: **`Verb (potential) ない-form + ものでもない`** (`ないものでもない`) and **`Plain negative + とも限らない`** (`ないともかぎらない`)!",
              "**`〜ないものでもない`** means **'it's not that it's completely impossible (if conditions line up / if you really push, maybe!).'** It almost always follows a **potential negative** (`できないものでもない`, `買えないものでもない`, `分からないものでもない`) and carries a reluctant or conditional 'well, I suppose it *could* be done...': `予算を少し削れば、実現できないものでもない` (if we trim the budget a bit, it's not entirely impossible to pull off); `彼の言い分も、理解できないものでもない` (it's not that I can't understand his point at all).",
              "**`〜ないとも限らない`** means **'there's no guarantee it WON'T happen / it's entirely possible that [something unexpected or risky] might occur!'** Unlike `ないものでもない` (which reluctantly opens the door to a possibility), **`ないとも限らない`** is a **cautious warning**—usually about an **undesirable or unpredictable risk**: `今は晴れているが、山では急に雨が降らないとも限らない` (it's sunny now, but in the mountains there's no telling if it might suddenly rain!); `いくら頑丈なシステムでも、いつか障害が起きないとも限らない` (no matter how sturdy a system is, there's no guarantee an outage won't happen someday!).",
            ],
          },
          {
            type: "examples",
            title: "Reluctant Possibilities & Cautious Risk Warnings",
            items: [
              {
                jp: "今のスケジュールでも、全員で協力すれば間に合わないものでもないと思います。",
                markup:
                  "{今|いま}のスケジュールでも、{全員|ぜんいん}で{協力|きょうりょく}すれば{間|ま}に{合|あ}わないものでもないと{思|おも}います。",
                en: "Even with the current schedule, if everyone pitches in, I suppose it's not completely impossible to make it in time.",
                literal: "Current schedule with-even, everyone cooperates-if not-make-it thing-even-not-is think.",
              },
              {
                jp: "値段は少し張るけれど、ボーナスが出たら買えないものでもないな。",
                markup: "{値段|ねだん}は{少|すこ}し{張|は}るけれど、ボーナスが{出|で}たら{買|か}えないものでもないな。",
                en: "The price is a bit steep, though once my bonus comes in, I suppose it's not out of reach.",
                literal: "Price slightly stretches but, bonus comes-out-if cannot-buy thing-even-not-is.",
              },
              {
                jp: "今は順調に見えても、本番直前に予想外のトラブルが起きないとも限らない。",
                markup:
                  "{今|いま}は{順調|じゅんちょう}に{見|み}えても、{本番|ほんばん}{直前|ちょくぜん}に{予想外|よそうがい}のトラブルが{起|お}きないとも{限|かぎ}らない。",
                en: "Even if things look smooth right now, there's no guarantee an unexpected glitch won't pop up right before launch.",
                literal:
                  "Now smoothly looks even-if, launch right-before unexpected trouble does-not-occur-even is-not-limited.",
              },
              {
                jp: "どんなに気をつけていても、うっかり鍵をなくさないとも限らないから合鍵は大事だ。",
                markup:
                  "どんなに{気|き}をつけていても、うっかり{鍵|かぎ}をなくさないとも{限|かぎ}らないから{合鍵|あいかぎ}は{大事|だいじ}だ。",
                en: "No matter how careful you are, there's always a chance you might accidentally lose your key, so a spare key matters.",
                literal:
                  "However careful being-even, carelessly key not-lose-even is-not-limited because spare-key important is.",
              },
            ],
          },
        ],
      },
      {
        id: "toienakumonai-naimonoka",
        heading:
          "2. Hedged Agreement, Wistful Hopes & Formal Possibility: 〜と言えなくもない, 〜ないものか, and 可能性がある",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add three more nuanced tools that appear constantly in Japanese essays, debates, and everyday diplomacy: **`〜と言えなくもない`**, **`〜ないものか / 〜ないものだろうか`**, and **`可能性がある`**!",
              "**`Plain Form + と言えなくもない`** (`といえなくもない` — literally 'it is not that one cannot say X') means **'you could sort of say X / I suppose it's not wrong to call it X (though I have reservations!).'** It is the ultimate **hedged, half-hearted agreement**: `結果だけ見れば、成功と言えなくもないが、課題も多い` (looking at the result alone, I suppose you could call it a success, though plenty of issues remain); `彼の意見も一理あると言えなくもない` (you could say his opinion has a point, sort of). Notice how polite yet unmistakably cautious it sounds—your listener immediately knows a `が / けれど` ('but...') is coming right behind it!",
              "**`Verb (potential) ない-form + ものか / ものだろうか`** (`ないものか / ないものだろうか`) expresses a **wistful, heartfelt hope** for something that seems tough to achieve: **'Isn't there some way we could...? / Oh, how I wish we could...!'** `もう少し通勤時間が短くならないものだろうか` (oh, isn't there some way my commute could get a bit shorter?); `何とか全員が納得できる解決策が見つからないものか` (can't we somehow find a solution everyone can agree on?). Unlike a direct request (`してください`), **`ないものだろうか`** sighs aloud to the universe—soft, reflective, and deeply Japanese!",
              "Finally, when you want to drop the literary poetry and state a **clean, objective, scientific or business probability**, Japanese uses **`Plain Form / Noun の + 可能性がある`** (`かのうせいがある` — 'there is a possibility that...'). Contrasting crisp, neutral **`可能性がある`** with cautious **`ないとも限らない`** and wistful **`ないものだろうか`** gives you total mastery over every shade of uncertainty in Japanese!",
              "On the JLPT N1 reading section, double negatives like **`ないものでもない`**, **`ないとも限らない`**, and **`と言えなくもない`** are famous for tripping up test-takers who skim too quickly. Remember the golden rule: none of them mean 'no'—they all mean a **cautious, hedged 'yes / maybe'**, with the speaker carefully leaving room for nuance, risk, or polite reservation in every single conversation!",
            ],
          },
          {
            type: "examples",
            title: "Half-Hearted Agreement, Wistful Wishes & Objective Probability",
            items: [
              {
                jp: "目標の九割は達成したのだから、一応成功と言えなくもないが、まだ改善の余地がある。",
                markup:
                  "{目標|もくひょう}の{九割|きゅうわり}は{達成|たっせい}したのだから、{一応|いちおう}{成功|せいこう}と{言|い}えなくもないが、まだ{改善|かいぜん}の{余地|よち}がある。",
                en: "Since we achieved 90% of the goal, I suppose you could call it a success, though there's still room for improvement.",
                literal:
                  "Goal's 90% achieved because, tentatively success cannot-say-not-is but, still improvement room exists.",
              },
              {
                jp: "雨のおかげで涼しくなったのだから、恵みの雨と言えなくもないね。",
                markup:
                  "{雨|あめ}のおかげで{涼|すず}しくなったのだから、{恵|めぐ}みの{雨|あめ}と{言|い}えなくもないね。",
                en: "Since it cooled down thanks to the rain, I suppose you could call it a welcome rain.",
                literal: "Rain thanks-to cool became because, blessing's rain cannot-say-not-is right.",
              },
              {
                jp: "毎日こんなに会議ばかりで、もう少し効率よく仕事を進められないものだろうか。",
                markup:
                  "{毎日|まいにち}こんなに{会議|かいぎ}ばかりで、もう{少|すこ}し{効率|こうりつ}よく{仕事|しごと}を{進|すす}められないものだろうか。",
                en: "With nothing but meetings every day, isn't there some way we could move our work forward more efficiently?",
                literal:
                  "Every-day this-much meetings only-with, a-little-more efficiently work cannot-advance thing-wonder?",
              },
              {
                jp: "最新の調査によると、来週の後半に台風が関東へ接近する可能性があるという。",
                markup:
                  "{最新|さいしん}の{調査|ちょうさ}によると、{来週|らいしゅう}の{後半|こうはん}に{台風|たいふう}が{関東|かんとう}へ{接近|せっきん}する{可能性|かのうせい}があるという。",
                en: "According to the latest forecast, there is a possibility that a typhoon will approach Kanto late next week.",
                literal:
                  "Latest survey according-to, next-week latter-half in typhoon Kanto toward approach possibility exists they-say.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ないものだろうか as a Direct Order!",
            wrong: {
              jp: "すみません、この書類を今日中にコピーしていただけないものだろうか！",
              markup: "すみません、この{書類|しょるい}を{今日中|きょうじゅう}にコピーしていただけないものだろうか！",
              literal: "Excuse me, oh how I wistfully muse to the universe whether you might copy this today!",
            },
            right: {
              jp: "すみません、この書類を今日中にコピーしていただけますでしょうか。",
              markup: "すみません、この{書類|しょるい}を{今日中|きょうじゅう}にコピーしていただけますでしょうか。",
              en: "Excuse me, could you possibly make a copy of this document by the end of today?",
            },
            explanation:
              "**`〜ないものか / 〜ないものだろうか`** is a **wistful, inward-facing wish** ('if only somehow...'), not a direct office task request!",
          },
        ],
      },
      {
        id: "strategy-debate-scene",
        heading: "3. Story Scene: The Great Strategy Debate",
        blocks: [
          {
            type: "scene",
            title: "Diplomatic Hedging in Conference Room A",
            location: "Tokyo Office · Tuesday, 10:30 AM",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "今期のキャンペーン、新規ユーザーは増えたんだから、一応成功と言えなくもないよな。",
                markup:
                  "{今期|こんき}のキャンペーン、{新規|しんき}ユーザーは{増|ふ}えたんだから、{一応|いちおう}{成功|せいこう}と{言|い}えなくもないよな。",
                en: "For this quarter's campaign, since new users grew, I suppose you could call it a success, right?",
              },
              {
                speaker: "Sato-san",
                jp: "そうですね……ただ、このまま放置するとリピート率が下がらないとも限りません。もう少し定着率を上げられないものだろうかと考えているんです。",
                markup:
                  "そうですね……ただ、このまま{放置|ほうち}するとリピート{率|りつ}が{下|さ}がらないとも{限|かぎ}りません。もう{少|すこ}し{定着率|ていちゃくりつ}を{上|あ}げられないものだろうかと{考|かんが}えているんです。",
                en: "Right... though if we leave it as is, there's no guarantee the repeat rate won't drop. I've been wondering if there isn't some way we could raise retention a bit more.",
              },
              {
                speaker: "Leo",
                jp: "なるほど！オンボーディング画面を改善すれば、来月中に定着率を五パーセント上げることも、できないものでもないと思います！",
                markup:
                  "なるほど！オンボーディング{画面|がめん}を{改善|かいぜん}すれば、{来月中|らいげつちゅう}に{定着率|ていちゃくりつ}を{五|ご}パーセント{上|あ}げることも、できないものでもないと{思|おも}います！",
                en: "I see! If we improve the onboarding screen, raising retention by five percent within next month isn't entirely impossible, I think!",
              },
            ],
            punchline:
              "Every single person in the room had used a double negative—and yet somehow, they walked out with the clearest, sharpest action plan of the entire quarter.",
          },
        ],
      },
      {
        id: "rainy-picnic-scene",
        heading: "4. Story Scene: Planning the Autumn Park Picnic",
        blocks: [
          {
            type: "scene",
            title: "Double-Negative Weather Planning",
            location: "Kissaten Kohaku · Friday evening",
            lines: [
              {
                speaker: "Mika",
                jp: "明日の井の頭公園ピクニック、天気予報は曇りだけど、午後から急に雨が降らないとも限らないよね。",
                markup:
                  "{明日|あした}の{井|い}の{頭公園|かしらこうえん}ピクニック、{天気予報|てんきよほう}は{曇|くも}りだけど、{午後|ごご}から{急|きゅう}に{雨|あめ}が{降|ふ}らないとも{限|かぎ}らないよね。",
                en: "For tomorrow's Inokashira Park picnic, the forecast says cloudy, though there's no guarantee it won't suddenly rain in the afternoon.",
              },
              {
                speaker: "Leo",
                jp: "確かに、降る可能性はありますね。何とか夕方まで天気が持ってくれないものかなあ。",
                markup:
                  "{確|たし}かに、{降|ふ}る{可能性|かのうせい}はありますね。{何|なん}とか{夕方|ゆうがた}まで{天気|てんき}が{持|も}ってくれないものかなあ。",
                en: "True, there is a chance of rain. Oh, if only the weather would somehow hold out until evening!",
              },
              {
                speaker: "Daiki",
                jp: "大丈夫！もし降ったら、うちの狭い部屋で床ピクニックをやれないものでもないぜ！",
                markup:
                  "{大丈夫|だいじょうぶ}！もし{降|ふ}ったら、うちの{狭|せま}い{部屋|へや}で{床|ゆか}ピクニックをやれないものでもないぜ！",
                en: "No worries! If it rains, I suppose it's not totally impossible to hold an indoor floor picnic in my tiny apartment!",
              },
            ],
            punchline:
              "Mika laughed and declared that Daiki's indoor floor picnic was 'a picnic, I suppose you could call it that (`ピクニックと言えなくもない`)'—as long as he actually vacuumed first.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five N1 Hedging & Possibility Tools",
            body: "• **V-potential-ない + ものでもない**: Reluctant/conditional 'not entirely impossible.'\n• **Plain-neg + とも限らない**: Cautious warning 'no guarantee it won't happen (risk!).'\n• **Plain + と言えなくもない**: Hedged, half-hearted 'I suppose you could say X (but...).'\n• **V-potential-ない + ものか / ものだろうか**: Wistful wish 'isn't there some way...?' \n• **Plain / Nの + 可能性がある**: Clean, objective 'there is a possibility that...'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "一理ある",
        reading: "いちりある",
        meaning: "to have a point / some truth to it",
        note: "Classic partner for と言えなくもない",
      },
      { word: "余地", reading: "よち", meaning: "room; margin; scope (for improvement)", note: "改善の余地がある" },
      { word: "定着率", reading: "ていちゃくりつ", meaning: "retention rate", note: "Business & product metric" },
      {
        word: "値段が張る",
        reading: "ねだんがはる",
        meaning: "to be pricey / steep in price",
        note: "Natural everyday idiom",
      },
      {
        word: "言い分",
        reading: "いいぶん",
        meaning: "one's side of the story / point",
        note: "彼の言い分も理解できる",
      },
      {
        word: "恵みの雨",
        reading: "めぐみのあめ",
        meaning: "welcome rain; rain after a dry spell",
        note: "Poetic everyday phrase",
      },
      {
        word: "頑丈",
        reading: "がんじょう",
        meaning: "sturdy; robust; solid",
        note: "な-adjective; objects & systems",
      },
      {
        word: "障害",
        reading: "しょうがい",
        meaning: "outage; malfunction; obstacle",
        note: "システム障害 = system outage",
      },
    ],
    miniChecks: [
      {
        id: "n1-167-check-1",
        prompt: "Which sentence uses 〜ないとも限らない naturally as a cautious warning?",
        choices: [
          "いくらベテランでも、大きなミスをしないとも限らない。",
          "いくらベテランでも、大きなミスをするとも限らない。",
          "明日、晴れないものでもないように祈ろう。",
          "この料理は美味しいと言えなくもないほど最高だ！",
        ],
        answerIndex: 0,
        explanation:
          "**`〜ないとも限らない`** attaches to a **negative** verb (`ミスをしないとも限らない`) to warn that an unexpected risk could still happen.",
      },
      {
        id: "n1-167-check-2",
        prompt: "What attitude does 「一応、成功と言えなくもない」 convey?",
        choices: [
          "Enthusiastic, 100% unconditional praise",
          "Hedged, cautious agreement ('I suppose you could call it a success, with reservations')",
          "Complete, flat-out denial",
          "A wistful hope for the future",
        ],
        answerIndex: 1,
        explanation:
          "**`〜と言えなくもない`** expresses reluctant or hedged agreement—almost always hinting that caveats remain.",
      },
      {
        id: "n1-167-check-3",
        prompt: "Fill in the blank: もう少し残業を減らして、家族と過ごす時間を増やせない（　）。",
        choices: ["ものだろうか", "とも限らない", "と言えなくもない", "までもない"],
        answerIndex: 0,
        explanation:
          "**`増やせないものだろうか`** expresses a wistful, heartfelt wish ('isn't there some way I could increase time with my family?').",
      },
      {
        id: "n1-167-check-4",
        prompt: "What does 「頑張れば、一週間で終わらないものでもない」 mean?",
        choices: [
          "It is completely impossible to finish in a week.",
          "If we push hard, I suppose it's not entirely impossible to finish in a week.",
          "There is no need to finish in a week.",
          "We definitely won't finish in a week.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ないものでもない`** cautiously opens the door to a tough possibility under the right conditions.",
      },
    ],
    takeaway:
      "Read and speak N1 diplomacy effortlessly: **`ないものでもない`** for reluctant possibility, **`ないとも限らない`** for cautious risk warnings, **`と言えなくもない`** for hedged agreement, **`ないものだろうか`** for wistful hopes, and **`可能性がある`** for clean objective probability.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Unpack N1 double negatives",
        reason:
          "Paste layered N1 sentences with ないものでもない and と言えなくもない to see how each negation scopes cleanly.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill strategy & debate nouns",
        reason: "Review 余地, 一理ある, 定着率, and 言い分 for real Japanese meetings and essays.",
      },
    ],
  },

  "emphatic-denial-yashinai": {
    slug: "emphatic-denial-yashinai",
    hook: {
      setting:
        "Inokashira Park Jogging Path · Sunday morning · Daiki dismissing Leo's ten-minute stroll to the bakery as 'hardly even exercise' (`運動のうちに入らない`) and teasing him that he's never once arrived early (`早く来たためしがない`)",
      text: "After all the polite double negatives of Lesson 167, sometimes Japanese drops the diplomacy completely and slams the door with **emphatic, crystal-clear denial**! When Leo bragged that walking ten minutes to the melon-pan bakery counted as his Sunday workout, Daiki burst out laughing: 'That doesn't even count as exercise (`運動のうちに入らない`)! That's not jogging in the least (`ジョギングでも何でもない`)! You've never once woken up early on a Sunday (`早く起きたためしがない`), and you're definitely not going to start today (`走りやしない`)!' Five punchy JLPT N1 dismissal expressions that bring real, unfiltered Tokyo banter to life.",
    },
    sections: [
      {
        id: "demo-nandemonai-marukkiri",
        heading: "1. Flat-Out Dismissal: 〜でも何でもない / 〜くも何ともない and まるっきり",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When someone calls X something it clearly is NOT—or when you want to wave away a worry or compliment with total emphasis—Japanese uses **`Noun / な-adj + でも何でもない`** (`でもなんでもない`) and **`い-adj く + も何ともない`** (`くもなんともない`)!",
              "Listen to the punchy, unmistakable tone: **`これは失敗でも何でもない！`** ('This isn't a failure in the least—not even close!'); **`英雄でも何でもない、ただ当たり前のことをしただけだ`** ('I'm no hero at all—I just did the obvious thing!'); **`こんなの痛くも何ともないよ`** ('This doesn't hurt in the slightest!'). Notice how versatile it is—it works both for **defiant pushback** ('That's not a mistake at all!') and **modest brushing-off** ('It's nothing special at all!' — `大したことでも何でもない`).",
              "Pair it with the vivid spoken/narrative adverb **`まるっきり`** (`丸っきり`, always paired with a **negative** or a word of total difference like `違う` / `別`), meaning **'completely / utterly / not in the slightest!'** `昨日教わった手順、まるっきり忘れてしまった` (I completely forgot the steps I learned yesterday!); `彼の説明はまるっきり意味が分からなかった` (I didn't understand his explanation in the slightest!). Think of **`まるっきり`** as the expressive, punchy cousin of formal `まったく`—full of human exasperation or surprise!",
              "Notice how naturally **`でも何でもない / くも何ともない`** and **`まるっきり`** work together in real Tokyo conversations: when someone exaggerates a tiny scratch, a minor detour, or a simple favor, you can brush it off with effortless warmth (`大したことでも何でもないよ`), or when something completely misses the mark, you can laugh it off with unmistakable clarity (`まるっきり違うよ！`).",
            ],
          },
          {
            type: "examples",
            title: "Shutting Down Misconceptions & Utterly Missing the Mark",
            items: [
              {
                jp: "コンビニまで十分歩いただけじゃ、トレーニングでも何でもないよ。",
                markup: "コンビニまで{十分|じゅっぷん}{歩|ある}いただけじゃ、トレーニングでも{何|なん}でもないよ。",
                en: "Just walking ten minutes to the convenience store isn't a workout in the least!",
                literal: "Konbini to ten-minutes walked only-with, training-even-anything-not-is.",
              },
              {
                jp: "ちょっと転んだだけだから、痛くも何ともないよ。心配しないで！",
                markup: "ちょっと{転|ころ}んだだけだから、{痛|いた}くも{何|なん}ともないよ。{心配|しんぱい}しないで！",
                en: "I only stumbled a tiny bit, so it doesn't hurt in the slightest. Don't worry!",
                literal: "Slightly fell only because, painful-even-anything-not-is. Worry please-don't!",
              },
              {
                jp: "二人の性格は、双子なのにまるっきり正反対で面白い。",
                markup:
                  "{二人|ふたり}の{性格|せいかく}は、{双子|ふたご}なのにまるっきり{正反対|せいはんたい}で{面白|おもしろ}い。",
                en: "Even though they're twins, their personalities are completely polar opposites, which is hilarious.",
                literal: "Two-people's personalities, twins despite utterly polar-opposite-being interesting.",
              },
              {
                jp: "久しぶりの高校数学の問題を見たら、公式をまるっきり忘れていた。",
                markup:
                  "{久|ひさ}しぶりの{高校数学|こうこうすうがく}の{問題|もんだい}を{見|み}たら、{公式|こうしき}をまるっきり{忘|わす}れていた。",
                en: "When I looked at a high-school math problem for the first time in ages, I had completely forgotten the formulas.",
                literal: "After-long-time high-school math problem looked-at-when, formulas utterly had-forgotten.",
              },
            ],
          },
        ],
      },
      {
        id: "yashinai-tameshiganai-uchinihairanai",
        heading:
          "2. 'No Way They Will!', 'Never Once!' & 'Doesn't Even Count!': 〜やしない, 〜ためしがない, and 〜うちに入らない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet three unforgettable N1 expressions packed with **colloquial punch, exasperation, and dry humor**: **`Verb ます-stem + やしない`**, **`Verb た-form + ためしがない`**, and **`Noun / Verb の + うちに入らない`**!",
              "**`V-stem + やしない`** (`〜やしない` — a spoken contraction of `〜はしない`) means **'there is NO way [someone] will ever do X / definitely won't!'** It drips with playful skepticism or frustrated certainty: `あんなに雨が降ってるんだから、誰も来やしないよ` (pouring like that, nobody's going to show up!); `どうせあいつは時間通りに来やしない` (there's no way he's showing up on time anyway!); `何度言っても聞きやしない` (no matter how many times I tell him, he never listens!). Note: **`やしない`** is vivid spoken Japanese—save it for friends, dramas, and lively novels, not formal client emails!",
              "**`Verb た-form + ためしがない`** (`試しがない` — literally 'there is no precedent/instance of ever having done X') means **'has NEVER ONCE happened!'** You use it to groan about an unbroken track record of disappointment or failure: `ダイキが約束の時間に早く来たためしがない` (Daiki has never once arrived early for a meetup!); `安い傘を買って長持ちしたためしがない` (not once has a cheap umbrella I bought ever lasted long!).",
              "Finally, **`Noun / Verb の + うちに入らない`** (`うちにはいらない` — literally 'does not even enter the category of X') means **'doesn't even count as X / hardly qualifies as X!'** `一時間寝ただけじゃ、睡眠のうちに入らないよ` (sleeping just one hour doesn't even count as sleep!); `この程度の暑さ、真夏の東京に比べれば暑さのうちに入らない` (this level of heat doesn't even count as hot compared to midsummer Tokyo!). Together, these five expressions let you tease friends, call out weak excuses, and read authentic Japanese dialogue with total ease.",
              "Keep one fun cultural bonus in mind as well: in Japanese, **`うちに入らない`** is also a charming tool for **humble modesty**! Just like Leo does during trivia night at Kissaten Kohaku, saying `こんなの自慢できるうちに入りません` ('this hardly even counts as something to brag about') lets you accept a compliment warmly while keeping your feet firmly on the ground—proving that even N1's boldest denial patterns double as social grace!",
              "Between playful park banter (`運動のうちに入らない`), exasperated sighs over a friend's chronic lateness (`早く来たためしがない`), flat-out dismissals (`痛くも何ともない`), and blunt colloquial disbelief (`走りやしない`), these five expressions bring the full, unvarnished personality of real spoken Japanese straight into your active vocabulary—so you can laugh, tease, and push back with genuine native rhythm and confidence whenever someone tries to call a ten-minute bakery stroll an Olympic workout! You will also catch these exact punchlines constantly in Japanese comedy shows, dramas, and everyday conversations among close friends.",
            ],
          },
          {
            type: "examples",
            title: "Playful Skepticism, Unbroken Track Records & High Standards",
            items: [
              {
                jp: "そんなに高いレストラン、普段の僕たちには一生行けやしないよ。",
                markup:
                  "そんなに{高|たか}いレストラン、{普段|ふだん}の{僕|ぼく}たちには{一生|いっしょう}{行|い}けやしないよ。",
                en: "A restaurant that pricey—there's no way ordinary folks like us will ever get to go in a lifetime!",
                literal: "That-much expensive restaurant, ordinary us to lifetime can-go-definitely-not.",
              },
              {
                jp: "もちに「ダイエットしようね」と言っても、おやつを我慢できやしない。",
                markup: "もちに「ダイエットしようね」と{言|い}っても、おやつを{我慢|がまん}できやしない。",
                en: "Even if you tell Mochi 'let's go on a diet,' there's no way he's going to resist treats!",
                literal: "Mochi to 'let's-diet' say even-if, treats endure-can-definitely-not.",
              },
              {
                jp: "彼に貸したマンガが、予定通りに返ってきたためしがない。",
                markup: "{彼|かれ}に{貸|か}したマンガが、{予定通|よていどお}りに{返|かえ}ってきたためしがない。",
                en: "Not once has a manga I lent him ever come back on schedule!",
                literal: "Him to lent manga, as-scheduled came-back precedent-not-exists.",
              },
              {
                jp: "駅の近くまで十分歩いたくらいじゃ、運動のうちに入らないよ。",
                markup:
                  "{駅|えき}の{近|ちか}くまで{十分|じゅっぷん}{歩|ある}いたくらいじゃ、{運動|うんどう}のうちに{入|はい}らないよ。",
                en: "Walking ten minutes over near the station doesn't even count as exercise!",
                literal: "Station near to ten-minutes walked extent-with, exercise category-into does-not-enter.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ためしがない for Your Own Normal Experiences!",
            wrong: {
              jp: "私はまだ北海道へ行ったためしがない。",
              markup: "{私|わたし}はまだ{北海道|ほっかいどう}へ{行|い}ったためしがない。",
              literal: "There is no exasperating precedent of me ever having gone to Hokkaido.",
            },
            right: {
              jp: "私はまだ北海道へ行ったことがない。",
              markup: "{私|わたし}はまだ{北海道|ほっかいどう}へ{行|い}ったことがない。",
              en: "I've never been to Hokkaido yet.",
            },
            explanation:
              "Use neutral **`〜たことがない`** for ordinary life experiences. Save **`〜たためしがない`** for **exasperated observations about repeated failures or habits** (`彼が時間通りに来たためしがない`).",
          },
        ],
      },
      {
        id: "sunday-jog-scene",
        heading: "3. Story Scene: The Ten-Minute 'Workout'",
        blocks: [
          {
            type: "scene",
            title: "Morning Banter in Inokashira Park",
            location: "Inokashira Park Path · Sunday, 9:30 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "いやあ、今朝はパン屋まで十分歩いたから、もう今日の運動はバッチリだよ！",
                markup:
                  "いやあ、{今朝|けさ}はパン{屋|や}まで{十分|じゅっぷん}{歩|ある}いたから、もう{今日|きょう}の{運動|うんどう}はバッチリだよ！",
                en: "Man, I walked ten minutes to the bakery this morning, so today's workout is totally done!",
              },
              {
                speaker: "Daiki",
                jp: "おいおい、メロンパン買いに十分歩いただけじゃ運動のうちに入らないよ！それじゃ散歩でも何でもない、ただの買い出しだ！",
                markup:
                  "おいおい、メロンパン{買|か}いに{十分|じゅっぷん}{歩|ある}いただけじゃ{運動|うんどう}のうちに{入|はい}らないよ！それじゃ{散歩|さんぽ}でも{何|なん}でもない、ただの{買|か}い{出|だ}しだ！",
                en: "Hey now, walking ten minutes to buy melon-pan doesn't even count as exercise! That's not even a stroll—it's just a grocery run!",
              },
              {
                speaker: "Mika",
                jp: "あはは、しかもレオが日曜の朝に早起きしたためしがないもんね。今日だって本当は走りやしないんでしょ？",
                markup:
                  "あはは、しかもレオが{日曜|にちよう}の{朝|あさ}に{早起|はやお}きしたためしがないもんね。{今日|きょう}だって{本当|ほんとう}は{走|はし}りやしないんでしょ？",
                en: "Ahaha, plus Leo has never once woken up early on a Sunday morning! You're not actually going to jog today either, right?",
              },
            ],
            punchline:
              "Stung by their teasing, Leo dramatically jogged fifty meters—then immediately stopped at a vending machine for a warm corn soup.",
          },
        ],
      },
      {
        id: "trivia-night-scene",
        heading: "4. Story Scene: Trivia Night at Kissaten Kohaku",
        blocks: [
          {
            type: "scene",
            title: "Utterly Clueless vs. Unstoppable Confidence",
            location: "Kissaten Kohaku · Friday night",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "よし、クイズ最終問題だ！日本の歴史上の人物についての難問だが、二人とも分かるか？",
                markup:
                  "よし、クイズ{最終問題|さいしゅうもんだい}だ！{日本|にほん}の{歴史上|れきしじょう}の{人物|じんぶつ}についての{難問|なんもん}だが、{二人|ふたり}とも{分|わ}かるか？",
                en: "All right, final trivia question! It's a tough one about a Japanese historical figure—do either of you know it?",
              },
              {
                speaker: "Daiki",
                jp: "うーん……高校の日本史なんてまるっきり忘れちゃったよ！こんなの俺に分かりやしないって！",
                markup:
                  "うーん……{高校|こうこう}の{日本史|にほんし}なんてまるっきり{忘|わす}れちゃったよ！こんなの{俺|おれ}に{分|わ}かりやしないって！",
                en: "Hmm... I completely forgot high-school Japanese history! There's no way I'll know this one!",
              },
              {
                speaker: "Leo",
                jp: "あ、それ昨日読んだ小説に出てきました！……えっ、正解！？いやあ、歴史に詳しいとかじゃ全然ないですよ、自慢できるうちに入りません！",
                markup:
                  "あ、それ{昨日|きのう}{読|よ}んだ{小説|しょうせつ}に{出|で}てきました！……えっ、{正解|せいかい}！？いやあ、{歴史|れきし}に{詳|くわ}しいとかじゃ{全然|ぜんぜん}ないですよ、{自慢|じまん}できるうちに{入|はい}りません！",
                en: "Oh, that came up in the novel I read yesterday! ...Wait, I got it right?! Nah, I'm not knowledgeable about history at all—it doesn't even count as something to brag about!",
              },
            ],
            punchline:
              "Leo's humble `自慢できるうちに入りません` won him a free slice of cheesecake—and Daiki's eternal suspicion that Leo had been secretly studying trivia.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Punchy N1 Denial Tools",
            body: "• **N + でも何でもない / い-adj くも何ともない**: 'Not X in the least / not at all.'\n• **まるっきり + [Negative/Difference]**: 'Completely / utterly / not in the slightest.'\n• **V-stem + やしない**: Colloquial, emphatic 'no way [someone] will ever...'\n• **V-た + ためしがない**: Exasperated 'has never once happened!'\n• **N / Vの + うちに入らない**: 'Doesn't even count as / hardly qualifies as X.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "まるっきり",
        reading: "まるっきり",
        meaning: "completely; utterly (with negatives)",
        note: "Expressive cousin of まったく",
      },
      {
        word: "正反対",
        reading: "せいはんたい",
        meaning: "exact opposite; polar opposite",
        note: "Pairs naturally with まるっきり",
      },
      {
        word: "買い出し",
        reading: "かいだし",
        meaning: "grocery run; going out to buy supplies",
        note: "Everyday household noun",
      },
      {
        word: "公式",
        reading: "こうしき",
        meaning: "formula (math); official",
        note: "公式を忘れる = forget a formula",
      },
      {
        word: "長持ち",
        reading: "ながもち",
        meaning: "lasting a long time; durability",
        note: "長持ちする = last long",
      },
      { word: "自慢", reading: "じまん", meaning: "boasting; pride; bragging", note: "自慢できるうちに入らない" },
      { word: "英雄", reading: "えいゆう", meaning: "hero", note: "英雄でも何でもない" },
      { word: "大したこと", reading: "たいしたこと", meaning: "a big deal", note: "大したことでも何でもない" },
    ],
    miniChecks: [
      {
        id: "n1-168-check-1",
        prompt: "Which sentence uses 〜うちに入らない accurately?",
        choices: [
          "一駅分歩いただけでは、運動のうちに入らない。",
          "一駅分歩いただけでは、運動のうちに入りたい。",
          "雨が降っているから、家に入らない。",
          "彼はまだ東京へ行ったうちに入らない。",
        ],
        answerIndex: 0,
        explanation:
          "**`運動のうちに入らない`** means 'doesn't even count as exercise / falls far short of qualifying.'",
      },
      {
        id: "n1-168-check-2",
        prompt: "Fill in the blank: あの店はいつも混んでいて、並ばずに入れた（　）。",
        choices: ["やしない", "ためしがない", "でも何でもない", "うちに入らない"],
        answerIndex: 1,
        explanation:
          "**`並ばずに入れたためしがない`** means 'not once have I ever been able to get in without waiting in line!'",
      },
      {
        id: "n1-168-check-3",
        prompt: "What does 「あんなに高い時計、僕に買えやしないよ」 express?",
        choices: [
          "I might buy that watch tomorrow.",
          "There's no way I could ever afford a watch that expensive! (strong spoken negative)",
          "That watch doesn't even count as expensive.",
          "I have never once seen a watch.",
        ],
        answerIndex: 1,
        explanation:
          "**`V-stem + やしない`** (`買えやしない`) is an emphatic colloquial negative ('no way I could ever buy it!').",
      },
      {
        id: "n1-168-check-4",
        prompt: "Choose the natural completion: こんな軽い傷、痛く（　）よ。",
        choices: ["でも何でもない", "も何ともない", "ためしがない", "やしない"],
        answerIndex: 1,
        explanation:
          "With **`い`-adjectives**, the pattern takes the **`く`-form + も何ともない** (`痛くも何ともない` — doesn't hurt in the slightest!).",
      },
    ],
    takeaway:
      "Deliver crystal-clear, natural N1 dismissal: **`でも何でもない / くも何ともない`** and **`まるっきり`** for flat-out denial, **`V-stem + やしない`** for emphatic spoken 'no way!', **`V-た + ためしがない`** for exasperated 'never once!', and **`うちに入らない`** for 'doesn't even count as X!'",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare ためしがない vs. たことがない",
        reason: "See how exasperated track records differ from neutral life-experience statements.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review everyday N1 spoken idioms",
        reason: "Practice まるっきり, 正反対, 長持ち, and 買い出し for lively Tokyo conversation.",
      },
    ],
  },
};
