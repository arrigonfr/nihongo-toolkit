// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "kana-mechanics-and-loanwords": {
    slug: "kana-mechanics-and-loanwords",
    hook: {
      setting: "8:15 a.m. · Standing in front of a chalkboard menu outside Kissaten Kohaku",
      text: "On his third morning in Kichijōji, Leo feels like a certified cryptographer. He memorized forty-six hiragana shapes on the flight over, survived his first convenience-store rice ball, and now marches up to the neighborhood café's chalkboard menu ready to read like a local. Then his confidence hits a speed bump. Half the hiragana characters have sprouted mysterious double quotation marks on their shoulders—が, ば, ぞ—while one has a tiny floating halo like an angelic balloon: ぱ. Meanwhile, right below the specials, a word in katakana looks like it is yelling through a megaphone: アイスコーヒー, チーズトースト, and something called バイト that definitely does not look like English until Mika taps him on the shoulder and says, 'Relax—it's German, and you're looking at the easiest cheat code in Japanese.'",
    },
    sections: [
      {
        id: "dakuten-and-handakuten",
        heading: "Two Tiny Dots and a Halo: Dakuten (゛) and Handakuten (゜)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is the happiest shortcut in the entire Japanese writing system: you do not need to memorize twenty-five brand-new characters for voiced consonants like g, z, d, b, and p. Instead, Japanese takes four rows you already know—K, S, T, and H—and clips two tiny diagonal strokes onto the top-right corner. Those two strokes are called dakuten (濁点, literally 'muddying marks,' though most learners affectionately call them ten-ten). Put your fingers lightly on your throat and say 'k,' then 'g.' Feel the hum on 'g'? That vocal-cord buzz is literally what dakuten turns on.",
              "Because the rule is completely mechanical, four rows unlock twenty voiced sounds in thirty seconds:\n• The K-row (か・き・く・け・こ) buzzes into the G-row (が・ぎ・ぐ・げ・ご).\n• The S-row (さ・し・す・せ・そ) buzzes into the Z-row (ざ・じ・ず・ぜ・ぞ—with じ pronounced 'ji' like 'jeans').\n• The T-row (た・ち・つ・て・と) turns into the D-row (だ・ぢ・づ・で・ど, though ぢ and づ are rare cousins of じ and ず).\n• The H-row (は・ひ・ふ・へ・ほ) shifts into the B-row (ば・び・ぶ・べ・ぼ).",
              "Wait—what about the 'p' sound in パン (bread) or パソコン (PC)? That is where the tiny floating circle called handakuten (半濁点, nicknamed maru, 'circle') enters the scene. It only ever visits the H-row, turning は・ひ・ふ・へ・ほ into the crisp, popping P-row: ぱ・ぴ・ぷ・ぺ・ぽ. Every single rule applies identically to both hiragana and katakana—カ becomes ガ, ハ becomes バ or パ—so learning the switch once doubles your reading power across both scripts.",
            ],
          },
          {
            type: "examples",
            title: "Listening for the Buzz: Unvoiced vs. Voiced Pairs",
            items: [
              {
                jp: "かぎはどこですか。",
                markup: "かぎはどこですか。",
                en: "Where is the key?",
                literal: "Key as-for, where is [question]?",
                note: "かき is 'persimmon' or 'oyster'; add dakuten to き and かぎ becomes 'key.' Two tiny dots save you from locking your door with fruit.",
              },
              {
                jp: "チーズパンをください。",
                markup: "チーズパンをください。",
                en: "Cheese bread, please.",
                literal: "Cheese-bread [object] please-give.",
                note: "Notice both marks in one order: ズ uses dakuten (ス → ズ) and パ uses handakuten (ハ → パ).",
              },
              {
                jp: "電気をつけてください。",
                markup: "{電気|でんき}をつけてください。",
                en: "Please turn on the light.",
                literal: "Electricity [object] turn-on-and please.",
                note: "てんき (天気) is 'weather'; voice the て into で and でんき (電気) becomes 'electricity.'",
              },
              {
                jp: "がんばります！",
                markup: "がんばります！",
                en: "I'll do my best!",
                literal: "Persist-will!",
                note: "Both が (か + ゛) and ば (は + ゛) appear in one of the most encouraging everyday Japanese phrases.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Why Does the H-Row Become B and P?",
            body: "If it feels strange that H turns into B and P, you are spotting a piece of living linguistic history. Centuries ago, Japanese pronounced the H-row closer to a soft 'p' or 'f' sound (which is why ふ is still pronounced with gently blown lips, between 'fu' and 'hu'). The consonants drifted over time, leaving behind the neat H → B (゛) → P (゜) trio.",
          },
        ],
      },
      {
        id: "yoon-glides",
        heading: "Small ゃ, ゅ, ょ: Two Characters, One Smooth Glide",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Once Leo masters dakuten, he spots another size trick on the café board: きょう (today) and じゅうす / ジュース (juice). Notice how the ょ in きょう and the ュ in ジュース are noticeably smaller than the letters beside them. Just like small っ taught you in Lesson 1, size is never a typo in Japanese—size changes the math of the word.",
              "When you take any consonant character ending in the '-i' vowel (き・し・ち・に・ひ・み・り, plus their voiced cousins ぎ・じ・び・ぴ) and place a miniature ゃ (ya), ゅ (yu), or ょ (yo) immediately after it, the two characters fuse into a single blended beat called yōon (拗音). Instead of saying ki · yo (two separate beats), your tongue glides straight from k into yo in one crisp mora: kyo. That is why きょう (今日, today) is only two beats—きょ · う—not three.",
              "Watch out for the visual contrast between a big や/ゆ/よ and a tiny ゃ/ゅ/ょ. びよういん (美容院, beauty salon) has a full-sized よ, giving it five beats: bi · yo · u · i · n. Shrink that よ into ょ and びょういん (病院, hospital) drops to four beats: byo · u · i · n. Confusing those two means telling a taxi driver you need a haircut when you actually twisted your ankle, or arriving at an emergency room hoping for highlights.",
            ],
          },
          {
            type: "pitfall",
            title: "The Salon vs. Hospital Size Trap",
            wrong: {
              jp: "びよういんへ行きます。",
              markup: "びよういんへ{行|い}きます。",
              literal: "I am going to the beauty salon (5 beats: bi-yo-u-i-n).",
            },
            right: {
              jp: "病院へ行きます。",
              markup: "{病院|びょういん}へ{行|い}きます。",
              en: "I am going to the hospital (4 beats: byo-u-i-n).",
            },
            explanation:
              "A full-sized よ stands on its own beat (bi · yo · u · i · n). A miniature ょ fuses onto び into one smooth glide (byo · u · i · n). Always check whether ゃ, ゅ, and ょ are half-size before you read a word aloud.",
          },
          {
            type: "scene",
            title: "The Chalkboard Decoder Ring",
            location: "Outside Kissaten Kohaku, Kichijōji",
            lines: [
              {
                speaker: "Leo",
                role: "squinting at the menu",
                jp: "美香さん、「ぎゅうにゅう」はミルクですか。",
                markup: "{美香|みか}さん、「ぎゅうにゅう」はミルクですか。",
                en: "Mika, is 'gyūnyū' milk?",
                literal: "Mika-san, 'gyūnyū' as-for, milk is [question]?",
              },
              {
                speaker: "Mika",
                role: "approving nod",
                jp: "そう！ぎゅ・う・にゅ・う、四拍だよ。",
                markup: "そう！ぎゅ・う・にゅ・う、{四拍|よんはく}だよ。",
                en: "Yes! Gyu-u-nyu-u, four beats.",
                literal: "Right! Gyu-u-nyu-u, four-beats is [emphasis].",
              },
              {
                speaker: "Leo",
                jp: "じゃあ、きょうのコーヒーとチーズケーキにします。",
                markup: "じゃあ、きょうのコーヒーとチーズケーキにします。",
                en: "Then I'll go with today's coffee and cheesecake.",
                literal: "Well-then, today's coffee and cheesecake to-decide.",
              },
              {
                speaker: "Kenji-san",
                role: "opening the café door with a warm smile",
                jp: "いらっしゃいませ。ちょうど豆をひいたところですよ。",
                markup: "いらっしゃいませ。ちょうど{豆|まめ}をひいたところですよ。",
                en: "Welcome in. I literally just ground the beans.",
                literal: "Welcome. Exactly beans [object] ground moment is [emphasis].",
              },
            ],
            punchline:
              "Leo nails both glides in ぎゅうにゅう and きょう on the first try—and earns an approving blink from Mochi on the windowsill.",
          },
        ],
      },
      {
        id: "three-particle-rebels",
        heading: "The Three Kana Rebels: Why は, へ, and を Bend Their Readings",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Just when you think hiragana is one hundred percent phonetic without a single quirk, three tiny characters wave from the back of the classroom. They are not broken, and there are only three of them in the entire language—all left over from spelling reforms in 1946 that modernized regular words while keeping three ultra-frequent grammatical particles in their classic outfits.",
              "First, when は (normally 'ha') works as the topic-marking particle—as in わたしはレオです (I am Leo)—it is pronounced 'wa.' Inside ordinary words like はな (flower) or おはよう (good morning), it is still 'ha.' Second, when へ (normally 'he') works as the directional particle meaning 'toward'—as in 東京へ行きます (I'm heading toward Tokyo)—it is pronounced 'e.' Inside words like へや (room), it stays 'he.'",
              "Third, を is almost exclusively the direct-object particle—as in コーヒーを飲みます (I drink coffee). While you type 'wo' on a keyboard to summon it, modern speakers pronounce it smoothly as 'o,' identical to お. Remember those three grammatical exceptions—は → wa, へ → e, を → o—and you have conquered the entire exception list of hiragana.",
            ],
          },
          {
            type: "examples",
            title: "Spotting the Three Particle Readings in Real Sentences",
            items: [
              {
                jp: "わたしはパンを食べます。",
                markup: "わたしはパンを{食|た}べます。",
                en: "I eat bread.",
                literal: "I [topic: wa] bread [object: o] eat.",
                note: "は is read 'wa' and を is read 'o'—never 'ha' or 'wo' in natural speech.",
              },
              {
                jp: "駅へ行きます。",
                markup: "{駅|えき}へ{行|い}きます。",
                en: "I'm heading toward the station.",
                literal: "Station [direction: e] go.",
                note: "へ as a direction marker sounds like 'e,' even though へや (room) starts with 'he.'",
              },
              {
                jp: "こんにちは、こんばんは。",
                markup: "こんにちは、こんばんは。",
                en: "Hello; good evening.",
                literal: "This-day [wa], this-evening [wa].",
                note: "Both greetings end in は pronounced 'wa' because they began as shortened sentences ('As for today...').",
              },
            ],
          },
        ],
      },
      {
        id: "katakana-loanword-logic",
        heading: "Katakana Loanword Logic: How English (and German!) Enters Japanese",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Many learners secretly dread katakana more than kanji. Why? Because you recognize the letters, sound them out carefully—su · ma · ho—and still stare blankly until someone says, 'Oh, smartphone!' Once you learn the four conversion habits Japanese uses to dress foreign words in mora-sized shoes, katakana turns from a riddle into a superpower that hands you thousands of instant vocabulary words.",
              "Rule one is vowel padding. Because Japanese syllables almost always end in a vowel (except ん), English consonant clusters get cushioned with tiny vowels—usually 'u,' or 'o' after t/d (since Japanese has no pure 'tu' or 'du' beat). That turns 'toast' into トースト (tōsuto), 'milk' into ミルク (miruku), and 'table' into テーブル (tēburu). Rule two is the long-vowel dash ー: whenever a katakana word stretches a vowel, a clean horizontal bar holds the previous vowel for one extra beat, as in コーヒー (kōhī, coffee) or スーパー (sūpā, supermarket).",
              "Rule three is Japanese clipping—affectionately called wasei-eigo or shortened loanwords. Japanese loves compact four-mora rhythms, so long foreign words get lovingly trimmed: 'convenience store' becomes コンビニ (konbini), 'smartphone' becomes スマホ (sumaho), 'personal computer' becomes パソコン (pasokon), and 'air conditioner' becomes エアコン (eakon). Rule four is the plot twist: not every loanword comes from English! パン (bread) arrived from Portuguese pão, バイト (part-time job) was clipped from German Arbeit, and アンケート (survey) came from French enquête.",
            ],
          },
          {
            type: "scene",
            title: "The Mystery of the Four-Mora Menu",
            location: "Counter seats inside Kissaten Kohaku",
            lines: [
              {
                speaker: "Leo",
                jp: "エアコンとスマホとパソコン…全部四文字ですね！",
                markup: "エアコンとスマホとパソコン…{全部|ぜんぶ}{四文字|よんもじ}ですね！",
                en: "Air-con, smartphone, PC... they're all four characters!",
                literal: "Eakon and sumaho and pasokon... all four-characters are [right]!",
              },
              {
                speaker: "Mika",
                jp: "あと、コンビニでバイトもできるよ。",
                markup: "あと、コンビニでバイトもできるよ。",
                en: "And you can even work a part-time job at a convenience store.",
                literal: "Also, convenience-store-at part-time-job also can-do [emphasis].",
              },
              {
                speaker: "Kenji-san",
                role: "sliding over a steaming cup",
                jp: "はい、ブレンドコーヒーです。ミルクとシュガーは？",
                markup: "はい、ブレンドコーヒーです。ミルクとシュガーは？",
                en: "Here you go, one house-blend coffee. Milk and sugar?",
                literal: "Yes, blend-coffee is. Milk and sugar as-for?",
              },
              {
                speaker: "Leo",
                jp: "ブラックでお願いします！おっ、通じた！",
                markup: "ブラックでお{願|ねが}いします！おっ、{通|つう}じた！",
                en: "Black, please! Hey, it worked!",
                literal: "Black-by please! Oh, got-through!",
              },
            ],
            punchline:
              "For the first time since landing at Haneda, Leo reads an entire café menu without pulling out his phone—only to wonder why 'ice cream' is just アイス.",
          },
          {
            type: "callout",
            kind: "culture",
            title: "False Friends in Katakana",
            body: "Watch out for a few joyful katakana plot twists: マンション (manshon) is an ordinary concrete apartment building, not a Beverly Hills estate; スマート (sumāto) means 'slim and stylish' rather than 'high IQ'; and テンションが高い (tenshon ga takai) means someone is excited and upbeat, not stressed out.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "かぎ", reading: "かぎ", meaning: "key", note: "Dakuten turns かき (persimmon) into かぎ (key)." },
      { word: "電気", reading: "でんき", meaning: "electricity, light", note: "Contrast with てんき (weather)." },
      {
        word: "病院",
        reading: "びょういん",
        meaning: "hospital",
        note: "4 beats with small ょ; contrast with びよういん (salon).",
      },
      { word: "今日", reading: "きょう", meaning: "today", note: "2 beats (きょ・う) using a yōon glide." },
      { word: "牛乳", reading: "ぎゅうにゅう", meaning: "cow's milk", note: "Two glides + two long vowels = 4 beats." },
      { word: "パン", reading: "パン", meaning: "bread", note: "Loanword from Portuguese pão; uses handakuten パ." },
      { word: "スマホ", reading: "スマホ", meaning: "smartphone", note: "Clipped katakana loanword." },
      {
        word: "バイト",
        reading: "バイト",
        meaning: "part-time job",
        note: "Shortened from German Arbeit (アルバイト).",
      },
      { word: "コーヒー", reading: "コーヒー", meaning: "coffee", note: "Long-vowel bar ー extends both コ and ヒ." },
    ],
    miniChecks: [
      {
        id: "l2-q1",
        prompt: "What happens when you add handakuten (゜) to the H-row kana は・ひ・ふ・へ・ほ?",
        choices: [
          "They become the B-row (ba, bi, bu, be, bo)",
          "They become the P-row (pa, pi, pu, pe, po)",
          "Their vowels become twice as long",
          "They turn into silent pause beats",
        ],
        answerIndex: 1,
        explanation:
          "Handakuten (the tiny circle ゜) only visits the H-row and turns it into the popping P-row: ぱ・ぴ・ぷ・ぺ・ぽ. Dakuten (゛) makes the B-row.",
      },
      {
        id: "l2-q2",
        prompt: "How many mora beats are in びょういん (病院, hospital), and why?",
        contextJp: "病院へ行きます。",
        contextMarkup: "{病院|びょういん}へ{行|い}きます。",
        choices: [
          "5 beats, because every kana gets its own beat",
          "4 beats, because び + small ょ fuse into one single glide (byo)",
          "3 beats, because ん never counts as a beat",
          "2 beats, matching English syllables",
        ],
        answerIndex: 1,
        explanation:
          "Small ょ fuses with び into one single mora (びょ), giving びょ · う · い · ん (4 beats). A full-sized よ would make びよういん (beauty salon, 5 beats).",
      },
      {
        id: "l2-q3",
        prompt: "In the sentence わたしは駅へ行きます, how are the particles は and へ pronounced?",
        contextJp: "わたしは駅へ行きます。",
        contextMarkup: "わたしは{駅|えき}へ{行|い}きます。",
        choices: ["ha and he", "wa and he", "wa and e", "ha and e"],
        answerIndex: 2,
        explanation:
          "As grammatical particles, は is pronounced 'wa' and へ is pronounced 'e' (and を is pronounced 'o'). Inside ordinary words, は and へ keep their normal readings.",
      },
      {
        id: "l2-q4",
        prompt: "What does the horizontal bar (ー) do in katakana words like コーヒー and スーパー?",
        choices: [
          "It marks a silent pause like small っ",
          "It separates two English words",
          "It extends the preceding vowel sound by one full beat",
          "It turns a consonant into a voiced sound",
        ],
        answerIndex: 2,
        explanation:
          "In katakana, ー (chōonpu) stretches the vowel of the character directly before it for one full extra mora beat.",
      },
    ],
    takeaway:
      "With dakuten, handakuten, small yōon glides, the three particle readings, and katakana loanword patterns under your belt, you can now decode virtually any kana sign in Japan. Next up: why real spoken Japanese sounds musical—and why です almost never sounds like 'des-OO.'",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Drill voiced & yōon kana",
        reason: "Enable Voiced (dakuten/handakuten) and Yōon combinations to lock in today's reading rules.",
      },
      {
        file: "eawase.html",
        name: "Eawase",
        action: "Match hiragana & katakana pairs",
        reason: "Play a quick memory round pairing hiragana and katakana equivalents so both scripts feel automatic.",
      },
      {
        file: "shiryo.html",
        name: "Shiryō",
        action: "Review the full kana chart",
        reason: "Inspect the printable Hiragana & Katakana cheatsheet with dakuten, handakuten, and combination rows.",
      },
    ],
  },

  "pitch-accent-and-devoicing": {
    slug: "pitch-accent-and-devoicing",
    hook: {
      setting: "12:20 p.m. · A bustling udon shop three minutes from Kichijōji Station",
      text: "Leo has practiced his ordering phrase six times in the hallway and delivers it to the udon-shop staff with theatrical clarity: 'Su-mi-ma-sen! Ha-shi o ku-da-sai!' Every single vowel is crisp, round, and lovingly articulated—including the 'u' at the end of 'desu' when he adds 'oishii des-OO!' Across the wooden counter, Mika suppresses a tiny smile behind her teacup. The server happily brings chopsticks, so the mission succeeds—yet Leo notices that when Mika says the exact same words, her Japanese glides like water over smooth pebbles while his sounds like a polite GPS announcing an upcoming roundabout. 'You're pronouncing every vowel like it's paying rent,' Mika tells him. 'Japanese whispers some of them—and plays a tiny two-note melody on the rest.'",
    },
    sections: [
      {
        id: "pitch-vs-stress",
        heading: "High and Low, Not Loud and Soft: Meet Pitch Accent",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If you speak English, you are used to making one syllable of a word louder, longer, and heavier: 'to-MA-to,' 'JA-pa-nese.' That is stress accent. Japanese does not slam one beat with volume. Instead, standard Tokyo Japanese uses pitch accent (高低アクセント): each mora beat sits cleanly on either a **high** note or a **low** note, like a two-key xylophone.",
              "The best news? Pitch accent is far simpler than tones in Mandarin or Vietnamese. You never have to swoop up and down inside a single syllable. There is really just one question for any Japanese word: **where, if anywhere, does the pitch drop from High to Low?** Once a word drops, it stays low for the rest of the word. Even better, the first two beats of any word in standard Tokyo Japanese always differ—if beat 1 is Low, beat 2 rises to High; if beat 1 starts High, beat 2 immediately drops to Low.",
              "That tiny high-to-low drop explains the classic textbook trio everyone loves to joke about. Say はし starting High then dropping Low (HA-shi), and you mean **chopsticks** (箸). Say はし starting Low then rising High (ha-SHI) and dropping on the next particle, and you mean **bridge** (橋). Keep it rising and flat into the next particle (ha-SHI-ga), and you mean **edge** (端). Same kana, same rhythm—different two-note melody.",
            ],
          },
          {
            type: "examples",
            title: "Famous Two-Note Pitch Pairs (Context Always Helps!)",
            items: [
              {
                jp: "箸をください。",
                markup: "{箸|はし}をください。",
                en: "Chopsticks, please.",
                literal: "Chopsticks [object] please-give.",
                note: "箸 (chopsticks) drops right after は: HA-shi (High–Low). In a restaurant, nobody will hand you a bridge, so relax—context still saves you.",
              },
              {
                jp: "あの橋を渡ります。",
                markup: "あの{橋|はし}を{渡|わた}ります。",
                en: "I'll cross that bridge.",
                literal: "That bridge [object] cross.",
                note: "橋 (bridge) rises on し and drops on を: ha-SHI-o (Low–High–Low).",
              },
              {
                jp: "雨が降っています。",
                markup: "{雨|あめ}が{降|ふ}っています。",
                en: "It is raining.",
                literal: "Rain [subject] falling-is.",
                note: "雨 (rain) starts High and drops: A-me (High–Low). Flip it to Low–High (a-ME) and you have 飴 (candy).",
              },
              {
                jp: "今の仕事は楽しいです。",
                markup: "{今|いま}の{仕事|しごと}は{楽|たの}しいです。",
                en: "My current job is fun.",
                literal: "Now's job as-for, fun is.",
                note: "Notice how いま (I-ma, High–Low) contrasts with flat-rising しごと (shi-GO-TO, Low–High–High).",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Do NOT Memorize Pitch Numbers on Day Three",
            body: "Every few years, a beginner falls into an internet rabbit hole and refuses to speak until they memorize pitch-accent diagrams for 5,000 words. Please do not do that! Context resolves 99% of homophones automatically. At Stage 1, your only job is awareness: listen for the gentle high/low melody in native audio instead of punching words with heavy English stress.",
          },
        ],
      },
      {
        id: "vowel-devoicing",
        heading: "The Ghost Vowels: Why です Sounds Like 'Des' and すき Sounds Like 'Ski'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now for the secret that instantly makes your spoken Japanese sound ten times more natural: **vowel devoicing** (母音の無声化). Listen closely to any native speaker saying ありがとうございます (thank you very much) or 好きです (I like it). You will rarely hear a booming 'ma-SUUU' or 'de-SUUU' at the end. Instead, you hear a crisp, airy 'mas' and 'des'—and 好きです sounds almost like 'ski-des.'",
              "Why do those vowels vanish? They do not actually disappear from the mora metronome—your mouth still shapes them for a split beat, you just turn off your vocal cords and whisper them! Specifically, the two tightest vowels in Japanese—**い (i)** and **う (u)**—love to go silent when they are sandwiched between two voiceless consonants (like k, s, sh, t, ch, ts, h, f, p), or when they sit at the very end of a polite word like です or 〜ます.",
              "Look at the everyday words where this happens automatically: すき (好き, like → 's[u]ki'), ひと (人, person → 'h[i]to'), した (下, under → 'sh[i]ta'), ききます (聞きます, listen → 'k[i]kimas[u]'), and しました (did → 'sh[i]mash[i]ta'). Notice that the vowel is never stressed and never shouted—it breathes softly like steam off a hot bowl of udon.",
            ],
          },
          {
            type: "pitfall",
            title: "Over-Pronouncing the Final 'U' in です and ます",
            wrong: {
              jp: "おいしいですう！",
              markup: "おいしいですう！",
              literal: "Oishii des-OOO! (heavily voiced, stretched final 'u').",
            },
            right: {
              jp: "おいしいです！",
              markup: "おいしいです！",
              en: "It's delicious! (light, whispered final 'u'—almost 'oishii des').",
            },
            explanation:
              "While stretching the 'u' in です is still understood, it sounds stiff or overly dramatic in normal conversation. Let the final う in です and 〜ます evaporate gently into air while keeping the beat tidy.",
          },
          {
            type: "scene",
            title: "The Udon Counter Sound-Check",
            location: "Udon shop near Inokashira Park",
            lines: [
              {
                speaker: "Leo",
                role: "testing a lighter ending",
                jp: "美香さん、このうどん、本当に好きです。",
                markup: "{美香|みか}さん、このうどん、{本当|ほんとう}に{好|す}きです。",
                en: "Mika, I really like this udon.",
                literal: "Mika-san, this udon, really like is.",
              },
              {
                speaker: "Mika",
                jp: "おお、今の「すきです」、すごく自然だったよ！",
                markup: "おお、{今|いま}の「すきです」、すごく{自然|しぜん}だったよ！",
                en: "Whoa, that 'suki desu' just now sounded super natural!",
                literal: "Oh, now's 'suki desu', super natural was [emphasis]!",
              },
              {
                speaker: "Leo",
                jp: "本当ですか？「す」と「す」を小さくささやきました。",
                markup: "{本当|ほんとう}ですか？「す」と「す」を{小|ちい}さくささやきました。",
                en: "Really? I whispered both 'su' sounds lightly.",
                literal: "Truth is [question]? 'Su' and 'su' [object] softly whispered.",
              },
              {
                speaker: "Mika",
                role: "grinning",
                jp: "完璧。次は「雨」と「飴」を間違えないようにしようね。",
                markup: "{完璧|かんぺき}。{次|つぎ}は「{雨|あめ}」と「{飴|あめ}」を{間違|まちが}えないようにしようね。",
                en: "Perfect. Next let's make sure you don't mix up 'rain' and 'candy.'",
                literal: "Perfection. Next as-for, 'rain' and 'candy' [object] not-mistake so-that let's-do [right].",
              },
            ],
            punchline:
              "Leo tries whispering しました three times in a row, accidentally sounding like a very polite radiator, and decides two out of three is a win.",
          },
        ],
      },
      {
        id: "the-japanese-r-and-n",
        heading: "Taming the Japanese R and the Shapeshifting ん",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Two final sound secrets round out your beginner ear. First is the famous Japanese R-row (ら・り・る・れ・ろ). English speakers often curl their tongues backward like a pirate ('arrr'), which sounds heavy in Japanese. The Japanese R is actually a single lightning-fast **tap** of the tip of your tongue against the ridge right behind your upper front teeth—almost identical to the quick 'd' sound in the middle of American English 'water' or 'butter,' or a single Spanish 'r' in 'pero.' Tap lightly once for ラーメン (rāmen) and ありがとう (arigatō), and it will glide effortlessly.",
              "Second is our old friend ん, the vocal chameleon. Because ん adapts to whatever consonant follows it, you do not have to force a stiff 'n' every time. Before p, b, or m—as in しんぶん (newspaper) or えんぴつ (pencil)—your lips close early, so ん naturally sounds like 'm' (shimbun, empitsu). Before k or g—as in てんき (weather) or にほんご (Japanese)—the back of your tongue rises early, making a soft 'ng' sound. Before a vowel or at the end of a word, it stays a gentle nasal hum.",
              "Best of all, your mouth already wants to make those smooth transitions automatically! Once you stop fighting ん and let the Japanese R become a light tap, your sentences stop feeling like an obstacle course and start flowing like a single breath.",
            ],
          },
          {
            type: "examples",
            title: "Smooth Flow with the Tap-R and Chameleon ん",
            items: [
              {
                jp: "ありがとうございます。",
                markup: "ありがとうございます。",
                en: "Thank you very much.",
                literal: "Grateful exists [polite].",
                note: "Lightly tap the り and whisper the final す: a-ri-ga-tō go-za-i-mas[u].",
              },
              {
                jp: "ラーメンを食べました。",
                markup: "ラーメンを{食|た}べました。",
                en: "I ate ramen.",
                literal: "Ramen [object] ate.",
                note: "One crisp tap on ラ, hold the long vowel bar ー, and keep ました light on the し.",
              },
              {
                jp: "えんぴつで書きます。",
                markup: "えんぴつで{書|か}きます。",
                en: "I write with a pencil.",
                literal: "Pencil-with write.",
                note: "Before ぴ, ん naturally turns into an 'm' hum: e-m-pi-tsu (4 beats).",
              },
              {
                jp: "日本語の勉強は面白いです。",
                markup: "{日本語|にほんご}の{勉強|べんきょう}は{面白|おもしろ}いです。",
                en: "Studying Japanese is interesting.",
                literal: "Japanese's study as-for, interesting is.",
                note: "ん before ご and きょ softens into a gentle 'ng' glide, and ろ gets one quick tap.",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Regional Pitch Accents Exist Across Japan",
            body: "If you ever visit Osaka or Kyoto, you will hear pitch patterns flip delightfully—in Kansai dialect, 橋 (bridge) and 箸 (chopsticks) swap melodies compared to Tokyo! That is one more reason not to panic over pitch perfection: native Japanese speakers across Japan understand each other effortlessly even when their pitch melodies differ.",
          },
        ],
      },
      {
        id: "shadowing-habit",
        heading: "Your Five-Minute Ear Habit: Shadowing Audio",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You do not need a linguistics PhD to internalize pitch, devoicing, and rhythm. The secret used by polyglots and interpreters is ridiculously simple: **shadowing**. Hit the speaker button on a short Japanese sentence right here in Kōza, listen once without reading romaji, and then repeat it out loud immediately—imitating the speaker's melody and breath like a playful echo.",
              "Even two minutes of shadowing per lesson trains your ear faster than an hour of reading pronunciation rules. Notice where the voice rises gently, where い and う whisper away, and how every mora clicks past like a calm clock. Within a week, you will start catching the melody of Japanese automatically on trains, in anime, and in real conversations.",
            ],
          },
          {
            type: "scene",
            title: "A Two-Note Victory Lap",
            location: "Walking back toward Kichijōji Station",
            lines: [
              {
                speaker: "Leo",
                jp: "ごちそうさまでした！おいしかったです。",
                markup: "ごちそうさまでした！おいしかったです。",
                en: "Thank you for the meal! It was delicious.",
                literal: "Feast was! Delicious was.",
              },
              {
                speaker: "Mika",
                jp: "今のは百点！発音がすごくきれいになったね。",
                markup: "{今|いま}のは{百点|ひゃくてん}！{発音|はつおん}がすごくきれいになったね。",
                en: "That one was 100 out of 100! Your pronunciation got so clean.",
                literal: "Now's one as-for, 100-points! Pronunciation [subject] super clean became [right].",
              },
              {
                speaker: "Leo",
                jp: "よし！次は漢字を倒します！",
                markup: "よし！{次|つぎ}は{漢字|かんじ}を{倒|たお}します！",
                en: "Alright! Next I'm defeating kanji!",
                literal: "Alright! Next as-for, kanji [object] defeat!",
              },
              {
                speaker: "Mika",
                role: "deadpan",
                jp: "倒さなくていいから、仲良くなって。",
                markup: "{倒|たお}さなくていいから、{仲良|なかよ}くなって。",
                en: "You don't have to defeat them—just make friends with them.",
                literal: "Not-defeat-is-fine because, good-friends-become.",
              },
            ],
            punchline:
              "Leo vows peace with all 2,136 jōyō kanji—at least until he sees a fifteen-stroke character on a ramen sign.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "箸", reading: "はし", meaning: "chopsticks", note: "Tokyo pitch: High–Low (HA-shi)." },
      { word: "橋", reading: "はし", meaning: "bridge", note: "Tokyo pitch: Low–High (ha-SHI + low particle)." },
      { word: "雨", reading: "あめ", meaning: "rain", note: "Tokyo pitch: High–Low (A-me)." },
      { word: "飴", reading: "あめ", meaning: "hard candy", note: "Tokyo pitch: Low–High (a-ME)." },
      { word: "好き", reading: "すき", meaning: "like, fond of", note: "The う in す often devoices: 's[u]ki.'" },
      { word: "人", reading: "ひと", meaning: "person", note: "The い in ひ often devoices: 'h[i]to.'" },
      { word: "発音", reading: "はつおん", meaning: "pronunciation", note: "4 even beats: は・つ・お・ん." },
      {
        word: "ごちそうさまでした",
        reading: "ごちそうさまでした",
        meaning: "thank you for the meal",
        note: "Said after eating; the し and た flow lightly.",
      },
    ],
    miniChecks: [
      {
        id: "l3-q1",
        prompt: "How does Japanese pitch accent differ from English stress accent?",
        choices: [
          "Japanese shouts the accented syllable much louder and longer",
          "Japanese uses a high/low pitch melody across equal-length beats without stressing volume",
          "Japanese uses four rising-and-falling tones inside every single vowel",
          "Japanese has no pitch changes at all—every word is monotone",
        ],
        answerIndex: 1,
        explanation:
          "Standard Japanese keeps mora beats even in length and uses a simple high/low pitch contour rather than loud English stress.",
      },
      {
        id: "l3-q2",
        prompt: "Why do words like です and すき often sound like 'des' and 'ski' in natural Japanese?",
        contextJp: "うどんが好きです。",
        contextMarkup: "うどんが{好|す}きです。",
        choices: [
          "Speakers are using slang and dropping letters randomly",
          "The vowels い and う naturally devoice (whisper) between voiceless consonants or at polite endings",
          "The characters す and き have no vowels in Japanese",
          "Only people in Tokyo drop those vowels",
        ],
        answerIndex: 1,
        explanation:
          "Vowel devoicing is a normal, natural phonetic feature: い and う whisper softly between voiceless consonants (like s, k, sh, t) and at the end of です / ます.",
      },
      {
        id: "l3-q3",
        prompt: "Which English sound is closest to the Japanese R in ラーメン and ありがとう?",
        choices: [
          "The curled 'r' in 'pirate'",
          "The rolled 'rr' in Spanish 'perro'",
          "The quick tongue-tip tap like the 't/d' in American English 'water' or 'butter'",
          "The heavy 'l' at the end of 'ball'",
        ],
        answerIndex: 2,
        explanation:
          "The Japanese R is a single light tap of the tongue tip against the ridge behind your upper front teeth—right between an English 'd,' 'l,' and single Spanish 'r.'",
      },
      {
        id: "l3-q4",
        prompt: "How does ん naturally sound before ぴ in えんぴつ (pencil) or ぶ in しんぶん (newspaper)?",
        choices: [
          "It disappears completely",
          "It turns into a hard 'k' sound",
          "It naturally sounds like 'm' because your lips close early for p/b",
          "It becomes a long 'o' vowel",
        ],
        answerIndex: 2,
        explanation:
          "Syllabic ん adapts smoothly to the next consonant—closing into an 'm' hum before p, b, and m while still holding its full mora beat.",
      },
    ],
    takeaway:
      "You now know the secret behind natural Japanese flow: even mora beats, a gentle high/low pitch melody, whispered い/う vowels, and a single light tap for the R-row. Next, we tackle the mythical final boss of beginner anxiety—kanji—and prove they are far friendlier than their reputation.",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Shadow kana audio",
        reason: "Turn on Audio in Kana and repeat each prompt aloud to practice crisp vowels and light R-taps.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Listen to pitch pairs",
        reason: "Look up words like 箸, 橋, 雨, and 好き and click the speaker icon to hear them in natural context.",
      },
      {
        file: "goi.html",
        name: "Goi",
        action: "Try N5 vocabulary audio",
        reason: "Practice hearing everyday N5 words with Audio on to train your ear for devoicing and rhythm.",
      },
    ],
  },

  "how-kanji-actually-work": {
    slug: "how-kanji-actually-work",
    hook: {
      setting: "3:40 p.m. · A quiet wooden table at the back of Kissaten Kohaku",
      text: "Leo slides his open notebook across the counter as if handing over a ransom note. On the left page, he has copied the character 曜 (day of the week, eighteen strokes) twelve times in increasingly desperate handwriting until the twelfth attempt looks like a tiny bicycle accident. 'There are two thousand of these,' Leo groans, resting his forehead on the cool wood. 'How does anyone fit two thousand tiny drawings into one human brain?' Kenji-san sets down a slice of pound cake, picks up Leo's pen, and draws a single vertical drop of three little splashes—氵—beside three completely different characters: 海 (sea), 泳 (swim), and 洗 (wash). 'You're trying to memorize bricks one grain of sand at a time,' Kenji-san says gently. 'Kanji aren't random pictures. They're LEGO kits.'",
    },
    sections: [
      {
        id: "radicals-and-components",
        heading: "Kanji Are LEGO Kits, Not 2,000 Random Drawings",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Most beginners make the exact same mistake Leo just made: they stare at a complex kanji like 語 (language, fourteen strokes) and try to memorize fourteen individual lines in order. That is like trying to memorize the word 'unbelievable' by memorizing the exact geometry of twelve curved and straight shapes without noticing 'un-' + 'believe' + '-able.'",
              "Almost every complex kanji is assembled from a small toolkit of reusable building blocks—about two hundred common components, with fifty or so doing most of the heavy lifting. Look closely at 語 (language): on the left sits 言 (words/say); on the top right sits 五 (five); on the bottom right sits 口 (mouth). Suddenly a fourteen-stroke monster collapses into three familiar pieces: 'words spoken from five mouths = language!'",
              "The most important piece inside a kanji is its **radical** (部首, bushu), which usually gives you a giant hint about the character's meaning neighborhood. Spot 氵 (the three-drop water radical) on the left and you are almost certainly looking at liquids or water: 海 (ocean), 泳 (swim), 洗 (wash), 湯 (hot water). Spot 木 (tree/wood) and you are in the forest: 林 (woods—two trees!), 森 (deep forest—three trees!), 机 (desk). Spot 亻 (person) and you are looking at human actions: 休 (rest—a person leaning against a tree 木!), 体 (body), 住 (live).",
            ],
          },
          {
            type: "examples",
            title: "Seeing the LEGO Pieces Inside Everyday Kanji",
            items: [
              {
                jp: "木 → 林 → 森",
                markup: "{木|き} → {林|はやし} → {森|もり}",
                en: "Tree → woods → deep forest.",
                literal: "One tree → two trees → three trees.",
                note: "A classic pictograph progression: once you know 木 (4 strokes), 林 and 森 are basically free.",
              },
              {
                jp: "休む（人＋木）",
                markup: "{休|やす}む（{人|ひと}＋{木|き}）",
                en: "To rest (a person leaning against a tree).",
                literal: "Person + tree = rest.",
                note: "The left radical 亻 is the slim side-form of 人 (person).",
              },
              {
                jp: "海で泳ぎます。",
                markup: "{海|うみ}で{泳|およ}ぎます。",
                en: "I swim in the ocean.",
                literal: "Ocean-at swim.",
                note: "Both 海 (ocean) and 泳 (swim) wear the 氵 water radical on the left.",
              },
              {
                jp: "日本語の会話",
                markup: "{日本語|にほんご}の{会話|かいわ}",
                en: "Japanese conversation.",
                literal: "Japanese's conversation.",
                note: "Both 語 (language) and 話 (talk) carry the 言 (words/speech) radical on the left.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The Hidden Sound Clues (Phono-Semantic Kanji)",
            body: "Over 70% of kanji combine one **meaning piece** with one **sound piece**! For example, the component 青 (pronounced sei in compounds) shows up inside 清 (clear, sei), 晴 (sunny weather, sei), 静 (quiet, sei), and 精 (spirit/refined, sei). Even when you meet a brand-new kanji in the wild, its right side often whispers its reading to you.",
          },
        ],
      },
      {
        id: "onyomi-vs-kunyomi",
        heading: "Why One Kanji Has Two Readings: On'yomi vs. Kun'yomi",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Next comes the question that haunts every newcomer's dreams: why on earth can the single kanji 山 (mountain) be read both **やま** (yama) and **さん** (san)? Did ancient Japanese scholars flip a coin every Tuesday?",
              "Actually, the story is wonderfully logical—and English does the exact same thing! In English, we have native Germanic words like 'water' and 'hand,' and we also imported Latin/Greek roots like 'aqua-' and 'manu-' for compound words ('aquarium,' 'manual'). Japanese already had a full spoken language when Chinese writing arrived over a thousand years ago. So Japanese speakers attached **two** kinds of readings to most kanji:",
              "**Kun'yomi (訓読み, 'meaning reading')** is the native Japanese word that already existed before kanji arrived—like やま (mountain), みず (water), or たべる (eat). You usually see kun'yomi when a kanji stands **alone** (山, 水) or wears a trailing hiragana tail (食べる, 新しい). **On'yomi (音読み, 'sound reading')** is Japan's adaptation of the historical Chinese pronunciation—like サン (mountain), スイ (water), or ショク (eat). You usually see on'yomi when **two or more kanji link arms into a compound word**: 富士山 (ふじさん, Mount Fuji), 水曜日 (すいようび, Wednesday), or 食事 (しょくじ, meal).",
              "Here is the golden study rule that saves hundreds of hours: **learn readings inside real words, not as isolated flashcards.** Don't just stare at 生 and panic over its twelve possible readings—learn 先生 (せんせい, teacher), 学生 (がくせい, student), and 生きる (いきる, to live). Your brain remembers words effortlessly; isolated readings evaporate by lunchtime.",
            ],
          },
          {
            type: "examples",
            title: "Kun'yomi (Solo / With Tail) vs. On'yomi (Kanji Compounds)",
            items: [
              {
                jp: "山が高いです。／ 富士山",
                markup: "{山|やま}が{高|たか}いです。／ {富士山|ふじさん}",
                en: "The mountain is tall. / Mount Fuji.",
                literal: "Mountain [solo: yama] tall is. / Fuji-mountain [compound: san].",
                note: "Solo 山 uses native kun'yomi やま; compound 富士山 uses on'yomi さん.",
              },
              {
                jp: "水を飲みます。／ 水曜日",
                markup: "{水|みず}を{飲|の}みます。／ {水曜日|すいようび}",
                en: "I drink water. / Wednesday.",
                literal: "Water [solo: mizu] drink. / Water-day [compound: sui].",
                note: "Solo 水 is みず; inside 水曜日 (water-day = Wednesday) it switches to すい.",
              },
              {
                jp: "新しい本 ／ 新聞",
                markup: "{新|あたら}しい{本|ほん} ／ {新聞|しんぶん}",
                en: "A new book / newspaper.",
                literal: "New [with tail: atara-shii] book / New-hear [compound: shin-bun].",
                note: "With hiragana tail しい, 新 is あたら; paired with 聞, it uses on'yomi しん.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Trying to Memorize Every Reading of a Kanji Up Front",
            wrong: {
              jp: "「生」＝セイ・ショウ・い・う・お・は・き・なま…",
              markup: "「{生|せい}」＝セイ・ショウ・い・う・お・は・き・なま…",
              literal: "Memorizing a giant raw list of disconnected sounds for 生.",
            },
            right: {
              jp: "先生・学生・生ビール",
              markup: "{先生|せんせい}・{学生|がくせい}・{生|なま}ビール",
              en: "Teacher (sensei), student (gakusei), draft beer (nama bīru).",
            },
            explanation:
              "Trying to cram all readings of a kanji in isolation causes instant burnout. Learn each reading naturally inside a concrete word you actually want to say or read.",
          },
        ],
      },
      {
        id: "okurigana-and-furigana",
        heading: "Okurigana Tails & Your Best Friend: Furigana",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Notice those hiragana letters trailing right behind kanji in words like 食べる (たべる, to eat), 食べました (たべました, ate), and 高い (たかい, tall/expensive)? They have a name: **okurigana** (送り仮名, 'accompanying kana'). Okurigana is genius design. The kanji holds the unchanging core meaning (食 = eat), while the hiragana tail handles all the grammar changes—past tense, negative, polite—without forcing you to learn a new kanji for every conjugation.",
              "Okurigana also acts as a built-in reading hint! Look at 行く (いく, to go) versus 行う (おこなう, to carry out): the different hiragana tails immediately tell you which word and reading you are looking at. Similarly, 食べる (たべる) ends in べる, while 食事 (しょくじ, meal) has no hiragana tail at all—signaling an on'yomi compound.",
              "And whenever you are reading books for learners, manga, train signs, or right here on NihongoToolkit, tiny hiragana guides called **furigana** (振り仮名) perch right above the kanji like helpful subtitles. Toggle Furigana on at the top of this page whenever you need a hand, and toggle it off later to test your eyes!",
            ],
          },
          {
            type: "scene",
            title: "Decoding a Real Street Sign Together",
            location: "Back table at Kissaten Kohaku",
            lines: [
              {
                speaker: "Kenji-san",
                role: "writing 喫茶店 on a napkin",
                jp: "レオさん、この三つを見てごらん。口と草と店だよ。",
                markup: "レオさん、この{三|みっ}つを{見|み}てごらん。{口|くち}と{草|くさ}と{店|みせ}だよ。",
                en: "Leo, look at these three. Mouth, grass, and shop.",
                literal: "Leo-san, these three [object] look-try. Mouth and grass and shop is [emphasis].",
              },
              {
                speaker: "Leo",
                jp: "あ！「茶」の上に草（艹）がありますね！お茶は葉っぱだから！",
                markup: "あ！「{茶|ちゃ}」の{上|うえ}に{草|くさ}（艹）がありますね！お{茶|ちゃ}は{葉|は}っぱだから！",
                en: "Oh! There's the grass radical (艹) on top of 茶! Because tea is leaves!",
                literal: "Ah! 'Tea's top-on grass exists [right]! Tea as-for, leaves because!",
              },
              {
                speaker: "Kenji-san",
                jp: "その通り。「喫茶店」は、お茶やコーヒーを楽しむ店という意味だよ。",
                markup:
                  "その{通|とお}り。「{喫茶店|きっさてん}」は、お{茶|ちゃ}やコーヒーを{楽|たの}しむ{店|みせ}という{意味|いみ}だよ。",
                en: "Exactly. 'Kissaten' literally means a shop for enjoying tea or coffee.",
                literal:
                  "That-way. 'Kissaten' as-for, tea-and coffee [object] enjoy shop called meaning is [emphasis].",
              },
              {
                speaker: "Leo",
                jp: "漢字って、ちょっと探偵ゲームみたいですね。",
                markup: "{漢字|かんじ}って、ちょっと{探偵|たんてい}ゲームみたいですね。",
                en: "Kanji is actually kind of like a detective game.",
                literal: "Kanji-speaking-of, a-little detective-game seems-like [right].",
              },
            ],
            punchline:
              "Leo stops drawing eighteen-stroke bicycles and starts spotting 艹 (grass) and 氵 (water) on every awning down the block.",
          },
        ],
      },
      {
        id: "stroke-order-and-lookup",
        heading: "Three Calm Habits for Learning Kanji Without Tears",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You do not need to learn all 2,136 daily-use kanji this year—or even this decade. Mastering just the **first 100 JLPT N5 kanji** unlocks menus, train exits, dates, prices, and basic street signs across Japan. Better still, learning basic **stroke order** (generally top-to-bottom, left-to-right, horizontal before vertical) is not calligraphy snobbery—it makes handwriting lookup apps recognize your scribbles accurately and helps your eye parse messy fonts on signs.",
              "When you spot an unfamiliar kanji in the wild, use the three-step detective check: first, look for a familiar radical (water, tree, person, speech) to guess the meaning neighborhood; second, check if it has okurigana (likely kun'yomi) or sits inside a two-kanji pair (likely on'yomi); third, look it up in **Kanji Chizuchō** or **Kotoba** and learn it inside one or two high-frequency words. Kanji is a marathon of curiosity, not a sprint of pain.",
            ],
          },
          {
            type: "scene",
            title: "Mochi Approves of One Kanji",
            location: "Window table, Kissaten Kohaku",
            lines: [
              {
                speaker: "Mika",
                jp: "レオ、猫の漢字「猫」の右の上にも草（艹）があるよ。",
                markup:
                  "レオ、{猫|ねこ}の{漢字|かんじ}「{猫|ねこ}」の{右|みぎ}の{上|うえ}にも{草|くさ}（艹）があるよ。",
                en: "Leo, even the kanji for cat (猫) has grass (艹) on the top right.",
                literal: "Leo, cat's kanji '猫's right's top-on also grass exists [emphasis].",
              },
              {
                speaker: "Leo",
                jp: "えっ、左は動物（犭）、右は田んぼの苗…田んぼを守る動物？",
                markup:
                  "えっ、{左|ひだり}は{動物|どうぶつ}（犭）、{右|みぎ}は{田|た}んぼの{苗|なえ}…{田|た}んぼを{守|まも}る{動物|どうぶつ}？",
                en: "Wait—animal on the left (犭), rice seedling on the right (苗)... an animal that protects rice fields?",
                literal:
                  "Huh, left as-for animal, right as-for rice-field's seedling... rice-field [object] protect animal?",
              },
              {
                speaker: "Mika",
                jp: "そう！それに「ミャオ」って鳴き声の音にも似てるんだって。",
                markup: "そう！それに「ミャオ」って{鳴|な}き{声|ごえ}の{音|おと}にも{似|に}てるんだって。",
                en: "Yes! And supposedly the old reading of 苗 even sounded like 'myao'!",
                literal: "Right! Besides 'myao' [quote] cry's sound-to also resembles I-heard.",
              },
            ],
            punchline:
              "Mochi yawns majestically from the windowsill, completely unimpressed that his kanji is a 2,000-year-old pun on 'meow.'",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "漢字", reading: "かんじ", meaning: "kanji (Chinese characters)", note: "On'yomi compound: 漢 + 字." },
      {
        word: "部首",
        reading: "ぶしゅ",
        meaning: "kanji radical",
        note: "The key meaning component used to index kanji.",
      },
      {
        word: "音読み",
        reading: "おんよみ",
        meaning: "on'yomi (Chinese-derived reading)",
        note: "Common in multi-kanji compounds.",
      },
      {
        word: "訓読み",
        reading: "くんよみ",
        meaning: "kun'yomi (native Japanese reading)",
        note: "Common on solo kanji or with okurigana.",
      },
      {
        word: "振り仮名",
        reading: "ふりがな",
        meaning: "furigana (reading aid kana)",
        note: "Small kana printed above kanji.",
      },
      { word: "山", reading: "やま", meaning: "mountain", note: "Kun'yomi やま; on'yomi サン (富士山)." },
      { word: "水", reading: "みず", meaning: "water", note: "Kun'yomi みず; on'yomi スイ (水曜日)." },
      { word: "休む", reading: "やすむ", meaning: "to rest", note: "Person (亻) + tree (木) + okurigana む." },
      { word: "猫", reading: "ねこ", meaning: "cat", note: "Animal radical (犭) + seedling (苗)." },
    ],
    miniChecks: [
      {
        id: "l4-q1",
        prompt: "What helpful clue does the 氵 radical give you in 海 (ocean), 泳 (swim), and 洗 (wash)?",
        choices: [
          "They all have the exact same pronunciation",
          "They all belong to the meaning neighborhood of water or liquids",
          "They are all katakana loanwords",
          "They are all verbs with three strokes",
        ],
        answerIndex: 1,
        explanation:
          "Radicals (部首) group kanji by meaning neighborhood—氵 is the side-form of 水 (water), giving an instant hint that the character relates to water or liquids.",
      },
      {
        id: "l4-q2",
        prompt: "When is a kanji MOST likely to use its on'yomi (Chinese-derived reading)?",
        choices: [
          "When it stands completely alone as a noun",
          "When it has a long hiragana tail attached to it",
          "When two or more kanji combine into a compound word (like 水曜日 or 新聞)",
          "Only when written in vertical books",
        ],
        answerIndex: 2,
        explanation:
          "Multi-kanji compounds (熟語) usually use on'yomi (like 水曜日 すいようび), whereas standalone kanji (水 みず) and kanji with okurigana (新しい あたらしい) usually use kun'yomi.",
      },
      {
        id: "l4-q3",
        prompt: "What is the job of okurigana—the hiragana letters like べる in 食べる or しい in 新しい?",
        choices: [
          "They decorate the kanji for aesthetic balance",
          "They show grammatical endings/conjugations and help distinguish readings",
          "They replace spaces between English words",
          "They mark the word as a foreign loanword",
        ],
        answerIndex: 1,
        explanation:
          "Okurigana lets the kanji hold the fixed core meaning while the trailing hiragana handles tense, politeness, and conjugation—and signals the right reading.",
      },
      {
        id: "l4-q4",
        prompt: "What is the most effective way for a beginner to learn kanji readings?",
        choices: [
          "Memorize every single on'yomi and kun'yomi of a kanji before seeing any words",
          "Avoid kanji completely until JLPT N2",
          "Learn each reading naturally inside real, useful vocabulary words",
          "Only study characters with 15 or more strokes first",
        ],
        answerIndex: 2,
        explanation:
          "Learning readings inside real words (like 先生 and 学生 for 生) anchors them in context and prevents the burnout of memorizing disconnected sound lists.",
      },
    ],
    takeaway:
      "Kanji are modular LEGO kits built from radicals, sound clues, and okurigana tails—not 2,000 random drawings. Next, let's get your fingers moving: how to type hiragana, katakana, and kanji effortlessly on any phone or computer.",
    practiceTools: [
      {
        file: "kanji-chizucho.html",
        name: "Kanji Chizuchō",
        action: "Explore radicals & compounds",
        reason:
          "Search any kanji from today's lesson (like 水, 木, 休, or 猫) to inspect its components and real compounds.",
      },
      {
        file: "imi.html",
        name: "Imi",
        action: "Practice N5 kanji meanings",
        reason: "Start recognizing core JLPT N5 kanji meanings in short, low-pressure rounds.",
      },
      {
        file: "yomi.html",
        name: "Yomi",
        action: "Practice on'yomi & kun'yomi",
        reason: "Filter by N5 and drill reading recognition once you start picking up common words.",
      },
    ],
  },
};
