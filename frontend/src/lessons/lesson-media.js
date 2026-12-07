// @ts-check

/**
 * Unique, story-specific illustrations for Kōza lessons and scene banners.
 *
 * Every asset under `frontend/public/koza-scenes/` is bespoke to its lesson or
 * dialogue scene — images are never repeated across unrelated lessons.
 *
 * @typedef {{
 *   src: string,
 *   alt: string,
 *   caption?: string,
 * }} LessonIllustration
 *
 * @typedef {{
 *   hero?: LessonIllustration,
 *   scenes?: Record<string, LessonIllustration>,
 *   sections?: Record<string, Record<number, LessonIllustration>>,
 * }} LessonMediaEntry
 */

/** @type {Record<string, LessonMediaEntry>} */
export const LESSON_MEDIA = {
  "three-scripts-convenience-store": {
    hero: {
      src: "/koza-scenes/l001-konbini-hero.webp",
      alt: "Leo standing wide-eyed at a bright Tokyo convenience store counter holding an onigiri while a smiling clerk gestures toward a microwave",
      caption: "Day one in Tokyo: the moment a single polite question at the konbini register freezes time.",
    },
    sections: {
      "why-three-scripts": {
        0: {
          src: "/koza-scenes/l001-grammar-01.webp",
          alt: "Leo and Mika study the distinct writing styles on a rice-ball wrapper at a convenience store",
          caption: "Kanji, hiragana, and katakana each have a different role in a Japanese sentence.",
        },
      },
      "mora-beats-and-rhythm": {
        0: {
          src: "/koza-scenes/l001-grammar-02.webp",
          alt: "Mika taps a steady rhythm on stepping stones as Leo claps along in a park",
          caption: "Japanese morae keep an even beat, including the pause marked by small っ.",
        },
      },
      "long-vowels-aunts-and-beer": {
        0: {
          src: "/koza-scenes/l001-grammar-03.webp",
          alt: "Leo compares family snapshots of an aunt and grandmother while Mika points them out",
          caption: "One extra vowel beat can change a word from aunt to grandmother.",
        },
      },
      "first-survival-phrases": {
        0: {
          src: "/koza-scenes/l001-grammar-04.webp",
          alt: "Leo politely asks a convenience-store clerk for a warm rice ball while Mika encourages him",
          caption: "A few polite phrases help Leo navigate his first convenience-store order.",
        },
      },
    },
    scenes: {
      "The 7:08 a.m. Register Speed-Run": {
        src: "/koza-scenes/l001-konbini-scene.webp",
        alt: "Leo and Mika laughing together outside a glowing Tokyo convenience store at twilight with onigiri and coffees",
        caption: "After surviving the register speed-run, everything tastes better on the Kichijōji curb.",
      },
    },
  },
  "hiragana-part-1": {
    hero: {
      src: "/koza-scenes/l002-hiragana-1.webp",
      alt: "Leo sketching hiragana rows in a notebook over thick morning toast and coffee at Kissaten Kohaku while Mika points playfully at the chart",
      caption: "Morning toast, siphon coffee, and the first 25 hiragana clicking into place.",
    },
    sections: {
      "vowels-a-to-o": {
        0: {
          src: "/koza-scenes/l002-grammar-01.webp",
          alt: "Mika points out five mouth-position sketches in Leo's notebook as they practice Japanese vowels",
          caption: "Five steady vowel sounds anchor every hiragana row.",
        },
      },
      "k-and-s-rows": {
        0: {
          src: "/koza-scenes/l002-grammar-02.webp",
          alt: "A key, koi fish, and fishing hook sit beside Leo's kana notebook as Mika explains a memory trick",
          caption: "Memorable objects make the K and S rows easier to recognize.",
        },
      },
      "t-and-n-rows": {
        0: {
          src: "/koza-scenes/l002-grammar-03.webp",
          alt: "Leo and Mika review a taco, curling wave, and cat illustration in a notebook",
          caption: "Visual cues help connect the T and N rows with their kana shapes.",
        },
      },
      "handwriting-vs-fonts": {
        0: {
          src: "/koza-scenes/l002-grammar-04.webp",
          alt: "Mika shows Leo handwritten and printed versions of a hiragana character",
          caption: "A familiar kana can look different in handwriting and typefaces.",
        },
      },
    },
  },
  "hiragana-part-2": {
    hero: {
      src: "/koza-scenes/l003-hiragana-2.webp",
      alt: "Leo holding up his open notebook in triumph on a park bench beside Inokashira Pond at sunset while Mika smiles with a taiyaki pastry",
      caption: "Sunset graduation at Inokashira Pond — all 46 hiragana unlocked.",
    },
    sections: {
      "h-and-m-rows": {
        0: {
          src: "/koza-scenes/l003-grammar-01.webp",
          alt: "Leo and Mika study a notebook with harbor, mountain, and cow mnemonics beside the pond",
          caption: "Simple visual cues help learners remember the H and M rows.",
        },
      },
      "y-r-w-n-rows": {
        0: {
          src: "/koza-scenes/l003-grammar-02.webp",
          alt: "Leo examines small animal and plant objects used as kana memory cues at a cafe table",
          caption: "Everyday images make the remaining kana rows easier to recall.",
        },
      },
      "lookalike-lineup": {
        0: {
          src: "/koza-scenes/l003-grammar-03.webp",
          alt: "Leo compares pairs of similar-looking kana flashcards while Mika points to their distinguishing strokes",
          caption: "Check each character's stroke details to separate lookalikes.",
        },
      },
      "reading-full-hiragana": {
        0: {
          src: "/koza-scenes/l003-grammar-04.webp",
          alt: "Leo proudly reads a page of hiragana aloud to Mika in a park",
          caption: "The full set of hiragana opens the door to reading real Japanese words.",
        },
      },
    },
  },
  "katakana-part-1": {
    hero: {
      src: "/koza-scenes/l004-katakana-1.webp",
      alt: "Leo excitedly pointing up at sharp angular shop signs in Kichijōji's Sunroad shopping arcade while walking with Mika",
      caption: "Once you spot the hiragana twins, Sunroad's signs suddenly start talking to you.",
    },
    sections: {
      "katakana-vowels-a-to-o": {
        0: {
          src: "/koza-scenes/l004-grammar-01.webp",
          alt: "Mika demonstrates the five katakana vowel forms to Leo at a cafe table",
          caption: "Katakana has the same five steady vowel sounds as hiragana.",
        },
      },
      "katakana-k-and-s-rows": {
        0: {
          src: "/koza-scenes/l004-grammar-02.webp",
          alt: "Leo and Mika compare curved hiragana forms with their sharper katakana counterparts",
          caption: "Many katakana forms become familiar when compared with hiragana twins.",
        },
      },
      "katakana-t-and-n-rows": {
        0: {
          src: "/koza-scenes/l004-grammar-03.webp",
          alt: "Mika points out geometric kana shapes on a display in the Sunroad shopping arcade",
          caption: "Practice spotting the T and N rows among busy shop displays.",
        },
      },
      "katakana-reading-warmup": {
        0: {
          src: "/koza-scenes/l004-grammar-04.webp",
          alt: "Leo and Mika walk through a shopping arcade as Leo recognizes items in the storefronts",
          caption: "A short street-sign reading warmup puts the new katakana rows to use.",
        },
      },
    },
  },
  "katakana-part-2": {
    hero: {
      src: "/koza-scenes/l005-katakana-2.webp",
      alt: "Leo squinting in concentration at patterned coasters arranged between two iced coffees at Kissaten Kohaku while Mika smirks across the table",
      caption: "The Coaster Showdown: separating シ from ツ and ソ from ン for good.",
    },
    sections: {
      "katakana-h-and-m-rows": {
        0: {
          src: "/koza-scenes/l005-grammar-01.webp",
          alt: "Leo and Mika use a house model, high heels, and a figurine to remember katakana shapes",
          caption: "Concrete visual mnemonics help make the H and M rows stick.",
        },
      },
      "katakana-y-r-w-n-rows": {
        0: {
          src: "/koza-scenes/l005-grammar-02.webp",
          alt: "Leo and Mika review katakana memory cues at a ramen shop",
          caption: "A few visual associations help complete the remaining katakana rows.",
        },
      },
      "shi-tsu-so-n-showdown": {
        0: {
          src: "/koza-scenes/l005-grammar-03.webp",
          alt: "Leo compares pairs of angular brushstroke cards to notice their stroke direction",
          caption: "Stroke direction is the key to telling シ from ツ and ソ from ン.",
        },
      },
      "full-katakana-reading": {
        0: {
          src: "/koza-scenes/l005-grammar-04.webp",
          alt: "Leo and Mika celebrate as he reads colorful packages in a shopping arcade",
          caption: "Recognizing katakana makes everyday loanwords easier to read.",
        },
      },
    },
  },
  "kana-mechanics-and-loanwords": {
    hero: {
      src: "/koza-scenes/l006-kana-mechanics.webp",
      alt: "Leo crouching with his notebook to decode the chalkboard menu outside Kissaten Kohaku while Mika holds a coffee and Mochi watches from the doorstep",
      caption: "Two tiny dots on a chalkboard menu turn guesswork into readable Japanese.",
    },
    sections: {
      "dakuten-and-handakuten": {
        0: {
          src: "/koza-scenes/l006-grammar-01.webp",
          alt: "Mika shows Leo sound blocks with paired marks and a small circle token",
          caption: "Dakuten and handakuten marks change the sounds of familiar kana.",
        },
      },
      "yoon-glides": {
        0: {
          src: "/koza-scenes/l006-grammar-02.webp",
          alt: "Two colored ribbons glide together into one path as Mika demonstrates the motion to Leo",
          caption: "A small ゃ, ゅ, or ょ joins a kana into one smooth sound.",
        },
      },
      "three-particle-rebels": {
        0: {
          src: "/koza-scenes/l006-grammar-03.webp",
          alt: "Leo and Mika discuss directions while looking at signs in a Japanese station",
          caption: "The particles は, へ, and を have readings that differ from their usual kana sounds.",
        },
      },
      "katakana-loanword-logic": {
        0: {
          src: "/koza-scenes/l006-grammar-04.webp",
          alt: "Leo and Mika compare a coffee cup and an apron while discussing Japanese loanwords",
          caption: "Katakana brings borrowed words from languages including English and German into Japanese.",
        },
      },
    },
  },
  "pitch-accent-and-devoicing": {
    hero: {
      src: "/koza-scenes/l006-pitch-hashi.webp",
      alt: "Leo holding chopsticks and pointing at a sketch of a bridge in his notebook while laughing with Mika at Kissaten Kohaku, with Kenji-san pouring coffee and Mochi napping in the background",
      caption: "Hashi (chopsticks) vs. hashi (bridge): same two syllables, completely different melody.",
    },
    sections: {
      "pitch-vs-stress": {
        0: {
          src: "/koza-scenes/l007-grammar-01.webp",
          alt: "Kenji taps stepping stones at different heights as Leo listens and Mika traces the pitch with her hand",
          caption: "Japanese pitch rises and falls; it is not the same as stressing a syllable.",
        },
      },
      "vowel-devoicing": {
        0: {
          src: "/koza-scenes/l007-grammar-02.webp",
          alt: "Leo quietly practices a phrase while Mika demonstrates a soft whisper at the cafe",
          caption: "Some vowels become lightly devoiced in natural Japanese speech.",
        },
      },
      "the-japanese-r-and-n": {
        0: {
          src: "/koza-scenes/l007-grammar-03.webp",
          alt: "Leo and Mika practice a light tongue tap while listening to a train pass through the park",
          caption: "The Japanese R is a light tap, and ん adapts to the sounds around it.",
        },
      },
      "shadowing-habit": {
        0: {
          src: "/koza-scenes/l007-grammar-04.webp",
          alt: "Leo and Mika listen to a short recording through headphones and repeat it together",
          caption: "A few minutes of listening and repeating builds a useful pronunciation habit.",
        },
      },
    },
  },
  "how-kanji-actually-work": {
    hero: {
      src: "/koza-scenes/l008-kanji-blocks.webp",
      alt: "Leo and Mika assembling colorful wooden blocks on a back table at Kissaten Kohaku while Mochi the calico cat watches from a chair",
      caption: "Kanji aren't 2,000 random drawings — they're reusable meaning and sound blocks.",
    },
    sections: {
      "radicals-and-components": {
        0: {
          src: "/koza-scenes/l008-grammar-01.webp",
          alt: "Leo and Mika assemble wooden puzzle pieces representing meaning components into larger kanji",
          caption: "Kanji components offer reusable clues to meaning and sound.",
        },
      },
      "onyomi-vs-kunyomi": {
        0: {
          src: "/koza-scenes/l008-grammar-02.webp",
          alt: "Leo compares a character on a station sign with the same character used in a compound on a map",
          caption: "A kanji can have different readings in compounds and standalone words.",
        },
      },
      "okurigana-and-furigana": {
        0: {
          src: "/koza-scenes/l008-grammar-03.webp",
          alt: "Leo uses a magnifying glass to inspect a blurred kanji reading guide",
          caption: "Okurigana marks word endings, while furigana helps readers with pronunciation.",
        },
      },
      "stroke-order-and-lookup": {
        0: {
          src: "/koza-scenes/l008-grammar-04.webp",
          alt: "Leo practices brush strokes in a notebook and checks an unfamiliar character on his phone",
          caption: "Stroke order and a dictionary lookup make unfamiliar kanji more manageable.",
        },
      },
    },
  },
  "typing-japanese-ime-survival": {
    hero: {
      src: "/koza-scenes/l009-ime-station.webp",
      alt: "Leo standing under a streetlamp outside Kichijōji Station at twilight staring in comical dismay at his smartphone keyboard",
      caption: "One missing 'n' at Kichijōji Station and autocomplete invents a brand-new word.",
    },
    sections: {
      "how-an-ime-works": {
        0: {
          src: "/koza-scenes/l009-grammar-01.webp",
          alt: "Leo types on a laptop as abstract text on screen changes from phonetic input to Japanese scripts",
          caption: "A Japanese IME converts romaji input into kana and kanji candidates.",
        },
      },
      "the-six-ime-tricks": {
        0: {
          src: "/koza-scenes/l009-grammar-02.webp",
          alt: "Leo practices useful Japanese typing shortcuts on a laptop keyboard",
          caption: "A few keyboard tricks make sounds like ん and small っ easier to type.",
        },
      },
      "choosing-kanji-and-punctuation": {
        0: {
          src: "/koza-scenes/l009-grammar-03.webp",
          alt: "Leo chooses the intended word from blurred Japanese IME conversion candidates on his phone",
          caption: "Check conversion candidates and punctuation before confirming what you typed.",
        },
      },
      "using-reading-aids-wisely": {
        0: {
          src: "/koza-scenes/l009-grammar-04.webp",
          alt: "Leo checks an unfamiliar word with a dictionary and reading guide before returning to his text",
          caption: "Use reading aids to check a word, then return to the original text to practice.",
        },
      },
    },
  },
  "greetings-introductions-suffixes": {
    hero: {
      src: "/koza-scenes/l010-bowing-lobby.webp",
      alt: "Leo bowing too enthusiastically and nearly bumping foreheads with a startled Japanese coworker in a Shibuya office lobby while Mika watches with an amused smile",
      caption: "First morning at the Shibuya office: learning the art of bowing without headbutting.",
    },
    sections: {
      "self-introductions": {
        0: {
          src: "/koza-scenes/l010-grammar-01.webp",
          alt: "Leo bows and introduces himself to Mika and a new neighbor at a cafe",
          caption: "A short introduction and よろしくお願いします make a friendly first meeting.",
        },
      },
      "name-suffixes": {
        0: {
          src: "/koza-scenes/l010-grammar-02.webp",
          alt: "Mika introduces Leo to several acquaintances in a friendly cafe",
          caption: "Name suffixes help signal familiarity and respectful distance.",
        },
      },
      "daily-greetings": {
        0: {
          src: "/koza-scenes/l010-grammar-03.webp",
          alt: "Leo exchanges morning and evening greetings with neighbors on a sunny street",
          caption: "Choose a greeting that fits the time and situation.",
        },
      },
      "home-and-meal-rituals": {
        0: {
          src: "/koza-scenes/l010-grammar-04.webp",
          alt: "Leo greets Mika at a doorway and joins a family meal at the table",
          caption: "Everyday phrases mark familiar moments at home and before a meal.",
        },
      },
    },
  },
  "i-am-not-an-iced-coffee": {
    hero: {
      src: "/koza-scenes/l011-iced-coffee.webp",
      alt: "Leo gesturing earnestly between himself and a tall glass of iced coffee at the Kissaten Kohaku counter while Kenji-san raises an eyebrow and Mika hides a laugh",
      caption: "Why は marks the topic of conversation — not a strict equals sign.",
    },
    sections: {
      "wa-desu-and-the-eel-sentence": {
        0: {
          src: "/koza-scenes/l011-grammar-01.webp",
          alt: "Leo points between himself and a glass of iced coffee as Mika gently redirects the conversation topic",
          caption: "は sets the topic; it does not always equate two things.",
        },
      },
      "polite-negatives-janai-desu": {
        0: {
          src: "/koza-scenes/l011-grammar-02.webp",
          alt: "Leo politely declines a coffee refill while Kenji and Mika listen",
          caption: "Use polite negative forms to say what something is not.",
        },
      },
      "questions-with-ka-and-mo": {
        0: {
          src: "/koza-scenes/l011-grammar-03.webp",
          alt: "Leo speaks to a barista over an iced coffee at a cafe counter",
          caption: "か marks a question without moving the sentence into English-style word order.",
        },
      },
      "noun-linker-no-and-pronoun-drop": {
        0: {
          src: "/koza-scenes/l011-grammar-04.webp",
          alt: "Leo connects two objects in conversation while Mika gestures toward a person understood from context",
          caption: "の links nouns, and Japanese often leaves an obvious pronoun unsaid.",
        },
      },
    },
  },
  "japanese-sentence-architecture": {
    hero: {
      src: "/koza-scenes/l012-sentence-tags.webp",
      alt: "Mika using two colored pens to draw connected tag diagrams on a placemat at Kissaten Kohaku while Leo leans in with a lightbulb smile",
      caption: "Particles as movable nametags: once the verb lands last, word order clicks.",
    },
    sections: {
      "verb-at-the-end": {
        0: {
          src: "/koza-scenes/l012-grammar-01.webp",
          alt: "Leo and Mika arrange sentence idea cards along a path with the action placed at the end",
          caption: "Japanese sentences commonly place the verb at the end.",
        },
      },
      "particles-as-nametags": {
        0: {
          src: "/koza-scenes/l012-grammar-02.webp",
          alt: "Mika clips colored tags onto people, places, and objects in a cafe scene",
          caption: "Particles label the role each word plays in a sentence.",
        },
      },
      "modifiers-come-before": {
        0: {
          src: "/koza-scenes/l012-grammar-03.webp",
          alt: "Leo places a descriptive picture card before the object it describes",
          caption: "Descriptions come before the nouns they modify.",
        },
      },
      "ready-for-n5": {
        0: {
          src: "/koza-scenes/l012-grammar-04.webp",
          alt: "Leo, Mika, and Kenji celebrate finishing beginner Japanese at Kissaten Kohaku",
          caption: "The first twelve lessons bring the core sentence patterns together.",
        },
      },
    },
  },
  "great-wa-vs-ga-muffin-trial": {
    hero: {
      src: "/koza-scenes/l013-muffin-trial.webp",
      alt: "Leo inspecting green matcha muffin crumbs on an empty plate at Kissaten Kohaku while Mika points toward Mochi the calico cat licking a paw",
      caption: "Spotlight が vs. stage-setting は: solving the case of the vanished matcha muffin.",
    },
    sections: {
      "spotlight-ga-vs-stage-wa": {
        0: {
          src: "/koza-scenes/l013-grammar-01.webp",
          alt: "Leo investigates an empty plate under a lamp while Mika stands in the cafe background",
          caption: "は sets the topic; が can bring a new or important detail into focus.",
        },
      },
      "question-words-demand-ga": {
        0: {
          src: "/koza-scenes/l013-grammar-02.webp",
          alt: "Leo identifies one guest in the cafe as the person who took the last muffin",
          caption: "が marks the person or thing identified by a question word.",
        },
      },
      "direct-object-wo-and-motion-ni-e": {
        0: {
          src: "/koza-scenes/l013-grammar-03.webp",
          alt: "Leo carries a coffee cup along a path and sets it on the table for Mika",
          caption: "を marks an action's object; に and へ can mark a destination.",
        },
      },
      "location-showdown-de-vs-ni": {
        0: {
          src: "/koza-scenes/l013-grammar-04.webp",
          alt: "Leo studies at a cafe table while Mochi rests in a basket nearby",
          caption: "で marks where an action happens; に marks where something exists.",
        },
      },
    },
  },
  "polite-verbs-refusing-karaoke": {
    hero: {
      src: "/koza-scenes/l014-refuse-karaoke.webp",
      alt: "Leo smiling nervously and scratching his head outside a Tokyo office building at dusk as two cheerful coworkers invite him toward a glowing karaoke sign",
      caption: "Polite -ます endings and the gentle art of saying 'maybe next time' before midnight.",
    },
    sections: {
      "three-verb-tribes": {
        0: {
          src: "/koza-scenes/l014-grammar-01.webp",
          alt: "Mika sorts Leo's verb cards into three groups and sets two unusual cards aside",
          caption: "Japanese verbs fall into three conjugation groups, with two irregular verbs to learn.",
        },
      },
      "four-masu-tenses": {
        0: {
          src: "/koza-scenes/l014-grammar-02.webp",
          alt: "Leo acts out four different moments beneath the branches of one tree",
          caption: "One verb stem combines with four polite endings for present and past, positive and negative.",
        },
      },
      "time-expressions-ni-or-nothing": {
        0: {
          src: "/koza-scenes/l014-grammar-03.webp",
          alt: "Leo marks an exact appointment on a blank calendar beside broader parts of the day",
          caption: "Specific clock times take に; many relative time expressions do not.",
        },
      },
      "invitations-and-refusing-karaoke": {
        0: {
          src: "/koza-scenes/l014-grammar-04.webp",
          alt: "Leo politely responds to coworkers inviting him to karaoke while Mika encourages him",
          caption: "Polite invitations and a gentle refusal help Leo handle a social plan.",
        },
      },
    },
  },
  "pointing-olympics-kosoado": {
    hero: {
      src: "/koza-scenes/l015-kosoado-bakery.webp",
      alt: "Leo pointing earnestly at melonpan in a warm Kichijōji bakery display while the baker holds silver tongs and Mika smiles beside him",
      caption: "これ, それ, あれ, and どれ: turning the pointing radar into smooth bakery ordering.",
    },
    sections: {
      "kosoado-radar": {
        0: {
          src: "/koza-scenes/l015-kosoado-distance.webp",
          alt: "Leo and Mika stand beside a basket of tongs while the bakery clerk holds out a bread across the counter",
          caption:
            "From Leo's perspective, これ could refer to the tongs near him; それ could refer to the bread by the clerk.",
        },
      },
      "kono-sono-ano-dono": {
        0: {
          src: "/koza-scenes/l015-kosoado-bread-comparison.webp",
          alt: "Two views of Leo holding the same melon bread near himself while talking to Mika",
          caption:
            "Left: これはおいしいです — This one is tasty. Right: このパンはおいしいです — This bread is tasty. The bread stays in the same place: これ stands alone, while この needs a noun.",
        },
        1: {
          src: "/koza-scenes/l015-kosoado-far-and-which.webp",
          alt: "Left, Leo points to a loaf across the bakery, far from him and Mika. Right, they consider three different breads.",
          caption:
            "Left: あれ — that one over there; あのパン — that bread over there. Right: どれ — which one? どのパン — which bread? あれ and どれ stand alone; あの and どの need a noun.",
        },
      },
      "koko-soko-asoko-kochira": {
        0: {
          src: "/koza-scenes/l015-kosoado-places.webp",
          alt: "Leo and Mika stand across the room from a clerk who gestures toward a nearby seat; a doorway is farther away behind her",
          caption:
            "From Leo's perspective: ここ is where he stands, そこ is by the clerk, and あそこ is the distant doorway. The clerk can say こちらへどうぞ — This way, please — while gesturing toward the seat.",
        },
      },
      "ordering-kudasai-ni-suru": {
        0: {
          src: "/koza-scenes/l015-kosoado-ordering.webp",
          alt: "Left, Leo chooses a curry bread while talking to Mika. Right, he asks the clerk for the same kind of bread.",
          caption:
            "Left: カレーパンにします — I'll choose the curry bread. Right: カレーパンをください — Curry bread, please. にします announces a choice; をください requests it from the clerk.",
        },
      },
    },
  },
  "asking-the-right-question": {
    hero: {
      src: "/koza-scenes/l016-station-questions.webp",
      alt: "Leo holding a small map between two exits at Kichijōji Station while Mika calmly points him toward the sunny exit",
      caption: "Knowing whether to ask どう, どんな, どうして, or どうやって saves you an extra loop.",
    },
    sections: {
      "core-question-words": {
        0: {
          src: "/koza-scenes/l016-grammar-01.webp",
          alt: "Leo and Mika sort questions about a person, place, time, price, and object",
          caption: "何, だれ, どこ, いつ, and いくら each ask for a different kind of information.",
        },
      },
      "dou-donna-doushite-douyatte": {
        0: {
          src: "/koza-scenes/l016-grammar-02.webp",
          alt: "Leo compares a route, a collection of items, a cause, and a step-by-step plan with Mika",
          caption: "どう, どんな, どうして, and どうやって ask about different kinds of details.",
        },
      },
      "wa-dou-desu-ka": {
        0: {
          src: "/koza-scenes/l016-grammar-03.webp",
          alt: "Leo asks Mika what she thinks of a dessert at a cafe counter",
          caption: "〜はどうですか offers a friendly suggestion or asks for an opinion.",
        },
      },
      "putting-questions-together": {
        0: {
          src: "/koza-scenes/l016-grammar-04.webp",
          alt: "Leo and Mika ask and answer questions while choosing a table in a jazz cafe",
          caption: "Put familiar question words together to make natural conversation.",
        },
      },
    },
  },
  "anyone-anything-nowhere": {
    hero: {
      src: "/koza-scenes/l017-lost-glove.webp",
      alt: "Leo crouching with his phone flashlight under a bench in a twilight Tokyo arcade while Mika points to the lost knit glove resting on top of a vending machine",
      caption: "Question word + か or も unlocks someone, something, nobody, and nowhere in one stroke.",
    },
    sections: {
      "question-plus-ka": {
        0: {
          src: "/koza-scenes/l017-grammar-01.webp",
          alt: "Leo looks among possible people and places for an unknown person and a lost object",
          caption: "Question word + か means someone, something, somewhere, or sometime.",
        },
      },
      "question-plus-mo-negative": {
        0: {
          src: "/koza-scenes/l017-grammar-02.webp",
          alt: "Leo and Mika search a quiet, empty arcade but find nobody and nothing",
          caption: "Question word + も with a negative verb means nobody, nothing, or nowhere.",
        },
      },
      "particle-sandwich-rule": {
        0: {
          src: "/koza-scenes/l017-grammar-03.webp",
          alt: "Leo traces possible routes on a map while Mika compares a destination and an empty route",
          caption: "When another particle follows か or も, it attaches after that word.",
        },
      },
      "great-glove-rescue": {
        0: {
          src: "/koza-scenes/l017-grammar-04.webp",
          alt: "Leo finds a lost knit glove on a vending machine and returns it to its owner",
          caption: "A neighborhood glove search puts indefinite words into a real situation.",
        },
      },
    },
  },
  "clocks-calendars-time": {
    hero: {
      src: "/koza-scenes/l018-four-oclock-ramen.webp",
      alt: "Leo checking his wristwatch at a cozy Tokyo ramen counter under a clock reading 4:00 while Mika calmly eats steaming ramen beside him",
      caption: "Why 4 o'clock is よじ (not よんじ) and how から〜まで frames every ramen meetup.",
    },
    sections: {
      "telling-time-ji-fun": {
        0: {
          src: "/koza-scenes/l018-grammar-01.webp",
          alt: "Leo and Mika compare several clocks while practicing how to tell the time",
          caption: "Learn the hour and minute counters, including the three irregular hours.",
        },
      },
      "days-months-dates": {
        0: {
          src: "/koza-scenes/l018-grammar-02.webp",
          alt: "Leo and Mika arrange a blank calendar with weekday and date cards",
          caption: "Days, months, and the first ten dates each have patterns to practice.",
        },
      },
      "kara-and-made": {
        0: {
          src: "/koza-scenes/l018-grammar-03.webp",
          alt: "Leo and Mika share ramen across a timeline marked from the start to the end of their meal",
          caption: "から marks a starting point and まで marks an endpoint.",
        },
      },
      "reading-real-shop-signs": {
        0: {
          src: "/koza-scenes/l018-grammar-04.webp",
          alt: "Mika points out a clock in a Tokyo shop window as Leo reads the display",
          caption: "Use time vocabulary to make sense of information in everyday shops.",
        },
      },
    },
  },
  "always-sometimes-frequency": {
    hero: {
      src: "/koza-scenes/l019-frequency-chips.webp",
      alt: "Leo lounging on his couch in gym clothes eating potato chips beside a dusty dumbbell and crossed-out calendar while Mochi judges him from the windowsill",
      caption: "Gym resolutions vs. reality: いつも, ときどき, and negative-paired あまり・ぜんぜん.",
    },
    sections: {
      "positive-frequency-ladder": {
        0: {
          src: "/koza-scenes/l019-grammar-01.webp",
          alt: "Leo and Mika arrange routine tokens from everyday habits to occasional activities",
          caption: "Frequency words place habits along a scale from always to sometimes.",
        },
      },
      "amari-zenzen-negative": {
        0: {
          src: "/koza-scenes/l019-grammar-02.webp",
          alt: "Leo declines his gym bag most days, with one rare workout shown in the distance",
          caption: "あまり and ぜんぜん pair with a negative verb to describe low frequency.",
        },
      },
      "goro-vs-gurai-and-per-period": {
        0: {
          src: "/koza-scenes/l019-grammar-03.webp",
          alt: "Leo compares an approximate time with a long activity and a repeating weekly routine",
          caption: "ごろ gives an approximate time; ぐらい measures duration, and に can count a rate.",
        },
      },
      "realistic-routine-scene": {
        0: {
          src: "/koza-scenes/l019-grammar-04.webp",
          alt: "Leo and Mika plan a realistic weekly routine together at a cafe",
          caption: "Talk about frequency and duration while making a routine you can keep.",
        },
      },
    },
  },
  "two-adjectives-judgmental-cat": {
    hero: {
      src: "/koza-scenes/l020-judgmental-mochi.webp",
      alt: "Mochi the calico cat sitting regally with judgmental eyes on a sunlit garden wall outside Kissaten Kohaku while Leo sketches him and Mika laughs",
      caption: "One judgmental calico cat exposes every い-adjective and な-adjective trap at once.",
    },
    sections: {
      "i-adjectives": {
        0: {
          src: "/koza-scenes/l020-grammar-01.webp",
          alt: "Leo watches a drink change from cold to warm as Mika explains its qualities",
          caption: "い-adjectives change their endings to form negative and past descriptions.",
        },
      },
      "na-adjectives": {
        0: {
          src: "/koza-scenes/l020-grammar-02.webp",
          alt: "Leo and Mika describe a beautiful garden and cafe using a picture card",
          caption: "な-adjectives connect to nouns with な and use です for polite statements.",
        },
      },
      "impostors-and-ii": {
        0: {
          src: "/koza-scenes/l020-grammar-03.webp",
          alt: "Leo and Mika compare adjective picture cards and spot misleading forms",
          caption: "Watch for common adjective impostors and the irregular forms of いい.",
        },
      },
      "mochi-review-scene": {
        0: {
          src: "/koza-scenes/l020-grammar-04.webp",
          alt: "Mochi sits proudly on a garden wall as Leo tries to win the cat's approval",
          caption: "Use both adjective families to describe Mochi and the world around him.",
        },
      },
    },
  },
  "adjectives-adverbs-becoming": {
    hero: {
      src: "/koza-scenes/l021-spicy-curry.webp",
      alt: "Leo fanning his mouth over a steaming plate of extra-spicy curry while Mika laughs and slides him a glass of ice water as autumn leaves glow outside",
      caption: "From cool autumn evenings (寒くなる) to curry that is way too spicy (辛すぎる).",
    },
    sections: {
      "adjectives-to-adverbs": {
        0: {
          src: "/koza-scenes/l021-grammar-01.webp",
          alt: "Leo walks carefully through a cafe as Mika shows how a description can modify an action",
          caption: "い-adjectives change to く and な-adjectives to に to modify verbs.",
        },
      },
      "chaining-adjectives": {
        0: {
          src: "/koza-scenes/l021-grammar-02.webp",
          alt: "Leo and Mika combine two qualities to describe a bowl of curry",
          caption: "Join multiple adjective descriptions with 〜くて or 〜で.",
        },
      },
      "becoming-naru": {
        0: {
          src: "/koza-scenes/l021-grammar-03.webp",
          alt: "Leo and Mika walk through the park as a cool evening grows warmer and brighter",
          caption: "Use なる to describe a change into a new state or quality.",
        },
      },
      "too-much-sugiru": {
        0: {
          src: "/koza-scenes/l021-grammar-04.webp",
          alt: "Leo reacts to very spicy curry while Mika laughs and offers water",
          caption: "すぎる marks an action or quality as excessive.",
        },
      },
    },
  },
  "cat-on-the-counter-iru-aru": {
    hero: {
      src: "/koza-scenes/l022-cat-on-keys.webp",
      alt: "Leo patting his pockets looking for lost keys inside Kissaten Kohaku while Mochi sits smugly on the counter directly on top of the brass keys",
      caption: "Keys take あります, cats take います — especially when the cat is sitting on the keys.",
    },
    sections: {
      "iru-vs-aru": {
        0: {
          src: "/koza-scenes/l022-grammar-01.webp",
          alt: "Mochi sits beside Leo's keys as Mika contrasts the living cat with the inanimate object",
          caption: "います describes living things; あります describes objects and events.",
        },
      },
      "two-word-orders": {
        0: {
          src: "/koza-scenes/l022-grammar-02.webp",
          alt: "Leo enters a room with Mochi present, then asks Mika where the cat is",
          caption: "Japanese can introduce what exists or ask where a known thing is.",
        },
      },
      "spatial-position-nouns": {
        0: {
          src: "/koza-scenes/l022-grammar-03.webp",
          alt: "Leo and Mika inspect a small house model to locate objects in different positions",
          caption: "Position words describe where something is relative to another object.",
        },
      },
      "giving-directions-landmark": {
        0: {
          src: "/koza-scenes/l022-grammar-04.webp",
          alt: "Mika points out a neighborhood landmark on a map to guide Leo",
          caption: "Landmarks and location words make neighborhood directions clearer.",
        },
      },
    },
  },
  "lists-choices-and-limits": {
    hero: {
      src: "/koza-scenes/l023-picnic-lists.webp",
      alt: "Leo and Mika unpacking onigiri, strawberries, tamagoyaki, and green tea on a checkered picnic blanket in Inokashira Park",
      caption: "Packing a park picnic: complete lists with と, sample lists with や, and limits with だけ.",
    },
    sections: {
      "exhaustive-to": {
        0: {
          src: "/koza-scenes/l023-grammar-01.webp",
          alt: "Leo and Mika lay out every food and drink they brought for a picnic",
          caption: "と joins an exhaustive list and can also mean 'with'.",
        },
      },
      "open-ended-ya-nado": {
        0: {
          src: "/koza-scenes/l023-grammar-02.webp",
          alt: "Leo and Mika set out a few sample picnic snacks while other foods remain in the basket",
          caption: "や gives examples from a larger, open-ended list.",
        },
      },
      "choices-ka-and-limits-dake": {
        0: {
          src: "/koza-scenes/l023-grammar-03.webp",
          alt: "Two drinks and a single pastry sit on a picnic table",
          caption: "か presents alternatives; だけ marks a clear limit.",
        },
      },
      "picnic-basket-scene": {
        0: {
          src: "/koza-scenes/l023-grammar-04.webp",
          alt: "Leo and Mika unpack their picnic basket at Inokashira Park",
          caption: "A picnic makes a natural setting for lists, choices, and limits.",
        },
      },
    },
  },
  "counters-without-tears": {
    hero: {
      src: "/koza-scenes/l024-melon-counters.webp",
      alt: "Leo cradling a large muskmelon and two coffees outside a Kichijōji fruit stand while counting on his fingers",
      caption: "Two coffees, one muskmelon, and why Japanese counters shift sounds to roll off the tongue.",
    },
    sections: {
      "universal-native-counters": {
        0: {
          src: "/koza-scenes/l024-grammar-01.webp",
          alt: "Leo counts a variety of familiar small objects on his fingers",
          caption: "The native ひとつ〜とお series is a flexible fallback for counting objects.",
        },
      },
      "essential-ten-counters": {
        0: {
          src: "/koza-scenes/l024-grammar-02.webp",
          alt: "Shopkeepers and Leo count pastries, flat items, people, fruit, and long objects",
          caption: "Japanese counters depend on the kind and shape of what you count.",
        },
      },
      "counter-placement-rule": {
        0: {
          src: "/koza-scenes/l024-grammar-03.webp",
          alt: "Leo arranges colored blocks to show where a counter fits in a sentence",
          caption: "A counter usually follows its number and comes before the noun.",
        },
      },
      "department-store-floors": {
        0: {
          src: "/koza-scenes/l024-grammar-04.webp",
          alt: "Leo and Mika tour a department store and count floors and items",
          caption: "A department store gives plenty of real things to count.",
        },
      },
    },
  },
  "polite-prefixes-and-how-to": {
    hero: {
      src: "/koza-scenes/l025-teacup-how-to.webp",
      alt: "Kenji-san showing Leo how to hold a traditional ceramic teacup at Kissaten Kohaku while Leo studies a menu card",
      caption: "Polite お and ご prefixes, plus turning any verb into 'how to do X' with 〜方.",
    },
    sections: {
      "o-and-go-prefixes": {
        0: {
          src: "/koza-scenes/l025-grammar-01.webp",
          alt: "Kenji serves tea and explains polite treatment of different kinds of words to Leo",
          caption: "お and ご add politeness to many native and Sino-Japanese words.",
        },
      },
      "verb-stem-plus-kata": {
        0: {
          src: "/koza-scenes/l025-grammar-02.webp",
          alt: "Mika demonstrates how to prepare tea while Leo follows each step",
          caption: "Attach 方 to a verb stem to describe how to do something.",
        },
      },
      "when-to-use-kata-vs-douyatte": {
        0: {
          src: "/koza-scenes/l025-grammar-03.webp",
          alt: "Leo compares an instruction booklet with Mika's live demonstration",
          caption: "Use 〜方 for a way or method and どうやって to ask how to do it.",
        },
      },
      "putting-prefixes-in-context": {
        0: {
          src: "/koza-scenes/l025-grammar-04.webp",
          alt: "Leo orders politely at a bakery counter while Mika models cafe etiquette",
          caption: "Polite prefixes and requests fit naturally into shopping and cafe visits.",
        },
      },
    },
  },
  "swiss-army-knife-te-form": {
    hero: {
      src: "/koza-scenes/l026-errand-chain.webp",
      alt: "Leo striding cheerfully down a sunlit Kichijōji street carrying dry cleaning, a bakery bag, and a post-office parcel",
      caption: "One Saturday errand run unlocks the て-form and smooth action chaining.",
    },
    sections: {
      "building-te-form": {
        0: {
          src: "/koza-scenes/l026-grammar-01.webp",
          alt: "Leo and Mika sort verbs into three groups and connect their action cards",
          caption: "The て-form changes shape depending on a verb's group and ending.",
        },
      },
      "chaining-actions-te": {
        0: {
          src: "/koza-scenes/l026-grammar-02.webp",
          alt: "Leo picks up dry cleaning, buys bread, and mails a parcel in sequence",
          caption: "Connect actions with て to describe a sequence before the final verb.",
        },
      },
      "te-kara-sorekara-soshite": {
        0: {
          src: "/koza-scenes/l026-grammar-03.webp",
          alt: "A route shows Leo completing one errand before continuing to the next",
          caption: "てから, それから, and そして make the order of events clear.",
        },
      },
      "saturday-errand-story": {
        0: {
          src: "/koza-scenes/l026-grammar-04.webp",
          alt: "Leo walks down a sunny street carrying dry cleaning, bread, and a parcel",
          caption: "One smooth errand run brings the て-form sequence to life.",
        },
      },
    },
  },
  "requests-permission-and-rules": {
    hero: {
      src: "/koza-scenes/l027-museum-rules.webp",
      alt: "Leo hovering his hand near a museum velvet rope while Mika tugs his sleeve and a polite attendant watches nearby",
      caption: "Please do (〜てください), may I (〜てもいい), and do not touch (〜てはいけません).",
    },
    sections: {
      "requests-te-and-naide": {
        0: {
          src: "/koza-scenes/l027-grammar-01.webp",
          alt: "Mika asks Leo to hand over a camera, then gently reminds him not to touch an exhibit",
          caption: "てください makes a polite request; ないでください asks someone not to do something.",
        },
      },
      "permission-temo-ii": {
        0: {
          src: "/koza-scenes/l027-grammar-02.webp",
          alt: "Leo asks a museum attendant for permission to photograph an exhibit",
          caption: "てもいいですか asks permission, and てもいいですよ can grant it.",
        },
      },
      "prohibition-te-wa-ikenai": {
        0: {
          src: "/koza-scenes/l027-grammar-03.webp",
          alt: "Leo steps back from a roped-off artifact after Mika and an attendant signal him to stop",
          caption: "てはいけません states a rule; ちゃいけない is a common spoken contraction.",
        },
      },
      "museum-and-shrine-visit": {
        0: {
          src: "/koza-scenes/l027-grammar-04.webp",
          alt: "Leo and Mika admire museum crafts and shrine objects from behind a rope",
          caption: "A museum visit is easier when you can ask, receive permission, and follow rules.",
        },
      },
    },
  },
  "still-eating-or-already-married": {
    hero: {
      src: "/koza-scenes/l028-already-married.webp",
      alt: "Mika showing a wedding photo on her phone over pasta at a Tokyo café while Leo holds his fork mid-air in surprise",
      caption: "Ongoing actions vs. lasting states with 〜ている, plus もう and まだ〜ていません.",
    },
    sections: {
      "three-jobs-of-teiru": {
        0: {
          src: "/koza-scenes/l028-grammar-01.webp",
          alt: "Leo eats, jogs regularly, opens a door, and wears glasses in four everyday moments",
          caption: "ている can describe an action in progress, a habit, or a resulting state.",
        },
      },
      "vip-state-verbs": {
        0: {
          src: "/koza-scenes/l028-grammar-02.webp",
          alt: "Leo recognizes a neighbor and knows where his glasses are",
          caption: "Some state verbs describe knowledge, possession, and position rather than ongoing action.",
        },
      },
      "mou-and-mada": {
        0: {
          src: "/koza-scenes/l028-grammar-03.webp",
          alt: "At dinner, one plate is already served while another meal is still being prepared",
          caption: "もう means already; まだ〜ていません means not yet.",
        },
      },
      "evening-checkin-scene": {
        0: {
          src: "/koza-scenes/l028-grammar-04.webp",
          alt: "Leo checks in with Mika at dusk before dinner, with one task finished and another still pending",
          caption: "Use もう and まだ naturally when checking in about plans and progress.",
        },
      },
    },
  },
  "prepared-states-and-without-doing": {
    hero: {
      src: "/koza-scenes/l029-birthday-tearu.webp",
      alt: "Leo stepping into Kissaten Kohaku to find a surprise birthday table already set with cake, flowers, and fairy lights while Kenji-san and Mika smile",
      caption: "When the table has already been set on purpose, Japanese reaches for 〜てある.",
    },
    sections: {
      "prepared-state-te-aru": {
        0: {
          src: "/koza-scenes/l029-grammar-01.webp",
          alt: "Mika sets the cafe table before guests arrive while Leo notices the finished arrangement",
          caption: "てある describes a result someone deliberately prepared.",
        },
      },
      "te-aru-vs-te-iru": {
        0: {
          src: "/koza-scenes/l029-grammar-02.webp",
          alt: "A lamp someone left on contrasts with another person switching on a lamp",
          caption: "てある highlights a prepared result; ている can describe an ongoing action or state.",
        },
      },
      "without-doing-naide": {
        0: {
          src: "/koza-scenes/l029-grammar-03.webp",
          alt: "Leo quietly leaves the bedroom without waking Mochi or Mika",
          caption: "ないで connects an action with something not done alongside it.",
        },
      },
      "surprise-party-scene": {
        0: {
          src: "/koza-scenes/l029-grammar-04.webp",
          alt: "Leo discovers the birthday party Mika and Kenji prepared at Kissaten Kohaku",
          caption: "The surprise party is already arranged before Leo arrives.",
        },
      },
    },
  },
  "likes-skills-and-nominalizing": {
    hero: {
      src: "/koza-scenes/l030-cat-doodle.webp",
      alt: "Leo holding up a lopsided cat doodle on a napkin at an izakaya welcome dinner while Mika and Buchō Takahashi laugh warmly",
      caption: "Wrapping verbs in の lets you talk about what you love, excel at, or hilariously botch.",
    },
    sections: {
      "ga-family-predicates": {
        0: {
          src: "/koza-scenes/l030-grammar-01.webp",
          alt: "Leo talks about liking coffee and cooking at a welcome dinner",
          caption: "Likes, skills, and understanding often mark their focus with が.",
        },
      },
      "nominalizer-no": {
        0: {
          src: "/koza-scenes/l030-grammar-02.webp",
          alt: "Leo shows Mika a photo he enjoys taking with his camera",
          caption: "の turns an action into a noun-like phrase for likes and skills.",
        },
      },
      "no-vs-koto": {
        0: {
          src: "/koza-scenes/l030-grammar-03.webp",
          alt: "Mika and Leo compare a specific hobby with the broader idea of an activity",
          caption: "の and こと can both nominalize actions, with different typical uses.",
        },
      },
      "office-welcome-dinner": {
        0: {
          src: "/koza-scenes/l030-grammar-04.webp",
          alt: "Leo chats about his hobbies and strengths with new coworkers over dinner",
          caption: "Welcome-dinner icebreakers are a natural place to talk about what you like.",
        },
      },
    },
  },
  "wants-and-intentions": {
    hero: {
      src: "/koza-scenes/l031-camera-window.webp",
      alt: "Leo leaning toward a camera shop display window in Kichijōji's Sunroad while Mika holds a travel guidebook",
      caption: "Wanting to own (がほしい), wanting to do (たい), and planning ahead (つもり).",
    },
    sections: {
      "want-to-do-tai": {
        0: {
          src: "/koza-scenes/l031-grammar-01.webp",
          alt: "Leo imagines going out to eat ramen while looking at a steaming bowl",
          caption: "たい attaches to a verb stem to express what you want to do.",
        },
      },
      "want-a-thing-ga-hoshii": {
        0: {
          src: "/koza-scenes/l031-grammar-02.webp",
          alt: "Leo admires a camera in a shop window while a friend eyes a pastry",
          caption: "がほしい expresses wanting an object; たがる can describe another person's desire.",
        },
      },
      "plans-and-intentions-tsumori": {
        0: {
          src: "/koza-scenes/l031-grammar-03.webp",
          alt: "Leo turns a weekend daydream into a concrete plan with a map and packed bag",
          caption: "つもり describes an intention or plan to do or not do something.",
        },
      },
      "sunroad-window-shopping": {
        0: {
          src: "/koza-scenes/l031-grammar-04.webp",
          alt: "Leo and Mika compare shop displays and plan their weekend on Sunroad",
          caption: "Window-shopping brings wants and plans into an everyday conversation.",
        },
      },
    },
  },
  "going-out-purpose-nagara": {
    hero: {
      src: "/koza-scenes/l032-cinema-walk.webp",
      alt: "Leo sipping iced tea while walking and chatting with Mika toward a retro cinema marquee in Kichijōji",
      caption: "Going out to see a movie (見に行く) and sipping while talking (飲みながら話す).",
    },
    sections: {
      "purpose-ni-iku": {
        0: {
          src: "/koza-scenes/l032-grammar-01.webp",
          alt: "Leo heads toward a cinema with a ticket to watch a movie",
          caption: "A verb stem + に行く, 来る, or 帰る states the purpose of movement.",
        },
      },
      "simultaneous-nagara": {
        0: {
          src: "/koza-scenes/l032-grammar-02.webp",
          alt: "Leo and Mika walk together while talking and sipping their drinks",
          caption: "ながら connects two simultaneous actions; the main verb comes last.",
        },
      },
      "movement-wo": {
        0: {
          src: "/koza-scenes/l032-grammar-03.webp",
          alt: "Leo walks through a park and steps off a train along his route",
          caption: "を can mark a path traveled through or a place or vehicle left.",
        },
      },
      "movie-afternoon-scene": {
        0: {
          src: "/koza-scenes/l032-grammar-04.webp",
          alt: "Leo and Mika stroll across Inokashira Park toward an indie cinema",
          caption: "A movie afternoon combines purpose, movement, and actions done together.",
        },
      },
    },
  },
  "comparing-everything-kichijoji": {
    hero: {
      src: "/koza-scenes/l033-soba-vs-udon.webp",
      alt: "Leo pointing at soba and udon sketches in a notebook at Kissaten Kohaku while debating with Mika over coffee",
      caption: "Comparing everything with より, どちら, and crowning champions with 一番.",
    },
    sections: {
      "comparing-two-yori-houga": {
        0: {
          src: "/koza-scenes/l033-grammar-01.webp",
          alt: "Leo and Mika compare two bowls of soba, considering their differences",
          caption: "より and のほうが compare two things from opposite perspectives.",
        },
      },
      "asking-two-way-dochira": {
        0: {
          src: "/koza-scenes/l033-grammar-02.webp",
          alt: "Leo asks Mika to choose between two lunch dishes at the counter",
          caption: "どちら asks which of two choices someone prefers or considers better.",
        },
      },
      "crowning-champions-ichiban": {
        0: {
          src: "/koza-scenes/l033-grammar-03.webp",
          alt: "A group of desserts surrounds one clear champion on a small pedestal",
          caption: "一番 identifies the top choice within a group or category.",
        },
      },
      "kichijoji-lunch-debate": {
        0: {
          src: "/koza-scenes/l033-grammar-04.webp",
          alt: "Leo and Mika debate soba versus udon while Kenji serves lunch",
          caption: "Compare local favorites and ask which one someone likes best.",
        },
      },
    },
  },
  "experiences-abilities-tari": {
    hero: {
      src: "/koza-scenes/l034-travel-postcards.webp",
      alt: "Leo telling travel stories at Kissaten Kohaku with snowy mountain postcards spread on the counter as Mika and Kenji-san listen",
      caption: "Sharing past experiences (〜たことがある), abilities (ことができる), and weekend lists (〜たり〜たり).",
    },
    sections: {
      "ta-form-and-experience": {
        0: {
          src: "/koza-scenes/l034-grammar-01.webp",
          alt: "Leo shares a memory of visiting a snowy mountain with Mika",
          caption: "たことがある asks whether someone has had a past experience.",
        },
      },
      "representative-actions-tari": {
        0: {
          src: "/koza-scenes/l034-grammar-02.webp",
          alt: "Leo describes hiking, cooking, and visiting a museum as weekend activities",
          caption: "たり〜たりする gives representative examples of several actions.",
        },
      },
      "ability-koto-ga-dekiru": {
        0: {
          src: "/koza-scenes/l034-grammar-03.webp",
          alt: "Leo plays guitar for Mika to show what he can do",
          caption: "ことができる expresses ability or possibility.",
        },
      },
      "rainy-evening-stories": {
        0: {
          src: "/koza-scenes/l034-grammar-04.webp",
          alt: "Leo and Mika share travel memories over Hokkaido cookies at a cafe",
          caption: "Travel stories are an easy way to share experiences and abilities.",
        },
      },
    },
  },
  "before-after-when-toki": {
    hero: {
      src: "/koza-scenes/l035-shinkansen-gift.webp",
      alt: "Leo picking up a boxed matcha sweet gift at a station shop while a sleek white Shinkansen waits outside on the platform",
      caption: "Why 行くとき vs. 行ったとき shifts where you stand on the timeline.",
    },
    sections: {
      "before-mae-ni": {
        0: {
          src: "/koza-scenes/l035-grammar-01.webp",
          alt: "Leo packs a bag before heading to the station for a trip",
          caption: "前に places an action or event before another point in time.",
        },
      },
      "after-ato-de": {
        0: {
          src: "/koza-scenes/l035-grammar-02.webp",
          alt: "Leo and Mika arrive in Kyoto and visit a temple after the train ride",
          caption: "あとで places an action after another event has happened.",
        },
      },
      "when-toki-tense-magic": {
        0: {
          src: "/koza-scenes/l035-grammar-03.webp",
          alt: "Leo compares photos taken before and after the same train journey",
          caption: "Verb tense before とき changes whether an action is before or after the event.",
        },
      },
      "kyoto-shinkansen-trip": {
        0: {
          src: "/koza-scenes/l035-grammar-04.webp",
          alt: "Leo and Mika board the Shinkansen to Kyoto with their travel bags",
          caption: "A train trip brings before, after, and when expressions together.",
        },
      },
    },
  },
  "because-but-and-however": {
    hero: {
      src: "/koza-scenes/l036-late-picnic.webp",
      alt: "Leo jogging up breathlessly with a paper bakery bag to a picnic blanket in Inokashira Park while Mika taps her wristwatch with a teasing grin",
      caption: "Explaining why you're seven minutes late: direct から, softer ので, and けど vs. しかし.",
    },
    sections: {
      "kara-vs-node": {
        0: {
          src: "/koza-scenes/l036-grammar-01.webp",
          alt: "Leo explains his reason for choosing an umbrella while Mika points out the weather",
          caption: "から sounds direct and personal; ので often presents a softer, more objective reason.",
        },
      },
      "clause-contrast-kedo-ga": {
        0: {
          src: "/koza-scenes/l036-grammar-02.webp",
          alt: "Leo and Mika compare a sunny picnic plan with the sudden arrival of rain",
          caption: "けど, けれども, and が connect contrasting ideas within a sentence.",
        },
      },
      "sentence-starting-demo-shikashi": {
        0: {
          src: "/koza-scenes/l036-grammar-03.webp",
          alt: "Leo starts a new thought after a setback while Mika offers an alternative",
          caption: "でも and しかし can introduce a contrast at the start of a new sentence.",
        },
      },
      "seven-minutes-late-picnic": {
        0: {
          src: "/koza-scenes/l036-grammar-04.webp",
          alt: "Leo arrives late with bakery scones as Mika waits at a picnic by the pond",
          caption: "Give a reason and soften a contrast when apologizing for being late.",
        },
      },
    },
  },
  "must-do-and-friendly-advice": {
    hero: {
      src: "/koza-scenes/l037-cold-ginger-tea.webp",
      alt: "Leo wrapped in a scarf hugging a tissue box and reaching for his work bag while Mika insists he take a steaming mug of ginger tea",
      caption: "You must rest (休まなくちゃ), you don't have to work (働かなくてもいい), and friendly ほうがいい.",
    },
    sections: {
      "obligation-must-do": {
        0: {
          src: "/koza-scenes/l037-grammar-01.webp",
          alt: "Leo rolls up his sleeves and starts an important task before a deadline",
          caption: "Several negative-form patterns express that something must be done.",
        },
      },
      "no-obligation-nakutemo-ii": {
        0: {
          src: "/koza-scenes/l037-grammar-02.webp",
          alt: "Mika offers to share Leo's shopping bags so he can set some down",
          caption: "なくてもいい means there is no need or obligation to do something.",
        },
      },
      "friendly-advice-hou-ga-ii": {
        0: {
          src: "/koza-scenes/l037-grammar-03.webp",
          alt: "Mika recommends that Leo rest and keep warm on a cold day",
          caption: "たほうがいい and ないほうがいい give friendly advice.",
        },
      },
      "great-cold-intervention": {
        0: {
          src: "/koza-scenes/l037-grammar-04.webp",
          alt: "Friends bring soup and a blanket to help Leo recover from a cold",
          caption: "Friends step in with practical advice and care when Leo catches a cold.",
        },
      },
    },
  },
  "sentence-endings-and-guesses": {
    hero: {
      src: "/koza-scenes/l038-rain-clouds-pond.webp",
      alt: "Leo and Mika sitting under a wooden pavilion by Inokashira Pond with warm canned drinks as dark rain clouds gather",
      caption: "Warming up flat sentences with ね, よ, なあ, and soft guesses with でしょう・だろう.",
    },
    sections: {
      "ne-yo-naa-particles": {
        0: {
          src: "/koza-scenes/l038-grammar-01.webp",
          alt: "Leo and Mika trade friendly opinions while watching the pond",
          caption: "ね seeks agreement, よ adds information, and なあ conveys a reflective thought.",
        },
      },
      "polite-deshou": {
        0: {
          src: "/koza-scenes/l038-grammar-02.webp",
          alt: "Mika looks at darkening clouds as Leo makes a cautious guess about rain",
          caption: "でしょう makes a polite guess or invites gentle confirmation.",
        },
      },
      "plain-darou": {
        0: {
          src: "/koza-scenes/l038-grammar-03.webp",
          alt: "Leo wonders whether a train will arrive on time while waiting at the platform",
          caption: "だろう expresses a plain supposition or a thought spoken aloud.",
        },
      },
      "rain-clouds-over-inokashira": {
        0: {
          src: "/koza-scenes/l038-grammar-04.webp",
          alt: "Leo and Mika watch storm clouds gather over Inokashira Pond beneath their umbrellas",
          caption: "Talk about what the clouds suggest and share a guess about the weather.",
        },
      },
    },
  },
  "explaining-yourself-ndesu": {
    hero: {
      src: "/koza-scenes/l039-three-umbrellas.webp",
      alt: "Leo stepping into Kissaten Kohaku on a sunny afternoon carrying three umbrellas at once while Kenji-san and Mika stare in amusement",
      caption: "Walking in with three umbrellas invites one instant question: どうしたんですか.",
    },
    sections: {
      "what-ndesu-actually-does": {
        0: {
          src: "/koza-scenes/l039-grammar-01.webp",
          alt: "Leo explains why he is carrying several umbrellas as Mika notices the rainy street",
          caption: "んです and のです connect an explanation to shared context.",
        },
      },
      "how-to-attach-ndesu": {
        0: {
          src: "/koza-scenes/l039-grammar-02.webp",
          alt: "Leo and Mika practice attaching a short explanation to noun and action picture cards",
          caption: "The form before んです changes for verbs, adjectives, and nouns.",
        },
      },
      "softening-requests-ndesu-ga": {
        0: {
          src: "/koza-scenes/l039-grammar-03.webp",
          alt: "Leo begins a polite request with a hesitant gesture while Mika listens",
          caption: "〜んですが opens a request gently by first giving context.",
        },
      },
      "mystery-of-three-umbrellas": {
        0: {
          src: "/koza-scenes/l039-grammar-04.webp",
          alt: "Leo and Mika investigate three umbrellas gathered by the cafe entrance",
          caption: "A small umbrella mystery gives Leo a reason to explain what happened.",
        },
      },
    },
  },
  "souvenirs-gifts-n5": {
    hero: {
      src: "/koza-scenes/l040-matcha-omiyage.webp",
      alt: "Leo cheerfully presenting a wrapped box of Kyoto matcha cookies to Mika and Buchō Takahashi in a sunlit Tokyo office",
      caption: "Closing Stage 2 with omiyage etiquette and the three directional verbs あげる・もらう・くれる.",
    },
    sections: {
      "ageru-giving-outward": {
        0: {
          src: "/koza-scenes/l040-grammar-01.webp",
          alt: "Leo gives a small souvenir to a coworker across the table",
          caption: "あげる describes giving something outward from the giver.",
        },
      },
      "kureru-giving-to-you": {
        0: {
          src: "/koza-scenes/l040-grammar-02.webp",
          alt: "Mika gives Leo a warm scarf and he accepts it with a smile",
          caption: "くれる describes someone giving something to the speaker or their in-group.",
        },
      },
      "morau-receiving-from": {
        0: {
          src: "/koza-scenes/l040-grammar-03.webp",
          alt: "Leo receives a gift from Kenji and returns a gift to a friend",
          caption: "もらう describes receiving something from a giver.",
        },
      },
      "n5-graduation-party": {
        0: {
          src: "/koza-scenes/l040-grammar-04.webp",
          alt: "Leo shares Kyoto souvenirs with Mika, Kenji, and friends at a graduation party",
          caption: "Giving, receiving, and sharing gifts bring the N5 lessons to a close.",
        },
      },
    },
  },
  "casual-speech-without-dueling-boss": {
    sections: {
      "four-plain-forms": {
        0: {
          src: "/koza-scenes/l041-grammar-01.webp",
          alt: "A pair of friends talk in formal office clothes and casual clothes",
          caption: "Building All Four Plain Forms (Verbs, Adjectives & Nouns)",
        },
      },
      "past-continuous-te-ita": {
        0: {
          src: "/koza-scenes/l041-grammar-02.webp",
          alt: "A young man recalls cooking dinner in his apartment",
          caption: "Narrating Past Ongoing Actions & States: 〜ていた (Spoken 〜てた)",
        },
      },
      "uchi-vs-soto-register": {
        0: {
          src: "/koza-scenes/l041-grammar-03.webp",
          alt: "Office conversation and a relaxed gathering of friends",
          caption: "Social Radar: うち (In-Group) vs. そと (Out-Group)",
        },
      },
      "breakroom-recovery-scene": {
        0: {
          src: "/koza-scenes/l041-grammar-04.webp",
          alt: "A young employee speaks with his manager in the office breakroom",
          caption: "Surviving the Breakroom & Switching Gears Smoothly",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l041-casual-breakroom.webp",
      alt: "Leo striking a dramatic anime pose in the office breakroom while Buchō Takahashi freezes mid-sip and Mika covers her face",
      caption: "Testing anime plain-form Japanese in the office breakroom teaches うち vs. そと fast.",
    },
  },
  "casual-questions-and-wondering": {
    sections: {
      "janai-ka-confirmation": {
        0: {
          src: "/koza-scenes/l042-grammar-01.webp",
          alt: "Two friends excitedly walk beneath lanterns",
          caption: "Seeking Agreement & 'Hey, Let's!': じゃないか / ではないか",
        },
      },
      "wondering-kana-kashira": {
        0: {
          src: "/koza-scenes/l042-grammar-02.webp",
          alt: "A young woman looks thoughtfully up at a cloudy sky",
          caption: "Thinking Out Loud: かな & Feminine かしら ('I Wonder…')",
        },
      },
      "soft-casual-kai": {
        0: {
          src: "/koza-scenes/l042-grammar-03.webp",
          alt: "An older yakitori chef chats with a customer",
          caption: "The Gentle Casual Question Marker: かい",
        },
      },
      "yakitori-counter-evening": {
        0: {
          src: "/koza-scenes/l042-grammar-04.webp",
          alt: "Two friends talk at a lantern-lit yakitori counter",
          caption: "Evening Banter at Harmonica Yokocho",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l042-yakitori-wondering.webp",
      alt: "Leo and Mika sitting at a lantern-lit yakitori counter at night as Leo wonders out loud over grilled skewers",
      caption: "Casual confirmation with じゃないか, soft questions with かい, and musing with かな.",
    },
  },
  "sentences-inside-sentences": {
    sections: {
      "quoting-to-omou-and-to-kiita": {
        0: {
          src: "/koza-scenes/l043-grammar-01.webp",
          alt: "A woman talks to a thoughtful friend at a cafe",
          caption: "Quoting Thoughts & Hearsay: 〜と思う & 〜と聞いた",
        },
      },
      "embedded-questions-ka-dou-ka": {
        0: {
          src: "/koza-scenes/l043-grammar-02.webp",
          alt: "Two friends look through the window of a ramen shop",
          caption: "Embedded Yes/No Doubts: 〜かどうか ('Whether or Not')",
        },
      },
      "cleft-emphasis-no-wa-da": {
        0: {
          src: "/koza-scenes/l043-grammar-03.webp",
          alt: "Two friends look at a ramen bowl lit from above",
          caption: "Dramatic Spotlight Emphasis: 〜のは〜だ ('The One Who / Reason Is...')",
        },
      },
      "tuesday-ramen-quest": {
        0: {
          src: "/koza-scenes/l043-grammar-04.webp",
          alt: "Two friends search for ramen shops under an umbrella at night",
          caption: "The Great Tuesday Night Ramen Verification",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l043-ramen-closed.webp",
      alt: "Leo and Mika peeking through the steamed-up glass door of a tiny Tokyo ramen shop under a closed sign in the rain",
      caption: "Nesting thoughts and doubts cleanly inside と思う, と聞いた, and 〜かどうか.",
    },
  },
  "called-named-to-iu": {
    sections: {
      "naming-to-iu-and-tte": {
        0: {
          src: "/koza-scenes/l044-grammar-01.webp",
          alt: "A woman shows a festival mask to her friend",
          caption: "Naming & Introducing Things: 〜という & Spoken 〜って",
        },
      },
      "to-iu-koto-fact-meaning": {
        0: {
          src: "/koza-scenes/l044-grammar-02.webp",
          alt: "A woman sits beside an illustrated festival program",
          caption: "Packaging a Whole Clause as a Fact or Meaning: 〜ということ",
        },
      },
      "to-iwarete-iru-and-to-ittemo-ii": {
        0: {
          src: "/koza-scenes/l044-grammar-03.webp",
          alt: "Neighbors talk beneath autumn trees at a festival",
          caption: "General Sayings (と言われている) & Smart Hedging (と言ってもいい)",
        },
      },
      "autumn-festival-tour": {
        0: {
          src: "/koza-scenes/l044-grammar-04.webp",
          alt: "Three friends stroll under lanterns at an autumn festival",
          caption: "Guiding Sam Through the Kichijōji Autumn Festival",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l044-festival-takoyaki.webp",
      alt: "Leo explaining a paper boat of sizzling takoyaki to a visiting friend under glowing summer festival lanterns",
      caption: "Introducing names, definitions, and local dishes with という and casual って.",
    },
  },
  "noun-modifiers-relative-clauses": {
    sections: {
      "relative-clauses-before-noun": {
        0: {
          src: "/koza-scenes/l045-grammar-01.webp",
          alt: "A red umbrella with a wooden handle stands among others at a station",
          caption: "Stacking Whole Sentences Before a Noun (Relative Clauses)",
        },
      },
      "materials-kara-vs-de": {
        0: {
          src: "/koza-scenes/l045-grammar-02.webp",
          alt: "A glass cup rests on a wooden table beside sand",
          caption: "What Things Are Made Of: 〜で作る vs. 〜から作る",
        },
      },
      "adjective-to-noun-sa": {
        0: {
          src: "/koza-scenes/l045-grammar-03.webp",
          alt: "Two people look across a garden toward a tall tower",
          caption: "Turning Adjectives Into Nouns: 〜さ (高さ・楽しさ・難しさ)",
        },
      },
      "lost-umbrella-rescue": {
        0: {
          src: "/koza-scenes/l045-grammar-04.webp",
          alt: "A man speaks to a station clerk beside a red umbrella",
          caption: "Rescuing Leo's Very Specific Umbrella",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l045-umbrella-lostfound.webp",
      alt: "Leo miming a description of his lost umbrella at a Tokyo station lost-and-found counter while the attendant holds up three umbrellas",
      caption: "Stacking entire mini-sentences right before the noun: 昨日駅に忘れた傘.",
    },
  },
  "potential-verbs-can-do": {
    sections: {
      "potential-conjugation": {
        0: {
          src: "/koza-scenes/l046-grammar-01.webp",
          alt: "A young man cycles comfortably along a riverside path",
          caption: "Building Potential Verbs: Godan -える, Ichidan -られる & Irregulars",
        },
      },
      "potential-particle-ga": {
        0: {
          src: "/koza-scenes/l046-grammar-02.webp",
          alt: "A young man prepares to cook in a community kitchen",
          caption: "Particle Shift: Why Potential Verbs Love が (Instead of を)",
        },
      },
      "mieru-kikoeru-vs-potential": {
        0: {
          src: "/koza-scenes/l046-grammar-03.webp",
          alt: "Mount Fuji and a bell tower are visible through an open window",
          caption: "Spontaneous Perception: 見える & 聞こえる vs. 見られる & 聞ける",
        },
      },
      "saturday-cooking-class": {
        0: {
          src: "/koza-scenes/l046-grammar-04.webp",
          alt: "Two friends cook in a kitchen with Mount Fuji outside",
          caption: "Cooking Class & Clearing Up 見える vs. 見られる",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l046-cooking-tamagoyaki.webp",
      alt: "Leo proudly flipping a golden tamagoyaki omelette in a cooking class kitchen with Mika cheering and Mount Fuji outside the window",
      caption: "What you can cook (作れる) vs. what naturally meets your eyes (富士山が見える).",
    },
  },
  "easy-hard-yasui-nikui-zurai": {
    sections: {
      "yasui-easy-and-prone": {
        0: {
          src: "/koza-scenes/l047-grammar-01.webp",
          alt: "A fountain pen draws smooth lines on paper",
          caption: "Easy to Do — Or Prone to Happening: V(ます-stem) + やすい",
        },
      },
      "nikui-objective-difficulty": {
        0: {
          src: "/koza-scenes/l047-grammar-02.webp",
          alt: "A bulky pen leaves blotchy ink on paper",
          caption: "Hard to Do — Or Unlikely to Happen: V(ます-stem) + にくい",
        },
      },
      "zurai-emotional-physical-friction": {
        0: {
          src: "/koza-scenes/l047-grammar-03.webp",
          alt: "Two friends face each other in a hesitant conversation",
          caption: "Painful or Emotionally Awkward to Do: V(ます-stem) + づらい",
        },
      },
      "stationery-shop-test-drive": {
        0: {
          src: "/koza-scenes/l047-grammar-04.webp",
          alt: "Two friends browse pens and mugs at a stationery shop",
          caption: "Fountain Pens, Awkward Refusals & Durable Mugs",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l047-fountain-pens.webp",
      alt: "Leo testing three fountain pens at a Kichijōji stationery counter next to a heavy overstuffed suitcase while Mika smiles",
      caption: "Easy to write (書きやすい), tough to use (使いにくい), and awkward to carry (持ちづらい).",
    },
  },
  "umbrellas-favors-social-gravity": {
    sections: {
      "te-kureru-receiving-kindness": {
        0: {
          src: "/koza-scenes/l048-grammar-01.webp",
          alt: "A woman shares her umbrella with a rain-soaked friend",
          caption: "Someone Kindly Does a Favor for YOU: 〜てくれる",
        },
      },
      "te-morau-having-someone-do": {
        0: {
          src: "/koza-scenes/l048-grammar-02.webp",
          alt: "A young man shelters with an older neighbor under an umbrella",
          caption: "Receiving a Favor / Having Someone Do X: 〜てもらう",
        },
      },
      "te-ageru-social-gravity": {
        0: {
          src: "/koza-scenes/l048-grammar-03.webp",
          alt: "A man holds a door for a friend carrying shopping",
          caption: "Doing a Favor Outward: 〜てあげる & Why It Needs Care!",
        },
      },
      "sudden-downpour-scene": {
        0: {
          src: "/koza-scenes/l048-grammar-04.webp",
          alt: "Three people walk in a downpour with umbrellas",
          caption: "Three People, Two Umbrellas, One Sudden Downpour",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l048-rain-umbrellas.webp",
      alt: "Leo holding a clear vinyl umbrella over Mika outside Kichijōji Station in the rain as Kenji-san walks beside them under a dark umbrella",
      caption: "Tracking social gravity in favors: 〜てあげる, 〜てくれる, and 〜てもらう.",
    },
  },
  "asking-favors-te-hoshii": {
    sections: {
      "polite-favor-requests": {
        0: {
          src: "/koza-scenes/l049-grammar-01.webp",
          alt: "A young man and his friend carry a cardboard box",
          caption: "Asking Favors Along the Politeness Ladder: てくれる？ → ていただけませんか",
        },
      },
      "wanting-others-te-hoshii": {
        0: {
          src: "/koza-scenes/l049-grammar-02.webp",
          alt: "Two friends look at a window as rain falls outside",
          caption: "Wanting Someone Else to Act: 〜てほしい & 〜ないでほしい",
        },
      },
      "emotional-te-clauses": {
        0: {
          src: "/koza-scenes/l049-grammar-03.webp",
          alt: "A young man apologizes after a spill and then smiles",
          caption: "Emotional Cause Clauses: 〜てすみません & 〜てよかった",
        },
      },
      "apartment-moving-day": {
        0: {
          src: "/koza-scenes/l049-grammar-04.webp",
          alt: "Three friends carry moving boxes into an apartment",
          caption: "Operation: Moving Leo Three Blocks Closer to the Park",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l049-moving-day-favors.webp",
      alt: "Leo carries a box while Mika holds the elevator and their building manager unlocks the service entrance during moving day",
      caption:
        "Moving day asks for help with different degrees of politeness: 〜てくれる, 〜ていただけませんか, and 〜てほしい.",
    },
  },
  "conditionals-to-and-ba": {
    sections: {
      "automatic-to": {
        0: {
          src: "/koza-scenes/l050-grammar-01.webp",
          alt: "A vending machine dispenses a cup of soup",
          caption: "Lens 1: Automatic Cause & Effect, Nature & Directions — 〜と",
        },
      },
      "hypothetical-ba": {
        0: {
          src: "/koza-scenes/l050-grammar-02.webp",
          alt: "A student studies at a cafe while thinking of the future",
          caption: "Lens 2: General Hypotheticals & 'If Only' — 〜ば",
        },
      },
      "formal-baai-wa": {
        0: {
          src: "/koza-scenes/l050-grammar-03.webp",
          alt: "Workers conduct a safety drill on a station platform",
          caption: "Lens 3: Official & Specific Scenarios — 〜場合は ('In the Event That')",
        },
      },
      "vending-machine-and-office-manual": {
        0: {
          src: "/koza-scenes/l050-grammar-04.webp",
          alt: "A man enjoys hot soup beside safety equipment at a station",
          caption: "Hot Corn Soup & Reading Station Signs Like a Pro",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l050-corn-soup-conditionals.webp",
      alt: "Leo presses a vending-machine button as hot corn soup dispenses while Mika points to the station card reader",
      caption:
        "Press the button and soup comes out (と), imagine more practice (ば), or follow the emergency procedure (場合は).",
    },
  },
  "conditionals-tara-and-nara": {
    sections: {
      "all-purpose-tara": {
        0: {
          src: "/koza-scenes/l051-grammar-01.webp",
          alt: "A young man walks outside after the rain",
          caption: "The All-Purpose Champion: 〜たら ('If / When / Once')",
        },
      },
      "contextual-nara": {
        0: {
          src: "/koza-scenes/l051-grammar-02.webp",
          alt: "Two friends discuss a mountain hot spring",
          caption: "Reacting to Context: 〜なら ('If That's the Case / Speaking of...')",
        },
      },
      "advice-tara-dou-and-tara-ii": {
        0: {
          src: "/koza-scenes/l051-grammar-03.webp",
          alt: "Two friends talk over coffee at a cafe",
          caption: "Giving Suggestions (〜たらどう) & Asking Advice (〜たらいいですか)",
        },
      },
      "weekend-trip-planning-scene": {
        0: {
          src: "/koza-scenes/l051-grammar-04.webp",
          alt: "Friends study a map while planning a trip",
          caption: "Planning Dinner & a Hakone Day Trip With Mika",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l051-tara-nara-platform.webp",
      alt: "Leo and Mika leaning over a train route map on a Tokyo station platform at dusk as an express train arrives",
      caption: "Flexible 〜たら for 'once we get there' and contextual 〜なら for 'if that's the plan'.",
    },
  },
  "even-if-temo-noni": {
    sections: {
      "concession-temo": {
        0: {
          src: "/koza-scenes/l052-grammar-01.webp",
          alt: "A young man walks in the rain under an umbrella",
          caption: "Even If / Even Though (Cool Concession): 〜ても (〜でも)",
        },
      },
      "frustrated-contrast-noni": {
        0: {
          src: "/koza-scenes/l052-grammar-02.webp",
          alt: "A disappointed customer looks at an empty pastry display",
          caption: "Even Though! (Surprise, Regret & Frustration): 〜のに",
        },
      },
      "soredemo-and-parallel-wa-ga": {
        0: {
          src: "/koza-scenes/l052-grammar-03.webp",
          alt: "Two friends walk cheerfully under an umbrella",
          caption: "Resilient 'Even So' (それでも) & Parallel Contrast (〜は〜が、〜は〜)",
        },
      },
      "sold-out-chestnut-tart": {
        0: {
          src: "/koza-scenes/l052-grammar-04.webp",
          alt: "Two friends admire a chestnut tart in a patisserie",
          caption: "The Great Chestnut Tart Heartbreak (And Comeback)",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l052-soldout-tart.webp",
      alt: "Leo holding a clear umbrella in the rain looking heartbroken at an empty tart stand in a patisserie window while Mika smiles sympathetically",
      caption: "Even if I wait (待っても), even though I waited! (待ったのに), and resilient それでも.",
    },
  },
  "volitional-and-plans": {
    sections: {
      "volitional-conjugation": {
        0: {
          src: "/koza-scenes/l053-grammar-01.webp",
          alt: "Two friends walk together near the mountains",
          caption: "Building the Volitional Form (意向形): Casual 'Let's!' & 'I Shall!'",
        },
      },
      "volitional-to-omou": {
        0: {
          src: "/koza-scenes/l053-grammar-02.webp",
          alt: "A man thinks about a mountain hike over coffee",
          caption: "Voicing Your Intentions: 〜ようと思う vs. 〜ようと思っている",
        },
      },
      "firm-schedules-yotei-da": {
        0: {
          src: "/koza-scenes/l053-grammar-03.webp",
          alt: "A blank calendar and hiking shoes beside a train ticket",
          caption: "Firm Itineraries & Official Schedules: 〜予定だ / 〜予定です",
        },
      },
      "mount-takao-hiking-plan": {
        0: {
          src: "/koza-scenes/l053-grammar-04.webp",
          alt: "Friends look at a trail map in a coffee shop",
          caption: "Mapping Out the Mount Takao Weekend Hike",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l053-takao-map.webp",
      alt: "Leo and Mika spreading out a Mount Takao hiking trail map over coffee at Kissaten Kohaku",
      caption: "From casual 'let's go!' (行こう) to 'thinking of going' (行こうと思う) and firm 予定.",
    },
  },
  "trying-prepping-regret": {
    sections: {
      "try-and-see-te-miru": {
        0: {
          src: "/koza-scenes/l054-grammar-01.webp",
          alt: "A young man tastes pasta in a kitchen",
          caption: "Try It and See What Happens: V(て-form) + みる",
        },
      },
      "prep-ahead-te-oku": {
        0: {
          src: "/koza-scenes/l054-grammar-02.webp",
          alt: "Ingredients and a laid table are ready for a dinner",
          caption: "Do It in Advance (Or Leave It As-Is): V(て-form) + おく (Spoken 〜とく)",
        },
      },
      "regret-completion-te-shimau": {
        0: {
          src: "/koza-scenes/l054-grammar-03.webp",
          alt: "A man looks at spilled sauce on a kitchen counter",
          caption: "Oops Moments & Clean Completion: V(て-form) + しまう (Spoken 〜ちゃう / 〜じゃう)",
        },
      },
      "first-apartment-dinner-party": {
        0: {
          src: "/koza-scenes/l054-grammar-04.webp",
          alt: "Friends enjoy a home-cooked dinner together",
          caption: "Leo's First Home-Cooked Dinner Party",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l054-charred-bread.webp",
      alt: "Leo holding a baking tray of comically charred garlic bread in his tiny kitchen while Mika laughs with chilled ramune bottles",
      caption: "Tasting (てみる), prepping drinks ahead (ておく), and accidentally burning the bread (ちゃう).",
    },
  },
  "transitive-intransitive-teapot": {
    sections: {
      "agency-wo-vs-ga": {
        0: {
          src: "/koza-scenes/l055-grammar-01.webp",
          alt: "A man slides a door shut beside a closed door",
          caption: "Blame vs. Innocent Observation: Transitive (を) vs. Intransitive (が)",
        },
      },
      "core-n4-pairs": {
        0: {
          src: "/koza-scenes/l055-grammar-02.webp",
          alt: "Open and closed windows and a lamp in a Japanese room",
          caption: "The Essential N4 Transitive / Intransitive Pairs (Plus Sound Clues!)",
        },
      },
      "intransitive-plus-te-iru": {
        0: {
          src: "/koza-scenes/l055-grammar-03.webp",
          alt: "A closed front door of a house",
          caption: "Describing Resulting States: Intransitive Verb + 〜ている",
        },
      },
      "teapot-mystery-at-kohaku": {
        0: {
          src: "/koza-scenes/l055-grammar-04.webp",
          alt: "Two people look at a broken teapot",
          caption: "Who Broke Kenji-san's Favorite Teapot?",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l055-broken-teapot.webp",
      alt: "Leo and Kenji-san staring in detective mode at a cracked ceramic teapot on the Kissaten Kohaku counter while Mochi sits innocently facing away",
      caption: "Who broke the teapot (割った) vs. the teapot broke (割れた) — transitive vs. intransitive.",
    },
  },
  "making-changes-and-mama": {
    sections: {
      "making-changes-ku-suru-ni-suru": {
        0: {
          src: "/koza-scenes/l056-grammar-01.webp",
          alt: "A bright room with open curtains",
          caption: "Deliberately Changing Something: い-Adj くする & な-Adj / N にする",
        },
      },
      "leaving-unchanged-mama": {
        0: {
          src: "/koza-scenes/l056-grammar-02.webp",
          alt: "A person sleeps on a sofa with the lights still on",
          caption: "Leaving a State Untouched: 〜まま ('While Still / Without Changing')",
        },
      },
      "soft-cause-te-de": {
        0: {
          src: "/koza-scenes/l056-grammar-03.webp",
          alt: "A young man smiles while talking with a friend",
          caption: "Soft Cause & Natural Reaction: 〜て / 〜で ('Because of / Upon Hearing')",
        },
      },
      "sofa-nap-morning-scene": {
        0: {
          src: "/koza-scenes/l056-grammar-04.webp",
          alt: "A young man wakes on a sofa with the lights still on",
          caption: "Waking Up With All the Lights On",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l056-lamp-left-on.webp",
      alt: "Leo waking up sleepily at his desk in morning sunlight with his desk lamp still switched on beside open textbooks",
      caption: "Leaving the light on (つけたまま) vs. tidying up deliberately (きれいにする).",
    },
  },
  "gradual-shifts-te-kuru-iku": {
    sections: {
      "you-ni-naru-gradual-change": {
        0: {
          src: "/koza-scenes/l057-grammar-01.webp",
          alt: "A young man jogs beside a river",
          caption: "Gradual Shifts & New Abilities: 〜ようになる",
        },
      },
      "you-ni-suru-conscious-effort": {
        0: {
          src: "/koza-scenes/l057-grammar-02.webp",
          alt: "Running shoes sit by an apartment door at sunrise",
          caption: "Conscious Effort & Good Habits: 〜ようにする / 〜ようにしている",
        },
      },
      "directional-time-te-kuru-te-iku": {
        0: {
          src: "/koza-scenes/l057-grammar-03.webp",
          alt: "Two trains travel near a station",
          caption: "Moving Through Space & Time: 〜てくる & 〜ていく",
        },
      },
      "inokashira-jogging-triumph": {
        0: {
          src: "/koza-scenes/l057-grammar-04.webp",
          alt: "Two friends jog together under cherry blossoms",
          caption: "One Month Later: Leo's Morning Jogging Triumph",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l057-morning-jog.webp",
      alt: "Leo jogging steadily along the sunlit tree-lined path around Inokashira Pond as morning mist lifts off the water",
      caption: "Coming to be able to (ようになる), making an effort (ようにする), and motion through time.",
    },
  },
  "decisions-koto-ni-suru-naru-n4": {
    sections: {
      "koto-ni-suru-personal-decision": {
        0: {
          src: "/koza-scenes/l058-grammar-01.webp",
          alt: "A young man looks at apartment listings on a screen",
          caption: "Decisions YOU Make: V(dictionary / ない) + ことにする",
        },
      },
      "koto-ni-naru-external-decision": {
        0: {
          src: "/koza-scenes/l058-grammar-02.webp",
          alt: "A tenant discusses a lease with a landlord",
          caption: "Decisions Made by Others, Rules & Fate: 〜ことになる / 〜ことになっている",
        },
      },
      "koto-ga-aru-occasionally": {
        0: {
          src: "/koza-scenes/l058-grammar-03.webp",
          alt: "A young man watches a train depart from a rainy station platform",
          caption: "Don't Blink! V(dictionary / ない) + ことがある ('There Are Times When...')",
        },
      },
      "lease-renewal-and-cafe-chat": {
        0: {
          src: "/koza-scenes/l058-grammar-04.webp",
          alt: "Two friends celebrate over tea beside a lease folder",
          caption: "Renewing the Lease & Celebrating Good News",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l058-lease-hanko.webp",
      alt: "Leo signing an apartment lease renewal at a Kichijōji real estate desk while an agent prepares a red hanko stamp and Mika smiles",
      caption: "Choices you made yourself (ことにした) vs. external rules and outcomes (ことになった).",
    },
  },
  "starting-continuing-finishing": {
    sections: {
      "hajimeru-vs-dasu": {
        0: {
          src: "/koza-scenes/l059-grammar-01.webp",
          alt: "Two friends walk beneath cherry blossoms as rain begins in the distance",
          caption: "Blossoms begin to open gradually, while rain can start suddenly.",
        },
      },
      "tsuzukeru-continuing": {
        0: {
          src: "/koza-scenes/l059-grammar-02.webp",
          alt: "Two friends walk under umbrellas through steady rain",
          caption: "Rain keeps falling as the friends continue walking.",
        },
      },
      "owaru-finishing-completely": {
        0: {
          src: "/koza-scenes/l059-grammar-03.webp",
          alt: "A young man relaxes beside a closed book and a coffee cup in a rainy cafe",
          caption: "A closed book marks the end of a reading session.",
        },
      },
      "sudden-storm-on-nakamichi": {
        0: {
          src: "/koza-scenes/l059-grammar-04.webp",
          alt: "Two friends read together in a coffee shop as rain falls outside",
          caption: "Inside Kohaku, Leo and Mika read while the rain continues.",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l059-rain-burst.webp",
      alt: "Leo hurrying under the Kissaten Kohaku awning as sudden rain starts, with his workbook tucked under his arm",
      caption:
        "A sudden cloudburst interrupts Leo's walk; once he reaches Kohaku, he starts studying and keeps going until the chapter is done.",
    },
  },
  "timing-tokoro-bakari-madeni": {
    sections: {
      "precision-tokoro": {
        0: {
          src: "/koza-scenes/l060-grammar-01.webp",
          alt: "A young man prepares to open a parcel",
          caption: "Split-Second Timing: 〜ところだ, 〜ているところだ & 〜たところだ",
        },
      },
      "feels-recent-ta-bakari": {
        0: {
          src: "/koza-scenes/l060-grammar-02.webp",
          alt: "New shoes beside an open shipping box",
          caption: "Feels Brand-New & Recent: 〜たばかり (vs. 〜たところ)",
        },
      },
      "deadlines-madeni-vs-made": {
        0: {
          src: "/koza-scenes/l060-grammar-03.webp",
          alt: "A clock and parcel beside a post office",
          caption: "Hard Deadlines (までに 'By') vs. Continuous Duration (まで 'Until')",
        },
      },
      "post-office-sprint-scene": {
        0: {
          src: "/koza-scenes/l060-grammar-04.webp",
          alt: "A man arrives at a post office with a parcel",
          caption: "Beating the 5:00 p.m. Post-Office Cutoff",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l060-post-office-deadline.webp",
      alt: "Leo reaching for his buzzing phone in the entryway, one shoelace half tied and a wrapped parcel ready by the door",
      caption:
        "At 4:42, Leo is about to leave and has just finished wrapping a package, with the post-office cutoff less than twenty minutes away.",
    },
  },
  "while-during-aida-okini": {
    sections: {
      "continuous-aida": {
        0: {
          src: "/koza-scenes/l061-grammar-01.webp",
          alt: "Countryside passes outside a train window",
          caption: "Throughout the Entire Span: 〜間 (あいだ)",
        },
      },
      "punctuated-aida-ni": {
        0: {
          src: "/koza-scenes/l061-grammar-02.webp",
          alt: "Passengers notice the sea through a train window",
          caption: "A One-Time Event Inside a Window: 〜間に (あいだに)",
        },
      },
      "intervals-oki-ni": {
        0: {
          src: "/koza-scenes/l061-grammar-03.webp",
          alt: "Evenly spaced lamps line a railway platform",
          caption: "Repeating at Regular Intervals: [Number + Counter] + おきに",
        },
      },
      "kamakura-train-ride-scene": {
        0: {
          src: "/koza-scenes/l061-grammar-04.webp",
          alt: "Two friends admire the sea during a train ride",
          caption: "Sunday Train Ride to Kamakura",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l061-train-intervals.webp",
      alt: "Leo dozes beside a train window while Mika reads, and his phone buzzes as the Kamakura-bound train passes the coast",
      caption:
        "Mika reads the whole time Leo sleeps (間), a message arrives during that span (間に), and the train runs at regular intervals (おきに).",
    },
  },
  "purpose-and-necessity": {
    sections: {
      "purpose-usefulness-noni": {
        0: {
          src: "/koza-scenes/l062-grammar-01.webp",
          alt: "A library card rests beside stacks of books",
          caption: "The Second Face of のに: Purpose & Usefulness (V辞書形 + のに)",
        },
      },
      "necessity-hitsuyou": {
        0: {
          src: "/koza-scenes/l062-grammar-02.webp",
          alt: "Identification and documents on a library counter",
          caption: "Saying What You Need: [Noun] が必要 & V(dictionary) + 必要がある",
        },
      },
      "formal-obligation-nakereba": {
        0: {
          src: "/koza-scenes/l062-grammar-03.webp",
          alt: "A young man studies documents at a library table",
          caption: "Formal & Standard Obligation: 〜なければいけない / 〜なければならない",
        },
      },
      "library-card-application-scene": {
        0: {
          src: "/koza-scenes/l062-grammar-04.webp",
          alt: "A visitor speaks with a librarian",
          caption: "Applying for Leo's First Japanese Library Card",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l062-library-necessity.webp",
      alt: "Leo presents his ID to a librarian at the bright Musashino library desk beside books and a travel-budget notebook",
      caption:
        "A library card is needed in order to borrow books (のに), alongside practical necessity (必要) and obligations (なければ).",
    },
  },
  "commands-nasai-and-na": {
    sections: {
      "firm-guidance-nasai": {
        0: {
          src: "/koza-scenes/l063-grammar-01.webp",
          alt: "A mentor guides a student at a desk",
          caption: "Firm, Caring Instruction: V(ます-stem) + なさい",
        },
      },
      "prohibitive-na": {
        0: {
          src: "/koza-scenes/l063-grammar-02.webp",
          alt: "A construction worker warns pedestrians near a barrier",
          caption: "Blunt 'DON'T!' & Urgent Danger Signs: V(dictionary) + な",
        },
      },
      "command-register-map": {
        0: {
          src: "/koza-scenes/l063-grammar-03.webp",
          alt: "A student talks with two people in a classroom",
          caption: "The Complete Japanese Request & Command Register Map",
        },
      },
      "practice-exam-and-walk-scene": {
        0: {
          src: "/koza-scenes/l063-grammar-04.webp",
          alt: "A young man walks past a fenced construction site",
          caption: "Practice Exam Morning & Construction-Zone Signs",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l063-exam-commands.webp",
      alt: "Leo works through a practice exam at a study meetup with a yellow construction warning visible outside",
      caption: "Exam directions use firm なさい; a construction warning uses blunt な.",
    },
  },
  "possibility-certainty-hazu": {
    sections: {
      "maybe-kamoshirenai": {
        0: {
          src: "/koza-scenes/l064-grammar-01.webp",
          alt: "A young man watches dark rain clouds",
          caption: "Cautious 'Maybe / Might': 〜かもしれない (Spoken 〜かも)",
        },
      },
      "logical-expectation-hazu-da": {
        0: {
          src: "/koza-scenes/l064-grammar-02.webp",
          alt: "Office colleagues look at a completed report",
          caption: "Logical Certainty ('It Should Be / Must Be'): 〜はずだ",
        },
      },
      "impossibility-hazu-ga-nai": {
        0: {
          src: "/koza-scenes/l064-grammar-03.webp",
          alt: "A surprised man looks at an empty office desk",
          caption: "Logical Impossibility ('There's No Way!'): 〜はずがない",
        },
      },
      "waiting-for-buchos-email": {
        0: {
          src: "/koza-scenes/l064-grammar-04.webp",
          alt: "An employee waits for a manager reviewing a presentation",
          caption: "Waiting for Buchō Takahashi's Slide Feedback",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l064-office-inbox.webp",
      alt: "Leo anxiously checks his laptop inbox while a coworker reassures him and his manager meets in the background",
      caption: "From maybe (かもしれない) through logical expectation (はず) to confident prediction (きっと).",
    },
  },
  "two-faces-of-souda": {
    sections: {
      "visual-appearance-souda": {
        0: {
          src: "/koza-scenes/l065-grammar-01.webp",
          alt: "A young man holds an umbrella under storm clouds",
          caption: "Face 1: Visual Appearance & About to Happen — Stem + そうだ",
        },
      },
      "yosasou-and-nasasou": {
        0: {
          src: "/koza-scenes/l065-grammar-02.webp",
          alt: "Fresh bread and a nearly empty basket in a bakery",
          caption: "The Two Famous Visual Traps: いい → よさそう & ない → なさそう",
        },
      },
      "hearsay-souda": {
        0: {
          src: "/koza-scenes/l065-grammar-03.webp",
          alt: "Two friends talk over coffee",
          caption: "Face 2: Hearsay ('I Heard That...') — Plain Form + そうだ",
        },
      },
      "new-bakery-morning-scene": {
        0: {
          src: "/koza-scenes/l065-grammar-04.webp",
          alt: "Two friends choose pastries at a bakery",
          caption: "Testing Both Faces of そうだ at the New Kichijōji Bakery",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l065-melon-pan-soudah.webp",
      alt: "Leo points at a golden melon-pan in a bakery display while Mika shares a friendly recommendation",
      caption: "It looks delicious (そう) versus I heard it is delicious (そうだ): watch the い.",
    },
  },
  "seems-like-youda-mitai-rashii": {
    sections: {
      "deduction-youda-and-mitai": {
        0: {
          src: "/koza-scenes/l066-grammar-01.webp",
          alt: "A woman notices wet umbrellas by a cafe entrance",
          caption: "Direct-Evidence Deduction & Similes: ようだ vs. Spoken みたいだ",
        },
      },
      "external-hearsay-and-typicality-rashii": {
        0: {
          src: "/koza-scenes/l066-grammar-02.webp",
          alt: "A woman listens to a friend while clouds gather outside",
          caption: "External Info ('Apparently') & Typicality ('So Like X'): らしい",
        },
      },
      "grand-comparison-sou-you-rashii": {
        0: {
          src: "/koza-scenes/l066-grammar-03.webp",
          alt: "A woman looks out at a rain-soaked street",
          caption: "The Grand Showdown: そうだ vs. ようだ / みたいだ vs. らしい",
        },
      },
      "typhoon-alert-at-kohaku": {
        0: {
          src: "/koza-scenes/l066-grammar-04.webp",
          alt: "Two friends talk beside wet umbrellas in a cafe",
          caption: "Wet Umbrellas & Typhoon Alerts at Kissaten Kohaku",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l066-rain-report-evidence.webp",
      alt: "Leo watches pedestrians fold wet umbrellas while Kenji-san points to a typhoon map on the cafe television",
      caption: "Evidence you see suggests ようだ or みたいだ; news you hear suggests らしい.",
    },
  },
  "senses-noticing-and-garu": {
    sections: {
      "sensory-ga-suru": {
        0: {
          src: "/koza-scenes/l067-grammar-01.webp",
          alt: "Fresh coffee and roasted beans in a cafe",
          caption: "Reporting Smells, Sounds, Tastes & Feelings: [Sense Noun] + がする",
        },
      },
      "looks-like-ni-mieru-and-notice": {
        0: {
          src: "/koza-scenes/l067-grammar-02.webp",
          alt: "A young man notices a clock on a cafe wall",
          caption: "Visual Impressions (〜に見える) & Realizations (〜に気がつく)",
        },
      },
      "third-person-garu-and-gari": {
        0: {
          src: "/koza-scenes/l067-grammar-03.webp",
          alt: "A woman bundled in a scarf stands among friends",
          caption: "Reading Others' Feelings (〜がる) & Personality Traits (〜がり)",
        },
      },
      "coffee-aroma-and-chilly-morning": {
        0: {
          src: "/koza-scenes/l067-grammar-04.webp",
          alt: "A cafe owner serves coffee to two visitors",
          caption: "Freshly Roasted Beans & One Very Cold-Sensitive Visitor",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l067-sensory-coffee.webp",
      alt: "Leo notices his untied shoelace outside Kissaten Kohaku while Sam shivers nearby and Mochi watches from the cafe window",
      caption:
        "The smell of fresh coffee, a twitching tail, and one loose shoelace: Leo notices details before breakfast.",
    },
  },
  "stacking-reasons-shi-toka": {
    sections: {
      "stacking-reasons-shi-and-soreni": {
        0: {
          src: "/koza-scenes/l068-grammar-01.webp",
          alt: "A cozy cafe filled with books and pastries",
          caption: "Stacking Multiple Reasons Smoothly: 〜し & それに ('And Besides!')",
        },
      },
      "casual-examples-toka-nado-matawa": {
        0: {
          src: "/koza-scenes/l068-grammar-02.webp",
          alt: "A bookshop display of illustrated books and gifts",
          caption: "Casual Examples (〜とか〜とか / 〜など) & Formal 'Or' (または)",
        },
      },
      "casual-suggestion-demo": {
        0: {
          src: "/koza-scenes/l068-grammar-03.webp",
          alt: "Two friends talk over coffee",
          caption: "Tokyo's Friendliest Invitation Word: [Noun] + でも ('...Or Something?')",
        },
      },
      "persuading-mika-bookshop": {
        0: {
          src: "/koza-scenes/l068-grammar-04.webp",
          alt: "Two friends browse books in a cafe bookshop",
          caption: "Convincing Mika to Visit the New Bookshop-Café",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l068-bookshop-cafe.webp",
      alt: "Leo enthusiastically inviting Mika to a new second-hand bookshop cafe on a Kichijōji shopping street",
      caption: "A persuasive afternoon pitch: the bookshop cafe is close, quiet, and serves great coffee.",
    },
  },
  "limits-and-nuanced-adverbs": {
    sections: {
      "nothing-but-bakari-and-dakede": {
        0: {
          src: "/koza-scenes/l069-grammar-01.webp",
          alt: "Many bowls of ramen on a table",
          caption: "Nothing But (ばかり) vs. Just By Doing (だけで)",
        },
      },
      "surprising-quantity-mo": {
        0: {
          src: "/koza-scenes/l069-grammar-02.webp",
          alt: "A surprised customer sees a large basket of oranges",
          caption: "Wow, That Many?! Emphatic [Number + Counter] + も",
        },
      },
      "nakanaka-and-sonnani": {
        0: {
          src: "/koza-scenes/l069-grammar-03.webp",
          alt: "A young man waits at a rainy bus stop",
          caption: "Just Won't Happen (なかなか〜ない) & Not THAT Much (そんなに〜ない)",
        },
      },
      "bus-stop-confession-scene": {
        0: {
          src: "/koza-scenes/l069-grammar-04.webp",
          alt: "Two friends talk while waiting at a bus stop",
          caption: "Waiting for the Bus & Confessing an All-Ramen Week",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l069-ramen-bus-stop.webp",
      alt: "Leo checking his watch at a Kichijōji bus stop with an empty ramen bowl and takeaway bag beside him",
      caption: "Nothing but ramen and a bus that refuses to come: a long wait in Kichijōji.",
    },
  },
  "expressive-adverbs-yatto-sasuga": {
    sections: {
      "relief-yatto-and-sudden-kyuuni": {
        0: {
          src: "/koza-scenes/l070-grammar-01.webp",
          alt: "A student relaxes after studying while rain falls outside",
          caption: "Relief After Effort (やっと) & Sudden Shifts (急に)",
        },
      },
      "praise-sasuga-and-enthusiasm-zehi": {
        0: {
          src: "/koza-scenes/l070-grammar-02.webp",
          alt: "Two friends share an enthusiastic conversation over coffee",
          caption: "Genuine Praise (さすが!) & Warm Enthusiasm (ぜひ!)",
        },
      },
      "four-adverbs-nuance-check": {
        0: {
          src: "/koza-scenes/l070-grammar-03.webp",
          alt: "Friends laugh together in a cafe",
          caption: "Why These Four Adverbs Transform Your Japanese Instantly",
        },
      },
      "celebrating-mock-exam-scene": {
        0: {
          src: "/koza-scenes/l070-grammar-04.webp",
          alt: "Two friends celebrate with a cake",
          caption: "Celebrating Leo's N4 Mock Exam Pass at Kohaku",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l070-passed-exam.webp",
      alt: "Leo and Mika celebrate his passed practice exam inside Kissaten Kohaku as sunshine breaks through the window",
      caption: "At last: a passed practice exam, a sudden patch of sunshine, and coffee worthy of Kenji-san.",
    },
  },
  "passive-voice-n4": {
    sections: {
      "passive-conjugation": {
        0: {
          src: "/koza-scenes/l071-grammar-01.webp",
          alt: "A bicycle beside a repaired fence and workshop",
          caption: "Building the Passive Form (受身形) Across All Three Verb Groups",
        },
      },
      "suffering-passive": {
        0: {
          src: "/koza-scenes/l071-grammar-02.webp",
          alt: "A young man is caught in a rainstorm on a crowded street",
          caption: "Japan's Famous 'Suffering Passive': 雨に降られた & 足を踏まれた",
        },
      },
      "passive-for-created-works": {
        0: {
          src: "/koza-scenes/l071-grammar-03.webp",
          alt: "A stately building beside an architect's portrait",
          caption: "Bonus N4 Detail: Using によって for Famous Creators & Inventors",
        },
      },
      "chuo-line-rain-story": {
        0: {
          src: "/koza-scenes/l071-grammar-04.webp",
          alt: "A young man rides a crowded commuter train",
          caption: "Surviving the Rush-Hour Chūō Line & Cloudburst",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l071-rain-passive.webp",
      alt: "Leo steps off a crowded train into a sudden downpour and checks his soaked sneaker on the station platform",
      caption:
        "Someone stepped on his shoe (踏まれた), then he got rained on (降られた): passive voice from Leo's unlucky perspective.",
    },
  },
  "causative-and-causative-passive-n4": {
    sections: {
      "causative-conjugation": {
        0: {
          src: "/koza-scenes/l072-grammar-01.webp",
          alt: "A supervisor speaks to a colleague preparing vegetables",
          caption: "Make vs. Let: Building the Causative Form (させる / せる)",
        },
      },
      "polite-permission-sasete-kudasai": {
        0: {
          src: "/koza-scenes/l072-grammar-02.webp",
          alt: "A young man offers to help colleagues outdoors",
          caption: "Polite & Proactive Permission: 〜させてください / 〜させていただけませんか",
        },
      },
      "causative-passive-saserareru": {
        0: {
          src: "/koza-scenes/l072-grammar-03.webp",
          alt: "A young man tends a barbecue under a supervisor's watch",
          caption: "Being Made to Do Something: Causative-Passive (させられる / される)",
        },
      },
      "office-summer-bbq-scene": {
        0: {
          src: "/koza-scenes/l072-grammar-04.webp",
          alt: "Colleagues share an outdoor barbecue",
          caption: "Surviving the Office Summer Barbecue",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l072-bbq-causative.webp",
      alt: "Leo hauls a heavy charcoal bag up a grassy slope while coworkers set up a riverside summer barbecue",
      caption: "Leo volunteers to help (させてください), then gets made to carry the charcoal (させられる).",
    },
  },
  "first-steps-honorific-keigo": {
    sections: {
      "golden-rule-of-keigo": {
        0: {
          src: "/koza-scenes/l073-grammar-01.webp",
          alt: "An employee respectfully welcomes an older visitor",
          caption: "The Golden Rule of Honorific Keigo: Elevate OTHERS, Never Yourself!",
        },
      },
      "productive-o-ni-naru": {
        0: {
          src: "/koza-scenes/l073-grammar-02.webp",
          alt: "A receptionist welcomes a visitor into a meeting room",
          caption: "The Universal Honorific Formula: お + V(ます-stem) + になる",
        },
      },
      "honorific-request-o-kudasai": {
        0: {
          src: "/koza-scenes/l073-grammar-03.webp",
          alt: "A receptionist invites a guest to sit",
          caption: "Polite Invitations & Announcements: お + V(ます-stem) + ください",
        },
      },
      "welcoming-kyoto-client-scene": {
        0: {
          src: "/koza-scenes/l073-grammar-04.webp",
          alt: "Office colleagues welcome an important guest",
          caption: "Welcoming an Important Guest From Kyoto",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l073-honorific-client.webp",
      alt: "Leo and his silver-haired manager bow as they welcome an important client into a bright office lobby",
      caption: "Honorific verbs and お〜になる / お〜ください help Leo welcome a client respectfully.",
    },
  },
  "first-steps-humble-keigo": {
    sections: {
      "gozaimasu-and-de-gozaimasu": {
        0: {
          src: "/koza-scenes/l074-grammar-01.webp",
          alt: "Tea and sweets are arranged at a traditional inn",
          caption: "Ultra-Polite Existence & Copula: ございます & でございます",
        },
      },
      "humble-itashimasu": {
        0: {
          src: "/koza-scenes/l074-grammar-02.webp",
          alt: "An inn employee bows to an arriving guest",
          caption: "Humble 'To Do' (謙譲語): いたします (Lowering Your Own Actions)",
        },
      },
      "n4-keigo-mirror-table": {
        0: {
          src: "/koza-scenes/l074-grammar-03.webp",
          alt: "Inn staff speak with a guest in a traditional lobby",
          caption: "Your Complete N4 Keigo Mirror (Honorific vs. Humble vs. Polite)",
        },
      },
      "kyoto-ryokan-n4-finale": {
        0: {
          src: "/koza-scenes/l074-grammar-04.webp",
          alt: "Two friends arrive at a Kyoto inn",
          caption: "Checking Into a Kyoto Ryokan — And Graduating JLPT N4!",
        },
      },
    },
    hero: {
      src: "/koza-scenes/l074-ryokan-humble-keigo.webp",
      alt: "Leo bows to a welcoming innkeeper at a wooden Kyoto ryokan desk while Mika smiles nearby",
      caption: "The innkeeper uses ございます; Leo introduces himself humbly with いたします.",
    },
  },
  "speaking-of-and-defining-n3": {
    hero: {
      src: "/koza-scenes/l075-autumn-sweets.webp",
      alt: "Leo and Mika chat over coffee as Kenji presents roasted sweet potatoes beside chestnut desserts",
      caption: "Speaking of autumn (秋と言えば), Kenji introduces seasonal treats at Kissaten Kohaku.",
    },
  },
  "summarizing-tsumari-sunawachi": {
    hero: {
      src: "/koza-scenes/l076-meeting-recap.webp",
      alt: "Leo explains his meeting notes to Mika over coffee at a cafe booth",
      caption: "Leo tries to turn a long, tangled meeting into a clear summary for Mika.",
    },
  },
  "should-and-regret-beki-baii": {
    hero: {
      src: "/koza-scenes/l077-baseball-jacket.webp",
      alt: "Leo shivers in a short-sleeved shirt beside a friend at an evening baseball game",
      caption: "A chilly evening at the ballpark leaves Leo wishing he had brought a jacket.",
    },
  },
  "wishes-and-effort-toii-youtosuru": {
    hero: {
      src: "/koza-scenes/l078-mochi-vet-carrier.webp",
      alt: "Leo and Kenji try to coax a reluctant Mochi into a pet carrier",
      caption: "Leo and Kenji try to get Mochi into the carrier, but Mochi refuses to move.",
    },
  },
  "rules-and-prerequisites-n3": {
    hero: {
      src: "/koza-scenes/l079-sento-rules.webp",
      alt: "Leo and Kenji read bathhouse rules while holding towels at a sento entrance",
      caption: "At the sento, Leo learns the posted rules and what to do before entering the bath.",
    },
  },
  "no-choice-no-point-n3": {
    hero: {
      src: "/koza-scenes/l080-last-train.webp",
      alt: "Leo watches a departing train's red lights from a quiet station platform at night",
      caption: "After missing the last train, Leo faces an unwelcome choice: walk.",
    },
  },
  "it-doesnt-matter-and-tesumu": {
    hero: {
      src: "/koza-scenes/l081-spilled-coffee.webp",
      alt: "Leo wipes a coffee spill off a cafe menu as Kenji reassures him",
      caption: "A few drops of coffee on the menu lead to an apology and a relieved smile.",
    },
  },
  "without-doing-zuni-irarenai": {
    hero: {
      src: "/koza-scenes/l082-taiyaki-temptation.webp",
      alt: "Leo reaches for a freshly baked taiyaki at a street stand while Mika watches",
      caption: "Leo is so hungry he cannot walk past the taiyaki stand without stopping.",
    },
  },
  "expectations-logic-wake-hazu": {
    hero: {
      src: "/koza-scenes/l083-crowded-cafe.webp",
      alt: "Leo looks surprised by a crowded cafe as Kenji gestures toward the customers",
      caption: "A surprisingly busy Tuesday at Kohaku gives Leo a reason to say no wonder (わけだ).",
    },
  },
  "not-necessarily-and-limits-n3": {
    hero: {
      src: "/koza-scenes/l084-umbrella-comparison.webp",
      alt: "Leo and Mika examine two different umbrellas at a department store",
      caption: "An expensive umbrella is not necessarily a sturdy one (とは限らない).",
    },
  },
  "never-rarely-and-masaka": {
    hero: {
      src: "/koza-scenes/l085-office-rumor.webp",
      alt: "Leo and his coworkers react in surprise to a phone at their office lunch table",
      caption: "An unexpected rumor about Kohaku prompts a startled まさか.",
    },
  },
  "certainty-and-gut-feelings-n3": {
    hero: {
      src: "/koza-scenes/l086-locked-cafe.webp",
      alt: "Leo and Mika investigate a locked cafe door on a sunny morning",
      caption: "Why is Kohaku locked? Leo weighs a firm conclusion against a quiet hunch.",
    },
  },
  "cause-okage-sei-kotokara": {
    hero: {
      src: "/koza-scenes/l087-presentation-notes.webp",
      alt: "Leo holds presentation notes in a meeting room as his colleagues applaud",
      caption: "A broken alarm nearly made Leo late, but Mika's notes helped him deliver his presentation.",
    },
  },
  "purpose-tame-youni-niwa": {
    hero: {
      src: "/koza-scenes/l088-bookshop-study.webp",
      alt: "Leo browses a book in a warm neighborhood bookstore while Mika stands nearby",
      caption: "Leo studies Japanese to read novels and saves money to travel.",
    },
  },
  "so-much-that-amari-kekka": {
    hero: {
      src: "/koza-scenes/l089-nervous-toast.webp",
      alt: "Leo nervously raises a glass and holds a note card while friends listen at an izakaya",
      caption: "Leo is so nervous about his toast that he forgets his joke, but the evening ends in laughter.",
    },
  },
  "timing-uchini-saichuu-tochuu": {
    hero: {
      src: "/koza-scenes/l090-morning-toast.webp",
      alt: "Leo holds a slice of toast and reaches for a phone in his sunlit kitchen",
      caption: "Eat the toast while it is still warm (冷めないうちに), before heading out.",
    },
  },
  "instant-totan-tehajimete": {
    hero: {
      src: "/koza-scenes/l091-sudden-shower.webp",
      alt: "Leo holds folded umbrella and a bag of bread as sudden rain falls outside a shopping arcade",
      caption: "A spring shower begins the instant Leo closes his umbrella.",
    },
  },
  "frequency-tabi-goto-tsuide": {
    hero: {
      src: "/koza-scenes/l092-errands-letter.webp",
      alt: "Leo posts a letter on a neighborhood street with a tote bag over his shoulder",
      caption: "Leo drops off a letter on his way to the grocery store (ついでに).",
    },
  },
  "proportion-ba-hodo-tsurete": {
    hero: {
      src: "/koza-scenes/l093-rooftop-stairs.webp",
      alt: "Leo and Mika climb rooftop stairs above the city at sunset",
      caption: "The more Leo practices Japanese, the more enjoyable it becomes.",
    },
  },
  "hypotheticals-toshitara-saeba": {
    hero: {
      src: "/koza-scenes/l094-coffee-travel-dreams.webp",
      alt: "Leo and Mika imagine places to visit while looking at a map over siphon coffee",
      caption: "What if they could travel anywhere in Japan? A cafe game opens up possibilities.",
    },
  },
  "no-matter-what-temo-tatte": {
    hero: {
      src: "/koza-scenes/l095-missing-pass.webp",
      alt: "Leo searches the pockets of jackets in his apartment entryway before work",
      caption: "No matter how early Leo gets up, his commuter pass seems to disappear.",
    },
  },
  "contrast-warini-kuseni-nishitewa": {
    hero: {
      src: "/koza-scenes/l096-curry-counter.webp",
      alt: "Leo and Mika delight in bowls of curry at a small restaurant counter",
      caption: "The curry tastes surprisingly good for its modest price (安い割に).",
    },
  },
  "contrast-tokoroga-toittemo": {
    hero: {
      src: "/koza-scenes/l097-ramen-feast.webp",
      alt: "Leo presents a pot of ramen to an amused Mika in his apartment kitchen",
      caption: "Leo says he can cook, although his grand feast is mostly boiled ramen.",
    },
  },
  "alternatives-kawarini-mushiro": {
    hero: {
      src: "/koza-scenes/l098-covering-shift.webp",
      alt: "Leo helps a coworker with papers at an office desk while she holds a lunch bag",
      caption: "Leo covers for a teammate and receives lunch in exchange.",
    },
  },
  "escalation-dakedenaku-mochiron": {
    hero: {
      src: "/koza-scenes/l099-cafe-tour.webp",
      alt: "Leo welcomes a visitor into the cafe, where coffee and toast wait and a fluffy cat appears at the door",
      caption: "Great coffee, thick toast, and a feline greeting: Leo gives a visitor the Kohaku tour.",
    },
  },
  "extent-hodo-kurai-kurabete": {
    hero: {
      src: "/koza-scenes/l100-curry-laughter.webp",
      alt: "Leo and Mika laugh together over bowls of homemade curry",
      caption: "They laugh so hard their stomachs hurt while comparing their favorite curry.",
    },
  },
  "scope-koso-kiri-seizei": {
    hero: {
      src: "/koza-scenes/l101-books-and-budget.webp",
      alt: "Leo and Kenji sort books while Mika plans a trip budget at a cafe table",
      caption: "Books, an overdue loan, and a weekend budget bring limits and emphasis into focus.",
    },
  },
  "framing-nitsuite-nitotte-taishite": {
    hero: {
      src: "/koza-scenes/l102-remote-work.webp",
      alt: "Leo considers notes beside a laptop while coworkers discuss a presentation in a meeting room",
      caption: "Leo prepares a presentation about remote work from the perspective of new hires.",
    },
  },
  "sources-niyoruto-niyotte-tsujite": {
    hero: {
      src: "/koza-scenes/l103-coffee-magazine.webp",
      alt: "Leo reads a coffee magazine while Kenji points to a map at the cafe table",
      caption: "An article and its survey trace coffee culture through different regions and cafes.",
    },
  },
  "focus-chuushin-hajime-betsu": {
    hero: {
      src: "/koza-scenes/l104-kichijoji-guide.webp",
      alt: "Leo and Mika sketch a colorful neighborhood map at a cafe table",
      caption: "A guide centered on Kichijoji begins with Inokashira Park and its cafes.",
    },
  },
  "manner-toorini-komete-furi": {
    hero: {
      src: "/koza-scenes/l105-origami-workshop.webp",
      alt: "Leo and Mika fold paper cranes beside an origami diagram at a workshop",
      caption: "Leo folds a paper crane just as shown in the diagram (図のとおりに).",
    },
  },
  "tendencies-darake-gachi-ppoi": {
    hero: {
      src: "/koza-scenes/l106-muddy-hike.webp",
      alt: "Leo sneezes into a tissue while returning from a muddy hike with Mika",
      caption: "After a rainy hike, Leo is covered in mud and feels a little under the weather.",
    },
  },
  "suitability-muke-muki-ppanashi": {
    hero: {
      src: "/koza-scenes/l107-bookstore-choice.webp",
      alt: "Leo and Mika compare books at a bookstore shelf",
      caption: "Leo looks for a textbook designed for beginners (初心者向け).",
    },
  },
  "compound-verbs-part-1": {
    hero: {
      src: "/koza-scenes/l108-jumbo-ramen.webp",
      alt: "Leo tackles a huge ramen bowl as Mika and the cook look on",
      caption: "Leo attempts to finish every last bite of a jumbo ramen bowl (食べ切る).",
    },
  },
  "compound-verbs-part-2": {
    hero: {
      src: "/koza-scenes/l109-rainy-novel.webp",
      alt: "Leo pauses over an open novel by a rain-streaked cafe window",
      caption: "A half-read mystery novel (読みかけの本) leaves Leo deep in thought (考え込む).",
    },
  },
  "intent-wazato-wazawaza-tsui": {
    hero: {
      src: "/koza-scenes/l110-mochi-pen.webp",
      alt: "Mochi pushes a pen off the cafe counter as Leo watches and Kenji offers a muffin",
      caption: "Did Mochi push that pen on purpose (わざと), or was it an accident?",
    },
  },
  "spoken-nuance-tamono-kke": {
    hero: {
      src: "/koza-scenes/l111-photo-album.webp",
      alt: "Kenji shares an old photo album with Leo and Mika over coffee",
      caption: "Kenji reminisces about the Kichijoji he used to know (よく行ったものだ).",
    },
  },
  "vagueness-nanka-ittai-nakanaka": {
    hero: {
      src: "/koza-scenes/l112-n3-celebration.webp",
      alt: "Leo smiles modestly as Mika and Kenji celebrate with coffee and cake",
      caption: "A modest response to a compliment closes Leo's N3 celebration at Kohaku.",
    },
  },
  "surviving-conference-room-keigo": {
    hero: {
      src: "/koza-scenes/l113-conference-rehearsal.webp",
      alt: "Leo bows beside his manager in a conference room",
      caption: "Leo rehearses for a client presentation and learns the elevator model of keigo.",
    },
  },
  "respectful-humble-baito-keigo": {
    hero: {
      src: "/koza-scenes/l114-keigo-coffee.webp",
      alt: "Leo serves coffee to Mika during a polite speech practice",
      caption: "Leo practices serving a client without accidentally elevating the coffee.",
    },
  },
  "cushion-words-business-emails": {
    hero: {
      src: "/koza-scenes/l115-client-email.webp",
      alt: "Leo and Mika work on an email together at a laptop",
      caption: "Mika helps Leo soften a client email with a diplomatic cushion.",
    },
  },
  "classic-negatives-zaru-o-enai": {
    hero: {
      src: "/koza-scenes/l116-elevator-notice.webp",
      alt: "Leo reads an elevator repair notice beside a staircase",
      caption: "A building notice leaves Leo with no choice but to take the stairs.",
    },
  },
  "will-not-and-cannot-afford-n2": {
    hero: {
      src: "/koza-scenes/l117-taxi-or-walk.webp",
      alt: "Leo considers a taxi on a rainy city street at night",
      caption: "After a long night, Leo weighs taking a taxi against walking home.",
    },
  },
  "cant-help-it-naranai-tamaranai": {
    hero: {
      src: "/koza-scenes/l118-exam-results.webp",
      alt: "Leo checks a laptop while Mika watches eagerly over coffee",
      caption: "Leo can hardly contain his curiosity while checking his exam results.",
    },
  },
  "getting-by-without-n2": {
    hero: {
      src: "/koza-scenes/l119-printer-jam.webp",
      alt: "Leo pulls a sheet of paper from a jammed office printer",
      caption: "Leo clears the printer jam without having to call IT.",
    },
  },
  "possible-impossible-eru-kkonai": {
    hero: {
      src: "/koza-scenes/l120-train-delay.webp",
      alt: "Mika shows Leo a train delay on her phone at a cafe",
      caption: "Leo and Mika debate whether a train delay is possible in clear weather.",
    },
  },
  "strong-negatives-mattaku-rokuni": {
    hero: {
      src: "/koza-scenes/l121-flat-pack-shelf.webp",
      alt: "Leo puzzles over a half-assembled shelf while Mika holds the instructions",
      caption: "Leo struggles with flat-pack furniture after barely reading the manual.",
    },
  },
  "merely-and-far-from-dokoroka": {
    hero: {
      src: "/koza-scenes/l122-office-deadlines.webp",
      alt: "Leo chats with coworkers near an office desk piled with papers",
      caption: "Buried in deadlines, Leo is far from being able to take a vacation.",
    },
  },
  "mono-family-part-1": {
    hero: {
      src: "/koza-scenes/l123-late-night-wisdom.webp",
      alt: "Kenji shares a conversation with Leo over siphon coffee at night",
      caption: "Late-night coffee at Kohaku brings out Kenji's old-school wisdom.",
    },
  },
  "mono-family-part-2": {
    hero: {
      src: "/koza-scenes/l124-spicy-ramen.webp",
      alt: "A flushed Leo reaches for water after spicy ramen while Mika watches",
      caption: "Leo swears he will never eat that fiery ramen again.",
    },
  },
  "koto-family-n2": {
    hero: {
      src: "/koza-scenes/l125-window-seat.webp",
      alt: "Mika smiles at Leo from a sunny cafe window table",
      caption: "As expected of Mika, she arrives early and saves Leo a window seat.",
    },
  },
  "certainty-and-natural-touzen": {
    hero: {
      src: "/koza-scenes/l126-dead-phone.webp",
      alt: "Leo checks his dead phone at a station while Mika looks on",
      caption: "Leo forgot to charge his phone, so its empty battery is no surprise.",
    },
  },
  "judging-from-kara-miruto": {
    hero: {
      src: "/koza-scenes/l127-bakery-queue.webp",
      alt: "Leo and Mika see a long queue outside a croissant bakery",
      caption: "Judging from the queue and the smell, the new bakery is a hit.",
    },
  },
  "perspective-nishitara-jou": {
    hero: {
      src: "/koza-scenes/l128-remote-work-policy.webp",
      alt: "Leo and colleagues discuss a remote-work policy around a conference table",
      caption: "Leo considers a company policy from a newcomer's perspective.",
    },
  },
  "apparently-and-fear-osore": {
    hero: {
      src: "/koza-scenes/l129-typhoon-forecast.webp",
      alt: "Leo and Mochi watch stormy weather from a cafe window",
      caption: "A typhoon forecast and Mochi's watchful gaze hint at the coming storm.",
    },
  },
  "precisely-because-dakeni": {
    hero: {
      src: "/koza-scenes/l130-anniversary-coffee.webp",
      alt: "Kenji pours coffee for Leo at the cafe counter",
      caption: "Kenji's carefully prepared specialty blend reflects decades of experience.",
    },
  },
  "worth-it-kai-sekkaku-semete": {
    hero: {
      src: "/koza-scenes/l131-takao-sunrise.webp",
      alt: "Leo and Mika watch the sunrise above misty mountains",
      caption: "A brief sunrise makes the misty climb up Mount Takao worthwhile.",
    },
  },
  "now-that-ijouwa-karaniwa": {
    hero: {
      src: "/koza-scenes/l132-half-marathon.webp",
      alt: "Leo and Mika examine a running event flyer on a park bench",
      caption: "Signing up for a half-marathon means committing to finish.",
    },
  },
  "unless-and-bad-if-n2": {
    hero: {
      src: "/koza-scenes/l133-late-night-debugging.webp",
      alt: "Leo and a colleague work on a computer late at night",
      caption: "A stubborn bug keeps Leo debugging late into the night.",
    },
  },
  "whether-or-nishiro-toshitemo": {
    hero: {
      src: "/koza-scenes/l134-picnic-backup.webp",
      alt: "Leo and Mika check a rainy forecast while planning a picnic",
      caption: "Whether the weather cooperates or not, the picnic has a backup plan.",
    },
  },
  "regardless-and-excluding-n2": {
    hero: {
      src: "/koza-scenes/l135-art-contest.webp",
      alt: "Leo and Mika look at a colorful art contest flyer",
      caption: "A community art contest welcomes entries regardless of age or experience.",
    },
  },
  "kagiru-family-n2": {
    hero: {
      src: "/koza-scenes/l136-forgotten-umbrella.webp",
      alt: "A damp Leo shelters from rain under a shop awning",
      caption: "Of all days, it rains on the day Leo forgets his umbrella.",
    },
  },
  "just-because-and-tedemo": {
    hero: {
      src: "/koza-scenes/l137-figurine-or-dinner.webp",
      alt: "Leo holds a collectible figurine while discussing dinner with Mika",
      caption: "A coveted figurine sparks a debate about sacrificing dinner to buy it.",
    },
  },
  "on-the-other-hand-hanmen": {
    hero: {
      src: "/koza-scenes/l138-apartment-listings.webp",
      alt: "Leo and Mika compare apartment listings near a train station",
      caption: "A station-side apartment is convenient, but the trains can be noisy.",
    },
  },
  "not-only-formal-bakari-ka": {
    hero: {
      src: "/koza-scenes/l139-cafe-review.webp",
      alt: "Leo considers a cafe review on his phone while talking with Mika",
      caption: "Leo considers how to describe Kohaku's appeal to locals and visitors alike.",
    },
  },
  "moreover-and-on-top-of-that": {
    hero: {
      src: "/koza-scenes/l140-mismatched-shoes.webp",
      alt: "Leo notices his mismatched shoes in a busy train station",
      caption: "After a chaotic morning, Leo discovers he is wearing two different shoes.",
    },
  },
  "formal-framing-n2": {
    hero: {
      src: "/koza-scenes/l141-park-redevelopment.webp",
      alt: "Leo and Mika discuss a park redevelopment plan with neighborhood residents",
      caption: "Residents discuss plans for their neighborhood park and the feedback behind them.",
    },
  },
  "depending-on-oujite-shidai": {
    hero: {
      src: "/koza-scenes/l142-seasonal-roast.webp",
      alt: "Kenji shows Leo roasted coffee beans at the cafe",
      caption: "Kenji adjusts his coffee roast to suit the season and his regulars.",
    },
  },
  "occasion-and-span-saishite": {
    hero: {
      src: "/koza-scenes/l143-festival-invitation.webp",
      alt: "Mika shows Leo an autumn festival flyer on a lantern-lined street",
      caption: "A formal invitation announces a festival spanning three days.",
    },
  },
  "turning-points-kikkake-ageku": {
    hero: {
      src: "/koza-scenes/l144-neighborhood-memories.webp",
      alt: "Leo and Mochi look out at a sunlit neighborhood street",
      caption: "Adopting Mochi became a turning point in Leo's love for the neighborhood.",
    },
  },
  "cause-bakarini-seika-nitsuki": {
    hero: {
      src: "/koza-scenes/l145-missed-flight.webp",
      alt: "Leo looks worried at an airport counter as a plane takes off",
      caption: "A forgotten stamp is all it takes for Leo to miss a flight.",
    },
  },
  "trends-tomonatte-tsutsuaru": {
    hero: {
      src: "/koza-scenes/l146-changing-kichijoji.webp",
      alt: "Leo and Mika walk past an old shop and new construction",
      caption: "Leo observes how Kichijoji is gradually changing.",
    },
  },
  "no-sooner-than-n2": {
    hero: {
      src: "/koza-scenes/l147-station-cloudburst.webp",
      alt: "Leo shelters near a station entrance during heavy rain",
      caption: "No sooner does Leo leave the station than a sudden shower hits.",
    },
  },
  "timing-tokorodatta-teirai": {
    hero: {
      src: "/koza-scenes/l148-coffee-tray.webp",
      alt: "Leo steadies a tray of coffee cups while Mika reaches to help",
      caption: "Leo nearly drops a tray of coffee cups at the cafe.",
    },
  },
  "time-adverbs-tokkuni-iyoiyo": {
    hero: {
      src: "/koza-scenes/l149-last-train-festival.webp",
      alt: "Leo stands outside a quiet station with festival lanterns in the distance",
      caption: "The last train has long since left, while festival preparations continue.",
    },
  },
  "degree-ijouni-wazukani-yohodo": {
    hero: {
      src: "/koza-scenes/l150-difficult-hike.webp",
      alt: "Leo and Mika climb a steep wooded mountain trail",
      caption: "The hike up Mount Takao turns out much harder than Leo expected.",
    },
  },
  "stance-ichiou-douse-hatashite": {
    hero: {
      src: "/koza-scenes/l151-launch-day.webp",
      alt: "Leo prepares at a laptop with a spare hoodie on launch day",
      caption: "Leo brings an extra layer just in case and wonders how the launch will go.",
    },
  },
  "discourse-yousuruni-chinamini": {
    hero: {
      src: "/koza-scenes/l152-meeting-wrap-up.webp",
      alt: "Leo and his colleagues gather their notes after a meeting",
      caption: "Leo brings a long discussion together at the meeting wrap-up.",
    },
  },
  "listing-oyobi-aruiwa-yarayara": {
    hero: {
      src: "/koza-scenes/l153-moving-contract.webp",
      alt: "Leo reads a contract as Mika packs boxes around him",
      caption: "Formal contract language meets the chaos of moving day.",
    },
  },
  "written-conjunctions-news": {
    hero: {
      src: "/koza-scenes/l154-train-newspaper.webp",
      alt: "Leo reads a newspaper aboard a commuter train",
      caption: "On the Chuo Line, Leo discovers the compact style of Japanese news.",
    },
  },
  "onomatopoeia-mimetic-precision": {
    hero: {
      src: "/koza-scenes/l155-rainy-park.webp",
      alt: "Leo and Kenji meet under umbrellas in a rainy park",
      caption: "A rainy walk and an unexpected meeting bring mimetic words to life.",
    },
  },
  "pragmatics-indirectness-irony": {
    hero: {
      src: "/koza-scenes/l156-neighbor-guitar.webp",
      alt: "Leo listens to a neighbor at his apartment door with a guitar behind him",
      caption: "A neighbor's polite remark about late-night guitar practice says more than it seems.",
    },
  },
  "classical-prohibitions-bekarazu": {
    hero: {
      src: "/koza-scenes/l157-park-plaque.webp",
      alt: "Leo and Kenji examine a wooden plaque at a park shrine gate",
      caption: "A weathered park sign introduces Leo to a classical prohibition.",
    },
  },
  "beku-and-ngatameni-n1": {
    hero: {
      src: "/koza-scenes/l158-roaster-biography.webp",
      alt: "Leo reads a coffee roaster's biography at the cafe",
      caption: "A legendary roaster's biography reveals the classical language of purpose.",
    },
  },
  "irresistible-emotion-kinjienai": {
    hero: {
      src: "/koza-scenes/l159-farewell-speech.webp",
      alt: "Leo and coworkers listen to a retiring engineer's farewell speech",
      caption: "A heartfelt office farewell brings feelings that are hard to suppress.",
    },
  },
  "cannot-leave-undone-okanai": {
    hero: {
      src: "/koza-scenes/l160-production-bug.webp",
      alt: "Leo works at his laptop as coworkers leave the office",
      caption: "A production bug strikes just before the holiday, and Leo vows to fix it.",
    },
  },
  "forced-by-fate-yoginaku": {
    hero: {
      src: "/koza-scenes/l161-typhoon-bento.webp",
      alt: "Leo sits beside stacks of bento boxes while a storm rages outside",
      caption: "A typhoon cancels the festival and leaves Leo with boxes of unsold bento.",
    },
  },
  "not-even-dani-sura-taritomo": {
    hero: {
      src: "/koza-scenes/l162-deadline-war-room.webp",
      alt: "Leo and colleagues work urgently around an office table",
      caption: "With a deadline looming, the team has not even a minute to waste.",
    },
  },
  "indispensable-nakushitewa": {
    hero: {
      src: "/koza-scenes/l163-cafe-anniversary.webp",
      alt: "Kenji raises a coffee cup to cafe regulars at an anniversary gathering",
      caption: "Kenji thanks the regulars who make Kissaten Kohaku possible.",
    },
  },
  "no-way-to-subeganai": {
    hero: {
      src: "/koza-scenes/l164-locked-out.webp",
      alt: "Leo stands outside his locked apartment with a bag of ice cream",
      caption: "Locked out in slippers, Leo realizes his spare key is inside.",
    },
  },
  "no-need-mademonai-ataranai": {
    hero: {
      src: "/koza-scenes/l165-intern-reassurance.webp",
      alt: "A coworker reassures a worried intern over a draft while Leo watches",
      caption: "A worried intern learns that a small typo is nothing to panic about.",
    },
  },
  "worthy-of-nitaru-niatai": {
    hero: {
      src: "/koza-scenes/l166-ramen-review.webp",
      alt: "Leo and Mika enjoy bowls of ramen at a restaurant",
      caption: "After a disappointing movie, a remarkable bowl of ramen is worthy of praise.",
    },
  },
  "hedged-possibility-n1": {
    hero: {
      src: "/koza-scenes/l167-strategy-debate.webp",
      alt: "Leo listens to colleagues debating around an office table",
      caption: "At a strategy meeting, the team weighs possibilities with careful language.",
    },
  },
  "emphatic-denial-yashinai": {
    hero: {
      src: "/koza-scenes/l168-park-jog.webp",
      alt: "Daiki teases Leo on a leafy park path",
      caption: "Daiki teases Leo that his short walk hardly counts as exercise.",
    },
  },
  "rhetorical-certainty-n1": {
    hero: {
      src: "/koza-scenes/l169-late-coworker.webp",
      alt: "Mika and Leo react as a late coworker enters the meeting room",
      caption: "A wildly late arrival and an absurd excuse test Mika's patience.",
    },
  },
  "utmost-extremes-kiwamaru": {
    hero: {
      src: "/koza-scenes/l170-design-award.webp",
      alt: "Leo accepts a design award as colleagues applaud",
      caption: "Leo expresses his delight at a community design awards ceremony.",
    },
  },
  "intensifiers-konouenai": {
    hero: {
      src: "/koza-scenes/l171-fuji-sunrise.webp",
      alt: "Leo and Mika admire a sunrise and Mount Fuji above the clouds",
      caption: "A breathtaking dawn view leaves Leo searching for words.",
    },
  },
  "unique-and-unmatched-naradewa": {
    hero: {
      src: "/koza-scenes/l172-autumn-street-fair.webp",
      alt: "Leo writes notes as Kenji roasts coffee at an autumn street fair",
      caption: "Leo celebrates Kichijoji's autumn charm and Kenji's roasting skill.",
    },
  },
  "universal-concession-deare": {
    hero: {
      src: "/koza-scenes/l173-museum-charter.webp",
      alt: "Leo and Mika read a bronze plaque in an art museum",
      caption: "A museum charter introduces sweeping, formal concessions.",
    },
  },
  "no-matter-youga-youto": {
    hero: {
      src: "/koza-scenes/l174-park-concert.webp",
      alt: "Leo and Mika prepare instruments for an outdoor concert under cloudy skies",
      caption: "The neighborhood concert is going ahead, rain or shine.",
    },
  },
  "formal-concession-towaie": {
    hero: {
      src: "/koza-scenes/l175-chilly-spring.webp",
      alt: "Leo reads a magazine over coffee beside a breezy spring window",
      caption: "Although spring has arrived, the morning at Kohaku is still chilly.",
    },
  },
  "partial-concession-kosoare": {
    hero: {
      src: "/koza-scenes/l176-neighborhood-bistro.webp",
      alt: "Leo talks with a dining companion at a cozy bistro",
      caption: "A modest neighborhood restaurant makes an unforgettable impression.",
    },
  },
  "defiance-oyosoni-oshite": {
    hero: {
      src: "/koza-scenes/l177-marathon-finish.webp",
      alt: "A veteran runner crosses a marathon finish line in the rain",
      caption: "A veteran runner reaches the finish despite wind and rain.",
    },
  },
  "setting-aside-sateoki": {
    hero: {
      src: "/koza-scenes/l178-jigsaw-dinner.webp",
      alt: "Leo works on a jigsaw puzzle while Mika looks on and dinner waits",
      caption: "Leo becomes so absorbed in a puzzle that dinner goes cold.",
    },
  },
  "striking-contrasts-hikikae": {
    hero: {
      src: "/koza-scenes/l179-crowded-train.webp",
      alt: "Leo considers a crowded commuter train under a clear blue sky",
      caption: "After yesterday's storm, Leo faces blue skies and a packed train.",
    },
  },
  "instant-triggers-yainaya": {
    hero: {
      src: "/koza-scenes/l180-mochi-tuna.webp",
      alt: "Mochi rushes toward Leo as he opens a can of tuna",
      caption: "The instant Leo opens a tuna can, Mochi comes running.",
    },
  },
  "unintended-triggers-sobakara": {
    hero: {
      src: "/koza-scenes/l181-kanji-flashcards.webp",
      alt: "Leo studies kanji flashcards scattered across his apartment floor",
      caption: "Leo struggles to remember kanji as fast as he studies them.",
    },
  },
  "milestones-osakaini-kawakiri": {
    hero: {
      src: "/koza-scenes/l182-retired-mug.webp",
      alt: "Kenji and Leo look at a cracked ceramic mug on the cafe counter",
      caption: "Kenji's old cracked mug marks the end of an era at the cafe.",
    },
  },
  "time-frames-ohikaete-katsute": {
    hero: {
      src: "/koza-scenes/l183-riverside-exam.webp",
      alt: "Leo reflects over study books on a riverside bench at dusk",
      caption: "With the N1 exam approaching, Leo reflects on how far he has come.",
    },
  },
  "dual-actions-katawara-gatera": {
    hero: {
      src: "/koza-scenes/l184-roaster-essay.webp",
      alt: "Kenji writes in a notebook beside his coffee-roasting equipment",
      caption: "Alongside running his cafe, Kenji writes a neighborhood essay.",
    },
  },
  "point-of-no-return-tarasaigo": {
    hero: {
      src: "/koza-scenes/l185-birthday-secret.webp",
      alt: "Leo hesitates over a birthday message on his laptop",
      caption: "Leo thinks twice before sending a secret birthday plan to everyone.",
    },
  },
  "thresholds-tonaruto-toareba": {
    hero: {
      src: "/koza-scenes/l186-hokkaido-trip.webp",
      alt: "Excited coworkers raise passports at a meeting about a Hokkaido trip",
      caption: "The mention of a free Hokkaido trip brings out eager volunteers.",
    },
  },
  "depending-on-ikan-n1": {
    hero: {
      src: "/koza-scenes/l187-festival-notice.webp",
      alt: "Leo and Mika read a festival notice at a train station",
      caption: "An official festival notice explains what depends on the weather.",
    },
  },
  "formal-cause-yueni-toatte": {
    hero: {
      src: "/koza-scenes/l188-sold-out-bakery.webp",
      alt: "Leo finds a bakery already sold out in the morning",
      caption: "The holiday crowd has emptied the bakery shelves by nine.",
    },
  },
  "pretexts-and-layered-causes": {
    hero: {
      src: "/koza-scenes/l189-kyoto-ramen-stamps.webp",
      alt: "Daiki shows Leo a notebook of ramen shop stamps",
      caption: "Daiki returns from a Kyoto business trip with a collection of ramen stamps.",
    },
  },
  "appearances-and-regret-temae": {
    hero: {
      src: "/koza-scenes/l190-ten-kilometer-boast.webp",
      alt: "Leo looks sheepish in a meeting after boasting to his coworkers",
      caption: "Having boasted about running a 10K, Leo finds it hard to back down.",
    },
  },
  "legal-and-policy-framing-n1": {
    hero: {
      src: "/koza-scenes/l191-policy-proposal.webp",
      alt: "A manager and colleagues review a policy proposal at a conference table",
      caption: "Bucho Takahashi's team weighs a proposal against data and regulations.",
    },
  },
  "itaru-family-n1": {
    hero: {
      src: "/koza-scenes/l192-bookstore-revival.webp",
      alt: "Leo and Mika visit an independent bookstore on a lively shopping street",
      caption: "A small bookstore helps spark a neighborhood revival.",
    },
  },
  "status-and-means-omotte": {
    hero: {
      src: "/koza-scenes/l193-awards-ceremony.webp",
      alt: "A manager bows at a microphone during a company ceremony",
      caption: "Bucho Takahashi formally closes the company awards ceremony.",
    },
  },
  "formal-assumptions-monotosuru": {
    hero: {
      src: "/koza-scenes/l194-contract-and-news.webp",
      alt: "Leo reads a contract while a news broadcast plays on television",
      caption: "A rental contract and the evening news offer two kinds of formal language.",
    },
  },
  "escalation-waoroka-todomarazu": {
    hero: {
      src: "/koza-scenes/l195-busy-week.webp",
      alt: "Leo works late at an office desk piled with project papers",
      caption: "Three deadlines leave Leo with no time for hobbies, let alone sleep.",
    },
  },
  "totality-kotogotoku-mamire": {
    hero: {
      src: "/koza-scenes/l196-festival-takoyaki.webp",
      alt: "Leo covered in flour helps at a festival food stall under lanterns",
      caption: "A lantern-lit summer festival leaves Leo covered in takoyaki flour.",
    },
  },
  "vivid-similes-nbakarini": {
    hero: {
      src: "/koza-scenes/l197-mochi-fridge.webp",
      alt: "Mochi stares at a refrigerator as rain falls outside",
      caption: "Mochi watches the refrigerator as if to demand a meal.",
    },
  },
  "seeming-suffixes-biru-buru": {
    hero: {
      src: "/koza-scenes/l198-antique-cafe.webp",
      alt: "Leo listens to an acquaintance discuss wine in an antique cafe",
      caption: "A weathered cafe and a would-be wine expert invite nuanced descriptions.",
    },
  },
  "action-suffixes-makuru-sokonau": {
    hero: {
      src: "/koza-scenes/l199-gyoza-feast.webp",
      alt: "Leo and Mika photograph plates of gyoza at a lively restaurant",
      caption: "An all-you-can-eat gyoza outing fills the table with plates and photos.",
    },
  },
  "paired-patterns-toii-tsutsu": {
    hero: {
      src: "/koza-scenes/l200-lesson-200-coffee.webp",
      alt: "Leo celebrates with Mika and Kenji over coffee at the cafe",
      caption: "Leo celebrates lesson 200 with coffee and music at Kohaku.",
    },
  },
  "complaining-lists-danodano": {
    hero: {
      src: "/koza-scenes/l201-izakaya-unwind.webp",
      alt: "Leo and Mika talk over dinner at an izakaya",
      caption: "Leo and Mika decompress after a chaotic summer week.",
    },
  },
  "hedging-kainaka-oyoso": {
    hero: {
      src: "/koza-scenes/l202-neon-sculpture.webp",
      alt: "Leo and Mika examine a colorful sculpture in a modern art museum",
      caption: "At the museum, Leo searches for the right words for a striking sculpture.",
    },
  },
  "measure-narini-nami-karaaru": {
    hero: {
      src: "/koza-scenes/l203-ancient-cedar.webp",
      alt: "Leo and Mika stand beneath a towering cedar beside a mountain shrine",
      caption: "A giant cedar tree inspires Leo to describe its extraordinary height.",
    },
  },
  "stance-adverbs-aete-annojou": {
    hero: {
      src: "/koza-scenes/l204-chefs-special.webp",
      alt: "Leo and a friend look at a chef's special dish in a restaurant",
      caption: "Leo dares to order the chef's mystery special as rain falls outside.",
    },
  },
  "nuance-adverbs-tomonaku-nanishiro": {
    hero: {
      src: "/koza-scenes/l205-evening-train.webp",
      alt: "Leo gazes at city lights through a train window",
      caption: "On an evening train, Leo watches the city pass without thinking.",
    },
  },
  "wrapup-toiuwakeda-towa": {
    hero: {
      src: "/koza-scenes/l206-coffee-secret.webp",
      alt: "Kenji shares coffee with Leo as Mochi rests at the cafe",
      caption: "Kenji reveals a coffee trick and Mochi's surprising age.",
    },
  },
  "expressive-endings-sa-wa-zo": {
    hero: {
      src: "/koza-scenes/l207-novel-aloud.webp",
      alt: "Leo and Mika read a novel together at the kitchen table",
      caption: "Reading a novel aloud lets Leo and Mika bring character voices to life.",
    },
  },
  "yojijukugo-metaphorical-verbs": {
    hero: {
      src: "/koza-scenes/l208-launch-reflection.webp",
      alt: "A manager discusses a product launch with Leo and colleagues",
      caption: "Bucho sums up months of trial and error in a compact four-character idiom.",
    },
  },
  "reading-essays-fiction-n1": {
    hero: {
      src: "/koza-scenes/l209-park-essays.webp",
      alt: "Leo reads a paperback on a sunny park bench",
      caption: "Leo practices reading an unadapted essay in Inokashira Park.",
    },
  },
  "last-pour-kissaten-kohaku": {
    hero: {
      src: "/koza-scenes/l210-last-pour.webp",
      alt: "Golden hour at Kissaten Kohaku: Kenji-san pouring pour-over coffee from a copper kettle while Leo reads a Japanese paperback, Mika smiles beside him, and Mochi lounges on a sunlit stool",
      caption: "One year later at Kissaten Kohaku — no longer translating Japanese, just living in it.",
    },
  },
};

/**
 * Look up the hero illustration for a lesson, if one has been created.
 * @param {string} slug
 * @returns {LessonIllustration | null}
 */
export function getLessonHeroMedia(slug) {
  return LESSON_MEDIA[slug]?.hero ?? null;
}

/**
 * Look up the scene banner illustration for a specific scene title within a lesson.
 * @param {string} slug
 * @param {string} sceneTitle
 * @returns {LessonIllustration | null}
 */
export function getSceneMedia(slug, sceneTitle) {
  return LESSON_MEDIA[slug]?.scenes?.[sceneTitle] ?? null;
}

/**
 * Look up the illustration following a particular block in a teaching section.
 * @param {string} slug
 * @param {string} sectionId
 * @param {number} blockIndex
 * @returns {LessonIllustration | null}
 */
export function getSectionMedia(slug, sectionId, blockIndex) {
  return LESSON_MEDIA[slug]?.sections?.[sectionId]?.[blockIndex] ?? null;
}
