// @ts-check

/** @type {Record<string, import("./curriculum.js").LessonContent>} */
export const LESSONS = {
  "three-scripts-convenience-store": {
    slug: "three-scripts-convenience-store",
    hook: {
      setting: "7:04 a.m. · A brightly lit convenience store near Kichijōji North Exit",
      text: "It is Leo's second morning in Tokyo, his internal clock still believes it is Tuesday afternoon in Toronto, and he is losing a staring contest with a refrigerated triangle of rice. Through the automatic glass doors, a plump calico cat sits beside an umbrella rack watching him with the serene disappointment of a customs officer. All Leo wants is breakfast. Yet the cellophane wrapper in his hand appears to be written in three completely different alphabets at the exact same time: dense architectural blocks, soft looping noodles, and sharp, caffeinated slashes that look like comic-book sound effects. Behind him, the entrance chime sings its cheerful little melody again as his new next-door neighbor Mika steps inside with a canvas tote bag. Leo holds up the rice ball like forensic evidence. Why on earth, he wonders, did one island nation look at a perfectly good writing system and say, 'Lovely—now give us two more and stir them into the same sentence'?",
    },
    sections: [
      {
        id: "why-three-scripts",
        heading: "One Rice Ball, Three Scripts, Zero Spaces",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If you come from an alphabet like English or Spanish, twenty-six letters do all the manual labor. Those same letters spell native words, foreign loanwords, verb endings, and snack-food slogans while spaces politely separate one word from the next. Japanese looked at spaces centuries ago and decided not to invite them to the party. At first glance, a spaceless line of text sounds like a prank designed to make newcomers squint. In practice, mixing three distinct scripts is the exact visual trick that makes Japanese effortless to scan once your eyes know who is wearing which costume.",
              "Think of every Japanese sentence as a tiny theater production with three specialized stage crews. Kanji (漢字) are the heavy-lifting headline actors imported long ago from China and adapted to Japanese: compact, meaning-packed symbols for core nouns, verb roots, and names, like 鮭 (salmon), 東京 (Tokyo), or 駅 (station). Even before your inner voice pronounces a kanji, its silhouette broadcasts meaning across the street.",
              "Hiragana (ひらがな) are curved phonetic characters—forty-six basic shapes born by simplifying cursive kanji until they looked like brushstrokes relaxing in a hot spring. Every hiragana character represents pure sound, never hidden meaning. It serves as the grammatical mortar of Japanese: particles that glue words together, verb and adjective tails, and everyday native words like おいしい (delicious) or ありがとう (thank you).",
              "Katakana (カタカナ) covers the exact same sounds as hiragana, dressed in crisp, angular geometry. Think of katakana as a neon highlighter pen for foreign loanwords like コンビニ (convenience store) and コーヒー (coffee), foreign names like レオ (Leo), crisp sound effects like サクサク (crunchy), and emphatic pop on wrappers. Mix all three—コンビニで鮭のおにぎりを買いました—and your brain sees instant word boundaries without needing spaces.",
            ],
          },
          {
            type: "examples",
            title: "Spotting All Three Scripts on Leo's Morning Walk",
            items: [
              {
                jp: "コンビニのおにぎりはおいしいです。",
                markup: "コンビニのおにぎりはおいしいです。",
                en: "Convenience-store rice balls are delicious.",
                literal: "Convenience-store's rice-ball as-for, delicious is.",
                note: "Angular katakana marks the loanword コンビニ; rounded hiragana handles native words and grammar.",
              },
              {
                jp: "レオさんは東京にいます。",
                markup: "レオさんは{東京|とうきょう}にいます。",
                en: "Leo is in Tokyo.",
                literal: "Leo-san as-for, Tokyo-at exists.",
                note: "All three scripts in nine characters: katakana name レオ, kanji place 東京, and hiragana glue.",
              },
              {
                jp: "ホットコーヒーをください。",
                markup: "ホットコーヒーをください。",
                en: "One hot coffee, please.",
                literal: "Hot-coffee [object] please-give.",
                note: "Loanwords from English snap out in katakana, followed by the hiragana request phrase.",
              },
              {
                jp: "北口はあちらです。",
                markup: "{北口|きたぐち}はあちらです。",
                en: "The North Exit is over that way.",
                literal: "North-exit as-for, that-way is.",
                note: "Kanji 北 (north) + 口 (exit/mouth) form a compact visual signpost on station boards.",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Katakana Is Not Strictly the 'Foreign Word Club'",
            body: "Learners often panic when they spot native Japanese words like ゴミ (trash), カギ (key), or ネコ (cat) written in katakana on apartment notices or pet-food bags. Nothing broke! Writers switch native words into katakana when they want visual punch, scientific neutrality, comic emphasis, or when the official kanji (塵, 鍵, 猫) feels unnecessarily dense on a quick sign.",
          },
        ],
      },
      {
        id: "mora-beats-and-rhythm",
        heading: "The Metronome Inside Japanese: Mora Beats, Small っ, and ん",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before you memorize your tenth vocabulary word, let us save your pronunciation from the single biggest English habit: syllable squishing. English is a stress-timed language. We punch the stressed syllable of 'COM-fort-a-ble' with a megaphone and mash the remaining vowels into a blurry 'COMF-ter-bull.' If you bring that accordion rhythm into Japanese, polite clerks in Kichijōji will tilt their heads five degrees and try heroically to decode which town you just invented.",
              "Japanese runs on a steady, democratic metronome unit called a mora (拍, haku). Picture flat stone steps crossing the pond in Inokashira Park: every single kana step gets one clean, equal beat of time—no dramatic stretching on 'important' syllables and no mumbling the unaccented ones. Better still, Japanese runs on just five crisp, unchanging vowels: あ (a as in 'father'), い (i as in 'machine'), う (u, unrounded lips, lighter than 'zoo'), え (e as in 'bet'), and お (o, pure and steady without gliding into 'oh-oo').",
              "Here is where the metronome gets deliciously specific: two special kana characters occupy a full beat of their own even though English speakers barely count them as half a consonant. The first is small っ (促音, sokuon)—notice it is half the height of regular つ (tsu). Small っ is not pronounced 'tsu' at all. It is a one-beat silent spring-load: your mouth moves into position for the very next consonant and holds the pause for one full click before releasing it. That single beat of suspense separates きて (ki-te, two beats: 'please come') from きって (ki-[hold]-te, three beats: 'postage stamp').",
              "The second beat-holder is syllabic ん (撥音, hatsuon), the only consonant in Japanese that stands on a stepping stone without a vowel partner. In English, the 'n' and 'm' inside 'shinbun' feel fused onto the vowels before them, sounding like two syllables. In Japanese, しんぶん (新聞, newspaper) is unmistakably four even beats: shi · n · bu · n. Hum ん gently for its full beat, let your mouth naturally anticipate whatever sound comes next, and your Japanese will instantly sound twice as clear.",
            ],
          },
          {
            type: "examples",
            title: "Clapping Out Mora Beats Cleanly",
            items: [
              {
                jp: "切手をください。",
                markup: "{切手|きって}をください。",
                en: "Stamps, please.",
                literal: "Postage-stamp [object] please-give.",
                note: "きって is 3 beats (き・っ・て). Rush past the small っ and you just asked the clerk to come closer (きて).",
              },
              {
                jp: "ちょっと待ってください。",
                markup: "ちょっと{待|ま}ってください。",
                en: "Please wait just a moment.",
                literal: "A-little wait-and please.",
                note: "Two small っ beats in one survival gem: ちょ・っ・と (3) and ま・っ・て (3).",
              },
              {
                jp: "新聞とパンです。",
                markup: "{新聞|しんぶん}とパンです。",
                en: "It's a newspaper and bread.",
                literal: "Newspaper and bread is.",
                note: "しんぶん takes 4 even beats (し・ん・ぶ・ん) and パン takes 2 beats (パ・ン).",
              },
              {
                jp: "喫茶店琥珀はここです。",
                markup: "{喫茶店|きっさてん}{琥珀|こはく}はここです。",
                en: "Kissaten Kohaku is right here.",
                literal: "Coffeehouse Kohaku as-for, here is.",
                note: "きっさてん has both special beats in one word: き・っ・さ・て・ん (5 crisp beats).",
              },
            ],
          },
          {
            type: "scene",
            title: "The 7:08 a.m. Register Speed-Run",
            location: "Convenience store counter, Kichijōji",
            lines: [
              {
                speaker: "Clerk",
                role: "Convenience store staff",
                jp: "いらっしゃいませ。おにぎりは温めますか。",
                markup: "いらっしゃいませ。おにぎりは{温|あたた}めますか。",
                en: "Welcome! Would you like your rice ball warmed up?",
                literal: "Welcome. Rice-ball as-for, warm-up?",
              },
              {
                speaker: "Leo",
                role: "Clutching his notebook",
                jp: "えっと…すみません、もう一回お願いします。",
                markup: "えっと…すみません、もう{一回|いっかい}お{願|ねが}いします。",
                en: "Um... excuse me, one more time, please?",
                literal: "Um... excuse-me, one-more-time please.",
              },
              {
                speaker: "Mika",
                role: "Next in line with iced tea",
                jp: "レオさん、「ホットにしますか」ですよ。",
                markup: "レオさん、「ホットにしますか」ですよ。",
                en: "Leo, they're asking if you want it heated up.",
              },
              {
                speaker: "Leo",
                jp: "あっ、お願いします！",
                markup: "あっ、お{願|ねが}いします！",
                en: "Oh—yes, please!",
              },
              {
                speaker: "Clerk",
                jp: "袋はいりますか。",
                markup: "{袋|ふくろ}はいりますか。",
                en: "Do you need a plastic bag?",
                literal: "Bag as-for, need?",
              },
              {
                speaker: "Leo",
                jp: "大丈夫です。ありがとうございます。",
                markup: "{大丈夫|だいじょうぶ}です。ありがとうございます。",
                en: "I'm fine without one, thank you very much.",
              },
            ],
            punchline:
              "Outside on the sidewalk, Mochi the calico cat watches Leo emerge victorious with a warm salmon rice ball and zero accidental plastic bags.",
          },
        ],
      },
      {
        id: "long-vowels-aunts-and-beer",
        heading: "Long Vowels: How Not to Order a Skyscraper at Happy Hour",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, holding a vowel twice as long only changes your emotional volume: 'coffee' and 'cooooffee' still refer to the exact same roasted bean juice. Because Japanese counts time in strict mora beats, stretching a vowel from one beat to two beats creates a brand-new word in the dictionary. Shortening or lengthening a vowel by accident does not sound like a charming foreign accent—it swaps nouns right out from under your sentence.",
              "Consider Japan's favorite cautionary family reunion: おばさん (o-ba-sa-n, four beats) means 'aunt' or a polite-ish reference to a middle-aged woman, whereas おばあさん (o-ba-a-sa-n, five beats) means 'grandmother' or an elderly woman. Drop or add that single extra あ beat when greeting your forty-one-year-old landlord on the stairs, and one of you may need to move apartments. The exact same one-beat gap separates おじさん (uncle) from おじいさん (grandfather), and ここ (here) from こうこう (high school).",
              "In hiragana, spelling two-beat vowels follows a famously tidy pattern with two historical plot twists. You double あ, い, and う with the matching vowel (おかあさん, おいしい, すうじ). However, long え-row vowels are usually spelled by adding い—so せんせい (teacher) and えいが (movie) look like 'sensei' and 'eiga' on paper, yet smooth out in natural speech to a steady two-beat 'sensee' and 'eega' (with rare exceptions like おねえさん, older sister). Similarly, long お-row vowels almost always add う, as in とうきょう (To-o-kyo-o, four beats) and ありがとう, while a small VIP club of native words like おおきい (big) and とお (ten) spell the stretch with お.",
              "Katakana makes vowel length refreshingly visual: whenever you stretch any vowel for an extra beat, you draw a clean 長音 dash, ー (chōonpu). Horizontal text draws it left-to-right—コーヒー (ko-o-hi-i, four beats)—while vertical street banners rotate it ninety degrees to point straight up and down so nobody confuses it with the kanji number one (一). Respect that dash, and you will never demand an office building at happy hour.",
            ],
          },
          {
            type: "pitfall",
            title: "How Not to Say It: Ordering Real Estate Instead of Refreshment",
            wrong: {
              jp: "すみません、冷たいビルをください！",
              markup: "すみません、{冷|つめ}たいビルをください！",
              literal: "Excuse me, one icy-cold multi-story office building, please!",
            },
            right: {
              jp: "すみません、冷たいビールをください。",
              markup: "すみません、{冷|つめ}たいビールをください。",
              en: "Excuse me, one cold beer, please.",
            },
            explanation:
              "Without the katakana long-vowel dash ー, ビル (bi-ru, 2 beats) means a commercial building, whereas ビール (bi-i-ru, 3 beats) is beer. Hold the 'bii' for two full metronome clicks unless you brought commercial zoning permits to dinner.",
          },
          {
            type: "examples",
            title: "Minimal Pairs Where One Beat Changes Everything",
            items: [
              {
                jp: "おばあさんはとても元気です。",
                markup: "おばあさんはとても{元気|げんき}です。",
                en: "Grandmother is doing great.",
                literal: "Grandmother as-for, very energetic is.",
                note: "Five beats in お・ば・あ・さ・ん. Four beats (おばさん) shifts generations to 'aunt.'",
              },
              {
                jp: "アイスコーヒーとチーズケーキをください。",
                markup: "アイスコーヒーとチーズケーキをください。",
                en: "Iced coffee and cheesecake, please.",
                literal: "Iced-coffee and cheesecake [object] please-give.",
                note: "Notice four ー dashes across two loanwords—each dash earns a full beat of vowel length.",
              },
              {
                jp: "東京の先生は優しいです。",
                markup: "{東京|とうきょう}の{先生|せんせい}は{優|やさ}しいです。",
                en: "The teacher in Tokyo is kind.",
                literal: "Tokyo's teacher as-for, kind is.",
                note: "とうきょう uses お-row + う twice; せんせい uses え-row + い for a smooth long 'ee' sound.",
              },
              {
                jp: "ここは吉祥寺の高校です。",
                markup: "ここは{吉祥寺|きちじょうじ}の{高校|こうこう}です。",
                en: "This place is a high school in Kichijōji.",
                literal: "Here as-for, Kichijōji's high-school is.",
                note: "ここ (2 beats, 'here') vs. こうこう (4 beats, 'high school') side by side in one sentence.",
              },
            ],
          },
        ],
      },
      {
        id: "first-survival-phrases",
        heading: "Five Survival Phrases That Carry Half of Day One",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Now that you can hear the rhythm inside the scripts, you only need five social Swiss-army phrases to navigate Kichijōji like a civilized neighbor rather than a panicked mime. The undisputed champion is すみません (sumimasen). Textbooks translate it as 'excuse me,' which sells it wildly short. すみません gets a waiter's attention, apologizes when your backpack brushes someone on the Chūō Line, and even expresses warm gratitude when a stranger holds an elevator door—because you are acknowledging the tiny trouble they took on your behalf.",
              "Right beside it sit your two polite request tools: ください (kudasai) and お願いします (onegai shimasu). Both translate to 'please,' yet they have distinct jobs. Reach for [Noun] + をください when asking for a tangible object to be handed over ('Hot coffee, please'). Reach for お願いします when asking for a service, choosing an option ('Warmed up, please'), handing your IC transit card to an attendant, or welcoming good fortune. When in doubt at a counter, a gentle nod with お願いします almost never misses.",
              "For gratitude, ありがとうございます (arigatō gozaimasu) is your everyday 'thank you' for shop staff, your future boss Buchō Takahashi, and café masters alike; save bare ありがとう for close friends. Notice too that in brisk speech, the final う of です (desu) and ます (masu) goes nearly silent—closer to 'dess' and 'mass' than a heavy 'deh-soo.'",
              "Finally, tuck 大丈夫です (daijōbu desu) into your front pocket. Literally 'It is all right,' it doubles as Japan's gentlest 'No, thank you' whenever a cashier offers a receipt, chopsticks, or a plastic bag—reassuring the clerk that your bagless state is completely under control.",
            ],
          },
          {
            type: "scene",
            title: "Dropped Notebook Outside Kissaten Kohaku",
            location: "Side street off Sun Road Arcade, Kichijōji",
            lines: [
              {
                speaker: "Leo",
                role: "Juggling warm rice ball and notebook",
                jp: "あっ、すみません！",
                markup: "あっ、すみません！",
                en: "Oh—excuse me!",
              },
              {
                speaker: "Kenji-san",
                role: "Sweeping the café entryway",
                jp: "おはようございます。どうぞ、ノートです。",
                markup: "おはようございます。どうぞ、ノートです。",
                en: "Good morning. Here you go—your notebook.",
                literal: "Good-morning. Please-go-ahead, notebook is.",
              },
              {
                speaker: "Leo",
                jp: "ありがとうございます！",
                markup: "ありがとうございます！",
                en: "Thank you so much!",
              },
              {
                speaker: "Mika",
                jp: "健司さん、おはようございます。もちも元気ですね。",
                markup: "{健司|けんじ}さん、おはようございます。もちも{元気|げんき}ですね。",
                en: "Good morning, Kenji-san. Mochi looks lively today too, doesn't she?",
              },
              {
                speaker: "Kenji-san",
                jp: "ええ。コーヒーはいかがですか。",
                markup: "ええ。コーヒーはいかがですか。",
                en: "Indeed. Would you care for some coffee?",
                literal: "Yes. Coffee as-for, how-is-it?",
              },
              {
                speaker: "Leo",
                jp: "はい、お願いします！",
                markup: "はい、お{願|ねが}いします！",
                en: "Yes, please!",
              },
            ],
            punchline:
              "Mochi vacates the sunny patch by the doorway with theatrical slowness, granting Leo temporary café-entry privileges.",
          },
          {
            type: "callout",
            kind: "culture",
            title: "Why 大丈夫です Beats a Direct 'No' at Counters",
            body: "Convenience-store clerks run through a lightning checklist—warming, bags, chopsticks, point cards. Answering いいえ (No) isn't rude, yet it can sound slightly stiff on its own. Smiling lightly with a small hand wave and saying 大丈夫です ('I'm all set, thanks') closes the loop warmly and keeps the morning line gliding.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "コンビニ",
        reading: "コンビニ",
        meaning: "convenience store",
        note: "Clipped loanword from 'convenience store'; written in katakana.",
      },
      {
        word: "おにぎり",
        reading: "おにぎり",
        meaning: "rice ball",
        note: "Everyday hiragana staple, often wrapped in crisp nori seaweed.",
      },
      {
        word: "すみません",
        reading: "すみません",
        meaning: "excuse me; I'm sorry; thank you (for the trouble)",
        note: "Your #1 social opener for getting attention or apologizing lightly.",
      },
      {
        word: "ありがとうございます",
        reading: "ありがとうございます",
        meaning: "thank you very much (polite)",
        note: "Keep the ございます half attached with staff, strangers, and coworkers.",
      },
      {
        word: "お願いします",
        reading: "おねがいします",
        meaning: "please (when requesting a service or accepting an offer)",
        note: "Pairs naturally with choices, favors, and handing items to clerks.",
      },
      {
        word: "ください",
        reading: "ください",
        meaning: "please give me (after を)",
        note: "Use Noun + をください when ordering food, drinks, or tickets.",
      },
      {
        word: "大丈夫",
        reading: "だいじょうぶ",
        meaning: "all right; okay; no thank you (with です)",
        note: "Five mora beats: だ・い・じょ・う・ぶ.",
      },
      {
        word: "切手",
        reading: "きって",
        meaning: "postage stamp",
        note: "Classic small-っ practice word (3 beats); contrast with きて ('come').",
      },
      {
        word: "おばあさん",
        reading: "おばあさん",
        meaning: "grandmother; elderly woman",
        note: "Hold the long あ for two full beats so it doesn't shrink into おばさん ('aunt').",
      },
      {
        word: "ビール",
        reading: "ビール",
        meaning: "beer",
        note: "Three beats with katakana ー; drop the dash and ビル means 'building.'",
      },
    ],
    miniChecks: [
      {
        id: "l1-check-scripts",
        prompt: "In the sentence レオさんは東京にいます, why are three scripts working side by side?",
        contextJp: "レオさんは東京にいます。",
        contextMarkup: "レオさんは{東京|とうきょう}にいます。",
        choices: [
          "Katakana writes the foreign name レオ, kanji packs the place meaning 東京, and hiragana handles particles and verb grammar.",
          "Japanese writers alternate scripts randomly so paragraphs look decorative.",
          "東京 is a foreign loanword, while レオ is a grammatical particle.",
          "Hiragana is only allowed at the very end of sentences.",
        ],
        answerIndex: 0,
        explanation:
          "Each script wears a clear uniform: katakana flags foreign names and loanwords (レオ), kanji carries core meaning nouns/roots (東京), and hiragana provides particles (は, に) and verb endings (います).",
      },
      {
        id: "l1-check-mora",
        prompt: "How many even mora beats (metronome clicks) are in きっさてん (喫茶店, coffeehouse)?",
        contextJp: "喫茶店",
        contextMarkup: "{喫茶店|きっさてん}",
        choices: [
          "Three beats (kiss-sa-ten)",
          "Four beats (ki-ssa-te-n)",
          "Five beats (き・っ・さ・て・ん)",
          "Six beats (ki-tsu-sa-te-n-u)",
        ],
        answerIndex: 2,
        explanation:
          "Both the silent hold っ and the final nasal ん claim a full beat of their own: き (1) ・ っ (2) ・ さ (3) ・ て (4) ・ ん (5).",
      },
      {
        id: "l1-check-long-vowel",
        prompt:
          "Leo wants to ask a waiter for a cold beer rather than real estate. Which spelling and rhythm does he need?",
        choices: [
          "ビルをください (2 beats on ビル)",
          "ビールをください (3 beats, holding ビー for two beats)",
          "びるうをください (hiragana with う)",
          "ビっルをください (with a silent hold)",
        ],
        answerIndex: 1,
        explanation:
          "Katakana stretches vowels with ー: ビール (bi-i-ru, 3 beats) is beer, whereas ビル (bi-ru, 2 beats) is a multi-story building.",
      },
      {
        id: "l1-check-konbini",
        prompt:
          "A convenience-store clerk asks 袋はいりますか ('Do you need a bag?'). You already have Mika's tote bag. What is the smoothest everyday reply?",
        contextJp: "袋はいりますか。",
        contextMarkup: "{袋|ふくろ}はいりますか。",
        choices: [
          "袋をください。",
          "すみません、もう一回。",
          "大丈夫です。ありがとうございます。",
          "おはようございます。",
        ],
        answerIndex: 2,
        explanation:
          "大丈夫です ('I'm fine / all set') paired with ありがとうございます politely declines bags, receipts, or chopsticks without sounding abrupt.",
      },
    ],
    takeaway:
      "You now know why Japanese mixes three scripts to create instant visual landmarks, how mora beats turn っ, ん, and long vowels into rhythmic precision, and how five polite phrases unlock every counter in Kichijōji. Step inside Kissaten Kohaku next—because Leo is about to sit down, open his menu, and proudly announce that he is a tall glass of iced coffee.",
    practiceTools: [
      {
        file: "kana.html",
        name: "仮名 · Kana",
        action: "Drill hiragana and katakana recognition",
        reason: "Lock in the 46 core shapes, dakuten voices, and katakana lookalikes while Lesson 1 is fresh.",
      },
      {
        file: "eawase.html",
        name: "絵合わせ · Eawase",
        action: "Play a round of kana memory matching",
        reason: "Pair hiragana and katakana equivalents visually so loanwords on menus stop slowing you down.",
      },
      {
        file: "shiryo.html",
        name: "資料 · Shiryō",
        action: "Open or print the kana reference sheet",
        reason: "Keep a clean gojūon chart beside you as you read the café dialogues in Lesson 2.",
      },
    ],
  },

  "i-am-not-an-iced-coffee": {
    slug: "i-am-not-an-iced-coffee",
    hook: {
      setting: "10:18 a.m. · Counter seats at Kissaten Kohaku, a quiet side street in Kichijōji",
      text: "Inside Kissaten Kohaku, amber pendant lamps glow over dark mahogany, jazz piano drifts from a corner speaker, and glass siphon flasks bubble like a very polite chemistry lab. Behind the counter, silver-haired master Kenji-san wipes a porcelain saucer while Mika flips through a morning menu. Leo has spent nine minutes rehearsing his first real Japanese sentence in his crumpled notebook. He knows わたし means 'I.' He knows です means 'am / is.' So when Kenji-san steps over with two glasses of ice water, Leo sits bolt upright, beams with heroic confidence, and declares: わたしはアイスコーヒーです—which, according to every English instinct in Leo's body, ought to mean 'I am an iced coffee.' Leo freezes in horror, waiting for Mika to laugh. Instead, Kenji-san nods serenely and reaches for the cold-brew carafe. Welcome to the wonderful, elastic world of Japanese topics.",
    },
    sections: [
      {
        id: "wa-desu-and-the-eel-sentence",
        heading: "X は Y です, and the Famous Japanese 'Eel Sentence'",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Every beginner textbook opens with X は Y です and translates it as 'X is Y.' That translation works splendidly ninety percent of the time—わたしはレオです ('I am Leo'), もちは猫です ('Mochi is a cat')—right up until someone sits down at a diner and says ぼくはうなぎだ ('As for me, eel') or わたしはアイスコーヒーです ('As for me, iced coffee'). Nobody in Tokyo believes Leo has transformed into chilled arabica beans. Why does the sentence work anyway?",
              "Because は (pronounced 'wa' when acting as a particle, even though it is always spelled with the hiragana は 'ha'!) is not a mathematical equals sign. Think of は as opening a labeled file folder on the table: 'As for X, here is the relevant comment: Y.' When you introduce yourself, the relevant comment inside the 'me' folder is your name ('As for me—Leo'). When Kenji-san is taking drink orders around a table, the relevant comment inside the 'me' folder is your drink choice ('As for me—iced coffee'). Japanese linguists affectionately call this classic shortcut an うなぎ文 ('eel sentence'), and native speakers use it at cafés every single day.",
              "Of course, context is doing half the magic! Utter わたしはタマゴサンドです while holding a menu at Kissaten Kohaku, and you get a glorious thick-cut egg sandwich. Utter the exact same words at an office welcome meeting when your manager asks everyone to introduce themselves, and twenty coworkers will wonder why the new hire identifies as toasted bread and mayonnaise.",
              "At the far end of the sentence sits です (desu, pronounced with a crisp, nearly silent final 'u' like 'dess'). Rather than conjugating wildly for 'am,' 'are,' and 'is' the way English does, です stays refreshingly identical whether we are talking about I, you, Mika, or three cats. Its job is twofold: it affirms the comment ('it is so') and wraps the entire statement in polite, respectful everyday attire.",
            ],
          },
          {
            type: "examples",
            title: "Putting X は Y です to Work (With and Without Menus)",
            items: [
              {
                jp: "私はレオです。",
                markup: "{私|わたし}はレオです。",
                en: "I am Leo.",
                literal: "I as-for, Leo is.",
                note: "Notice particle は is written は ('ha') but always pronounced 'wa.'",
              },
              {
                jp: "美香さんは会社員です。",
                markup: "{美香|みか}さんは{会社員|かいしゃいん}です。",
                en: "Mika is an office worker.",
                literal: "Mika-san as-for, company-employee is.",
                note: "Attach さん to other people's names for warm everyday respect—never to your own name!",
              },
              {
                jp: "私はアイスコーヒーです。",
                markup: "{私|わたし}はアイスコーヒーです。",
                en: "I'll have an iced coffee. (when ordering)",
                literal: "I as-for, iced-coffee is.",
                note: "A textbook 'eel sentence': は sets you as the topic while the menu context supplies 'my order.'",
              },
              {
                jp: "もちは猫です。",
                markup: "もちは{猫|ねこ}です。",
                en: "Mochi is a cat.",
                literal: "Mochi as-for, cat is.",
                note: "Same です whether the topic is a person, an order, or neighborhood royalty.",
              },
            ],
          },
          {
            type: "scene",
            title: "Morning Set at Kissaten Kohaku",
            location: "Mahogany counter, Kissaten Kohaku",
            lines: [
              {
                speaker: "Kenji-san",
                role: "Master of Kissaten Kohaku",
                jp: "ご注文はお決まりですか。",
                markup: "ご{注文|ちゅうもん}はお{決|き}まりですか。",
                en: "Have you decided on your order?",
                literal: "Order as-for, decided is?",
              },
              {
                speaker: "Mika",
                jp: "私はホットコーヒーとトーストです。",
                markup: "{私|わたし}はホットコーヒーとトーストです。",
                en: "For me, hot coffee and toast.",
              },
              {
                speaker: "Leo",
                jp: "えっと…私はアイスコーヒーです！",
                markup: "えっと…{私|わたし}はアイスコーヒーです！",
                en: "Um... I'll have the iced coffee!",
              },
              {
                speaker: "Kenji-san",
                jp: "かしこまりました。アイスコーヒーですね。",
                markup: "かしこまりました。アイスコーヒーですね。",
                en: "Certainly. One iced coffee, right.",
              },
              {
                speaker: "Leo",
                role: "Whispering to Mika",
                jp: "美香さん…私はコーヒーじゃないですよね？",
                markup: "{美香|みか}さん…{私|わたし}はコーヒーじゃないですよね？",
                en: "Mika... I didn't just claim to be actual coffee, right?",
              },
              {
                speaker: "Mika",
                jp: "大丈夫です。ここでは人間ですよ。",
                markup: "{大丈夫|だいじょうぶ}です。ここでは{人間|にんげん}ですよ。",
                en: "You're safe. Inside a café, you're still human.",
              },
            ],
            punchline:
              "Leo writes 'は = folder label, NOT transformation spell' in capital letters across page four of his notebook.",
          },
        ],
      },
      {
        id: "polite-negatives-janai-desu",
        heading: "Polite Denial: じゃないです, ではありません, and Sentence-End Suspense",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Sooner or later—usually within twelve minutes of landing—you will need to clarify what something is not. Maybe someone mistakes your umbrella for theirs, maybe a tourist asks if you are station staff, or maybe Mochi glares at you when someone calls her a small dog. In English, we drop the word 'not' right after the verb near the start of the sentence ('I am not the manager'). Japanese saves that plot twist for the very last syllables.",
              "To turn X は Y です into a polite negative, swap です for one of two trusty endings: じゃないです (janai desu) or ではありません (dewa arimasen). Think of them as smart-casual versus business-suit polite. In ninety percent of warm, real-world conversations—chatting with Mika, clarifying an order with Kenji-san, meeting neighbors—じゃないです sounds natural, friendly, and effortlessly polite.",
              "Where did じゃないです come from? In spoken Japanese, では (dewa) contracts smoothly into じゃ (ja), much the way 'is not' relaxes into 'isn't.' When the occasion calls for crisp, unwrinkled formality—writing a work email, giving a presentation, or introducing yourself carefully to Buchō Takahashi on Monday morning—simply un-contract it to ではありません. Both mean the exact same thing ('is not Y'); knowing both lets you dress your sentence for either a coffee shop or a conference room.",
              "Notice the deeper design rule hiding here: Japanese is a head-final language. Topics and nouns line up first, while truth, negation, past tense, and questions all wait patiently at the caboose. Never stop listening halfway through a Japanese sentence! Until the speaker lands on です or じゃないです, you do not actually know whether Leo is the company president or definitely not the company president.",
            ],
          },
          {
            type: "examples",
            title: "Clearing Up Misunderstandings Politely",
            items: [
              {
                jp: "これはコーヒーじゃないです。紅茶です。",
                markup: "これはコーヒーじゃないです。{紅茶|こうちゃ}です。",
                en: "This isn't coffee. It's black tea.",
                literal: "This as-for, coffee is-not. Black-tea is.",
                note: "Everyday spoken polite negative with じゃないです—smooth and natural.",
              },
              {
                jp: "私は部長ではありません。",
                markup: "{私|わたし}は{部長|ぶちょう}ではありません。",
                en: "I am not the department manager.",
                literal: "I as-for, department-manager is-not.",
                note: "Crisp, formal ではありません fits office hallways and official settings.",
              },
              {
                jp: "今日は日曜日じゃないです。月曜日です。",
                markup: "{今日|きょう}は{日曜日|にちようび}じゃないです。{月曜日|げつようび}です。",
                en: "Today isn't Sunday. It's Monday.",
                literal: "Today as-for, Sunday is-not. Monday is.",
                note: "Tragic news on any alarm clock, delivered cleanly at the end of the clause.",
              },
              {
                jp: "それは私の傘じゃないです。",
                markup: "それは{私|わたし}の{傘|かさ}じゃないです。",
                en: "That isn't my umbrella.",
                literal: "That as-for, my umbrella is-not.",
                note: "これ ('this near me') vs. それ ('that near you') keeps lost-and-found crystal clear.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "Pointing Words: これ, それ, and あれ",
            body: "Japanese divides 'this/that' by personal territory: これ is something right by the speaker ('this here'), それ is something right by the listener ('that by you'), and あれ is something over there away from both of you ('that over yonder'). All three stand alone as full nouns right before は!",
          },
        ],
      },
      {
        id: "questions-with-ka-and-mo",
        heading: "Questions Without Word-Order Gymnastics: か and も",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "English forces learners through acrobatic hoops just to ask a simple question: 'Mika is an engineer' flips inside out to become 'Is Mika an engineer?' Japanese looks at that word-order scramble with gentle sympathy and refuses to participate. Keep your polite statement in the exact same order, add the question particle か (ka) onto the end with a light upward lilt, and boom—instant polite question.",
              "Thus 美香さんは会社員です ('Mika is an office worker') becomes 美香さんは会社員ですか ('Is Mika an office worker?'). In standard Japanese print, polite sentences ending in か don't even require a Western question mark—the character か already is the spoken question mark, so a calm Japanese period (。) finishes the job, though you will see ？ plenty in text messages and casual signs.",
              "Answering a noun question is equally tidy. To confirm, say はい、そうです ('Yes, that's right') or repeat the noun with です. To gently correct a mistaken guess ('Is that coffee?'), say いいえ、ちがいます ('No, that's different / not quite') or name what it isn't with じゃないです before supplying the real answer. ちがいます sounds terrifyingly dramatic if translated literally as 'It differs!', yet in everyday Japanese it simply means 'Oh, nope—wrong guess!'",
              "Once one fact is on the table, particle も (mo, 'also / too') lets a second topic piggyback effortlessly. Here is the one golden rule of も: it evicts は completely rather than sitting beside it. If Mika says 私は会社員です and Leo wants to chime in 'Me too!', he says 私も会社員です—never 私はも. Think of は and も as two hats trying to sit on the exact same topic slot: only one fits at a time.",
            ],
          },
          {
            type: "examples",
            title: "Asking With か and Piggybacking With も",
            items: [
              {
                jp: "あの方は高橋部長ですか。",
                markup: "あの{方|かた}は{高橋|たかはし}{部長|ぶちょう}ですか。",
                en: "Is that person over there Manager Takahashi?",
                literal: "That-person-over-there as-for, Takahashi-manager is?",
                note: "Adding か turns the statement into a polite question with zero word shuffling.",
              },
              {
                jp: "いいえ、ちがいます。健司さんです。",
                markup: "いいえ、ちがいます。{健司|けんじ}さんです。",
                en: "No, that's someone else. That's Kenji-san.",
                literal: "No, differs. Kenji-san is.",
                note: "いいえ、ちがいます is the go-to natural correction when someone guesses the wrong noun.",
              },
              {
                jp: "レオさんもカナダ人ですか。",
                markup: "レオさんもカナダ{人|じん}ですか。",
                en: "Are you Canadian too, Leo?",
                literal: "Leo-san also, Canada-person is?",
                note: "も replaces は cleanly and combines smoothly with question particle か.",
              },
              {
                jp: "はい、私もカナダ人です。",
                markup: "はい、{私|わたし}もカナダ{人|じん}です。",
                en: "Yes, I'm Canadian too.",
                literal: "Yes, I also Canada-person is.",
                note: "Country + 人 (じん) builds nationalities effortlessly: 日本人, アメリカ人, カナダ人.",
              },
            ],
          },
        ],
      },
      {
        id: "noun-linker-no-and-pronoun-drop",
        heading: "Gluing Nouns With の and the Art of Vanishing Pronouns",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If は and です build the frame of your house, particle の (no) furnishes every room inside it. Whenever one noun describes, owns, or narrows down another noun, Japanese links them as [Modifier] の [Main Noun]. The easiest English comparison is apostrophe-s: レオさんのノート means 'Leo's notebook,' and 私の傘 means 'my umbrella.'",
              "Yet の goes much further than ownership. It also handles category labels where English stacks nouns together or uses 'of' and 'in': 日本語の先生 ('Japanese-language teacher'), 吉祥寺の喫茶店 ('a café in Kichijōji'), 東京の会社 ('a Tokyo company'). Keep one compass rule in mind and you will never read a の chain backward: the final noun after の is always the main thing itself, while everything before の tells you which kind or whose it is. Better still, when the main noun is obvious from context, you can drop it right after の—これは美香さんのです ('This one is Mika's!').",
              "Speaking of dropping obvious words, let us cure the classic beginner affliction known as Watashi Overload. In English, grammar arrests you if you leave out subjects: 'Am Leo. Am Canadian. Am office worker' sounds like a telegram from 1912. In Japanese, once a topic has stepped onto the stage—or when everyone in the room can plainly see you are talking about yourself—repeating 私は in every single sentence sounds like shining a flashlight under your own chin every four seconds. Introduce 私は once if needed, then let it vanish.",
              "Even more important is the pronoun you should almost never touch: あなた ('you'). Language apps adore あなた because they crave a one-to-one match for English 'you.' In real Tokyo life, あなた feels curiously stiff—reserved for anonymous forms, public-service ads, or wives addressing husbands across breakfast tables—and overusing it to someone whose name you actually know can sound oddly confrontational. Once you learn someone's name or title, use レオさん or 部長 instead of 'you'!",
            ],
          },
          {
            type: "pitfall",
            title: "How Not to Say It: Watashi Overload, わ Typos, and Staring Contest あなた",
            wrong: {
              jp: "私わレオです。私は会社員です。あなたも会社員ですか。",
              markup:
                "{私|わたし}わレオです。{私|わたし}は{会社員|かいしゃいん}です。あなたも{会社員|かいしゃいん}ですか。",
              literal: "AS FOR ME [misspelled], Leo! AS FOR ME, office worker! Are YOU-STRANGER an office worker too?!",
            },
            right: {
              jp: "私はレオです。会社員です。美香さんも会社員ですか。",
              markup:
                "{私|わたし}はレオです。{会社員|かいしゃいん}です。{美香|みか}さんも{会社員|かいしゃいん}ですか。",
              en: "I'm Leo. I'm an office worker. Are you an office worker too, Mika?",
            },
            explanation:
              "Three instant upgrades in one breath: spell the topic particle は (never わ), drop the redundant second 私は once you're already the topic, and address people warmly by Name + さん instead of textbook あなた.",
          },
          {
            type: "scene",
            title: "Mystery Notebook in the Fourth-Floor Hallway",
            location: "Office reception area, Monday morning",
            lines: [
              {
                speaker: "Buchō Takahashi",
                role: "Department Manager",
                jp: "おはようございます。これは美香さんのノートですか。",
                markup: "おはようございます。これは{美香|みか}さんのノートですか。",
                en: "Good morning. Is this your notebook, Mika?",
              },
              {
                speaker: "Mika",
                jp: "おはようございます、部長。いいえ、私のじゃないです。レオさんのです。",
                markup: "おはようございます、{部長|ぶちょう}。いいえ、{私|わたし}のじゃないです。レオさんのです。",
                en: "Good morning, Manager. No, it isn't mine. It's Leo's.",
              },
              {
                speaker: "Leo",
                jp: "あっ、私の日本語のノートです！すみません。",
                markup: "あっ、{私|わたし}の{日本語|にほんご}のノートです！すみません。",
                en: "Oh—that's my Japanese notebook! Excuse me.",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "はじめまして、高橋です。レオさんも新しい社員ですね。",
                markup: "はじめまして、{高橋|たかはし}です。レオさんも{新|あたら}しい{社員|しゃいん}ですね。",
                en: "Nice to meet you, I'm Takahashi. You're a new team member too, aren't you, Leo?",
              },
              {
                speaker: "Leo",
                jp: "はじめまして、レオです。よろしくお願いします！",
                markup: "はじめまして、レオです。よろしくお{願|ねが}いします！",
                en: "Nice to meet you, I'm Leo. I look forward to working with you!",
              },
            ],
            punchline:
              "Thankfully, Buchō Takahashi does not flip open page four to discover 'I AM NOT AN ICED COFFEE' underlined three times in red ink.",
          },
          {
            type: "callout",
            kind: "culture",
            title: "はじめまして and よろしくお願いします: The Bookends of Every Introduction",
            body: "Every Japanese self-introduction wears matching bookends: open with はじめまして ('Nice to meet you—for the first time'), state your name with です, and close with a light bow and よろしくお願いします ('Please treat me favorably / let's work well together'). Zero need to translate it literally; it is social sunshine.",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "私",
        reading: "わたし",
        meaning: "I; me",
        note: "Polite all-purpose 'I' for everyone; drop it once context makes the topic obvious.",
      },
      {
        word: "会社員",
        reading: "かいしゃいん",
        meaning: "company employee; office worker",
        note: "Used to describe your general occupation (会社 company + 員 member).",
      },
      {
        word: "先生",
        reading: "せんせい",
        meaning: "teacher; instructor; doctor",
        note: "Respectful title and noun—never use it to refer to yourself!",
      },
      {
        word: "これ",
        reading: "これ",
        meaning: "this (thing near me)",
        note: "Standalone pronoun; pairs directly with は, も, or です.",
      },
      {
        word: "それ",
        reading: "それ",
        meaning: "that (thing near you)",
        note: "Points to an item in the listener's hands or immediate space.",
      },
      {
        word: "ちがいます",
        reading: "ちがいます",
        meaning: "no, that's wrong; that's not it",
        note: "Polite, everyday way to correct a mistaken assumption after いいえ.",
      },
      {
        word: "そう",
        reading: "そう",
        meaning: "so; that way (はい、そうです = 'Yes, that's right')",
        note: "そうですか with falling intonation means a thoughtful 'Oh, I see.'",
      },
      {
        word: "猫",
        reading: "ねこ",
        meaning: "cat",
        note: "Mochi's official job description outside Kissaten Kohaku.",
      },
      {
        word: "傘",
        reading: "かさ",
        meaning: "umbrella",
        note: "Frequently left on Chūō Line trains and reclaimed via の ('whose umbrella?').",
      },
      {
        word: "ノート",
        reading: "ノート",
        meaning: "notebook",
        note: "From English 'note(book)'; for a laptop computer, Japanese says ノートパソコン.",
      },
    ],
    miniChecks: [
      {
        id: "l2-check-eel",
        prompt:
          "At a café table, Mika says 私は紅茶です and Leo says 私はアイスコーヒーです. Why doesn't Kenji-san call a paramedic?",
        contextJp: "私はアイスコーヒーです。",
        contextMarkup: "{私|わたし}はアイスコーヒーです。",
        choices: [
          "アイスコーヒー secretly means 'new neighbor' in Kichijōji slang.",
          "は marks the topic folder ('As for me...'), so in an ordering context it naturally means 'My order is iced coffee.'",
          "です turns every noun before it into a past-tense verb.",
          "Japanese speakers cannot tell people apart from beverages.",
        ],
        answerIndex: 1,
        explanation:
          "Because は frames a topic ('As for X, the relevant point is Y') rather than forcing strict biological identity, X は [Menu Item] です is the completely natural Japanese way to state your order.",
      },
      {
        id: "l2-check-mo",
        prompt:
          "Mika says 私は会社員です ('I'm an office worker'). How does Leo naturally say 'I'm an office worker too'?",
        contextJp: "私は会社員です。",
        contextMarkup: "{私|わたし}は{会社員|かいしゃいん}です。",
        choices: ["私はも会社員です。", "私もは会社員です。", "私も会社員です。", "私の会社員です。"],
        answerIndex: 2,
        explanation:
          "Particle も ('also / too') completely replaces は in the topic slot—never stack は and も side by side.",
      },
      {
        id: "l2-check-no-order",
        prompt: "How do you link nouns with の to say 'a café in Kichijōji' (using 吉祥寺 and 喫茶店)?",
        choices: ["喫茶店の吉祥寺", "吉祥寺の喫茶店", "吉祥寺は喫茶店", "喫茶店も吉祥寺"],
        answerIndex: 1,
        explanation:
          "In A の B, the main noun always comes last! Since we are talking about a café (喫茶店) narrowed down by Kichijōji (吉祥寺), it goes 吉祥寺の喫茶店.",
      },
      {
        id: "l2-check-anata",
        prompt:
          "You want to ask your coworker Mika whether a pen on the desk is hers. Which phrasing sounds warmest and most natural?",
        choices: [
          "これはあなたのペンですか。",
          "これはペンわ美香さんですか。",
          "これは美香さんのペンですか。",
          "私は美香さんのペンじゃないです。",
        ],
        answerIndex: 2,
        explanation:
          "Using someone's name + さん (美香さんのペン) feels friendly and natural, whereas あなた sounds stiff or distant when you already know the listener's name.",
      },
    ],
    takeaway:
      "You can now open topics with は, affirm with です, politely deny with じゃないです or ではありません, ask effortless questions with か, link nouns with の, and skip awkward pronouns like a local. Good thing, too—because tomorrow morning at Kissaten Kohaku, the last matcha muffin goes missing, and only Japanese particles can solve the crime.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Break down simple は・の・です sentences",
        reason: "Inspect how topic markers, noun modifiers, and polite endings group together in real sentences.",
      },
      {
        file: "kotoba.html",
        name: "言葉 · Kotoba",
        action: "Look up everyday nouns for X は Y です",
        reason: "Grab occupations, café items, and personal belongings to build your own topic sentences.",
      },
      {
        file: "shiritori.html",
        name: "しりとり · Shiritori",
        action: "Chain Japanese nouns by final mora",
        reason: "Strengthen both your noun vocabulary and your ear for final kana beats (just watch out for ん!).",
      },
    ],
  },

  "great-wa-vs-ga-muffin-trial": {
    slug: "great-wa-vs-ga-muffin-trial",
    hook: {
      setting: "8:42 a.m. · The glass pastry case at Kissaten Kohaku, Kichijōji",
      text: "Every Thursday morning, Kenji-san bakes exactly six glazed Uji-matcha muffins. Five have been lawfully purchased by early commuters. The sixth—set aside on a white porcelain saucer near the sunny terrace door—has vanished into thin air, leaving behind a single emerald crumb. Three suspects occupy the immediate perimeter: Leo, holding a suspiciously crumpled paper napkin; Mika, calmly turning a page of her paperback; and Mochi the calico cat, grooming one snowy front paw with supreme legal indifference. Kenji-san adjusts his silver-rimmed spectacles like a polite detective in a vintage mystery drama. To clear Leo's good name, establish everyone's alibi, and reconstruct where every person and pastry moved, we are going to need Japan's hardest-working crew of tiny grammatical badges: particles.",
    },
    sections: [
      {
        id: "spotlight-ga-vs-stage-wa",
        heading: "Exhibit A: Stage-Setting は vs. Investigative Spotlight が",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Ask ten intermediate learners what haunted their dreams at the start of Japanese, and nine will whisper the exact same two kana: は versus が. Why does the crisis happen? Because English flattens both into the grammatical subject ('The cat is there' / 'The cat is cute'), hiding two completely different camera angles behind the same word order. Once you think like a theater lighting director instead of an English grammarian, the fog lifts immediately.",
              "Particle は (wa) controls the warm house lights over an established stage. When you say マフィンはおいしいです ('As for the muffins, they're delicious'), both you and your listener already have 'muffins' in shared awareness; は points past the topic so the real news lands in the comment afterward ('...are delicious!'). Because は frames one topic against the rest of the universe, it also excels at contrast: コーヒーは飲みますが、ミルクは飲みません ('Coffee I drink, whereas milk I don't')—or in Leo's nervous courtroom defense, 私は食べませんでした ('As for ME, I didn't eat it—though I make zero promises about the cat').",
              "Particle が (ga), by contrast, is a narrow, high-beam detective spotlight aimed directly at the noun right in front of it. が introduces brand-new actors onto the stage ('Look! There's a cat!' → あっ、猫がいます！) or singles out the exact suspect that fills an open blank. With が, the headline news lives before the particle, identifying who or what did the thing.",
              "Compare two nearly identical four-word sentences: 私はレオです versus 私がレオです. If you meet Mika in the elevator and introduce yourself ('Tell me about you'), you use は: 'As for me—I'm Leo.' Now imagine a delivery courier walks into the office holding an express parcel from Toronto and asks, 'Wait—which one of you is Leo?' Raising your hand and saying 私がレオです shines the spotlight squarely on 私: 'I am the one who is Leo!' Swap those two particles, and either you sound like you won an election during small talk or you ignore the courier's question.",
            ],
          },
          {
            type: "examples",
            title: "House Lights (は) vs. Detective Spotlight (が)",
            items: [
              {
                jp: "マフィンはお皿の上にはありません。",
                markup: "マフィンはお{皿|さら}の{上|うえ}にはありません。",
                en: "As for the muffin, it isn't on the plate.",
                literal: "Muffin as-for, plate's top-at-[contrast] exists-not.",
                note: "Everyone in the café already knows which missing muffin we're discussing, so は frames it.",
              },
              {
                jp: "あっ、ドアの近くにもちがいます！",
                markup: "あっ、ドアの{近|ちか}くにもちがいます！",
                en: "Oh! Mochi is right there near the door!",
                literal: "Oh, door's vicinity-at Mochi [spotlight] exists!",
                note: "Freshly spotting someone or announcing existence on the scene calls for が.",
              },
              {
                jp: "私がレオです。",
                markup: "{私|わたし}がレオです。",
                en: "I'm the one who's Leo.",
                literal: "I [spotlight] Leo is.",
                note: "Answers 'Who here is Leo?' by putting the identifying beam right before が.",
              },
              {
                jp: "私はトーストですが、美香さんはマフィンです。",
                markup: "{私|わたし}はトーストですが、{美香|みか}さんはマフィンです。",
                en: "I'm having toast, whereas Mika is having a muffin.",
                literal: "I as-for toast is-but, Mika-san as-for muffin is.",
                note: "Two は topics side by side create clean, effortless contrast.",
              },
            ],
          },
          {
            type: "callout",
            kind: "pattern",
            title: "The One-Line Lighting Check for は vs. が",
            body: "Ask yourself where the fresh news sits: [Known Topic] は [New Information About It] puts the news AFTER は. [Newly Identified Actor] が [Action / Presence] puts the news BEFORE が.",
          },
        ],
      },
      {
        id: "question-words-demand-ga",
        heading: "Exhibit B: Why Question Words Like だれ Demand が (Never は!)",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Back at the pastry case, Kenji-san asks the decisive question of the morning: 誰がマフィンを食べましたか ('Who ate the muffin?'). Pause and admire that 誰が (dare ga). One of the crispest, most reliable laws in all of Japanese grammar states that question words acting as the subject—誰 (who), 何 (what), どれ (which one)—must take が and can never, ever take は.",
              "Once you remember what は means, this rule isn't an arbitrary textbook punishment; it is pure common sense. Saying は tells your listener, 'Let's open the folder on that mutually familiar thing we both already recognize.' Saying 誰 ('who?') literally means 'I have no idea who this mystery culprit is!' Putting は onto 誰 would mean 'Speaking of that familiar acquaintance of ours named Mystery Unknown Person...'—which makes Japanese brains Divide By Zero.",
              "Better still, the question hands you the exact particle you need for the answer on a silver platter. When Kenji-san asks 誰が食べましたか ('WHO ate it?'), the suspect's identity is the brand-new information filling that spotlight slot. So the answer mirrors が right back: もちが食べました ('MOCHI ate it!').",
              "What if the question word sits at the end of the sentence instead of the beginning, like あの人は誰ですか ('Who is that person?')? Look closely: あの人 ('that person we can both see standing by the siphon counter') is already visible and shared, so あの人 happily wears は while 誰 sits at the end before ですか as the comment we are asking about. Question word at the subject slot → always が; known topic at the front → peacefully は.",
            ],
          },
          {
            type: "pitfall",
            title: "How Not to Say It: Interrogating Mr. 'Who' as an Old Friend",
            wrong: {
              jp: "誰は抹茶のマフィンを食べましたか。",
              markup: "{誰|だれ}は{抹茶|まっちゃ}のマフィンを{食|た}べましたか。",
              literal: "Speaking of that mutually known topic 'Who,' did they eat the matcha muffin?",
            },
            right: {
              jp: "誰が抹茶のマフィンを食べましたか。",
              markup: "{誰|だれ}が{抹茶|まっちゃ}のマフィンを{食|た}べましたか。",
              en: "Who ate the matcha muffin?",
            },
            explanation:
              "Question words like 誰 (who), 何 (what), and どれ (which) represent an unknown blank waiting to be spotlighted. Always pair subject question words—and the noun that answers them—with が, never は.",
          },
          {
            type: "scene",
            title: "Cross-Examination by the Siphon Counter",
            location: "Kissaten Kohaku, 8:45 a.m.",
            lines: [
              {
                speaker: "Kenji-san",
                role: "Inspecting an empty saucer",
                jp: "おや…ここにマフィンがありませんね。",
                markup: "おや…ここにマフィンがありませんね。",
                en: "Well now... there's no muffin here, is there?",
              },
              {
                speaker: "Leo",
                role: "Holding up empty hands",
                jp: "健司さん、私は食べませんでした！私はトーストだけです！",
                markup: "{健司|けんじ}さん、{私|わたし}は{食|た}べませんでした！{私|わたし}はトーストだけです！",
                en: "Kenji-san, *I* didn't eat it! I only had toast!",
              },
              {
                speaker: "Kenji-san",
                jp: "では、誰が食べましたか。",
                markup: "では、{誰|だれ}が{食|た}べましたか。",
                en: "Well then, who did eat it?",
              },
              {
                speaker: "Mika",
                role: "Pointing calmly toward the umbrella stand",
                jp: "あそこを見てください。椅子の下にもちがいますよ。",
                markup: "あそこを{見|み}てください。{椅子|いす}の{下|した}にもちがいますよ。",
                en: "Please look over there. Mochi is right under the chair.",
              },
              {
                speaker: "Leo",
                jp: "あっ！もちの鼻に緑のパウダーがあります！",
                markup: "あっ！もちの{鼻|はな}に{緑|みどり}のパウダーがあります！",
                en: "Aha! There's green powder right on Mochi's nose!",
              },
              {
                speaker: "Kenji-san",
                jp: "なるほど。犯人はもちですね。",
                markup: "なるほど。{犯人|はんにん}はもちですね。",
                en: "I see. As for the culprit—it's Mochi.",
              },
            ],
            punchline:
              "Notice Kenji-san's final line: once 'the culprit' is already an established concept in the room, 犯人 takes は while Mochi yawns without remorse.",
          },
        ],
      },
      {
        id: "direct-object-wo-and-motion-ni-e",
        heading: "Action Targets & Compass Arrows: Direct Object を, Plus に and へ",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In English, word order is destiny: 'Leo ate the muffin' and 'The muffin ate Leo' tell two very different mornings, one of them a horror film. Japanese keeps the verb anchored at the end, while every noun in front of the verb wears a tiny post-positional luggage tag—a particle attached right after the noun—announcing its exact role in the event.",
              "Whenever an action directly acts upon a thing—eating toast, drinking coffee, reading a book, opening a door—that target noun takes を. Here is a delightful piece of trivia: modern hiragana を exists for one job and one job only! It never appears inside regular vocabulary words anymore; whenever you spot を on a page, you are looking straight at the direct-object marker, pronounced cleanly as 'o' (identical in sound to お, though typed 'wo' on your keyboard).",
              "What about movement through Kichijōji—going to the station, coming to the café, returning home? Verbs of directional motion like 行きます (go), 来ます (come), and 帰ります (return home) do not 'act upon' a building with を; instead, they aim toward a destination using either に (ni) or へ (pronounced 'e' when used as a particle, joining は 'wa' and を 'o' in our cozy trio of historical spelling quirks!).",
              "How do に and へ differ when marking a destination? Picture に as a crisp map pin dropping onto the exact arrival point: 会社に行きます emphasizes reaching the office. Picture へ as a smooth compass arrow pointing along a heading: 新宿へ行きます or 東京へようこそ ('Welcome to Tokyo!') highlights the direction of travel. In everyday speech with 行きます, 来ます, and 帰ります, native speakers swap に and へ freely—so pick whichever feels natural and keep moving.",
            ],
          },
          {
            type: "examples",
            title: "Tagging Objects (を) and Destinations (に / へ)",
            items: [
              {
                jp: "レオさんは厚いトーストを食べます。",
                markup: "レオさんは{厚|あつ}いトーストを{食|た}べます。",
                en: "Leo eats thick-cut toast.",
                literal: "Leo-san as-for, thick toast [object] eats.",
                note: "トースト receives the eating action directly, so it wears を.",
              },
              {
                jp: "美香さんは駅に行きます。",
                markup: "{美香|みか}さんは{駅|えき}に{行|い}きます。",
                en: "Mika goes to the station.",
                literal: "Mika-san as-for, station-to goes.",
                note: "に drops a precise destination pin on 駅 with motion verb 行きます.",
              },
              {
                jp: "この電車は東京へ行きます。",
                markup: "この{電車|でんしゃ}は{東京|とうきょう}へ{行|い}きます。",
                en: "This train goes toward Tokyo.",
                literal: "This train as-for, Tokyo-toward goes.",
                note: "Particle へ is written 'he' in hiragana but always pronounced 'e.'",
              },
              {
                jp: "夜、吉祥寺のうちへ帰ります。",
                markup: "{夜|よる}、{吉祥寺|きちじょうじ}のうちへ{帰|かえ}ります。",
                en: "At night, I head home to my place in Kichijōji.",
                literal: "Night, Kichijōji's home-toward return.",
                note: "Both うちに帰ります and うちへ帰ります sound completely natural.",
              },
            ],
          },
        ],
      },
      {
        id: "location-showdown-de-vs-ni",
        heading: "The Classic Location Showdown: Action-Stage で vs. Existence に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Just when learners celebrate solving は versus が, English lays one more trap with the harmless-looking words 'at' and 'in.' In English, we say 'Mochi sleeps at the café,' 'Leo drinks coffee at the café,' and 'Mochi is at the café' with the exact same preposition. Try using one particle for all three in Japanese and Kenji-san's eyebrow will rise half a millimeter over his siphon burner.",
              "Japanese draws a razor-sharp physical line between an active stage and a static pin on the map. Whenever an action or event unfolds somewhere—drinking coffee, studying kanji, buying a train pass, working—mark that location with で (de). Think of で as drawing chalk around a busy stage: 喫茶店でコーヒーを飲みます ('At the café [stage of action], I drink coffee'), 図書館で本を読みます ('At the library [stage of action], I read a book'). Bonus superpower: で also marks the means or tool you use to pull off an action, like 電車で行きます ('go by train') or 日本語で話します ('speak in Japanese')!",
              "By contrast, when nothing energetic is 'happening' and you are simply stating where a person, cat, or object exists or rests on the map, use に with Japan's two existence verbs: います (for living, moving creatures like people and cats) and あります (for inanimate things like muffins, stations, umbrellas, and trees). Hence 喫茶店にもちがいます ('Mochi is at the café') and 駅の近くに公園があります ('There is a park near the station').",
              "One clever plot twist proves how consistent Japanese really is: what happens if you pair あります with で instead of に, as in 公園でコンサートがあります? Suddenly, the concert is treated as an active event being held on the park stage ('A concert takes place at the park')! Static object sitting on a map → にあります. Lively event unfolding at a venue → であります. Once you feel 'map pin に' versus 'action stage で,' you will never have to guess between them again.",
            ],
          },
          {
            type: "examples",
            title: "Action Stage で vs. Static Map Pin に",
            items: [
              {
                jp: "琥珀で本を読みます。",
                markup: "{琥珀|こはく}で{本|ほん}を{読|よ}みます。",
                en: "I read a book at Kohaku.",
                literal: "Kohaku-[at-stage] book [object] read.",
                note: "Reading is an active behavior unfolding at a venue, so the café takes で.",
              },
              {
                jp: "駅の前に赤いポストがあります。",
                markup: "{駅|えき}の{前|まえ}に{赤|あか}いポストがあります。",
                en: "There is a red mailbox in front of the station.",
                literal: "Station's front-at red mailbox [spotlight] exists.",
                note: "Inanimate existence uses [Place] に [Thing] があります.",
              },
              {
                jp: "レオさんは電車で会社に行きます。",
                markup: "レオさんは{電車|でんしゃ}で{会社|かいしゃ}に{行|い}きます。",
                en: "Leo goes to the office by train.",
                literal: "Leo-san as-for, train-by company-to goes.",
                note: "Look how cleanly で (means of transport: by train) and に (destination: to the office) team up!",
              },
              {
                jp: "日曜日、公園でお祭りがあります。",
                markup: "{日曜日|にちようび}、{公園|こうえん}でお{祭|まつ}りがあります。",
                en: "On Sunday, there's a festival being held at the park.",
                literal: "Sunday, park-[at-stage] festival [spotlight] is-held.",
                note: "Events like festivals, parties, and meetings take で even with あります.",
              },
            ],
          },
          {
            type: "scene",
            title: "Replacement Muffin Mission at Kichijōji Station",
            location: "JR Chūō Line concourse, 8:56 a.m.",
            lines: [
              {
                speaker: "Mika",
                jp: "レオさん、電車が来ますよ。急ぎましょう。",
                markup: "レオさん、{電車|でんしゃ}が{来|き}ますよ。{急|いそ}ぎましょう。",
                en: "Leo, the train is coming! Let's hurry.",
              },
              {
                speaker: "Leo",
                role: "Peering into a station bakery kiosk",
                jp: "ちょっと待ってください！駅のパン屋さんにマフィンがあります！",
                markup: "ちょっと{待|ま}ってください！{駅|えき}のパン{屋|や}さんにマフィンがあります！",
                en: "Wait just a second! They have muffins at the station bakery!",
              },
              {
                speaker: "Mika",
                jp: "ここで買いますか。",
                markup: "ここで{買|か}いますか。",
                en: "Are you buying one right here?",
              },
              {
                speaker: "Leo",
                jp: "はい、会社で食べます。高橋部長にも一つ買います！",
                markup:
                  "はい、{会社|かいしゃ}で{食|た}べます。{高橋|たかはし}{部長|ぶちょう}にも{一|ひと}つ{買|か}います！",
                en: "Yes, I'll eat it at the office. And I'll buy one for Manager Takahashi too!",
              },
              {
                speaker: "Mika",
                jp: "いいですね。じゃあ、中央線で会社へ行きましょう。",
                markup: "いいですね。じゃあ、{中央線|ちゅうおうせん}で{会社|かいしゃ}へ{行|い}きましょう。",
                en: "Nice idea. All right, let's head to the office on the Chūō Line.",
              },
            ],
            punchline:
              "Five particles in thirty seconds—and this time, zero calico cats have access to Leo's briefcase.",
          },
          {
            type: "callout",
            kind: "tip",
            title: "Pocket Cheat Card: The Three Historical Particle Spellings",
            body: "Only three particles in modern Japanese disguise their pronunciation: topic は is read 'wa,' direction へ is read 'e,' and object を is read 'o.' Inside ordinary words (like はな flower or へや room), は and へ always keep their normal 'ha' and 'he' sounds!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "誰",
        reading: "だれ",
        meaning: "who",
        note: "Always takes が when asking 'Who did X?' (誰が…か).",
      },
      {
        word: "何",
        reading: "なに",
        meaning: "what",
        note: "Often contracts to なん before d/t/n sounds, as in 何ですか (nan desu ka).",
      },
      {
        word: "どこ",
        reading: "どこ",
        meaning: "where",
        note: "Pairs with です ('Where is X?'), に ('at where?'), or で ('where does X happen?').",
      },
      {
        word: "駅",
        reading: "えき",
        meaning: "train station",
        note: "The beating heart of every Tokyo neighborhood navigation sentence.",
      },
      {
        word: "電車",
        reading: "でんしゃ",
        meaning: "electric train",
        note: "Use 電車で ('by train') to mark your means of commuting.",
      },
      {
        word: "会社",
        reading: "かいしゃ",
        meaning: "company; office",
        note: "会社に行きます ('go to the office') vs. 会社で働きます ('work at the office').",
      },
      {
        word: "図書館",
        reading: "としょかん",
        meaning: "library",
        note: "Classic textbook home of 図書館で本を読みます.",
      },
      {
        word: "公園",
        reading: "こうえん",
        meaning: "park",
        note: "Four mora beats: こ・う・え・ん (like Inokashira Park in Kichijōji).",
      },
      {
        word: "います",
        reading: "います",
        meaning: "to be; to exist (animate—people and animals)",
        note: "Marks living beings at a place with に: 外にもちがいます.",
      },
      {
        word: "あります",
        reading: "あります",
        meaning: "to be; to exist (inanimate—things, plants, places)",
        note: "Marks non-living objects at a place with に: ここに傘があります.",
      },
    ],
    miniChecks: [
      {
        id: "l3-check-dare-ga",
        prompt:
          "A mysterious cup of green tea is sitting on Leo's desk. How does he ask Mika 'Who put/bought this?' or 'Who drank my coffee?' using 誰?",
        contextJp: "＿＿私のコーヒーを飲みましたか。",
        contextMarkup: "＿＿{私|わたし}のコーヒーを{飲|の}みましたか。",
        choices: ["誰は", "誰が", "誰を", "誰で"],
        answerIndex: 1,
        explanation:
          "Question words acting as the subject (誰, 何, どれ) always take spotlight が—never は—because an unknown culprit cannot be a mutually familiar topic!",
      },
      {
        id: "l3-check-de-action",
        prompt: "Which particle completes this sentence: 'Leo drinks coffee at Kissaten Kohaku'?",
        contextJp: "レオさんは琥珀＿＿コーヒーを飲みます。",
        contextMarkup: "レオさんは{琥珀|こはく}＿＿コーヒーを{飲|の}みます。",
        choices: ["に", "を", "で", "へ"],
        answerIndex: 2,
        explanation:
          "Drinking coffee is an active behavior unfolding at a venue, so the café acts as an action stage marked by で.",
      },
      {
        id: "l3-check-ni-existence",
        prompt: "Now Mochi is simply sitting on top of the chair. Which particle and existence verb fit?",
        contextJp: "椅子の＿＿もちが＿＿。",
        contextMarkup: "{椅子|いす}の＿＿もちが＿＿。",
        choices: ["上で · あります", "上に · います", "上を · います", "上へ · あります"],
        answerIndex: 1,
        explanation:
          "Static location takes map-pin に (椅子の下に / 椅子の上に), and living creatures like cats take います rather than あります.",
      },
      {
        id: "l3-check-contrast-wa",
        prompt:
          "A courier walks into the office and asks, 'Which one of you is Mika?' How does Mika raise her hand and identify herself?",
        choices: ["私は美香です。", "私も美香じゃないです。", "私が美香です。", "私で美香です。"],
        answerIndex: 2,
        explanation:
          "When filling in an open identity blank ('Which person is Mika?'), spotlight が points directly at 私: 'I am the one who is Mika!'",
      },
    ],
    takeaway:
      "Case closed: Mochi ate the matcha muffin, が shines the investigative spotlight while は sets the stage, を tags direct objects, に/へ guide destinations, and で vs. に separates lively action stages from quiet map pins. Now brace your vocal cords—because it is 5:53 p.m. on Tuesday, and Buchō Takahashi is walking toward Leo's desk with a three-hour karaoke coupon.",
    practiceTools: [
      {
        file: "fumitoki.html",
        name: "文解き · Fumitoki",
        action: "Inspect particle roles in full Japanese sentences",
        reason: "Paste or explore sentences with は, が, を, に, and で to see each phrase boundary clearly.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Practice JLPT N5 places and everyday nouns",
        reason: "Build fluency with core nouns like 駅, 図書館, 公園, and 電車 so particle choices become automatic.",
      },
      {
        file: "yomi.html",
        name: "読み · Yomi",
        action: "Quiz N5 kanji readings from this lesson",
        reason: "Reinforce high-frequency characters like 誰, 何, 駅, 電, 車, and 食.",
      },
    ],
  },

  "polite-verbs-refusing-karaoke": {
    slug: "polite-verbs-refusing-karaoke",
    hook: {
      setting: "5:53 p.m. · Fourth-floor office corridor, three Chūō Line stops east of Kichijōji",
      text: "A cold drizzle taps against the office windows. Leo has survived seven spreadsheets, two surprise phone calls, and a vending machine that briefly held his hundred-yen coin hostage. His throat feels scratchy, his sofa in Kichijōji is calling his name, and Mochi will judge him harshly if he misses evening kibble patrol. Just as Leo reaches for his umbrella, Buchō Takahashi rounds the photocopier wearing the serene, unstoppable smile of a man holding a laminated discount voucher for Big Echo Karaoke: three hours of 1980s city-pop duets starting at 6:30 p.m. Mika shoots Leo a silent glance over her monitor that says, 'Choose your next verb ending wisely, rookie.' In the next four seconds, Leo must conjugate polite verbs, recognize an invitation disguised as a negative question, and decline without accidentally telling his boss 'NO, I NEVER GO.'",
    },
    sections: [
      {
        id: "three-verb-tribes",
        heading: "Meet the Three Verb Tribes: Ichidan, Godan, and the Two Rebels",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "If you ever suffered through French, Spanish, or German verb tables—memorizing six different endings for I, you, he/she, we, y'all, and they—allow Japanese to hand you a warm towel and a cup of tea. Japanese verbs do not care who the subject is. Whether Leo eats, Mika eats, three hundred commuters eat, or Mochi eats, 食べます stays 食べます without changing a single syllable. Instead of person tables, all of Japanese conjugation revolves around knowing which of three tidy tribes a dictionary-form verb belongs to.",
              "Every Japanese verb in the dictionary ends in an う-row vowel sound (-u). Tribe One is the Ichidan verbs (一段動詞, 'one-step verbs,' often nicknamed る-verbs). Every Ichidan verb ends specifically in -iru or -eru, like 食べる (taberu, to eat), 見る (miru, to watch/see), 起きる (okiru, to wake up), and 寝る (neru, to sleep). Why 'one-step'? Because conjugating them is gloriously lazy: snip off the final る, and snap -ます right onto the stem—食べます, 見ます, 起きます, 寝ます. Done before your toast pops up.",
              "Tribe Two is the Godan verbs (五段動詞, 'five-step verbs' or う-verbs), which end in any う-row kana: 飲む (nomu, drink), 行く (iku, go), 話す (hanasu, speak), 待つ (matsu, wait—notice つ shifts to ち!), 歌う (utau, sing—う shifts to い, never 'wi'!), and 買う (kau, buy). To build their polite ます-stem, slide that final う-row kana one step up the chart onto its matching い-row neighbor (む→み, く→き, す→し, つ→ち, う→い, る→り), then attach -ます: 飲みます, 行きます, 話します, 待ちます, 歌います. Watch out for a small undercover squad of Godan verbs that end in -iru or -eru on paper yet conjugate as Godan—most famously 帰る (kaeru, return home → 帰ります, never 'kaemasu'!) and 入る (hairu, enter → 入ります).",
              "Tribe Three is the entire Irregular Club—and unlike English, which hides two hundred irregular verbs under the floorboards, Japanese has essentially two! する ('to do') becomes します, and 来る (kuru, 'to come') becomes 来ます (kimasu—note that even the kanji reading hops from ku to ki!). Better yet, する is a vocabulary multiplier: bolt する onto hundreds of nouns like 勉強 (study), 仕事 (work), or 予約 (reservation), and you instantly own 勉強します, 仕事します, and 予約します.",
            ],
          },
          {
            type: "examples",
            title: "All Three Verb Tribes Stepping Into Polite -ます Form",
            items: [
              {
                jp: "毎朝パンを食べます。",
                markup: "{毎朝|まいあさ}パンを{食|た}べます。",
                en: "Every morning I eat bread.",
                literal: "Every-morning bread [object] eat.",
                note: "食べる (Ichidan: ends in -eru) → drop る → 食べます.",
              },
              {
                jp: "健司さんは毎日コーヒーを淹れます。レオさんは飲みます。",
                markup: "{健司|けんじ}さんは{毎日|まいにち}コーヒーを{淹|い}れます。レオさんは{飲|の}みます。",
                en: "Kenji-san brews coffee every day. Leo drinks it.",
                literal: "Kenji-san as-for every-day coffee brews. Leo-san as-for drinks.",
                note: "淹れる (Ichidan -eru → 淹れます) alongside 飲む (Godan む → み → 飲みます).",
              },
              {
                jp: "六時にうちへ帰ります。",
                markup: "{六時|ろくじ}にうちへ{帰|かえ}ります。",
                en: "I head home at six o'clock.",
                literal: "Six-o'clock-at home-toward return.",
                note: "Sneaky Godan VIP! 帰る ends in -eru by coincidence, so る slides to り: 帰ります.",
              },
              {
                jp: "喫茶店で日本語を勉強します。",
                markup: "{喫茶店|きっさてん}で{日本語|にほんご}を{勉強|べんきょう}します。",
                en: "I study Japanese at the café.",
                literal: "Coffeehouse-[at-stage] Japanese [object] study-do.",
                note: "Irregular する → します turns noun 勉強 ('study') into a polite action verb.",
              },
              {
                jp: "美香さんもすぐ来ます。",
                markup: "{美香|みか}さんもすぐ{来|き}ます。",
                en: "Mika is coming right away too.",
                literal: "Mika-san also soon comes.",
                note: "Irregular 来る (kuru) shifts both stem and kanji reading to 来ます (kimasu).",
              },
            ],
          },
          {
            type: "callout",
            kind: "tip",
            title: "Pocket Mugshot List: Everyday Godan Verbs Wearing an -iru / -eru Disguise",
            body: "If a verb ends in -au, -ou, or -uu (歌う, 買う, 思う) or any consonant like む/く/す, it is 100% Godan. Only -iru and -eru can be Ichidan—and keep an eye out for five everyday Godan disguise artists: 帰る (return home → 帰ります), 入る (enter → 入ります), 走る (run → 走ります), 知る (come to know → 知ります), and 切る (cut → 切ります).",
          },
        ],
      },
      {
        id: "four-masu-tenses",
        heading: "One Stem, Four Endings: -ます, -ません, -ました, -ませんでした",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Here is the reward for learning the ます-stem: once you have 食べ-, 飲み-, 帰り-, し-, or 来-, you never touch the stem again to change polite tense or polarity. Four endings snap onto that exact same base like interchangeable camera lenses, giving you present, future, negative, past, and past-negative in one clean sweep.",
              "Lens One is 〜ます itself, which linguists call the 'non-past affirmative.' Notice there is no separate word for 'will' in Japanese! 食べます means both habitual present ('I eat toast every Thursday') and scheduled future ('I will eat toast tomorrow morning'). Does that ever confuse people? Almost never, because context or a single time word at the front—毎日 ('every day') versus 明日 ('tomorrow')—tells everyone immediately which timeline we are standing in.",
              "Lens Two is 〜ません, the polite non-past negative ('do not / will not'): お酒は飲みません ('I don't drink alcohol'), 明日は会社に行きません ('Tomorrow I won't go to the office'). Notice how contrastive は loves sneaking in right where English emphasizes what you don't touch ('Alcohol, at least, I don't drink').",
              "Lenses Three and Four handle the past: 〜ました ('did') and 〜ませんでした ('did not'). Look at how transparently 〜ませんでした is built—it simply takes 〜ません and adds polite past-tense でした right onto the caboose! Compare 昨日、映画を見ました ('Yesterday I watched a movie') with 今朝はコーヒーを飲みませんでした ('This morning I didn't drink coffee'). Four endings, zero exceptions across every regular and irregular verb in the language.",
            ],
          },
          {
            type: "examples",
            title: "Driving All Four Polite Verb Endings",
            items: [
              {
                jp: "明日、新宿に行きます。",
                markup: "{明日|あした}、{新宿|しんじゅく}に{行|い}きます。",
                en: "Tomorrow, I'm going to Shinjuku.",
                literal: "Tomorrow, Shinjuku-to go.",
                note: "Non-past 〜ます expresses future plans cleanly whenever paired with a future time word.",
              },
              {
                jp: "私は夜、コーヒーを飲みません。",
                markup: "{私|わたし}は{夜|よる}、コーヒーを{飲|の}みません。",
                en: "I don't drink coffee at night.",
                literal: "I as-for night, coffee [object] drink-not.",
                note: "Habitual polite negative with 〜ません.",
              },
              {
                jp: "昨日、高橋部長は五曲歌いました。",
                markup: "{昨日|きのう}、{高橋|たかはし}{部長|ぶちょう}は{五曲|ごきょく}{歌|うた}いました。",
                en: "Yesterday, Manager Takahashi sang five songs.",
                literal: "Yesterday, Takahashi-manager as-for five-songs sang.",
                note: "歌う (Godan う → い) + past affirmative 〜ました → 歌いました.",
              },
              {
                jp: "今朝は朝ごはんを食べませんでした。",
                markup: "{今朝|けさ}は{朝|あさ}ごはんを{食|た}べませんでした。",
                en: "This morning, I didn't eat breakfast.",
                literal: "This-morning as-for, breakfast [object] ate-not.",
                note: "Past negative 〜ませんでした = 〜ません + でした.",
              },
            ],
          },
        ],
      },
      {
        id: "time-expressions-ni-or-nothing",
        heading: "Pinning Actions in Time: The Calendar Test for Particle に",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Before Leo answers Buchō Takahashi about Tuesday-night karaoke, let us save him from a classic micro-blunder with time expressions. In English, some time words want a preposition ('at seven o'clock,' 'on Friday,' 'in April') while others kick prepositions out ('today,' 'tomorrow,' 'every morning'—nobody says 'on tomorrow'). Remarkably, Japanese draws almost the exact same boundary using particle に!",
              "Run any time expression through the Calendar Pin Test: can you point to that exact slot on a clock face or printed wall calendar without knowing what day 'today' happens to be? Clock times (七時, 7:00; 六時半, 6:30), days of the week (火曜日, Tuesday; 金曜日, Friday), specific dates, and months pass the Calendar Pin Test with flying colors—so attach に to pin the action right onto that slot: 六時半に始まります ('It starts at 6:30'), 金曜日に会いましょう ('Let's meet on Friday').",
              "Now test relative time words whose calendar square slides forward every midnight: 今日 (today), 明日 (tomorrow), 昨日 (yesterday), 今朝 (this morning), 今晩 (tonight), 来週 (next week), plus recurring cycles like 毎日 (every day) and 毎朝 (every morning). None of these have a fixed number or printed calendar square of their own—so に is strictly off-limits! Never say 今日に or 明日に.",
              "Simply drop relative time words near the front of your sentence bare (明日、行きます), or dress them in topic/contrastive は when comparing one day's schedule against another—which happens to be the secret ingredient in every polite Japanese refusal ('As for TODAY, things are a bit tricky...').",
            ],
          },
          {
            type: "examples",
            title: "Calendar Pins (に) vs. Moving Time Words (No に)",
            items: [
              {
                jp: "毎朝七時に起きます。",
                markup: "{毎朝|まいあさ}{七時|しちじ}に{起|お}きます。",
                en: "I wake up at seven o'clock every morning.",
                literal: "Every-morning seven-o'clock-at wake-up.",
                note: "Look at both rules side by side: 毎朝 takes NO に, while clock time 七時 takes に!",
              },
              {
                jp: "火曜日に会議があります。",
                markup: "{火曜日|かようび}に{会議|かいぎ}があります。",
                en: "There is a meeting on Tuesday.",
                literal: "Tuesday-on meeting [spotlight] exists.",
                note: "Days of the week sit on the calendar grid, so 火曜日に wears に.",
              },
              {
                jp: "昨日、十時半に寝ました。",
                markup: "{昨日|きのう}、{十時|じゅうじ}{半|はん}に{寝|ね}ました。",
                en: "Yesterday, I went to bed at 10:30.",
                literal: "Yesterday, ten-o'clock-half-at slept.",
                note: "昨日 stands bare; 十時半 ('10:30') takes に.",
              },
              {
                jp: "今日はまっすぐうちへ帰ります。",
                markup: "{今日|きょう}はまっすぐうちへ{帰|かえ}ります。",
                en: "Today, I'm heading straight home.",
                literal: "Today as-for, straight home-toward return.",
                note: "今日 takes contrastive は ('as for today, unlike other days'), never に.",
              },
            ],
          },
        ],
      },
      {
        id: "invitations-and-refusing-karaoke",
        heading: "Invitations (-ませんか / -ましょう) and the Gentle Magic of ちょっと…",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Time resumes in the fourth-floor corridor! Buchō Takahashi holds up the Big Echo voucher and asks: 今日、みんなでカラオケに行きませんか ('Won't you go to karaoke with everyone today?'). Look closely at that ending: ます-stem + ませんか. Literally, it is a polite negative question ('Won't you go?'), and socially, it is Japan's most considerate everyday invitation. Why ask in the negative? Because asking 'Won't you join us?' leaves gentle breathing room for the listener's existing plans instead of cornering them.",
              "If your throat feels great and you are dying to belt out 1980s synth-pop, how do you accept? Smile and reply with ます-stem + ましょう ('Let's!'): いいですね！行きましょう！ ('Sounds great! Let's go!'). You can also use 〜ましょう to suggest shared action when everyone is already visibly on board—コーヒーを飲みましょう ('Let's grab coffee') or 始めましょう ('Let's get started')—just remember that 〜ませんか asks open-endedly while 〜ましょう cheerfully assumes a 'yes.'",
              "What if, like poor Leo, you desperately need to decline without sounding cold? In English, we state a firm negative verdict and attach a courtroom alibi ('No, I can't go tonight because my cat is hungry and I have a sore throat'). If Leo blurts out いいえ、行きません ('No, I will not go'), Buchō Takahashi will remain outwardly polite while wondering how he offended Toronto's newest ambassador.",
              "Instead, natural Japanese runs a three-beat velvet cushion: first, appreciate or apologize lightly (いいですね。でも、すみません… 'That sounds lovely! Though I'm sorry...'); second, frame the time with contrastive は (今日は… 'as for today in particular...'); and third, trail off with ちょっと… ('[it's] a little [difficult]...'), closing warmly with また今度お願いします ('Please invite me again next time!'). You never even have to pronounce a negative verb! Every person in Japan understands 今日はちょっと… as a crystal-clear, 100% polite 'I won't be able to make it tonight'—with everyone's dignity intact.",
            ],
          },
          {
            type: "pitfall",
            title: "How Not to Say It: Slamming a Steel Shutter on Your Manager",
            wrong: {
              jp: "いいえ、今日に私はカラオケを行きません！",
              markup: "いいえ、{今日|きょう}に{私|わたし}はカラオケを{行|い}きません！",
              literal: "NO! On-today I will NOT action-object karaoke-go!",
            },
            right: {
              jp: "すみません、今日はちょっと…。また今度お願いします。",
              markup: "すみません、{今日|きょう}はちょっと…。また{今度|こんど}お{願|ねが}いします。",
              en: "I'm so sorry, today is a bit tricky for me... Please count me in next time!",
            },
            explanation:
              "Three classic rescues in one smooth reply: drop illegal に after 今日 in favor of contrastive は, remember 行きます takes destination に/へ rather than を, and swap blunt いいえ、行きません for the warm, unmistakable cushion 今日はちょっと….",
          },
          {
            type: "scene",
            title: "Showdown by the Office Photocopier",
            location: "Fourth-floor corridor, 5:54 p.m.",
            lines: [
              {
                speaker: "Buchō Takahashi",
                role: "Holding a Big Echo coupon",
                jp: "レオさん、美香さん、お疲れさまです。今日、一緒にカラオケに行きませんか。",
                markup:
                  "レオさん、{美香|みか}さん、お{疲|つか}れさまです。{今日|きょう}、{一緒|いっしょ}にカラオケに{行|い}きませんか。",
                en: "Good work today, Leo, Mika. Would you like to go to karaoke together tonight?",
              },
              {
                speaker: "Leo",
                role: "Remembering his scratchy throat in time",
                jp: "わあ、いいですね！でも、すみません、今日はちょっと…。",
                markup: "わあ、いいですね！でも、すみません、{今日|きょう}はちょっと…。",
                en: "Wow, that sounds great! Ah, I'm sorry though, tonight is a bit tricky...",
              },
              {
                speaker: "Leo",
                jp: "また今度お願いします！",
                markup: "また{今度|こんど}お{願|ねが}いします！",
                en: "Please invite me next time!",
              },
              {
                speaker: "Buchō Takahashi",
                jp: "そうですか。残念ですね。では、金曜日にみんなでランチを食べませんか。",
                markup:
                  "そうですか。{残念|ざんねん}ですね。では、{金曜日|きんようび}にみんなでランチを{食|た}べませんか。",
                en: "Oh, I see. That's a shame. Well then, how about we all have lunch on Friday?",
              },
              {
                speaker: "Leo",
                jp: "はい、ぜひ！食べましょう！",
                markup: "はい、ぜひ！{食|た}べましょう！",
                en: "Yes, I'd love to! Let's eat together!",
              },
              {
                speaker: "Mika",
                jp: "部長、私は一時間だけ行きますよ。",
                markup: "{部長|ぶちょう}、{私|わたし}は{一時間|いちじかん}だけ{行|い}きますよ。",
                en: "Manager, I'll come along for just an hour.",
              },
            ],
            punchline:
              "Mika gives Leo a subtle thumbs-up behind her folder: flawless grammar, intact vocal cords, and free Friday lunch secured.",
          },
          {
            type: "scene",
            title: "Debrief Over Hot Cocoa at Kohaku",
            location: "Kissaten Kohaku, 7:45 p.m.",
            lines: [
              {
                speaker: "Kenji-san",
                jp: "お帰りなさい。外は雨ですね。",
                markup: "お{帰|かえ}りなさい。{外|そと}は{雨|あめ}ですね。",
                en: "Welcome back. Rainy out there, isn't it?",
              },
              {
                speaker: "Mika",
                role: "Folding her umbrella by the door",
                jp: "ただいま戻りました。レオさん、カラオケはすごかったですよ。",
                markup: "ただいま{戻|もど}りました。レオさん、カラオケはすごかったですよ。",
                en: "Just got back! Leo, karaoke was quite the spectacle.",
              },
              {
                speaker: "Leo",
                jp: "高橋部長は何を歌いましたか。",
                markup: "{高橋|たかはし}{部長|ぶちょう}は{何|なに}を{歌|うた}いましたか。",
                en: "What did Manager Takahashi sing?",
              },
              {
                speaker: "Mika",
                jp: "昭和のラブソングを五曲歌いました。私は歌いませんでした。",
                markup:
                  "{昭和|しょうわ}のラブソングを{五曲|ごきょく}{歌|うた}いました。{私|わたし}は{歌|うた}いませんでした。",
                en: "He sang five Shōwa-era love ballads. As for me, I didn't sing.",
              },
              {
                speaker: "Leo",
                jp: "健司さん、温かいココアを飲みましょうか…あ、ココアをください！",
                markup: "{健司|けんじ}さん、{温|あたた}かいココアを{飲|の}みましょうか…あ、ココアをください！",
                en: "Kenji-san, shall we drink warm cocoa—oh, one hot cocoa, please!",
              },
            ],
            punchline:
              "On the velvet stool beside Leo, Mochi cracks open one amber eye, inspects the marshmallow on Leo's cocoa, and begins plotting Lesson 5.",
          },
          {
            type: "callout",
            kind: "culture",
            title: "お疲れさまです: The Phrase That Runs Every Japanese Workplace",
            body: "Did you spot Buchō Takahashi's greeting お疲れさまです (otsukaresama desu)? Literally acknowledging everyone's hard effort, coworkers say it passing in hallways at 2:00 p.m., starting meetings, slacking a file, or heading home for the evening. When leaving the office before others, pair お先に失礼します ('Excuse me for heading out first') with replies of お疲れさまでした!",
          },
        ],
      },
    ],
    vocabulary: [
      {
        word: "食べる",
        reading: "たべる",
        meaning: "to eat (Ichidan)",
        note: "Drop る + ます → 食べます.",
      },
      {
        word: "飲む",
        reading: "のむ",
        meaning: "to drink (Godan)",
        note: "む slides to み → 飲みます.",
      },
      {
        word: "行く",
        reading: "いく",
        meaning: "to go (Godan)",
        note: "く slides to き → 行きます; marks destinations with に or へ.",
      },
      {
        word: "帰る",
        reading: "かえる",
        meaning: "to return home; to go back (Godan)",
        note: "Famous Godan verb in Ichidan clothing: 帰ります (never 帰ます!).",
      },
      {
        word: "する",
        reading: "する",
        meaning: "to do (Irregular)",
        note: "Conjugates to します; combines with nouns like 勉強する and 仕事する.",
      },
      {
        word: "来る",
        reading: "くる",
        meaning: "to come (Irregular)",
        note: "Conjugates to 来ます (kimasu)—watch the reading shift from く to き!",
      },
      {
        word: "歌う",
        reading: "うたう",
        meaning: "to sing (Godan)",
        note: "Final う slides to い → 歌います, 歌いました.",
      },
      {
        word: "今日",
        reading: "きょう",
        meaning: "today",
        note: "Relative time word—never takes particle に; pairs great with contrastive は.",
      },
      {
        word: "明日",
        reading: "あした",
        meaning: "tomorrow",
        note: "Relative time word—use without に alongside non-past 〜ます for future plans.",
      },
      {
        word: "ちょっと",
        reading: "ちょっと",
        meaning: "a little; slightly; 'a bit inconvenient...' (when trailing off)",
        note: "Everyday softener for requests (ちょっと待って) and gentle refusals (今日はちょっと…).",
      },
    ],
    miniChecks: [
      {
        id: "l4-check-kaeru",
        prompt:
          "Leo wants to say politely, 'I head home at seven o'clock,' using 帰る (kaeru, 'to return home'). Which conjugation is right?",
        contextJp: "七時にうちへ＿＿。",
        contextMarkup: "{七時|しちじ}にうちへ＿＿。",
        choices: ["帰ます (kaemasu)", "帰ります (kaerimasu)", "帰るます (kaerumasu)", "帰します (kaeshimasu)"],
        answerIndex: 1,
        explanation:
          "Despite ending in -eru, 帰る is a classic Godan verb! Its る slides up to the い-row (り) before -ます: 帰ります.",
      },
      {
        id: "l4-check-past-neg",
        prompt:
          "Mika went to karaoke with Buchō Takahashi last night, listened politely, and did NOT sing. How does she state that in polite Japanese?",
        contextJp: "昨日、私は＿＿。",
        contextMarkup: "{昨日|きのう}、{私|わたし}は＿＿。",
        choices: ["歌いません", "歌いました", "歌いませんでした", "歌うじゃないです"],
        answerIndex: 2,
        explanation:
          "Polite past negative for verbs attaches 〜ませんでした to the ます-stem (歌い + ませんでした). じゃないです is for nouns and adjectives, not -ます stems!",
      },
      {
        id: "l4-check-time-ni",
        prompt: "Which sentence uses time particle に accurately according to the Calendar Pin Test?",
        choices: [
          "明日に六時半で映画を見ます。",
          "明日、六時半に映画を見ます。",
          "明日に六時半に映画を見ます。",
          "明日、六時半を映画を見ます。",
        ],
        answerIndex: 1,
        explanation:
          "Relative time 明日 ('tomorrow') rejects に, whereas clock time 六時半 ('6:30') sits on a fixed dial number and takes に.",
      },
      {
        id: "l4-check-refusal",
        prompt:
          "A coworker invites you out with 今晩、飲みに行きませんか ('Would you like to go for drinks tonight?'), and you need to pass warmly. What is the most natural response?",
        contextJp: "今晩、飲みに行きませんか。",
        contextMarkup: "{今晩|こんばん}、{飲|の}みに{行|い}きませんか。",
        choices: [
          "いいえ、行きません。",
          "ちがいます。今晩に飲みません。",
          "すみません、今晩はちょっと…。また今度お願いします。",
          "はい、飲みませんでした。",
        ],
        answerIndex: 2,
        explanation:
          "Apologizing lightly, framing tonight with contrastive は (今晩は), trailing off with ちょっと…, and adding また今度お願いします declines clearly while keeping workplace harmony warm.",
      },
    ],
    takeaway:
      "You have officially survived Stages 1 and 2's foundation sprint: Ichidan, Godan, and irregular verbs now snap cleanly into -ます, -ません, -ました, and -ませんでした, calendar times wear に while relative days travel light, and 今日はちょっと… rescues your Tuesday nights with grace. Rest up—in Lesson 5, Mochi takes center stage to test every adjective and counter trap in the neighborhood.",
    practiceTools: [
      {
        file: "katsuyo.html",
        name: "活用 · Katsuyō",
        action: "Inspect Ichidan, Godan, and irregular verb tables",
        reason: "Compare 食べる, 飲む, 帰る, する, and 来る side by side to see how every polite stem forms.",
      },
      {
        file: "katsuyo-renshuu.html",
        name: "活用練習 · Katsuyō Renshū",
        action: "Drill polite -ます, -ません, and -ました forms",
        reason: "Turn verb-group recognition and polite tense switching into fast muscle memory.",
      },
      {
        file: "goi.html",
        name: "語彙 · Goi",
        action: "Review JLPT N5 action verbs and time words",
        reason: "Expand the set of everyday verbs and calendar expressions you can plug into polite sentences.",
      },
    ],
  },
};
