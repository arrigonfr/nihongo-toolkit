/**
 * JLPT N1 Lessons — Batch 6 (Lessons 177–180).
 *
 * Covers:
 * - Lesson 177: In Defiance Of & Pushing Past (をよそに・をものともせずに・を顧みず・を押して)
 * - Lesson 178: Setting Aside, Ignoring & In Vain (はさておき・はそっちのけで・ならいざしらず・甲斐もなく)
 * - Lesson 179: Total Reversals & 'Rather Than' (に引き換え・とは打って変わって・ほうがましだ・くらいなら・が〜なら〜も〜だ)
 * - Lesson 180: The Split Second It Happened (や否や・が早いか・なり・と見るや・とみると)
 */

/** @typedef {import("./curriculum.js").LessonContent} LessonContent */

/** @type {Record<string, LessonContent>} */
export const LESSONS = {
  "defiance-oyosoni-oshite": {
    slug: "defiance-oyosoni-oshite",
    hook: {
      setting:
        "Tama River Marathon Finish Line · Stormy Sunday morning · Watching a veteran runner push past wind, rain, and everyone's anxious shouts to cross the tape",
      text: "Sports documentaries and Japanese novels share one electric obsession: people who refuse to back down. Standing beside the Tama River under a sideways autumn drizzle, Leo watched a veteran runner—who had sprained his ankle two weeks earlier—sprint through the final kilometer. The race announcer practically read a JLPT N1 textbook aloud: 'Oblivious to the spectators' worries (`観客の心配をよそに`), defying the fierce storm (`激しい嵐をものともせずに`), without regard for his own fatigue (`自らの疲労も顧みず`), pushing right past his doctor's caution (`反対を押し切って`)!' Four dramatic N1 defiance patterns that make every heroic—or hilariously stubborn—action leap off the page.",
    },
    sections: [
      {
        id: "oyosoni-monotomosezuni",
        heading: "1. Oblivious to Worry & Unfazed by Hardship: 〜をよそに and 〜をものともせずに",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start with two vivid N1 expressions that show someone acting **completely unhindered by outside pressure or obstacles**: **`Noun + をよそに`** (`をよそに`) and **`Noun + をものともせずに / をものともせず`** (`をものともせずに`)!",
              "**`Noun + をよそに`** literally means 'treating X as something belonging elsewhere'—so it translates cleanly as **'oblivious to / paying no heed to [other people's worries, expectations, gossip, or noise]!'** Notice its classic subjects: the noun before `をよそに` is almost always **other people's feelings, opinions, or surrounding commotion** (`親の心配をよそに`, `周囲の反対をよそに`, `世間の噂をよそに`, `都会の騒音をよそに`). `親の心配をよそに、息子は毎日ゲームばかりしている` (oblivious to his parents' worries, the son plays video games all day!); `周囲の厳しい批判をよそに、新サービスは着実に利用者を増やした` (paying no heed to harsh criticism, the new service steadily grew its user base).",
              "**`Noun + をものともせずに`** literally means 'not treating X as even a thing!'—meaning **'braving / defying / completely unfazed by [a massive physical hardship, danger, handicap, or storm]!'** Unlike `をよそに` (which can be critical or humorous, like a cat napping oblivious to a vacuum), **`をものともせずに`** is almost always **admiring and heroic**: `激しい嵐をものともせずに、救助隊は山へ向かった` (unfazed by the fierce storm, the rescue team headed into the mountains); `年齢の壁をものともせず、七十歳でフルマラソンを完走した` (defying the barrier of age, he completed a full marathon at seventy!).",
              "Keep that clean contrast in mind when reading JLPT N1 passages: **`をよそに`** brushes aside **other people's eyes, worries, or commotion**, while **`をものともせずに`** charges fearlessly straight through **real danger, weather, or physical adversity**!",
              "You will also notice how vividly both expressions shape the narrator's attitude toward the main character. When an author writes `親の心配をよそに`, the reader immediately feels a contrast between anxious onlookers and a carefree or single-minded actor. When an author writes `激しい嵐をものともせずに`, the camera zooms in on pure heroic grit—making the character's determination feel unstoppable even before the final verb arrives!",
            ],
          },
          {
            type: "examples",
            title: "Ignoring Outside Noise vs. Braving Real Storms",
            items: [
              {
                jp: "周囲の心配をよそに、彼は一人で世界中の秘境を旅して回っている。",
                markup:
                  "{周囲|しゅうい}の{心配|しんぱい}をよそに、{彼|かれ}は{一人|ひとり}で{世界中|せかいじゅう}の{秘境|ひきょう}を{旅|たび}して{回|まわ}っている。",
                en: "Oblivious to everyone's worries, he travels solo across remote corners of the globe.",
                literal:
                  "Surroundings' worry treating-as-elsewhere, he alone world's remote-regions is-traveling-around.",
              },
              {
                jp: "駅前の騒音をよそに、路地裏の喫茶店琥珀では穏やかな時間が流れている。",
                markup:
                  "{駅前|えきまえ}の{騒音|そうおん}をよそに、{路地裏|ろじうら}の{喫茶店|きっさてん}{琥珀|こはく}では{穏|おだ}やかな{時間|じかん}が{流|なが}れている。",
                en: "Far removed from the noise in front of the station, a peaceful pace flows inside back-alley Kissaten Kohaku.",
                literal:
                  "Station-front noise treating-as-elsewhere, back-alley Kissaten Kohaku in calm time is-flowing.",
              },
              {
                jp: "吹き荒れる強風をものともせずに、ランナーたちはゴールを目指して走り続けた。",
                markup:
                  "{吹|ふ}き{荒|あ}れる{強風|きょうふう}をものともせずに、ランナーたちはゴールを{目指|めざ}して{走|はし}り{続|つづ}けた。",
                en: "Completely unfazed by the howling wind, the runners kept sprinting toward the finish line.",
                literal: "Raging strong-wind not-treating-as-anything, runners goal aiming-for kept-running.",
              },
              {
                jp: "大怪我からの復帰というハンデをものともせず、彼女は自己ベストを更新した。",
                markup:
                  "{大怪我|おおけが}からの{復帰|ふっき}というハンデをものともせず、{彼女|かのじょ}は{自己|じこ}ベストを{更新|こうしん}した。",
                en: "Defying the handicap of returning from a major injury, she broke her personal best.",
                literal:
                  "Major-injury from comeback called handicap not-treating-as-anything, she personal-best broke.",
              },
            ],
          },
        ],
      },
      {
        id: "okaerimizu-oshite",
        heading: "2. Without Regard For & Pushing Past: 〜を顧みず and 〜を押して / 〜を押し切って",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two more dramatic N1 action connectors that spotlight **selfless courage or stubborn determination**: **`Noun + を顧みず / も顧みず`** (`をかえりみず / もかえりみず`) and **`Noun + を押して / を押し切って`** (`をおして / をおしきって`)!",
              "**`Noun + を顧みず / も顧みず`** literally means 'without looking back at X'—translating as **'without regard for / heedless of [one's own safety, health, danger, or criticism]!'** You see it constantly in heroic rescues (`自らの危険も顧みず、川に落ちた子どもを助けた` — without regard for his own danger, he rescued the child who fell into the river!) and intense devotion (`寝食も顧みず研究に没頭した` — poured himself into research without regard for sleep or meals!). Note that it can also carry a note of gentle criticism when someone ignores their own health or family.",
              "**`Noun + を押して`** means **'pushing through [illness, fatigue, a busy schedule, or bad weather] to fulfill a duty!'**—especially in classics like **`病を押して`** (pushing through illness), **`多忙を押して`** (despite a packed schedule), and **`反対を押して`** (despite opposition). Want an even stronger, more forceful 'forcing one's way right past strong opposition'? Swap `押して` for **`を押し切って`** (`親の反対を押し切って留学した` — pushed right past my parents' opposition and studied abroad!; `周囲の制止を押し切って出場した` — brushed past everyone's attempts to stop him and entered the race!).",
              "Notice how these four N1 patterns paint a complete portrait of human grit: **`をよそに`** tunes out outside noise, **`をものともせずに`** defies harsh conditions, **`も顧みず`** sacrifices personal comfort or safety, and **`を押して / を押し切って`** forces a path straight through illness or opposition!",
              "On the JLPT N1 exam, pay special attention to the exact noun sitting right before each expression, because native collocations make the right answer jump off the page: **`心配 / 噂 / 騒音`** point straight to **`をよそに`**, **`嵐 / 強風 / ハンデ`** point to **`をものともせずに`**, **`危険 / 寝食 / 疲労`** point to **`も顧みず`**, and **`病 / 多忙 / 反対 / 制止`** point straight to **`を押して / を押し切って`**. Master those four noun-to-pattern bridges and you will breeze through both N1 grammar questions and dramatic Japanese fiction!",
              "Even better, once you start reading Japanese sports journalism, historical biographies, and human-interest features, you will hear how these four structures give Japanese storytelling its unmistakable pulse of determination—distinguishing quiet indifference from heroic grit, selfless sacrifice, and unstoppable resolve across every kind of dramatic situation and real-world challenge in life.",
            ],
          },
          {
            type: "examples",
            title: "Selfless Courage & Pushing Straight Through Opposition",
            items: [
              {
                jp: "消防士たちは自らの危険も顧みず、燃え盛る建物の中へ飛び込んでいった。",
                markup:
                  "{消防士|しょうぼうし}たちは{自|みずか}らの{危険|きけん}も{顧|かえり}みず、{燃|も}え{盛|さか}る{建物|たてもの}の{中|なか}へ{飛|と}び{込|こ}んでいった。",
                en: "Without regard for their own danger, the firefighters rushed straight into the burning building.",
                literal: "Firefighters own danger even without-looking-back-at, blazing building inside plunged-into.",
              },
              {
                jp: "師匠は体調不良を押して、弟子の初めての個展に駆けつけてくれた。",
                markup:
                  "{師匠|ししょう}は{体調不良|たいちょうふりょう}を{押|お}して、{弟子|でし}の{初|はじ}めての{個展|こてん}に{駆|か}けつけてくれた。",
                en: "Pushing through poor health, the master rushed over to his apprentice's very first solo exhibition.",
                literal: "Master poor-health pushing-through, apprentice's first solo-exhibition to rushed-for-us.",
              },
              {
                jp: "両親の強い反対を押し切って、彼は二十歳で東京へ上京した。",
                markup:
                  "{両親|りょうしん}の{強|つよ}い{反対|はんたい}を{押|お}し{切|き}って、{彼|かれ}は{二十歳|はたち}で{東京|とうきょう}へ{上京|じょうきょう}した。",
                en: "Pushing right past his parents' strong opposition, he moved to Tokyo at age twenty.",
                literal: "Parents' strong opposition pushing-cutting-through, he age-20 at Tokyo to came-up.",
              },
              {
                jp: "寝食も顧みず開発に打ち込んだ結果、ついに画期的なアプリが完成した。",
                markup:
                  "{寝食|しんしょく}も{顧|かえり}みず{開発|かいはつ}に{打|う}ち{込|こ}んだ{結果|けっか}、ついに{画期的|かっきてき}なアプリが{完成|かんせい}した。",
                en: "As a result of throwing themselves into development without regard for sleep or meals, a groundbreaking app was finally completed.",
                literal:
                  "Sleep-and-meals even without-regarding development into threw-self result, finally groundbreaking app completed.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use をものともせずに for Tiny Everyday Annoyances!",
            wrong: {
              jp: "少しの眠気をものともせずに、朝ご飯のトーストを食べた。",
              markup: "{少|すこ}しの{眠気|ねむけ}をものともせずに、{朝|あさ}ご{飯|はん}のトーストを{食|た}べた。",
              literal: "Heroically defying a tiny bit of sleepiness, I consumed morning toast.",
            },
            right: {
              jp: "激しい風雨をものともせずに、ボランティアたちは会場の片付けをやり遂げた。",
              markup:
                "{激|はげ}しい{風雨|ふうう}をものともせずに、ボランティアたちは{会場|かいじょう}の{片付|かたづ}けをやり{遂|と}げた。",
              en: "Unfazed by the fierce wind and rain, the volunteers finished clearing the venue.",
            },
            explanation:
              "**`をものともせずに`** is reserved for **genuinely daunting obstacles** (`嵐`, `強風`, `大怪我`, `逆境`)—using it for mild sleepiness sounds hilariously mock-heroic!",
          },
        ],
      },
      {
        id: "tama-marathon-scene",
        heading: "3. Story Scene: Cheering at the Tama River Marathon",
        blocks: [
          {
            type: "scene",
            title: "The Final Kilometer in the Rain",
            location: "Tama River Riverside Course · Sunday, 11:20 AM",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、見てください！ダイキが冷たい雨をものともせずに、すごいスピードで走ってきましたよ！",
                markup:
                  "ミカさん、{見|み}てください！ダイキが{冷|つめ}たい{雨|あめ}をものともせずに、すごいスピードで{走|はし}ってきましたよ！",
                en: "Mika, look! Daiki is sprinting toward us at an incredible speed, completely unfazed by the cold rain!",
              },
              {
                speaker: "Mika",
                jp: "ほんとだ！先週「無理しないでね」って言った私たちの心配をよそに、ぜんぜんバテてないじゃん！",
                markup:
                  "ほんとだ！{先週|せんしゅう}「{無理|むり}しないでね」って{言|い}った{私|わたし}たちの{心配|しんぱい}をよそに、ぜんぜんバテてないじゃん！",
                en: "You're right! Oblivious to all our worries last week telling him 'don't overdo it,' he doesn't look tired at all!",
              },
              {
                speaker: "Daiki",
                jp: "はぁ、はぁ……ゴーーール！！みんな、雨の中を押して応援に来てくれてありがとう！！",
                markup:
                  "はぁ、はぁ……ゴーーール！！みんな、{雨|あめ}の{中|なか}を{押|お}して{応援|おうえん}に{来|き}てくれてありがとう！！",
                en: "Huff, puff... FINIIIISH!! Everyone, thank you for braving the rain to come cheer for me!!",
              },
            ],
            punchline:
              "Daiki immediately asked where the nearest ramen shop was—proving his appetite was also completely unfazed by 21 kilometers of rain.",
          },
        ],
      },
      {
        id: "kenji-origin-scene",
        heading: "4. Story Scene: How Kissaten Kohaku Began",
        blocks: [
          {
            type: "scene",
            title: "Pushing Past Everyone's Doubts",
            location: "Kissaten Kohaku · Sunday evening",
            lines: [
              {
                speaker: "Leo",
                jp: "健司さん、二十年前にこのお店を開いたときって、周りの人たちはみんな賛成してくれたんですか？",
                markup:
                  "{健司|けんじ}さん、{二十年前|にじゅうねんまえ}にこのお{店|みせ}を{開|ひら}いたときって、{周|まわ}りの{人|ひと}たちはみんな{賛成|さんせい}してくれたんですか？",
                en: "Kenji-san, when you opened this shop twenty years ago, did everyone around you support the idea?",
              },
              {
                speaker: "Kenji-san",
                jp: "いやいや、とんでもない！「こんな路地裏じゃお客が来ない」っていう周囲の反対を押し切って始めたんだよ。",
                markup:
                  "いやいや、とんでもない！「こんな{路地裏|ろじうら}じゃお{客|きゃく}が{来|こ}ない」っていう{周囲|しゅうい}の{反対|はんたい}を{押|お}し{切|き}って{始|はじ}めたんだよ。",
                en: "Oh, not at all! I pushed right past everyone's opposition saying 'nobody will come to a back alley like this' and started anyway.",
              },
              {
                speaker: "Leo",
                jp: "うわあ、かっこいい……！最初のころは本当に寝食も顧みず焙煎の研究をされたんですね。",
                markup:
                  "うわあ、かっこいい……！{最初|さいしょ}のころは{本当|ほんとう}に{寝食|しんしょく}も{顧|かえり}みず{焙煎|ばいせん}の{研究|けんきゅう}をされたんですね。",
                en: "Whoa, that's so cool...! In the beginning you really poured yourself into roasting research without regard for sleep or meals, didn't you?",
              },
            ],
            punchline:
              "Kenji-san chuckled and said the only opposition he still couldn't push past (`押し切れない`) was Mochi demanding his afternoon nap right on the cash register.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Dramatic N1 Defiance Tools",
            body: "• **N + をよそに**: Tuning out / oblivious to others' worries, criticism, or noise (`心配をよそに`).\n• **N + をものともせずに**: Fearlessly braving real danger, storms, or handicaps (`嵐をものともせずに`).\n• **N + を顧みず / も顧みず**: Without regard for one's own safety, sleep, or comfort (`危険も顧みず`).\n• **N + を押して / を押し切って**: Pushing through illness/weather (`病を押して`) or forcing past strong opposition (`反対を押し切って`).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "顧みる",
        reading: "かえりみる",
        meaning: "to look back on; take into consideration",
        note: "危険も顧みず = heedless of danger",
      },
      {
        word: "押し切る",
        reading: "おしきる",
        meaning: "to push right past / override (opposition)",
        note: "反対を押し切って",
      },
      { word: "寝食", reading: "しんしょく", meaning: "sleep and meals", note: "寝食も顧みず = ignoring sleep & food" },
      {
        word: "完走",
        reading: "かんそう",
        meaning: "running a full race to the finish",
        note: "フルマラソンを完走する",
      },
      {
        word: "秘境",
        reading: "ひきょう",
        meaning: "unexplored / remote hidden region",
        note: "Travel & adventure favorite",
      },
      {
        word: "上京",
        reading: "じょうきょう",
        meaning: "moving/coming up to Tokyo",
        note: "Iconic Japanese life-milestone verb",
      },
      {
        word: "画期的",
        reading: "かっきてき",
        meaning: "groundbreaking; epoch-making",
        note: "な-adjective; tech & business staple",
      },
      { word: "制止", reading: "せいし", meaning: "restraint; trying to hold someone back", note: "制止を押し切って" },
    ],
    miniChecks: [
      {
        id: "n1-177-check-1",
        prompt: "Which sentence uses 〜をものともせずに accurately?",
        choices: [
          "親の反対をものともせずに、留学した。",
          "激しい吹雪をものともせずに、探検隊は頂上を目指した。",
          "都会の騒音をものともせずに、喫茶店は静かだ。",
          "少しの眠気をものともせずに、コーヒーを飲んだ。",
        ],
        answerIndex: 1,
        explanation:
          "**`をものともせずに`** expresses fearlessly braving real physical adversity or danger (`激しい吹雪をものともせずに`).",
      },
      {
        id: "n1-177-check-2",
        prompt: "Fill in the blank: 家族の心配（　）、彼は今日も深夜までバイクの修理に熱中している。",
        choices: ["をよそに", "を押して", "も顧みず", "をものともせずに"],
        answerIndex: 0,
        explanation: "**`家族の心配をよそに`** means 'oblivious to / paying no heed to his family's worries.'",
      },
      {
        id: "n1-177-check-3",
        prompt: "What does 「周囲の反対を押し切って独立した」 mean?",
        choices: [
          "They listened to everyone's advice and stayed.",
          "They pushed right past everyone's opposition and went independent.",
          "They went independent without anyone knowing.",
          "They were forced to go independent by everyone.",
        ],
        answerIndex: 1,
        explanation:
          "**`反対を押し切って`** conveys forcefully overriding strong opposition to carry out one's decision.",
      },
      {
        id: "n1-177-check-4",
        prompt: "Choose the natural completion: 彼は自らの身の危険（　）、川に落ちた犬を助け上げた。",
        choices: ["をよそに", "も顧みず", "を押して", "ではあるまいし"],
        answerIndex: 1,
        explanation:
          "**`自らの身の危険も顧みず`** ('without regard for his own personal danger') is a classic heroic N1 collocation.",
      },
    ],
    takeaway:
      "Bring grit and drama to your N1 Japanese: tune out outside worry with **`をよそに`**, brave storms with **`をものともせずに`**, act selflessly with **`も顧みず`**, and push past illness or opposition with **`を押して / を押し切って`**.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare all four N1 defiance verbs",
        reason:
          "See how different nouns (worry vs. storm vs. danger vs. opposition) select the exact right N1 pattern.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Review N1 grit & journalism nouns",
        reason: "Practice 寝食, 完走, 制止, and 画期的 to read sports and human-interest articles smoothly.",
      },
    ],
  },

  "setting-aside-sateoki": {
    slug: "setting-aside-sateoki",
    hook: {
      setting:
        "Leo's Apartment · Rainy Saturday night · Getting so absorbed in a 1,000-piece jigsaw puzzle that dinner goes cold (`食事をそっちのけで`), while Mika laughs 'setting jokes aside...' (`冗談はさておき`)",
      text: "Every busy week has moments where priorities get hilariously scrambled. Setting jokes aside (`冗談はさておき`), Leo got so hooked on a 1,000-piece Kichijōji night-view jigsaw puzzle that he completely neglected his dinner (`食事をそっちのけで`). When Daiki teased him—'a little kid I could understand, but a grown engineer?!' (`子どもならいざしらず`)—Leo stayed up until 2:00 AM only to discover, despite all his effort (`頑張った甲斐もなく`), that the very last piece was tucked under Mochi's paw! Four lively, ultra-practical JLPT N1 expressions for shifting focus, neglecting duties, contrasting exceptions, and wasted effort.",
    },
    sections: [
      {
        id: "sateoki-socchinokede",
        heading: "1. 'Setting X Aside' vs. 'Neglecting X Completely!': 〜はさておき and 〜をそっちのけで",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Compare two super-visual ways of pushing something off to the side—one **polite and organized**, and one **critical and comical**: **`Noun + はさておき`** (`はさておき` / **`はさておいて`**) and **`Noun + をそっちのけで / はそっちのけで`** (`そっちのけで`)!",
              "**`Noun + はさておき`** means **'setting X aside for the moment (let's focus on the more urgent/important Y first!).'** You hear it constantly in meetings, speeches, and friendly chats: **`冗談はさておき、本題に入りましょう`** (jokes aside, let's get to the main topic!); **`細かい費用はさておき、まずは企画の方向性を決めよう`** (setting minor costs aside for now, let's decide the direction of the project first!). It is crisp, constructive, and keeps conversations moving smoothly.",
              "**`Noun + をそっちのけで`** (`そっちのけで` — literally 'pushing X over to the side!') carries **exasperated criticism or playful teasing**: **'completely neglecting [an important duty like work, study, or meals] to get totally absorbed in [something else]!'** `宿題をそっちのけで、夜遅くまでゲームばかりしている` (completely neglecting homework to play video games late into the night!); `仕事はそっちのけで、来月の旅行の計画ばかり立てている` (pushing work aside to do nothing but plan next month's trip!). Unlike neutral `はさておき`, **`そっちのけで`** ALWAYS implies you *should* be paying attention to X instead!",
              "Keep that register and attitude split clear: **`はさておき`** is smart prioritization ('let's table X for a second'), while **`そっちのけで`** is comical or critical neglect ('you totally ditched X for Y!').",
              "In real Japanese workplaces and everyday conversations, **`はさておき`** is one of the handiest leadership phrases you can own—it lets you acknowledge a teammate's side point politely without letting the meeting drift off track. Meanwhile, **`そっちのけで`** is pure storytelling gold whenever you want to tease a friend (or yourself!) for getting hilariously absorbed in a hobby while real responsibilities pile up nearby!",
            ],
          },
          {
            type: "examples",
            title: "Smart Prioritization vs. Total Distraction",
            items: [
              {
                jp: "冗談はさておき、来週のクライアント発表の段取りを確認しておこう。",
                markup:
                  "{冗談|じょうだん}はさておき、{来週|らいしゅう}のクライアント{発表|はっぴょう}の{段取|だんど}りを{確認|かくにん}しておこう。",
                en: "Jokes aside, let's double-check the game plan for next week's client presentation.",
                literal: "Jokes setting-aside, next week's client presentation arrangement let's-confirm.",
              },
              {
                jp: "勝敗はさておき、チーム全員で最後まで笑顔で楽しめたことが一番の収穫だ。",
                markup:
                  "{勝敗|しょうはい}はさておき、チーム{全員|ぜんいん}で{最後|さいご}まで{笑顔|えがお}で{楽|たの}しめたことが{一番|いちばん}の{収穫|しゅうかく}だ。",
                en: "Setting winning or losing aside, the fact that the whole team enjoyed it with smiles to the end is our biggest takeaway.",
                literal:
                  "Win-or-loss setting-aside, team everyone-with end-until smile-with could-enjoy thing number-one harvest is.",
              },
              {
                jp: "レオは千ピースのパズルに夢中になり、晩ご飯をそっちのけで組み続けている。",
                markup:
                  "レオは{千|せん}ピースのパズルに{夢中|むちゅう}になり、{晩|ばん}ご{飯|はん}をそっちのけで{組|く}み{続|つづ}けている。",
                en: "Leo got completely hooked on a 1,000-piece puzzle and keeps assembling it while totally neglecting his dinner.",
                literal: "Leo 1000-piece puzzle in absorbed-becoming, dinner pushing-aside keeps-assembling.",
              },
              {
                jp: "テスト勉強はそっちのけで、部屋の大掃除を始めてしまうのが試験前の定番だ。",
                markup:
                  "テスト{勉強|べんきょう}はそっちのけで、{部屋|へや}の{大掃除|おおそうじ}を{始|はじ}めてしまうのが{試験前|しけんまえ}の{定番|ていばん}だ。",
                en: "Completely neglecting exam studying to start deep-cleaning your room is a classic pre-exam habit.",
                literal: "Test study pushing-aside, room's big-cleaning ending-up-starting pre-exam classic is.",
              },
            ],
          },
        ],
      },
      {
        id: "naraizashirazu-kaimonaku",
        heading: "2. 'Maybe For X, But Not Y!' & 'All In Vain': 〜ならいざしらず and 〜甲斐もなく",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet two more expressive JLPT N1 gems: **`Noun + ならいざしらず / はいざしらず`** (`ならいざしらず`) and **`Verb た-form / Noun の + 甲斐もなく`** (`かいもなく`)!",
              "**`Noun + ならいざしらず`** literally means 'if it were X, I wouldn't know (maybe I could understand), BUT...'—translating crisply as **'maybe for X, I could understand, but for Y [it's totally unacceptable / different]!'** You use it to draw a sharp, often exasperated contrast: **`子どもならいざしらず、もう立派な大人なんだから自分のことは自分でしなさい`** (if you were a child I could understand, but you're a full-grown adult now, so take care of your own things!); **`昔ならいざしらず、今の時代に紙だけで管理するのは非効率だ`** (maybe back in the old days, sure, but managing everything on paper today is inefficient!).",
              "**`Verb た-form / Noun の + 甲斐もなく`** (`かいもなく` — negative twin of N2 `甲斐があって`!) means **'despite all the effort of doing X, it was all in vain / didn't pay off!'** Feel the quiet sigh of disappointment: **`一生懸命看病した甲斐もなく、風邪は一週間も長引いてしまった`** (despite all the careful nursing, the cold dragged on for a full week!); **`早起きして並んだ甲斐もなく、目の前で限定ケーキが売り切れてしまった`** (all my effort waking up early to line up was in vain—the limited cake sold out right in front of my eyes!).",
              "Notice how vividly all four patterns work in real storytelling: **`はさておき`** steers the agenda, **`そっちのけで`** teases obsessive distraction, **`ならいざしらず`** calls out an exception that doesn't apply here, and **`甲斐もなく`** lands the bittersweet sigh when hard work comes up short!",
              "Also watch for one neat JLPT N1 reading cue with **`ならいざしらず`**: the first noun ALWAYS represents a case where the speaker would be willing to forgive or understand (`子ども`, `初心者`, `昔`), setting up a sharp contrast with the second half where the speaker expects much better. Pair that with **`甲斐もなく`**—which always signals that earnest effort failed to pay off—and you can read the emotional arc of any N1 paragraph at a single glance!",
            ],
          },
          {
            type: "examples",
            title: "Drawing Sharp Exceptions & Bittersweet 'All in Vain'",
            items: [
              {
                jp: "初めて来た観光客ならいざしらず、三年も住んでいて駅で迷うなんて珍しいね。",
                markup:
                  "{初|はじ}めて{来|き}た{観光客|かんこうきゃく}ならいざしらず、{三年|さんねん}も{住|す}んでいて{駅|えき}で{迷|まよ}うなんて{珍|めずら}しいね。",
                en: "If you were a first-time tourist I could understand, but getting lost at the station after living here three years is pretty rare!",
                literal: "First-time came tourist if-unknown, three-years-even living station at getting-lost rare is.",
              },
              {
                jp: "十年前の携帯電話ならいざしらず、今のスマホはカメラ並みにきれいに撮れる。",
                markup:
                  "{十年前|じゅうねんまえ}の{携帯電話|けいたいでんわ}ならいざしらず、{今|いま}のスマホはカメラ{並|な}みにきれいに{撮|と}れる。",
                en: "Maybe with a cell phone from ten years ago, sure, but today's smartphones shoot as cleanly as dedicated cameras.",
                literal: "Ten-years-ago mobile-phone if-unknown, present smartphone camera-level cleanly can-shoot.",
              },
              {
                jp: "一時間もかけて丁寧に洗車した甲斐もなく、午後から土砂降りの雨が降ってきた。",
                markup:
                  "{一時間|いちじかん}もかけて{丁寧|ていねい}に{洗車|せんしゃ}した{甲斐|かい}もなく、{午後|ごご}から{土砂降|どしゃぶ}りの{雨|あめ}が{降|ふ}ってきた。",
                en: "All my effort spending a full hour carefully washing the car was in vain—a torrential downpour hit in the afternoon!",
                literal:
                  "One-hour-even spending carefully washed-car worth-even-without, afternoon-from pouring rain fell.",
              },
              {
                jp: "徹夜で対策を練った甲斐もなく、プレゼン本番でプロジェクターが故障してしまった。",
                markup:
                  "{徹夜|てつや}で{対策|たいさく}を{練|ね}った{甲斐|かい}もなく、プレゼン{本番|ほんばん}でプロジェクターが{故障|こしょう}してしまった。",
                en: "Despite staying up all night preparing contingencies, the projector broke down right during the live presentation!",
                literal:
                  "All-nighter-with measures honed worth-even-without, presentation live-event at projector broke-down.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Keep 〜甲斐もなく Paired with a Disappointing Outcome!",
            wrong: {
              jp: "毎日練習した甲斐もなく、無事にピアノの発表会が大成功した！",
              markup:
                "{毎日|まいにち}{練習|れんしゅう}した{甲斐|かい}もなく、{無事|ぶじ}にピアノの{発表会|はっぴょうかい}が{大成功|だいせいこう}した！",
              literal: "All my daily practice was in vain—the piano recital was a huge success!",
            },
            right: {
              jp: "毎日練習した甲斐があって、無事にピアノの発表会が大成功した！",
              markup:
                "{毎日|まいにち}{練習|れんしゅう}した{甲斐|かい}があって、{無事|ぶじ}にピアノの{発表会|はっぴょうかい}が{大成功|だいせいこう}した！",
              en: "All my daily practice paid off, and the piano recital was a huge success!",
            },
            explanation:
              "Use **`甲斐があって`** when effort pays off happily; use **`甲斐もなく`** only when effort ends up in vain!",
          },
        ],
      },
      {
        id: "puzzle-night-scene",
        heading: "3. Story Scene: The 1,000-Piece Kichijōji Puzzle",
        blocks: [
          {
            type: "scene",
            title: "Dinner Going Cold on the Table",
            location: "Leo's Apartment · Saturday, 10:30 PM",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、さっきから三時間もご飯をそっちのけでパズルやってるけど、カレー冷めちゃってるよ！",
                markup:
                  "レオ、さっきから{三時間|さんじかん}もご{飯|はん}をそっちのけでパズルやってるけど、カレー{冷|さ}めちゃってるよ！",
                en: "Leo, you've been doing that puzzle for three hours while totally neglecting dinner—your curry's gone cold!",
              },
              {
                speaker: "Leo",
                jp: "あ、あと三ピースだけなんです！……あれ！？必死に探した甲斐もなく、最後の一個がどこにも見当たりません！",
                markup:
                  "あ、あと{三|さん}ピースだけなんです！……あれ！？{必死|ひっし}に{探|さが}した{甲斐|かい}もなく、{最後|さいご}の{一個|いっこ}がどこにも{見当|みあ}たりません！",
                en: "Uh, just three pieces left! ...Huh?! Despite searching everywhere frantically, the very last piece is nowhere to be found!",
              },
              {
                speaker: "Daiki",
                jp: "ははは、ちょっと待て！もちがソファの上で前足の下に隠してるぞ！まあ、冗談はさておき、まずはカレー温め直して食べようぜ。",
                markup:
                  "ははは、ちょっと{待|ま}て！もちがソファの{上|うえ}で{前足|まえあし}の{下|した}に{隠|かく}してるぞ！まあ、{冗談|じょうだん}はさておき、まずはカレー{温|あたた}め{直|なお}して{食|た}べようぜ。",
                en: "Hahaha, hold on! Mochi's hiding it under his front paw on the sofa! Well, jokes aside, let's reheat the curry and eat first!",
              },
            ],
            punchline:
              "Leo traded Mochi one dried sardine for the final sky-blue puzzle piece—making it the most expensive jigsaw ransom in Kichijōji history.",
          },
        ],
      },
      {
        id: "office-priorities-scene",
        heading: "4. Story Scene: Keeping the Meeting Focused",
        blocks: [
          {
            type: "scene",
            title: "Monday Morning Sprint Planning",
            location: "Tokyo Office · Conference Room B",
            lines: [
              {
                speaker: "Sato-san",
                jp: "細かいデザインの色味はさておき、今週はまず検索機能のスピード改善を最優先に進めよう。",
                markup:
                  "{細|こま}かいデザインの{色味|いろみ}はさておき、{今週|こんしゅう}はまず{検索機能|けんさくきのう}のスピード{改善|かいぜん}を{最優先|さいゆうせん}に{進|すす}めよう。",
                en: "Setting fine design color shades aside for now, let's make speeding up search our top priority this week.",
              },
              {
                speaker: "Leo",
                jp: "了解です！昔の小規模サイトならいざしらず、今のアクセス数だとキャッシュなしでは重すぎますもんね。",
                markup:
                  "{了解|りょうかい}です！{昔|むかし}の{小規模|しょうきぼ}サイトならいざしらず、{今|いま}のアクセス{数|すう}だとキャッシュなしでは{重|おも}すぎますもんね。",
                en: "Got it! Maybe for our small site back in the day, sure, but with today's traffic it's way too slow without caching.",
              },
              {
                speaker: "Sato-san",
                jp: "その通り！先週チューニングした甲斐もなく、また新しいクエリがボトルネックになってたから、今日一気に片付けよう！",
                markup:
                  "その{通|とお}り！{先週|せんしゅう}チューニングした{甲斐|かい}もなく、また{新|あたら}しいクエリがボトルネックになってたから、{今日|きょう}{一気|いっき}に{片付|かたづ}けよう！",
                en: "Exactly! Despite all our tuning last week, a new query became a bottleneck again, so let's knock it out in one go today!",
              },
            ],
            punchline:
              "Setting side tangents aside (`はさておき`) cut the sprint meeting down to twelve crisp minutes—a new office record.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Focus & Contrast N1 Tools",
            body: "• **N + はさておき**: Constructive 'setting X aside for now, let's focus on Y.'\n• **N + を/はそっちのけで**: Critical/playful 'completely neglecting X to do Y!'\n• **N + ならいざしらず**: 'Maybe for X I could understand, but for Y...'\n• **V-た / Nの + 甲斐もなく**: 'Despite all the effort of X, it was in vain.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "さておき",
        reading: "さておき",
        meaning: "setting aside (for the moment)",
        note: "冗談はさておき = jokes aside",
      },
      {
        word: "そっちのけで",
        reading: "そっちのけで",
        meaning: "neglecting / pushing aside (a duty)",
        note: "仕事／食事をそっちのけで",
      },
      {
        word: "段取り",
        reading: "だんどり",
        meaning: "arrangement; game plan; logistics",
        note: "Super-common Japanese office noun",
      },
      {
        word: "収穫",
        reading: "しゅうかく",
        meaning: "harvest; takeaway; valuable gain",
        note: "一番の収穫 = biggest takeaway",
      },
      {
        word: "定番",
        reading: "ていばん",
        meaning: "classic; standard; go-to",
        note: "試験前の定番 = pre-exam classic",
      },
      {
        word: "土砂降り",
        reading: "どしゃぶり",
        meaning: "torrential downpour; pouring rain",
        note: "Vivid weather noun",
      },
      {
        word: "練る",
        reading: "ねる",
        meaning: "to hone; work out carefully (a plan)",
        note: "対策を練る = work out measures",
      },
      {
        word: "見当たる",
        reading: "みあたる",
        meaning: "to be found; come across",
        note: "Almost always negative: 見当たらない",
      },
    ],
    miniChecks: [
      {
        id: "n1-178-check-1",
        prompt: "Which sentence uses 〜はさておき accurately?",
        choices: [
          "細かい条件はさておき、まずは大枠の合意を目指しましょう。",
          "宿題はさておき、夜中までゲームばかりして怒られた。",
          "毎日勉強したはさておき、試験に落ちた。",
          "子どもはさておき、大人はダメだ。",
        ],
        answerIndex: 0,
        explanation:
          "**`細かい条件はさておき`** constructively sets a side detail aside to focus on the main priority first.",
      },
      {
        id: "n1-178-check-2",
        prompt: "Fill in the blank: 仕事（　）、スマホで野球の中継ばかり見ているわけにはいかない。",
        choices: ["はさておき", "をそっちのけで", "ならいざしらず", "の甲斐もなく"],
        answerIndex: 1,
        explanation:
          "**`仕事をそっちのけで`** expresses neglecting a real duty (`仕事`) to get absorbed in something else (`野球の中継`).",
      },
      {
        id: "n1-178-check-3",
        prompt: "What does 「初心者ならいざしらず、プロがこんな基本ミスをするとは」 express?",
        choices: [
          "Beginners should never make mistakes.",
          "For a beginner I could understand, but for a pro to make such a basic mistake is shocking!",
          "Setting beginners aside, pros are great.",
          "Despite being a beginner, they did well.",
        ],
        answerIndex: 1,
        explanation: "**`初心者ならいざしらず`** concedes that X might be understandable, while sharply criticizing Y.",
      },
      {
        id: "n1-178-check-4",
        prompt: "Choose the natural completion: 早朝から並んだ（　）、お目当てのチケットは完売してしまった。",
        choices: ["はさておき", "そっちのけで", "甲斐もなく", "ならいざしらず"],
        answerIndex: 2,
        explanation: "**`並んだ甲斐もなく`** means 'all the effort of lining up from early morning was in vain!'",
      },
    ],
    takeaway:
      "Steer priorities and contrasts with N1 precision: **`はさておき`** for setting side issues aside, **`をそっちのけで`** for neglecting duties, **`ならいざしらず`** for 'maybe for X, but not Y,' and **`甲斐もなく`** for effort that ended up in vain.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare はさておき vs. をそっちのけで",
        reason: "See how both push X aside, yet carry completely different tones (constructive vs. critical).",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill N1 workplace & everyday idioms",
        reason: "Practice 段取り, 収穫, 定番, and 対策を練る for natural Tokyo office Japanese.",
      },
    ],
  },

  "striking-contrasts-hikikae": {
    slug: "striking-contrasts-hikikae",
    hook: {
      setting:
        "Chūō Line Morning Platform · Crisp sunny Tuesday · In stark contrast to yesterday's storm (`昨日とは打って変わって`), blue skies shine—and Leo swears he'd rather walk an hour than squeeze into a packed rush-hour car (`乗るくらいなら歩いたほうがましだ`)",
      text: "Yesterday, Kichijōji was drowning in a grey autumn storm; today, **in complete contrast to yesterday** (`昨日とは打って変わって`), the sky is dazzling cobalt blue! On the platform, Leo watched a sardine-packed commuter train roll in and muttered one of the most relatable JLPT N1 sentences ever spoken: 'Rather than get crushed inside that train, I'd rather walk an hour (`満員電車に乗るくらいなら、一時間歩いたほうがましだ`)!' Meanwhile, Mika laughed at two identically disorganized coworkers with classic mirrored teasing: 'Like boss, like intern!' (`部長が部長なら、部下も部下だ`). Four high-impact N1 contrast and preference patterns—let's dive in!",
    },
    sections: [
      {
        id: "hikikae-uttekawatte",
        heading: "1. Night-and-Day Contrasts: 〜に引き換え and 〜とは打って変わって",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In JLPT N2, you learned `〜に対して` for neutral contrasts. At JLPT N1, when two things are **dramatically, strikingly opposite**, Japanese uses **`Noun / Plain-の + に引き換え`** (`にひきかえ`) and **`Noun + とは打って変わって / 打って変わり`** (`とはうってかわって`)!",
              "**`A に引き換え、B`** compares **two different people, eras, or things** and highlights how starkly opposite they are—often with a touch of envy, sighing, or criticism: **`真面目な兄に引き換え、弟はいつもマイペースだ`** (in stark contrast to his diligent older brother, the younger brother always goes at his own pace); **`都会のにぎやかさに引き換え、この村は夜になると驚くほど静かだ`** (in contrast to the bustle of the city, this village becomes astonishingly quiet at night).",
              "**`A とは打って変わって、B`** (`打って変わって` literally means 'striking and transforming completely!') describes a **total 180-degree reversal of the SAME person, place, or weather** from one moment to the next: **`昨日の嵐とは打って変わって、今朝は雲一つない快晴だ`** (in a total reversal from yesterday's storm, this morning is a cloudless clear sky!); **`普段の優しい笑顔とは打って変わって、試合中の彼は厳しい目つきになる`** (totally transformed from his usual gentle smile, during a match his eyes turn razor-sharp!).",
              "Lock in that super-clean JLPT N1 distinction: **`に引き換え`** contrasts **two separate items/people** (A vs. B), while **`とは打って変わって`** highlights a **dramatic before-and-after transformation of the same subject**!",
              "Whenever you read Japanese weather reports, sports profiles, or economic articles, this pair shows up constantly because it lets writers build instant visual contrast in a single sentence. If an author is comparing two siblings, two neighborhoods, or two different fiscal years, reach for **`に引き換え`**; if the exact same sky, stadium, or person flips 180 degrees from one mood to its total opposite, **`とは打って変わって`** captures that sudden transformation perfectly every single time!",
            ],
          },
          {
            type: "examples",
            title: "Comparing Opposites & 180-Degree Reversals",
            items: [
              {
                jp: "いつも几帳面なミカさんに引き換え、僕の机の上はすぐ書類だらけになる。",
                markup:
                  "いつも{几帳面|きちょうめん}なミカさんに{引|ひ}き{換|か}え、{僕|ぼく}の{机|つくえ}の{上|うえ}はすぐ{書類|しょるい}だらけになる。",
                en: "In stark contrast to Mika, who is always tidy, my desk instantly gets buried in papers.",
                literal: "Always meticulous Mika in-contrast-to, my desk top immediately paper-covered becomes.",
              },
              {
                jp: "昨年の厳しい不況に引き換え、今年は多くの分野で業績が回復している。",
                markup:
                  "{昨年|さくねん}の{厳|きび}しい{不況|ふきょう}に{引|ひ}き{換|か}え、{今年|ことし}は{多|おお}くの{分野|ぶんや}で{業績|ぎょうせき}が{回復|かいふく}している。",
                en: "In contrast to last year's harsh downturn, performance is recovering across many sectors this year.",
                literal:
                  "Last year's harsh recession in-contrast-to, this year many fields in business-results are-recovering.",
              },
              {
                jp: "昨日の大雨とは打って変わって、今日は絶好のハイキング日和になった。",
                markup:
                  "{昨日|きのう}の{大雨|おおあめ}とは{打|う}って{変|か}わって、{今日|きょう}は{絶好|ぜっこう}のハイキング{日和|びより}になった。",
                en: "In a total reversal from yesterday's heavy rain, today turned into ideal hiking weather!",
                literal: "Yesterday's heavy-rain from completely-transforming, today ideal hiking weather became.",
              },
              {
                jp: "普段の陽気な話しぶりとは打って変わって、ステージに立つと彼女の表情は真剣そのものだ。",
                markup:
                  "{普段|ふだん}の{陽気|ようき}な{話|はな}しぶりとは{打|う}って{変|か}わって、ステージに{立|た}つと{彼女|かのじょ}の{表情|ひょうじょう}は{真剣|しんけん}そのものだ。",
                en: "Totally transformed from her usual cheerful chatter, the moment she steps on stage her expression is pure intensity.",
                literal:
                  "Usual cheerful way-of-speaking from completely-changing, stage on stands-when her expression seriousness-itself is.",
              },
            ],
          },
        ],
      },
      {
        id: "kurainara-hougamashida-nara-mo",
        heading: "2. Lesser of Two Evils & Mirrored Flaws: 〜くらいなら〜ほうがましだ and 〜が〜なら〜も〜だ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add two wonderfully expressive patterns for **reluctant preferences** and **mirrored teasing**: **`Verb-dict + くらいなら + Verb-た + ほうがましだ`** (`くらいなら〜ほうがましだ`) and **`A が A なら、B も B だ`** (`が〜なら〜も〜だ`)!",
              "**`〜くらいなら〜ほうがましだ`** literally says 'if it comes to doing dreadful X, doing Y is at least *less bad* (`ましだ`)!'—translating vividly as **'rather than do X, I'd much rather do Y!'** Notice that NEITHER option is ideal—you are picking the **lesser of two evils** with strong emotion: **`満員電車に一時間揺られるくらいなら、少し早起きして歩いたほうがましだ`** (rather than getting jostled on a packed train for an hour, I'd rather wake up a bit early and walk!); **`中途半端な作品を出すくらいなら、締め切りを延ばしてもらったほうがましだ`** (rather than submit half-baked work, I'd rather ask for a deadline extension!).",
              "**`A が A なら、B も B だ`** (or **`A も A なら、B も B だ`**) is a witty Japanese idiom for **mirrored flaws or absurdities**—just like English 'like father, like son!' **`親が親なら、子も子だ`** (like parent, like child—both are equally wild!); **`遅刻した彼も彼なら、連絡もせずに帰った彼女も彼女だ`** (he's to blame for being late, and she's just as much to blame for leaving without a word!). It almost ALWAYS delivers **wry criticism or comedic exasperation**—pointing out that *both* sides are equally guilty or eccentric.",
              "Mastering all four patterns in this lesson lets you paint crisp night-and-day contrasts in news and essays (`に引き換え`, `とは打って変わって`) AND deliver sharp, natural personality in real Tokyo conversation (`くらいなら〜ほうがましだ`, `AがAならBもBだ`)!",
              "Notice too how **`くらいなら〜ほうがましだ`** immediately reveals the speaker's values and boundaries: by naming the dreadful option you refuse to tolerate first (`満員電車に乗るくらいなら`), you make your reluctant alternative (`一時間歩いたほうがましだ`) sound completely reasonable and vivid. Add witty **`A が A なら B も B だ`** for playful equal-opportunity teasing, and your N1 expressive range feels effortlessly authentic in serious essays, office debates, and lively Tokyo conversations with close friends and coworkers!",
            ],
          },
          {
            type: "examples",
            title: "Lesser of Two Evils & Equal-Opportunity Teasing",
            items: [
              {
                jp: "朝から満員電車に押し潰されるくらいなら、一時間早く起きて自転車で通ったほうがましだ。",
                markup:
                  "{朝|あさ}から{満員電車|まんいんでんしゃ}に{押|お}し{潰|つぶ}されるくらいなら、{一時間|いちじかん}{早|はや}く{起|お}きて{自転車|じてんしゃ}で{通|かよ}ったほうがましだ。",
                en: "Rather than getting squished on a packed train first thing in the morning, I'd rather wake up an hour early and commute by bike!",
                literal:
                  "Morning-from packed-train by be-crushed extent-if, one-hour early waking bicycle-by commuted side is-better.",
              },
              {
                jp: "高いお金を払ってまずい料理を食べるくらいなら、家で納豆ご飯を食べたほうがましだよ。",
                markup:
                  "{高|たか}いお{金|かね}を{払|はら}ってまずい{料理|りょうり}を{食|た}べるくらいなら、{家|いえ}で{納豆|なっとう}ご{飯|はん}を{食|た}べたほうがましだよ。",
                en: "Rather than paying a fortune for bad food, I'd much rather eat natto over rice at home!",
                literal: "High money paying bad food eat extent-if, home at natto-rice ate side is-better.",
              },
              {
                jp: "店の前に堂々と寝そべるもちももちなら、それを避けて歩く常連客も常連客だ。",
                markup:
                  "{店|みせ}の{前|まえ}に{堂々|どうどう}と{寝|ね}そべるもちももちなら、それを{避|よ}けて{歩|ある}く{常連客|じょうれんきゃく}も{常連客|じょうれんきゃく}だ。",
                en: "Mochi is something else for sprawling right in front of the door, and the regulars are just as quirky for tiptoeing around him!",
                literal:
                  "Shop front in boldly sprawling Mochi-also-Mochi-if, him avoiding walking regulars-also-regulars are.",
              },
              {
                jp: "無茶な日程を組んだ上司が上司なら、黙って引き受けた僕も僕だ……。",
                markup:
                  "{無茶|むちゃ}な{日程|にってい}を{組|く}んだ{上司|じょうし}が{上司|じょうし}なら、{黙|だま}って{引|ひ}き{受|う}けた{僕|ぼく}も{僕|ぼく}だ……。",
                en: "My boss was crazy for setting an impossible schedule, and I'm just as guilty for silently accepting it...",
                literal: "Absurd schedule built boss-is-boss-if, silently accepted me-also-me am...",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ほうがましだ for Choosing Between Two Great Things!",
            wrong: {
              jp: "ハワイ旅行に行くくらいなら、京都旅行に行ったほうがましだ！",
              markup:
                "ハワイ{旅行|りょこう}に{行|い}くくらいなら、{京都旅行|きょうとりょこう}に{行|い}ったほうがましだ！",
              literal: "Rather than suffer the awful fate of Hawaii, Kyoto is at least slightly less terrible!",
            },
            right: {
              jp: "ハワイもいいけど、今回は京都旅行に行ったほうがいいな！",
              markup: "ハワイもいいけど、{今回|こんかい}は{京都旅行|きょうとりょこう}に{行|い}ったほうがいいな！",
              en: "Hawaii's nice too, though this time I'd prefer to go to Kyoto!",
            },
            explanation:
              "**`〜くらいなら〜ほうがましだ`** specifically chooses the **lesser of two undesirable options**. When comparing two pleasant choices, use `〜ほうがいい`!",
          },
        ],
      },
      {
        id: "rush-hour-scene",
        heading: "3. Story Scene: The Tuesday Morning Commute",
        blocks: [
          {
            type: "scene",
            title: "Blue Skies & Packed Trains",
            location: "Kichijōji Station Platform · Tuesday, 8:15 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "おはよう、レオ！昨日の大雨とは打って変わって、今日は気持ちいい青空だね！",
                markup:
                  "おはよう、レオ！{昨日|きのう}の{大雨|おおあめ}とは{打|う}って{変|か}わって、{今日|きょう}は{気持|きも}ちいい{青空|あおぞら}だね！",
                en: "Morning, Leo! In total contrast to yesterday's heavy rain, today's a gorgeous blue sky!",
              },
              {
                speaker: "Leo",
                jp: "おはようございます！でもホームを見てください……あんな満員電車に押し込まれるくらいなら、一駅分歩いて各駅停車に乗ったほうがましですよ！",
                markup:
                  "おはようございます！でもホームを{見|み}てください……あんな{満員電車|まんいんでんしゃ}に{押|お}し{込|こ}まれるくらいなら、{一駅分|ひとえきぶん}{歩|ある}いて{各駅停車|かくえきていしゃ}に{乗|の}ったほうがましですよ！",
                en: "Good morning! Look at the platform though... rather than getting crammed onto that packed express train, I'd rather walk one station and take the local!",
              },
              {
                speaker: "Mika",
                jp: "わかる〜！優雅に出勤するリモートワーク組に引き換え、私たち出社組は毎朝サバイバルだよね。",
                markup:
                  "わかる〜！{優雅|ゆうが}に{出勤|しゅっきん}するリモートワーク{組|ぐみ}に{引|ひ}き{換|か}え、{私|わたし}たち{出社組|しゅっしゃぐみ}は{毎朝|まいあさ}サバイバルだよね。",
                en: "I feel that! In stark contrast to the remote-work crowd logging in gracefully, us office commuters are in survival mode every morning.",
              },
            ],
            punchline:
              "They waited three minutes for the slightly emptier local train—proving that small strategic patience beats rush-hour heroism every time.",
          },
        ],
      },
      {
        id: "mochi-regulars-scene",
        heading: "4. Story Scene: Like Cat, Like Café",
        blocks: [
          {
            type: "scene",
            title: "Afternoon Calm at Kissaten Kohaku",
            location: "Kissaten Kohaku · Tuesday, 5:30 PM",
            lines: [
              {
                speaker: "Daiki",
                jp: "おい、さっき昼間のにぎやかさとは打って変わって、夕方の琥珀は静かだなあ。",
                markup:
                  "おい、さっき{昼間|ひるま}のにぎやかさとは{打|う}って{変|か}わって、{夕方|ゆうがた}の{琥珀|こはく}は{静|しず}かだなあ。",
                en: "Hey, completely transformed from the midday bustle earlier, Kohaku is so quiet in the evening.",
              },
              {
                speaker: "Kenji-san",
                jp: "ああ、この時間帯が一番落ち着くんだよ。……って、こらもち！お客さんのマフラーを枕にするんじゃない！",
                markup:
                  "ああ、この{時間帯|じかんたい}が{一番|いちばん}{落|お}ち{着|つ}くんだよ。……って、こらもち！お{客|きゃく}さんのマフラーを{枕|まくら}にするんじゃない！",
                en: "Yeah, this time of day is the most peaceful. ...Hey, Mochi! Don't use a customer's scarf as a pillow!",
              },
              {
                speaker: "Leo",
                jp: "あはは、いいですよ健司さん！堂々と寝るもちももちなら、起こさないようにそっとコーヒー飲む僕も僕ですけどね！",
                markup:
                  "あはは、いいですよ{健司|けんじ}さん！{堂々|どうどう}と{寝|ね}るもちももちなら、{起|お}こさないようにそっとコーヒー{飲|の}む{僕|ぼく}も{僕|ぼく}ですけどね！",
                en: "Ahaha, it's fine, Kenji-san! Mochi's quite a character for sleeping so boldly, and I'm just as silly for sipping my coffee quietly so I don't wake him!",
              },
            ],
            punchline:
              "Leo ended up staying twenty extra minutes until Mochi stretched and yawned—declaring it far better (`よほどまし`) than disturbing a sleeping calico.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Four Sharp Contrast & Preference Tools",
            body: "• **A に引き換え、B**: Stark contrast between two different people/things/eras.\n• **A とは打って変わって、B**: Dramatic 180° reversal of the same subject (weather, mood, place).\n• **V-dict + くらいなら〜ほうがましだ**: Lesser of two evils ('rather than X, I'd rather Y').\n• **A が/も A なら、B も B だ**: Mirrored criticism or quirky humor ('like A, like B!').",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "几帳面",
        reading: "きちょうめん",
        meaning: "meticulous; methodical; tidy",
        note: "な-adjective; personality word",
      },
      {
        word: "絶好",
        reading: "ぜっこう",
        meaning: "ideal; best possible (opportunity/weather)",
        note: "絶好のハイキング日和",
      },
      { word: "日和", reading: "びより", meaning: "ideal weather for X", note: "洗濯日和 / 散歩日和" },
      {
        word: "不況",
        reading: "ふきょう",
        meaning: "economic recession / downturn",
        note: "Antonym: 好況 (こうきょう)",
      },
      { word: "業績", reading: "ぎょうせき", meaning: "business performance / results", note: "業績が回復する" },
      {
        word: "中途半端",
        reading: "ちゅうとはんぱ",
        meaning: "half-baked; halfway; incomplete",
        note: "な-adjective; classic with くらいなら",
      },
      { word: "陽気", reading: "ようき", meaning: "cheerful; lively; upbeat", note: "陽気な話しぶり" },
      {
        word: "各駅停車",
        reading: "かくえきていしゃ",
        meaning: "local train (stopping at every station)",
        note: "Compare 快速 (rapid) / 特急 (express)",
      },
    ],
    miniChecks: [
      {
        id: "n1-179-check-1",
        prompt: "Which sentence uses 〜とは打って変わって accurately?",
        choices: [
          "昨日の嵐とは打って変わって、今朝は穏やかに晴れている。",
          "兄とは打って変わって、弟は背が高い。",
          "電車に乗るとは打って変わって、歩いたほうがましだ。",
          "猫とは打って変わって、犬も可愛い。",
        ],
        answerIndex: 0,
        explanation:
          "**`とは打って変わって`** highlights a **180-degree reversal of the same subject** (yesterday's weather vs. today's weather).",
      },
      {
        id: "n1-179-check-2",
        prompt: "Fill in the blank: いつも冷静な兄（　）、弟はすぐに感情的になる。",
        choices: ["とは打って変わって", "に引き換え", "くらいなら", "甲斐もなく"],
        answerIndex: 1,
        explanation: "**`に引き換え`** contrasts **two different people/items** (`兄` vs. `弟`).",
      },
      {
        id: "n1-179-check-3",
        prompt: "Which sentence naturally uses 〜くらいなら〜ほうがましだ?",
        choices: [
          "こんな嘘をついて契約を取るくらいなら、断られたほうがましだ。",
          "美味しいケーキを食べるくらいなら、アイスを食べたほうがましだ。",
          "晴れるくらいなら、雨が降ったほうがましだ。",
          "早く着くくらいなら、遅刻したほうがましだ。",
        ],
        answerIndex: 0,
        explanation:
          "**`〜くらいなら〜ほうがましだ`** expresses choosing the lesser of two undesirable options ('rather than lie to win a contract, I'd rather be turned down!').",
      },
      {
        id: "n1-179-check-4",
        prompt: "What nuance does 「親が親なら、子も子だ」 carry?",
        choices: [
          "Warm admiration for a family's harmony",
          "Wry criticism or humor that both parent and child share the same flaw/quirk",
          "A stark contrast between parent and child",
          "A formal legal rule about families",
        ],
        answerIndex: 1,
        explanation:
          "**`A が A なら、B も B だ`** points out mirrored flaws or quirks on both sides ('like parent, like child!').",
      },
    ],
    takeaway:
      "Master N1's sharpest contrasts: **`に引き換え`** for contrasting two separate people, eras, or things, **`とは打って変わって`** for dramatic 180-degree reversals within the same subject, **`〜くらいなら〜ほうがましだ`** for choosing the lesser of two undesirable evils, and **`A が A なら B も B だ`** for mirrored flaws, ironic parallels, and dry observational humor.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare に引き換え vs. とは打って変わって",
        reason: "See how subject identity (two items vs. one transforming item) selects the exact right N1 contrast.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Practice N1 contrast & commute words",
        reason: "Review 几帳面, 不況, 業績, and 中途半端 to sharpen both reading and conversation.",
      },
    ],
  },

  "instant-triggers-yainaya": {
    slug: "instant-triggers-yainaya",
    hook: {
      setting:
        "Kissaten Kohaku Back Kitchen · Thursday afternoon · Narrating Mochi's lightning-fast tuna-can raid in five sleek literary ways (`開けるや否や` / `開けるが早いか` / `開けるなり` / `缶と見るや`)",
      text: "Back in JLPT N2, you learned `〜か〜ないかのうちに` for split-second timing. At JLPT N1, Japanese novels, mysteries, and sports journalism unlock **five razor-sharp literary instant triggers**: **`〜や否や`** (`やいなや`), **`〜が早いか`** (`がはやいか`), **`〜なり`**, **`〜と見るや`** (`とみるや`), and **`〜とみると`**! To make all five impossible to forget, picture Kenji-san cracking open a single tin of tuna in the back kitchen—and watch Mochi teleport from the front window to the counter in 0.3 seconds flat!",
    },
    sections: [
      {
        id: "yainaya-gahayaika-nari",
        heading: "1. Instant Succession: 〜や否や, 〜が早いか, and 〜なり",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "All three of **`Verb-dict + や否や`** (`やいなや`), **`Verb-dict + が早いか`** (`がはやいか`), and **`Verb-dict + なり`** mean **'the very instant X happened, Y erupted immediately!'** Because they are cinematic, past-tense narrative tools, NONE of them end with commands, requests, or calm future plans (`家に着くや否や勉強しよう` ✕!).",
              "So how do you tell them apart like a true JLPT N1 reader? Watch the **subject** and **tone**! (1) **`〜や否や`** (literally 'whether yes or no') is **poised, formal, and flexible**—the subjects of X and Y can be the **same OR different**: `ベルが鳴るや否や、生徒たちは教室を飛び出した` (the instant the bell rang, the students bolted out of the classroom); `缶詰を開けるや否や、もちが飛んできた` (the instant I opened the can, Mochi came flying!).",
              "(2) **`〜が早いか`** (literally 'is X faster [or is Y faster]?') paints **bursting, almost simultaneous speed**—the second action practically overlaps the first! `ベッドに横になるが早いか、いびきをかき始めた` (barely had he lain down than he started snoring); `店が開くが早いか、客が一斉になだれ込んだ` (the instant the doors opened, shoppers poured in!).",
              "(3) **`〜なり`** (`Verb-dict + なり`) has ONE strict JLPT N1 exam rule: **BOTH halves MUST share the exact SAME subject** (`彼が部屋に入るなり、コートを脱ぎ捨てた` — the instant he entered the room, he flung off his coat!), and the second action is usually **unexpected, abrupt, or impulsive** (`友達の顔を見るなり泣き出した` — burst into tears the instant she saw her friend's face!). Remember that same-subject rule for **`〜なり`** and you'll ace every N1 timing question!",
              "Notice also why Japanese novelists love rotating between **`や否や`**, **`が早いか`**, and **`なり`** across an action sequence: each one adjusts the camera angle slightly. **`や否や`** gives you a crisp, objective wide shot of cause and immediate effect; **`が早いか`** speeds the shutter up so two movements nearly collide; and **`なり`** stays locked tightly on one character's sudden, impulsive next move!",
            ],
          },
          {
            type: "examples",
            title: "Split-Second Action in Vivid Narrative",
            items: [
              {
                jp: "健司さんがツナ缶を開けるや否や、窓辺にいたもちがキッチンへ飛んできた。",
                markup:
                  "{健司|けんじ}さんがツナ{缶|かん}を{開|あ}けるや{否|いな}や、{窓辺|まどべ}にいたもちがキッチンへ{飛|と}んできた。",
                en: "The very instant Kenji-san popped open the tuna can, Mochi—who had been by the window—came flying into the kitchen.",
                literal: "Kenji-san tuna-can opens-yes-or-no, window-side at was Mochi kitchen to came-flying.",
              },
              {
                jp: "新商品の発売が発表されるや否や、公式サイトにアクセスが殺到した。",
                markup:
                  "{新商品|しんしょうひん}の{発売|はつばい}が{発表|はっぴょう}されるや{否|いな}や、{公式サイト|こうしきサイト}にアクセスが{殺到|さっとう}した。",
                en: "The instant the new product launch was announced, traffic flooded the official website.",
                literal: "New-product release is-announced-yes-or-no, official-site to access surged.",
              },
              {
                jp: "試合終了の笛が鳴るが早いか、選手たちはベンチから飛び出して抱き合った。",
                markup:
                  "{試合終了|しあいしゅうりょう}の{笛|ふえ}が{鳴|な}るが{早|はや}いか、{選手|せんしゅ}たちはベンチから{飛|と}び{出|だ}して{抱|だ}き{合|あ}った。",
                en: "No sooner had the final whistle blown than the players leaped off the bench and hugged each other.",
                literal: "Match-end whistle rings-faster-or, players bench from leaping-out hugged-each-other.",
              },
              {
                jp: "ダイキは店に入るなり、「健司さん、一番冷たいアイスコーヒー！」と叫んだ。",
                markup:
                  "ダイキは{店|みせ}に{入|はい}るなり、「{健司|けんじ}さん、{一番|いちばん}{冷|つめ}たいアイスコーヒー！」と{叫|さけ}んだ。",
                en: "The second Daiki walked into the shop, he shouted, 'Kenji-san, your coldest iced coffee!'",
                literal: "Daiki shop into enters-as-soon-as, 'Kenji-san, coldest iced coffee!' shouted.",
              },
            ],
          },
        ],
      },
      {
        id: "tomiruya-tomiruto",
        heading: "2. Instant Reaction Upon Seeing/Realizing: 〜と見るや and 〜とみると",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now add the two eagle-eyed perception triggers of JLPT N1: **`Plain Form / Noun + と見るや`** (`とみるや` / **`と見るや否や`**) and **`Plain Form / Noun + とみると`** (`とみると`)!",
              "Unlike the first three patterns (which link two physical events), **`〜と見るや`** and **`〜とみると`** specifically spotlight a **split-second mental realization or visual spotting**—meaning **'the instant [someone] saw/realized that X, they immediately reacted with Y!'** Picture a detective, an athlete, or a very clever cat sizing up a situation in a blink: **`雨が降りそうだと見るや、店主は素早く看板を店内にしまった`** (the instant he saw it looked about to rain, the shopkeeper swiftly pulled the sign inside!); **`相手が隙を見せたと見るや、彼は一気に攻め込んだ`** (the instant he spotted an opening in his opponent, he surged forward!).",
              "Notice that **`と見るや`** feels slightly more dramatic, fast-paced, and novelistic, while **`とみると`** feels slightly more analytical and journalistic—yet both share the exact same **'spot/judge X → instant decisive reaction Y'** blueprint! And because they narrate someone else's sharp reaction, the subject is almost always a **third person** (`彼`, `もち`, `相手チーム`, `警察`), rarely `私` in casual speech.",
              "Once you picture all five triggers together—`開けるや否や` (formal instant), `開けるが早いか` (overlapping burst), `入るなり` (same-subject abrupt move), and `缶と見るや / とみると` (eagle-eyed realization)—you will read Japanese action scenes, mysteries, and sports reports like a movie!",
              "Better still, remember that **none** of these five literary triggers are meant for giving calm orders, making polite requests, or planning tomorrow's chores (`駅に着くや否や電話してください` is unnatural—use N2 `着き次第` for future business promises!). Keeping N2's future-oriented `次第` cleanly separated from N1's dramatic past-tense narrative triggers will make both your reading and your writing razor-sharp!",
              "Next time you open a Japanese mystery novel, sports article, or anime subtitle track, listen closely for **`や否や`**, **`が早いか`**, **`なり`**, and **`と見るや`**—you will be amazed how often they power the exact split-second turning point of the entire scene, turning ordinary action into pure cinematic suspense, thrilling speed, and unforgettable narrative energy!",
            ],
          },
          {
            type: "examples",
            title: "Eagle-Eyed Realizations & Lightning Reactions",
            items: [
              {
                jp: "もちはテーブルの上に焼き魚があると見るや、音もなく忍び寄ってきた。",
                markup:
                  "もちはテーブルの{上|うえ}に{焼|や}き{魚|ざかな}があると{見|み}るや、{音|おと}もなく{忍|しの}び{寄|よ}ってきた。",
                en: "The instant Mochi spotted grilled fish on the table, he crept up without making a sound.",
                literal: "Mochi table top on grilled-fish exists seeing-as-soon-as, sound-even-without crept-up.",
              },
              {
                jp: "空が急に暗くなったと見るや、公園の家族連れは一斉に駅へ向かい始めた。",
                markup:
                  "{空|そら}が{急|きゅう}に{暗|くら}くなったと{見|み}るや、{公園|こうえん}の{家族連|かぞくづ}れは{一斉|いっせい}に{駅|えき}へ{向|む}かい{始|はじ}めた。",
                en: "The moment they saw the sky suddenly darken, the families in the park all started heading for the station at once.",
                literal:
                  "Sky suddenly darkened seeing-as-soon-as, park's families all-at-once station toward started-heading.",
              },
              {
                jp: "相手チームが守備を固めたとみると、監督はすぐに攻撃的な選手を投入した。",
                markup:
                  "{相手|あいて}チームが{守備|しゅび}を{固|かた}めたとみると、{監督|かんとく}はすぐに{攻撃的|こうげきてき}な{選手|せんしゅ}を{投入|とうにゅう}した。",
                en: "Seeing that the opposing team had tightened its defense, the coach immediately sent in an offensive player.",
                literal: "Opposing team defense tightened seeing-when, coach immediately offensive player sent-in.",
              },
              {
                jp: "犯人はパトカーのサイレンが近づいたとみると、路地裏へ姿を消した。",
                markup:
                  "{犯人|はんにん}はパトカーのサイレンが{近|ちか}づいたとみると、{路地裏|ろじうら}へ{姿|すがた}を{消|け}した。",
                en: "Realizing the patrol car's siren was approaching, the culprit vanished into a back alley.",
                literal: "Culprit patrol-car siren approached seeing-when, back-alley into figure vanished.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Use Different Subjects with 〜なり!",
            wrong: {
              jp: "チャイムが鳴るなり、生徒たちが一斉に立ち上がった。",
              markup: "チャイムが{鳴|な}るなり、{生徒|せいと}たちが{一斉|いっせい}に{立|た}ち{上|あ}がった。",
              literal: "The chime rang and (different subject!) the students stood up.",
            },
            right: {
              jp: "チャイムが鳴るや否や（／鳴るが早いか）、生徒たちが一斉に立ち上がった。",
              markup:
                "チャイムが{鳴|な}るや{否|いな}や（／{鳴|な}るが{早|はや}いか）、{生徒|せいと}たちが{一斉|いっせい}に{立|た}ち{上|あ}がった。",
              en: "The instant the chime rang, the students all stood up at once.",
            },
            explanation:
              "**`〜なり`** strictly requires the **same subject** in both clauses (`彼は部屋に入るなり寝た`). When the subjects differ (`チャイム` vs. `生徒たち`), use **`や否や`** or **`が早いか`**!",
          },
        ],
      },
      {
        id: "mochi-tuna-scene",
        heading: "3. Story Scene: The 0.3-Second Tuna Raid",
        blocks: [
          {
            type: "scene",
            title: "Mochi's Superpower at Kissaten Kohaku",
            location: "Kissaten Kohaku · Thursday, 4:10 PM",
            lines: [
              {
                speaker: "Leo",
                jp: "わっ、今の見ました！？健司さんが裏でツナ缶を開けるや否や、さっきまで熟睡してたもちが一直線に飛んでいきましたよ！",
                markup:
                  "わっ、{今|いま}の{見|み}ました！？{健司|けんじ}さんが{裏|うら}でツナ{缶|かん}を{開|あ}けるや{否|いな}や、さっきまで{熟睡|じゅくすい}してたもちが{一直線|いっちょくせん}に{飛|と}んでいきましたよ！",
                en: "Whoa, did you just see that?! The instant Kenji-san opened a tuna can in the back, Mochi—who was fast asleep a second ago—rocketed straight over!",
              },
              {
                speaker: "Mika",
                jp: "あはは、しかもお皿に盛り付けるが早いか、もう顔つっこんで食べ始めてるじゃん！",
                markup:
                  "あはは、しかもお{皿|さら}に{盛|も}り{付|つ}けるが{早|はや}いか、もう{顔|かお}つっこんで{食|た}べ{始|はじ}めてるじゃん！",
                en: "Ahaha, and barely had he plated it than Mochi already buried his face in it and started eating!",
              },
              {
                speaker: "Kenji-san",
                jp: "はは、あいつは俺が棚に手を伸ばしたと見るや、もうスタンバイしてるからな。食べ終わるなり、また何事もなかった顔で窓辺に戻るんだぜ。",
                markup:
                  "はは、あいつは{俺|おれ}が{棚|たな}に{手|て}を{伸|の}ばしたと{見|み}るや、もうスタンバイしてるからな。{食|た}べ{終|お}わるなり、また{何事|なにごと}もなかった{顔|かお}で{窓辺|まどべ}に{戻|もど}るんだぜ。",
                en: "Haha, the second he sees me reach for the shelf, he's already on standby. And the instant he finishes eating, he strolls right back to the window acting like nothing happened!",
              },
            ],
            punchline:
              "Five seconds later, Mochi licked his whiskers, hopped back onto the sunlit cushion, and proved Kenji-san's prediction right to the millisecond.",
          },
        ],
      },
      {
        id: "mystery-novel-scene",
        heading: "4. Story Scene: Reading a Japanese Mystery Novel",
        blocks: [
          {
            type: "scene",
            title: "Book-Club Talk Over Iced Coffee",
            location: "Kissaten Kohaku · Saturday afternoon",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、この前貸した探偵小説、もう読んだ？終盤の展開すごかったでしょ！",
                markup:
                  "レオ、この{前|まえ}{貸|か}した{探偵小説|たんていしょうせつ}、もう{読|よ}んだ？{終盤|しゅうばん}の{展開|てんかい}すごかったでしょ！",
                en: "Leo, did you read that detective novel I lent you? The climax was wild, right?!",
              },
              {
                speaker: "Leo",
                jp: "読みました！探偵が部屋に入るなり「犯人はこの中にいます」って宣言したシーン、鳥肌が立ちましたよ！",
                markup:
                  "{読|よ}みました！{探偵|たんてい}が{部屋|へや}に{入|はい}るなり「{犯人|はんにん}はこの{中|なか}にいます」って{宣言|せんげん}したシーン、{鳥肌|とりはだ}が{立|た}ちましたよ！",
                en: "I read it! That scene where the detective walked into the room and immediately declared 'The culprit is in this room!' gave me goosebumps!",
              },
              {
                speaker: "Mika",
                jp: "わかる！しかも真犯人が証拠を見つけられたとみると、急に態度を変えたところもスリル満点だったよね！",
                markup:
                  "わかる！しかも{真犯人|しんはんにん}が{証拠|しょうこ}を{見|み}つけられたとみると、{急|きゅう}に{態度|たいど}を{変|か}えたところもスリル{満点|まんてん}だったよね！",
                en: "I know! And when the real culprit realized the evidence had been found and suddenly changed their attitude—pure thrills!",
              },
            ],
            punchline:
              "Leo realized that half the thrill of Japanese fiction lives right inside these five lightning-fast N1 triggers—turning every page into pure adrenaline.",
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Five Lightning-Fast N1 Triggers",
            body: "• **V-dict + や否や**: Formal 'the very instant X, Y' (same OR different subjects).\n• **V-dict + が早いか**: Overlapping burst of speed ('barely had X than Y').\n• **V-dict + なり**: Abrupt/impulsive next move (**SAME subject only!**).\n• **Plain / N + と見るや / とみると**: Eagle-eyed 'the instant [they] saw/realized X, [they] reacted with Y.'",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "殺到する",
        reading: "さっとうする",
        meaning: "to flood in; rush in all at once",
        note: "アクセス／注文が殺到する",
      },
      {
        word: "なだれ込む",
        reading: "なだれこむ",
        meaning: "to surge/pour in (like an avalanche)",
        note: "客が一斉になだれ込む",
      },
      {
        word: "忍び寄る",
        reading: "しのびよる",
        meaning: "to creep up quietly; sneak closer",
        note: "音もなく忍び寄る",
      },
      {
        word: "投入する",
        reading: "とうにゅうする",
        meaning: "to send in; commit (players/funds)",
        note: "選手を投入する",
      },
      { word: "熟睡", reading: "じゅくすい", meaning: "deep, sound sleep", note: "熟睡する = sleep deeply" },
      { word: "一直線", reading: "いっちょくせん", meaning: "in a straight line; beeline", note: "一直線に飛んでいく" },
      { word: "真犯人", reading: "しんはんにん", meaning: "the real culprit", note: "Mystery novel favorite" },
      { word: "窓辺", reading: "まどべ", meaning: "by the window; windowsill", note: "Literary & cozy noun" },
    ],
    miniChecks: [
      {
        id: "n1-180-check-1",
        prompt: "Which sentence uses 〜なり grammatically (respecting its same-subject rule)?",
        choices: [
          "雨が降り出すなり、通行人たちが傘を開いた。",
          "彼は帰宅するなり、ベッドに倒れ込んで眠ってしまった。",
          "ベルが鳴るなり、ドアが開いた。",
          "電話が鳴るなり、犬が吠え始めた。",
        ],
        answerIndex: 1,
        explanation:
          "**`〜なり`** strictly requires the **same subject** in both clauses (`彼は帰宅するなり、ベッドに倒れ込んだ`).",
      },
      {
        id: "n1-180-check-2",
        prompt: "Fill in the blank: 発売開始の時刻になる（　）、限定スニーカーは数秒で完売した。",
        choices: ["なり", "や否や", "と見るや", "に引き換え"],
        answerIndex: 1,
        explanation:
          "Because the subjects differ (`時刻` vs. `限定スニーカー`), **`や否や`** ('the very instant it hit launch time') is the exact match.",
      },
      {
        id: "n1-180-check-3",
        prompt: "What does 「相手が疲れてきたと見るや、彼は一気にスピードを上げた」 mean?",
        choices: [
          "Because he was tired, he slowed down.",
          "The instant he saw his opponent getting tired, he suddenly picked up speed.",
          "Before seeing his opponent, he finished the race.",
          "Even though his opponent was tired, he stopped.",
        ],
        answerIndex: 1,
        explanation:
          "**`〜と見るや`** captures a split-second visual/mental realization triggering an immediate decisive reaction.",
      },
      {
        id: "n1-180-check-4",
        prompt: "Which of the following is NOT allowed at the end of a 〜や否や / 〜が早いか sentence?",
        choices: [
          "Past-tense surprising action (`飛び出した`)",
          "Past-tense sudden reaction (`泣き始めた`)",
          "A polite request or command (`勉強してください`)",
          "Past-tense crowd movement (`アクセスが殺到した`)",
        ],
        answerIndex: 2,
        explanation:
          "All five N1 instant triggers narrate **actual immediate happenings**—never commands, requests, or calm future plans!",
      },
    ],
    takeaway:
      "Narrate split-second action like a Japanese novelist or sports broadcaster: **`や否や`** for formal instant succession, **`が早いか`** for overlapping breakneck speed, **`なり`** for same-subject abrupt moves that catch everyone off guard, and **`と見るや / とみると`** for eagle-eyed realizations triggering instant, decisive reactions.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Compare all five N1 instant triggers",
        reason:
          "Inspect real literary sentences to spot the same-subject rule on なり and perception cues on と見るや.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Drill vivid N1 action verbs",
        reason: "Practice 殺到する, なだれ込む, 忍び寄る, and 投入する to bring Japanese reading to life.",
      },
    ],
  },
};
