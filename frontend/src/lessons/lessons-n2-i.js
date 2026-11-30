/**
 * JLPT N2 Lessons — Batch 9 (Lessons 145–148).
 *
 * Covers:
 * - Lesson 145: Simply Because, Perhaps Because & Official Cause (ばかりに・せいか・につき)
 * - Lesson 146: Ongoing Trends & Shifting Landscapes (に伴って・つつある・次第に・ばかりだ・つつ)
 * - Lesson 147: No Sooner Than & Immediately Upon (か〜ないかのうちに・かと思ったら・次第・と同時に・直ちに)
 * - Lesson 148: Close Calls, Right When & Ever Since (ところだった・ところに・もう少しで・て以来・中を・につけ)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "cause-bakarini-seika-nitsuki": {
    slug: "cause-bakarini-seika-nitsuki",
    hook: {
      setting:
        "Haneda Airport Terminal 2 & a rainy Kichijōji arcade · Friday morning · One forgotten hanko stamp, one mysteriously sleepy afternoon, and three bold shop-window signs",
      text: "Sometimes a massive disaster comes from a single tiny mistake—like the time Leo nearly missed a business trip simply because he forgot one signature stamp on his travel voucher (`忘れたばかりに`). Other times, you can't quite prove why you feel drowsy at 2:00 PM, so you shrug and blame the drizzle ('maybe because of the rain' — `雨のせいか`). And every time you walk down a Japanese shopping arcade, crisp black-and-white placards announce 'Closed due to renovations' (`改装中につき`) or 'One cup per person' (`お一人様一杯につき`). Today we master three ultra-practical JLPT N2 cause expressions that cover deep regret, gentle hunches, and official signage.",
    },
    sections: [
      {
        id: "bakari-ni",
        heading: "1. 'Simply Because of That One Thing!': 〜ばかりに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When something goes terribly wrong and you can trace the entire catastrophe back to **one single regrettable cause**, Japanese uses **`Plain Form + ばかりに`** (with `な-adj + なばかりに` and `Noun + なばかりに` / `であるばかりに`). It translates vividly as **'simply because... / just because of that one thing...'**!",
              "There are two strict JLPT N2 rules for **`〜ばかりに`**. First, the second half of the sentence is **almost always negative, regrettable, or painful**—you are sighing, cringing, or lamenting how one small slip caused an outsized consequence (`一言余計なことを言ったばかりに、彼女を怒らせてしまった` — simply because I said one unnecessary word, I made her angry). Second, unlike neutral `から` or `ので`, **`ばかりに`** never pairs with commands, invitations, or requests (`雨だから家に帰ろう` works; `雨なばかりに家に帰ろう` is totally unnatural!).",
              "Notice the emotional punch: `寝坊したせいで遅刻した` simply blames oversleeping, while `目覚ましをセットし忘れたばかりに、大事な面接に遅れてしまった` zooms in like a dramatic camera close-up on that one tiny forgotten alarm that ruined the whole morning.",
            ],
          },
          {
            type: "examples",
            title: "One Tiny Mistake, One Giant Regret",
            items: [
              {
                jp: "書類にハンコを一つ押し忘れたばかりに、飛行機に乗り遅れそうになった。",
                markup:
                  "{書類|しょるい}にハンコを{一|ひと}つ{押|お}し{忘|わす}れたばかりに、{飛行機|ひこうき}に{乗|の}り{遅|おく}れそうになった。",
                en: "Simply because I forgot to stamp one seal on the paperwork, I nearly missed my flight.",
                literal: "Document on stamp one press-forgot solely-because, airplane to almost-missed.",
              },
              {
                jp: "安さに惹かれてよく確認せずに買ったばかりに、サイズがまったく合わなかった。",
                markup:
                  "{安|やす}さに{惹|ひ}かれてよく{確認|かくにん}せずに{買|か}ったばかりに、サイズがまったく{合|あ}わなかった。",
                en: "Simply because I was drawn in by the cheap price and bought it without checking carefully, the size didn't fit at all.",
                literal: "Cheapness by drawn well without-checking bought solely-because, size completely did-not-fit.",
              },
              {
                jp: "正直に答えすぎたばかりに、会議の空気が一瞬凍りついてしまった。",
                markup:
                  "{正直|しょうじき}に{答|こた}えすぎたばかりに、{会議|かいぎ}の{空気|くうき}が{一瞬|いっしゅん}{凍|こお}りついてしまった。",
                en: "Simply because I answered a little too honestly, the atmosphere in the meeting froze for an instant.",
                literal: "Honestly answered-too-much solely-because, meeting's air one-instant froze-solid.",
              },
              {
                jp: "経験が浅いばかりに、最初は取引先の冗談を真に受けてしまった。",
                markup:
                  "{経験|けいけん}が{浅|あさ}いばかりに、{最初|さいしょ}は{取引先|とりひきさき}の{冗談|じょうだん}を{真|ま}に{受|う}けてしまった。",
                en: "Simply because I was inexperienced, at first I took the client's joke completely literally.",
                literal: "Experience shallow solely-because, at-first client's joke seriously ended-up-taking.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Stamp That Nearly Grounded Leo",
            location: "Tokyo Office Entrance · Friday, 8:40 AM",
            lines: [
              {
                speaker: "Sato-san",
                jp: "レオ君、さっきタクシーに飛び乗ってたけど、大阪出張の飛行機には間に合ったの？",
                markup:
                  "レオ{君|くん}、さっきタクシーに{飛|と}び{乗|の}ってたけど、{大阪出張|おおさかしゅっちょう}の{飛行機|ひこうき}には{間|ま}に{合|あ}ったの？",
                en: "Leo, you were jumping into a taxi earlier—did you make your flight for the Osaka business trip?",
              },
              {
                speaker: "Leo",
                jp: "ギリギリ間に合いました！家を出る前に出張申請書をカバンに入れ忘れたばかりに、わざわざ会社まで取りに戻る羽目になって……。",
                markup:
                  "ギリギリ{間|ま}に{合|あ}いました！{家|いえ}を{出|で}る{前|まえ}に{出張申請書|しゅっちょうしんせいしょ}をカバンに{入|い}れ{忘|わす}れたばかりに、わざわざ{会社|かいしゃ}まで{取|と}りに{戻|もど}る{羽目|はめ}になって……。",
                en: "Just barely! Simply because I forgot to put my travel request form in my bag before leaving home, I ended up having to go all the way back to the office to grab it...",
              },
              {
                speaker: "Sato-san",
                jp: "あちゃあ、それは大変だったね。次は前日の夜に全部まとめておこう！",
                markup:
                  "あちゃあ、それは{大変|たいへん}だったね。{次|つぎ}は{前日|ぜんじつ}の{夜|よる}に{全部|ぜんぶ}まとめておこう！",
                en: "Ouch, that sounds rough. Next time let's pack everything together the night before!",
              },
            ],
            punchline:
              "Leo vowed to keep a laminated checklist taped to his front door—and immediately wrote '1. Do not forget the checklist' at the top.",
          },
        ],
      },
      {
        id: "seika",
        heading: "2. The Uncertain Hunch: 〜せいか",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back in JLPT N3, you learned **`〜せいで`** for blaming a definite negative cause ('it's all the rain's fault!'). Now add a soft question particle **`か`** to make **`Plain Form / Noun の / な-adj な + せいか`**—meaning **'perhaps because... / maybe it's because...'**!",
              "Here is the wonderful twist that catches learners off guard: whereas `せいで` is strictly negative and accusing, **`せいか`** softens the blame so much that it can describe **neutral, puzzling, or even mildly positive/curious hunches**! Sure, you use it for minor annoyances (`雨のせいか、今日は頭が重い` — maybe because of the rain, my head feels heavy), AND you can also use it for unexpected observations (`眼鏡を変えたせいか、少し大人っぽく見えるね` — maybe because you changed your glasses, you look a bit more grown-up!).",
              "Think of **`せいか`** as the polite, humble Japanese way of floating a theory when you aren't 100% certain. You're not pointing an accusing finger—you're tilting your head and saying, 'Hmm, could it be because of X?'",
            ],
          },
          {
            type: "examples",
            title: "Soft Hunches & Everyday Theories",
            items: [
              {
                jp: "朝からずっと雨が降っているせいか、今日はやけに眠い。",
                markup: "{朝|あさ}からずっと{雨|あめ}が{降|ふ}っているせいか、{今日|きょう}はやけに{眠|ねむ}い。",
                en: "Maybe because it's been raining nonstop since morning, I'm unusually sleepy today.",
                literal: "Morning from continuously rain is-falling maybe-because, today terribly sleepy.",
              },
              {
                jp: "最近しっかり運動しているせいか、階段を上っても息が切れなくなった。",
                markup:
                  "{最近|さいきん}しっかり{運動|うんどう}しているせいか、{階段|かいだん}を{上|のぼ}っても{息|いき}が{切|き}れなくなった。",
                en: "Perhaps because I've been exercising regularly lately, I no longer get out of breath climbing stairs.",
                literal: "Recently solidly exercising maybe-because, stairs climb-even breath does-not-run-out.",
              },
              {
                jp: "平日の昼間というせいか、普段は行列ができるラーメン屋が空いていた。",
                markup:
                  "{平日|へいじつ}の{昼間|ひるま}というせいか、{普段|ふだん}は{行列|ぎょうれつ}ができるラーメン{屋|や}が{空|す}いていた。",
                en: "Perhaps because it was the middle of a weekday, the ramen shop that normally has a long line was empty.",
                literal: "Weekday daytime called maybe-because, usually line forms ramen-shop was uncrowded.",
              },
            ],
          },
        ],
      },
      {
        id: "nitsuki",
        heading: "3. Crisp Sign-Board Japanese: 〜につき (Two Classic Uses!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Walk through any Japanese train station, café, museum, or parking garage and you will bump into **`Noun + につき`** (`につき`) within five minutes! It has **two completely distinct, super-common meanings**—both formal, concise, and heavily tested on JLPT N2.",
              "**Use A — Official 'Due to / Because of':** Placed after a crisp noun on signs, notices, and formal announcements to give an official reason: `改装中につき休業いたします` (Closed due to ongoing renovations), `悪天候につき中止` (Canceled due to bad weather), `ただいま清掃中につきご利用いただけません` (Unavailable due to cleaning in progress). Never use this in casual conversation with friends (`風邪につき今日は遊べない` sounds like you're a vending machine putting up an Out-of-Order sign!).",
              "**Use B — Rate / 'Per Unit':** Placed after a counter or unit noun to state a ratio, fee, or quota: `お一人様一回につき五百円` (500 yen per person per session), `一時間につき千円` (1,000 yen per hour), `スタンプ十個につきコーヒー一杯無料` (one free coffee per ten stamps). Once you recognize both halves of `につき`, Japanese street signs and loyalty cards suddenly become crystal clear!",
            ],
          },
          {
            type: "examples",
            title: "Official Notices & Per-Unit Rates",
            items: [
              {
                jp: "店内改装中につき、来週の月曜日まで臨時休業とさせていただきます。",
                markup:
                  "{店内|てんない}{改装中|かいそうちゅう}につき、{来週|らいしゅう}の{月曜日|げつようび}まで{臨時休業|りんじきゅうぎょう}とさせていただきます。",
                en: "Due to interior renovations, we will be temporarily closed until next Monday.",
                literal:
                  "Shop-interior under-renovation due-to, next week's Monday until temporary closure humbly-declare.",
              },
              {
                jp: "危険物持ち込み禁止につき、入り口で手荷物検査を行っております。",
                markup:
                  "{危険物|きけんぶつ}{持|も}ち{込|こ}み{禁止|きんし}につき、{入|い}り{口|ぐち}で{手荷物検査|てにもつけんさ}を{行|おこな}っております。",
                en: "Because hazardous items are prohibited, we are conducting baggage checks at the entrance.",
                literal:
                  "Hazardous-goods bringing-in prohibited due-to, entrance at baggage inspection are-conducting.",
              },
              {
                jp: "こちらの駐輪場は、三時間につき百円のご利用料金がかかります。",
                markup:
                  "こちらの{駐輪場|ちゅうりんじょう}は、{三時間|さんじかん}につき{百円|ひゃくえん}のご{利用料金|りようりょうきん}がかかります。",
                en: "This bicycle parking lot charges a usage fee of 100 yen per three hours.",
                literal: "This bicycle-lot, three hours per 100 yen honored-usage-fee costs.",
              },
              {
                jp: "お買い上げ千円につき、抽選券を一枚差し上げております。",
                markup:
                  "お{買|か}い{上|あ}げ{千円|せんえん}につき、{抽選券|ちゅうせんけん}を{一枚|いちまい}{差|さ}し{上|あ}げております。",
                en: "We give you one raffle ticket for every 1,000 yen spent.",
                literal: "Honored purchase 1,000 yen per, raffle ticket one-sheet humbly-present.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Talk Like a Storefront Sign to Your Friends!",
            wrong: {
              jp: "ごめん、寝不足につき今日のランチはパスするね。",
              markup: "ごめん、{寝不足|ねぶそく}につき{今日|きょう}のランチはパスするね。",
              literal: "Sorry, due-to-official-notice-of-sleep-deprivation, I'll pass on lunch today.",
            },
            right: {
              jp: "ごめん、寝不足のせいか体調がいまいちで、今日のランチはパスするね。",
              markup:
                "ごめん、{寝不足|ねぶそく}のせいか{体調|たいちょう}がいまいちで、{今日|きょう}のランチはパスするね。",
              en: "Sorry, maybe because of lack of sleep I'm not feeling great, so I'll pass on lunch today.",
            },
            explanation:
              "Causal **`につき`** belongs strictly to formal printed signs, notices, and official announcements (`改装中につき`, `悪天候につき`). In conversation, use **`〜のせいか`**, **`〜ので`**, or **`〜から`**.",
          },
        ],
      },
      {
        id: "rainy-arcade-scene",
        heading: "4. Story Scene: The Rainy-Day Bakery Hunt",
        blocks: [
          {
            type: "scene",
            title: "Three Signs and One Sleepy Afternoon",
            location: "Kichijōji Sunroad Arcade · Friday, 3:15 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "ふあぁ……低気圧のせいか、午後からずっと眠いね。あそこの新しいパン屋でクリームパン買って帰ろうよ！",
                markup:
                  "ふあぁ……{低気圧|ていきあつ}のせいか、{午後|ごご}からずっと{眠|ねむ}いね。あそこの{新|あたら}しいパン{屋|や}でクリームパン{買|か}って{帰|かえ}ろうよ！",
                en: "Yawn... maybe because of the low air pressure, I've been sleepy all afternoon. Let's buy cream buns at that new bakery over there on our way home!",
              },
              {
                speaker: "Leo",
                jp: "あ……ミカさん、ドアの張り紙を見てください。「設備点検中につき、本日午後三時で閉店いたします」って書いてあります！",
                markup:
                  "あ……ミカさん、ドアの{張|は}り{紙|がみ}を{見|み}てください。「{設備点検中|せつびてんけんちゅう}につき、{本日|ほんじつ}{午後三時|ごごさんじ}で{閉店|へいてん}いたします」って{書|か}いてあります！",
                en: "Uh... Mika, look at the sign on the door. It says 'Due to equipment inspection, we are closing at 3:00 PM today!'",
              },
              {
                speaker: "Mika",
                jp: "うそっ、今三時十五分じゃん！さっき本屋で十五分立ち読みしたばかりに、クリームパンを逃しちゃったよ〜！",
                markup:
                  "うそっ、{今|いま}{三時十五分|さんじじゅうごふん}じゃん！さっき{本屋|ほんや}で{十五分|じゅうごふん}{立|た}ち{読|よ}みしたばかりに、クリームパンを{逃|のが}しちゃったよ〜！",
                en: "No way, it's 3:15 right now! Simply because I browsed at the bookstore for fifteen minutes earlier, we missed the cream buns!",
              },
              {
                speaker: "Leo",
                jp: "あ、でも隣の和菓子屋さんは開いてますよ！しかも「五百円につき黒豆茶一杯サービス」って書いてあります！",
                markup:
                  "あ、でも{隣|となり}の{和菓子屋|わがしや}さんは{開|あ}いてますよ！しかも「{五百円|ごひゃくえん}につき{黒豆茶|くろまめちゃ}{一杯|いっぱい}サービス」って{書|か}いてあります！",
                en: "Oh, the traditional sweets shop next door is open though! And it says 'One complimentary cup of black-bean tea per 500 yen!'",
              },
            ],
            punchline:
              "Five minutes later, Mika was blissfully sipping roasted black-bean tea with a warm dorayaki—deciding that maybe missing the bakery wasn't such a tragedy after all.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Three N2 Cause Nuances at a Glance",
            body: "• **〜ばかりに**: 'Simply because of that one thing' → deep regret, negative outcome, dramatic focus on one mistake.\n• **〜せいか**: 'Maybe / perhaps because...' → uncertain hunch, softened tone, works for negative OR neutral/mildly positive observations.\n• **〜につき**: (1) Official printed sign 'due to X' (`改装中につき`), or (2) Rate/ratio 'per unit' (`千円につき一枚`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "改装",
        reading: "かいそう",
        meaning: "renovation; remodeling",
        note: "改装中につき = due to renovations",
      },
      {
        word: "臨時休業",
        reading: "りんじきゅうぎょう",
        meaning: "temporary closure",
        note: "Classic storefront sign phrase",
      },
      {
        word: "低気圧",
        reading: "ていきあつ",
        meaning: "low atmospheric pressure",
        note: "Frequently blamed with のせいか in Japan",
      },
      {
        word: "真に受ける",
        reading: "まにうける",
        meaning: "to take seriously / literally",
        note: "Often used with jokes or teasing",
      },
      {
        word: "羽目になる",
        reading: "はめになる",
        meaning: "to end up in a bind / stuck doing",
        note: "Regretful consequence expression",
      },
      {
        word: "駐輪場",
        reading: "ちゅうりんじょう",
        meaning: "bicycle parking lot",
        note: "Compare 駐車場 (car parking lot)",
      },
      {
        word: "抽選券",
        reading: "ちゅうせんけん",
        meaning: "raffle / lottery ticket",
        note: "Common on shopping-street promotions",
      },
      {
        word: "立ち読み",
        reading: "たちよみ",
        meaning: "browsing books while standing",
        note: "Everyday Japanese bookstore culture",
      },
    ],
    miniChecks: [
      {
        id: "n2-145-check-1",
        prompt: "Which sentence uses 〜ばかりに accurately?",
        choices: [
          "毎日練習したばかりに、ピアノがとても上手になった。",
          "傘を忘れたばかりに、ずぶ濡れになって風邪をひいてしまった。",
          "雨が降っているばかりに、タクシーで帰りましょう。",
          "千円ばかりに、スタンプを一個押します。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜ばかりに`** pinpoints a single regrettable cause (`傘を忘れた`) that led to a negative result (`ずぶ濡れになって風邪をひいてしまった`).",
      },
      {
        id: "n2-145-check-2",
        prompt: "Fill in the blank on a museum entrance sign: 展示替え（　）、本日は休館いたします。",
        choices: ["のせいか", "ばかりに", "につき", "のあげく"],
        answerIndex: 2,
        explanation:
          "Official signs giving a crisp reason for closure always use **`Noun + につき`** (`展示替えにつき`).",
      },
      {
        id: "n2-145-check-3",
        prompt: "What does コーヒーを飲みすぎたせいか、なかなか眠れない express?",
        choices: [
          "An official rule prohibiting coffee",
          "A tentative hunch ('maybe because I drank too much coffee')",
          "A joyful celebration of drinking coffee",
          "A per-cup price calculation",
        ],
        answerIndex: 1,
        explanation: "**`〜せいか`** floats a tentative, uncertain cause ('perhaps because...').",
      },
      {
        id: "n2-145-check-4",
        prompt: "What does につき mean in 「お一人様一時間につき八百円」?",
        choices: ["Because of one hour", "Per one hour (rate)", "After one hour", "Simply because of one person"],
        answerIndex: 1,
        explanation:
          "Following a unit/counter noun (`一時間`), **`につき`** expresses a rate or ratio: '800 yen per hour per person.'",
      },
    ],
    takeaway:
      "Pinpoint a single regrettable mistake with **`〜ばかりに`**, float a gentle everyday hunch with **`〜せいか`**, and read Japanese signs and price ratios like a local with **`〜につき`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare ばかりに vs. せいか",
        reason:
          "Analyze real sentences with ばかりに, せいか, and につき to see how clause endings shift with register.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Drill sign & notice kanji",
        reason: "Practice 改装, 臨時, 休業, and 点検 so real Tokyo storefront signs are instantly readable.",
      },
    ],
  },

  "trends-tomonatte-tsutsuaru": {
    slug: "trends-tomonatte-tsutsuaru",
    hook: {
      setting:
        "Inokashira Park Bridge · Crisp autumn afternoon · Watching new boutique bakeries open along the old shopping lane while Leo confesses a kanji-study habit he knows he should fix",
      text: "Walk across Kichijōji today and you can practically feel the neighborhood evolving in real time. Accompanying the rise in international visitors (`観光客の増加に伴って`), quiet old alleys are gradually changing (`次第に変わりつつある`). Meanwhile, Leo's coffee-shop kanji notebook is getting thicker by the week—yet he sheepishly admits that even while knowing he should review yesterday's pages (`復習しなければと知りつつ`), his backlog of forgotten kanji just keeps growing worse (`忘れるばかりだ`). Five sleek JLPT N2 trend and 'while/despite' expressions—let's see how Japanese captures a world in motion!",
    },
    sections: [
      {
        id: "tomonatte-shidaini",
        heading: "1. Side-by-Side Change: 〜に伴って and 次第に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In JLPT N3, you met `〜につれて` ('as X changes, Y changes'). At JLPT N2, newspapers, business reports, and essays upgrade to **`Noun / Verb-dictionary + に伴って`** (`にともなって`, written stem **`に伴い`**, noun-modifier **`に伴う + Noun`**). Literally, `伴う` means 'to accompany'—so **`〜に伴って`** means **'along with / accompanying (a change, expansion, policy, or development), a secondary effect or shift occurs.'**",
              "Notice a super helpful distinction between `につれて` and `に伴って`: `につれて` only tracks **smooth, proportional, one-directional shifts** (`年を取るにつれて`), whereas **`に伴って`** handles BOTH gradual shifts (`人口の増加に伴って交通量が増えた`) AND **discrete institutional events or reforms** (`新幹線の開通に伴い、観光客が急増した` — accompanying the opening of the Shinkansen, tourists surged; `引っ越しに伴う手続き` — procedures accompanying a move).",
              "Right beside it sits the refined adverb **`次第に`** (`しだいに`), meaning **'gradually / step by step.'** Think of **`次第に`** as the slightly more formal, narrative twin of everyday `だんだん`. You hear it in documentaries, weather forecasts, and novels: `空が次第に暗くなってきた` (the sky gradually grew dark), `新しい環境に次第に慣れていった` (gradually grew used to the new environment). Unlike `だんだん`, `次第に` feels poised and literary—ideal for N2 reading passages!",
            ],
          },
          {
            type: "examples",
            title: "Tracking Shifts & Ripple Effects",
            items: [
              {
                jp: "外国人観光客の増加に伴って、駅周辺の多言語案内が充実してきた。",
                markup:
                  "{外国人|がいこくじん}{観光客|かんこうきゃく}の{増加|ぞうか}に{伴|ともな}って、{駅周辺|えきしゅうへん}の{多言語案内|たげんごあんない}が{充実|じゅうじつ}してきた。",
                en: "Accompanying the increase in international tourists, multilingual signage around the station has become much more comprehensive.",
                literal:
                  "Foreign tourists' increase accompanying, station-vicinity multilingual guidance has become substantial.",
              },
              {
                jp: "システムの更新に伴い、今夜午前二時から一時間サービスを停止します。",
                markup:
                  "システムの{更新|こうしん}に{伴|ともな}い、{今夜|こんや}{午前二時|ごぜんにじ}から{一時間|いちじかん}サービスを{停止|ていし}します。",
                en: "In conjunction with the system update, service will be suspended for one hour starting at 2:00 AM tonight.",
                literal: "System update accompanying, tonight 2:00 AM from one hour service will-suspend.",
              },
              {
                jp: "秋が深まるにつれ、井の頭公園の木々も次第に赤く色づいてきた。",
                markup:
                  "{秋|あき}が{深|ふか}まるにつれ、{井|い}の{頭公園|かしらこうえん}の{木々|きぎ}も{次第|しだい}に{赤|あか}く{色|いろ}づいてきた。",
                en: "As autumn deepens, the trees in Inokashira Park have gradually begun to turn crimson.",
                literal: "Autumn deepens as, Inokashira Park's trees also gradually red have colored.",
              },
              {
                jp: "最初は緊張していたレオも、次第に会議で自分の意見を言えるようになった。",
                markup:
                  "{最初|さいしょ}は{緊張|きんちょう}していたレオも、{次第|しだい}に{会議|かいぎ}で{自分|じぶん}の{意見|いけん}を{言|い}えるようになった。",
                en: "Even Leo, who was nervous at first, gradually became able to share his opinions in meetings.",
                literal: "At-first nervous was Leo too, gradually meeting at own opinion became-able-to-say.",
              },
            ],
          },
        ],
      },
      {
        id: "tsutsuaru-bakarida",
        heading: "2. Changing Right Now vs. Sliding Downhill: 〜つつある vs. 〜ばかりだ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now compare two high-frequency JLPT N2 verb endings that both describe an **ongoing directional change**—one neutral/formal, and one dramatically tilted toward worsening trends!",
              "**`Verb ます-stem + つつある`** means **'is in the process of changing / is steadily becoming...'** It is the formal written equivalent of `〜てきている`, used with change-of-state verbs like `変わる` (change), `増える` (increase), `減る` (decrease), `回復する` (recover), `忘れられる` (be forgotten), or `普及する` (spread widely). Picture a documentary narrator observing a trend mid-flight: `働き方は大きく変わりつつある` (work styles are steadily changing), `景気は少しずつ回復しつつある` (the economy is gradually recovering). Note: you do NOT use `つつある` for momentary everyday actions like eating lunch (`今ご飯を食べつつある` ✕—just use `食べている`!).",
              "**`Verb dictionary form + 一方だ / ばかりだ`** (`〜ばかりだ` here uses the **plain dictionary form** of a change verb!) means **'just keeps getting (more and more X) with no sign of stopping!'** Crucially, **`〜ばかりだ`** almost ALWAYS describes a **negative, undesirable, or worrying downward spiral**—`物価は上がるばかりだ` (prices just keep rising), `使わない漢字は忘れるばかりだ` (kanji you don't use just keep slipping away), `体調は悪化するばかりだ` (my health just keeps getting worse). Watch the contrast with `つつある`: `つつある` works for **good OR bad** ongoing changes (`回復しつつある` ○), while `〜ばかりだ` (with dictionary form) strongly gravitates toward **bad/worrying** trends!",
            ],
          },
          {
            type: "examples",
            title: "Ongoing Evolution vs. Unstoppable Downward Slides",
            items: [
              {
                jp: "キャッシュレス決済が普及し、現金を持ち歩かない人が増えつつある。",
                markup:
                  "キャッシュレス{決済|けっさい}が{普及|ふきゅう}し、{現金|げんきん}を{持|も}ち{歩|ある}かない{人|ひと}が{増|ふ}えつつある。",
                en: "As cashless payments spread, the number of people who don't carry cash is steadily increasing.",
                literal: "Cashless payment spreads-and, cash not-carrying people are-in-the-process-of-increasing.",
              },
              {
                jp: "昔ながらの商店街の風景が、ここ十年で少しずつ失われつつある。",
                markup:
                  "{昔|むかし}ながらの{商店街|しょうてんがい}の{風景|ふうけい}が、ここ{十年|じゅうねん}で{少|すこ}しずつ{失|うしな}われつつある。",
                en: "The old-fashioned shopping-street scenery has been gradually disappearing over the past ten years.",
                literal: "Old-fashioned shopping-street scenery, these ten years in little-by-little is-being-lost.",
              },
              {
                jp: "復習をさぼっていると、せっかく覚えた漢字も忘れるばかりだ。",
                markup:
                  "{復習|ふくしゅう}をさぼっていると、せっかく{覚|おぼ}えた{漢字|かんじ}も{忘|わす}れるばかりだ。",
                en: "When you skip review, even the kanji you worked hard to memorize just keep slipping away.",
                literal: "Review skipping if-doing, painstakingly memorized kanji also just-keep-forgetting.",
              },
              {
                jp: "最近、物価も電気代も上がるばかりで、家計がますます厳しくなっている。",
                markup:
                  "{最近|さいきん}、{物価|ぶっか}も{電気代|でんきだい}も{上|あ}がるばかりで、{家計|かけい}がますます{厳|きび}しくなっている。",
                en: "Lately, both prices and electricity bills just keep climbing, making household budgets tighter and tighter.",
                literal:
                  "Recently, prices also electric-bill also only-rise-and, household-finances increasingly strict are becoming.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use つつある for Everyday Instant Actions!",
            wrong: {
              jp: "今、駅前のカフェでコーヒーを飲みつつあります。",
              markup: "{今|いま}、{駅前|えきまえ}のカフェでコーヒーを{飲|の}みつつあります。",
              literal: "Right now, at the station café, I am undergoing the historical trend of drinking coffee.",
            },
            right: {
              jp: "今、駅前のカフェでコーヒーを飲んでいます。",
              markup: "{今|いま}、{駅前|えきまえ}のカフェでコーヒーを{飲|の}んでいます。",
              en: "Right now, I'm drinking coffee at the café in front of the station.",
            },
            explanation:
              "**`〜つつある`** only attaches to **gradual change-of-state verbs** (`変わる`, `増える`, `減る`, `回復する`, `普及する`, `進む`) describing a macro shift or evolving trend—never simple everyday actions like `飲む` or `食べる`!",
          },
        ],
      },
      {
        id: "tsutsu-formal",
        heading: "3. Formal 'While' & Conflicted 'Although': 〜つつ (も)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, drop the `ある` from `つつある` and you get **`Verb ます-stem + つつ (も)`**—a sleek written connector with **two classic JLPT N2 meanings** (both sharing the same subject in both halves of the sentence!).",
              "**Meaning 1 — Formal 'While doing X, also do Y' (formal `ながら`):** `将来のことを考えつつ、今できることに集中する` (while thinking about the future, focus on what you can do now); `美しい景色を眺めつつ、お茶を楽しむ` (enjoy tea while admiring the beautiful scenery). It sounds crisp, poetic, and composed.",
              "**Meaning 2 — Conflicted 'Even though I know/think X, I still do Y' (formal `〜ながらも`, often `つつも`):** This is the JLPT N2 favorite! You pair it with mental/emotional verbs like `知る` (`知りつつ`), `思う` (`思いつつ`), `分かる` (`分かりつつ`), or `反省する` (`反省しつつも`) to express human self-contradiction: `体に悪いと知りつつ、つい夜中にラーメンを食べてしまう` (even while knowing it's bad for my health, I end up eating ramen at midnight!). Notice how clearly `つつも` highlights that bittersweet inner tug-of-war between your wise brain and your everyday habits.",
            ],
          },
          {
            type: "examples",
            title: "Poised 'While' & Guilty 'Even Though'",
            items: [
              {
                jp: "新しい技術を取り入れつつ、昔からの手作業の良さも大切にしている。",
                markup:
                  "{新|あたら}しい{技術|ぎじゅつ}を{取|と}り{入|い}れつつ、{昔|むかし}からの{手作業|てさぎょう}の{良|よ}さも{大切|たいせつ}にしている。",
                en: "While adopting new technology, they also cherish the goodness of traditional handcraft.",
                literal: "New technology adopting-while, old-times-from handwork's goodness also cherish.",
              },
              {
                jp: "早く寝なければと思いつつも、気づいたら午前二時まで小説を読んでしまった。",
                markup:
                  "{早|はや}く{寝|ね}なければと{思|おも}いつつも、{気|き}づいたら{午前二時|ごぜんにじ}まで{小説|しょうせつ}を{読|よ}んでしまった。",
                en: "Even while thinking I had to go to bed early, before I knew it I had read the novel until 2:00 AM.",
                literal: "Early must-sleep thinking-although, when-noticed 2:00 AM until novel ended-up-reading.",
              },
              {
                jp: "ダメだと分かりつつ、もちの可愛い顔を見るとついおやつをあげてしまう。",
                markup:
                  "ダメだと{分|わ}かりつつ、もちの{可愛|かわい}い{顔|かお}を{見|み}るとついおやつをあげてしまう。",
                en: "Even though I know I shouldn't, when I see Mochi's cute face I can't help giving him a treat.",
                literal: "No-good knowing-although, Mochi's cute face when-see unintentionally treat end-up-giving.",
              },
            ],
          },
          {
            type: "scene",
            title: "Midnight Ramen & Kanji Confessions",
            location: "Inokashira Park Bench · Autumn afternoon",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、最近の吉祥寺、観光客が増えたのに伴って、おしゃれなカフェがどんどん増えつつあるよね。",
                markup:
                  "レオ、{最近|さいきん}の{吉祥寺|きちじょうじ}、{観光客|かんこうきゃく}が{増|ふ}えたのに{伴|ともな}って、おしゃれなカフェがどんどん{増|ふ}えつつあるよね。",
                en: "Leo, in Kichijōji lately, along with the rise in tourists, stylish cafés are steadily increasing, aren't they?",
              },
              {
                speaker: "Leo",
                jp: "ほんとですね。街の雰囲気も次第に変わってきましたね。あ、そういえば僕のN2の漢字ノート、最近サボってたせいで覚えた字が忘れるばかりなんです……。",
                markup:
                  "ほんとですね。{街|まち}の{雰囲気|ふんいき}も{次第|しだい}に{変|か}わってきましたね。あ、そういえば{僕|ぼく}のN2の{漢字|かんじ}ノート、{最近|さいきん}サボってたせいで{覚|おぼ}えた{字|じ}が{忘|わす}れるばかりなんです……。",
                en: "They really are. The neighborhood vibe has gradually shifted too. Oh, speaking of which, because I've been slacking on my N2 kanji notebook lately, the characters I memorized just keep fading away...",
              },
              {
                speaker: "Mika",
                jp: "ふふ、「毎日復習しなきゃ」と思いつつ、ついゲームしちゃうんでしょ？",
                markup:
                  "ふふ、「{毎日|まいにち}{復習|ふくしゅう}しなきゃ」と{思|おも}いつつ、ついゲームしちゃうんでしょ？",
                en: "Hehe, even while thinking 'I have to review every day,' you end up playing video games instead, right?",
              },
            ],
            punchline:
              "Leo tried to deny it, then realized his phone screen was literally still open to a puzzle game he had promised to close 'in five minutes' an hour ago.",
          },
        ],
      },
      {
        id: "kohaku-tradition-scene",
        heading: "4. Story Scene: Tradition Meets Tomorrow",
        blocks: [
          {
            type: "scene",
            title: "Kenji-san's Quiet Balance",
            location: "Kissaten Kohaku · Late afternoon",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "街のキャッシュレス化に伴って、うちも先月からカード決済を導入したんだよ。",
                markup:
                  "{街|まち}のキャッシュレス{化|か}に{伴|ともな}って、うちも{先月|せんげつ}からカード{決済|けっさい}を{導入|どうにゅう}したんだよ。",
                en: "Accompanying the neighborhood's shift to cashless payments, we introduced card payments last month too.",
              },
              {
                speaker: "Leo",
                jp: "えっ、すごい！昔ながらの喫茶店も少しずつ変わりつつあるんですね！",
                markup:
                  "えっ、すごい！{昔|むかし}ながらの{喫茶店|きっさてん}も{少|すこ}しずつ{変|か}わりつつあるんですね！",
                en: "Whoa, awesome! Even classic kissaten coffee shops are gradually evolving!",
              },
              {
                speaker: "Kenji-san",
                jp: "便利な仕組みは取り入れつつ、サイフォンで淹れる味だけは絶対に守るつもりだ。時代の変化に合わせつつも、芯は曲げないのがプロの流儀だな。",
                markup:
                  "{便利|べんり}な{仕組|しく}みは{取|と}り{入|い}れつつ、サイフォンで{淹|い}れる{味|あじ}だけは{絶対|ぜったい}に{守|まも}るつもりだ。{時代|じだい}の{変化|へんか}に{合|あ}わせつつも、{芯|しん}は{曲|ま}げないのがプロの{流儀|りゅうぎ}だな。",
                en: "While adopting convenient tools, I'm determined to protect the siphon-brewed flavor no matter what. Adapting to the changing times while never bending your core—that's the mark of a pro.",
              },
            ],
            punchline:
              "Mochi celebrated the new card reader by immediately sitting directly on top of it, forcing every customer to pay with exact change until his nap ended.",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Don't Mix Up つつある vs. つつ!",
            body: "• **V-stem + つつある** = 'is in the process of changing' (predicate at the end of a clause: `変わりつつある`).\n• **V-stem + つつ (も)** = 'while doing X / even though X' (connects two clauses with the same subject: `知りつつ食べてしまう`).\nOne describes a **macro trend in progress**; the other connects **two simultaneous or conflicting actions/thoughts**!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "伴う",
        reading: "ともなう",
        meaning: "to accompany; to go hand in hand with",
        note: "Forms に伴って / に伴い / に伴うN",
      },
      {
        word: "普及",
        reading: "ふきゅう",
        meaning: "widespread adoption; diffusion",
        note: "Classic partner for つつある",
      },
      { word: "物価", reading: "ぶっか", meaning: "cost of living; prices of goods", note: "物価が上がるばかりだ" },
      { word: "家計", reading: "かけい", meaning: "household budget / finances", note: "Frequent in N2 news articles" },
      {
        word: "導入",
        reading: "どうにゅう",
        meaning: "introduction; adoption (of a system)",
        note: "Business & tech staple",
      },
      {
        word: "充実",
        reading: "じゅうじつ",
        meaning: "enrichment; becoming full/comprehensive",
        note: "案内が充実してきた",
      },
      { word: "悪化", reading: "あっか", meaning: "deterioration; worsening", note: "Often paired with するばかりだ" },
      {
        word: "流儀",
        reading: "りゅうぎ",
        meaning: "style; way of doing things; creed",
        note: "プロの流儀 = a pro's way",
      },
    ],
    miniChecks: [
      {
        id: "n2-146-check-1",
        prompt: "Which sentence uses 〜つつある correctly?",
        choices: [
          "今、台所で晩ご飯を作りつつある。",
          "少子高齢化が進み、地方の人口は減少しつつある。",
          "明日、友達と映画を見つつある。",
          "昨日、駅で先生に会いつつあった。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜つつある`** pairs with gradual change-of-state verbs (`減少する`, `変わる`, `増える`) to describe an ongoing macro trend.",
      },
      {
        id: "n2-146-check-2",
        prompt: "Choose the natural completion for a worsening trend: 運動不足のせいで、体重は増える（　）。",
        choices: ["つつあるよ", "ばかりだ", "につきだ", "に伴ってだ"],
        answerIndex: 1,
        explanation:
          "**`V-dictionary + ばかりだ`** expresses a negative/undesirable trend that just keeps progressing (`増えるばかりだ`).",
      },
      {
        id: "n2-146-check-3",
        prompt: "What nuance does 「体に悪いと知りつつ、甘いものを食べてしまう」 carry?",
        choices: [
          "Because it's bad for my body, I stopped eating sweets.",
          "Even though I know it's bad for my body, I still end up eating sweets.",
          "Sweets are gradually becoming bad for my body.",
          "Accompanying eating sweets, I learned it was bad.",
        ],
        answerIndex: 1,
        explanation:
          "**`V-stem + つつ (も)`** with cognitive verbs like `知る` expresses a conflicted 'even though / while knowing.'",
      },
      {
        id: "n2-146-check-4",
        prompt: "Fill in the blank: 新路線の開業（　）、駅前の人通りが大きく増えた。",
        choices: ["ばかりに", "に伴い", "つつも", "のせいか"],
        answerIndex: 1,
        explanation:
          "**`に伴い`** (`に伴って`) links a major event or shift (`新路線の開業`) with its accompanying consequence (`人通りが大きく増えた`).",
      },
    ],
    takeaway:
      "Describe a changing world with precision: link ripple effects with **`に伴って`**, mark steady pace with **`次第に`**, track ongoing evolution with **`つつある`**, warn of worsening slides with **`ばかりだ`**, and express poised simultaneity or guilty contradiction with **`つつ (も)`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Parse real news trend sentences",
        reason:
          "Paste Japanese news paragraphs containing に伴い and つつある to see how formal clauses chain together.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N2 change-of-state verbs",
        reason: "Practice 普及, 充実, 悪化, and 導入—the exact verbs that power JLPT N2 trend passages.",
      },
    ],
  },

  "no-sooner-than-n2": {
    slug: "no-sooner-than-n2",
    hook: {
      setting:
        "Kichijōji Station North Exit · Sudden summer cloudburst · One step outside the ticket gate, zero umbrella, and Tokyo weather changing its mind twice in ninety seconds",
      text: "Tokyo summer weather has a wicked sense of comedic timing. No sooner did Leo step outside Kichijōji Station than a tropical downpour drenched his shirt (`出たか出ないかのうちに`). Just when he thought the sky had finally cleared (`晴れたかと思ったら`), thunder cracked overhead again! Meanwhile, back at the office, Buchō Takahashi was emailing crisp JLPT N2 action verbs: 'Contact me as soon as you arrive (`到着次第`)', 'Simultaneously with the announcement (`発表と同時に`)', and 'Please respond immediately (`直ちに`).' Today we master the five lightning-fast timing expressions of JLPT N2.",
    },
    sections: [
      {
        id: "ka-naika-toomottara",
        heading: "1. Split-Second Chains & Sudden Reversals: 〜か〜ないかのうちに & 〜かと思ったら",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "To capture two events happening so close together that the first one has **barely even finished** before the second explodes onto the scene, Japanese builds a gorgeous rhythmic sandwich: **`Verb (dictionary / た-form) + か + Verb ない-form + かのうちに`** (`出るか出ないかのうちに` / `出たか出ないかのうちに`)! Literally 'in the span of whether it happened or hadn't happened yet,' it means **'no sooner had X happened than Y!'**",
              "Watch the classic JLPT N2 rule for **`〜か〜ないかのうちに`**: the second event is **instantaneous, surprising, or beyond the speaker's calm control**—you NEVER end it with a calm volitional plan or command (`家に着くか着かないかのうちに宿題をしよう` ✕!). Instead, use vivid real-time happenings: `ベルが鳴るか鳴らないかのうちに、生徒たちが飛び出した` (no sooner did the bell ring than the students bolted out); `ベッドに横になるか横にならないかのうちに眠ってしまった` (I fell asleep the instant my head hit the pillow).",
              "Right beside it sits **`Verb た-form + かと思ったら`** (or **`かと思うと`**), which means **'just when I thought X happened, immediately Y!'** It shines in two dramatic scenarios: (1) **Lightning-fast sequence** (`店に入ったかと思ったら、もう満席になった` — barely had I stepped inside when the shop filled up), and (2) **Rapid back-and-forth reversal** (`雨が止んだかと思ったら、また降り出した` — just when I thought the rain stopped, it started pouring again; `泣いたかと思ったら、もう笑っている` — one second the baby is crying, the next second laughing!). Because it describes observing something surprising, the subject of the second half is usually **someone/something else** (weather, babies, cats, crowds), rarely your own planned action.",
            ],
          },
          {
            type: "examples",
            title: "Split-Second Timing & Whiplash Reversals",
            items: [
              {
                jp: "駅の改札を出たか出ないかのうちに、激しい夕立が降り出した。",
                markup:
                  "{駅|えき}の{改札|かいさつ}を{出|で}たか{出|で}ないかのうちに、{激|はげ}しい{夕立|ゆうだち}が{降|ふ}り{出|だ}した。",
                en: "No sooner had I stepped out of the station ticket gate than a fierce evening shower started pouring.",
                literal: "Station ticket-gate exited-or-not within, fierce evening-shower began-falling.",
              },
              {
                jp: "講義が終わるか終わらないかのうちに、教室の後ろから大きなため息が聞こえた。",
                markup:
                  "{講義|こうぎ}が{終|お}わるか{終|お}わらないかのうちに、{教室|きょうしつ}の{後|うし}ろから{大|おお}きなため{息|いき}が{聞|き}こえた。",
                en: "No sooner had the lecture ended than a huge sigh was heard from the back of the classroom.",
                literal: "Lecture ends-or-not within, classroom back from big sigh was-audible.",
              },
              {
                jp: "さっきまで曇っていたかと思ったら、急にまぶしい日差しが差し込んできた。",
                markup:
                  "さっきまで{曇|くも}っていたかと{思|おも}ったら、{急|きゅう}にまぶしい{日差|ひざ}しが{差|さ}し{込|こ}んできた。",
                en: "Just when I thought it was overcast a moment ago, dazzling sunlight suddenly streamed in.",
                literal: "Moment-ago until cloudy was thought-when, suddenly dazzling sunlight streamed-in.",
              },
              {
                jp: "もちは膝の上に乗ってきたかと思うと、三秒後にはもういびきをかいていた。",
                markup:
                  "もちは{膝|ひざ}の{上|うえ}に{乗|の}ってきたかと{思|おも}うと、{三秒後|さんびょうご}にはもういびきをかいていた。",
                en: "No sooner had Mochi hopped onto my lap than three seconds later he was already snoring.",
                literal: "Mochi lap on climbed thought-when, three-seconds-later already was-snoring.",
              },
            ],
          },
        ],
      },
      {
        id: "shidai-verb",
        heading: "2. Business-Email Superstar: Verb ます-stem + 次第 (しだい)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Remember our teaser from Lesson 142? Here is the other famous half of **`次第`**! While `Noun + 次第で` means 'depending on X,' **`Verb ます-stem + 次第`** (`確認次第`, `到着次第`, `分かり次第`) means **'as soon as X happens, I/we will immediately do Y!'**",
              "This is one of the single most useful phrases in Japanese business life—you will type it in emails practically every week! Notice its strict **future-action rule**: **`V-stem + 次第`** is ALWAYS used for **planned future actions, promises, or polite requests** (`準備ができ次第、会議を始めます`; `結果が分かり次第、メールにてご連絡いたします`). You NEVER use it to narrate a past surprise (`駅に着き次第、雨が降った` ✕—use `着いた途端に` or `着いたか着かないかのうちに` for past surprises!).",
              "Also notice a neat shortcut with `する`-verbs: you can drop `し` cleanly! Instead of `到着し次第`, native Japanese business emails write **`到着次第`** (`とうちゃくしだい`), **`確認次第`** (`かくにんしだい`), **`決定次第`** (`けっていしだい`). Crisp, polite, and effortlessly professional!",
            ],
          },
          {
            type: "examples",
            title: "Polite Business Promises with 〜次第",
            items: [
              {
                jp: "新しい日程が決まり次第、関係者の皆様へメールでお知らせいたします。",
                markup:
                  "{新|あたら}しい{日程|にってい}が{決|き}まり{次第|しだい}、{関係者|かんけいしゃ}の{皆様|みなさま}へメールでお{知|し}らせいたします。",
                en: "As soon as the new schedule is decided, we will notify everyone involved by email.",
                literal: "New schedule decided as-soon-as, related everyone to by-email humbly-inform.",
              },
              {
                jp: "空港に到着次第、担当の佐藤まで一本お電話いただけますか。",
                markup:
                  "{空港|くうこう}に{到着|とうちゃく}{次第|しだい}、{担当|たんとう}の{佐藤|さとう}まで{一本|いっぽん}お{電話|でんわ}いただけますか。",
                en: "As soon as you arrive at the airport, could you give Sato (our person in charge) a quick call?",
                literal: "Airport at arrival-as-soon-as, in-charge Sato to one phone-call could-you-give.",
              },
              {
                jp: "在庫を確認次第、折り返しお返事いたしますので少々お待ちください。",
                markup:
                  "{在庫|ざいこ}を{確認|かくにん}{次第|しだい}、{折|お}り{返|かえ}しお{返事|へんじ}いたしますので{少々|しょうしょう}お{待|ま}ちください。",
                en: "As soon as we check our inventory, we will reply right away, so please wait just a moment.",
                literal: "Stock confirm as-soon-as, right-back reply will-do so a-little please-wait.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Use V-stem + 次第 for Past Events!",
            wrong: {
              jp: "昨日、家に着き次第、すぐにシャワーを浴びた。",
              markup: "{昨日|きのう}、{家|いえ}に{着|つ}き{次第|しだい}、すぐにシャワーを{浴|あ}びた。",
              literal: "Yesterday, as-soon-as-future-promise arriving home, I took a shower.",
            },
            right: {
              jp: "昨日、家に着いてすぐ（／着くなり）、シャワーを浴びた。",
              markup: "{昨日|きのう}、{家|いえ}に{着|つ}いてすぐ（／{着|つ}くなり）、シャワーを{浴|あ}びた。",
              en: "Yesterday, as soon as I got home, I took a shower.",
            },
            explanation:
              "**`V-stem + 次第`** is strictly for **future plans, promises, or instructions** (`着き次第連絡します`). For past completed events, use `〜てすぐ`, `〜たとたんに`, or `〜か〜ないかのうちに`.",
          },
        ],
      },
      {
        id: "todoujini-tadachini",
        heading: "3. Simultaneously & Immediately: 〜と同時に and 直ちに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Rounding out our speed squad are two crisp formal tools: **`Verb-dictionary / Noun + と同時に`** (`とどうじに`) and the urgent adverb **`直ちに`** (`ただちに`).",
              "**`〜と同時に`** has two super-clean uses: (1) **Literal simultaneity**—two events happening at the exact same instant (`入社と同時に一人暮らしを始めた` — started living alone at the same time as joining the company; `チャイムが鳴ると同時にドアが開いた` — the door opened the instant the chime rang), and (2) **Coexisting dual qualities**—'at the same time as being X, it is also Y' (`この仕事は大変であると同時に、やりがいも大きい` — this job is tough, and at the same time deeply rewarding; `嬉しいと同時に少し寂しい` — happy and a little sad at the same time).",
              "**`直ちに`** (`ただちに`) is the formal, urgent big brother of `すぐに`—meaning **'immediately / without a moment's delay.'** You hear it in emergency announcements, medical instructions, and crisp executive directives (`不具合が見つかった場合は、直ちに使用を中止してください` — if a defect is found, please stop using it immediately; `直ちに現場へ向かった` — headed to the scene immediately). Don't use `直ちに` for casual hangouts unless you're joking (`直ちにアイスを食べよう！` — 'Let us consume ice cream forthwith!').",
            ],
          },
          {
            type: "examples",
            title: "Simultaneous Moments & Urgent Action",
            items: [
              {
                jp: "大学を卒業すると同時に、東京のIT企業で働き始めた。",
                markup:
                  "{大学|だいがく}を{卒業|そつぎょう}すると{同時|どうじ}に、{東京|とうきょう}のIT{企業|きぎょう}で{働|はたら}き{始|はじ}めた。",
                en: "Right upon graduating from university, I started working at an IT company in Tokyo.",
                literal: "University graduate simultaneously-with, Tokyo's IT company at started-working.",
              },
              {
                jp: "リーダーに選ばれて光栄であると同時に、大きな責任も感じている。",
                markup:
                  "リーダーに{選|えら}ばれて{光栄|こうえい}であると{同時|どうじ}に、{大|おお}きな{責任|せきにん}も{感|かん}じている。",
                en: "I'm honored to be chosen as leader, and at the same time I feel a heavy responsibility.",
                literal: "Leader as being-chosen honored is simultaneously-with, big responsibility also am-feeling.",
              },
              {
                jp: "警報が鳴ったら、作業を止めて直ちに安全な場所へ避難してください。",
                markup:
                  "{警報|けいほう}が{鳴|な}ったら、{作業|さぎょう}を{止|と}めて{直|ただ}ちに{安全|あんぜん}な{場所|ばしょ}へ{避難|ひなん}してください。",
                en: "If the alarm sounds, stop your work and evacuate immediately to a safe place.",
                literal: "Alarm sounds-if, work stopping immediately safe place toward please-evacuate.",
              },
            ],
          },
          {
            type: "scene",
            title: "The Office Server Hiccup",
            location: "Leo's Desk · Thursday, 2:10 PM",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "レオ君、さっきのテストサイトの不具合、原因が分かり次第、私と佐藤さんに共有してくれるかな。",
                markup:
                  "レオ{君|くん}、さっきのテストサイトの{不具合|ふぐあい}、{原因|げんいん}が{分|わ}かり{次第|しだい}、{私|わたし}と{佐藤|さとう}さんに{共有|きょうゆう}してくれるかな。",
                en: "Leo, regarding that test-site glitch earlier—as soon as you find the cause, could you share it with me and Sato-san?",
              },
              {
                speaker: "Leo",
                jp: "承知いたしました！今ログを確認しておりますので、原因を特定し次第、直ちに修正パッチを当ててご報告いたします。",
                markup:
                  "{承知|しょうち}いたしました！{今|いま}ログを{確認|かくにん}しておりますので、{原因|げんいん}を{特定|とくてい}し{次第|しだい}、{直|ただ}ちに{修正|しゅうせい}パッチを{当|あ}ててご{報告|ほうこく}いたします。",
                en: "Understood! I'm checking the logs right now, so as soon as I identify the cause, I'll apply a fix patch immediately and report back.",
              },
              {
                speaker: "Sato-san",
                jp: "頼もしいね！原因究明と同時に、再発防止のチェックリストも作っておこう。",
                markup:
                  "{頼|たの}もしいね！{原因究明|げんいんきゅうめい}と{同時|どうじ}に、{再発防止|さいはつぼうし}のチェックリストも{作|つく}っておこう。",
                en: "How reliable! Alongside investigating the cause, let's also prepare a prevention checklist.",
              },
            ],
            punchline:
              "Five minutes later, Leo found the bug—a single stray comma—fixed it immediately (`直ちに`), and felt like a movie hacker.",
          },
        ],
      },
      {
        id: "cloudburst-scene",
        heading: "4. Story Scene: The 90-Second Kichijōji Monsoon",
        blocks: [
          {
            type: "scene",
            title: "Never Trust a Tokyo July Sky",
            location: "Kichijōji Station North Exit · Friday, 5:30 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、びしょ濡れじゃないですか！どうしたんですか？",
                markup: "ミカさん、びしょ{濡|ぬ}れじゃないですか！どうしたんですか？",
                en: "Mika, you're soaked! What happened?",
              },
              {
                speaker: "Mika",
                jp: "聞いてよ！駅の北口を出たか出ないかのうちに、バケツをひっくり返したみたいなゲリラ豪雨が降ってきたの！",
                markup:
                  "{聞|き}いてよ！{駅|えき}の{北口|きたぐち}を{出|で}たか{出|で}ないかのうちに、バケツをひっくり{返|かえ}したみたいなゲリラ{豪雨|ごうう}が{降|ふ}ってきたの！",
                en: "Listen to this! No sooner had I stepped out of the station North Exit than a torrential downpour like someone overturned a bucket hit me!",
              },
              {
                speaker: "Leo",
                jp: "うわあ！しかも今、急に止んだかと思ったら、もう青空が出てますよ！",
                markup:
                  "うわあ！しかも{今|いま}、{急|きゅう}に{止|や}んだかと{思|おも}ったら、もう{青空|あおぞら}が{出|で}てますよ！",
                en: "Whoa! And right now, just when I thought it suddenly stopped, blue sky is already peeking out!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ、悔しい〜！でも虹が出てるのを見ると、悔しいと同時にちょっと得した気分になるね。よし、琥珀に着き次第、熱いカフェオレを頼もう！",
                markup:
                  "ほんとだ、{悔|くや}しい〜！でも{虹|にじ}が{出|で}てるのを{見|み}ると、{悔|くや}しいと{同時|どうじ}にちょっと{得|とく}した{気分|きぶん}になるね。よし、{琥珀|こはく}に{着|つ}き{次第|しだい}、{熱|あつ}いカフェオレを{頼|たの}もう！",
                en: "You're right, how frustrating! Though seeing a rainbow makes me feel frustrated and a little lucky at the same time. All right, as soon as we reach Kohaku, let's order hot café au lait!",
              },
            ],
            punchline:
              "Kenji-san saw Mika's drenched sneakers the instant the door chimed (`鳴ると同時に`) and had a warm towel waiting on the counter before she could even say hello.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Speed & Simultaneity Map",
            body: "• **〜か〜ないかのうちに**: 'No sooner had X than Y!' (past/real-time sudden event, no volition).\n• **〜かと思ったら**: 'Just when I thought X, immediately Y!' (rapid sequence or weather/mood reversal).\n• **V-stem + 次第**: 'As soon as X, I/we will do Y' (formal future action/promise only!).\n• **〜と同時に**: 'Simultaneously with X' OR 'both X and Y at the same time.'\n• **直ちに**: 'Immediately / without delay' (formal/urgent `すぐに`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "夕立",
        reading: "ゆうだち",
        meaning: "sudden late-afternoon summer shower",
        note: "Classic Japanese summer word",
      },
      {
        word: "直ちに",
        reading: "ただちに",
        meaning: "immediately; at once (formal)",
        note: "Urgent counterpart of すぐに",
      },
      {
        word: "不具合",
        reading: "ふぐあい",
        meaning: "defect; malfunction; software bug",
        note: "Essential tech & business word",
      },
      {
        word: "特定",
        reading: "とくてい",
        meaning: "identification; pinpointing",
        note: "原因を特定する = pinpoint the cause",
      },
      { word: "在庫", reading: "ざいこ", meaning: "stock; inventory", note: "在庫を確認次第 = once stock is checked" },
      { word: "避難", reading: "ひなん", meaning: "evacuation; taking shelter", note: "Often paired with 直ちに" },
      { word: "光栄", reading: "こうえい", meaning: "honor; privilege", note: "な-adjective; formal speech favorite" },
      {
        word: "折り返し",
        reading: "おりかえし",
        meaning: "by return (call/email); right back",
        note: "折り返しご連絡いたします",
      },
    ],
    miniChecks: [
      {
        id: "n2-147-check-1",
        prompt: "Which sentence uses V-stem + 次第 accurately?",
        choices: [
          "昨日、雨が止み次第、散歩に出かけた。",
          "資料が完成し次第、すぐにお送りいたします。",
          "ベルが鳴り次第、雷が落ちた。",
          "天気次第、メールを送ります。",
        ],
        answerIndex: 1,
        explanation:
          "**`V-stem + 次第`** (`完成し次第`) is strictly for **future planned actions or business promises**, never past events or uncontrollable surprises.",
      },
      {
        id: "n2-147-check-2",
        prompt: "Fill in the blank: ベッドに横になった（　）、朝までぐっすり眠ってしまった。",
        choices: ["次第", "か横にならないかのうちに", "直ちに", "と同時に"],
        answerIndex: 1,
        explanation:
          "**`横になったか横にならないかのうちに`** captures falling asleep the very instant your head hit the pillow.",
      },
      {
        id: "n2-147-check-3",
        prompt: "Which pattern best captures a sudden weather reversal: 「さっき晴れた（　）、また雨が降り出した」?",
        choices: ["次第", "かと思ったら", "直ちに", "につき"],
        answerIndex: 1,
        explanation:
          "**`〜かと思ったら`** (`晴れたかと思ったら`) excels at rapid, surprising reversals ('just when I thought it cleared up, it started raining again!').",
      },
      {
        id: "n2-147-check-4",
        prompt: "What does 「嬉しいと同時に少し不安もある」 mean?",
        choices: [
          "I'm happy immediately after being anxious.",
          "I feel happy, and at the same time I'm also a little anxious.",
          "As soon as I'm happy, my anxiety will vanish.",
          "I'm happy simply because I'm anxious.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜と同時に`** expresses two coexisting qualities or feelings ('both happy and slightly anxious at the same time').",
      },
    ],
    takeaway:
      "Capture every shade of instant timing: **`〜か〜ないかのうちに`** for split-second chains, **`〜かと思ったら`** for sudden reversals, **`V-stem + 次第`** for formal future 'as soon as,' **`〜と同時に`** for simultaneity or dual feelings, and **`直ちに`** for urgent immediate action.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "Katsuyo",
        action: "Drill verb ます-stems & ない-forms",
        reason: "Fast recall of both stems makes forming VかVないかのうちに and V-stem + 次第 automatic.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice urgent & business vocabulary",
        reason: "Review 不具合, 特定, 在庫, and 折り返し for real Japanese workplace communication.",
      },
    ],
  },

  "timing-tokorodatta-teirai": {
    slug: "timing-tokorodatta-teirai",
    hook: {
      setting:
        "Kissaten Kohaku · Busy Saturday lunch rush · One wobbling tray of three iced coffees, one badly timed phone call, and one nostalgic whiff of roasted chestnuts",
      text: "Helping Kenji-san clear tables on a packed Saturday seemed easy—until Leo's toe caught the edge of a rug and he nearly sent three iced coffees flying across the room (`もう少しで落とすところだった`). The second he finally collapsed into a chair to catch his breath, his phone rang with an urgent delivery question (`座ったところに`). Yet ever since he started spending weekends at Kissaten Kohaku (`通い始めて以来`), he wouldn't trade this cozy chaos for anything—and whenever the crisp scent of autumn hits Kichijōji (`秋になるにつけ`), he remembers his very first day in Tokyo. Close calls, untimely interruptions, 'ever since,' and emotional triggers—let's unpack all five!",
    },
    sections: [
      {
        id: "tokorodatta-tokoroni",
        heading: "1. Narrow Escapes & Awkward Interruptions: もう少しで〜ところだった and 〜ところに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every language needs a dramatic 'Phew, that was SO close!' structure. In Japanese, you pair **`もう少しで`** (or **`あやうく`** — 'dangerously close to') with **`Verb dictionary form + ところだった`**! Literally 'it was at the exact spot of doing X,' **`もう少しで〜ところだった`** means **'I almost did X / I came this close to X (thank goodness I didn't!)'**",
              "Notice that it almost ALWAYS celebrates dodging a **disaster or blunder**: `もう少しで電車に乗り遅れるところだった` (I almost missed the train!), `あやうく大事なデータを消してしまうところだった` (I dangerously nearly deleted important data!), `もう少しで転ぶところだった` (I nearly tripped!). Because the verb before `ところだった` is the **dictionary form** (`落とすところだった`, NEVER `落としたところだった`), you know the disaster was avoided at the very last millisecond!",
              "Now shift one particle to **`Verb (dictionary / ている / た) + ところに / ところへ`**—meaning **'right at the moment when X (an interruption or new arrival happened)!'** Picture classic sitcom timing: `ちょうど出かけようとしたところに、宅配便が届いた` (just as I was about to head out, a delivery arrived!), `お風呂に入っているところに、大事な電話がかかってきた` (right while I was in the bath, an important phone call came in!). Often paired with **`ちょうど`** ('just / right'), it highlights the uncanny—often inconvenient—timing of whatever burst in.",
            ],
          },
          {
            type: "examples",
            title: "Phew! Close Calls & Sitcom-Level Interruptions",
            items: [
              {
                jp: "段差につまずいて、もう少しでコーヒーのカップを全部落とすところだった。",
                markup:
                  "{段差|だんさ}につまずいて、もう{少|すこ}しでコーヒーのカップを{全部|ぜんぶ}{落|お}とすところだった。",
                en: "I tripped on the step and nearly dropped every single coffee cup.",
                literal: "Step on tripping, a-little-more-with coffee cups all drop-spot-was.",
              },
              {
                jp: "あやうく締め切りを忘れて、チーム全員に迷惑をかけるところだった。",
                markup:
                  "あやうく{締|し}め{切|き}りを{忘|わす}れて、チーム{全員|ぜんいん}に{迷惑|めいわく}をかけるところだった。",
                en: "I came perilously close to forgetting the deadline and causing trouble for the whole team.",
                literal: "Dangerously deadline forgetting, team everyone to trouble cause-spot-was.",
              },
              {
                jp: "やっと椅子に座って一息ついたところに、また新しいお客さんが入ってきた。",
                markup:
                  "やっと{椅子|いす}に{座|すわ}って{一息|ひといき}ついたところに、また{新|あたら}しいお{客|きゃく}さんが{入|はい}ってきた。",
                en: "Right as I finally sat down in a chair and caught my breath, another new customer walked in.",
                literal: "Finally chair on sat breather-took right-at-that-moment, again new customer entered.",
              },
              {
                jp: "ちょうどレオの噂話をしていたところへ、本人が笑顔で現れた。",
                markup:
                  "ちょうどレオの{噂話|うわさばなし}をしていたところへ、{本人|ほんにん}が{笑顔|えがお}で{現|あらわ}れた。",
                en: "Just while we were talking about Leo, the man himself appeared with a big smile.",
                literal: "Just Leo's gossip doing-was right-into-that-moment, the-person-himself smile-with appeared.",
              },
            ],
          },
        ],
      },
      {
        id: "te-irai-naka-o",
        heading: "2. 'Ever Since' & 'In the Midst Of': 〜て以来 and 〜中を / 中では",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When an event happened in the past and a **continuous state or unbroken habit has lasted from that day right up to the present**, Japanese uses **`Verb て-form + 以来`** (`ていらい`) or **`Noun + 以来`** (`卒業以来`, `去年以来`)—meaning **'ever since X!'**",
              "Keep two crisp rules in mind for **`〜て以来`**: (1) The starting event happened **once at a specific past point** (`日本に来て以来`, `あの映画を見て以来`)—never a tiny instant from two minutes ago (`さっきコーヒーを飲んで以来` sounds hilariously overdramatic!). (2) The second half describes a **continuous ongoing state or unbroken pattern** (`ずっと続けている`, `一度も会っていない`, `毎日欠かさず書いている`)—never a single one-off past action (`卒業して以来、一度だけ東京へ行った` sounds off; use `卒業してから`).",
              "Next, meet a warmly appreciative formal expression you will hear in speeches and see in formal emails: **`Noun / Verb-ている + 中を`** (`なかを` — 'right through / despite being in the midst of unfavorable conditions'). Think of welcoming guests who braved bad weather or busy schedules: `お忙しい中をお越しいただき、ありがとうございます` (thank you for coming despite being in the middle of a busy schedule), `雨の中をわざわざ来てくれた` (came all the way out through the rain for me). Meanwhile, **`〜中では`** (or **`〜中で`**) frames the **context or environment** inside which something happens (`厳しい状況の中で最善を尽くした` — did our best amid a tough situation).",
            ],
          },
          {
            type: "examples",
            title: "Unbroken Streaks & Braving Tough Conditions",
            items: [
              {
                jp: "去年の秋に吉祥寺に引っ越して以来、週末は欠かさず琥珀に通っている。",
                markup:
                  "{去年|きょねん}の{秋|あき}に{吉祥寺|きちじょうじ}に{引|ひ}っ{越|こ}して{以来|いらい}、{週末|しゅうまつ}は{欠|か}かさず{琥珀|こはく}に{通|かよ}っている。",
                en: "Ever since moving to Kichijōji last autumn, I've gone to Kohaku every weekend without fail.",
                literal:
                  "Last year's autumn in Kichijōji to moved-ever-since, weekends without-fail Kohaku to am-commuting.",
              },
              {
                jp: "大学を卒業して以来、高校時代の親友とは一度も会えていない。",
                markup:
                  "{大学|だいがく}を{卒業|そつぎょう}して{以来|いらい}、{高校時代|こうこうじだい}の{親友|しんゆう}とは{一度|いちど}も{会|あ}えていない。",
                en: "Ever since graduating from university, I haven't been able to see my high-school best friend even once.",
                literal:
                  "University graduated-ever-since, high-school-era best friend with once-even have-not-been-able-to-meet.",
              },
              {
                jp: "本日はお足元の悪い中をお集まりいただき、誠にありがとうございます。",
                markup:
                  "{本日|ほんじつ}はお{足元|あしもと}の{悪|わる}い{中|なか}をお{集|あつ}まりいただき、{誠|まこと}にありがとうございます。",
                en: "Thank you very sincerely for gathering today despite the poor weather underfoot.",
                literal: "Today honored-footing bad midst-through humbly-gathering-receiving, truly thank-you.",
              },
              {
                jp: "激しい雪の中を、配達員さんが笑顔で荷物を届けてくれた。",
                markup:
                  "{激|はげ}しい{雪|ゆき}の{中|なか}を、{配達員|はいたついん}さんが{笑顔|えがお}で{荷物|にもつ}を{届|とど}けてくれた。",
                en: "Through the heavy snow, the delivery driver brought my package with a smile.",
                literal: "Fierce snow's midst-through, delivery-person smile-with package delivered-for-me.",
              },
            ],
          },
        ],
      },
      {
        id: "ni-tsuke",
        heading: "3. Emotional Triggers & 'Whether A or B': 〜につけ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finally, meet one of the most heartfelt expressions in JLPT N2: **`Verb-dictionary + につけ`** (or **`Noun + につけ`**). It has two tightly linked uses—both wonderfully natural!",
              "**Use 1 — 'Whenever X happens, I naturally feel/remember Y':** Unlike mechanical `〜たびに` ('every single time'), **`〜につけ`** (`につけて`) ALWAYS triggers an **unplanned emotion, memory, or thought**—`見るにつけ`, `聞くにつけ`, `思うにつけ`, `秋になるにつけ`! You NEVER use it for deliberate errands (`駅に着くにつけコーヒーを買う` ✕—use `たびに` for deliberate routines). Use `につけ` when a sight, song, or season tugs at your heart: `この曲を聞くにつけ、学生時代を思い出す` (whenever I hear this song, I remember my student days).",
              "**Use 2 — Paired Opposites (`AにつけBにつけ`):** 'Whether A or B, always...'—especially in the beloved set phrase **`何かにつけ`** ('at every turn / on every occasion') and **`良いにつけ悪いにつけ`** ('for better or worse / whether good news or bad')! `嬉しいにつけ悲しいにつけ、いつも相談できる友達がいる` (whether happy or sad, I have a friend I can always talk to).",
            ],
          },
          {
            type: "examples",
            title: "Heartfelt Triggers & Paired Opposites",
            items: [
              {
                jp: "金木犀の香りが漂う秋になるにつけ、初めて東京に来た日のことを思い出す。",
                markup:
                  "{金木犀|きんもくせい}の{香|かお}りが{漂|ただよ}う{秋|あき}になるにつけ、{初|はじ}めて{東京|とうきょう}に{来|き}た{日|ひ}のことを{思|おも}い{出|だ}す。",
                en: "Whenever autumn arrives with the scent of osmanthus drifting in the air, I remember the day I first came to Tokyo.",
                literal:
                  "Osmanthus fragrance drifts autumn becomes-whenever, first-time Tokyo to came day's thing remember.",
              },
              {
                jp: "良いにつけ悪いにつけ、何かあるとすぐ家族に報告したくなる。",
                markup:
                  "{良|よ}いにつけ{悪|わる}いにつけ、{何|なに}かあるとすぐ{家族|かぞく}に{報告|ほうこく}したくなる。",
                en: "Whether it's good news or bad, whenever something happens I immediately want to tell my family.",
                literal: "Good at-trigger bad at-trigger, something happens-when right-away family to want-to-report.",
              },
              {
                jp: "健司さんは何かにつけて、若い常連客たちの相談に乗ってくれる。",
                markup:
                  "{健司|けんじ}さんは{何|なに}かにつけて、{若|わか}い{常連客|じょうれんきゃく}たちの{相談|そうだん}に{乗|の}ってくれる。",
                en: "At every turn, Kenji-san is always happy to lend an ear and advise the young regulars.",
                literal: "Kenji-san something-at-every-occasion, young regulars' consultation rides-on-for-us.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜につけ for Mechanical Routines!",
            wrong: {
              jp: "コンビニに行くにつけ、いつもアイスコーヒーを買います。",
              markup: "コンビニに{行|い}くにつけ、いつもアイスコーヒーを{買|か}います。",
              literal: "Whenever emotionally moved by going to the convenience store, I buy iced coffee.",
            },
            right: {
              jp: "コンビニに行くたびに、いつもアイスコーヒーを買います。",
              markup: "コンビニに{行|い}くたびに、いつもアイスコーヒーを{買|か}います。",
              en: "Every time I go to the convenience store, I always buy an iced coffee.",
            },
            explanation:
              "Use **`〜たびに`** for repeated habits or deliberate actions. Save **`〜につけ`** for **spontaneous emotions, memories, or thoughts** (`思い出す`, `感謝する`, `気になる`) triggered by a sight, sound, or season.",
          },
        ],
      },
      {
        id: "kohaku-rush-scene",
        heading: "4. Story Scene: The Great Iced-Coffee Save",
        blocks: [
          {
            type: "scene",
            title: "Acrobatics at Kissaten Kohaku",
            location: "Kissaten Kohaku · Saturday, 1:45 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "うわっ、あぶない！！……ふぅ〜、今の見ました！？もう少しでアイスコーヒーを三杯まとめて落とすところでしたよ！",
                markup:
                  "うわっ、あぶない！！……ふぅ〜、{今|いま}の{見|み}ました！？もう{少|すこ}しでアイスコーヒーを{三杯|さんばい}まとめて{落|お}とすところでしたよ！",
                en: "Whoa, watch out!! ...Phew, did you see that?! I came THIS close to dropping all three iced coffees at once!",
              },
              {
                speaker: "Kenji-san",
                jp: "見事なバランスだったな、レオ！それにしても今日は雨の中をたくさんのお客さんが来てくれてありがたいよ。",
                markup:
                  "{見事|みごと}なバランスだったな、レオ！それにしても{今日|きょう}は{雨|あめ}の{中|なか}をたくさんのお{客|きゃく}さんが{来|き}てくれてありがたいよ。",
                en: "Incredible balance, Leo! Still, I'm so grateful so many customers came out through the rain today.",
              },
              {
                speaker: "Mika",
                jp: "ね、さっきランチのピークが終わってやっと座ったところに、また五人組が入ってきてびっくりしたよね。でもレオ、ここで手伝い始めて以来、どんどん手際がよくなってるよ！",
                markup:
                  "ね、さっきランチのピークが{終|お}わってやっと{座|すわ}ったところに、また{五人組|ごにんぐみ}が{入|はい}ってきてびっくりしたよね。でもレオ、ここで{手伝|てつだ}い{始|はじ}めて{以来|いらい}、どんどん{手際|てぎわ}がよくなってるよ！",
                en: "Right? Just when the lunch rush ended and we finally sat down, another group of five walked in and surprised us! Still, Leo, ever since you started helping out here, you've gotten smoother and smoother!",
              },
              {
                speaker: "Leo",
                jp: "ほんとですか？嬉しいなあ！この店に来るにつけ、吉祥寺に引っ越してよかったって毎回思いますよ。",
                markup:
                  "ほんとですか？{嬉|うれ}しいなあ！この{店|みせ}に{来|く}るにつけ、{吉祥寺|きちじょうじ}に{引|ひ}っ{越|こ}してよかったって{毎回|まいかい}{思|おも}いますよ。",
                en: "Really? That makes me so happy! Whenever I come to this shop, I think every single time how glad I am that I moved to Kichijōji.",
              },
            ],
            punchline:
              "Just as Leo took a proud victory sip of water (`飲もうとしたところに`), Mochi leaped onto the counter and gently tapped Leo's wrist until he handed over a single dried sardine.",
          },
          {
            type: "scene",
            title: "Greeting Guests in the Rain",
            location: "Kichijōji Civic Hall Entrance · Autumn Workshop",
            lines: [
              {
                speaker: "Host",
                jp: "本日はお足元の悪い中をお越しいただき、誠にありがとうございます。",
                markup:
                  "{本日|ほんじつ}はお{足元|あしもと}の{悪|わる}い{中|なか}をお{越|こ}しいただき、{誠|まこと}にありがとうございます。",
                en: "Thank you very sincerely for coming today despite the poor weather underfoot.",
              },
              {
                speaker: "Guest",
                jp: "とんでもないです。お忙しい中をご招待いただいて感謝しています。良いにつけ悪いにつけ、地域の皆さんと直接お話しできるのは貴重ですね。",
                markup:
                  "とんでもないです。お{忙|いそが}しい{中|なか}をご{招待|しょうたい}いただいて{感謝|かんしゃ}しています。{良|よ}いにつけ{悪|わる}いにつけ、{地域|ちいき}の{皆|みな}さんと{直接|ちょくせつ}お{話|はな}しできるのは{貴重|きちょう}ですね。",
                en: "Not at all. I'm grateful you invited us despite your busy schedule. For better or worse, being able to speak directly with local residents is precious.",
              },
              {
                speaker: "Host",
                jp: "そう言っていただけて何よりです。どうぞ奥の温かいお茶をお召し上がりください。",
                markup:
                  "そう{言|い}っていただけて{何|なに}よりです。どうぞ{奥|おく}の{温|あたた}かいお{茶|ちゃ}をお{召|め}し{上|あ}がりください。",
                en: "Hearing you say that means the world to us. Please enjoy some warm tea inside.",
              },
            ],
            punchline:
              "Memorize `お忙しい中を` and `お足元の悪い中を`—those two polite greetings alone will make you sound effortlessly poised at any Japanese event.",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Quick Check: V-dictionary + ところだった vs. V-た + ところだった",
            body: "• **もう少しで V-dictionary + ところだった** = 'I ALMOST did X (but escaped it!)' → `落とすところだった` (almost dropped it).\n• **V-た + ところだった** = 'I had JUST finished X' → `ちょうど駅に着いたところだった` (had just arrived at the station when you called).\nOne tiny tense change flips a narrow escape into a completed action!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "あやうく",
        reading: "あやうく",
        meaning: "dangerously close to; nearly",
        note: "Classic partner for 〜ところだった",
      },
      {
        word: "段差",
        reading: "だんさ",
        meaning: "difference in level; step",
        note: "段差につまずく = trip on a step",
      },
      {
        word: "一息つく",
        reading: "ひといきつく",
        meaning: "to take a breather; catch one's breath",
        note: "Everyday idiom",
      },
      {
        word: "欠かさず",
        reading: "かかさず",
        meaning: "without fail; every single time",
        note: "Pairs beautifully with 〜て以来",
      },
      {
        word: "お足元",
        reading: "おあしもと",
        meaning: "underfoot; ground conditions (polite)",
        note: "お足元の悪い中 = in bad weather",
      },
      {
        word: "金木犀",
        reading: "きんもくせい",
        meaning: "fragrant osmanthus (autumn flower)",
        note: "Iconic scent of Japanese autumn",
      },
      {
        word: "手際",
        reading: "てぎわ",
        meaning: "skill; efficiency; deftness",
        note: "手際がいい = deft / efficient",
      },
      {
        word: "噂話",
        reading: "うわさばなし",
        meaning: "gossip; talking about someone",
        note: "Classic sitcom timing with ところに",
      },
    ],
    miniChecks: [
      {
        id: "n2-148-check-1",
        prompt: "Which sentence correctly expresses a close call ('I almost forgot my passport')?",
        choices: [
          "もう少しでパスポートを忘れたところだった。",
          "もう少しでパスポートを忘れるところだった。",
          "もう少しでパスポートを忘れて以来だった。",
          "もう少しでパスポートを忘れるにつけだった。",
        ],
        answerIndex: 1,
        explanation:
          "A close call always uses **`もう少しで + Verb dictionary form + ところだった`** (`忘れるところだった`).",
      },
      {
        id: "n2-148-check-2",
        prompt: "Fill in the blank: ちょうどご飯を食べ始めた（　）、大事な電話がかかってきた。",
        choices: ["以来", "ところに", "につけ", "ばかりに"],
        answerIndex: 1,
        explanation:
          "**`〜ところに`** highlights an interruption arriving right at a specific moment (`食べ始めたところに`).",
      },
      {
        id: "n2-148-check-3",
        prompt: "Which sentence uses 〜て以来 naturally?",
        choices: [
          "日本に来て以来、毎日日記をつけている。",
          "昨日ラーメンを食べて以来、今朝パンを食べた。",
          "駅に着いて以来、すぐに雨が降った。",
          "明日卒業して以来、東京に住むつもりだ。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜て以来`** requires a past starting point followed by a **continuous state or unbroken habit** continuing up to now (`毎日日記をつけている`).",
      },
      {
        id: "n2-148-check-4",
        prompt: "What does 「お忙しい中をお越しいただき、ありがとうございます」 express?",
        choices: [
          "Thank you for coming whenever you are free.",
          "Thank you for coming despite being in the midst of a busy schedule.",
          "Thank you for coming right after you finished being busy.",
          "You almost came while busy.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜中を`** (`お忙しい中を`, `雨の中を`) expresses appreciative acknowledgment of someone acting despite difficult or busy conditions.",
      },
    ],
    takeaway:
      "Nail every subtle timing nuance: celebrate narrow escapes with **`もう少しで〜ところだった`**, capture awkward interruptions with **`〜ところに`**, trace unbroken streaks with **`〜て以来`**, honor effort through tough conditions with **`〜中を`**, and express heartfelt triggers or opposites with **`〜につけ`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare ところだった vs. ところに",
        reason:
          "See how verb tense before ところ shifts the meaning between close calls, just-finished actions, and interruptions.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Learn polite greeting phrases",
        reason: "Review お足元, 欠かさず, and 手際 so both formal greetings and everyday stories stick effortlessly.",
      },
    ],
  },
};
