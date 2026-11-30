// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "surviving-conference-room-keigo": {
    slug: "surviving-conference-room-keigo",
    hook: {
      setting: "Monday, 9:15 a.m. · Conference Room 4B, ten minutes before Leo's first major external client pitch",
      text: "Welcome to **Stage 5 · JLPT N2**! Leo stands outside Conference Room 4B straightening his tie as if preparing for a moon landing. In ten minutes, two executives from an outside partner company will walk through that door—and Leo is terrified of accidentally elevating his own boss or lowering the client. Then Buchō Takahashi leans over with a calm smile and shares the one mental model that makes all Japanese keigo click forever: **the Elevator Model** (`ウチ` vs. `ソト`). You aren't memorizing royal spells—you're simply deciding whose elevator goes **up (`尊敬語`)**, whose goes **down (`謙譲語`)**, how to make crisp formal requests (**`お〜願う`**), and how to recognize classic superior commands (**`たまえ`**) when you hear them in novels, dramas, or old-school boardrooms!",
    },
    sections: [
      {
        id: "elevator-model-uchi-soto",
        heading: "1. The Three Pillars & The Elevator Model (ウチ vs. ソト)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Most learners panic at the word **keigo (`敬語`)** because they imagine one giant wall of impossibly stiff vocabulary. In reality, keigo rests on **three simple, logical pillars**—and only ONE spatial map:",
              "• **丁寧語 (`ていねいご` — Polite Language)**: the clean lobby floor (`です・ます・ございます`). It adds general courtesy toward your *listener* without raising or lowering anyone's action.\n• **尊敬語 (`そんけいご` — Respectful / Elevating Language)**: pushes **THE OTHER PERSON'S action UP**! Use it ONLY for what a client, guest, teacher, or superior does (`召し上がる`, `いらっしゃる`, `ご覧になる`). Never, ever put yourself or your own group in this elevator!\n• **謙譲語 (`けんじょうご` — Humble / Lowering Language)**: lowers **YOUR OWN (or your in-group's) action DOWN** to show respect toward the person receiving it (`伺う`, `拝見する`, `申し上げる`). Never push a client into the humble elevator!",
              "Here is the N2 twist that separates beginners from true professionals: **`ウチ` (in-group) vs. `ソト` (out-group)** is **dynamic**! Inside your own office, Buchō Takahashi is above you—so you use respectful language for him (`高橋部長はいらっしゃいますか？`). The *instant* an external client walks into Conference Room 4B or calls on the phone, however, **your entire company—including Buchō Takahashi and even the CEO!—becomes your `ウチ` (in-group)**, and the client is **`ソト` (out-group)**! So to a client, you drop your boss's title (`高橋部長` → **`高橋`**) and use humble language for him (`高橋はただいま席を外しております` — 'Takahashi is currently away from his desk'). Mind blown—and 100% logical!",
            ],
          },
          {
            type: "examples",
            title: "Dynamic ウチ vs. ソト in Action",
            items: [
              {
                jp: "（社内）高橋部長は、もう会議室にいらっしゃいますか。",
                markup:
                  "（{社内|しゃない}）{高橋部長|たかはしぶちょう}は、もう{会議室|かいぎしつ}にいらっしゃいますか。",
                en: "(Inside the company) Is Manager Takahashi already in the conference room?",
                literal: "(In-company) Takahashi-Manager, already conference-room-in respectfully-is?",
              },
              {
                jp: "（社外のお客様へ）申し訳ございません。高橋はただいま外出しております。",
                markup:
                  "（{社外|しゃがい}のお{客様|きゃくさま}へ）{申|もう}し{訳|わけ}ございません。{高橋|たかはし}はただいま{外出|がいしゅつ}しております。",
                en: "(To an external client) I'm very sorry. Takahashi is currently out of the office.",
                literal: "(External client-to) Apology-not-exists. Takahashi right-now out-humbly-is.",
              },
            ],
          },
        ],
      },
      {
        id: "o-negau-formal-requests",
        heading: "2. Crisp Official Requests: お〜願う / ご〜願う",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When making a polite, official request in a conference room, business email, or public announcement ('Could you please… / We kindly request that you…'), JLPT N2 introduces the sleek, high-politeness frame **`お + V(ます-stem) + 願います / 願えますか`** (for native Japanese verbs) and **`ご + [漢語名詞] + 願います`** (for two-kanji `する`-verb nouns)!",
              "You hear **`お〜願います`** everywhere in formal Tokyo life: **`少々お待ち願います`** ('Please wait just a moment'), **`資料のご確認をお願いいたします / ご確認願います`** ('Please kindly check the materials'), **`お名前をご記入願えますでしょうか`** ('Could you kindly fill in your name?'). Notice how much cleaner and more executive **`ご確認願えますか`** sounds than casual `確認してくれますか`—and note that **`〜願えますか / 〜願えますでしょうか`** (potential question form) is even softer and more courteous than direct **`〜願います`**!",
            ],
          },
          {
            type: "examples",
            title: "Executive Requests With お〜願う・ご〜願う",
            items: [
              {
                jp: "恐れ入りますが、こちらの申込書にご署名願えますでしょうか。",
                markup:
                  "{恐|おそ}れ{入|い}りますが、こちらの{申込書|もうしこみしょ}にご{署名|しょめい}{願|ねが}えますでしょうか。",
                en: "I'm terribly sorry to trouble you, yet could you kindly sign this application form?",
                literal: "Filled-with-awe-but, this application-form-on honorific-signature can-request-wonder?",
              },
              {
                jp: "館内での写真撮影は、ご遠慮願います。",
                markup: "{館内|かんない}での{写真撮影|しゃしんさつえい}は、ご{遠慮|えんりょ}{願|ねが}います。",
                en: "We kindly ask that you refrain from photography inside the building.",
                literal: "Building-inside-at photography, honorific-restraint request.",
              },
            ],
          },
        ],
      },
      {
        id: "tamae-superior-command",
        heading: "3. Recognizing Classic Superior Commands: V(ます-stem) + たまえ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now meet a fascinating cultural-and-exam gem you should **recognize immediately** (even if you'll almost never speak it yourself as a junior!): **`V(ます-stem) + たまえ`** (`給え`)! Historically a respectful verb meaning 'bestow,' in modern Japanese **`たまえ`** is a **formal, authoritative, slightly old-fashioned command used strictly downward**—by a senior executive, professor, or mentor speaking to a younger colleague or student!",
              "You'll hear it in anime, detective novels, classic dramas, and JLPT N2 listening/reading passages: **`まあ、そこに座りたまえ`** ('Well now, have a seat right there'), **`君の意見を聞かせてくれたまえ`** ('Let me hear your opinion'), **`全力を尽くしたまえ`** ('Give it your all!'). It sounds warmer and more dignified than rough `座れ！`, yet unmistakably top-down—so NEVER say `部長、座りたまえ` unless you want to reinvent your career path before lunch!",
            ],
          },
          {
            type: "examples",
            title: "Spotting Dignified Top-Down Commands With 〜たまえ",
            items: [
              {
                jp: "緊張しなくていい。普段通りに自信を持って発表したまえ。",
                markup:
                  "{緊張|きんちょう}しなくていい。{普段通|ふだんどお}りに{自信|じしん}を{持|も}って{発表|はっぴょう}したまえ。",
                en: "No need to be nervous. Present with confidence just as you normally do.",
                literal: "Nervous-not-do-good. Usual-way-in confidence holding present-command.",
              },
              {
                jp: "面白い企画じゃないか。来週までに詳細をまとめたまえ。",
                markup:
                  "{面白|おもしろ}い{企画|きかく}じゃないか。{来週|らいしゅう}までに{詳細|しょうさい}をまとめたまえ。",
                en: "What an interesting proposal! Pull the details together by next week.",
                literal: "Interesting proposal isn't-it. Next-week-by details summarize-command.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Elevator Rule in 10 Seconds",
            body: "Ask two questions before every verb: (1) WHO is doing the action? (2) Are they in my ウチ (in-group) or ソト (out-group) relative to my listener? ソト's action → 尊敬語 (UP!). ウチ's action → 謙譲語 (DOWN!).",
          },
        ],
      },
      {
        id: "conference-room-4b-scene",
        heading: "4. Story Time: Ten Minutes to Showtime in Conference Room 4B",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Step inside Conference Room 4B as Buchō Takahashi coaches Leo through his first real client greeting—watching the **`ウチ / ソト` elevator** flip seamlessly the instant the client walks in, alongside formal **`お〜願えますでしょうか`** and a playful cameo of **`たまえ`**!",
              "Pay razor-sharp attention to the exact moment the door opens in Scene 2: two minutes earlier, Leo called his manager **`高橋部長`** and used respectful **`いらっしゃいますか`**. The second Ms. Hayashi from Aoba Design enters, Buchō Takahashi instantly shifts into Leo's **`ウチ` (in-group)**—so Leo drops `部長` cleanly (`高橋はただいま参ります`) and elevates Ms. Hayashi's actions (`どうぞお掛けください`, `ご確認願えますでしょうか`)! Keep that elevator switch in mind and keigo stops being intimidating—it becomes an elegant, predictable choreography you can actually enjoy!",
            ],
          },
          {
            type: "scene",
            title: "The Pre-Game Elevator Briefing",
            location: "Outside Conference Room 4B · Monday 9:20 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "高橋部長、緊張してきました……。青葉デザインの林様がいらっしゃったら、部長のことは『高橋部長はもうすぐいらっしゃいます』と言えばいいですか？",
                markup:
                  "{高橋部長|たかはしぶちょう}、{緊張|きんちょう}してきました……。{青葉|あおば}デザインの{林様|はやしさま}がいらっしゃったら、{部長|ぶちょう}のことは『{高橋部長|たかはしぶちょう}はもうすぐいらっしゃいます』と{言|い}えばいいですか？",
                en: "Manager Takahashi, I'm getting nervous… When Ms. Hayashi from Aoba Design arrives, should I say 'Manager Takahashi will be here respectfully soon'?",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "ストップ！それは社内の言い方だよ。林様は『ソト』のお客様だから、社外の人の前では私も『ウチ』になる。『高橋はただいま参ります』と下げるのが正解さ。",
                markup:
                  "ストップ！それは{社内|しゃない}の{言|い}い{方|かた}だよ。{林様|はやしさま}は『ソト』のお{客様|きゃくさま}だから、{社外|しゃがい}の{人|ひと}の{前|まえ}では{私|わたし}も『ウチ』になる。『{高橋|たかはし}はただいま{参|まい}ります』と{下|さ}げるのが{正解|せいかい}さ。",
                en: "Stop! That's the in-company phrasing. Because Ms. Hayashi is an 'out-group' client, in front of outsiders I become 'in-group' too. Lowering me as 'Takahashi will humbly be right here' is the right move.",
              },
              {
                speaker: "Leo",
                jp: "なるほど！エレベーターみたいに、お客様を上げて、自分たちを下げるんですね！",
                markup:
                  "なるほど！エレベーターみたいに、お{客様|きゃくさま}を{上|あ}げて、{自分|じぶん}たちを{下|さ}げるんですね！",
                en: "I see! Just like an elevator—sending the client up and lowering our own team!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "その通り！……よし、レオ君、自信を持って堂々と迎えたまえ！はは、ちょっと古いドラマっぽかったかな？",
                markup:
                  "その{通|とお}り！……よし、レオ{君|くん}、{自信|じしん}を{持|も}って{堂々|どうどう}と{迎|むか}えたまえ！はは、ちょっと{古|ふる}いドラマっぽかったかな？",
                en: "Exactly! …Alright, Leo, greet her boldly with confidence! Haha, did that sound a bit like an old TV drama?",
              },
            ],
            punchline: "Leo's nerves instantly vanished—and his mental elevator clicked into gear.",
          },
          {
            type: "scene",
            title: "Greeting Ms. Hayashi Like a Pro",
            location: "Conference Room 4B · 9:30 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "林様、本日はお忙しい中お越しいただき、誠にありがとうございます。高橋はただいま参りますので、少々お待ち願えますでしょうか。",
                markup:
                  "{林様|はやしさま}、{本日|ほんじつ}はお{忙|いそが}しい{中|なか}お{越|こ}しいただき、{誠|まこと}にありがとうございます。{高橋|たかはし}はただいま{参|まい}りますので、{少々|しょうしょう}お{待|ま}ち{願|ねが}えますでしょうか。",
                en: "Ms. Hayashi, thank you very much for coming today despite your busy schedule. Takahashi will be right here, so could you kindly wait just a moment?",
              },
              {
                speaker: "Ms. Hayashi",
                jp: "ご丁寧にありがとうございます。こちらこそ、お時間をいただきありがとうございます。",
                markup:
                  "ご{丁寧|ていねい}にありがとうございます。こちらこそ、お{時間|じかん}をいただきありがとうございます。",
                en: "Thank you for your courtesy. On the contrary, thank you for making time for us.",
              },
              {
                speaker: "Leo",
                jp: "恐れ入りますが、本日の資料をお配りいたしますので、よろしければ先にご確認願えますでしょうか。",
                markup:
                  "{恐|おそ}れ{入|い}りますが、{本日|ほんじつ}の{資料|しりょう}をお{配|くば}りいたしますので、よろしければ{先|さき}にご{確認|かくにん}{願|ねが}えますでしょうか。",
                en: "Excuse me, I will humbly distribute today's materials, so if you don't mind, could you kindly look them over first?",
              },
            ],
            punchline:
              "When Buchō Takahashi walked in thirty seconds later, Ms. Hayashi smiled and praised Leo's flawless welcome.",
          },
          {
            type: "pitfall",
            title: "Never Use 尊敬語 or Honorific Titles for Your Own Boss to an External Client!",
            wrong: {
              jp: "（お客様へ）高橋部長はただいま会議室にいらっしゃいます。",
              markup:
                "（お{客様|きゃくさま}へ）{高橋部長|たかはしぶちょう}はただいま{会議室|かいぎしつ}にいらっしゃいます。",
              literal: "Elevating your own boss to an outsider flips the ウチ/ソト elevator upside down!",
            },
            right: {
              jp: "（お客様へ）高橋はただいま会議室におります。",
              markup: "（お{客様|きゃくさま}へ）{高橋|たかはし}はただいま{会議室|かいぎしつ}におります。",
              en: "(To a client) Takahashi is currently in the conference room.",
            },
            explanation:
              "When speaking to an outsider (ソト), everyone in your company—even the president—is ウチ (in-group). Drop their title and use humble verbs (おります, 参ります, 申しております)!",
          },
          {
            type: "pitfall",
            title: "Never Use 〜たまえ Upward Toward a Superior or Peer!",
            wrong: {
              jp: "部長、こちらの資料を確認したまえ。",
              markup: "{部長|ぶちょう}、こちらの{資料|しりょう}を{確認|かくにん}したまえ。",
              literal: "たまえ is a top-down command from a superior—using it to a boss is a hilarious disaster!",
            },
            right: {
              jp: "部長、こちらの資料をご確認いただけますでしょうか。",
              markup: "{部長|ぶちょう}、こちらの{資料|しりょう}をご{確認|かくにん}いただけますでしょうか。",
              en: "Manager, could you kindly review these materials?",
            },
            explanation:
              "Recognize V(ます-stem) + たまえ as a dignified downward command in stories and N2 listening—never aim it upward!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "敬語",
        reading: "けいご",
        meaning: "honorific language (丁寧語・尊敬語・謙譲語)",
        note: "The three pillars of social precision",
      },
      {
        word: "ウチとソト",
        reading: "うちとそと",
        meaning: "in-group vs. out-group (dynamic social boundary)",
        note: "Shifts depending on who you're speaking to!",
      },
      {
        word: "お〜願う／ご〜願う",
        reading: "お〜ねがう／ご〜ねがう",
        meaning: "to kindly request ~ (formal)",
        note: "お待ち願えますか / ご確認願います",
      },
      {
        word: "〜たまえ",
        reading: "〜たまえ",
        meaning: "please do ~ (dignified top-down command)",
        note: "V(ます-stem) + たまえ; superior to junior",
      },
      {
        word: "社外",
        reading: "しゃがい",
        meaning: "outside the company / external",
        note: "Contrast with 社内 (inside the company)",
      },
      {
        word: "席を外す",
        reading: "せきをはずす",
        meaning: "to step away from one's desk",
        note: "ただいま席を外しております",
      },
      { word: "署名", reading: "しょめい", meaning: "signature (handwritten)", note: "ご署名願えますでしょうか" },
      { word: "堂々と", reading: "どうどうと", meaning: "confidently / boldly / with poise", note: "堂々と発表する" },
      { word: "誠に", reading: "まことに", meaning: "truly / sincerely (formal)", note: "誠にありがとうございます" },
    ],
    miniChecks: [
      {
        id: "n2-l113-q1",
        prompt:
          "An external client calls asking for Manager Sato. Which response follows the ウチ/ソト Elevator Model?",
        choices: [
          "佐藤部長はただいまお出かけになっていらっしゃいます。",
          "佐藤はただいま外出しております。",
          "佐藤さんは今いませんよ。",
          "佐藤部長は外出たまえ。",
        ],
        answerIndex: 1,
        explanation:
          "To an external client (ソト), your manager is ウチ: drop the title (佐藤) and use humble おります.",
      },
      {
        id: "n2-l113-q2",
        prompt: "Complete the polite formal request: 「恐れ入りますが、少々お（　　）願えますでしょうか。」",
        choices: ["待って", "待ち", "待つ", "待った"],
        answerIndex: 1,
        explanation: "お〜願う attaches to the verb's ます-stem: お待ち願えますでしょうか ('Could you kindly wait?').",
      },
      {
        id: "n2-l113-q3",
        prompt: "Who would naturally say 「君の率直な意見を聞かせたまえ」?",
        choices: [
          "A new intern speaking to the company president",
          "A senior professor or executive speaking to a younger student/subordinate",
          "A store clerk greeting a customer",
          "A train conductor making a station announcement",
        ],
        answerIndex: 1,
        explanation:
          "V(ます-stem) + たまえ is a dignified, slightly old-fashioned downward command from a superior to a junior.",
      },
      {
        id: "n2-l113-q4",
        prompt: "Which pillar of keigo lowers YOUR OWN action to show respect toward the recipient?",
        choices: ["丁寧語 (Teineigo)", "尊敬語 (Sonkeigo)", "謙譲語 (Kenjōgo)", "タメ口 (Tameguchi)"],
        answerIndex: 2,
        explanation: "謙譲語 (humble language) lowers your own or your in-group's action to elevate the recipient.",
      },
    ],
    takeaway:
      "Keigo isn't about sounding fancy—it's the Elevator Model: map ウチ vs. ソト relative to your listener, elevate ソト with 尊敬語, lower ウチ with 謙譲語, make crisp official requests with お〜願う / ご〜願う, and recognize dignified downward 〜たまえ.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review N2 business & keigo vocabulary",
        reason: "Reinforce 社外, 社内, 署名, 席を外す, and 誠に.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect formal keigo request sentences",
        reason: "See how お〜願う and humble predicates structure real business Japanese.",
      },
    ],
  },

  "respectful-humble-baito-keigo": {
    slug: "respectful-humble-baito-keigo",
    hook: {
      setting:
        "Tuesday afternoon · Rehearsing client greetings in the office lounge while Mika plays a picky VIP guest",
      text: "Now that you own the Elevator Model, it's time to master the **actual buttons inside the elevator**! In one hilarious rehearsal with Mika, Leo catches himself nearly serving 'the coffee-sama' (**`コーヒーのほうになります`** — classic part-time-job **baito-keigo**!) and accidentally praising his own email with **double keigo** (**`二重敬語`**). Today you'll lock in Japan's core irregular respectful & humble verb pairs (**`いらっしゃる / 伺う`**, **`おっしゃる / 申す`**, **`ご覧になる / 拝見する`**), the two productive templates (**`お〜になる`** and **`お〜する`**), and how to dodge the funniest keigo blunders in Tokyo!",
    },
    sections: [
      {
        id: "core-irregular-pairs",
        heading: "1. The Essential Irregular Keigo Pairs (Memorize Once, Use Forever!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "About ten everyday verbs don't wait for templates—they have **VIP irregular respectful (`尊敬語`) and humble (`謙譲語`) twins** that you will hear in every single Japanese office, hotel, and N2 listening exam! Learn them as **paired elevator buttons**:",
              "• **行く / 来る / いる** (go / come / be): UP = **`いらっしゃる / お越しになる`** · DOWN = **`参る` (`まいる`) / `伺う` (`うかがう`, visit) / `おる`**\n• **言う** (say): UP = **`おっしゃる`** · DOWN = **`申す` (`もうす`) / `申し上げる`**\n• **見る** (see/read): UP = **`ご覧になる` (`ごらんになる`)** · DOWN = **`拝見する` (`はいけんする`)**\n• **食べる / 飲む** (eat/drink): UP = **`召し上がる` (`めしあがる`)** · DOWN = **`いただく`**\n• **する** (do): UP = **`なさる`** · DOWN = **`いたす`**\n• **知っている** (know): UP = **`ご存じだ` (`ごぞんじだ`)** · DOWN = **`存じる` (`ぞんじる`) / `存じ上げている`**",
              "Notice one huge relief: once you master those six core pairs, **almost every other verb in Japanese** follows two super-predictable templates right below!",
            ],
          },
          {
            type: "examples",
            title: "Core Irregular Pairs in Everyday Business",
            items: [
              {
                jp: "先ほどお送りしたメールは、もうご覧になりましたか。",
                markup: "{先|さき}ほどお{送|おく}りしたメールは、もうご{覧|らん}になりましたか。",
                en: "Have you already looked over the email I sent a little while ago?",
                literal: "Earlier humbly-sent email, already respectfully-saw-question?",
              },
              {
                jp: "はい、ただいま拝見いたしました。明日、御社へ伺います。",
                markup:
                  "はい、ただいま{拝見|はいけん}いたしました。{明日|あした}、{御社|おんしゃ}へ{伺|うかが}います。",
                en: "Yes, I just humbly reviewed it. Tomorrow, I will visit your company.",
                literal: "Yes, right-now humbly-viewed-did. Tomorrow, your-company-to humbly-visit.",
              },
            ],
          },
        ],
      },
      {
        id: "productive-keigo-templates",
        heading: "2. The Two Magic Templates: お〜になる (UP), お〜する (DOWN) & 〜ていただく",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "For any regular verb that doesn't have an irregular twin (like `待つ`, `読む`, `持つ`, `送る`, `帰る`), simply drop its **`ます`-stem** into one of two clean templates:",
              "• **Respectful UP: `お + V(ます-stem) + になる`** (or for two-kanji `する`-verbs: **`ご + N + になる / なさる`**): **`お読みになる`** ('respectfully read'), **`お帰りになる`** ('respectfully head home'), **`ご到着になる`** ('respectfully arrive'). (Bonus: you can also use the passive form `読まれる / 行かれる` as lighter, everyday 尊敬語!)\n• **Humble DOWN: `お + V(ます-stem) + する / いたす`** (or **`ご + N + する / いたす`**): **`お持ちします`** ('I will humbly carry it for you!'), **`ご案内いたします`** ('I will humbly guide you'), **`ご連絡いたします`** ('I will contact you'). Remember: only use `お〜する` when your action **connects to or benefits the other person** (never say `昨日ラーメンをお食べしました`—eating ramen alone doesn't serve anyone!).\n• **Grateful Receiving: `〜ていただく`** (humble twin of `〜てもらう`): **`ご確認いただきありがとうございます`** ('Thank you for kindly checking it!'), **`教えていただけますか`** ('Could you kindly teach/tell me?').",
            ],
          },
          {
            type: "examples",
            title: "Productive Templates in Action",
            items: [
              {
                jp: "お荷物が重そうですね。よろしければ私がお持ちいたします。",
                markup: "お{荷物|にもつ}が{重|おも}そうですね。よろしければ{私|わたし}がお{持|も}ちいたします。",
                en: "Your luggage looks heavy. If you don't mind, I will gladly carry it for you.",
                literal: "Luggage heavy-seems. If-good I humbly-carry-do.",
              },
              {
                jp: "お忙しいところお時間をいただき、心より感謝申し上げます。",
                markup:
                  "お{忙|いそが}しいところお{時間|じかん}をいただき、{心|こころ}より{感謝|かんしゃ}{申|もう}し{上|あ}げます。",
                en: "Thank you from the bottom of my heart for kindly giving us your time while you are so busy.",
                literal: "Busy time-at time humbly-receiving, heart-from gratitude humbly-offer.",
              },
            ],
          },
        ],
      },
      {
        id: "double-keigo-and-baito-keigo",
        heading: "3. Dodging Classic Blunders: 二重敬語 (Double Keigo) & Baito-Keigo",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Even native Japanese speakers trip over two hilarious modern keigo pitfalls—and JLPT N2 LOVES testing whether you can spot them!",
              "1. **二重敬語 (`にじゅうけいご` — Double Keigo)**: stacking TWO honorifics of the exact same type onto ONE verb! Since **`ご覧になる`** is ALREADY respectful, saying `ご覧になられる` doubles up `尊敬語 + 尊敬語`! Likewise, `おっしゃられる` (wrong! → **`おっしゃる`**), `お帰りになられる` (wrong! → **`お帰りになる`**), and `拝見させていただく` (clunky! → **`拝見する / 拝見いたします`**). One clean elevator button per verb is always sleeker and more accurate!\n2. **バイト敬語 (`Baito-Keigo` — Part-Time-Job Manual Japanese)**: quirky habits heard in cafés and shops that sound unnatural in formal business:\n  • **`こちらコーヒーになります`** ('This *becomes* coffee' — wait, did it transform from a frog?! Proper Japanese: **`こちらコーヒーでございます`**!).\n  • **`一万円からお預かりします`** ('Receiving *from* 10,000 yen' — proper: **`一万円お預かりいたします`**!).\n  • **`よろしかったでしょうか`** (past tense for something happening right now — proper: **`よろしいでしょうか`**!).",
            ],
          },
          {
            type: "examples",
            title: "Fixing Double Keigo & Baito-Keigo Cleanly",
            items: [
              {
                jp: "× 部長がおっしゃられました → ○ 部長がおっしゃいました。",
                markup: "× {部長|ぶちょう}がおっしゃられました → ○ {部長|ぶちょう}がおっしゃいました。",
                en: "Wrong: double-keigo osshara-remashita → Right: Manager said (osshaimashita).",
                literal: "One respectful verb (おっしゃる) is already complete!",
              },
              {
                jp: "× こちら資料のほうになります → ○ こちらが本日の資料でございます。",
                markup:
                  "× こちら{資料|しりょう}のほうになります → ○ こちらが{本日|ほんじつ}の{資料|しりょう}でございます。",
                en: "Wrong: baito-keigo 'becomes the materials' → Right: Here are today's materials.",
                literal: "Use でございます instead of のほうになります!",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Why Less Is More in Real Keigo",
            body: "Over-stacking keigo (二重敬語) doesn't sound 'extra polite'—it sounds tangled and nervous. One crisp, accurate 尊敬語 or 謙譲語 button per verb always sounds calmer, smarter, and more genuinely respectful!",
          },
        ],
      },
      {
        id: "vip-rehearsal-scene",
        heading: "4. Story Time: Mika Plays a Picky VIP Client",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Grab a front-row seat in the office lounge as Mika puts on oversized sunglasses to play 'VIP Client Ms. Aoyama' while Leo practices his irregular verbs, templates, and anti-baito-keigo reflexes!",
              "Watch how quickly Leo catches and corrects every classic slip in real time: first he nearly serves **`コーヒーのほうになります`** (baito-keigo!) before upgrading to sleek **`こちらコーヒーでございます`**; next he catches himself stacking **`ご覧になられましたか`** (double keigo!) and trims it cleanly to **`ご覧になりましたか`**; and finally he nails humble **`拝見いたしました`** and **`お持ちいたします`** without breaking a sweat. Practice these exact swaps out loud once or twice and your keigo will sound cleaner than half the interns in Tokyo!",
              "Before Mika puts on her oversized VIP sunglasses, lock in two extra workplace habits that separate solid N2 keigo from shaky textbook guesswork. First, notice the super-useful **passive respectful shortcut** (`V(passive)`)! Even when you blank on an irregular verb mid-sentence, turning any regular verb into its passive form (`行かれる`, `読まれる`, `話される`, `参加される`) creates instant, clean, lighter **`尊敬語`**—which is why real Japanese professionals use **`課長はもう帰られましたか`** ('Has the section chief already gone home?') and **`何時に到着されますか`** ('What time will you arrive?') every single day!",
              "Second, watch the classic spoken vs. written company pair that trips up even advanced learners: when speaking face-to-face or on the phone, refer to the client's company as **`御社`** (`おんしゃ`) and your own as **`弊社`** (`へいしゃ`); when writing an email, cover letter, or proposal, switch `御社` to **`貴社`** (`きしゃ`)! Meanwhile, keep the one-button rule tattooed on your brain: never stack `お〜になる` + `られる` (`お帰りになられる` → **`お帰りになる`**) or `おっしゃる` + `られる` (`おっしゃられる` → **`おっしゃる`**). Clean, single-layer keigo always sounds calm, confident, and genuinely respectful!",
              "Now step into the office lounge and watch Leo survive Mika's toughest VIP client rehearsal—catching baito-keigo and double keigo live on the spot!",
              "One last quick drill before the curtain rises: whenever you hear a Japanese clerk or coworker say **`よろしかったでしょうか`** ('Was that okay?'), **`こちらお会計になります`** ('This becomes your bill'), or **`お名前を頂戴できますでしょうか`**, smile quietly to yourself—you now recognize modern baito-keigo instantly, AND you know the crisp, timeless business alternatives (**`よろしいでしょうか`**, **`お会計でございます`**, **`お名前をお伺いできますでしょうか`**). Mastering those small distinctions is what makes N2 keigo feel effortless, dignified, and genuinely enjoyable in real Tokyo offices, hotels, and client meetings—so you can walk into any room, hand over a fresh cup of coffee, and sound completely composed from your very first greeting right through the final handshake, parting words, and graceful farewell bow!",
            ],
          },
          {
            type: "scene",
            title: "Serving Coffee Without Transforming It",
            location: "Office Lounge · Tuesday 3:15 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "青山様、お待たせいたしました。こちら、ホットコーヒーのほうになります……あ、しまった！バイト敬語だ！",
                markup:
                  "{青山様|あおやまさま}、お{待|ま}たせいたしました。こちら、ホットコーヒーのほうになります……あ、しまった！バイト{敬語|けいご}だ！",
                en: "Ms. Aoyama, thank you for waiting. Here is… 'becomes hot coffee'—oh, shoot! That's baito-keigo!",
              },
              {
                speaker: "Mika",
                jp: "ぶーっ！コーヒーは何から変身したんですか〜？ほら、もう一回！",
                markup: "ぶーっ！コーヒーは{何|なに}から{変身|へんしん}したんですか〜？ほら、もう{一回|いっかい}！",
                en: "Bzzzt! What did the coffee transform from?! Come on, one more try!",
              },
              {
                speaker: "Leo",
                jp: "失礼いたしました。こちら、ホットコーヒーでございます。どうぞお召し上がりください。",
                markup:
                  "{失礼|しつれい}いたしました。こちら、ホットコーヒーでございます。どうぞお{召|め}し{上|あ}がりください。",
                en: "Excuse me. Here is your hot coffee. Please enjoy it.",
              },
              {
                speaker: "Mika",
                jp: "おっ、満点！じゃあ次！私が送ったデザイン案、見てくれた？",
                markup:
                  "おっ、{満点|まんてん}！じゃあ{次|つぎ}！{私|わたし}が{送|おく}ったデザイン{案|あん}、{見|み}てくれた？",
                en: "Ooh, full marks! Okay next! Did you check the design draft I sent?",
              },
            ],
            punchline: "Mika sipped her imaginary VIP coffee with maximum theatrical flair.",
          },
          {
            type: "scene",
            title: "Trimming Double Keigo on the Spot",
            location: "Office Lounge · 3:25 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "はい、先ほど拝見いたしました！あ、青山様も弊社の見積書はもうご覧になられましたか……じゃなくて、ご覧になりましたか？",
                markup:
                  "はい、{先|さき}ほど{拝見|はいけん}いたしました！あ、{青山様|あおやまさま}も{弊社|へいしゃ}の{見積書|みつもりしょ}はもうご{覧|らん}になられましたか……じゃなくて、ご{覧|らん}になりましたか？",
                en: "Yes, I humbly reviewed it earlier! Oh, Ms. Aoyama, have you also already 'double-keigo looked'—I mean, looked over our company's estimate?",
              },
              {
                speaker: "Mika",
                jp: "ナイスリカバリー！二重敬語を自分で気づいて直せたね！じゃあ最後、明日うちの会社に来る時間は何時？",
                markup:
                  "ナイスリカバリー！{二重敬語|にじゅうけいご}を{自分|じぶん}で{気|き}づいて{直|なお}せたね！じゃあ{最後|さいご}、{明日|あした}うちの{会社|かいしゃ}に{来|く}る{時間|じかん}は{何時|なんじ}？",
                en: "Nice recovery! You caught and fixed your own double keigo! Okay last one—what time are you coming to our company tomorrow?",
              },
              {
                speaker: "Leo",
                jp: "明日は午後二時に御社へ伺います。最新のサンプルもお持ちいたしますので、どうぞよろしくお願いいたします！",
                markup:
                  "{明日|あした}は{午後二時|ごごにじ}に{御社|おんしゃ}へ{伺|うかが}います。{最新|さいしん}のサンプルもお{持|も}ちいたしますので、どうぞよろしくお願いいたします！",
                en: "Tomorrow I will humbly visit your company at 2:00 p.m. I will also bring our latest samples, so thank you very much in advance!",
              },
            ],
            punchline:
              "Mika took off her VIP sunglasses and awarded Leo an official 'Zero Baito-Keigo' certificate drawn on a sticky note.",
          },
          {
            type: "pitfall",
            title: "Never Use 拝見する ('Humbly View') for Someone Else's Action!",
            wrong: {
              jp: "部長、こちらの企画書をぜひ拝見してください。",
              markup: "{部長|ぶちょう}、こちらの{企画書|きかくしょ}をぜひ{拝見|はいけん}してください。",
              literal: "拝見する is HUMBLE (for YOUR own looking)—aiming it at your boss lowers them!",
            },
            right: {
              jp: "部長、こちらの企画書をぜひご覧ください。",
              markup: "{部長|ぶちょう}、こちらの{企画書|きかくしょ}をぜひご{覧|らん}ください。",
              en: "Manager, please kindly look over this proposal.",
            },
            explanation:
              "Keep the pair locked: YOU view → 拝見する (DOWN). CLIENT/BOSS views → ご覧になる / ご覧ください (UP)!",
          },
          {
            type: "pitfall",
            title: "Don't Use お〜する for Personal Actions That Don't Involve the Listener!",
            wrong: {
              jp: "私は毎朝七時にお起きします。",
              markup: "{私|わたし}は{毎朝七時|まいあさしちじ}にお{起|お}きします。",
              literal: "Waking up at 7:00 doesn't act on or benefit the listener, so お〜する doesn't apply!",
            },
            right: {
              jp: "私は毎朝七時に起きております。",
              markup: "{私|わたし}は{毎朝七時|まいあさしちじ}に{起|お}きております。",
              en: "I wake up at seven every morning.",
            },
            explanation:
              "お〜する is humble language for actions directed toward someone (お持ちする, お送りする, ご案内する). For personal routines, use polite 丁寧語 (起きます / 起きております).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "いらっしゃる",
        reading: "いらっしゃる",
        meaning: "to go / come / be (尊敬語 — UP!)",
        note: "Humble twins: 参る・伺う・おる",
      },
      {
        word: "伺う",
        reading: "うかがう",
        meaning: "to visit / ask / hear (謙譲語 — DOWN!)",
        note: "御社へ伺います / お話を伺う",
      },
      {
        word: "おっしゃる",
        reading: "おっしゃる",
        meaning: "to say (尊敬語 — UP!)",
        note: "Humble twin: 申す / 申し上げる",
      },
      {
        word: "ご覧になる",
        reading: "ごらんになる",
        meaning: "to see / look at (尊敬語 — UP!)",
        note: "Humble twin: 拝見する",
      },
      {
        word: "拝見する",
        reading: "はいけんする",
        meaning: "to humbly view / read (謙譲語 — DOWN!)",
        note: "メールを拝見いたしました",
      },
      {
        word: "召し上がる",
        reading: "めしあがる",
        meaning: "to eat / drink (尊敬語 — UP!)",
        note: "Humble twin: いただく",
      },
      {
        word: "二重敬語",
        reading: "にじゅうけいご",
        meaning: "double keigo (stacking two same-type honorifics)",
        note: "Avoid ご覧になられる, おっしゃられる",
      },
      {
        word: "弊社／御社",
        reading: "へいしゃ／おんしゃ",
        meaning: "our company (humble) / your company (spoken polite)",
        note: "Written 'your company' = 貴社 (きしゃ)",
      },
      {
        word: "見積書",
        reading: "みつもりしょ",
        meaning: "price estimate / quotation document",
        note: "Business staple",
      },
    ],
    miniChecks: [
      {
        id: "n2-l114-q1",
        prompt: "Which sentence correctly avoids 二重敬語 (double keigo)?",
        choices: [
          "社長がおっしゃられました。",
          "社長がご覧になられました。",
          "社長がそうおっしゃいました。",
          "社長がお帰りになられました。",
        ],
        answerIndex: 2,
        explanation: "おっしゃる is already complete 尊敬語—adding られる creates double keigo!",
      },
      {
        id: "n2-l114-q2",
        prompt: "A client hands you a brochure. How do you politely say 'I will look it over carefully'?",
        choices: [
          "詳しくご覧になります。",
          "詳しく拝見いたします。",
          "詳しくおっしゃいます。",
          "詳しく召し上がります。",
        ],
        answerIndex: 1,
        explanation: "Lowering YOUR own viewing of a client's document uses humble 拝見いたします.",
      },
      {
        id: "n2-l114-q3",
        prompt: "How do you fix the baito-keigo 「こちらお水になります」 into proper polite Japanese?",
        choices: [
          "こちらお水でございます。",
          "こちらお水をおっしゃいます。",
          "こちらお水をご覧になります。",
          "こちらお水からになります。",
        ],
        answerIndex: 0,
        explanation: "Use でございます ('Here is your water') rather than になります ('becomes water').",
      },
      {
        id: "n2-l114-q4",
        prompt: "Choose the natural humble offer: 「出口まで私が（　　）。」",
        choices: ["ご案内いたします", "ご覧になります", "おっしゃいます", "召し上がります"],
        answerIndex: 0,
        explanation:
          "ご + [漢語名詞] + いたします (ご案内いたします = 'I will humbly guide you') is the textbook humble template!",
      },
    ],
    takeaway:
      "Master Japan's core irregular keigo pairs (いらっしゃる/伺う, おっしゃる/申す, ご覧になる/拝見する, 召し上がる/いただく), apply お〜になる (UP) and お〜する (DOWN) cleanly, and keep your keigo sleek by dodging double keigo and baito-keigo.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 respectful & humble verb pairs",
        reason: "Fast recall of UP vs. DOWN verb pairs makes business listening effortless.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Analyze keigo templates in business sentences",
        reason: "Inspect お〜になる, お〜する, and 〜ていただく in full context.",
      },
    ],
  },

  "cushion-words-business-emails": {
    slug: "cushion-words-business-emails",
    hook: {
      setting:
        "Wednesday afternoon · Drafting a tricky schedule-refusal email to a client with Mika leaning over Leo's shoulder",
      text: "A client just asked if Leo's team can move a launch deadline up by ten days—which is physically impossible without cloning three engineers! In English, you might write 'Sorry, we can't do that.' In Japanese business, a blunt `できません` lands like a brick—so Mika hands Leo two velvet tools: **cushion phrases (`クッション言葉`)** like **`恐れ入りますが`** and **`大変恐縮ですが`**, plus the diplomatic N2 refusal **`〜かねる`** (**`対応いたしかねます`** — 'we are unable to accommodate'). Then she warns him about its sneaky negative twin **`〜かねない`** ('might very well cause a bad outcome!' — **`品質が落ちかねない`**). Smooth emails + two of JLPT N2's most tested grammar points in one sharp lesson!",
    },
    sections: [
      {
        id: "cushion-words-and-email-anatomy",
        heading: "1. Velvet Bumpers (クッション言葉) & Japanese Business Email Anatomy",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Think of **`クッション言葉`** (cushion words) as **velvet bumpers** placed right *before* a request, question, or refusal so your message never feels abrupt or pushy! Memorize these five all-stars and you can handle 95% of Japanese workplace emails:",
              "• **`恐れ入りますが`** (`おそれいりますが`) — 'I'm terribly sorry to trouble you, but…' (the #1 all-purpose cushion!)\n• **`お手数をおかけしますが / お手数ですが`** (`おてすうですが`) — 'Sorry for the trouble, but…' (when asking someone to do a small task, like replying or attaching a file)\n• **`申し訳ございませんが`** (`もうしわけございませんが`) — 'I'm very sorry, but…' (before a refusal or apology)\n• **`差し支えなければ`** (`さしつかえなければ`) — 'If you don't mind / if it's not inconvenient…' (before asking a personal or sensitive question)\n• **`あいにくですが`** — 'Unfortunately…' (before delivering disappointing news, like being booked or out of stock)",
              "And notice the **clean 4-part anatomy of every Japanese business email**: (1) **Recipient header** (`株式会社〇〇 〇〇様`), (2) **Standard opener** (`いつも大変お世話になっております。〇〇社のレオです。`), (3) **Cushioned main message**, and (4) **Closing** (`引き続きどうぞよろしくお願いいたします。`). Once you see that template, writing formal Japanese emails takes two minutes flat!",
            ],
          },
          {
            type: "examples",
            title: "Softening Requests & Refusals With Cushion Words",
            items: [
              {
                jp: "お手数ですが、今週の金曜日までにご返信いただけますでしょうか。",
                markup:
                  "お{手数|てすう}ですが、{今週|こんしゅう}の{金曜日|きんようび}までにご{返信|へんしん}いただけますでしょうか。",
                en: "Sorry for the trouble, yet could you kindly reply by this Friday?",
                literal: "Trouble-is-but, this-week Friday-by honorific-reply can-receive-wonder?",
              },
              {
                jp: "差し支えなければ、ご都合のよい日程をいくつかお教えいただけますか。",
                markup:
                  "{差|さ}し{支|つか}えなければ、ご{都合|つごう}のよい{日程|にってい}をいくつかお{教|おし}えいただけますか。",
                en: "If it's not inconvenient, could you share a few dates that work well for you?",
                literal: "No-hindrance-if, convenient dates several humbly-tell-receive-can?",
              },
            ],
          },
        ],
      },
      {
        id: "kaneru-diplomatic-no",
        heading: "2. The Diplomatic 'Unable To': V(ます-stem) + かねる",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you need to say **'I'm afraid I cannot / it is difficult for us to…'** politely in business Japanese without sounding cold or stubborn, snap **`かねる`** (polite: **`かねます`**) directly onto a verb's **`ます`-stem**! **`かねる`** literally expresses *'even though I'd like to help, circumstances make it hard/impossible to do so.'*",
              "You will hear four superstar **`かねる`** phrases across every Japanese office, hotel, and customer-service desk:\n• **`いたしかねます`** (from `いたす`, humble 'do'): 'I'm afraid we cannot accommodate that' (`ご要望にはお応えいたしかねます`).\n• **`分かりかねます`** ('I'm afraid I cannot say / I don't have that information').\n• **`判断しかねます`** ('I'm unable to make a judgment on my own').\n• **`受け付けかねます`** ('We are unable to accept [returns/applications after the deadline]').",
              "Notice one super-important rule: **`〜かねる`** is for **psychological, social, or policy-based inability**—NEVER for physical impossibility like 'I can't swim' (`泳ぎかねます` is bizarre!) or 'I can't lift this box!'",
            ],
          },
          {
            type: "examples",
            title: "Polite Refusals With 〜かねる",
            items: [
              {
                jp: "申し訳ございませんが、期限を過ぎた変更はお受けいたしかねます。",
                markup:
                  "{申|もう}し{訳|わけ}ございませんが、{期限|きげん}を{過|す}ぎた{変更|へんこう}はお{受|う}けいたしかねます。",
                en: "We are very sorry, yet we are unable to accept changes past the deadline.",
                literal: "Apology-not-exists-but, deadline-passed changes humbly-accept-cannot.",
              },
              {
                jp: "担当者以外には詳細が分かりかねますので、折り返しご連絡いたします。",
                markup:
                  "{担当者以外|たんとうしゃいがい}には{詳細|しょうさい}が{分|わ}かりかねますので、{折|お}り{返|かえ}しご{連絡|れんらく}いたします。",
                en: "Since anyone other than the person in charge cannot say the details, we will contact you back shortly.",
                literal: "Person-in-charge-other-to details understand-cannot-so, return-contact humbly-do.",
              },
            ],
          },
        ],
      },
      {
        id: "kanenai-risk-warning",
        heading: "3. Watch Out for Its Sneaky Twin: V(ます-stem) + かねない ('Might Very Well…!')",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Flip **`かねる`** into negative **`かねない`**, and its meaning makes a **dramatic JLPT N2 plot twist**! **`V(ます-stem) + かねない`** does NOT mean 'can do'—it means **'there is a real danger that [something BAD] might very well happen!'**",
              "Picture warning a teammate about rushing a release (`無理に急ぐと、大きなミスにつながりかねない` — 'If we rush unreasonably, it could very well lead to a huge mistake!'), or warning a friend about driving exhausted (`眠いまま運転すると、事故を起こしかねない` — 'Driving while sleepy could very well cause an accident!').",
              "Remember the ironclad N2 rule for **`〜かねない`**: it is **STRICTLY for undesirable, risky, or worrying outcomes**—NEVER for happy possibilities like 'You might very well win the lottery!' (`宝くじに当たりかねない` sounds like winning the lottery is a disaster!).",
            ],
          },
          {
            type: "examples",
            title: "Warning of Real Risks With 〜かねない",
            items: [
              {
                jp: "確認を省いて進めると、後で大きなトラブルになりかねません。",
                markup:
                  "{確認|かくにん}を{省|はぶ}いて{進|すす}めると、{後|あと}で{大|おお}きなトラブルになりかねません。",
                en: "If we skip verification and move forward, it could very well turn into a major problem later.",
                literal: "Confirmation omitting proceed-if, later big trouble become-might-dangerously.",
              },
              {
                jp: "そんな無茶なスケジュールでは、チームの信頼を失いかねない。",
                markup: "そんな{無茶|むちゃ}なスケジュールでは、チームの{信頼|しんらい}を{失|うしな}いかねない。",
                en: "With such an unreasonable schedule, we could very well lose the team's trust.",
                literal: "Such reckless schedule-with, team's trust lose-might-dangerously.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "かねる vs. かねない in One Glance",
            body: "Vます-stem + かねる = polite refusal / inability ('I'm afraid I cannot...': 分かりかねます, いたしかねます). Vます-stem + かねない = warning of a BAD possibility ('might very well cause...': 事故を起こしかねない, 信頼を失いかねない)!",
          },
        ],
      },
      {
        id: "client-email-scene",
        heading: "4. Story Time: Turning a Blunt 'No' Into a Five-Star Client Email",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Lean over Leo's laptop with Mika as they rewrite a panic-inducing 'impossible!' reply into a calm, velvet-smooth Japanese business email—using **`クッション言葉`**, **`いたしかねます`**, and **`かねない`** right where they shine brightest!",
              "Notice how thoughtfully both halves of today's grammar work together in real workplace communication: Leo first uses **`品質が落ちかねない`** and **`誤解を招きかねない`** to explain the real risk internally to Mika, then wraps his external reply in **`いつも大変お世話になっております`**, **`誠に申し訳ございませんが`**, and **`ご対応いたしかねます`**—immediately followed by a constructive alternative date! That combination (cushion + `かねます` + constructive counter-offer) is the gold standard of Japanese business professionalism.",
              "Keep one extra real-world email habit in your toolkit as you read both scenes below: notice how Japanese business writers almost always follow a **`〜かねます`** refusal with an **alternative or next step** (`十日間の前倒しはいたしかねますが、三日前の先行公開であれば対応可能です` — 'We are unable to accommodate a ten-day advance, however we can accommodate a three-day-early preview'). Refusing politely without closing the door is the secret to keeping clients smiling even when the answer is no. And remember the crystal-clear split on JLPT N2: **`かねる`** = polite refusal/inability; **`かねない`** = serious warning that something undesirable might very well happen! Watch Leo and Mika put that exact strategy into action right below, transforming a stressful client request into a smooth, win-win reply in minutes without losing a single ounce of warmth, clarity, diplomacy, or lasting professional trust across the entire client project and future collaboration!",
            ],
          },
          {
            type: "scene",
            title: "Rewriting the 'No Way!' Draft",
            location: "Leo's Desk · Wednesday 2:40 p.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "ミカさん、見てよ！青葉デザインから『公開日を十日早められませんか』ってメールが来たんだ。そんなの無理に急いだら、バグが出て品質が落ちかねないよ！",
                markup:
                  "ミカさん、{見|み}てよ！{青葉|あおば}デザインから『{公開日|こうかいび}を{十日|とおか}{早|はや}められませんか』ってメールが{来|き}たんだ。そんなの{無理|むり}に{急|いそ}いだら、バグが{出|で}て{品質|ひんしつ}が{落|お}ちかねないよ！",
                en: "Mika, look! We got an email from Aoba Design asking 'Can we move the launch date up by ten days?' If we rush that recklessly, bugs could appear and quality might very well drop!",
              },
              {
                speaker: "Mika",
                jp: "うわ、それは大変！でも『無理です、できません』ってそのまま書いたら、冷たい印象を与えて誤解を招きかねないよ。クッション言葉と『かねます』を使おう！",
                markup:
                  "うわ、それは{大変|たいへん}！でも『{無理|むり}です、できません』ってそのまま{書|か}いたら、{冷|つめ}たい{印象|いんしょう}を{与|あた}えて{誤解|ごかい}を{招|まね}きかねないよ。クッション{言葉|ことば}と『かねます』を{使|つか}おう！",
                en: "Whoa, that's tough! Still, if you write 'Impossible, we can't' flatly, it could very well give a cold impression and invite misunderstanding. Let's use cushion words and kanemasu!",
              },
              {
                speaker: "Leo",
                jp: "なるほど！まず『いつも大変お世話になっております』で始めて、『誠に申し訳ございませんが、十日間の前倒しにはご対応いたしかねます』って書けばいいんだね！",
                markup:
                  "なるほど！まず『いつも{大変|たいへん}お{世話|せわ}になっております』で{始|はじ}めて、『{誠|まこと}に{申|もう}し{訳|わけ}ございませんが、{十日間|とおかかん}の{前倒|まえだお}しにはご{対応|たいおう}いたしかねます』って{書|か}けばいいんだね！",
                en: "Got it! Start with 'Thank you always for your continued support,' and write 'We are terribly sorry, yet we are unable to accommodate a ten-day advance!'",
              },
            ],
            punchline: "Leo also added a constructive counter-offer: moving the preview demo up by three days instead.",
          },
          {
            type: "scene",
            title: "The Velvet-Smooth Reply",
            location: "Leo's Desk · 3:05 p.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "おおっ、すごくきれい！最後に『お手数をおかけしますが、三日前の先行公開案についてご検討いただけますでしょうか』って添えたら完璧だよ！",
                markup:
                  "おおっ、すごくきれい！{最後|さいご}に『お{手数|てすう}をおかけしますが、{三日前|みっかまえ}の{先行公開案|せんこうこうかいあん}についてご{検討|けんとう}いただけますでしょうか』って{添|そ}えたら{完璧|かんぺき}だよ！",
                en: "Whoa, super polished! If you add 'Sorry for the trouble, yet could you kindly consider our three-days-early preview plan?' at the end, it's flawless!",
              },
              {
                speaker: "Leo",
                jp: "よし、送信！……あっ、十分で林様から返信が来た！『丁寧なご提案ありがとうございます。ぜひそちらで進めてください』だって！",
                markup:
                  "よし、{送信|そうしん}！……あっ、{十分|じゅっぷん}で{林様|はやしさま}から{返信|へんしん}が{来|き}た！『{丁寧|ていねい}なご{提案|ていあん}ありがとうございます。ぜひそちらで{進|すす}めてください』だって！",
                en: "Alright, send! …Oh, Ms. Hayashi replied in ten minutes! She says, 'Thank you for the thoughtful proposal. Please go ahead with that plan!'",
              },
              {
                speaker: "Mika",
                jp: "やったね！やっぱりクッション言葉と『いたしかねます』のコンボは最強だね！",
                markup:
                  "やったね！やっぱりクッション{言葉|ことば}と『いたしかねます』のコンボは{最強|さいきょう}だね！",
                en: "Awesome! The cushion-word plus itashikanemasu combo really is unbeatable!",
              },
            ],
            punchline: "Both the launch quality and the client relationship survived without a single scratch.",
          },
          {
            type: "pitfall",
            title: "Never Use 〜かねない for Happy, Desirable Possibilities!",
            wrong: {
              jp: "たくさん練習したから、明日の試合は優勝しかねない！",
              markup: "たくさん{練習|れんしゅう}したから、{明日|あした}の{試合|しあい}は{優勝|ゆうしょう}しかねない！",
              literal: "かねない ONLY warns of undesirable or risky possibilities—not happy victories!",
            },
            right: {
              jp: "たくさん練習したから、明日の試合は優勝するかもしれない！",
              markup:
                "たくさん{練習|れんしゅう}したから、{明日|あした}の{試合|しあい}は{優勝|ゆうしょう}するかもしれない！",
              en: "Because we practiced so much, we might win tomorrow's match!",
            },
            explanation:
              "Reserve V(ます-stem) + かねない strictly for worrying, negative risks (事故を起こしかねない, 誤解を招きかねない, 信頼を失いかねない).",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜かねる for Pure Physical Inability!",
            wrong: {
              jp: "この荷物は重すぎて、私には持ち上げかねます。",
              markup: "この{荷物|にもつ}は{重|おも}すぎて、{私|わたし}には{持|も}ち{上|あ}げかねます。",
              literal: "Physical weight uses 持ち上げられません, not polite policy refusal かねます.",
            },
            right: {
              jp: "この荷物は重すぎて、私には持ち上げられません。",
              markup: "この{荷物|にもつ}は{重|おも}すぎて、{私|わたし}には{持|も}ち{上|あ}げられません。",
              en: "This package is too heavy, so I can't lift it.",
            },
            explanation:
              "〜かねる expresses polite, social, or policy-based inability to accommodate a request (お受けいたしかねます, 判断しかねます, 分かりかねます).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "クッション言葉",
        reading: "くっしょんことば",
        meaning: "cushion phrases (polite buffers before requests/refusals)",
        note: "恐れ入りますが, お手数ですが, 差し支えなければ",
      },
      {
        word: "〜かねる",
        reading: "〜かねる",
        meaning: "to be unable to ~ / find it difficult to ~ (polite refusal)",
        note: "V(ます-stem) + かねます; いたしかねます",
      },
      {
        word: "〜かねない",
        reading: "〜かねない",
        meaning: "might very well ~ (undesirable risk warning!)",
        note: "V(ます-stem) + かねない; 信頼を失いかねない",
      },
      {
        word: "恐れ入りますが",
        reading: "おそれいりますが",
        meaning: "I'm terribly sorry to trouble you, but...",
        note: "#1 versatile Japanese business cushion",
      },
      {
        word: "お手数ですが",
        reading: "おてすうですが",
        meaning: "sorry for the trouble, but...",
        note: "Used when asking someone to take an action",
      },
      {
        word: "差し支えなければ",
        reading: "さしつかえなければ",
        meaning: "if you don't mind / if it's not inconvenient",
        note: "Used before sensitive or personal questions",
      },
      { word: "前倒し", reading: "まえだおし", meaning: "moving a schedule/deadline earlier", note: "十日間の前倒し" },
      {
        word: "誤解を招く",
        reading: "ごかいをまねく",
        meaning: "to invite misunderstanding",
        note: "Classic partner of かねない!",
      },
      { word: "省く", reading: "はぶく", meaning: "to omit / skip / cut down", note: "確認を省く = skip verification" },
    ],
    miniChecks: [
      {
        id: "n2-l115-q1",
        prompt: "Choose the diplomatic business refusal: 「あいにくですが、その条件には賛成（　　）。」",
        choices: ["いたしかねます", "いたしかねません", "いたしたまえ", "いたしっぱなしです"],
        answerIndex: 0,
        explanation: "Polite refusal / inability uses V(ます-stem) + かねます (賛成いたしかねます).",
      },
      {
        id: "n2-l115-q2",
        prompt:
          "Fill the blank to warn of a serious risk: 「パスワードを簡単なものにしておくと、不正アクセスを許し（　　）。」",
        choices: ["かねる", "かねない", "がちだ", "向けだ"],
        answerIndex: 1,
        explanation: "Warning that something dangerous might very well happen uses V(ます-stem) + かねない.",
      },
      {
        id: "n2-l115-q3",
        prompt: "Which cushion phrase best precedes asking someone's age or personal preference?",
        choices: ["差し支えなければ", "前倒しですが", "いたしかねますが", "かねないですが"],
        answerIndex: 0,
        explanation:
          "差し支えなければ ('if you don't mind / if it's not inconvenient') gently cushions personal questions.",
      },
      {
        id: "n2-l115-q4",
        prompt: "Which sentence uses 〜かねない INCORRECTLY?",
        choices: [
          "寝不足で運転すると、大事故を起こしかねない。",
          "このままだと、約束の時間に遅れかねない。",
          "毎日練習すれば、プロになりかねない！",
          "不用意な一言が大きな誤解を生みかねない。",
        ],
        answerIndex: 2,
        explanation: "Becoming a pro is a positive dream—never pair 〜かねない with desirable outcomes!",
      },
    ],
    takeaway:
      "Write smooth, respected Japanese business emails by leading with クッション言葉 (恐れ入りますが・お手数ですが・差し支えなければ), declining diplomatically with 〜かねる (いたしかねます・分かりかねます), and warning of genuine risks with 〜かねない.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 business email & cushion phrases",
        reason: "Lock in 恐れ入りますが, お手数ですが, 前倒し, and 誤解を招く.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Compare かねる vs. かねない in context",
        reason: "Reinforce how one negative flip shifts polite refusal into risk warning.",
      },
    ],
  },

  "classic-negatives-zaru-o-enai": {
    slug: "classic-negatives-zaru-o-enai",
    hook: {
      setting: "Thursday morning · Reading a formal building elevator-repair notice and an urgent project memo",
      text: "You don't need to study medieval poetry to meet **classical Japanese**—it's hiding right inside your office building's elevator notice! Leo reads the printed sign: 'Due to an **unforeseen** equipment failure (**`思わぬ故障`**), we **have no choice but to** halt the elevator (**`停止せざるを得ない`**); we **must** prioritize passenger safety (**`優先せねばならない`**), so residents **have no option left other than** taking the stairs (**`階段を使うよりほかない`**)!' Unlocking classical negative **`ぬ`** immediately unlocks four of JLPT N2's most dignified, high-frequency formal patterns!",
    },
    sections: [
      {
        id: "classical-nu-and-nebanaranai",
        heading: "1. Classical Negative 〜ぬ and Formal Duty 〜ねばならない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In modern Japanese, negative verbs end in **`〜ない`**. In classical Japanese—which survives everywhere in modern signs, proverbs, essays, and N2 reading passages—that exact same negative ending is **`〜ぬ`** (or spoken contraction **`〜ん`**)! Simply attach **`ぬ`** right where **`ない`** goes (with ONE tiny irregular twist: **`する`** becomes **`せぬ`**!):",
              "• **Everyday surviving `〜ぬ` expressions**: **`思わぬ`** ('unexpected / unforeseen' — `思わぬトラブル`), **`知らぬ間に`** ('without noticing / before one knew it'), **`見知らぬ人`** ('a total stranger'), **`言わぬが花`** ('some things are better left unsaid').\n• **Formal Duty: `V(ない-stem) + ねばならない`** (`する` → **`せねばならない`**): the **dignified, formal/written twin of `〜なければならない`** ('must / have a serious duty to…')! **`環境を守るため、すぐに行動せねばならない`** ('To protect the environment, we must act immediately'), **`責任を持って対応せねばならない`** ('We must respond responsibly'). You'll see **`ねばならない`** in speeches, editorials, and serious resolutions—never for mundane errands like 'I gotta buy milk!'",
            ],
          },
          {
            type: "examples",
            title: "Classical 〜ぬ & Dignified Duty 〜ねばならない",
            items: [
              {
                jp: "旅行先で思わぬハプニングが起きたが、かえって忘れられない思い出になった。",
                markup:
                  "{旅行先|りょこうさき}で{思|おも}わぬハプニングが{起|お}きたが、かえって{忘|わす}れられない{思|おも}い{出|で}になった。",
                en: "An unexpected twist happened on my trip, yet it turned into an even more unforgettable memory.",
                literal:
                  "Travel-destination-at unthought-of happening occurred-but, on-the-contrary unforgettable memory became.",
              },
              {
                jp: "このようなミスを二度と起こさぬよう、確認体制を見直さねばならない。",
                markup:
                  "このようなミスを{二度|にど}と{起|お}こさぬよう、{確認体制|かくにんたいせい}を{見直|みなお}さねばならない。",
                en: "So as never to cause such a mistake again, we must revise our verification system.",
                literal: "This-kind mistake twice cause-not-so-that, verification-system revise-must.",
              },
            ],
          },
        ],
      },
      {
        id: "zaru-o-enai-no-choice",
        heading: "2. 'Having No Choice But To' (Reluctant Necessity): 〜ざるを得ない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Meet one of the single most iconic grammar patterns on JLPT N2: **`V(ない-stem) + ざるを得ない`** (`ざるをえない` — with **`する`** turning into **`せざるを得ない`**!) Literally built from classical negative `ざる` + 'cannot get away with not doing,' it means **'even though I really don't want to, circumstances leave me NO CHOICE but to…!'**",
              "Think of painful, reluctant decisions forced by reality: **`台風が近づいているので、屋外イベントは中止せざるを得ない`** ('Because a typhoon is approaching, we have no choice but to cancel the outdoor event'), **`予算が足りないため、計画を縮小せざるを得なかった`** ('Because the budget fell short, we had no choice but to scale back the plan'), **`証拠を見せられては、間違いを認めざるを得ない`** ('When shown the evidence, I have no choice but to admit my mistake'). Notice how **`ざるを得ない`** ALWAYS carries **reluctance or external pressure**—never use it for something you're excited to do!",
            ],
          },
          {
            type: "examples",
            title: "Reluctant Decisions With 〜ざるを得ない",
            items: [
              {
                jp: "急な体調不良のため、楽しみにしていた出張を辞退せざるを得なかった。",
                markup:
                  "{急|きゅう}な{体調不良|たいちょうふりょう}のため、{楽|たの}しみにしていた{出張|しゅっちょう}を{辞退|じたい}せざるを{得|え}なかった。",
                en: "Due to sudden poor health, I had no choice but to decline the business trip I had been looking forward to.",
                literal: "Sudden poor-health due-to, looked-forward-to business-trip decline-no-choice-had.",
              },
              {
                jp: "ここまで証拠が揃っては、彼の主張を認めざるを得ない。",
                markup:
                  "ここまで{証拠|しょうこ}が{揃|そろ}っては、{彼|かれ}の{主張|しゅちょう}を{認|みと}めざるを{得|え}ない。",
                en: "With this much evidence lined up, we have no choice but to acknowledge his claim.",
                literal: "This-far evidence assembled-when, his claim admit-no-choice-have.",
              },
            ],
          },
        ],
      },
      {
        id: "yorihokanai-last-resort",
        heading: "3. 'No Other Option Left Than': V(dictionary) + よりほかない",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Standing right beside `ざるを得ない` is its crisp last-resort partner: **`V(dictionary) + よりほか（は）ない / ほか（は）ない`** ('there is literally no other way left than to… / all we can do now is…')!",
              "**`終電を逃してしまったので、タクシーで帰るよりほかない`** ('Since I missed the last train, there's no option left other than taking a taxi'), **`データが消えてしまった以上、最初から作り直すほかない`** ('Now that the data is gone, all we can do is rebuild it from scratch'). Notice the clean structural difference: **`ざるを得ない`** takes the **`ない`-stem (`せざるを得ない`)** and sounds formal/written, while **`よりほかない / ほかない`** snaps straight onto the **dictionary form (`作り直すよりほかない`)** and works across both essays and resigned everyday speech!",
            ],
          },
          {
            type: "examples",
            title: "Last-Resort Acceptance With 〜よりほかない",
            items: [
              {
                jp: "誰も答えを知らないのだから、自分たちで調べるよりほかない。",
                markup: "{誰|だれ}も{答|こた}えを{知|し}らないのだから、{自分|じぶん}たちで{調|しら}べるよりほかない。",
                en: "Since nobody knows the answer, we have no choice left other than investigating it ourselves.",
                literal: "Nobody answer knows-not-because, ourselves-by investigate-than-other-not.",
              },
              {
                jp: "一度決まったことなのだから、受け入れて前に進むほかない。",
                markup:
                  "{一度|いちど}{決|き}まったことなのだから、{受|う}け{入|い}れて{前|まえ}に{進|すす}むほかない。",
                en: "Since it's already been decided, all we can do is accept it and move forward.",
                literal: "Once decided-thing-is-because, accepting forward advance-other-not.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Don't Trip on する! The Classical せ-Stem Rule",
            body: "Before ぬ, ねばならない, and ざるを得ない, the irregular verb する uses its classical せ-stem: せぬ, せねばならない, せざるを得ない (NEVER しざるを得ない or しないざるを得ない!).",
          },
        ],
      },
      {
        id: "elevator-repair-scene",
        heading: "4. Story Time: The Seven-Flight Stair Climb & The Urgent Memo",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Climb seven flights of office stairs with Leo and Sato-san after an unforeseen elevator breakdown—watching **`思わぬ`**, **`せねばならない`**, **`せざるを得ない`**, and **`よりほかない`** turn a formal building notice and a project crisis into instant N2 mastery!",
              "Listen closely to how each classical echo earns its exact weight across both scenes: the building notice uses crisp **`思わぬ故障`** ('unforeseen malfunction') and **`停止せざるを得ない`** ('have no choice but to halt'); Leo groans with resigned **`歩いて上るよりほかない`** ('all we can do is walk up!'); and Buchō Takahashi rallies the team with dignified **`原因を徹底的に調査せねばならない`** ('we must thoroughly investigate the root cause!'). Notice that one tiny stem—**`する → せ`**—powers **`せぬ`**, **`せねばならない`**, and **`せざるを得ない`** all at once; lock that in and you've cleared one of the highest-yield grammar hubs in JLPT N2!",
              "Before you start climbing seven flights of stairs alongside Leo and Sato-san, tuck away two more super-useful classical-negative expressions you'll spot across Japanese newspapers, signs, and novels right alongside **`思わぬ`**: **`知らぬ間に`** ('before one knew it / without realizing it' — `知らぬ間に雨が止んでいた`) and **`予期せぬ`** ('unanticipated / unexpected' — `予期せぬエラー`). Also notice how **`〜ざるを得ない`** and **`〜よりほかない`** differ slightly in tone: **`〜ざるを得ない`** highlights **external pressure or social duty forcing your hand reluctantly** (`予算の都合で中止せざるを得ない`), whereas **`〜よりほかない`** highlights **having run out of every alternative** (`ここまで来たら信じるよりほかない` — 'Having come this far, all we can do is believe!').",
              "Put all four classical echoes together and formal building notices, urgent memos, and newspaper editorials suddenly read like crystal-clear modern prose! Even better, notice how classical negative **`〜ぬ`** also survives inside everyday proverbs and polite business expressions (`見知らぬ土地` — 'an unfamiliar place', `言わぬが花` — 'silence is golden', `ご迷惑をおかけせぬよう` — 'so as not to cause any inconvenience'). Once you recognize that **`ぬ`** is simply formal **`ない`** wearing a timeless kimono—and that **`する`** always turns into **`せ`** right before `ぬ`, `ねばならない`, and `ざるを得ない`—you can read official signs, executive memos, and JLPT N2 passages without blinking. Now lace up your sneakers, catch your breath, and climb all seven flights with Leo and Sato-san as they tackle both an out-of-order elevator and a surprise server glitch before lunch—seeing every single classical obligation pattern shine in real Tokyo workplace action from the lobby notice straight to the seventh-floor meeting table and afternoon release!",
            ],
          },
          {
            type: "scene",
            title: "The Out-of-Order Elevator Sign",
            location: "Office Lobby · Thursday 8:50 a.m.",
            lines: [
              {
                speaker: "Leo",
                jp: "えっ、エレベーターの前に張り紙があるよ！『思わぬ設備故障のため、安全確保を最優先せねばならず、点検完了まで運転を停止せざるを得なくなりました』だって！",
                markup:
                  "えっ、エレベーターの{前|まえ}に{張|は}り{紙|がみ}があるよ！『{思|おも}わぬ{設備故障|せつびこしょう}のため、{安全確保|あんぜんかくほ}を{最優先|さいゆうせん}せねばならず、{点検完了|てんけんかんりょう}まで{運転|うんてん}を{停止|ていし}せざるを{得|え}なくなりました』だって！",
                en: "Whoa, there's a notice in front of the elevator! It says, 'Due to an unforeseen equipment failure, we must prioritize safety above all and have no choice but to halt operation until inspection is complete!'",
              },
              {
                speaker: "Sato-san",
                jp: "うわあ、七階まで階段かあ……！でも始業まであと十分だから、気合を入れて歩いて上るよりほかないね！",
                markup:
                  "うわあ、{七階|ななかい}まで{階段|かいだん}かあ……！でも{始業|しぎょう}まであと{十分|じゅっぷん}だから、{気合|きあい}を{入|い}れて{歩|ある}いて{上|のぼ}るよりほかないね！",
                en: "Ugh, stairs all the way to the seventh floor…! Still, it's ten minutes till work starts, so all we can do is fire ourselves up and walk up!",
              },
              {
                speaker: "Leo",
                jp: "はあ、はあ……運動不足を解消するいい機会だと認めざるを得ませんね……！",
                markup:
                  "はあ、はあ……{運動不足|うんどうぶそく}を{解消|かいしょう}するいい{機会|きかい}だと{認|みと}めざるを{得|え}ませんね……！",
                en: "Huff, puff… I have no choice but to admit it's a great chance to fix my lack of exercise…!",
              },
            ],
            punchline: "Both arrived on the 7th floor red-faced—and 100% awake without a single drop of coffee.",
          },
          {
            type: "scene",
            title: "Handling an Unforeseen Server Glitch",
            location: "7th Floor Meeting Table · 9:15 a.m.",
            lines: [
              {
                speaker: "Buchō Takahashi",
                jp: "みんな、急で申し訳ないが、昨夜テストサーバーに思わぬ不具合が見つかった。今日の公開は一度延期せざるを得ない。",
                markup:
                  "みんな、{急|きゅう}で{申|もう}し{訳|わけ}ないが、{昨夜|さくや}テストサーバーに{思|おも}わぬ{不具合|ふぐあい}が{見|み}つかった。{今日|きょう}の{公開|こうかい}は{一度|いちど}{延期|えんき}せざるを{得|え}ない。",
                en: "Everyone, I'm sorry for the sudden news, yet an unforeseen glitch was found on the test server last night. We have no choice but to postpone today's launch for now.",
              },
              {
                speaker: "Sato-san",
                jp: "承知しました。お客様に迷惑をかけぬよう、午前中に原因を徹底的に調査せねばなりませんね。",
                markup:
                  "{承知|しょうち}しました。お{客様|きゃくさま}に{迷惑|めいわく}をかけぬよう、{午前中|ごぜんちゅう}に{原因|げんいん}を{徹底的|てっていてき}に{調査|ちょうさ}せねばなりませんね。",
                en: "Understood. So as not to inconvenience our clients, we must thoroughly investigate the cause this morning.",
              },
              {
                speaker: "Leo",
                jp: "はい！今は焦らず、一つずつ確実につぶしていくよりほかないですね。僕もすぐ確認に入ります！",
                markup:
                  "はい！{今|いま}は{焦|あせ}らず、{一|ひと}つずつ{確実|かくじつ}につぶしていくよりほかないですね。{僕|ぼく}もすぐ{確認|かくにん}に{入|はい}ります！",
                en: "Yes! Right now, all we can do is stay calm and knock out each issue reliably one by one. I'll jump into checking right away too!",
              },
            ],
            punchline:
              "By 11:30 a.m. the glitch was squashed—and the elevator dinged back to life right in time for lunch.",
          },
          {
            type: "pitfall",
            title: "Never Write しざるを得ない — Always Use せざるを得ない for する-Verbs!",
            wrong: {
              jp: "台風のため、試合を中止しざるを得ない。",
              markup: "{台風|たいふう}のため、{試合|しあい}を{中止|ちゅうし}しざるを{得|え}ない。",
              literal: "する takes its classical せ-stem before ざるを得ない!",
            },
            right: {
              jp: "台風のため、試合を中止せざるを得ない。",
              markup: "{台風|たいふう}のため、{試合|しあい}を{中止|ちゅうし}せざるを{得|え}ない。",
              en: "Due to the typhoon, we have no choice but to cancel the match.",
            },
            explanation:
              "Every する-verb turns into せざるを得ない (中止せざるを得ない, 延期せざるを得ない, 変更せざるを得ない). This is one of the #1 most tested conjugations on JLPT N2!",
          },
          {
            type: "pitfall",
            title: "Don't Use 〜ざるを得ない for Happy, Voluntary Choices!",
            wrong: {
              jp: "大好きなケーキがあるから、食べざるを得ない！",
              markup: "{大好|だいす}きなケーキがあるから、{食|た}べざるを{得|え}ない！",
              literal: "ざるを得ない expresses reluctant necessity forced by circumstances, not eager craving.",
            },
            right: {
              jp: "大好きなケーキがあるから、食べずにはいられない！",
              markup: "{大好|だいす}きなケーキがあるから、{食|た}べずにはいられない！",
              en: "Because my favorite cake is right here, I can't help eating it!",
            },
            explanation:
              "Save 〜ざるを得ない for reluctant, unavoidable obligations (中止せざるを得ない, 認めざるを得ない). For irresistible urges, use 〜ずにはいられない!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "〜ぬ",
        reading: "〜ぬ",
        meaning: "not ~ (classical/formal negative ending)",
        note: "思わぬ, 知らぬ間に, 見知らぬ人; する → せぬ",
      },
      {
        word: "〜ねばならない",
        reading: "〜ねばならない",
        meaning: "must ~ / have a serious duty to ~ (formal)",
        note: "行動せねばならない, 見直さねばならない",
      },
      {
        word: "〜ざるを得ない",
        reading: "〜ざるをえない",
        meaning: "have no choice but to ~ (reluctant necessity)",
        note: "V(ない-stem) + ざるを得ない; する → せざるを得ない",
      },
      {
        word: "〜よりほかない",
        reading: "〜よりほかない",
        meaning: "have no option left other than ~",
        note: "V(dict) + よりほかない / ほかない",
      },
      { word: "思わぬ", reading: "おもわぬ", meaning: "unexpected / unforeseen", note: "思わぬ故障, 思わぬハプニング" },
      { word: "不具合", reading: "ふぐあい", meaning: "glitch / malfunction / defect", note: "システムの不具合" },
      {
        word: "辞退する",
        reading: "じたいする",
        meaning: "to decline / turn down (an offer/invitation)",
        note: "出張を辞退する",
      },
      { word: "徹底的に", reading: "てっていてきに", meaning: "thoroughly / exhaustively", note: "徹底的に調査する" },
      {
        word: "承知しました",
        reading: "しょうちしました",
        meaning: "understood / certainly (formal business)",
        note: "Politer workplace twin of 分かりました",
      },
    ],
    miniChecks: [
      {
        id: "n2-l116-q1",
        prompt: "Choose the correct conjugation for する: 「予算削減のため、計画を（　　）。」",
        choices: ["変更しざるを得ない", "変更せざるを得ない", "変更するざるを得ない", "変更しないざるを得ない"],
        answerIndex: 1,
        explanation: "する-verbs always take the classical せ-stem before ざるを得ない: 変更せざるを得ない!",
      },
      {
        id: "n2-l116-q2",
        prompt: "Fill the blank: 「終電もバスも終わったのだから、朝まで駅前のカフェで（　　）。」",
        choices: ["待つよりほかない", "待ったよりほかない", "待たよりほかない", "待てよりほかない"],
        answerIndex: 0,
        explanation: "〜よりほかない attaches directly to the verb's dictionary form: 待つよりほかない.",
      },
      {
        id: "n2-l116-q3",
        prompt: "What does 「思わぬ結果になった」 mean?",
        choices: [
          "It turned into the exact result I expected.",
          "It turned into an unexpected / unforeseen result.",
          "It had no result at all.",
          "It was a result I refused to accept.",
        ],
        answerIndex: 1,
        explanation: "思わぬ (classical negative of 思う) means 'unforeseen / unexpected.'",
      },
      {
        id: "n2-l116-q4",
        prompt: "Complete the formal duty statement: 「未来の子どもたちのために、今こそ行動（　　）。」",
        choices: ["せねばならない", "しねばならない", "するねばならない", "してねばならない"],
        answerIndex: 0,
        explanation: "Just like ざるを得ない, する turns into せ before ねばならない: 行動せねばならない!",
      },
    ],
    takeaway:
      "Classical negative 〜ぬ lives right inside modern N2 Japanese: recognize 思わぬ and 知らぬ間に, state dignified duty with 〜ねばならない, express reluctant necessity with 〜ざるを得ない (remembering する → せ!), and accept last resorts with V(dict) + よりほかない.",
    practiceTools: [
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Drill N2 formal notice & business vocabulary",
        reason: "Reinforce 思わぬ, 不具合, 辞退する, 徹底的に, and 承知しました.",
      },
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Analyze classical negative stems in N2 prose",
        reason: "Spot ぬ, ねばならない, and ざるを得ない immediately in formal notices and essays.",
      },
    ],
  },
};
