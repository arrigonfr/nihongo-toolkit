/**
 * JLPT N1 — Grand Finale (Lessons 209–210)
 *
 * 209. reading-essays-fiction-n1  — Left-to-right parsing, omitted subjects & rhetorical voice shifts (である vs. です/ます)
 * 210. last-pour-kissaten-kohaku  — Series Finale: Thinking in Japanese, full-register fluency & closing the Kichijōji arc
 */

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "reading-essays-fiction-n1": {
    slug: "reading-essays-fiction-n1",
    hook: {
      setting:
        "A sunlit bench in Inokashira Park; Leo opens an unadapted Japanese paperback essay collection with zero furigana",
      text: "You have conquered 208 lessons of grammar, kanji, keigo, and nuance. Yet the moment you open a real Japanese newspaper editorial or paperback novel, an eighty-character sentence packed with nested clauses can still make your eyes cross. Today, sitting under the trees in Inokashira Park, Leo learns the **structural X-ray method** for reading long native Japanese smoothly from left to right—tracking invisible subjects, decoding `である` vs. `です・ます` voice shifts, and reading essays and fiction without ever translating backward.",
    },
    sections: [
      {
        id: "n1-209-left-to-right",
        heading: "1. Left-to-Right Parsing of Deeply Nested Clauses",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every English speaker learning Japanese eventually hits the **backward-translation wall**. You read a long Japanese sentence, reach the final verb sixty characters later, and then jump back to the beginning to rearrange it into English word order. That works for ten-character N5 sentences; on an eighty-character N1 editorial, it wrecks your reading speed and drains your working memory.",
              "The native secret is **chunking left-to-right by structural anchors**. Instead of waiting for the final verb, lock in each clause the moment you pass its **topic (`は`)**, **subject (`が`)**, or **modifier noun**! Picture this classic N1-length sentence: `昨年秋に開業したばかりの小さな独立系書店が、地域住民の協力を得て開催した読書会は、予想を上回る盛況ぶりを見せた。` Don't translate backward—read it like a movie camera zooming in: **(1)** A small indie bookstore that just opened last autumn → **(2)** held a reading club with local residents' help → **(3)** and that reading club showed a bigger turnout than expected!",
              "Your eyes only need to hunt for **two structural signposts**: first, **the main topic `は`** (usually sitting *outside* the inner relative clauses), and second, **the verb or adjective right before a noun** (which tells you 'everything before this noun is just a descriptive label for it'). Once you treat nested relative clauses as single labeled boxes, even a hundred-character sentence unfolds cleanly from left to right.",
            ],
          },
          {
            type: "examples",
            title: "X-raying long N1 sentences from left to right",
            items: [
              {
                jp: "長年この町で親しまれてきた老舗の喫茶店が、世代交代を経て新たな常連客を集めている。",
                markup:
                  "{長年|ながねん}この{町|まち}で{親|した}しまれてきた{老舗|しにせ}の{喫茶店|きっさてん}が、{世代交代|せだいこうたい}を{経|へ}て{新|あら}たな{常連客|じょうれんきゃく}を{集|あつ}めている。",
                en: "A long-established coffee shop beloved in this town for years is attracting a new generation of regulars after a generational handover.",
                literal:
                  "[Beloved-for-years historic café] (subject) → passing through generational change → is gathering new regulars.",
              },
              {
                jp: "効率や速度ばかりが重視されがちな現代社会にあって、立ち止まって考える時間の価値が見直されている。",
                markup:
                  "{効率|こうりつ}や{速度|そくど}ばかりが{重視|じゅうし}されがちな{現代社会|げんだいしゃかい}にあって、{立|た}ち{止|ど}まって{考|かんが}える{時間|じかん}の{価値|かち}が{見直|みなお}されている。",
                en: "In a modern society prone to valuing nothing but efficiency and speed, the value of taking time to pause and think is being reconsidered.",
                literal:
                  "Amid [modern society apt to prize only efficiency & speed] → [the value of time to pause and think] → is being reconsidered.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "The 3-Step Structural X-Ray Method",
            body: "1. **Box the modifiers**: When a plain-form verb sits right before a noun (`親しまれてきた老舗`), treat the whole phrase as one labeled box.\n2. **Anchor on the main `は` / `が`**: That tells you *who* or *what* the sentence is actually about.\n3. **Ride the connectors forward**: Let `を経て`, `にあって`, `ものの`, and `からこそ` steer your expectations before you even reach the final verb.",
          },
        ],
      },
      {
        id: "n1-209-omitted-subjects",
        heading: "2. Tracking Invisible Subjects Across Multi-Sentence Paragraphs",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, every sentence repeats 'he', 'she', or 'it'. In Japanese essays and fiction, once a topic is introduced with **`は`**, it can govern **three, four, or five sentences in a row** without ever being named again! Learners often panic mid-paragraph and ask, 'Wait—who is doing this verb?!'",
              "Japanese actually gives you **three invisible GPS trackers** so you never lose the subject. Tracker #1 is **the `は` persistence rule**: until a new `は` appears, assume the topic hasn't changed. Tracker #2 is **giving/receiving verbs (`くれる・あげる・もらう`) and empathy verbs (`〜てくる・〜ていく`)**: `声をかけてくれた` immediately tells you *someone else* spoke to the narrator/protagonist, even with zero pronouns! Tracker #3 is **honorifics and humble forms**: `おっしゃった` always belongs to the respected person, while `申し上げた` always belongs to the speaker.",
              "Once you trust those three trackers, omitted subjects stop feeling like missing puzzle pieces and start feeling like sleek, uncluttered prose.",
            ],
          },
          {
            type: "examples",
            title: "Following invisible subjects via verb clues",
            items: [
              {
                jp: "駅で迷っていたら、見知らぬお年寄りが優しく道を教えてくれた。お礼を言うと、にっこり笑って手を振ってくれた。",
                markup:
                  "{駅|えき}で{迷|まよ}っていたら、{見知|みし}らぬお{年寄|としよ}りが{優|やさ}しく{道|みち}を{教|おし}えてくれた。お{礼|れい}を{言|い}うと、にっこり{笑|わら}って{手|て}を{振|ふ}ってくれた。",
                en: "When I was lost at the station, a kind elderly stranger showed me the way. When I thanked them, they smiled warmly and waved.",
                literal:
                  "[I] was lost → stranger kindly taught [me] → when [I] thanked → [stranger] smiled and waved to [me].",
              },
              {
                jp: "部長は資料に目を通すと、しばらく考え込んだ。やがて顔を上げ、「よくできている」とおっしゃった。",
                markup:
                  "{部長|ぶちょう}は{資料|しりょう}に{目|め}を{通|とお}すと、しばらく{考|かんが}え{込|こ}んだ。やがて{顔|かお}を{上|あ}げ、「よくできている」とおっしゃった。",
                en: "Buchō looked over the documents and thought for a moment. Eventually he raised his head and said, 'This is well done.'",
                literal:
                  "Buchō (は) looked through materials → thought → raised face → honorifically said 'well done'.",
              },
            ],
          },
          {
            type: "scene",
            title: "Paperback Reading in Inokashira Park",
            location: "Bench by Inokashira Pond, Saturday 11:00 AM",
            lines: [
              {
                speaker: "Mika",
                jp: "おっ、レオ、ついにふりがななしの文庫本を読んでるじゃん！難しくない？",
                markup:
                  "おっ、レオ、ついにふりがななしの{文庫本|ぶんこぼん}を{読|よ}んでるじゃん！{難|むずか}しくない？",
                en: "Oh, Leo, you're finally reading a paperback with no furigana! Isn't it tough?",
              },
              {
                speaker: "Leo",
                jp: "最初は一文が長くて頭が混乱したんだけど、左から塊ごとに読むコツをつかんだら急にスッと入ってくるようになったよ。",
                markup:
                  "{最初|さいしょ}は{一文|いちぶん}が{長|なが}くて{頭|あたま}が{混乱|こんらん}したんだけど、{左|ひだり}から{塊|かたまり}ごとに{読|よ}むコツをつかんだら{急|きゅう}にスッと{入|はい}ってくるようになったよ。",
                en: "At first the long sentences scrambled my brain, yet once I got the hang of reading chunk by chunk from left to right, it suddenly started flowing right in.",
              },
              {
                speaker: "Mika",
                jp: "すごい！エッセイって途中で「です・ます」と「だ・である」が切り替わったりするよね。",
                markup:
                  "すごい！エッセイって{途中|とちゅう}で「です・ます」と「だ・である」が{切|き}り{替|か}わったりするよね。",
                en: "Awesome! Essays even switch between desu/masu and da/de aru partway through sometimes, right?",
              },
              {
                speaker: "Leo",
                jp: "そうそう！読者に語りかけるときと、自分の内面をつぶやくときで声が変わるのが面白いんだよね。",
                markup:
                  "そうそう！{読者|どくしゃ}に{語|かた}りかけるときと、{自分|じぶん}の{内面|ないめん}をつぶやくときで{声|こえ}が{変|か}わるのが{面白|おもしろ}いんだよね。",
                en: "Exactly! It's so cool how the voice shifts between addressing the reader and murmuring an inner thought.",
              },
            ],
            punchline: "A paperback in Inokashira Park with zero furigana—Leo has officially left the textbook nest.",
          },
        ],
      },
      {
        id: "n1-209-voice-shifts",
        heading: "3. Rhetorical Voice Shifts (だ・である vs. です・ます) & Author Stance",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In beginner classes, you are told never to mix polite **`です・ます`** with plain **`だ・である`**. Then you open a real Japanese essay or novel and see the author do it on page one! Why? Because in native prose, **switching speech style is a deliberate camera lens**:",
              "When an essayist writes in polite `です・ます`, they are **looking directly at the reader**—warm, conversational, sharing an experience. When they suddenly drop a single sentence in plain `だ` or `〜のだ`, they are **turning inward**—delivering a raw realization, a sharp proverb, or an unvarnished truth. Conversely, an editorial written in crisp, objective `である` style establishes analytical authority, and when it uses **`〜のではないだろうか`** ('might it not be that...?') or **`〜に違いない`** ('must surely be'), it is signaling the **author's core thesis**.",
              "On the JLPT N1 reading section, learning to spot these **stance markers**—`〜べきだ`, `〜にほかならない`, `〜のではないだろうか`, `〜と言える`—lets you locate the author's main argument in seconds, even in a dense two-page passage.",
            ],
          },
          {
            type: "examples",
            title: "Spotting author stance & rhetorical voice",
            items: [
              {
                jp: "言葉を学ぶということは、単に単語を覚えることではなく、新しい世界の見方を手に入れることにほかならない。",
                markup:
                  "{言葉|ことば}を{学|まな}ぶということは、{単|たん}に{単語|たんご}を{覚|おぼ}えることではなく、{新|あたら}しい{世界|せかい}の{見方|みかた}を{手|て}に{入|い}れることにほかならない。",
                en: "Learning a language is nothing less than gaining a new way of seeing the world, rather than merely memorizing words.",
                literal:
                  "Learning language is not merely memorizing words, it is nothing other than obtaining a new worldview.",
              },
              {
                jp: "小さな違和感を放置せず言葉にしてみることこそ、深い理解への第一歩なのではないだろうか。",
                markup:
                  "{小|ちい}さな{違和感|いわかん}を{放置|ほうち}せず{言葉|ことば}にしてみることこそ、{深|ふか}い{理解|りかい}への{第一歩|だいいっぽ}なのではないだろうか。",
                en: "Might not putting small moments of curiosity into words, rather than ignoring them, be the very first step toward deep understanding?",
                literal:
                  "Putting small sense-of-difference into words without leaving it—might not that be the first step to deep understanding?",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Don't Translate Every Single Kanji Compound Before Moving On!",
            wrong: {
              jp: "知らない熟語が出るたびに辞書を引いて、一ページ読むのに一時間かかった。",
              markup:
                "{知|し}らない{熟語|じゅくご}が{出|で}るたびに{辞書|じしょ}を{引|ひ}いて、{一|いち}ページ{読|よ}むのに{一時間|いちじかん}かかった。",
              literal: "Looking up every unknown compound in the dictionary, it took an hour to read one page.",
            },
            right: {
              jp: "文脈から大意をつかみながら読み進め、繰り返し出る語だけ後で調べるようにした。",
              markup:
                "{文脈|ぶんみゃく}から{大意|たいい}をつかみながら{読|よ}み{進|すす}め、{繰|く}り{返|かえ}し{出|で}る{語|ご}だけ{後|あと}で{調|しら}べるようにした。",
              en: "I kept reading while grasping the gist from context, and only looked up words that appeared repeatedly afterward.",
            },
            explanation:
              "Real fluent reading comes from **riding the context forward**—only stop for a word if it blocks the main idea or shows up multiple times!",
          },
          {
            type: "scene",
            title: "Cracking an Editorial Together",
            location: "Inokashira Park bench, twenty minutes later",
            lines: [
              {
                speaker: "Leo",
                jp: "ほら、この社説の最後、「〜のではないだろうか」で終わってるね。ここが筆者の本当の主張だ！",
                markup:
                  "ほら、この{社説|しゃせつ}の{最後|さいご}、「〜のではないだろうか」で{終|お}わってるね。ここが{筆者|ひっしゃ}の{本当|ほんとう}の{主張|しゅちょう}だ！",
                en: "Look, the end of this editorial closes with 'might it not be that...'. That's the author's real thesis!",
              },
              {
                speaker: "Mika",
                jp: "完璧じゃん！しかも途中に出てきた知らない熟語も、漢字の意味と文脈でだいたい分かったんでしょ？",
                markup:
                  "{完璧|かんぺき}じゃん！しかも{途中|とちゅう}に{出|で}てきた{知|し}らない{熟語|じゅくご}も、{漢字|かんじ}の{意味|いみ}と{文脈|ぶんみゃく}でだいたい{分|わ}かったんでしょ？",
                en: "Spot on! Plus you pretty much figured out the unfamiliar compounds in the middle from the kanji and context, right?",
              },
              {
                speaker: "Leo",
                jp: "うん！もう辞書が手放せない状態からは卒業できた気がするよ。",
                markup:
                  "うん！もう{辞書|じしょ}が{手放|てばな}せない{状態|じょうたい}からは{卒業|そつぎょう}できた{気|き}がするよ。",
                en: "Yeah! I feel like I've finally graduated from being glued to my dictionary.",
              },
            ],
            punchline: "Graduating from the dictionary crutch—just in time for the final pour at Kissaten Kohaku.",
          },
        ],
      },
      {
        id: "n1-209-reading-playbook",
        heading: "4. Your Native Reading Playbook Beyond N1",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Reading unadapted Japanese essays, editorials, and novels is not a magic trick reserved for scholars—it is a repeatable habit built on three simple pillars. **Pillar 1**: read left-to-right in labeled chunks, boxing relative clauses around their nouns instead of translating backward. **Pillar 2**: trust Japanese's invisible subject trackers (`は` persistence, giving/receiving verbs, and honorifics) rather than panicking over missing pronouns.",
              "**Pillar 3**: listen for the author's rhetorical voice—noticing when `です・ます` shifts inward to `だ`, and locking onto thesis markers like `〜にほかならない` and `〜のではないだろうか`. Combine those three pillars with the courage to skip an occasional unknown word and ride the context forward, and the entire library of modern Japanese literature, journalism, and culture is wide open to you.",
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Great First Native Reads After N1",
            body: "• **Essays (`エッセイ`)**: Short 2–4 page chapters with warm `です・ます` voice and everyday Tokyo life.\n• **Newspaper columns (`コラム`)**: Compact 600-character masterpieces of N1 grammar and `である` rhetoric.\n• **Short stories (`短編集`)**: Manageable arcs that let you enjoy character voice (`さ・わ・ぞ`) without fatigue.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "文庫本",
        reading: "ぶんこぼん",
        meaning: "pocket-sized Japanese paperback book",
        note: "Iconic A6 format sold in every Japanese bookstore.",
      },
      {
        word: "社説",
        reading: "しゃせつ",
        meaning: "newspaper editorial",
        note: "Goldmine of N1 grammar and である-style rhetoric.",
      },
      {
        word: "筆者",
        reading: "ひっしゃ",
        meaning: "author / writer (of an essay or article)",
        note: "Appears in almost every JLPT N1 reading question (筆者の主張).",
      },
      {
        word: "主張",
        reading: "しゅちょう",
        meaning: "main argument / thesis / assertion",
        note: "What you hunt for in essays and editorials.",
      },
      {
        word: "文脈",
        reading: "ぶんみゃく",
        meaning: "context (of a passage or conversation)",
        note: "文脈から推測する ('infer from context').",
      },
      {
        word: "大意",
        reading: "たいい",
        meaning: "general meaning / gist",
        note: "大意をつかむ ('grasp the gist').",
      },
      {
        word: "違和感",
        reading: "いわかん",
        meaning: "sense of discomfort / feeling something is off",
        note: "Super-frequent modern Japanese essay noun.",
      },
      {
        word: "手放せない",
        reading: "てばなせない",
        meaning: "cannot let go of / indispensable",
        note: "辞書が手放せない ('glued to one's dictionary').",
      },
    ],
    miniChecks: [
      {
        id: "n1-209-check-1",
        prompt: "What is the fastest way to read an 80-character Japanese sentence with nested relative clauses?",
        choices: [
          "Jump to the final verb first and translate every word backward into English",
          "Box each modifier around its noun and read forward chunk by chunk from left to right",
          "Look up every kanji compound in a dictionary before reading the second half",
          "Skip all particles and guess from the nouns alone",
        ],
        answerIndex: 1,
        explanation:
          "**Left-to-right chunking**—boxing relative clauses around their nouns and anchoring on the main `は` / `が`—keeps your reading fast and natural.",
      },
      {
        id: "n1-209-check-2",
        prompt:
          "In a paragraph with omitted subjects, what tells you immediately that someone else did the action for the speaker?",
        choices: [
          "The presence of a comma",
          "Giving/receiving verbs like 〜てくれた and honorifics like おっしゃった",
          "The length of the sentence",
          "Using katakana nouns",
        ],
        answerIndex: 1,
        explanation:
          "Japanese tracks invisible subjects through **`は` persistence**, **giving/receiving verbs (`〜てくれた`)**, and **keigo (`おっしゃった`)**.",
      },
      {
        id: "n1-209-check-3",
        prompt: "Which ending in a newspaper editorial most strongly signals the author's core thesis?",
        choices: ["〜のではないだろうか / 〜にほかならない", "〜ってば", "〜だの〜だの", "〜まくる"],
        answerIndex: 0,
        explanation:
          "**`〜のではないだろうか`** and **`〜にほかならない`** are classic N1 thesis signposts in essays and editorials.",
      },
      {
        id: "n1-209-check-4",
        prompt: "Why do Japanese essayists sometimes mix a plain だ sentence into a polite です・ます essay?",
        choices: [
          "Because they forgot which style they were using",
          "To shift inward for a raw realization, proverb, or sharp inner thought",
          "Because editors require random style mixing",
          "Only when quoting legal contracts",
        ],
        answerIndex: 1,
        explanation:
          "Switching from `です・ます` to `だ` is a deliberate **rhetorical lens shift** from addressing the reader to voicing an inner realization.",
      },
    ],
    takeaway:
      "Read unadapted Japanese without a crutch: **chunk left-to-right** around nouns and main topics, **track invisible subjects** through `は`, `くれる`, and keigo, and **spot author stance** through rhetorical voice shifts and thesis signposts.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Practice left-to-right parsing on long N1 sentences",
        reason: "Apply the 3-step structural X-ray method to real multi-clause Japanese prose.",
      },
      {
        file: "shiryo.html",
        name: "Shiryo",
        action: "Explore grammar & reading reference notes",
        reason: "Review any N1 connector instantly when you encounter it in native books.",
      },
    ],
  },

  "last-pour-kissaten-kohaku": {
    slug: "last-pour-kissaten-kohaku",
    hook: {
      setting:
        "Golden hour at Kissaten Kohaku in Kichijōji; one full year after Leo's first panicked convenience-store rice ball",
      text: "The little bell above the door of Kissaten Kohaku chimes softly. Steam curls from Kenji-san's copper kettle, jazz hums from the corner speaker, and Mochi blinks lazily from his favorite sunlit stool. One year ago—back in Lesson 1—Leo stood frozen at a convenience-store register, terrified of the single question `温めますか？` Today, he opens a native Japanese essay, reads it aloud with Mika and Kenji-san, and realizes something extraordinary: **he is no longer translating Japanese. He is living in it.** Welcome to Lesson 210—our series finale.",
    },
    sections: [
      {
        id: "n1-210-full-register",
        heading: "1. Full-Register Fluency — One Language, Every Room",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If you look back across all **210 lessons** from Zero to JLPT N1, you can see that Japanese was never a pile of disconnected grammar rules. It is **one living, breathing ecosystem of relationships and perspective**. Every single stage gave you a new room you could walk into with confidence:",
              "• **Stage 1 (Zero) & Stage 2 (N5)** unlocked the writing system, sounds, particles, and your very first survival conversations—turning convenience stores, trains, and cafés from intimidating puzzles into friendly neighborhood spaces.\n• **Stage 3 (N4) & Stage 4 (N3)** unlocked storytelling, opinions, conditionals, passive/causative perspective, and the everyday emotional nuance that turns polite strangers into real friends.\n• **Stage 5 (N2) & Stage 6 (N1)** unlocked boardroom keigo, newspapers, contracts, literary essays, classical echoes, and the subtle artistry of saying *exactly* what you mean—with warmth, precision, and humor.",
              "True fluency is not speaking in formal N1 grammar 100% of the time—in fact, using `をもって` or `ゆえに` while ordering ramen would make everyone laugh! True fluency is **effortless register switching**: chatting casually with Mika (`分かってるってば`), speaking warmly and respectfully with Kenji-san (`お陰様で`), handling Buchō Takahashi's meetings in crisp keigo (`恐れ入りますが`), and reading a literary essay in Inokashira Park without breaking a sweat.",
            ],
          },
          {
            type: "examples",
            title: "One thought, three living registers",
            items: [
              {
                jp: "ありがとう！本当に助かったよ。今度コーヒーおごるね！",
                markup: "ありがとう！{本当|ほんとう}に{助|たす}かったよ。{今度|こんど}コーヒーおごるね！",
                en: "Thanks! You really saved me. Coffee's on me next time!",
                literal: "Casual register (with Mika / close friends): warm, direct, effortless.",
              },
              {
                jp: "いつもお世話になっております。先日の件、迅速にご対応いただき誠にありがとうございました。",
                markup:
                  "いつもお{世話|せわ}になっております。{先日|せんじつ}の{件|けん}、{迅速|じんそく}にご{対応|たいおう}いただき{誠|まこと}にありがとうございました。",
                en: "Thank you as always for your continued support. We sincerely appreciate your prompt handling of the other day's matter.",
                literal: "Business keigo register (with clients / Buchō): polished, respectful, precise.",
              },
              {
                jp: "数多の試行錯誤を経て、かつて遠い異国の言葉であった日本語は、もはや私の日常の一部となった。",
                markup:
                  "{数多|あまた}の{試行錯誤|しこうさくご}を{経|へ}て、かつて{遠|とお}い{異国|いこく}の{言葉|ことば}であった{日本語|にほんご}は、もはや{私|わたし}の{日常|にちじょう}の{一部|いちぶ}となった。",
                en: "After countless rounds of trial and error, Japanese—once the language of a distant foreign land—has by now become part of my everyday life.",
                literal: "Literary N1 register (essays / reflections): rhythmic, evocative, timeless.",
              },
            ],
          },
        ],
      },
      {
        id: "n1-210-reading-aloud",
        heading: "2. The Last Pour — Reading Native Prose Aloud",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "There is one final habit that bridges the gap between 'I passed N1' and 'I think in Japanese': **reading native Japanese aloud (`音読`, `おんどく`)**. When you read silently, your eyes can gloss over pitch, rhythm, and subtle clause breaks. When you read aloud—even for five minutes a day over morning coffee—your mouth, ears, and brain lock into the **music of Japanese**.",
              "Listen to how Leo reads the closing paragraph of his favorite essay aloud at Kissaten Kohaku, weaving together the very grammar we mastered across Stages 1 through 6—`を経て`, `かつて`, `もはや`, `にほかならない`, and `というわけだ`—without a single pause to translate into English.",
            ],
          },
          {
            type: "scene",
            title: "The Last Pour at Kissaten Kohaku",
            location: "Kissaten Kohaku, Kichijōji — Sunday golden hour",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "はい、お待たせ。今日は特別に、一年前のあの日と同じブレンドを淹れたよ。",
                markup:
                  "はい、お{待|ま}たせ。{今日|きょう}は{特別|とくべつ}に、{一年前|いちねんまえ}のあの{日|ひ}と{同|おな}じブレンドを{淹|い}れたよ。",
                en: "Here you go, thanks for waiting. Today, as a special treat, I brewed the exact same blend as that day one year ago.",
              },
              {
                speaker: "Leo",
                jp: "うわあ、いい香り！かつてはメニューを読むだけで精一杯だったのに、今ではこうして健司さんと冗談まで言えるなんて……本当に感慨深いです。",
                markup:
                  "うわあ、いい{香|かお}り！かつてはメニューを{読|よ}むだけで{精一杯|せいいっぱい}だったのに、{今|いま}ではこうして{健司|けんじ}さんと{冗談|じょうだん}まで{言|い}えるなんて……{本当|ほんとう}に{感慨深|かんがいぶか}いです。",
                en: "Whoa, what an aroma! Once upon a time, just reading the menu took everything I had—and now I can trade jokes with you like this, Kenji-san... It's genuinely moving.",
              },
              {
                speaker: "Mika",
                jp: "レオ、一年前にコンビニで「温めますか？」って聞かれて固まってたのが嘘みたいだよね！",
                markup:
                  "レオ、{一年前|いちねんまえ}にコンビニで「{温|あたた}めますか？」って{聞|き}かれて{固|かた}まってたのが{嘘|うそ}みたいだよね！",
                en: "Leo, it feels unreal that a year ago you froze solid at the convenience store when they asked 'Would you like this heated up?'!",
              },
              {
                speaker: "Leo",
                jp: "あはは、あれはもう伝説だね！でも、こうして続けてこられたのは、ミカと健司さん、それにもちのおかげにほかならないよ。",
                markup:
                  "あはは、あれはもう{伝説|でんせつ}だね！でも、こうして{続|つづ}けてこられたのは、ミカと{健司|けんじ}さん、それにもちのおかげにほかならないよ。",
                en: "Haha, that's a legend by now! Still, being able to keep going all this way is thanks to nothing other than you, Kenji-san, and Mochi.",
              },
            ],
            punchline:
              "Mochi lets out one dignified meow—which everyone agrees translates to 'You're welcome, now pass the milk.'",
          },
        ],
      },
      {
        id: "n1-210-sustaining-immersion",
        heading: "3. Living in Japanese After Lesson 210",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Finishing Lesson 210 is not the end of your Japanese journey—it is the **graduation from studying Japanese to living inside it**. From here on, your best textbook is whatever you genuinely love: Japanese novels, podcasts on your commute, cooking videos, indie magazines, history documentaries, or late-night conversations with friends.",
              "Keep three simple habits alive so your Japanese never stops growing: **(1) Read for pleasure every week**—a chapter of a paperback, a newspaper column, or a manga volume without stopping for every word. **(2) Listen daily**—let natural speed, regional accents, and real laughter wash over your ears until comprehension feels automatic. **(3) Keep a tiny 'spark notebook'**—whenever a phrase makes you smile or think 'ooh, I want to say that!', jot it down and use it once that week.",
            ],
          },
          {
            type: "pitfall",
            title: "Don't Think 'I Finished N1, So I Have to Know Every Word!'",
            wrong: {
              jp: "N1まで終わったのに知らない漢字が一つあった。やっぱり自分はまだまだだ……",
              markup:
                "N1まで{終|お}わったのに{知|し}らない{漢字|かんじ}が{一|ひと}つあった。やっぱり{自分|じぶん}はまだまだだ……",
              literal:
                "Even though I finished N1 there was one kanji I didn't know. I'm still nowhere near good enough...",
            },
            right: {
              jp: "おっ、初めて見る表現だ！日本語の世界って、まだまだ奥が深くて面白いなあ。",
              markup:
                "おっ、{初|はじ}めて{見|み}る{表現|ひょうげん}だ！{日本語|にほんご}の{世界|せかい}って、まだまだ{奥|おく}が{深|ふか}くて{面白|おもしろ}いなあ。",
              en: "Ooh, an expression I've never seen before! The world of Japanese is still so deep and fascinating.",
            },
            explanation:
              "Even native Japanese speakers encounter unfamiliar kanji and idioms every week! Treat every new word after N1 as a **delightful discovery**, never a test failure.",
          },
          {
            type: "scene",
            title: "To the Next Chapter",
            location: "Outside Kissaten Kohaku, Kichijōji — twilight",
            lines: [
              {
                speaker: "Mika",
                jp: "よし、二百十レッスン完走おめでとう！これから先も、もっと面白い日本語にたくさん出会えるね。",
                markup:
                  "よし、{二百十|にひゃくじゅう}レッスン{完走|かんそう}おめでとう！これから{先|さき}も、もっと{面白|おもしろ}い{日本語|にほんご}にたくさん{出会|であ}えるね。",
                en: "Alright, huge congrats on completing all 210 lessons! From here on out, you're going to meet even more fascinating Japanese.",
              },
              {
                speaker: "Kenji-san",
                jp: "いつでもまた、コーヒーを飲みながら新しい言葉の話を聞かせてくれよ。",
                markup:
                  "いつでもまた、コーヒーを{飲|の}みながら{新|あたら}しい{言葉|ことば}の{話|はなし}を{聞|き}かせてくれよ。",
                en: "Anytime you like, come back over coffee and tell me about the new words you discover.",
              },
              {
                speaker: "Leo",
                jp: "もちろんです！……あ、その前に、コンビニでおにぎり買って帰ろうかな。今日は堂々と「温めてください！」って言えますから！",
                markup:
                  "もちろんです！……あ、その{前|まえ}に、コンビニでおにぎり{買|か}って{帰|かえ}ろうかな。{今日|きょう}は{堂々|どうどう}と「{温|あたた}めてください！」って{言|い}えますから！",
                en: "Of course! ...Oh, before that, maybe I'll stop by the convenience store for a rice ball on the way home. Today I can proudly say 'Please heat it up!'",
              },
            ],
            punchline:
              "From one panicked rice ball in Lesson 1 to 210 lessons of living Japanese—おめでとうございます！",
          },
        ],
      },
      {
        id: "n1-210-farewell",
        heading: "4. From Zero to JLPT N1 — Your Complete Journey",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Take a moment to appreciate what you have built across **210 lessons** and **6 complete stages**—from tracing your very first `あ` in Zero, through everyday N5 and N4 life, through N3 storytelling and N2 nuance, all the way to the literary, legal, and expressive heights of JLPT N1.",
              "Every tool in NihongoToolkit—Kana, Kotoba, Goi, Katsuyō, Fumitoki, Kanji, and Shiryo—remains right here whenever you want to sharpen a reading, look up a nuance, or play a quick game. Thank you for sharing this journey with Leo, Mika, Kenji-san, Buchō Takahashi, Sato-san, Daiki, and Mochi. **これからも、日本語のある毎日を思いきり楽しんでください！**",
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Series Finale Milestone: 210 / 210 Complete!",
            body: "• **Stage 1 (Zero)**: 12 / 12 · **Stage 2 (N5)**: 28 / 28 · **Stage 3 (N4)**: 34 / 34\n• **Stage 4 (N3)**: 38 / 38 · **Stage 5 (N2)**: 44 / 44 · **Stage 6 (N1)**: 54 / 54\n• **Next step**: Pick up a real Japanese book, cue up a podcast, and live in the language!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "音読",
        reading: "おんどく",
        meaning: "reading aloud",
        note: "One of the highest-impact habits for internalizing Japanese rhythm.",
      },
      {
        word: "感慨深い",
        reading: "かんがいぶかい",
        meaning: "deeply moving / filled with emotion looking back",
        note: "Perfect word for milestones and graduations.",
      },
      {
        word: "完走",
        reading: "かんそう",
        meaning: "running a race all the way to the finish",
        note: "Used both for marathons and completing long study journeys!",
      },
      {
        word: "奥が深い",
        reading: "おくがふかい",
        meaning: "profound / having endless depth",
        note: "日本語は奥が深い ('Japanese has endless depth').",
      },
      {
        word: "数多",
        reading: "あまた",
        meaning: "countless / numerous (literary)",
        note: "数多の試行錯誤を経て ('after countless rounds of trial and error').",
      },
      {
        word: "堂々と",
        reading: "どうどうと",
        meaning: "proudly / confidently / with head held high",
        note: "Great adverb for speaking Japanese with confidence.",
      },
      {
        word: "日常",
        reading: "にちじょう",
        meaning: "everyday life / daily routine",
        note: "日本語のある日常 ('everyday life with Japanese').",
      },
      {
        word: "異国",
        reading: "いこく",
        meaning: "a foreign land (literary)",
        note: "Evocative literary noun for essays and reflections.",
      },
    ],
    miniChecks: [
      {
        id: "n1-210-check-1",
        prompt: "What does true full-register fluency in Japanese mean?",
        choices: [
          "Using formal literary N1 grammar like ゆえに in every casual conversation",
          "Switching naturally between casual speech, polite です・ます, business keigo, and literary prose depending on the room",
          "Never using casual contractions like ってば with close friends",
          "Memorizing every kanji in the dictionary before reading a book",
        ],
        answerIndex: 1,
        explanation:
          "True fluency is **effortless register switching**—matching your voice naturally to the people, place, and purpose.",
      },
      {
        id: "n1-210-check-2",
        prompt: "Why is reading native Japanese aloud (音読) so effective after N1?",
        choices: [
          "It replaces the need to ever read silently",
          "It trains your mouth, ears, and brain to internalize natural rhythm, pitch, and clause breaks",
          "It only works for legal contracts",
          "It forces you to translate every sentence into English",
        ],
        answerIndex: 1,
        explanation: "**`音読`** (`reading aloud`) locks in the **living rhythm and clause flow** of natural Japanese.",
      },
      {
        id: "n1-210-check-3",
        prompt: "What does 「日本語は奥が深い」 mean?",
        choices: [
          "Japanese is impossible to learn.",
          "Japanese has endless depth and richness to explore.",
          "Japanese is only spoken in deep mountains.",
          "Japanese has very few words.",
        ],
        answerIndex: 1,
        explanation:
          "**`奥が深い`** means **'profound / having endless depth'**—a joyful way to view lifelong learning.",
      },
      {
        id: "n1-210-check-4",
        prompt: "What is the healthiest mindset when you encounter an unfamiliar word or kanji after finishing N1?",
        choices: [
          "Assume you haven't learned enough and stop reading native books",
          "Treat it as a fun discovery—even native speakers meet new words every week!",
          "Translate the entire book into English first",
          "Avoid reading anything without furigana",
        ],
        answerIndex: 1,
        explanation:
          "Lifelong curiosity turns every unfamiliar word into a **delightful discovery** rather than a test failure.",
      },
    ],
    takeaway:
      "You have completed all **210 lessons** from Zero to JLPT N1! True fluency is **living inside Japanese**—switching registers effortlessly, reading aloud for rhythm, and enjoying every new word as a lifelong discovery. **これからも、日本語のある毎日を楽しんでください！**",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Continue exploring native sentences & nuance",
        reason: "Keep sharpening your reading and structural intuition across real Japanese prose.",
      },
      {
        file: "koza.html",
        name: "Kōza",
        action: "Revisit any stage from Zero to N1 anytime",
        reason: "Use the curriculum search and stage tabs whenever you want a quick story-driven refresher.",
      },
    ],
  },
};
