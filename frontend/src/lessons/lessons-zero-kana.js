// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "hiragana-part-1": {
    slug: "hiragana-part-1",
    hook: {
      setting: "7:40 a.m. · A sunny corner booth at Kissaten Kohaku, notebook spread open",
      text: "After surviving his convenience-store rice ball in Lesson 1, Leo decides it is time to stop staring at hiragana like decorative spaghetti and actually read them. He opens a fresh notebook page, draws a brave little grid, and immediately whispers, 'Forty-six characters? That's almost two English alphabets!' Across the table, Mika slides her iced tea over and taps the first five boxes. 'Relax,' she says. 'You don't learn forty-six random shapes. You learn five vowels, then plug consonants onto them like a vending machine—and every single character looks like a tiny doodle. By the bottom of this coffee, you'll already be reading すし, ねこ, and さかな.'",
    },
    sections: [
      {
        id: "vowels-a-to-o",
        heading: "The Five Anchors: あ・い・う・え・お",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Everything in Japanese pronunciation rests on five pure, steady vowels in this exact order: **あ (a), い (i), う (u), え (e), お (o)**. Unlike English—where the single letter 'a' changes its mind in 'cat,' 'cake,' 'car,' and 'call'—each Japanese vowel keeps one loyal sound forever. Master these five shapes first, because every other row in the entire syllabary simply sticks a consonant in front of them.",
              "Use the interactive visual cards below! Switch between **Side by side** and **Overlapped** mode to see how each kana's brushstrokes trace its memory image, and click the speaker button on any card to hear it out loud.",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 1 · The Five Vowels (あ・い・う・え・お)",
            subtitle: "Toggle Side by side or Overlapped to compare each hiragana shape directly with its visual cue.",
            chars: ["あ", "い", "う", "え", "お"],
          },
          {
            type: "examples",
            title: "Your First Real Japanese Words Using Only Vowels!",
            items: [
              {
                jp: "あい",
                markup: "あい",
                en: "Love.",
                literal: "a-i (love).",
                note: "Two characters in, and you can already read the word for 'love' (愛).",
              },
              {
                jp: "いえ",
                markup: "いえ",
                en: "House, home.",
                literal: "i-e (house).",
                note: "Two crisp beats: い · え (never blur it into 'ye').",
              },
              {
                jp: "あお",
                markup: "あお",
                en: "Blue.",
                literal: "a-o (blue).",
                note: "Bonus: Japan also calls green traffic lights あお (青)!",
              },
              {
                jp: "うえ",
                markup: "うえ",
                en: "Up, above, on top.",
                literal: "u-e (top).",
                note: "You'll see うえ (上) constantly on elevator buttons and directions.",
              },
            ],
          },
        ],
      },
      {
        id: "k-and-s-rows",
        heading: "Keys, Koi & Fishing Hooks: The K-Row (か–こ) and S-Row (さ–そ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now watch the vending-machine magic kick in. Put **K** in front of あ・い・う・え・お and you get **か (ka), き (ki), く (ku), け (ke), こ (ko)**. Notice how clean and playful their silhouettes are: き looks like an antique skeleton key, く is a cuckoo's open beak, and こ is two koi fish swimming in parallel.",
              "Next, put **S** in front of the five vowels and you get **さ (sa), し (shi), す (su), せ (se), そ (so)**. Watch the one friendly sound shift: Japanese has no 'si' sound, so the second character is always **し (shi)**—a smooth fishing hook (`she` caught a fish!). Also compare **き** (two crossbars like key teeth) with **さ** (only one crossbar): counting the bars keeps them apart instantly.",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 2 · The K-Row (か・き・く・け・こ)",
            chars: ["か", "き", "く", "け", "こ"],
          },
          {
            type: "kanaGrid",
            title: "Row 3 · The S-Row (さ・し・す・せ・そ)",
            chars: ["さ", "し", "す", "せ", "そ"],
          },
          {
            type: "examples",
            title: "Menu & Street Words Unlocked by K + S",
            items: [
              {
                jp: "すし",
                markup: "すし",
                en: "Sushi.",
                literal: "su-shi.",
                note: "Looping swing す + fishing hook し = your first restaurant sign!",
              },
              {
                jp: "かさ",
                markup: "かさ",
                en: "Umbrella.",
                literal: "ka-sa.",
                note: "Essential Tokyo survival vocabulary—especially in June.",
              },
              {
                jp: "いす",
                markup: "いす",
                en: "Chair.",
                literal: "i-su.",
                note: "Two eels い + looping swing す.",
              },
              {
                jp: "さけ",
                markup: "さけ",
                en: "Salmon (or Japanese sake, depending on pitch & context).",
                literal: "sa-ke.",
                note: "One-bar さ + cider keg け.",
              },
            ],
          },
        ],
      },
      {
        id: "t-and-n-rows",
        heading: "Tsunamis, Tacos & Neko: The T-Row (た–と) and N-Row (な–の)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Slide into the **T-row**: **た (ta), ち (chi), つ (tsu), て (te), と (to)**. Two gentle phonetic shifts live here: instead of 'ti' and 'tu,' Japanese uses **ち (chi)** (a cheerful number 5!) and **つ (tsu)** (one curling tsunami wave!). Meanwhile **た** literally wears a little 't' on the left and a taco shell on the right, and **と** is a big toe with a tiny splinter poking in.",
              "Finally, finish Part 1 with the **N-row**: **な (na), に (ni), ぬ (nu), ね (ne), の (no)**. Every single one is pure visual gold: **に** is a straight leg with a kneecap (`こ`), **ぬ** is chopsticks twirling a loop of noodles, **ね** is a cat (neko) curled up beside a post, and **の** is a giant circular 'NO!' sign. With just twenty-five characters, you can already read dozens of real Japanese words!",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 4 · The T-Row (た・ち・つ・て・と)",
            chars: ["た", "ち", "つ", "て", "と"],
          },
          {
            type: "kanaGrid",
            title: "Row 5 · The N-Row (な・に・ぬ・ね・の)",
            chars: ["な", "に", "ぬ", "ね", "の"],
          },
          {
            type: "pitfall",
            title: "Flipping さ (sa) and ち (chi)",
            wrong: {
              jp: "さ (sa) curves right? No—that's ち!",
              markup: "さ (sa) curves right? No—that's ち!",
              literal: "Confusing the mirror-image curves of さ and ち.",
            },
            right: {
              jp: "さかな (fish) ／ ちず (map)",
              markup: "さかな (fish) ／ ちず (map)",
              en: "さ opens to the left; ち opens to the right like the number 5!",
            },
            explanation:
              "Because さ and ち are nearly mirror images, use the number-5 trick: ち literally looks like a handwritten '5' (five cheerleaders = chi!), while さ curves back to the left.",
          },
          {
            type: "scene",
            title: "Reading Real Words Over Morning Toast",
            location: "Corner booth, Kissaten Kohaku",
            lines: [
              {
                speaker: "Mika",
                role: "writing three words on a napkin",
                jp: "はい、テスト！これと、これと、これ、読める？",
                markup: "はい、テスト！これと、これと、これ、{読|よ}める？",
                en: "Okay, pop quiz! Can you read this one, this one, and this one?",
                literal: "Yes, test! This-and, this-and, this, can-read?",
              },
              {
                speaker: "Leo",
                role: "sounding them out with widening eyes",
                jp: "ね・こ…ねこ！い・ぬ…いぬ！さ・か・な…さかな！",
                markup: "ね・こ…ねこ！い・ぬ…いぬ！さ・か・な…さかな！",
                en: "Ne-ko... cat! I-nu... dog! Sa-ka-na... fish!",
                literal: "Cat! Dog! Fish!",
              },
              {
                speaker: "Kenji-san",
                role: "setting down a plate of buttered toast",
                jp: "おお、もう半分マスターしたね。もちも嬉しそうだよ。",
                markup: "おお、もう{半分|はんぶん}マスターしたね。もちも{嬉|うれ}しそうだよ。",
                en: "Whoa, you've already mastered half of hiragana. Even Mochi looks pleased.",
                literal: "Oh, already half mastered [right]. Mochi also happy-looks [emphasis].",
              },
            ],
            punchline:
              "Leo points at Mochi and whispers 'ね・こ!'—officially reading his first live Japanese noun in the wild.",
          },
        ],
      },
      {
        id: "handwriting-vs-fonts",
        heading: "Font Surprise: Why き and さ Sometimes Look Connected",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "One quick heads-up before you finish Part 1: depending on the Japanese font you see on a website or book cover, **き** and **さ** can appear in two slightly different outfits. In printed computer fonts (like Gothic sans-serif), the bottom curve often connects into a continuous loop. In handwriting and textbook serif fonts, there is a small brush-lift gap between the slanted stroke and the bottom curve. Both are 100% the exact same character—test it yourself by switching the **Japanese fonts** picker inside **Reader options** at the top of this page!",
            ],
          },
          {
            type: "scene",
            title: "Switching Fonts Like a Pro",
            location: "Kissaten Kohaku counter",
            lines: [
              {
                speaker: "Leo",
                jp: "あ！メニューの「き」はつながっているのに、ノートのは切れていますね。",
                markup: "あ！メニューの「き」はつながっているのに、ノートのは{切|き}れていますね。",
                en: "Oh! The き on the menu is connected, while the one in my notebook has a gap!",
                literal: "Ah! Menu's 'ki' as-for connected-is despite, notebook's one as-for separated-is [right].",
              },
              {
                speaker: "Mika",
                jp: "英語の「a」と「ɑ」みたいなものだよ。すぐ慣れるから大丈夫！",
                markup: "{英語|えいご}の「a」と「ɑ」みたいなものだよ。すぐ{慣|な}れるから{大丈夫|だいじょうぶ}！",
                en: "It's just like printed 'a' vs. handwritten 'ɑ' in English. You'll get used to it right away!",
                literal: "English's 'a' and 'ɑ' like thing is [emphasis]. Soon get-used-to because okay!",
              },
              {
                speaker: "Leo",
                jp: "たしかに！英語の「a」も二つありますね。",
                markup: "たしかに！{英語|えいご}の「a」も{二|ふた}つありますね。",
                en: "True! English really does have two different 'a' shapes too.",
                literal: "Indeed! English's 'a' also two exist [right].",
              },
            ],
            punchline:
              "Once Leo realizes English has two completely different lowercase 'a' shapes too, Japanese fonts suddenly feel way more reasonable.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "あい", reading: "あい", meaning: "love", note: "Read with just the vowel row: あ + い." },
      { word: "いえ", reading: "いえ", meaning: "house, home", note: "い + え (two even beats)." },
      { word: "すし", reading: "すし", meaning: "sushi", note: "す + し." },
      { word: "かさ", reading: "かさ", meaning: "umbrella", note: "か + さ." },
      { word: "ねこ", reading: "ねこ", meaning: "cat", note: "ね (curled cat) + こ (koi)." },
      { word: "いぬ", reading: "いぬ", meaning: "dog", note: "い (eels) + ぬ (noodles)." },
      { word: "さかな", reading: "さかな", meaning: "fish", note: "さ + か + な." },
      { word: "くつ", reading: "くつ", meaning: "shoes", note: "く (beak) + つ (tsunami)." },
    ],
    miniChecks: [
      {
        id: "hk1-q1",
        prompt:
          "Which three syllables in the S-row and T-row do not follow the expected s/t + vowel spelling in this lesson?",
        choices: [
          "shi (し), chi (ち), and te (て)",
          "shi (し), chi (ち), and tsu (つ)",
          "sa (さ), chi (ち), and tsu (つ)",
          "shi (し), ta (た), and tsu (つ)",
        ],
        answerIndex: 1,
        explanation:
          "In the romanization used here, し, ち, and つ are written shi, chi, and tsu rather than si, ti, and tu.",
      },
      {
        id: "hk1-q2",
        prompt: "How can you tell さ (sa) and ち (chi) apart at a glance?",
        choices: [
          "さ has two crossbars and ち has one",
          "ち looks like a handwritten number 5 curving right, while さ curves left",
          "ち is always smaller than さ",
          "さ has a loop at the bottom",
        ],
        answerIndex: 1,
        explanation:
          "Think '5 cheerleaders = ち (chi)'—ち opens to the right like the digit 5, while さ curves back to the left.",
      },
      {
        id: "hk1-q3",
        prompt: "What real Japanese word do the hiragana ね + こ spell?",
        contextJp: "ねこ",
        contextMarkup: "ねこ",
        choices: ["Dog (inu)", "Fish (sakana)", "Cat (neko)", "Umbrella (kasa)"],
        answerIndex: 2,
        explanation: "ね (ne, curled cat beside a post) + こ (ko, koi fish) = ねこ (neko, cat)!",
      },
      {
        id: "hk1-q4",
        prompt: "Which visual cue helps you remember ぬ (nu)?",
        choices: [
          "A square corner",
          "Chopsticks twirling a loop of noodles",
          "A cuckoo's open beak",
          "Two parallel reeds",
        ],
        answerIndex: 1,
        explanation:
          "ぬ has a curly loop at the bottom right—just like chopsticks twirling noodles ('nu' for noodles!).",
      },
    ],
    takeaway:
      "You just conquered the first 25 hiragana (`あ` through `の`) and started reading real words like すし, ねこ, いぬ, and さかな! Next in Lesson 3, we finish the remaining 21 hiragana (`は` through `ん`) and defeat the famous hiragana lookalikes.",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Drill basic Hiragana",
        reason: "Practice recognizing your first 25 hiragana characters with instant feedback and audio.",
      },
      {
        file: "eawase.html",
        name: "Eawase",
        action: "Match Hiragana & Romaji cards",
        reason: "Switch Eawase to Syllabaries → Hiragana ↔ Romaji for a fun memory-matching round.",
      },
      {
        file: "shiryo.html",
        name: "Shiryō",
        action: "Open the Hiragana cheatsheet",
        reason: "Keep the full 46-character Hiragana chart handy as a visual reference while you study.",
      },
    ],
  },

  "hiragana-part-2": {
    slug: "hiragana-part-2",
    hook: {
      setting: "5:25 p.m. · A park bench in Inokashira Park as golden-hour light hits the pond",
      text: "Twenty-five hiragana down, twenty-one to go! Leo is feeling unstoppable as he sketches the H-row and M-row on a park bench—until he hits three characters that look like mischievous triplets wearing the exact same coat: わ, れ, and ね. Right next to them sit ぬ and め, followed by る and ろ. 'Hold on,' Leo laughs, holding his notebook at arm's length. 'Did the same calligrapher just get tired near the end and copy-paste his own homework?' Mika leans over, draws a tiny loop on ね, a kick on れ, and a round wasp belly on わ. 'Every single lookalike has one giveaway tail,' she promises. 'Spot the tail, and you'll finish all forty-six hiragana before sunset.'",
    },
    sections: [
      {
        id: "h-and-m-rows",
        heading: "Harbor Posts, Mount Fuji & Cows: The H-Row (は–ほ) and M-Row (ま–も)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start the second half of hiragana with the **H-row**: **は (ha), ひ (hi), ふ (fu), へ (he), ほ (ho)**. Notice the one gentle sound shift: the third character is **ふ (fu)**—pronounced by blowing softly between your lips, halfway between English 'fu' and 'hu,' and shaped like Mount Fuji flanked by two drifting clouds! Also spot the twins **は** and **ほ**: は has one horizontal bar on the right, while ほ puts on a second bar like a festive hat ('ho-ho!').",
              "Next comes the **M-row**: **ま (ma), み (mi), む (mu), め (me), も (mo)**. Look how friendly they are: **み** is literally a cursive '21' ('who just turned 21? Me!'), **む** is a cow saying 'moo,' **め** is an oval eye (`め` literally means 'eye'!), and **も** is し's fishing hook with two extra worms for *more* fish.",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 6 · The H-Row (は・ひ・ふ・へ・ほ)",
            subtitle: "Try Overlapped mode to see the exact difference between は (one bar) and ほ (two bars).",
            chars: ["は", "ひ", "ふ", "へ", "ほ"],
          },
          {
            type: "kanaGrid",
            title: "Row 7 · The M-Row (ま・み・む・め・も)",
            chars: ["ま", "み", "む", "め", "も"],
          },
          {
            type: "examples",
            title: "Everyday Words from the H + M Rows",
            items: [
              {
                jp: "はな",
                markup: "はな",
                en: "Flower (or nose, depending on pitch).",
                literal: "ha-na.",
                note: "Harbor post は + tied knot な.",
              },
              {
                jp: "ほし",
                markup: "ほし",
                en: "Star.",
                literal: "ho-shi.",
                note: "Two-bar hat ほ + fishing hook し.",
              },
              {
                jp: "みみ",
                markup: "みみ",
                en: "Ear.",
                literal: "mi-mi.",
                note: "Two cursive 21s side by side!",
              },
              {
                jp: "もも",
                markup: "もも",
                en: "Peach.",
                literal: "mo-mo.",
                note: "Two worm-loaded fishhooks = delicious summer fruit.",
              },
            ],
          },
        ],
      },
      {
        id: "y-r-w-n-rows",
        heading: "Yaks, Reeds, Rubies & Cursive 'n': The Y, R, and W/N Rows",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Good news—the final stretch is shorter than you think! The **Y-row** only has **three** characters: **や (ya)** (a shaggy yak), **ゆ (yu)** (a unique tropical fish), and **よ (yo)** (a dangling yo-yo). There is no 'yi' or 'ye' in modern Japanese.",
              "The **R-row** brings five smooth tap-R sounds: **ら (ra), り (ri), る (ru), れ (re), ろ (ro)**. Remember from our pronunciation toolkit that Japanese R is a single light tongue tap! Picture **ら** as a sitting rabbit, **り** as two riverside reeds, and compare **る** (holding a looped ruby at the bottom) with **ろ** (an open road with no ruby).",
              "Finally, three iconic characters close out the entire 46-character hiragana chart: **わ (wa)** (round wasp belly), **を (wo, spoken 'o')** (almost exclusively the direct-object particle!), and **ん (n)**—which generously looks just like a sleek cursive English 'n.'",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 8 · The Y-Row (や・ゆ・よ)",
            chars: ["や", "ゆ", "よ"],
          },
          {
            type: "kanaGrid",
            title: "Row 9 · The R-Row (ら・り・る・れ・ろ)",
            chars: ["ら", "り", "る", "れ", "ろ"],
          },
          {
            type: "kanaGrid",
            title: "Row 10 · W-Row & Syllabic N (わ・を・ん)",
            chars: ["わ", "を", "ん"],
          },
        ],
      },
      {
        id: "lookalike-lineup",
        heading: "The Hiragana Lookalike Lineup: Cure Every Twin Forever",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every Japanese learner meets the same three lookalike squads—and once you compare them side by side right here, they will never trick you again.",
              "**Squad 1: ぬ (nu) vs. め (me).** Both share the same oval sweep, but **ぬ** ends in a little curly **noodle loop** (`nu` = noodles!), while **め** stops cleanly like an oval **eye** (`me` = eye).",
              "**Squad 2: わ (wa) vs. れ (re) vs. ね (ne).** All three start with the exact same vertical pole + Z-zigzag! Just look at the **bottom-right tail**: **わ** curls smoothly inward like a round **wasp** belly; **れ** kicks outward like a leaping **reindeer**; and **ね** curls into a neat little **cat-tail loop** (`ne` = neko!).",
              "**Squad 3: る (ru) vs. ろ (ro).** Both look like a handwritten '3,' except **る** holds a looped **ruby** at the bottom (`ru` = ruby), while **ろ** is an open **road** with no loop (`ro` = road).",
            ],
          },
          {
            type: "pitfall",
            title: "The わ / れ / ね Triplet Mix-Up",
            wrong: {
              jp: "わたしはれこがすきです。",
              markup: "わたしはれこがすきです。",
              literal: "I like 'reko' (used kicking れ instead of looped ね!).",
            },
            right: {
              jp: "わたしはねこがすきです。",
              markup: "わたしはねこがすきです。",
              en: "I like cats. (わ = round belly, ね = cat-tail loop!)",
            },
            explanation:
              "When you see the vertical-pole triplets, ignore the left half and check the bottom-right corner: round belly = わ (wa), outward kick = れ (re), curled loop = ね (ne).",
          },
          {
            type: "scene",
            title: "Sunset Graduation at Inokashira Pond",
            location: "Wooden bench overlooking Inokashira Park",
            lines: [
              {
                speaker: "Mika",
                role: "testing Leo on the lookalike boss battle",
                jp: "よし、ラスト問題！「め・ぬ・わ・れ・ね・る・ろ」、全部いける？",
                markup: "よし、ラスト{問題|もんだい}！「め・ぬ・わ・れ・ね・る・ろ」、{全部|ぜんぶ}いける？",
                en: "Alright, final boss question! 'me, nu, wa, re, ne, ru, ro'—can you nail all of them?",
                literal: "Alright, last problem! 'me, nu, wa, re, ne, ru, ro', all can-go?",
              },
              {
                speaker: "Leo",
                role: "pointing with triumphant speed",
                jp: "めは目、ぬはヌードル！わは丸い、れはキック、ねは猫のしっぽ！るはルビー、ろはロード！",
                markup:
                  "めは{目|め}、ぬはヌードル！わは{丸|まる}い、れはキック、ねは{猫|ねこ}のしっぽ！るはルビー、ろはロード！",
                en: "め is eye, ぬ is noodles! わ is round, れ is a kick, ね is a cat's tail! る is ruby, ろ is road!",
                literal:
                  "Me as-for eye, nu as-for noodle! Wa as-for round, re as-for kick, ne as-for cat's tail! Ru as-for ruby, ro as-for road!",
              },
              {
                speaker: "Mika",
                role: "clapping once",
                jp: "合格！これでひらがな四十六文字、コンプリートだよ！",
                markup: "{合格|ごうかく}！これでひらがな{四十六文字|よんじゅうろくもじ}、コンプリートだよ！",
                en: "Passed! That's all forty-six hiragana characters—complete!",
                literal: "Pass! With-this hiragana 46-characters, complete is [emphasis]!",
              },
            ],
            punchline:
              "Leo celebrates by reading a full sentence on a park sign—やま・かわ・はな・さくら—and decides he is officially ready for katakana.",
          },
        ],
      },
      {
        id: "reading-full-hiragana",
        heading: "Putting All 46 Hiragana Together in Real Words",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Take a moment to appreciate what just happened: with all 46 basic hiragana in your toolkit, you can read the entire phonetic core of Japanese—including children's books, furigana subtitles above every kanji on this site, and complete polite sentences.",
              "Read the four everyday sentences below out loud using only hiragana. Notice how smoothly the characters link into words once you spot the rhythm!",
            ],
          },
          {
            type: "examples",
            title: "100% Hiragana Reading Victory Lap",
            items: [
              {
                jp: "やまとかわとさくら",
                markup: "やまとかわとさくら",
                en: "Mountains, rivers, and cherry blossoms.",
                literal: "Mountain and river and cherry-blossom.",
                note: "Every single character is pure basic hiragana—no kanji needed!",
              },
              {
                jp: "わたしはにほんごをよみます。",
                markup: "わたしはにほんごをよみます。",
                en: "I read Japanese.",
                literal: "I [wa] Japanese [o] read.",
                note: "Notice わ (wa), は (particle 'wa'), を (particle 'o'), and ん (n) working together.",
              },
              {
                jp: "ゆめをみます。",
                markup: "ゆめをみます。",
                en: "I have a dream.",
                literal: "Dream [o] see.",
                note: "In Japanese, you literally 'see' a dream (ゆめ = dream).",
              },
              {
                jp: "はるのよるはしずかです。",
                markup: "はるのよるはしずかです。",
                en: "Spring nights are quiet.",
                literal: "Spring's night as-for, quiet is.",
                note: "Spot both る (ruby loop!) in はる (spring) and よる (night).",
              },
            ],
          },
          {
            type: "scene",
            title: "One Small Celebratory Snack",
            location: "Taiyaki stand near the park exit",
            lines: [
              {
                speaker: "Leo",
                jp: "あ、「たいやき」って書いてあります！読めました！",
                markup: "あ、「たいやき」って{書|か}いてあります！{読|よ}めました！",
                en: "Oh, it says 'taiyaki'! I could read it!",
                literal: "Ah, 'taiyaki' [quote] written-is! Could-read!",
              },
              {
                speaker: "Mika",
                jp: "読めたごほうびに、ひとつ食べようか。",
                markup: "{読|よ}めたごほうびに、ひとつ{食|た}べようか。",
                en: "As a reward for reading it, shall we eat one?",
                literal: "Could-read reward-as, one let's-eat [question]?",
              },
              {
                speaker: "Leo",
                jp: "はい！カスタードをひとつください！",
                markup: "はい！カスタードをひとつください！",
                en: "Yes! One custard, please!",
                literal: "Yes! Custard [object] one please-give!",
              },
            ],
            punchline: "Nothing motivates hiragana mastery quite like unlocking hot custard-filled fish waffles.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "はな", reading: "はな", meaning: "flower / nose", note: "は + な." },
      { word: "ほし", reading: "ほし", meaning: "star", note: "ほ (two bars) + し." },
      { word: "やま", reading: "やま", meaning: "mountain", note: "や + ま." },
      { word: "かわ", reading: "かわ", meaning: "river", note: "か + わ (round belly)." },
      { word: "はる", reading: "はる", meaning: "spring (season)", note: "は + る (ruby loop)." },
      { word: "よる", reading: "よる", meaning: "night", note: "よ (yo-yo) + る." },
      { word: "ゆめ", reading: "ゆめ", meaning: "dream", note: "ゆ (fish) + め (eye, no loop)." },
      { word: "さくら", reading: "さくら", meaning: "cherry blossom", note: "さ + く + ら (rabbit)." },
    ],
    miniChecks: [
      {
        id: "hk2-q1",
        prompt: "How do you tell わ (wa), れ (re), and ね (ne) apart instantly?",
        choices: [
          "By the number of vertical poles on the left",
          "By the bottom-right ending: round inward belly (わ), outward kick (れ), curled loop (ね)",
          "By their size on the page",
          "They are actually three ways to write the same sound",
        ],
        answerIndex: 1,
        explanation:
          "All three share the vertical pole + zigzag on the left; check the bottom-right tail: round belly = わ, outward kick = れ, cat-tail loop = ね.",
      },
      {
        id: "hk2-q2",
        prompt: "What is the visual difference between る (ru) and ろ (ro)?",
        choices: [
          "る has a little loop ('ruby') at the bottom, while ろ stays open ('road')",
          "ろ has two horizontal bars on top",
          "る faces left and ろ faces right",
          "ろ has a floating dot on the right",
        ],
        answerIndex: 0,
        explanation: "Remember: 'ru' keeps the looped ruby (る), while 'ro' is an open road with no loop (ろ).",
      },
      {
        id: "hk2-q3",
        prompt: "Which hiragana has NO loop at the bottom—ぬ (nu) or め (me)?",
        choices: [
          "ぬ has no loop",
          "め has no loop (it looks like a clean oval eye)",
          "Both have a loop",
          "Neither has a loop",
        ],
        answerIndex: 1,
        explanation:
          "め (me, 'eye') ends cleanly with no loop, while ぬ (nu, 'noodles') curls into a tiny noodle loop at the bottom right.",
      },
      {
        id: "hk2-q4",
        prompt: "What real Japanese word do the hiragana さ + く + ら spell?",
        contextJp: "さくら",
        contextMarkup: "さくら",
        choices: ["Mountain", "River", "Cherry blossom (sakura)", "Night"],
        answerIndex: 2,
        explanation: "さ (sa) + く (ku) + ら (ra) = さくら (sakura, cherry blossom)!",
      },
    ],
    takeaway:
      "Congratulations—you have learned all 46 basic hiragana! Next in Lesson 4, we meet their crisp, angular twin script: Katakana Part 1 (`ア` through `ノ`), where you'll discover half the shapes are already familiar friends in sharper clothes.",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Drill all 46 Hiragana",
        reason: "Run a quick Hiragana session in Kana to lock in all 46 characters, especially the lookalike rows.",
      },
      {
        file: "eawase.html",
        name: "Eawase",
        action: "Play Hiragana Memory",
        reason: "Match hiragana pairs in Eawase to sharpen instant recognition of ぬ/め, わ/れ/ね, and る/ろ.",
      },
      {
        file: "shiritori.html",
        name: "Shiritori",
        action: "Try a beginner word chain",
        reason: "Put your hiragana reading to play by following the last kana sound of each Japanese word.",
      },
    ],
  },

  "katakana-part-1": {
    slug: "katakana-part-1",
    hook: {
      setting: "1:10 p.m. · Strolling down Kichijōji's Sunroad Shopping Arcade",
      text: "Fresh off mastering all forty-six hiragana, Leo walks into Kichijōji's covered shopping arcade expecting to read every storefront—only to discover that half the signs are glowing in sharp, geometric katakana: カフェ, ケーキ, カメラ, タクシー, and アイス. 'Wait a minute,' Leo says, stopping in front of a bakery window. 'Why does カ look almost identical to か? And キ is literally the top half of き!' Mika grins. 'That's the secret nobody tells beginners—katakana isn't forty-six strangers. Half of them are just your hiragana friends after a sharp geometric haircut.'",
    },
    sections: [
      {
        id: "katakana-vowels-a-to-o",
        heading: "Sharp Angles, Same Five Vowels: ア・イ・ウ・エ・オ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Katakana covers the **exact same 46 sounds** as hiragana in the exact same order. While hiragana evolved from flowing cursive calligraphy, katakana was carved out of single crisp corners of kanji by scholars taking fast margin notes—which is why katakana favors straight lines, sharp angles, and sleek diagonal slashes.",
              "Start with the five vowels: **ア (a), イ (i), ウ (u), エ (e), オ (o)**. Toggle **Side by side** and **Overlapped** on the grid below to lock in each shape: **ア** is a sharp axe blade, **イ** is a standing artist's easel, **ウ** is hiragana う wearing an angular helmet, **エ** is an elevator I-beam, and **オ** is an opera singer striking a dramatic stage pose.",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 1 · Katakana Vowels (ア・イ・ウ・エ・オ)",
            subtitle: "Compare each sharp katakana shape with its visual mnemonic in Side-by-side or Overlapped mode.",
            chars: ["ア", "イ", "ウ", "エ", "オ"],
          },
          {
            type: "examples",
            title: "First Katakana Words Using Vowels + K/S",
            items: [
              {
                jp: "アイス",
                markup: "アイス",
                en: "Ice cream (or iced drink).",
                literal: "a-i-su (ice).",
                note: "Axe ア + easel イ + speeding skier ス = summer happiness.",
              },
              {
                jp: "エアコン",
                markup: "エアコン",
                en: "Air conditioner.",
                literal: "e-a-ko-n.",
                note: "Elevator エ + axe ア + corner コ + wink ン.",
              },
              {
                jp: "トイレ",
                markup: "トイレ",
                en: "Restroom / toilet.",
                literal: "to-i-re.",
                note: "Essential travel sign you'll spot in every station and café.",
              },
            ],
          },
        ],
      },
      {
        id: "katakana-k-and-s-rows",
        heading: "Hiragana Twins in Sharper Clothes: K-Row (カ–コ) & S-Row (サ–ソ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Look how much free credit you get on the **K-row**: **カ (ka)** is hiragana か without the floating chip; **キ (ki)** is the top half of hiragana き; **ク (ku)** is a tilted chef's hat; **ケ (ke)** is a leaning capital 'K'; and **コ (ko)** is a crisp square corner (`ko` = corner!).",
              "On the **S-row**—**サ (sa), シ (shi), ス (su), セ (se), ソ (so)**—you get another instant twin: **セ (se)** is just hiragana せ with sharper angles! And pay special attention to **シ (shi)** and **ソ (so)**: we will put them head-to-head with ツ and ン in Lesson 5, so start noticing right now that **シ** smiles *upward* from the left while **ソ** drops *downward* from the top.",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 2 · Katakana K-Row (カ・キ・ク・ケ・コ)",
            chars: ["カ", "キ", "ク", "ケ", "コ"],
          },
          {
            type: "kanaGrid",
            title: "Row 3 · Katakana S-Row (サ・シ・ス・セ・ソ)",
            chars: ["サ", "シ", "ス", "セ", "ソ"],
          },
          {
            type: "examples",
            title: "Real Arcade Signs Unlocked by K + S",
            items: [
              {
                jp: "ケーキ",
                markup: "ケーキ",
                en: "Cake.",
                literal: "ke-e-ki (cake).",
                note: "Leaning K ケ + long-vowel bar ー + key teeth キ.",
              },
              {
                jp: "カサ",
                markup: "カサ",
                en: "Umbrella (often written in katakana on shop racks).",
                literal: "ka-sa.",
                note: "Sharp カ + crossbar サ.",
              },
              {
                jp: "ソース",
                markup: "ソース",
                en: "Sauce.",
                literal: "so-o-su (sauce).",
                note: "Needle ソ + long bar ー + skier ス.",
              },
              {
                jp: "セーター",
                markup: "セーター",
                en: "Sweater.",
                literal: "se-e-ta-a (sweater).",
                note: "Notice how two long-vowel bars ー hold both セ and タ.",
              },
            ],
          },
        ],
      },
      {
        id: "katakana-t-and-n-rows",
        heading: "Price Tags, Totem Poles & Two Bars: T-Row (タ–ト) & N-Row (ナ–ノ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Slide into the **T-row**: **タ (ta), チ (chi), ツ (tsu), テ (te), ト (to)**. **タ** is a hanging store price tag (notice it's just ク with a dash inside!), **チ** is a cheerleader in a skirt, **ツ** is two raindrops above a wave crashing *downward*, **テ** is a telephone pole, and **ト** is a totem pole.",
              "Finish Part 1 with the **N-row**: **ナ (na), ニ (ni), ヌ (nu), ネ (ne), ノ (no)**. **ニ** is literally two parallel bars (the kanji for '2,' ni!), **ナ** is a clean cross, **ヌ** is a chopstick stabbing through ス to grab a noodle, **ネ** is a bird's nest on a trunk, and **ノ** is a single diagonal 'NO!' slash.",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 4 · Katakana T-Row (タ・チ・ツ・テ・ト)",
            chars: ["タ", "チ", "ツ", "テ", "ト"],
          },
          {
            type: "kanaGrid",
            title: "Row 5 · Katakana N-Row (ナ・ニ・ヌ・ネ・ノ)",
            chars: ["ナ", "ニ", "ヌ", "ネ", "ノ"],
          },
          {
            type: "pitfall",
            title: "Mixing Up ク (ku), タ (ta), and ケ (ke)",
            wrong: {
              jp: "ククシーをよびます。",
              markup: "ククシーをよびます。",
              literal: "Calling a 'kukushī' (dropped the tag dash in タ!).",
            },
            right: {
              jp: "タクシーをよびます。",
              markup: "タクシーをよびます。",
              en: "I'll call a taxi. (タ has the little price-tag dash inside!)",
            },
            explanation:
              "ク (chef hat) is empty inside; add one diagonal dash inside the curve and it becomes タ (price tag, ta)!",
          },
          {
            type: "scene",
            title: "Arcade Sign Bingo",
            location: "Sunroad Shopping Street, Kichijōji",
            lines: [
              {
                speaker: "Leo",
                role: "pointing at storefronts like a kid at a fair",
                jp: "あそこは「ケーキ」！こっちは「テニス」！あ、あれは「ノート」だ！",
                markup: "あそこは「ケーキ」！こっちは「テニス」！あ、あれは「ノート」だ！",
                en: "Over there is 'cake'! Over here is 'tennis'! Oh, and that one's 'notebook'!",
                literal: "Over-there as-for 'cake'! This-side as-for 'tennis'! Ah, that as-for 'note' is!",
              },
              {
                speaker: "Mika",
                jp: "すごいすごい！カタカナが読めると、街の半分が英語に見えるでしょ？",
                markup:
                  "すごいすごい！カタカナが{読|よ}めると、{街|まち}の{半分|はんぶん}が{英語|えいご}に{見|み}えるでしょ？",
                en: "Awesome! Once you can read katakana, half the city suddenly turns into English, right?",
                literal: "Amazing! Katakana [subject] can-read-when, town's half [subject] English-as looks [right]?",
              },
              {
                speaker: "Leo",
                jp: "本当ですね！…あ、でも「シ」と「ツ」がまだちょっと怪しいです。",
                markup: "{本当|ほんとう}ですね！…あ、でも「シ」と「ツ」がまだちょっと{怪|あや}しいです。",
                en: "It really does! ...Though シ and ツ still look a little suspicious to me.",
                literal: "Truth is [right]! ...Ah, but 'shi' and 'tsu' [subject] still a-little suspicious are.",
              },
              {
                speaker: "Mika",
                role: "winking",
                jp: "大丈夫。次のレッスンで、一生忘れない見分け方を教えるよ。",
                markup:
                  "{大丈夫|だいじょうぶ}。{次|つぎ}のレッスンで、{一生|いっしょう}{忘|わす}れない{見分|みわ}け{方|かた}を{教|おし}えるよ。",
                en: "Don't worry. In the very next lesson I'll show you the trick you'll never forget.",
                literal: "Okay. Next's lesson-in, lifetime not-forget way-of-telling-apart [object] teach [emphasis].",
              },
            ],
            punchline:
              "Leo reads five shop signs in a row without breaking stride—and buys a ノート (notebook) just to prove he could read the aisle banner.",
          },
        ],
      },
      {
        id: "katakana-reading-warmup",
        heading: "Quick Street-Sign Warmup",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before jumping into the second half of katakana, sound out these four everyday words made exclusively from the 25 characters you just learned (plus the long-vowel bar ー).",
            ],
          },
          {
            type: "examples",
            title: "Sound Them Out Aloud!",
            items: [
              {
                jp: "タクシー",
                markup: "タクシー",
                en: "Taxi.",
                literal: "ta-ku-shi-i.",
                note: "Price tag タ + chef hat ク + smiling シ + long bar ー.",
              },
              {
                jp: "テニス",
                markup: "テニス",
                en: "Tennis.",
                literal: "te-ni-su.",
                note: "Telephone pole テ + two bars ニ + skier ス.",
              },
              {
                jp: "ノート",
                markup: "ノート",
                en: "Notebook.",
                literal: "no-o-to.",
                note: "Diagonal slash ノ + long bar ー + totem pole ト.",
              },
              {
                jp: "ネクタイ",
                markup: "ネクタイ",
                en: "Necktie.",
                literal: "ne-ku-ta-i.",
                note: "Nest ネ + chef hat ク + price tag タ + easel イ.",
              },
            ],
          },
          {
            type: "scene",
            title: "One Word for the Road",
            location: "Stationery shop exit",
            lines: [
              {
                speaker: "Leo",
                jp: "「ネクタイ」って、文字にするとちょっとかっこいいですね。",
                markup: "「ネクタイ」って、{文字|もじ}にするとちょっとかっこいいですね。",
                en: "'Necktie' actually looks kind of cool written in katakana.",
                literal: "'Necktie' [quote], letters-into make-when a-little cool is [right].",
              },
              {
                speaker: "Mika",
                jp: "じゃあ次は「ハ」から「ン」まで一気に片づけよう！",
                markup: "じゃあ{次|つぎ}は「ハ」から「ン」まで{一気|いっき}に{片|かた}づけよう！",
                en: "Then next let's knock out ハ through ン in one clean sweep!",
                literal: "Well-then next as-for, 'ha'-from 'n'-until in-one-go let's-finish!",
              },
              {
                speaker: "Leo",
                jp: "はい、新しいノートも買いましたから準備万端です！",
                markup: "はい、{新|あたら}しいノートも{買|か}いましたから{準備万端|じゅんびばんたん}です！",
                en: "Yes, I even bought a new notebook so I'm completely ready!",
                literal: "Yes, new notebook also bought because preparation-complete is!",
              },
            ],
            punchline:
              "Halfway through katakana, Tokyo's neon signs have stopped looking like sci-fi code and started looking like friendly English in disguise.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "アイス", reading: "アイス", meaning: "ice cream / iced", note: "ア + イ + ス." },
      { word: "ケーキ", reading: "ケーキ", meaning: "cake", note: "ケ + ー + キ." },
      { word: "タクシー", reading: "タクシー", meaning: "taxi", note: "タ + ク + シ + ー." },
      { word: "テニス", reading: "テニス", meaning: "tennis", note: "テ + ニ + ス." },
      { word: "ノート", reading: "ノート", meaning: "notebook", note: "ノ + ー + ト." },
      { word: "ネクタイ", reading: "ネクタイ", meaning: "necktie", note: "ネ + ク + タ + イ." },
      { word: "ソース", reading: "ソース", meaning: "sauce", note: "ソ + ー + ス." },
      { word: "セーター", reading: "セーター", meaning: "sweater", note: "セ + ー + タ + ー." },
    ],
    miniChecks: [
      {
        id: "kk1-q1",
        prompt: "Which katakana character is literally the kanji for 'two' (two parallel horizontal bars)?",
        choices: ["ナ (na)", "ニ (ni)", "ノ (no)", "コ (ko)"],
        answerIndex: 1,
        explanation:
          "ニ (ni) is two clean horizontal bars—identical in shape to the kanji 二 ('two,' also pronounced ni!).",
      },
      {
        id: "kk1-q2",
        prompt: "How do you tell ク (ku) and タ (ta) apart?",
        choices: [
          "ク has a dash inside, while タ is empty",
          "タ has a short diagonal dash inside the curve (like a price tag), while ク is open",
          "タ faces left and ク faces right",
          "ク has two horizontal bars on top",
        ],
        answerIndex: 1,
        explanation:
          "Think of タ as a hanging store price tag with a mark in the middle—remove that dash and you have ク (chef hat).",
      },
      {
        id: "kk1-q3",
        prompt: "What English loanword does the katakana ノート spell?",
        contextJp: "ノート",
        contextMarkup: "ノート",
        choices: ["Note / notebook", "North", "Knot", "Net"],
        answerIndex: 0,
        explanation: "ノ (no) + ー (long o) + ト (to) = ノート (nōto, notebook)!",
      },
      {
        id: "kk1-q4",
        prompt: "Which three katakana look almost identical to their hiragana twins?",
        choices: [
          "カ (か), キ (き), セ (せ)",
          "ア (あ), イ (い), オ (お)",
          "ヌ (ぬ), ネ (ね), タ (た)",
          "ス (す), ソ (そ), テ (て)",
        ],
        answerIndex: 0,
        explanation:
          "カ/か, キ/き, and セ/せ are direct geometric twins—making them instant free wins when you already know hiragana!",
      },
    ],
    takeaway:
      "You now read the first 25 katakana (`ア` through `ノ`) and can already decode real menus and storefronts! Next in Lesson 5, we finish the final 21 katakana (`ハ` through `ン`) and permanently cure the legendary `シ/ツ` and `ソ/ン` confusion.",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Drill basic Katakana",
        reason: "Switch Kana to Katakana mode and reinforce ア through ノ with audio enabled.",
      },
      {
        file: "eawase.html",
        name: "Eawase",
        action: "Match Hiragana ↔ Katakana",
        reason: "Pair each katakana with its hiragana twin in Eawase to cement both scripts together.",
      },
      {
        file: "shiryo.html",
        name: "Shiryō",
        action: "Check the Katakana chart",
        reason: "Compare hiragana and katakana rows side by side on the printable Kana cheatsheet.",
      },
    ],
  },

  "katakana-part-2": {
    slug: "katakana-part-2",
    hook: {
      setting: "2:05 p.m. · Back at Kissaten Kohaku with a fresh iced coffee and a napkin diagram",
      text: "Leo is twenty-one characters away from reading every single kana in Japan. He breezes through ハ (house roof), ヒ (high heel), and even ロ (square robot mouth)—until Mika writes four tiny characters in a row on a coaster: シ, ツ, ソ, ン. Leo stares at them as if four identical penguins just walked into the café wearing sunglasses. 'Be honest with me,' Leo says. 'Are those actually four different letters, or is Tokyo just messing with tourists?' Mika picks up a pen and draws two big arrows—one sweeping UP, one sweeping DOWN. 'Watch the stroke direction,' she says. 'Give me sixty seconds and you'll never mix them up again.'",
    },
    sections: [
      {
        id: "katakana-h-and-m-rows",
        heading: "House Roofs, High Heels & Muscles: H-Row (ハ–ホ) & M-Row (マ–モ)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Start the home stretch with the **H-row**: **ハ (ha), ヒ (hi), フ (fu), ヘ (he), ホ (ho)**. Good news: **ヘ** is identical to hiragana へ! **ハ** is a pitched A-frame house roof, **ヒ** is a high-heeled boot, **フ** is a clean hooded beak, and **ホ** is a holy cross with two sparks at the bottom.",
              "Next comes the **M-row**: **マ (ma), ミ (mi), ム (mu), メ (me), モ (mo)**. **マ** is a gliding manta ray, **ミ** is three parallel missile trails, **ム** is a flexed bicep muscle, **メ** is an X marking the spot, and **モ** is the crisp angular twin of hiragana も!",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 6 · Katakana H-Row (ハ・ヒ・フ・ヘ・ホ)",
            chars: ["ハ", "ヒ", "フ", "ヘ", "ホ"],
          },
          {
            type: "kanaGrid",
            title: "Row 7 · Katakana M-Row (マ・ミ・ム・メ・モ)",
            chars: ["マ", "ミ", "ム", "メ", "モ"],
          },
          {
            type: "examples",
            title: "Instant Loanwords from H + M",
            items: [
              {
                jp: "ハム",
                markup: "ハム",
                en: "Ham.",
                literal: "ha-mu (ham).",
                note: "House roof ハ + flexed muscle ム.",
              },
              {
                jp: "メモ",
                markup: "メモ",
                en: "Memo, quick note.",
                literal: "me-mo.",
                note: "Crossed X メ + angular twin モ.",
              },
              {
                jp: "ホテル",
                markup: "ホテル",
                en: "Hotel.",
                literal: "ho-te-ru.",
                note: "Holy cross ホ + telephone pole テ + tree roots ル.",
              },
              {
                jp: "カメラ",
                markup: "カメラ",
                en: "Camera.",
                literal: "ka-me-ra.",
                note: "Sharp カ + crossed X メ + ramen bowl ラ.",
              },
            ],
          },
        ],
      },
      {
        id: "katakana-y-r-w-n-rows",
        heading: "Periscopes, Ramen Bowls & Robot Mouths: Y, R, and W/N Rows",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now finish the chart! The three-character **Y-row** gives you **ヤ (ya)** (sharp twin of や), **ユ (yu)** (a submarine U-boat periscope), and **ヨ (yo)** (a backwards capital 'E' waving 'yo!').",
              "The **R-row**—**ラ (ra), リ (ri), ル (ru), レ (re), ロ (ro)**—is packed with easy visuals: **ラ** is a lidded ramen bowl, **リ** is identical to hiragana り, **ル** is two spreading tree roots, **レ** is a sharp checkmark, and **ロ** is a square robot mouth. Finally, **ワ (wa)** (an open wine-glass rim—like ウ without the top hat!), rare **ヲ (wo)**, and winking **ン (n)** complete all 46 katakana!",
            ],
          },
          {
            type: "kanaGrid",
            title: "Row 8 · Katakana Y-Row (ヤ・ユ・ヨ)",
            chars: ["ヤ", "ユ", "ヨ"],
          },
          {
            type: "kanaGrid",
            title: "Row 9 · Katakana R-Row (ラ・リ・ル・レ・ロ)",
            chars: ["ラ", "リ", "ル", "レ", "ロ"],
          },
          {
            type: "kanaGrid",
            title: "Row 10 · Katakana W-Row & N (ワ・ヲ・ン)",
            chars: ["ワ", "ヲ", "ン"],
          },
        ],
      },
      {
        id: "shi-tsu-so-n-showdown",
        heading: "The Legendary Showdown: シ vs. ツ and ソ vs. ン",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Welcome to the most famous visual boss fight in beginner Japanese: **シ (shi) vs. ツ (tsu)** (both have two tiny dashes + one long stroke) and **ソ (so) vs. ン (n)** (both have one tiny dash + one long stroke). Here is the simple geometric rule that solves all four permanently.",
              "**Group A — Horizontal & Sweeping UP (シ and ン):** Look at the little dashes first. In **シ (shi)** and **ン (n)**, the small dashes lie more **horizontally** along the left side, and the long stroke starts at the **bottom-left** and sweeps **UP** to the right—just like a big happy smile! Memory trick: **SH**i and **N** are **looking right and smiling UP** (you can even imagine the dashes stacked vertically like the left side of a smiley face).",
              "**Group B — Vertical & Crashing DOWN (ツ and ソ):** In **ツ (tsu)** and **ソ (so)**, the small dashes stand more **vertically** along the top edge, and the long stroke starts at the **top-right** and sweeps **DOWN** to the bottom-left—like raindrops falling from a ceiling! Memory trick: **TSU**nami and **SO**w-needle both **drop DOWN from the top**.",
              "Look at the two pairs side by side right now: **シ / ン** (dashes on the left, long line sweeps UP) vs. **ツ / ソ** (dashes on the top, long line drops DOWN). Once your eyes notice whether the dashes sit along the **left wall** or the **top ceiling**, the penguin disguise vanishes forever!",
            ],
          },
          {
            type: "pitfall",
            title: "The シ/ツ & ソ/ン Penguin Swap",
            wrong: {
              jp: "ツャツ (tsuyatsu) ／ ソフト (wrong if read 'nfuto'!)",
              markup: "ツャツ (tsuyatsu) ／ ソフト (wrong if read 'nfuto'!)",
              literal: "Swapping upward-sweeping シ/ン with downward-dropping ツ/ソ.",
            },
            right: {
              jp: "シャツ (shirt) ／ ソン・パン (so vs. n)",
              markup: "シャツ (shirt) ／ ソン・パン (so vs. n)",
              en: "シャツ (shatsu, shirt) puts BOTH シ and ツ in one word so you can compare them live!",
            },
            explanation:
              "シャツ (shirt) is the ultimate real-world test: シ starts the word with left-aligned dashes sweeping UP, while ツ finishes the word with top-aligned dashes dropping DOWN.",
          },
          {
            type: "scene",
            title: "The Coaster Showdown at Kissaten Kohaku",
            location: "Counter seats, Kissaten Kohaku",
            lines: [
              {
                speaker: "Mika",
                role: "writing シャツ and ワイン on a coaster",
                jp: "さあ、ペンギン四兄弟の最終試験！これ、読んでみて！",
                markup: "さあ、ペンギン{四兄弟|よんきょうだい}の{最終試験|さいしゅうしけん}！これ、{読|よ}んでみて！",
                en: "Okay, final exam on the four penguin brothers! Try reading these!",
                literal: "Well, penguin four-brothers' final-exam! This, read-try!",
              },
              {
                speaker: "Leo",
                role: "checking left-wall vs. top-ceiling dashes",
                jp: "左から上だから「シ」、上から下だから「ツ」…「シャツ」！そして下から上だから「ン」…「ワイン」！",
                markup:
                  "{左|ひだり}から{上|うえ}だから「シ」、{上|うえ}から{下|した}だから「ツ」…「シャツ」！そして{下|した}から{上|うえ}だから「ン」…「ワイン」！",
                en: "Left sweeping up is シ, top dropping down is ツ... 'shatsu' (shirt)! And bottom sweeping up is ン... 'wain' (wine)!",
                literal:
                  "Left-from up because 'shi', top-from down because 'tsu'... 'shirt'! And bottom-from up because 'n'... 'wine'!",
              },
              {
                speaker: "Kenji-san",
                role: "ringing a tiny brass bell on the counter",
                jp: "おめでとう、レオさん！ひらがなもカタカナも、九十二文字ぜんぶ卒業だね！",
                markup:
                  "おめでとう、レオさん！ひらがなもカタカナも、{九十二文字|きゅうじゅうにもじ}ぜんぶ{卒業|そつぎょう}だね！",
                en: "Congratulations, Leo! Both hiragana and katakana—you've graduated from all ninety-two kana!",
                literal:
                  "Congratulations, Leo-san! Hiragana-also katakana-also, 92-characters all graduation is [right]!",
              },
            ],
            punchline:
              "Leo holds up the coaster like a diploma—all 46 hiragana and all 46 katakana officially unlocked.",
          },
        ],
      },
      {
        id: "full-katakana-reading",
        heading: "92-Kana Graduation: Real Words You Can Read Right Now",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "You now know every single basic hiragana and katakana character in Japanese! Read these four everyday katakana words aloud—each one puts your newly learned rows and the シ/ツ/ソ/ン trick straight to work.",
            ],
          },
          {
            type: "examples",
            title: "Your First Full-Chart Katakana Words",
            items: [
              {
                jp: "ラーメン",
                markup: "ラーメン",
                en: "Ramen.",
                literal: "ra-a-me-n.",
                note: "Ramen bowl ラ + long bar ー + X メ + upward-winking ン.",
              },
              {
                jp: "シャツ",
                markup: "シャツ",
                en: "Shirt.",
                literal: "sha-tsu.",
                note: "Smiling シ + small ャ + crashing-down ツ.",
              },
              {
                jp: "レストラン",
                markup: "レストラン",
                en: "Restaurant.",
                literal: "re-su-to-ra-n.",
                note: "Checkmark レ + skier ス + totem ト + bowl ラ + wink ン.",
              },
              {
                jp: "ワイン",
                markup: "ワイン",
                en: "Wine.",
                literal: "wa-i-n.",
                note: "Open wine-glass rim ワ + easel イ + upward-winking ン.",
              },
            ],
          },
          {
            type: "scene",
            title: "Onward to Dakuten & Glides",
            location: "Kissaten Kohaku, afternoon",
            lines: [
              {
                speaker: "Leo",
                jp: "九十二文字ぜんぶ読めるなんて、昨日の自分には信じられません！",
                markup:
                  "{九十二文字|きゅうじゅうにもじ}ぜんぶ{読|よ}めるなんて、{昨日|きのう}の{自分|じぶん}には{信|しん}じられません！",
                en: "Yesterday's version of me would never believe I can read all 92 kana!",
                literal: "92-characters all can-read such-a-thing, yesterday's self-to cannot-believe!",
              },
              {
                speaker: "Mika",
                jp: "次は濁点と小さい「ゃ・ゅ・ょ」だね。もうすぐメニュー全部制覇だよ！",
                markup:
                  "{次|つぎ}は{濁点|だくてん}と{小|ちい}さい「ゃ・ゅ・ょ」だね。もうすぐメニュー{全部|ぜんぶ}{制覇|せいは}だよ！",
                en: "Next up are dakuten dots and small ゃ・ゅ・ょ. You'll conquer the whole menu in no time!",
                literal:
                  "Next as-for, dakuten and small 'ya, yu, yo' is [right]. Soon menu all conquest is [emphasis]!",
              },
              {
                speaker: "Kenji-san",
                jp: "メニュー全部は一日じゃ無理だから、ゆっくり楽しんでね。",
                markup: "メニュー{全部|ぜんぶ}は{一日|いちにち}じゃ{無理|むり}だから、ゆっくり{楽|たの}しんでね。",
                en: "The whole menu in one day is impossible, so take your time and enjoy it.",
                literal: "Menu all as-for one-day-by impossible because, slowly enjoy [warm].",
              },
            ],
            punchline:
              "With all 92 base kana locked in, Lesson 6's dakuten dots and yōon glides are about to feel like pure dessert.",
          },
        ],
      },
    ],
    vocabulary: [
      { word: "ラーメン", reading: "ラーメン", meaning: "ramen", note: "ラ + ー + メ + ン." },
      { word: "シャツ", reading: "シャツ", meaning: "shirt", note: "Best word for contrasting シ (up) and ツ (down)." },
      { word: "ホテル", reading: "ホテル", meaning: "hotel", note: "ホ + テ + ル." },
      { word: "カメラ", reading: "カメラ", meaning: "camera", note: "カ + メ + ラ." },
      { word: "レストラン", reading: "レストラン", meaning: "restaurant", note: "レ + ス + ト + ラ + ン." },
      { word: "ワイン", reading: "ワイン", meaning: "wine", note: "ワ + イ + ン." },
      { word: "メモ", reading: "メモ", meaning: "memo, note", note: "メ + モ." },
      { word: "ハム", reading: "ハム", meaning: "ham", note: "ハ + ム." },
    ],
    miniChecks: [
      {
        id: "kk2-q1",
        prompt:
          "What is the reliable stroke-direction trick that separates シ (shi) and ン (n) from ツ (tsu) and ソ (so)?",
        choices: [
          "シ and ン have dashes on the left and a long stroke sweeping UP; ツ and ソ have dashes on top and a long stroke dropping DOWN",
          "シ and ン are always written in hiragana",
          "ツ and ソ sweep UP while シ and ン drop DOWN",
          "There is no visual difference—only context tells them apart",
        ],
        answerIndex: 0,
        explanation:
          "Look at the alignment and sweep: シ/ン stack dashes along the left wall and smile UP; ツ/ソ line dashes along the top ceiling and drop DOWN.",
      },
      {
        id: "kk2-q2",
        prompt: "How do you tell ウ (u) and ワ (wa) apart?",
        choices: [
          "ワ has a dash inside, ウ does not",
          "ウ wears a short vertical stroke ('hat') on top, while ワ has an open flat rim",
          "ワ faces left and ウ faces right",
          "ウ has two horizontal bars on top",
        ],
        answerIndex: 1,
        explanation:
          "ウ has a little vertical stroke perched on top; remove it and you have the open wine-glass rim of ワ (wa)!",
      },
      {
        id: "kk2-q3",
        prompt: "What real word does the katakana レストラン spell?",
        contextJp: "レストラン",
        contextMarkup: "レストラン",
        choices: ["Restroom", "Restaurant", "Letter", "Rental"],
        answerIndex: 1,
        explanation: "レ (re) + ス (su) + ト (to) + ラ (ra) + ン (n) = レストラン (resutoran, restaurant)!",
      },
      {
        id: "kk2-q4",
        prompt: "Which katakana looks like a square robot mouth (and matches the kanji 口)?",
        choices: ["コ (ko)", "ロ (ro)", "ヨ (yo)", "ユ (yu)"],
        answerIndex: 1,
        explanation: "ロ (ro) is a closed four-sided square (robot mouth!), whereas コ (ko) stays open on the left.",
      },
    ],
    takeaway:
      "You just completed all 46 Hiragana and all 46 Katakana—every base character in Japanese! Next in Lesson 6, we supercharge those 92 characters with dakuten dots, handakuten circles, small glides, and katakana loanword patterns.",
    practiceTools: [
      {
        file: "kana.html",
        name: "Kana",
        action: "Drill Both Hiragana & Katakana",
        reason: "Select 'Both' in Kana to mix all 92 characters and build instant reading speed.",
      },
      {
        file: "eawase.html",
        name: "Eawase",
        action: "Match Katakana & Romaji",
        reason: "Play a Katakana ↔ Romaji memory board to sharpen シ/ツ and ソ/ン reflexes.",
      },
      {
        file: "shiryo.html",
        name: "Shiryō",
        action: "Download the Kana reference sheet",
        reason: "Save or print the complete Hiragana & Katakana cheatsheet for your desk.",
      },
    ],
  },
};
