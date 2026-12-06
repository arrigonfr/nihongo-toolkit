// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "typing-japanese-ime-survival": {
    slug: "typing-japanese-ime-survival",
    hook: {
      setting: "6:12 p.m. · Waiting outside Kichijōji Station with a stubborn phone keyboard",
      text: "Leo just installed his first Japanese keyboard on his laptop and phone, feeling unreasonably proud—until he tries to text Mika a simple five-word update: 'I'm already at the station.' Ten seconds later, his screen somehow contains a stray 'n,' a full-sized つ where a tiny っ should live, and a kanji conversion that accidentally announces he is 'at the liquid.' Across the plaza, Mika's phone buzzes, she reads Leo's message, looks up in genuine awe, and walks over laughing. 'Welcome to the Japanese IME,' she says, tapping his screen. 'You don't need a 2,000-key Japanese typewriter—you just need six tiny keyboard tricks.'",
    },
    sections: [
      {
        id: "how-an-ime-works",
        heading: "How the Japanese IME Turns Ordinary Keys Into Three Scripts",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If you have ever wondered how Japanese office workers type 100 words per minute without a keyboard the size of a ping-pong table, the answer is a piece of built-in software called an **IME** (Input Method Editor). Almost every computer and smartphone already includes one—you simply add 'Japanese (Romaji)' in your system keyboard settings. On phones, many locals also love the 12-key 'flick' keypad, where you tap あ and flick left for い, up for う, right for え, and down for お—feel free to try either!",
              "With a Romaji IME, typing works in two smooth steps. First, you type phonetic romaji letters, and the IME converts them live into underlined hiragana: type `nihongo` and your screen shows `にほんご`. Second, you press **Space** (or tap a suggestion on your phone), and the IME converts that hiragana into the matching kanji or katakana: `日本語`. Press **Enter** to lock it in, and keep rolling.",
              "Because Japanese has lots of homophones—words with the same reading but different kanji, like はし (箸 chopsticks vs. 橋 bridge) or かみ (紙 paper vs. 髪 hair vs. 神 god)—pressing Space a second time opens a dropdown candidate list so you can pick the exact kanji you meant. Typing in Japanese actually **strengthens** your reading, because you constantly verify whether the suggested kanji matches your meaning!",
            ],
          },
          {
            type: "examples",
            title: "From Romaji Keystrokes to Finished Japanese",
            items: [
              {
                jp: "今、駅にいます。",
                markup: "{今|いま}、{駅|えき}にいます。",
                en: "I'm at the station right now.",
                literal: "Now, station-at exist.",
                note: "Type `ima` [Space] `,` `eki` [Space] `niimasu` [Enter]. Always glance at `駅` (station) so you don't pick `液` (liquid)!",
              },
              {
                jp: "日本語を入力します。",
                markup: "{日本語|にほんご}を{入力|にゅうりょく}します。",
                en: "I type Japanese.",
                literal: "Japanese [object] input-do.",
                note: "Type `nihongo` `wo` `nyuuryoku` `shimasu`—remember `wo` summons を!",
              },
              {
                jp: "コーヒーを飲みます。",
                markup: "コーヒーを{飲|の}みます。",
                en: "I drink coffee.",
                literal: "Coffee [object] drink.",
                note: "Type `ko-hi-` (using the hyphen key `-` for the katakana bar ー) and press Space to convert to コーヒー.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "You Can Practice Typing Right Here Without Installing Anything",
            body: "Several NihongoToolkit practice tools—including Kana, Yomi, Katsuyō, and Shiritori—include built-in romaji-to-kana conversion powered by WanaKana. That means you can practice the exact same IME typing habits right inside your browser before switching your whole laptop over.",
          },
        ],
      },
      {
        id: "the-six-ime-tricks",
        heading: "The Six Tiny Keyboard Tricks Everyone Wishes They Learned on Day One",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Ninety percent of Japanese typing is completely obvious (`ka` → か, `sushi` → すし). The remaining ten percent is where every single beginner gets stuck—and all six quirks fit on a single sticky note.",
              "**Trick 1: Type `nn` for syllabic ん.** Before a consonant like `t` or `k`, a single `n` converts automatically (`kantan` → かんたん). But before a vowel, `y`, or at the end of a word, a single `n` waits greedily to combine (`na`, `ni`, `nya`). Typing **`nn`** forces a clean ん every time—so `kinnyoubi` gives きんようび (金曜日, Friday) instead of きにょうび, and `konnnichiwa` gives こんにちは!",
              "**Trick 2: Double the next consonant for small っ.** Want to type きって (stamp) or ちょっと (a little)? Just double the consonant right after the pause: `kitte` → きって, `chotto` → ちょっと, `kissaten` → きっさてん. And if you ever need a standalone small kana—like a dramatic `あっ！` or small `ぁ・ぃ・ぅ・ぇ・ぉ・ゃ・ゅ・ょ・っ`—just put **`x`** or **`l`** in front of it: `xtsu` or `ltsu` → っ, `xa` → ぁ, `xya` → ゃ.",
              "**Trick 3: Type `wo` for particle を, `ha` for は, and `he` for へ.** Even though you *say* `wa`, `e`, and `o` for those three particles, your keyboard needs their spelling names: `ha` → は, `he` → へ, and `wo` → を. **Trick 4: Use the hyphen key `-` for katakana's long vowel bar ー** (`ra-men` → ラーメン, `ko-hi-` → コーヒー). **Trick 5: Watch `du` / `di` vs. `zu` / `ji`.** Almost every everyday 'ji' and 'zu' word uses `じ` (`ji`) and `ず` (`zu`); only rare compounds like つづく (続く, continue) need `du` (`tsuduku` → つづく). **Trick 6: Use `ti`/`tu` or `chi`/`tsu`**—both work on modern IMEs, though `shi`, `chi`, `tsu`, `fu`, `ji` match standard Hepburn romaji.",
            ],
          },
          {
            type: "pitfall",
            title: "The Single-N Trap That Invented a Brand-New Day of the Week",
            wrong: {
              jp: "きにょうびに会いましょう。",
              markup: "きにょうびに{会|あ}いましょう。",
              literal: "Typed `kinyoubi` → 'ki-nyo-u-bi' (not a real day of the week!).",
            },
            right: {
              jp: "金曜日に会いましょう。",
              markup: "{金曜日|きんようび}に{会|あ}いましょう。",
              en: "Let's meet on Friday. (Type `kinnyoubi` → きんようび → 金曜日.)",
            },
            explanation:
              "Because `n` + `y` merges into `にゃ・にゅ・にょ`, typing a single `n` before `yo` turns きんようび into きにょうび. Typing `nn` locks in ん before the `y` starts.",
          },
          {
            type: "scene",
            title: "Live IME Rescue Outside the Station",
            location: "Kichijōji Station North Plaza",
            lines: [
              {
                speaker: "Leo",
                role: "staring at his phone",
                jp: "美香さん、「あっ！」の小さい「っ」が打てません！",
                markup: "{美香|みか}さん、「あっ！」の{小|ちい}さい「っ」が{打|う}てません！",
                en: "Mika, I can't type the small っ in 'Ah!'",
                literal: "Mika-san, 'ah!'s small 'tsu' [subject] cannot-type!",
              },
              {
                speaker: "Mika",
                jp: "後ろに文字がないときは、「xtsu」か「ltsu」だよ。",
                markup: "{後|うし}ろに{文字|もじ}がないときは、「xtsu」か「ltsu」だよ。",
                en: "When there's no character after it, type 'xtsu' or 'ltsu.'",
                literal: "Behind-at character not-exist time as-for, 'xtsu' or 'ltsu' is [emphasis].",
              },
              {
                speaker: "Leo",
                role: "typing furiously",
                jp: "あっ！できた！じゃあ「カフェ」の小さい「ェ」は？",
                markup: "あっ！できた！じゃあ「カフェ」の{小|ちい}さい「ェ」は？",
                en: "Oh! It worked! Then what about the small ェ in 'cafe'?",
                literal: "Ah! Could-do! Well-then 'cafe's small 'e' as-for?",
              },
              {
                speaker: "Mika",
                jp: "「kafe」でそのまま出るよ。でも「fe」を忘れたら「huxe」でも大丈夫。",
                markup: "「kafe」でそのまま{出|で}るよ。でも「fe」を{忘|わす}れたら「huxe」でも{大丈夫|だいじょうぶ}。",
                en: "'kafe' produces it directly. And if you forget 'fe,' 'huxe' works too.",
                literal: "'kafe'-with as-is appears [emphasis]. But 'fe' [object] forget-if 'huxe'-even okay.",
              },
            ],
            punchline:
              "Leo sends Mika a triumphant test text—あっ！カフェでコーヒー！—using all six IME tricks in nine characters.",
          },
        ],
      },
      {
        id: "choosing-kanji-and-punctuation",
        heading: "Kanji Conversion, Japanese Punctuation & Full-Width Habits",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "When you type a whole phrase before pressing Space—like `kyouhaiitenkidesu`—modern Japanese IMEs are smart enough to convert the entire clause at once into `今日はいい天気です`. Even better, you can adjust the chunk boundaries with Shift + Left/Right arrows if the IME guesses the wrong split, or hit **F7** on desktop keyboards to flip your underlined text instantly into katakana.",
              "You will also notice that Japanese punctuation wears slightly different clothes than English punctuation. Instead of a tiny dot `.`, Japanese sentences end with a crisp hollow circle called a kuten: **。**. Instead of `,`, Japanese uses a clean diagonal comma called a tōten: **、**. Quotation marks look like tidy corner brackets—**「」**—and you type them with your regular `[` and `]` keys while the Japanese IME is active! Best of all, you do not need to hunt for them: your normal `.` and `,` keys automatically produce `。` and `、`.",
            ],
          },
          {
            type: "examples",
            title: "Clean Punctuation and Kanji Checks",
            items: [
              {
                jp: "「おはようございます。」と言いました。",
                markup: "「おはようございます。」と{言|い}いました。",
                en: "I said, 'Good morning.'",
                literal: "'Good morning.' [quote] said.",
                note: "Use `[` and `]` for Japanese corner quotation marks 「」.",
              },
              {
                jp: "橋の上で箸を落としました。",
                markup: "{橋|はし}の{上|うえ}で{箸|はし}を{落|お}としました。",
                en: "I dropped my chopsticks on the bridge.",
                literal: "Bridge's top-at chopsticks [object] dropped.",
                note: "Both words are typed `hashi`—pressing Space lets you choose 橋 (bridge) vs. 箸 (chopsticks) cleanly.",
              },
              {
                jp: "パーテイー → パーティー",
                markup: "パーテイー → パーティー",
                en: "Party (using small ィ via `ti` or `thi`).",
                literal: "Pa-te-i- → Pa-ti- (party).",
                note: "Type `pa-ti-` or `pa-thi-` to get the natural katakana glide ティ in modern loanwords.",
              },
            ],
          },
          {
            type: "callout",
            kind: "culture",
            title: "Never Blindly Smash Enter on Kanji Conversion!",
            body: "Even native Japanese speakers have a word for hilarious IME typos: 誤変換 (ごへんかん, 'wrong conversion'). Typing `kaisha ni iku` and blindly hitting Enter might turn 会社 (company) into 感謝 (gratitude) or 駅 (station) into 液 (liquid). One half-second glance before hitting Enter saves endless embarrassment—and turns every text message into painless kanji review.",
          },
        ],
      },
      {
        id: "using-reading-aids-wisely",
        heading: "Using Furigana, Romaji & Dictionary Tools Without Creating a Crutch",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Right at the top of this page sit the live **Furigana** and **Romaji** controls. Play buttons beside Japanese text let you hear pronunciation whenever you need it. Think of these aids like training wheels on a bicycle. On Day One, Romaji is a lifesaver. By the end of Stage 1, try turning Romaji **off** and leaving Furigana **on**. Your eyes will wobble for about forty-eight hours, and then something magical happens: your brain stops translating through English letters and starts reading hiragana directly.",
              "Later, as you move through Stage 2 (N5), try clicking Furigana **off** during a dialogue scene, reading as much as you can, and clicking it back **on** to check yourself. Combine that with typing your own answers in kana rather than romaji, and you will build genuine reading and writing reflexes twice as fast.",
            ],
          },
          {
            type: "scene",
            title: "Zero Misconversions",
            location: "Walking down Sunroad Shopping Street",
            lines: [
              {
                speaker: "Leo",
                role: "showing Mika his phone",
                jp: "見てください！「今、駅にいます。」ちゃんと「駅」にしました！",
                markup: "{見|み}てください！「{今|いま}、{駅|えき}にいます。」ちゃんと「{駅|えき}」にしました！",
                en: "Look! 'I'm at the station right now.' I properly picked 駅 (station)!",
                literal: "Look-please! 'Now, station-at exist.' Properly 'station' to-made!",
              },
              {
                speaker: "Mika",
                jp: "えらい！もう「液にいます」じゃないね。",
                markup: "えらい！もう「{液|えき}にいます」じゃないね。",
                en: "Nice work! No longer 'I'm in the liquid,' huh.",
                literal: "Admirable! Anymore 'liquid-at exist' is-not [right].",
              },
              {
                speaker: "Leo",
                jp: "ええ、液体になるのはまだ早いですから。",
                markup: "ええ、{液体|えきたい}になるのはまだ{早|はや}いですから。",
                en: "Yeah, it's still a bit early for me to turn into a liquid.",
                literal: "Yes, liquid to-become thing as-for, still early is because.",
              },
            ],
            punchline: "Leo officially retires from accidentally texting coworkers from inside a beaker.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "入力",
        reading: "にゅうりょく",
        meaning: "input, typing",
        note: "Type `nyuuryoku` (watch the double `u`!).",
      },
      {
        word: "変換",
        reading: "へんかん",
        meaning: "conversion (kana → kanji)",
        note: "誤変換 (ごへんかん) means a funny IME typo.",
      },
      {
        word: "駅",
        reading: "えき",
        meaning: "train station",
        note: "Homophone with 液 (liquid)—check before pressing Enter!",
      },
      { word: "金曜日", reading: "きんようび", meaning: "Friday", note: "Type `kinnyoubi` with double `n`." },
      { word: "打つ", reading: "うつ", meaning: "to type, to hit", note: "キーボードを打つ (to type on a keyboard)." },
      { word: "文字", reading: "もじ", meaning: "character, letter", note: "Used for kana, kanji, and letters alike." },
      { word: "カフェ", reading: "カフェ", meaning: "café", note: "Type `kafe` directly for the small ェ." },
      {
        word: "大丈夫",
        reading: "だいじょうぶ",
        meaning: "okay, all right",
        note: "Type `daijoubu`—one of the most useful words in Japanese.",
      },
    ],
    miniChecks: [
      {
        id: "l5-q1",
        prompt:
          "What should you type in a Romaji IME to get きんようび (金曜日, Friday) without accidentally typing きにょうび?",
        choices: ["kinyoubi", "kinnyoubi", "kixnyoubi", "kimyoubi"],
        answerIndex: 1,
        explanation:
          "Before a vowel or `y`, a single `n` merges into `な・に・ぬ・ね・の` or `にゃ・にゅ・にょ`. Typing `nn` (`kinnyoubi`) locks in syllabic ん cleanly.",
      },
      {
        id: "l5-q2",
        prompt: "How do you type a standalone small っ (as in あっ！) when there is no consonant right after it?",
        choices: ["Press Shift + T", "Type `tsu` twice", "Type `xtsu` or `ltsu`", "Press the hyphen key `-`"],
        answerIndex: 2,
        explanation:
          "Prefixing a kana with `x` or `l` produces its small version: `xtsu` / `ltsu` → っ, `xa` → ぁ, `xya` → ゃ.",
      },
      {
        id: "l5-q3",
        prompt: "Which keystrokes produce the three grammatical particles は, へ, and を in a Romaji IME?",
        choices: ["`wa`, `e`, and `o`", "`ha`, `he`, and `wo`", "`wa`, `he`, and `o`", "`ha`, `e`, and `wo`"],
        answerIndex: 1,
        explanation:
          "Even though they are pronounced wa, e, and o as particles, you always type them by their kana identities: `ha` → は, `he` → へ, and `wo` → を.",
      },
      {
        id: "l5-q4",
        prompt: "How do you type the katakana long-vowel bar ー (as in コーヒー or ラーメン)?",
        choices: [
          "Press the hyphen/minus key `-`",
          "Press the underscore key `_`",
          "Type `oo` three times",
          "Press Tab",
        ],
        answerIndex: 0,
        explanation:
          "The hyphen key `-` inserts the katakana long-vowel bar ー (`ko-hi-` → コーヒー, `ra-men` → ラーメン).",
      },
    ],
    takeaway:
      "With `nn`, doubled consonants, `xtsu`, `wo`, `-`, and a quick kanji glance before Enter, you can type Japanese cleanly on any device. Next: stepping out into real social life with Japanese greetings, self-introductions, and the unspoken rules of 〜さん.",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Practice Romaji → Kana typing",
        reason: "Switch direction to Romaji → Hiragana or Katakana and practice typing with special sounds enabled.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Try romaji dictionary search",
        reason: "Type romaji directly into Kotoba's search box—it converts automatically into kana as you type.",
      },
      {
        file: "shiritori.html",
        name: "Shiritori",
        action: "Play a word-chain round",
        reason: "Test your Japanese typing reflexes in a fun round of Shiritori using built-in romaji-to-kana input.",
      },
    ],
  },

  "greetings-introductions-suffixes": {
    slug: "greetings-introductions-suffixes",
    hook: {
      setting: "9:02 a.m. · The elevator lobby of Leo's apartment building, then his new office in Shibuya",
      text: "Leo's first Monday at his Tokyo office begins with two near-misses before 9:15 a.m. First, while bowing enthusiastically to his elderly neighbor in the elevator lobby, he bows a little too fast and comes within three centimeters of headbutting a grocery bag full of daikon radishes. Ten minutes later, standing in front of his new department manager Buchō Takahashi, Leo beams, extends a hand, and proudly introduces himself: 'Hajimemashite! Watashi wa Reo-san desu!' Buchō Takahashi's eyebrow rises two polite millimeters. Beside Leo, Mika coughs gently into her fist and whispers: 'Never call yourself -san—you basically just introduced yourself as Mr. Awesome Leo.'",
    },
    sections: [
      {
        id: "self-introductions",
        heading: "The Three-Line Self-Introduction & the Magic of よろしくお願いします",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Introducing yourself in Japanese is wonderfully structured—a tidy three-line script that works at offices, cafés, language exchanges, and neighbor doors alike. Line one is **はじめまして** (hajimemashite, literally 'for the first time'—the polite 'Nice to meet you' used exclusively the *very first time* you meet someone). Line two is your name: **レオです** (I'm Leo) or more formally **レオと申します** (I am called Leo).",
              "Line three is the single most versatile phrase in the Japanese language: **よろしくお願いします** (yoroshiku onegaishimasu). Textbooks translate it as 'Pleased to meet you,' which captures about 10% of its soul. Literally it means something like 'Please treat me kindly / I'm putting myself in your good hands.' You say it when meeting someone new, when starting a project with teammates, when handing over a form at city hall, and at the bottom of almost every Japanese email. When in doubt, a warm よろしくお願いします works social miracles.",
              "And about that bow? Relax—nobody expects a newcomer to measure angles with a protractor. A calm, unhurried nod from the neck and shoulders (about 15 degrees for casual greetings, 30 degrees for formal introductions) while keeping your eyes slightly lowered is all it takes—and definitely check for daikon radishes first.",
            ],
          },
          {
            type: "examples",
            title: "Your Clean, Natural Self-Introduction",
            items: [
              {
                jp: "はじめまして。レオです。よろしくお願いします。",
                markup: "はじめまして。レオです。よろしくお{願|ねが}いします。",
                en: "Nice to meet you. I'm Leo. Pleased to meet you / I'm in your care.",
                literal: "First-time. Leo am. Kindly please-request.",
                note: "Notice: no さん on your own name! Short, warm, and 100% natural.",
              },
              {
                jp: "カナダから来ました。",
                markup: "カナダから{来|き}ました。",
                en: "I came from Canada.",
                literal: "Canada-from came.",
                note: "Drop your own country or city before から来ました to add a great conversation starter.",
              },
              {
                jp: "こちらこそ、よろしくお願いします。",
                markup: "こちらこそ、よろしくお{願|ねが}いします。",
                en: "Likewise, pleased to meet you!",
                literal: "This-side precisely, kindly please-request.",
                note: "こちらこそ ('it is I who should say that!') is the gold-standard reply when someone says よろしくお願いします first.",
              },
            ],
          },
          {
            type: "pitfall",
            title: "Never Put 〜さん on Your Own Name!",
            wrong: {
              jp: "わたしはレオさんです。",
              markup: "わたしはレオさんです。",
              literal: "I am Honorable Mr. Leo.",
            },
            right: {
              jp: "わたしはレオです。",
              markup: "わたしはレオです。",
              en: "I am Leo.",
            },
            explanation:
              "Name suffixes like 〜さん show respect toward *someone else*. Attaching 〜さん to your own name sounds as though you are bowing to yourself in a mirror. Drop all suffixes when giving your own name.",
          },
        ],
      },
      {
        id: "name-suffixes",
        heading: "The Name-Suffix Map: 〜さん, 〜くん, 〜ちゃん, 〜先生, and 〜部長",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, calling a coworker 'Sarah' on day one is completely normal. In Japanese, calling someone by their bare name without a suffix (called 呼び捨て, yobisute) is reserved for very close friends, family, or anime rivals about to duel on a rooftop. Adding the right suffix is your instant politeness seatbelt.",
              "**〜さん (-san)** is the universal all-terrain default—like Mr./Ms., except gender-neutral and usable on both family names (高橋さん) and given names (美香さん, レオさん). When in doubt, use 〜さん and you will almost never go wrong. **〜ちゃん (-chan)** is warm and affectionate—used for young children, close friends (especially female friends), and beloved pets like もちちゃん. **〜くん (-kun)** is friendly and typically used for boys, younger male friends, or junior colleagues by a senior.",
              "**〜先生 (-sensei)** literally means 'one born before' and is used for teachers, doctors, lawyers, manga artists, and masters of a craft—you can even use it alone without a name ('Sensei!'). Finally, in offices, job titles act as built-in honorifics: **高橋部長** (Buchō Takahashi, Department Manager Takahashi) already carries high respect, so you never stack 〜さん on top of it (`高橋部長さん` is a classic double-honorific slip!).",
            ],
          },
          {
            type: "scene",
            title: "First Morning in the Shibuya Office",
            location: "Third-floor workspace, Shibuya",
            lines: [
              {
                speaker: "Leo",
                role: "second attempt, much calmer",
                jp: "はじめまして。レオです。カナダから来ました。よろしくお願いします。",
                markup: "はじめまして。レオです。カナダから{来|き}ました。よろしくお{願|ねが}いします。",
                en: "Nice to meet you. I'm Leo. I came from Canada. I look forward to working with you.",
                literal: "First-time. Leo am. Canada-from came. Kindly please-request.",
              },
              {
                speaker: "Buchō Takahashi",
                role: "smiling warmly",
                jp: "高橋です。こちらこそ、よろしくお願いしますね、レオさん。",
                markup: "{高橋|たかはし}です。こちらこそ、よろしくお{願|ねが}いしますね、レオさん。",
                en: "I'm Takahashi. Likewise, welcome aboard, Leo.",
                literal: "Takahashi am. This-side precisely, kindly please-request [warm], Leo-san.",
              },
              {
                speaker: "Mika",
                role: "whispering as they walk to Leo's desk",
                jp: "ナイスリカバリー！ちなみに、高橋さんは「高橋部長」って呼ぶといいよ。",
                markup:
                  "ナイスリカバリー！ちなみに、{高橋|たかはし}さんは「{高橋部長|たかはしぶちょう}」って{呼|よ}ぶといいよ。",
                en: "Nice recovery! By the way, it's good to call Takahashi 'Buchō Takahashi.'",
                literal:
                  "Nice recovery! Incidentally, Takahashi-san as-for 'Takahashi-manager' [quote] call-if good [emphasis].",
              },
              {
                speaker: "Leo",
                jp: "了解です！じゃあ「高橋部長さん」は…ダメですね？",
                markup: "{了解|りょうかい}です！じゃあ「{高橋部長|たかはしぶちょう}さん」は…ダメですね？",
                en: "Got it! So 'Buchō Takahashi-san' is... a no-go, right?",
                literal: "Understood is! Well-then 'Takahashi-manager-san' as-for... no-good is [right]?",
              },
            ],
            punchline:
              "Mika gives Leo a crisp thumbs-up: no self-san, no double-title, and zero headbutted vegetables.",
          },
        ],
      },
      {
        id: "daily-greetings",
        heading: "Around the Clock: Daily Greetings & the Magic of お疲れ様です",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Japanese greetings change cleanly with the sun—and with the doorway you are crossing. In the morning (roughly until 10:30 or 11:00 a.m.), say **おはようございます** (ohayō gozaimasu, polite) or casual **おはよう** to close friends. Fun cultural quirk: in workplaces, restaurants, and TV studios, coworkers often say おはようございます even at 3:00 p.m. when starting a shift together!",
              "From late morning until dusk, use **こんにちは** (konnichiwa, hello/good afternoon). After dark, switch to **こんばんは** (konbanwa, good evening). Notice that こんにちは and こんばんは are mostly used with neighbors, acquaintances, or shopkeepers—coworkers passing in the hallway during the day usually skip こんにちは and say **お疲れ様です** (otsukaresama desu, literally 'you must be tired from your hard work,' meaning everything from 'hi there!' to 'great work today!').",
              "When parting ways, textbook **さようなら** (sayōnara) actually carries a heavy, permanent ring—like 'farewell for a long time'—unless you are a schoolchild telling a teacher goodbye. Among friends, say **じゃあね** (see ya!) or **また明日** (mata ashita, see you tomorrow). At work, say **お先に失礼します** (osaki ni shitsurei shimasu, 'excuse me for leaving before you') while coworkers reply **お疲れ様でした** ('thanks for your hard work today!').",
            ],
          },
          {
            type: "examples",
            title: "Everyday Greetings You Will Hear Ten Times a Day",
            items: [
              {
                jp: "おはようございます！",
                markup: "おはようございます！",
                en: "Good morning! (polite)",
                literal: "Early exists [polite]!",
                note: "Drop ございます (`おはよう！`) only with close friends and family.",
              },
              {
                jp: "お疲れ様です！",
                markup: "お{疲|つか}れ{様|さま}です！",
                en: "Good work! / Hi! (at work or after an effort)",
                literal: "Honorable-tiredness is!",
                note: "Change です to でした (`お疲れ様でした`) when finishing up or leaving for the day.",
              },
              {
                jp: "また明日！",
                markup: "また{明日|あした}！",
                en: "See you tomorrow!",
                literal: "Again tomorrow!",
                note: "Much warmer and more natural among friends than さようなら.",
              },
              {
                jp: "おやすみなさい。",
                markup: "おやすみなさい。",
                en: "Good night.",
                literal: "Honorable-rest please-do.",
                note: "Said right before going to bed (not as an evening greeting—use こんばんは for arriving at night).",
              },
            ],
          },
        ],
      },
      {
        id: "home-and-meal-rituals",
        heading: "Doorways & Dinner Tables: The Mini-Rituals of Daily Life",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "One of the warmest things about living in Japan is how small everyday transitions have matching call-and-response phrases. You do not need to invent small talk—the language hands you a cozy pair of lines for every doorway and meal.",
              "When you leave home in the morning, call out **いってきます** (ittekimasu, literally 'I'll go and come back'). Whoever stays behind replies **いってらっしゃい** (itterasshai, 'please go and return safely'). When you walk back through the front door at night, announce **ただいま** (tadaima, 'I'm home!'), and the room replies **おかえりなさい** (okaerinasai, or casual おかえり, 'welcome back!').",
              "At every meal—even a solo convenience-store rice ball—people clasp their hands lightly and say **いただきます** (itadakimasu, 'I humbly receive [this food and the effort behind it]'). After the last bite, say **ごちそうさまでした** (gochisōsama deshita, 'thank you for the feast')—whether to a Michelin chef, a friend who cooked pasta, or the udon-shop staff as you head out the door.",
            ],
          },
          {
            type: "scene",
            title: "Returning to Kissaten Kohaku at Dusk",
            location: "Entrance of Kissaten Kohaku, 6:45 p.m.",
            lines: [
              {
                speaker: "Leo",
                role: "pushing open the wooden door, exhausted but beaming",
                jp: "こんばんは！…あ、ただいま？",
                markup: "こんばんは！…あ、ただいま？",
                en: "Good evening! ...Oh, wait—I'm home?",
                literal: "Good-evening! ...Ah, just-now [I'm home]?",
              },
              {
                speaker: "Kenji-san",
                role: "laughing behind the siphon",
                jp: "はは、おかえり、レオさん。初日お疲れ様でした！",
                markup: "はは、おかえり、レオさん。{初日|しょにち}お{疲|つか}れ{様|さま}でした！",
                en: "Haha, welcome back, Leo. Great job on your first day!",
                literal: "Haha, welcome-back, Leo-san. First-day good-work was!",
              },
              {
                speaker: "Leo",
                role: "putting his hands together over a warm mug of cocoa",
                jp: "ありがとうございます！いただきます！",
                markup: "ありがとうございます！いただきます！",
                en: "Thank you so much! Let's eat / I humbly receive!",
                literal: "Thank-you-very-much! Humbly-receive!",
              },
            ],
            punchline:
              "Even Mochi gives a slow, dignified blink from the counter—which Kenji-san translates as 'otsukaresama.'",
          },
          {
            type: "callout",
            kind: "culture",
            title: "The Magic Trio of すみません",
            body: "If you could pack only one phrase for Tokyo, pack **すみません** (sumimasen). It means 'Excuse me' (to call a server or slip past someone on a train), 'I'm sorry' (for a small bump), and even a humble 'Thank you' (when someone goes out of their way to hold an elevator for you).",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "はじめまして",
        reading: "はじめまして",
        meaning: "nice to meet you (first time)",
        note: "Only used the very first time you meet someone.",
      },
      {
        word: "よろしくお願いします",
        reading: "よろしくおねがいします",
        meaning: "pleased to meet you / please treat me well",
        note: "Essential for introductions, teamwork, and requests.",
      },
      {
        word: "こちらこそ",
        reading: "こちらこそ",
        meaning: "likewise / it is I who should say so",
        note: "Natural reply to よろしくお願いします or ありがとう.",
      },
      {
        word: "おはようございます",
        reading: "おはようございます",
        meaning: "good morning (polite)",
        note: "Also used at the start of work shifts.",
      },
      {
        word: "お疲れ様です",
        reading: "おつかれさまです",
        meaning: "good work / hello (workplace)",
        note: "Past tense お疲れ様でした when finishing up.",
      },
      {
        word: "すみません",
        reading: "すみません",
        meaning: "excuse me / sorry / thank you",
        note: "All-purpose polite opener in public.",
      },
      {
        word: "いただきます",
        reading: "いただきます",
        meaning: "thank you for the meal (before eating)",
        note: "Literally 'I humbly receive.'",
      },
      { word: "ただいま", reading: "ただいま", meaning: "I'm home!", note: "Answered with おかえりなさい / おかえり." },
      {
        word: "部長",
        reading: "ぶちょう",
        meaning: "department manager",
        note: "Job titles replace 〜さん: 高橋部長.",
      },
    ],
    miniChecks: [
      {
        id: "l6-q1",
        prompt: "Which of the following is the ONLY natural way for Leo to introduce himself?",
        choices: [
          "はじめまして。レオさんです。",
          "はじめまして。レオです。よろしくお願いします。",
          "はじめまして。レオ先生です。",
          "さようなら。レオです。",
        ],
        answerIndex: 1,
        explanation:
          "Never attach 〜さん or other honorific suffixes to your own name! Use your bare name followed by です and よろしくお願いします.",
      },
      {
        id: "l6-q2",
        prompt: "You pass a coworker in the office hallway at 2:00 p.m. What is the most natural greeting?",
        choices: ["さようなら！", "おやすみなさい！", "お疲れ様です！", "いただきます！"],
        answerIndex: 2,
        explanation:
          "お疲れ様です (otsukaresama desu) is the everyday workplace greeting for acknowledging coworkers throughout the day.",
      },
      {
        id: "l6-q3",
        prompt: "When someone walks through the front door and calls out ただいま！, how do you reply?",
        contextJp: "ただいま！",
        contextMarkup: "ただいま！",
        choices: ["いってらっしゃい！", "おかえりなさい！", "ごちそうさまでした！", "はじめまして！"],
        answerIndex: 1,
        explanation:
          "ただいま ('I'm home!') is always paired with おかえりなさい / おかえり ('Welcome back!'). いってらっしゃい pairs with いってきます when leaving.",
      },
      {
        id: "l6-q4",
        prompt: "Why is calling your manager 高橋部長さん considered a mistake?",
        choices: [
          "部長 is only used for teachers",
          "Job titles like 部長 already serve as honorifics, so adding さん doubles them up",
          "You should always call managers 〜ちゃん instead",
          "Family names cannot take suffixes in Japanese",
        ],
        answerIndex: 1,
        explanation:
          "Titles like 部長 (department manager) and 先生 (teacher) already carry respect on their own—use 高橋部長 (or 高橋さん), never 高橋部長さん.",
      },
    ],
    takeaway:
      "You now have the social toolkit for greetings, doorways, meals, name suffixes, and polished introductions. Next up in Lesson 7: your very first full Japanese sentence structure—and why Leo announces 'I am an iced coffee' at Kissaten Kohaku!",
    practiceTools: [
      {
        file: "goi.html",
        name: "Goi",
        action: "Practice N5 everyday words",
        reason: "Reinforce everyday N5 greetings, people words, and polite phrases in quick multiple-choice rounds.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Look up greeting expressions",
        reason: "Check readings, nuances, and example sentences for phrases like よろしく, お疲れ様, and すみません.",
      },
      {
        file: "eawase.html",
        name: "Eawase",
        action: "Play a vocabulary matching board",
        reason: "Pair everyday N5 Japanese expressions with their kana readings or meanings.",
      },
    ],
  },

  "japanese-sentence-architecture": {
    slug: "japanese-sentence-architecture",
    hook: {
      setting: "7:35 p.m. · A laminated placemat and two colored pens at Kissaten Kohaku",
      text: "Now that Leo can introduce himself and order iced coffee without declaring he *is* one, he tries reading a slightly longer sentence from a travel brochure—and immediately feels his brain flip upside down. 'I went to Kyoto with Mika yesterday by bullet train' comes out in Japanese with 'yesterday' first, 'Mika-with' second, 'bullet-train-by' third, 'Kyoto-to' fourth, and the actual verb 'went' strolling in dead last like a rock star arriving forty minutes late to its own concert. 'Wait,' Leo says, tapping the page. 'Why is everything backwards?!' Mika flips a paper napkin over, draws four little luggage tags, and smiles. 'It's not backwards, Leo. English uses word order to tell you who did what. Japanese uses nametags.'",
    },
    sections: [
      {
        id: "verb-at-the-end",
        heading: "Rule #1 of Japanese Architecture: The Verb Always Closes the Show",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, we use **SVO** order (Subject – Verb – Object): 'Leo **eats** ramen.' The verb bursts onto the stage in slot two. Japanese uses **SOV** order (Subject – Object – Verb): 'Leo ramen **eats**' (レオはラーメンを**食べます**). In fact, almost every Japanese sentence—whether it is three words long or thirty—saves its main **predicate** (the verb, adjective, or です) for the very last slot.",
              "At first, waiting until the end feels suspenseful. Think of it like painting a stage backdrop before the actor performs: first Japanese sets the **when** (昨日, yesterday), the **who** (美香さんと, with Mika), the **where** (吉祥寺で, in Kichijōji), and the **what** (ラーメンを, ramen)—and then, once the whole scene is vividly lit in your mind, the final word drops the punchline: **食べました** (ate) or **食べませんでした** (didn't eat)!",
              "This reveals the #1 listening habit for every Japanese learner: **always listen all the way to the very last syllable!** Because negation (`〜ません`), past tense (`〜ました`), politeness (`です / ます`), and question marks (`か`) all live at the very end of the sentence, a single ending flips the entire movie—from 'I'm going' (`行きます`) to 'I'm *not* going' (`行きません`) to 'Are we going?' (`行きますか`).",
            ],
          },
          {
            type: "examples",
            title: "Watch the Final Word Flip the Entire Sentence",
            items: [
              {
                jp: "レオはラーメンを食べます。",
                markup: "レオはラーメンを{食|た}べます。",
                en: "Leo eats / will eat ramen.",
                literal: "Leo [topic] ramen [object] eats.",
                note: "Verb sits at the very end: 食べます (polite affirmative).",
              },
              {
                jp: "レオはラーメンを食べません。",
                markup: "レオはラーメンを{食|た}べません。",
                en: "Leo does not eat ramen.",
                literal: "Leo [topic] ramen [object] not-eat.",
                note: "Same first seven characters—only the final ending flips it negative!",
              },
              {
                jp: "レオはラーメンを食べましたか。",
                markup: "レオはラーメンを{食|た}べましたか。",
                en: "Did Leo eat ramen?",
                literal: "Leo [topic] ramen [object] ate [question]?",
                note: "Past tense (ました) + question marker (か) stack neatly at the tail.",
              },
              {
                jp: "昨日、カフェでコーヒーを飲みました。",
                markup: "{昨日|きのう}、カフェでコーヒーを{飲|の}みました。",
                en: "Yesterday, I drank coffee at a café.",
                literal: "Yesterday, café-at coffee [object] drank.",
                note: "Notice the clean movie order: When → Where → What → Action!",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Why Japanese Never Needs 'Do You...?' Word-Order Gymnastics",
            body: "In English, turning 'You eat ramen' into a question forces you to invent a helper word 'do' and shuffle the front of the sentence ('Do you eat ramen?'). In Japanese, nothing moves! You just clip か onto the end of the sentence—and the whole thing becomes a polite question.",
          },
        ],
      },
      {
        id: "particles-as-nametags",
        heading: "Rule #2: Particles Are Nametags—Not Prepositions!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, word order is a strict traffic cop. Swap two nouns in 'The cat chased the mouse' and suddenly you have a horror movie: 'The mouse chased the cat.' Why? Because English relies on *position* to show who is doing the chasing and who is running for its life.",
              "Japanese solves the same problem with **particles** (助詞, joshi)—tiny one- or two-kana nametags clipped onto the **back** of a noun (so they are technically *postpositions*, never prepositions). Each nametag announces that noun's exact job in the sentence:\n• **は** says 'Here is our topic'.\n• **が** says 'Spotlight on this actor'.\n• **を** says 'This is the direct object being acted on'.\n• **で** says 'Here is the stage where the action happens'.\n• **に** says 'Here is the time point or destination'.",
              "Because every noun wears its own nametag, Japanese word order before the verb is remarkably flexible! Whether you say `昨日、カフェでコーヒーを飲みました` (Yesterday, at the café, coffee I drank) or `カフェで昨日コーヒーを飲みました` (At the café, yesterday, coffee I drank), the nametags keep the meaning 100% clear. You simply put whatever you want to emphasize earlier—and let the verb close the door at the end.",
            ],
          },
          {
            type: "pitfall",
            title: "Putting the Particle in Front Like an English Preposition",
            wrong: {
              jp: "でカフェをコーヒー飲みました。",
              markup: "でカフェをコーヒー{飲|の}みました。",
              literal: "At café [object] coffee drank (particles attached to the wrong side!).",
            },
            right: {
              jp: "カフェでコーヒーを飲みました。",
              markup: "カフェでコーヒーを{飲|の}みました。",
              en: "I drank coffee at the café.",
            },
            explanation:
              "Japanese particles ALWAYS follow the word they tag: `カフェ + で` (at the café) and `コーヒー + を` (coffee as object). Think of every particle as a trailer hitched behind its noun.",
          },
          {
            type: "scene",
            title: "The Luggage-Tag Experiment",
            location: "Counter at Kissaten Kohaku",
            lines: [
              {
                speaker: "Mika",
                role: "pointing at her napkin sketch",
                jp: "ほら、「もちが魚を食べた」と「魚をもちが食べた」、どっちも同じ意味だよ。",
                markup:
                  "ほら、「もちが{魚|さかな}を{食|た}べた」と「{魚|さかな}をもちが{食|た}べた」、どっちも{同|おな}じ{意味|いみ}だよ。",
                en: "Look: 'Mochi-ga fish-o ate' and 'fish-o Mochi-ga ate' mean the exact same thing.",
                literal:
                  "Look, 'Mochi[subject] fish[object] ate' and 'fish[object] Mochi[subject] ate', both same meaning is [emphasis].",
              },
              {
                speaker: "Leo",
                jp: "おお！名札がついているから、魚がもちを食べたりしないんですね！",
                markup: "おお！{名札|なふだ}がついているから、{魚|さかな}がもちを{食|た}べたりしないんですね！",
                en: "Whoa! Because the nametags are attached, the fish never accidentally eats Mochi!",
                literal: "Oh! Nametags attached-are because, fish[subject] Mochi[object] eat-etc doesn't [right]!",
              },
              {
                speaker: "Kenji-san",
                role: "glancing at Mochi",
                jp: "もちが魚に食べられる日は来ないと思うよ。",
                markup: "もちが{魚|さかな}に{食|た}べられる{日|ひ}は{来|こ}ないと{思|おも}うよ。",
                en: "I don't think the day a fish eats Mochi will ever come.",
                literal: "Mochi [subject] fish-by is-eaten day as-for, doesn't-come [quote] think [emphasis].",
              },
            ],
            punchline:
              "Mochi flicks one ear from his cushion, completely secure at the top of the Kichijōji food chain.",
          },
        ],
      },
      {
        id: "modifiers-come-before",
        heading: "Rule #3: Descriptions Always Stand in Front of What They Describe",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "There is one more architectural rule that makes Japanese delightfully consistent from Lesson 1 all the way to JLPT N1: **every modifier comes BEFORE the noun it describes.**",
              "In English, short adjectives go in front ('hot coffee'), while longer descriptions go behind ('the coffee *that Kenji-san brewed this morning*'). Japanese refuses to split the rule in two. Whether your description is a single adjective (`熱いコーヒー`, hot coffee), a possessive noun (`健司さんのコーヒー`, Kenji-san's coffee), or a full mini-sentence later in N4 (`健司さんが今朝いれたコーヒー`, the-Kenji-san-this-morning-brewed coffee), **every single description lines up politely in front of the noun.**",
              "Once you internalize these three pillars—**(1) Verb at the end, (2) Particles trail their nouns like nametags, and (3) Descriptions always precede their nouns**—you hold the complete architectural blueprint of Japanese. Everything in JLPT N5 through N1 is just snapping richer vocabulary and endings onto this exact same clean frame.",
            ],
          },
          {
            type: "examples",
            title: "Modifiers Lining Up in Front of the Noun",
            items: [
              {
                jp: "おいしいコーヒー",
                markup: "おいしいコーヒー",
                en: "Delicious coffee.",
                literal: "Delicious coffee.",
                note: "Adjective sits directly in front of the noun.",
              },
              {
                jp: "吉祥寺の小さいカフェ",
                markup: "{吉祥寺|きちじょうじ}の{小|ちい}さいカフェ",
                en: "A small café in Kichijōji.",
                literal: "Kichijōji's small café.",
                note: "Multiple modifiers stack from broader context (Kichijōji) to closer detail (small) right before カフェ.",
              },
              {
                jp: "美香さんの新しい本",
                markup: "{美香|みか}さんの{新|あたら}しい{本|ほん}",
                en: "Mika's new book.",
                literal: "Mika-san's new book.",
                note: "Possessive の + adjective 新しい both stand in front of 本.",
              },
            ],
          },
        ],
      },
      {
        id: "ready-for-n5",
        heading: "Stage 1 Complete: Ready for Stage 2 (JLPT N5)!",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Pause for a second and look at how far you have come in just eight lessons. You can tell hiragana, katakana, and kanji apart on sight; clap out mora beats, small っ, and long vowels; read voiced dakuten, glides, and katakana loanwords; hear pitch accent and whispered vowels; spot kanji radicals; type Japanese with an IME; navigate daily greetings and name suffixes; build X は Y です sentences; and see the three-part blueprint behind every Japanese sentence.",
              "You are officially past absolute Zero. In **Stage 2 (JLPT N5)**—starting right now in Lesson 9—we walk straight into the Great は vs. が Muffin Trial at Kissaten Kohaku and bring your nametag particles to life!",
            ],
          },
          {
            type: "scene",
            title: "Closing the Stage 1 Notebook",
            location: "Kissaten Kohaku, 8:00 p.m.",
            lines: [
              {
                speaker: "Leo",
                role: "drawing a tiny star at the bottom of his page",
                jp: "動詞は最後、助詞は名札、説明は前…これだけなら覚えられます！",
                markup:
                  "{動詞|どうし}は{最後|さいご}、{助詞|じょし}は{名札|なふだ}、{説明|せつめい}は{前|まえ}…これだけなら{覚|おぼ}えられます！",
                en: "Verb at the end, particles are nametags, descriptions in front... if that's the blueprint, I can totally remember this!",
                literal:
                  "Verb as-for last, particles as-for nametags, description as-for front... this-only-if can-remember!",
              },
              {
                speaker: "Mika",
                jp: "完璧！じゃあ明日からいよいよN5編だね。",
                markup: "{完璧|かんぺき}！じゃあ{明日|あした}からいよいよN5{編|へん}だね。",
                en: "Perfect! Then starting tomorrow, it's finally time for the N5 chapter.",
                literal: "Perfection! Well-then tomorrow-from at-last N5-arc is [right].",
              },
              {
                speaker: "Kenji-san",
                role: "wiping down the muffin dome",
                jp: "おっと、明日の朝までに抹茶マフィンを焼いておかないと。",
                markup: "おっと、{明日|あした}の{朝|あさ}までに{抹茶|まっちゃ}マフィンを{焼|や}いておかないと。",
                en: "Oops—I'd better bake the matcha muffins by tomorrow morning.",
                literal: "Oops, tomorrow's morning-by matcha-muffin [object] bake-in-advance must.",
              },
            ],
            punchline:
              "Nobody yet suspects that one of tomorrow's matcha muffins is about to vanish—and trigger the greatest particle courtroom drama in Kichijōji history.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "動詞", reading: "どうし", meaning: "verb", note: "Lives at the very end of a Japanese sentence." },
      {
        word: "助詞",
        reading: "じょし",
        meaning: "particle",
        note: "Literally 'helping word'—the nametag attached after a noun.",
      },
      {
        word: "名札",
        reading: "なふだ",
        meaning: "nametag",
        note: "Helpful metaphor for how Japanese particles work.",
      },
      { word: "最後", reading: "さいご", meaning: "the end, last", note: "動詞は最後 (the verb comes last)." },
      {
        word: "説明",
        reading: "せつめい",
        meaning: "explanation, description",
        note: "Modifiers always precede the noun they describe.",
      },
      {
        word: "昨日",
        reading: "きのう",
        meaning: "yesterday",
        note: "Time words naturally sit near the start of a sentence.",
      },
      { word: "魚", reading: "さかな", meaning: "fish", note: "Mochi's favorite direct object (魚を)." },
      { word: "新しい", reading: "あたらしい", meaning: "new", note: "Stands directly in front of nouns: 新しい本." },
    ],
    miniChecks: [
      {
        id: "l8-q1",
        prompt: "In standard Japanese sentence order (SOV), where does the main verb or predicate belong?",
        choices: [
          "Right after the topic, just like English",
          "At the very beginning of the sentence",
          "At the very end of the sentence",
          "Directly before the particle を",
        ],
        answerIndex: 2,
        explanation:
          "Japanese is a verb-final (SOV) language—the verb, adjective, or です closes the sentence and carries tense, negation, and politeness.",
      },
      {
        id: "l8-q2",
        prompt: "Why is it especially important to listen all the way to the very end of a Japanese sentence?",
        contextJp: "レオはラーメンを食べませんでした。",
        contextMarkup: "レオはラーメンを{食|た}べませんでした。",
        choices: [
          "Because the subject is always at the end",
          "Because negation, past tense, politeness, and question markers all attach at the end",
          "Because Japanese speakers whisper the first half of sentences",
          "Because katakana words only appear at the end",
        ],
        answerIndex: 1,
        explanation:
          "The final verb ending tells you whether the action happened, didn't happen, is polite, or is a question—so the ending can flip the whole meaning.",
      },
      {
        id: "l8-q3",
        prompt: "Why do `もちが魚を食べた` and `魚をもちが食べた` both mean 'Mochi ate the fish'?",
        choices: [
          "Because fish cannot eat cats in Japanese grammar",
          "Because the particles が (subject) and を (object) follow their nouns like nametags, preserving each noun's role",
          "Because Japanese ignores all word order rules, including verb placement",
          "Because を always marks the subject",
        ],
        answerIndex: 1,
        explanation:
          "Particles trail behind their nouns like nametags—so even when you shift nouns before the verb for emphasis, が still marks Mochi as the doer and を still marks the fish as the object.",
      },
      {
        id: "l8-q4",
        prompt: "Where do modifiers (adjectives, possessives, and longer descriptions) go in Japanese?",
        choices: [
          "Short adjectives go before the noun, long descriptions go after",
          "All modifiers go after the noun",
          "Every modifier—short or long—comes BEFORE the noun it describes",
          "Modifiers always go after the verb",
        ],
        answerIndex: 2,
        explanation:
          "Japanese is 100% consistent: every modifier—whether a single adjective (新しい本) or a whole clause—stands in front of the noun it modifies.",
      },
    ],
    takeaway:
      "Verb at the end, particles as trailing nametags, and descriptions in front of nouns: with Stage 1 (Zero) complete, you are ready to step into Stage 2 (JLPT N5) and solve the Great は vs. が Muffin Trial!",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "Fumitoki",
        action: "Break down a full sentence",
        reason:
          "Paste any Japanese sentence from today's lesson into Fumitoki to see nouns, particles, and the final verb highlighted cleanly.",
      },
      {
        file: "kotoba.html",
        name: "Kotoba",
        action: "Inspect words & examples",
        reason: "Look up any new word and see how modifiers and particles line up in real example sentences.",
      },
      {
        file: "shiryo.html",
        name: "Shiryō",
        action: "Preview the Particles cheatsheet",
        reason: "Get a bird's-eye glimpse of the core Japanese nametag particles before diving into Stage 2 (N5).",
      },
    ],
  },
};
