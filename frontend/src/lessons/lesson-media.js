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
    sections: {
      "speaking-of-to-ieba": {
        0: {
          src: "/koza-scenes/l075-grammar-01.webp",
          alt: "Mika talks with Leo among autumn leaves and roasted sweet potatoes",
          caption: "Speaking of autumn brings seasonal food to mind.",
        },
      },
      "defining-to-iu-no-wa": {
        0: {
          src: "/koza-scenes/l075-grammar-02.webp",
          alt: "A cafe owner explains seasonal produce to Leo beside a basket of chestnuts",
          caption: "Kenji explains what seasonal food means.",
        },
      },
      "reporting-and-rephrasing-to-iu-koto-da": {
        0: {
          src: "/koza-scenes/l075-grammar-03.webp",
          alt: "Leo looks at the dark windows of a closed shop",
          caption: "The dark windows suggest that the shop has closed.",
        },
      },
      "autumn-menu-at-kohaku": {
        0: {
          src: "/koza-scenes/l075-grammar-04.webp",
          alt: "Kenji serves a chestnut dessert to Mika and Leo at a cafe table",
          caption: "Autumn sweets give the friends something to talk about at Kohaku.",
        },
      },
    },
  },
  "summarizing-tsumari-sunawachi": {
    hero: {
      src: "/koza-scenes/l076-meeting-recap.webp",
      alt: "Leo explains his meeting notes to Mika over coffee at a cafe booth",
      caption: "Leo tries to turn a long, tangled meeting into a clear summary for Mika.",
    },
    sections: {
      "summarizing-tsumari-and-sunawachi": {
        0: {
          src: "/koza-scenes/l076-grammar-01.webp",
          alt: "A worker sorts a large pile of papers into a small neat stack",
          caption: "A concise summary brings the main points together.",
        },
      },
      "examples-tatoeba": {
        0: {
          src: "/koza-scenes/l076-grammar-02.webp",
          alt: "A woman points to an apple among the fruit at a market",
          caption: "An example makes an idea concrete.",
        },
      },
      "shifting-gears-sate-and-tokorode": {
        0: {
          src: "/koza-scenes/l076-grammar-03.webp",
          alt: "A woman at a cafe points out a festival to her companion",
          caption: "A new observation can move a conversation to another topic.",
        },
      },
      "recapping-office-meeting-scene": {
        0: {
          src: "/koza-scenes/l076-grammar-04.webp",
          alt: "Leo explains a point to a friend across a cafe table",
          caption: "Leo recaps the meeting over coffee.",
        },
      },
    },
  },
  "should-and-regret-beki-baii": {
    hero: {
      src: "/koza-scenes/l077-baseball-jacket.webp",
      alt: "Leo shivers in a short-sleeved shirt beside a friend at an evening baseball game",
      caption: "A chilly evening at the ballpark leaves Leo wishing he had brought a jacket.",
    },
    sections: {
      "duty-beki-da": {
        0: {
          src: "/koza-scenes/l077-grammar-01.webp",
          alt: "A worker returns a wallet at a station desk",
          caption: "Returning a lost wallet is the right thing to do.",
        },
      },
      "practical-ba-ii": {
        0: {
          src: "/koza-scenes/l077-grammar-02.webp",
          alt: "A friend wraps a scarf around a man on a cold evening",
          caption: "A scarf is a practical way to stay warm.",
        },
      },
      "hindsight-regret-ba-yokatta": {
        0: {
          src: "/koza-scenes/l077-grammar-03.webp",
          alt: "A man looks at a jacket left on a chair by a rainy window",
          caption: "Looking back, he wishes he had brought his jacket.",
        },
      },
      "breezy-baseball-game-scene": {
        0: {
          src: "/koza-scenes/l077-grammar-04.webp",
          alt: "Leo waits while his friend buys a hot drink at a baseball stadium",
          caption: "A warm drink helps on a chilly night at the ballpark.",
        },
      },
    },
  },
  "wishes-and-effort-toii-youtosuru": {
    hero: {
      src: "/koza-scenes/l078-mochi-vet-carrier.webp",
      alt: "Leo and Kenji try to coax a reluctant Mochi into a pet carrier",
      caption: "Leo and Kenji try to get Mochi into the carrier, but Mochi refuses to move.",
    },
    sections: {
      "wishing-to-ii-and-tara-ii": {
        0: {
          src: "/koza-scenes/l078-grammar-01.webp",
          alt: "A woman watches sunlight emerge through the clouds",
          caption: "She hopes the weather will improve.",
        },
      },
      "trying-and-refusing-you-to-suru": {
        0: {
          src: "/koza-scenes/l078-grammar-02.webp",
          alt: "A man offers a treat to a cat sitting beside an open carrier",
          caption: "He tries to coax the cat into its carrier.",
        },
      },
      "tsumori-datta-and-tsumori-de": {
        0: {
          src: "/koza-scenes/l078-grammar-03.webp",
          alt: "A man considers a pair of running shoes by the door",
          caption: "The unused shoes recall a plan that did not happen.",
        },
      },
      "mochi-vet-carrier-mission": {
        0: {
          src: "/koza-scenes/l078-grammar-04.webp",
          alt: "Leo and Kenji crouch by a carrier while Mochi sits on the sofa",
          caption: "Mochi has other ideas about the trip to the vet.",
        },
      },
    },
  },
  "rules-and-prerequisites-n3": {
    hero: {
      src: "/koza-scenes/l079-sento-rules.webp",
      alt: "Leo and Kenji read bathhouse rules while holding towels at a sento entrance",
      caption: "At the sento, Leo learns the posted rules and what to do before entering the bath.",
    },
    sections: {
      "written-rules-koto-and-kotoninaru": {
        0: {
          src: "/koza-scenes/l079-grammar-01.webp",
          alt: "Two visitors stand in a bathhouse entrance beside neatly folded towels",
          caption: "Visitors follow the bathhouse's established customs.",
        },
      },
      "no-need-koto-wa-nai": {
        0: {
          src: "/koza-scenes/l079-grammar-02.webp",
          alt: "An older man reassures a worried young man on a park bench",
          caption: "A reassuring word says there is no need to worry.",
        },
      },
      "urgent-naito-and-prerequisites": {
        0: {
          src: "/koza-scenes/l079-grammar-03.webp",
          alt: "A bathhouse visitor washes beneath a shower",
          caption: "Washing comes before entering the bath.",
        },
      },
      "first-sento-visit-scene": {
        0: {
          src: "/koza-scenes/l079-grammar-04.webp",
          alt: "Two friends carry folded towels through a bathhouse lobby",
          caption: "Leo and Kenji prepare for their bathhouse visit.",
        },
      },
    },
  },
  "no-choice-no-point-n3": {
    hero: {
      src: "/koza-scenes/l080-last-train.webp",
      alt: "Leo watches a departing train's red lights from a quiet station platform at night",
      caption: "After missing the last train, Leo faces an unwelcome choice: walk.",
    },
    sections: {
      "only-option-shika-nai": {
        0: {
          src: "/koza-scenes/l080-grammar-01.webp",
          alt: "A man walks down a quiet rainy street at night",
          caption: "With the trains finished for the night, walking is the only option left.",
        },
      },
      "wrong-moment-baai-janai": {
        0: {
          src: "/koza-scenes/l080-grammar-02.webp",
          alt: "A woman hurries along a city sidewalk toward a departing bus",
          caption: "When a bus is about to leave, there is no time to linger.",
        },
      },
      "futile-effort-temo-hajimaranai": {
        0: {
          src: "/koza-scenes/l080-grammar-03.webp",
          alt: "Two friends crouch together to wipe up spilled coffee",
          caption: "Cleaning up helps more than worrying over what already happened.",
        },
      },
      "missed-last-train-adventure": {
        0: {
          src: "/koza-scenes/l080-grammar-04.webp",
          alt: "Leo walks down a moonlit residential hill with his briefcase while a station glows in the distance",
          caption: "Leo heads home under the streetlights after missing the last train.",
        },
      },
    },
  },
  "it-doesnt-matter-and-tesumu": {
    hero: {
      src: "/koza-scenes/l081-spilled-coffee.webp",
      alt: "Leo wipes a coffee spill off a cafe menu as Kenji reassures him",
      caption: "A few drops of coffee on the menu lead to an apology and a relieved smile.",
    },
    sections: {
      "dont-mind-temo-kamawanai": {
        0: {
          src: "/koza-scenes/l081-grammar-01.webp",
          alt: "A cafe owner welcomes a visitor with a wet umbrella",
          caption: "The owner assures his visitor that the umbrella is no problem.",
        },
      },
      "get-away-lightly-te-sumu": {
        0: {
          src: "/koza-scenes/l081-grammar-02.webp",
          alt: "A woman wipes a small spill from a cafe table",
          caption: "A small spill can be resolved with a quick wipe.",
        },
      },
      "te-goran-and-precaution": {
        0: {
          src: "/koza-scenes/l081-grammar-03.webp",
          alt: "A cafe owner offers a tasting spoon to a curious visitor",
          caption: "A gentle invitation encourages someone to try a taste.",
        },
      },
      "coffee-spill-at-kohaku": {
        0: {
          src: "/koza-scenes/l081-grammar-04.webp",
          alt: "Kenji offers a towel to a relieved Leo across the cafe counter",
          caption: "A towel and a kind response put Leo at ease after the spill.",
        },
      },
    },
  },
  "without-doing-zuni-irarenai": {
    hero: {
      src: "/koza-scenes/l082-taiyaki-temptation.webp",
      alt: "Leo reaches for a freshly baked taiyaki at a street stand while Mika watches",
      caption: "Leo is so hungry he cannot walk past the taiyaki stand without stopping.",
    },
    sections: {
      "without-doing-zuni": {
        0: {
          src: "/koza-scenes/l082-grammar-01.webp",
          alt: "A woman leaves home while breakfast remains on the table",
          caption: "She leaves without eating breakfast.",
        },
      },
      "cant-help-it-zuni-wa-irarenai": {
        0: {
          src: "/koza-scenes/l082-grammar-02.webp",
          alt: "A woman enjoys a fish-shaped pastry outside a food stall",
          caption: "A fresh taiyaki is hard to resist.",
        },
      },
      "unbearably-te-shouganai": {
        0: {
          src: "/koza-scenes/l082-grammar-03.webp",
          alt: "A man shields his eyes from the summer sun and imagines a cold drink",
          caption: "The heat makes him long for a cold drink.",
        },
      },
      "sunroad-taiyaki-temptation": {
        0: {
          src: "/koza-scenes/l082-grammar-04.webp",
          alt: "Two friends enjoy taiyaki at a street stall",
          caption: "Leo and Mika stop for freshly baked taiyaki.",
        },
      },
    },
  },
  "expectations-logic-wake-hazu": {
    hero: {
      src: "/koza-scenes/l083-crowded-cafe.webp",
      alt: "Leo looks surprised by a crowded cafe as Kenji gestures toward the customers",
      caption: "A surprisingly busy Tuesday at Kohaku gives Leo a reason to say no wonder (わけだ).",
    },
    sections: {
      "no-wonder-wake-da": {
        0: {
          src: "/koza-scenes/l083-grammar-01.webp",
          alt: "A man reads a cafe feature while a crowd queues nearby",
          caption: "A magazine feature helps explain the crowd.",
        },
      },
      "partial-negation-wake-dewa-nai": {
        0: {
          src: "/koza-scenes/l083-grammar-02.webp",
          alt: "A woman politely declines a cup of coffee while holding tea",
          caption: "Declining one drink does not mean rejecting every option.",
        },
      },
      "impossibility-and-social-constraint-wake": {
        0: {
          src: "/koza-scenes/l083-grammar-03.webp",
          alt: "An office worker looks at a photograph while working late",
          caption: "An obligation can keep someone from doing what they would like.",
        },
      },
      "packed-tuesday-at-kohaku": {
        0: {
          src: "/koza-scenes/l083-grammar-04.webp",
          alt: "A cafe owner greets a crowd from behind the counter",
          caption: "The magazine brings new visitors to Kohaku.",
        },
      },
    },
  },
  "not-necessarily-and-limits-n3": {
    hero: {
      src: "/koza-scenes/l084-umbrella-comparison.webp",
      alt: "Leo and Mika examine two different umbrellas at a department store",
      caption: "An expensive umbrella is not necessarily a sturdy one (とは限らない).",
    },
    sections: {
      "not-always-to-wa-kagiranai": {
        0: {
          src: "/koza-scenes/l084-grammar-01.webp",
          alt: "A bent patterned umbrella and a sturdy dark umbrella stand in the rain",
          caption: "A more expensive umbrella is not necessarily sturdier.",
        },
      },
      "double-negative-nai-koto-wa-nai": {
        0: {
          src: "/koza-scenes/l084-grammar-02.webp",
          alt: "A woman carefully carries a large box up stairs",
          caption: "Difficult does not always mean impossible.",
        },
      },
      "no-way-youganai-and-unlikely-soumonai": {
        0: {
          src: "/koza-scenes/l084-grammar-03.webp",
          alt: "A man looks thoughtfully at a locked bicycle",
          caption: "Without a key, there may be no way to unlock the bicycle.",
        },
      },
      "umbrella-shopping-debate-scene": {
        0: {
          src: "/koza-scenes/l084-grammar-04.webp",
          alt: "Two shoppers discuss umbrellas with a store attendant",
          caption: "The friends weigh their umbrella choices.",
        },
      },
    },
  },
  "never-rarely-and-masaka": {
    hero: {
      src: "/koza-scenes/l085-office-rumor.webp",
      alt: "Leo and his coworkers react in surprise to a phone at their office lunch table",
      caption: "An unexpected rumor about Kohaku prompts a startled まさか.",
    },
    sections: {
      "kesshite-and-mettani": {
        0: {
          src: "/koza-scenes/l085-grammar-01.webp",
          alt: "A cyclist waits behind a stop line while pedestrians cross a sunlit street",
          caption: "A careful rider never ignores a crossing signal.",
        },
      },
      "totemo-nai-and-betsuni-nai": {
        0: {
          src: "/koza-scenes/l085-grammar-02.webp",
          alt: "A woman holding a small tote bag looks up at a towering stack of moving boxes",
          caption: "Some tasks are far too big to manage alone.",
        },
      },
      "disbelief-masaka": {
        0: {
          src: "/koza-scenes/l085-grammar-03.webp",
          alt: "Leo reacts in disbelief while a friend shares startling news outside a bakery",
          caption: "Unbelievable news calls for an astonished まさか.",
        },
      },
      "kohaku-closing-rumor-scene": {
        0: {
          src: "/koza-scenes/l085-grammar-04.webp",
          alt: "Kenji pours siphon coffee across the counter as Leo and Mika smile in relief",
          caption: "A visit to Kissaten Kohaku puts the closing rumor to rest.",
        },
      },
    },
  },
  "certainty-and-gut-feelings-n3": {
    hero: {
      src: "/koza-scenes/l086-locked-cafe.webp",
      alt: "Leo and Mika investigate a locked cafe door on a sunny morning",
      caption: "Why is Kohaku locked? Leo weighs a firm conclusion against a quiet hunch.",
    },
    sections: {
      "conviction-ni-chigainai-and-tashikani": {
        0: {
          src: "/koza-scenes/l086-grammar-01.webp",
          alt: "A woman notices wet footprints and an umbrella outside a door",
          caption: "Wet footprints offer a clue that it rained.",
        },
      },
      "hunches-moshikashitara-and-youna-kigasuru": {
        0: {
          src: "/koza-scenes/l086-grammar-02.webp",
          alt: "A man holding an umbrella looks at dark clouds",
          caption: "Dark clouds suggest that it might rain.",
        },
      },
      "visual-seeming-youni-mieru-and-tomieru": {
        0: {
          src: "/koza-scenes/l086-grammar-03.webp",
          alt: "Two friends peer at a distant figure through the fog",
          caption: "From a distance, appearances can be uncertain.",
        },
      },
      "locked-cafe-door-mystery": {
        0: {
          src: "/koza-scenes/l086-grammar-04.webp",
          alt: "A cafe owner opens the door to two surprised visitors",
          caption: "The mystery of the locked cafe door is resolved.",
        },
      },
    },
  },
  "cause-okage-sei-kotokara": {
    hero: {
      src: "/koza-scenes/l087-presentation-notes.webp",
      alt: "Leo holds presentation notes in a meeting room as his colleagues applaud",
      caption: "A broken alarm nearly made Leo late, but Mika's notes helped him deliver his presentation.",
    },
    sections: {
      "okage-vs-sei": {
        0: {
          src: "/koza-scenes/l087-grammar-01.webp",
          alt: "Two friends thank a gardener for his help",
          caption: "Their thanks acknowledge a helpful cause.",
        },
      },
      "kotokara-origin-inference": {
        0: {
          src: "/koza-scenes/l087-grammar-02.webp",
          alt: "An amber stone and a leaf displayed together in a museum",
          caption: "A visible clue can explain the origin of a name.",
        },
      },
      "nazenara-sonotameni": {
        0: {
          src: "/koza-scenes/l087-grammar-03.webp",
          alt: "A speaker presents charts to colleagues in a meeting",
          caption: "A presentation connects reasons with results.",
        },
      },
      "pitch-victory-scene": {
        0: {
          src: "/koza-scenes/l087-grammar-04.webp",
          alt: "Two friends celebrate at a cafe table beside a laptop",
          caption: "The friends celebrate a successful presentation.",
        },
      },
    },
  },
  "purpose-tame-youni-niwa": {
    hero: {
      src: "/koza-scenes/l088-bookshop-study.webp",
      alt: "Leo browses a book in a warm neighborhood bookstore while Mika stands nearby",
      caption: "Leo studies Japanese to read novels and saves money to travel.",
    },
    sections: {
      "tame-vs-youni": {
        0: {
          src: "/koza-scenes/l088-grammar-01.webp",
          alt: "A man studies Japanese at a desk",
          caption: "Study can be a deliberate step toward a goal.",
        },
      },
      "niwa-what-it-takes": {
        0: {
          src: "/koza-scenes/l088-grammar-02.webp",
          alt: "A hiker checks a map in the mountains",
          caption: "Reaching a destination calls for preparation.",
        },
      },
      "uede-upon-and-in-doing": {
        0: {
          src: "/koza-scenes/l088-grammar-03.webp",
          alt: "A traveler considers her passport and travel documents",
          caption: "Reviewing the details comes before making a decision.",
        },
      },
      "hokkaido-and-novel-scene": {
        0: {
          src: "/koza-scenes/l088-grammar-04.webp",
          alt: "Two friends discuss a trip budget and a novel over coffee",
          caption: "The friends plan for Hokkaido and talk about reading.",
        },
      },
    },
  },
  "so-much-that-amari-kekka": {
    hero: {
      src: "/koza-scenes/l089-nervous-toast.webp",
      alt: "Leo nervously raises a glass and holds a note card while friends listen at an izakaya",
      caption: "Leo is so nervous about his toast that he forgets his joke, but the evening ends in laughter.",
    },
    sections: {
      "amari-and-amarinimo": {
        0: {
          src: "/koza-scenes/l089-grammar-01.webp",
          alt: "A woman raises her arms in excitement at a celebration",
          caption: "A strong emotion can be overwhelming.",
        },
      },
      "kekka-sustained-outcome": {
        0: {
          src: "/koza-scenes/l089-grammar-02.webp",
          alt: "A runner celebrates crossing a finish line",
          caption: "The race ends after sustained effort.",
        },
      },
      "kekkyoku-vs-tsuini": {
        0: {
          src: "/koza-scenes/l089-grammar-03.webp",
          alt: "A hiker celebrates reaching a coastal viewpoint",
          caption: "At last, the hiker reaches the destination.",
        },
      },
      "izakaya-toast-scene": {
        0: {
          src: "/koza-scenes/l089-grammar-04.webp",
          alt: "Friends raise glasses together at a restaurant",
          caption: "The friends share a lively izakaya toast.",
        },
      },
    },
  },
  "timing-uchini-saichuu-tochuu": {
    hero: {
      src: "/koza-scenes/l090-morning-toast.webp",
      alt: "Leo holds a slice of toast and reaches for a phone in his sunlit kitchen",
      caption: "Eat the toast while it is still warm (冷めないうちに), before heading out.",
    },
    sections: {
      "uchini-fleeting-window": {
        0: {
          src: "/koza-scenes/l090-grammar-01.webp",
          alt: "A woman eats toast at a sunlit table",
          caption: "Eat the toast while it is still warm.",
        },
      },
      "saichuu-awkward-interruption": {
        0: {
          src: "/koza-scenes/l090-grammar-02.webp",
          alt: "A baker notices a ringing phone while working",
          caption: "A phone call interrupts the middle of a task.",
        },
      },
      "tochuu-and-saini": {
        0: {
          src: "/koza-scenes/l090-grammar-03.webp",
          alt: "A traveler pauses on a bridge beside an autumn river",
          caption: "A pause can happen along the way.",
        },
      },
      "saturday-morning-scene": {
        0: {
          src: "/koza-scenes/l090-grammar-04.webp",
          alt: "Three friends examine coffee beans together at a cafe",
          caption: "A Saturday morning brings the friends to freshly roasted coffee.",
        },
      },
    },
  },
  "instant-totan-tehajimete": {
    hero: {
      src: "/koza-scenes/l091-sudden-shower.webp",
      alt: "Leo holds folded umbrella and a bag of bread as sudden rain falls outside a shopping arcade",
      caption: "A spring shower begins the instant Leo closes his umbrella.",
    },
    sections: {
      "totan-exact-instant": {
        0: {
          src: "/koza-scenes/l091-grammar-01.webp",
          alt: "A man takes shelter as heavy rain begins outside",
          caption: "A sudden shower changes his plans in an instant.",
        },
      },
      "tehajimete-realization": {
        0: {
          src: "/koza-scenes/l091-grammar-02.webp",
          alt: "A hiker watches the sun rise over distant mountains",
          caption: "Reaching the summit brings a new perspective.",
        },
      },
      "burini-tate-sudeni-shibaraku": {
        0: {
          src: "/koza-scenes/l091-grammar-03.webp",
          alt: "Two friends chat at a bakery counter beside fresh bread",
          caption: "Fresh bread and a reunion bring time expressions into the conversation.",
        },
      },
      "rainy-bakery-reunion-scene": {
        0: {
          src: "/koza-scenes/l091-grammar-04.webp",
          alt: "Friends drink coffee together beside a rainy cafe window",
          caption: "Old friends reunite over coffee on a rainy day.",
        },
      },
    },
  },
  "frequency-tabi-goto-tsuide": {
    hero: {
      src: "/koza-scenes/l092-errands-letter.webp",
      alt: "Leo posts a letter on a neighborhood street with a tote bag over his shoulder",
      caption: "Leo drops off a letter on his way to the grocery store (ついでに).",
    },
    sections: {
      "tabini-vs-gotoni": {
        0: {
          src: "/koza-scenes/l092-grammar-01.webp",
          alt: "A woman smiles at cherry blossoms along a city path",
          caption: "A familiar walk can bring a new sight each time.",
        },
      },
      "chuu-vs-juu": {
        0: {
          src: "/koza-scenes/l092-grammar-02.webp",
          alt: "A woman works at her desk in a busy office",
          caption: "The same character can describe activity during a period or throughout it.",
        },
      },
      "tsuide-ichidoni-zutsu": {
        0: {
          src: "/koza-scenes/l092-grammar-03.webp",
          alt: "A shopper carrying groceries stops at a bakery",
          caption: "A bakery stop fits conveniently into another errand.",
        },
      },
      "errand-run-scene": {
        0: {
          src: "/koza-scenes/l092-grammar-04.webp",
          alt: "Two friends walk down a shopping street with bags",
          caption: "The friends combine their errands into one outing.",
        },
      },
    },
  },
  "proportion-ba-hodo-tsurete": {
    hero: {
      src: "/koza-scenes/l093-rooftop-stairs.webp",
      alt: "Leo and Mika climb rooftop stairs above the city at sunset",
      caption: "The more Leo practices Japanese, the more enjoyable it becomes.",
    },
    sections: {
      "ba-hodo-the-more": {
        0: {
          src: "/koza-scenes/l093-grammar-01.webp",
          alt: "A student concentrates on an exercise among open books",
          caption: "The more she practices, the more familiar the material becomes.",
        },
      },
      "tsurete-shitagatte-totomoni": {
        0: {
          src: "/koza-scenes/l093-grammar-02.webp",
          alt: "Trees along a hillside path show green and autumn leaves",
          caption: "The landscape changes as the season progresses.",
        },
      },
      "ippouda-one-way-trend": {
        0: {
          src: "/koza-scenes/l093-grammar-03.webp",
          alt: "A worker faces a tall stack of papers",
          caption: "A growing pile of work illustrates a continuing trend.",
        },
      },
      "rooftop-sunset-scene": {
        0: {
          src: "/koza-scenes/l093-grammar-04.webp",
          alt: "Two friends look out over a city at sunset",
          caption: "A rooftop sunset gives the friends time to reflect on change.",
        },
      },
    },
  },
  "hypotheticals-toshitara-saeba": {
    hero: {
      src: "/koza-scenes/l094-coffee-travel-dreams.webp",
      alt: "Leo and Mika imagine places to visit while looking at a map over siphon coffee",
      caption: "What if they could travel anywhere in Japan? A cafe game opens up possibilities.",
    },
    sections: {
      "toshitara-toshitewa-hypotheticals": {
        0: {
          src: "/koza-scenes/l094-grammar-01.webp",
          alt: "Leo holds two tickets as he and Mika daydream about distant destinations",
          caption: "Imagining a free pair of tickets sparks hypothetical travel plans.",
        },
      },
      "sae-even-extreme": {
        0: {
          src: "/koza-scenes/l094-grammar-02.webp",
          alt: "A woman points in wonder at a small green sprout growing between cobblestones",
          caption: "Even a narrow gap between stones can hold a surprise.",
        },
      },
      "saeba-only-need-one-thing": {
        0: {
          src: "/koza-scenes/l094-grammar-03.webp",
          alt: "A smiling hiker adjusts his pack while holding a bottle of water on a sunny trail",
          caption: "With the essentials ready, the hike feels well within reach.",
        },
      },
      "free-ticket-scene": {
        0: {
          src: "/koza-scenes/l094-grammar-04.webp",
          alt: "Leo and Mika compare blank paper tickets across a cafe table on a rainy day",
          caption: "A rainy afternoon turns into a lively what-if travel game.",
        },
      },
    },
  },
  "no-matter-what-temo-tatte": {
    hero: {
      src: "/koza-scenes/l095-missing-pass.webp",
      alt: "Leo searches the pockets of jackets in his apartment entryway before work",
      caption: "No matter how early Leo gets up, his commuter pass seems to disappear.",
    },
    sections: {
      "donnani-ikura-temo": {
        0: {
          src: "/koza-scenes/l095-grammar-01.webp",
          alt: "Leo lifts a pillow on his bed surrounded by open drawers and cushions",
          caption: "No matter how thoroughly he searches, the pass stays out of sight.",
        },
      },
      "tatoe-temo-and-tatte": {
        0: {
          src: "/koza-scenes/l095-grammar-02.webp",
          alt: "Leo and Mika walk cheerfully under umbrellas toward a brightly lit concert hall in the rain",
          caption: "Even heavy rain cannot dampen their determination to make the concert.",
        },
      },
      "doushitemo-stubborn-reality": {
        0: {
          src: "/koza-scenes/l095-grammar-03.webp",
          alt: "A woman tugs on a stuck wooden desk drawer",
          caption: "Try as she might, the stubborn drawer refuses to budge.",
        },
      },
      "missing-suica-scene": {
        0: {
          src: "/koza-scenes/l095-grammar-04.webp",
          alt: "Leo spots his green commuter pass inside his wallet as Mika laughs at an evening station plaza",
          caption: "The missing pass turns up right inside Leo's wallet.",
        },
      },
    },
  },
  "contrast-warini-kuseni-nishitewa": {
    hero: {
      src: "/koza-scenes/l096-curry-counter.webp",
      alt: "Leo and Mika delight in bowls of curry at a small restaurant counter",
      caption: "The curry tastes surprisingly good for its modest price (安い割に).",
    },
    sections: {
      "warini-vs-nishitewa": {
        0: {
          src: "/koza-scenes/l096-grammar-01.webp",
          alt: "A shopper admires a well-tailored wool coat on a hanger in a thrift shop",
          caption: "A modest find can turn out to be surprisingly high quality.",
        },
      },
      "kuseni-spicy-side-eye": {
        0: {
          src: "/koza-scenes/l096-grammar-02.webp",
          alt: "A sleepy man plays a computer game late at night beside an alarm clock and a health book",
          caption: "Staying up late clashes with earlier advice about getting proper rest.",
        },
      },
      "nagaram-and-nishitemo": {
        0: {
          src: "/koza-scenes/l096-grammar-03.webp",
          alt: "A potter smiles warmly at a slightly uneven handmade ceramic cup in a sunlit studio",
          caption: "Though imperfect in shape, the handmade cup has unmistakable warmth.",
        },
      },
      "alley-curry-scene": {
        0: {
          src: "/koza-scenes/l096-grammar-04.webp",
          alt: "Leo and Mika step happily out of a lantern-lit back-alley curry shop at night",
          caption: "A tiny alley shop delivers a memorable meal.",
        },
      },
    },
  },
  "contrast-tokoroga-toittemo": {
    hero: {
      src: "/koza-scenes/l097-ramen-feast.webp",
      alt: "Leo presents a pot of ramen to an amused Mika in his apartment kitchen",
      caption: "Leo says he can cook, although his grand feast is mostly boiled ramen.",
    },
    sections: {
      "tokoroga-and-nihanshite": {
        0: {
          src: "/koza-scenes/l097-grammar-01.webp",
          alt: "Leo and Mika carry a picnic basket onto a sunny park lawn as clouds part overhead",
          caption: "Contrary to expectations of rain, bright sunshine welcomes their picnic.",
        },
      },
      "toittemo-and-kotowaga": {
        0: {
          src: "/koza-scenes/l097-grammar-02.webp",
          alt: "Leo waters three small potted herbs on his apartment balcony",
          caption: "His home garden is modest—just three small herb pots on the balcony.",
        },
      },
      "dakedo-conversational-bridge": {
        0: {
          src: "/koza-scenes/l097-grammar-03.webp",
          alt: "Two coworkers chat warmly over mugs of tea beside a sunny office hallway window",
          caption: "Casual connectors smooth everyday workplace conversations.",
        },
      },
      "pantry-plot-twist-scene": {
        0: {
          src: "/koza-scenes/l097-grammar-04.webp",
          alt: "Leo opens a nearly bare kitchen cabinet holding one packet of noodles and an onion while Mika laughs",
          caption: "An empty pantry turns Leo's dinner plans into an unexpected plot twist.",
        },
      },
    },
  },
  "alternatives-kawarini-mushiro": {
    hero: {
      src: "/koza-scenes/l098-covering-shift.webp",
      alt: "Leo helps a coworker with papers at an office desk while she holds a lunch bag",
      caption: "Leo covers for a teammate and receives lunch in exchange.",
    },
    sections: {
      "kawarini-vs-nikawatte": {
        0: {
          src: "/koza-scenes/l098-grammar-01.webp",
          alt: "Leo speaks at a conference room podium while colleagues listen around the table",
          caption: "Stepping in for a colleague puts formal substitution into action.",
        },
      },
      "toiuyori-and-mushiro": {
        0: {
          src: "/koza-scenes/l098-grammar-02.webp",
          alt: "Leo and Mika gaze up at floor-to-ceiling bookshelves inside a cozy cafe",
          caption: "Surrounded by tall bookshelves, the cafe feels more like a private library.",
        },
      },
      "soretomo-binary-choices": {
        0: {
          src: "/koza-scenes/l098-grammar-03.webp",
          alt: "A smiling barista holds up a white coffee cup and a glass teapot across the counter",
          caption: "Offering coffee or tea frames a clear choice between options.",
        },
      },
      "typewriter-cafe-scene": {
        0: {
          src: "/koza-scenes/l098-grammar-04.webp",
          alt: "Leo and Mika admire an antique black typewriter on a sunlit cafe table beside iced coffees",
          caption: "Vintage typewriters give the neighborhood cafe its distinctive character.",
        },
      },
    },
  },
  "escalation-dakedenaku-mochiron": {
    hero: {
      src: "/koza-scenes/l099-cafe-tour.webp",
      alt: "Leo welcomes a visitor into the cafe, where coffee and toast wait and a fluffy cat appears at the door",
      caption: "Great coffee, thick toast, and a feline greeting: Leo gives a visitor the Kohaku tour.",
    },
    sections: {
      "dakedenaku-bakaridenaku-ueni": {
        0: {
          src: "/koza-scenes/l099-grammar-01.webp",
          alt: "Thick buttered toast, steaming coffee, and fresh strawberries sit on a sunlit wooden table",
          caption: "One treat after another builds an inviting cafe breakfast.",
        },
      },
      "wamochiron-moba-sarani": {
        0: {
          src: "/koza-scenes/l099-grammar-02.webp",
          alt: "A woman plays an acoustic guitar in a sunlit room with a grand piano behind her",
          caption: "Playing both piano and guitar highlights versatile skills.",
        },
      },
      "grand-tour-scene": {
        0: {
          src: "/koza-scenes/l099-grammar-03.webp",
          alt: "Leo introduces a friend in glasses to Kenji at a cafe booth while Mochi the calico cat naps on a stool",
          caption: "Leo introduces his visiting friend to Kissaten Kohaku's regulars.",
        },
      },
      "n3-escalation-exam-notes": {
        0: {
          src: "/koza-scenes/l099-grammar-04.webp",
          alt: "A student arranges three colored study cards in ascending steps beside an open notebook",
          caption: "Sorting grammar patterns step by step clarifies how each one builds emphasis.",
        },
      },
    },
  },
  "extent-hodo-kurai-kurabete": {
    hero: {
      src: "/koza-scenes/l100-curry-laughter.webp",
      alt: "Leo and Mika laugh together over bowls of homemade curry",
      caption: "They laugh so hard their stomachs hurt while comparing their favorite curry.",
    },
    sections: {
      "hodo-and-kurai-extent": {
        0: {
          src: "/koza-scenes/l100-grammar-01.webp",
          alt: "Audience members laugh with tears in their eyes in a warmly lit theater",
          caption: "A great performance can make an audience laugh until tears form.",
        },
      },
      "hodo-nai-superlative": {
        0: {
          src: "/koza-scenes/l100-grammar-02.webp",
          alt: "A woman in a yukata relaxes in an outdoor footbath overlooking snow-capped Mount Fuji",
          caption: "Few moments feel more relaxing than an open-air soak with a mountain view.",
        },
      },
      "nikurabete-and-yorimo": {
        0: {
          src: "/koza-scenes/l100-grammar-03.webp",
          alt: "A young man compares a snowy mountain village photo and a sunny tropical beach photo at a desk",
          caption: "Holding two contrasting scenes side by side sharpens a comparison.",
        },
      },
      "curry-and-comedy-scene": {
        0: {
          src: "/koza-scenes/l100-grammar-04.webp",
          alt: "Mika stirs a simmering pot of curry on the stove while Leo sets plates of rice on the counter",
          caption: "Homemade curry brings the Lesson 100 celebration together.",
        },
      },
    },
  },
  "scope-koso-kiri-seizei": {
    hero: {
      src: "/koza-scenes/l101-books-and-budget.webp",
      alt: "Leo and Kenji sort books while Mika plans a trip budget at a cafe table",
      caption: "Books, an overdue loan, and a weekend budget bring limits and emphasis into focus.",
    },
    sections: {
      "koso-pinpoint-emphasis": {
        0: {
          src: "/koza-scenes/l101-grammar-01.webp",
          alt: "A determined runner ties his shoelaces along a riverside path at sunrise",
          caption: "Fresh determination sets the focus squarely on today's run.",
        },
      },
      "kiri-unchanged-and-only": {
        0: {
          src: "/koza-scenes/l101-grammar-02.webp",
          alt: "An acoustic guitar leans untouched beside a bookshelf in a beam of afternoon sunlight",
          caption: "Left in the corner, the guitar has remained untouched since last played.",
        },
      },
      "minimum-wa-seizei-narubeku": {
        0: {
          src: "/koza-scenes/l101-grammar-03.webp",
          alt: "A woman packs a compact daypack on a bed beside folded clothes, a coin purse, and a thermos",
          caption: "Packing light keeps a day trip practical and within budget.",
        },
      },
      "hakone-budget-scene": {
        0: {
          src: "/koza-scenes/l101-grammar-04.webp",
          alt: "Leo pulls a colorful comic book from his bag for a delighted Mika at an outdoor cafe table",
          caption: "A long-borrowed manga volume finally makes its way back to Mika.",
        },
      },
    },
  },
  "framing-nitsuite-nitotte-taishite": {
    hero: {
      src: "/koza-scenes/l102-remote-work.webp",
      alt: "Leo considers notes beside a laptop while coworkers discuss a presentation in a meeting room",
      caption: "Leo prepares a presentation about remote work from the perspective of new hires.",
    },
    sections: {
      "nitsuite-vs-nikanshite": {
        0: {
          src: "/koza-scenes/l102-grammar-01.webp",
          alt: "Two researchers examine an unrolled architectural floor plan beside reference books in a library",
          caption: "Detailed research materials frame a focused topic of study.",
        },
      },
      "nitotte-standpoint": {
        0: {
          src: "/koza-scenes/l102-grammar-02.webp",
          alt: "A young woman works happily on a laptop at a sunny home desk beside a plant and steaming mug",
          caption: "What works best depends on each person's standpoint and routine.",
        },
      },
      "nitaishite-and-toshite": {
        0: {
          src: "/koza-scenes/l102-grammar-03.webp",
          alt: "A hotel receptionist bows warmly across a front desk to two arriving guests with suitcases",
          caption: "Attentive hospitality reflects how someone acts toward guests in their professional role.",
        },
      },
      "remote-work-workshop-scene": {
        0: {
          src: "/koza-scenes/l102-grammar-04.webp",
          alt: "Leo smiles beside a bar-chart screen as his manager and colleague applaud in a bright conference room",
          caption: "Leo wraps up his remote-work workshop to warm applause.",
        },
      },
    },
  },
  "sources-niyoruto-niyotte-tsujite": {
    hero: {
      src: "/koza-scenes/l103-coffee-magazine.webp",
      alt: "Leo reads a coffee magazine while Kenji points to a map at the cafe table",
      caption: "An article and its survey trace coffee culture through different regions and cafes.",
    },
    sections: {
      "niyoruto-citing-sources": {
        0: {
          src: "/koza-scenes/l103-grammar-01.webp",
          alt: "A commuter on a morning train checks weather icons on her phone while holding a folded umbrella",
          caption: "Checking the forecast gives a reliable source for carrying an umbrella.",
        },
      },
      "niyotte-four-superpowers": {
        0: {
          src: "/koza-scenes/l103-grammar-02.webp",
          alt: "A coffee roaster compares three bowls of light, medium, and dark coffee beans on a wooden counter",
          caption: "Flavor and aroma vary depending on the roast.",
        },
      },
      "tsujite-tooshite-ni-oite": {
        0: {
          src: "/koza-scenes/l103-grammar-03.webp",
          alt: "A smiling woman introduces two bowing friends under blooming cherry trees",
          caption: "People often meet new friends through someone they both know.",
        },
      },
      "coffee-magazine-scene": {
        0: {
          src: "/koza-scenes/l103-grammar-04.webp",
          alt: "Kenji holds open an illustrated coffee book across the cafe counter for Leo and Mika",
          caption: "Kenji shares coffee photography with Leo and Mika at Kohaku.",
        },
      },
    },
  },
  "focus-chuushin-hajime-betsu": {
    hero: {
      src: "/koza-scenes/l104-kichijoji-guide.webp",
      alt: "Leo and Mika sketch a colorful neighborhood map at a cafe table",
      caption: "A guide centered on Kichijoji begins with Inokashira Park and its cafes.",
    },
    sections: {
      "chuushin-and-hajime": {
        0: {
          src: "/koza-scenes/l104-grammar-01.webp",
          alt: "Swan boats float on a sunlit park pond surrounded by leafy trees and neighborhood rooftops",
          caption: "The park pond sits right at the heart of the neighborhood.",
        },
      },
      "betsu-toshite-and-yuumei": {
        0: {
          src: "/koza-scenes/l104-grammar-02.webp",
          alt: "Leo and Mika watch a shopkeeper lift a bamboo steamer lid over hot white buns",
          caption: "Freshly steamed buns make a neighborhood shop famous.",
        },
      },
      "kara-ni-kakete-span": {
        0: {
          src: "/koza-scenes/l104-grammar-03.webp",
          alt: "A local train winds along a twilight coastline from a glowing harbor town toward misty hills",
          caption: "The coastline stretches smoothly from the harbor into the surrounding hills.",
        },
      },
      "kichijoji-guidebook-scene": {
        0: {
          src: "/koza-scenes/l104-grammar-04.webp",
          alt: "Leo photographs a park pond while Mika sketches in a notepad under green trees",
          caption: "Leo and Mika gather sights and notes for their Kichijoji guide.",
        },
      },
    },
  },
  "manner-toorini-komete-furi": {
    hero: {
      src: "/koza-scenes/l105-origami-workshop.webp",
      alt: "Leo and Mika fold paper cranes beside an origami diagram at a workshop",
      caption: "Leo folds a paper crane just as shown in the diagram (図のとおりに).",
    },
    sections: {
      "toorini-exact-match": {
        0: {
          src: "/koza-scenes/l105-grammar-01.webp",
          alt: "A cook places rolled egg into a wooden bento box to match a finished bento beside it",
          caption: "Arranging each item to match the model keeps both bento boxes aligned.",
        },
      },
      "wokomete-and-marude": {
        0: {
          src: "/koza-scenes/l105-grammar-02.webp",
          alt: "A woman ties a red satin ribbon around a gift box beside a vase of cherry blossoms",
          caption: "Careful wrapping puts warm feeling into a handmade gift.",
        },
      },
      "furi-and-ninareru": {
        0: {
          src: "/koza-scenes/l105-grammar-03.webp",
          alt: "A drowsy young man holds a hardcover book in front of his face on a sofa as a roommate walks past",
          caption: "Holding up a book makes it look as if he is still studying.",
        },
      },
      "origami-crane-scene": {
        0: {
          src: "/koza-scenes/l105-grammar-04.webp",
          alt: "A smiling coworker accepts a glass jar of colorful paper cranes from Leo and Mika by a sunny window",
          caption: "Folded paper cranes carry thoughtful wishes to a colleague.",
        },
      },
    },
  },
  "tendencies-darake-gachi-ppoi": {
    hero: {
      src: "/koza-scenes/l106-muddy-hike.webp",
      alt: "Leo sneezes into a tissue while returning from a muddy hike with Mika",
      caption: "After a rainy hike, Leo is covered in mud and feels a little under the weather.",
    },
    sections: {
      "darake-messy-abundance": {
        0: {
          src: "/koza-scenes/l106-grammar-01.webp",
          alt: "Two pairs of muddy hiking boots sit on a tiled entryway step beside an umbrella and brush",
          caption: "Trail mud covers the boots after a wet hike.",
        },
      },
      "gachi-vs-gimi": {
        0: {
          src: "/koza-scenes/l106-grammar-02.webp",
          alt: "A woman in a knit cardigan warms her hands around a steaming mug by a rainy window",
          caption: "A warm drink helps when someone feels the first hint of a chill.",
        },
      },
      "ppoi-and-teki": {
        0: {
          src: "/koza-scenes/l106-grammar-03.webp",
          alt: "An architect in glasses inspects a wooden scale model of a modern house in a bright studio",
          caption: "Clean lines give the scale model a practical, modern feel.",
        },
      },
      "mt-takao-hike-scene": {
        0: {
          src: "/koza-scenes/l106-grammar-04.webp",
          alt: "Kenji brings a tray of steaming lemon-ginger tea to Leo and Mika with dry towels at a cafe booth",
          caption: "Hot ginger tea helps Leo and Mika warm up after their rainy hike.",
        },
      },
    },
  },
  "suitability-muke-muki-ppanashi": {
    hero: {
      src: "/koza-scenes/l107-bookstore-choice.webp",
      alt: "Leo and Mika compare books at a bookstore shelf",
      caption: "Leo looks for a textbook designed for beginners (初心者向け).",
    },
    sections: {
      "muke-vs-muki": {
        0: {
          src: "/koza-scenes/l107-grammar-01.webp",
          alt: "A mother and young daughter admire a small yellow polka-dot apron in a kitchenware shop",
          caption: "A child-sized apron is designed specifically with young cooks in mind.",
        },
      },
      "ppanashi-left-unchecked": {
        0: {
          src: "/koza-scenes/l107-grammar-02.webp",
          alt: "A floor lamp and television glow in an empty living room beside an open door at dusk",
          caption: "Both the lamp and television have been left on in the empty room.",
        },
      },
      "tebakari-and-bakaride": {
        0: {
          src: "/koza-scenes/l107-grammar-03.webp",
          alt: "A young man lounges among comic books and snacks while a study binder sits closed on his desk",
          caption: "Reading comics all afternoon leaves his study binder untouched.",
        },
      },
      "bookstore-and-fridge-scene": {
        0: {
          src: "/koza-scenes/l107-grammar-04.webp",
          alt: "Mika points with a laugh at a slightly ajar refrigerator door while Leo hurries over holding a book",
          caption: "An open refrigerator door catches Leo off guard back at his apartment.",
        },
      },
    },
  },
  "compound-verbs-part-1": {
    hero: {
      src: "/koza-scenes/l108-jumbo-ramen.webp",
      alt: "Leo tackles a huge ramen bowl as Mika and the cook look on",
      caption: "Leo attempts to finish every last bite of a jumbo ramen bowl (食べ切る).",
    },
    sections: {
      "kiru-and-kirenai": {
        0: {
          src: "/koza-scenes/l108-grammar-01.webp",
          alt: "A smiling runner breaks through a white finish tape under golden autumn trees",
          caption: "Crossing the finish tape marks running the entire distance to the end.",
        },
      },
      "ageru-and-naosu": {
        0: {
          src: "/koza-scenes/l108-grammar-02.webp",
          alt: "A woodworker sands the curved armrest of a handcrafted wooden chair in a sunlit workshop",
          caption: "Careful finishing touches bring a piece of work to completion.",
        },
      },
      "au-mutual-action": {
        0: {
          src: "/koza-scenes/l108-grammar-03.webp",
          alt: "Three colleagues arrange colorful blank sticky notes together on a glass board",
          caption: "Sharing ideas side by side helps a team build a plan together.",
        },
      },
      "jumbo-ramen-and-proposal-scene": {
        0: {
          src: "/koza-scenes/l108-grammar-04.webp",
          alt: "Leo and a colleague clink coffee cups beside a bound stack of completed proposal pages at sunset",
          caption: "Teamwork brings the revised proposal cleanly across the finish line.",
        },
      },
    },
  },
  "compound-verbs-part-2": {
    hero: {
      src: "/koza-scenes/l109-rainy-novel.webp",
      alt: "Leo pauses over an open novel by a rain-streaked cafe window",
      caption: "A half-read mystery novel (読みかけの本) leaves Leo deep in thought (考え込む).",
    },
    sections: {
      "komu-depth-and-inward": {
        0: {
          src: "/koza-scenes/l109-grammar-01.webp",
          alt: "Leo tucks a folded booklet into his backpack pocket while commuters board a morning train",
          caption: "Both boarding a train and slipping a book into a bag move inward.",
        },
      },
      "kakeru-half-done-and-verge": {
        0: {
          src: "/koza-scenes/l109-grammar-02.webp",
          alt: "A half-eaten slice of strawberry shortcake sits beside a teacup and an open novel with a bookmark",
          caption: "Both the cake and the book pause halfway through.",
        },
      },
      "toosu-and-gatai": {
        0: {
          src: "/koza-scenes/l109-grammar-03.webp",
          alt: "A student closes a thick completed workbook with a relieved smile under a warm desk lamp at night",
          caption: "Seeing a long workbook all the way through brings quiet satisfaction.",
        },
      },
      "mystery-novel-scene": {
        0: {
          src: "/koza-scenes/l109-grammar-04.webp",
          alt: "Mika holds a finger to her lips across a rainy cafe booth while Leo clutches his mystery novel",
          caption: "Mika stops herself just short of giving away the mystery's ending.",
        },
      },
    },
  },
  "intent-wazato-wazawaza-tsui": {
    hero: {
      src: "/koza-scenes/l110-mochi-pen.webp",
      alt: "Mochi pushes a pen off the cafe counter as Leo watches and Kenji offers a muffin",
      caption: "Did Mochi push that pen on purpose (わざと), or was it an accident?",
    },
    sections: {
      "wazato-vs-wazawaza": {
        0: {
          src: "/koza-scenes/l110-grammar-01.webp",
          alt: "A smiling friend in a yellow raincoat hands a small gift bag to Leo at his doorway in the rain",
          caption: "Coming by in the rain shows someone kindly going out of their way.",
        },
      },
      "tsui-and-futo": {
        0: {
          src: "/koza-scenes/l110-grammar-02.webp",
          alt: "Leo glances up at a crescent moon along a quiet twilight street as a thought crosses his mind",
          caption: "A sudden thought can surface unbidden on a quiet walk home.",
        },
      },
      "mochi-pen-scene": {
        0: {
          src: "/koza-scenes/l110-grammar-03.webp",
          alt: "Leo crouches to pick up a fallen blue pen from the cafe floor while Mochi sits innocently nearby and Mika laughs",
          caption: "Leo retrieves his pen while Mochi looks perfectly innocent.",
        },
      },
      "n3-adverb-check-tips": {
        0: {
          src: "/koza-scenes/l110-grammar-04.webp",
          alt: "A young man wearing headphones listens attentively at a sunlit desk with a laptop and open notebook",
          caption: "Listening for how a sentence ends helps distinguish intention adverbs.",
        },
      },
    },
  },
  "spoken-nuance-tamono-kke": {
    hero: {
      src: "/koza-scenes/l111-photo-album.webp",
      alt: "Kenji shares an old photo album with Leo and Mika over coffee",
      caption: "Kenji reminisces about the Kichijoji he used to know (よく行ったものだ).",
    },
    sections: {
      "tamono-da-nostalgia": {
        0: {
          src: "/koza-scenes/l111-grammar-01.webp",
          alt: "Two children in straw hats carry butterfly nets across a small wooden bridge over a summer stream",
          caption: "Fond memories look back on habits from summers long ago.",
        },
      },
      "kke-and-ndatte": {
        0: {
          src: "/koza-scenes/l111-grammar-02.webp",
          alt: "A woman outside a train station checks her wristwatch while trying to recall an appointment time",
          caption: "Pausing to double-check a fuzzy memory is a natural part of conversation.",
        },
      },
      "janai-and-nodeshouka": {
        0: {
          src: "/koza-scenes/l111-grammar-03.webp",
          alt: "Leo and Mika smile in pleasant surprise upon spotting a vintage blue teapot at a park flea market",
          caption: "An unexpected find prompts an exclamation of pleasant surprise.",
        },
      },
      "photo-album-scene": {
        0: {
          src: "/koza-scenes/l111-grammar-04.webp",
          alt: "Leo and Mika hold a faded sepia street photograph while looking out Kissaten Kohaku's window",
          caption: "An old snapshot invites a look at how the neighborhood has changed.",
        },
      },
    },
  },
  "vagueness-nanka-ittai-nakanaka": {
    hero: {
      src: "/koza-scenes/l112-n3-celebration.webp",
      alt: "Leo smiles modestly as Mika and Kenji celebrate with coffee and cake",
      caption: "A modest response to a compliment closes Leo's N3 celebration at Kohaku.",
    },
    sections: {
      "nanka-nante-nado-kananika": {
        0: {
          src: "/koza-scenes/l112-grammar-01.webp",
          alt: "A young man offers a bottle of green tea from a small bag to a friend on a shaded park bench",
          caption: "Offering a casual drink or example keeps an invitation relaxed.",
        },
      },
      "ittai-what-on-earth": {
        0: {
          src: "/koza-scenes/l112-grammar-02.webp",
          alt: "A puzzled young man peers at tissue paper and an antique brass key inside an open parcel box",
          caption: "A mysterious package invites an emphatic question about what it could be.",
        },
      },
      "positive-vs-negative-nakanaka": {
        0: {
          src: "/koza-scenes/l112-grammar-03.webp",
          alt: "A hobbyist painter in an apron steps back from a wooden easel admiring a colorful mountain painting",
          caption: "Stepping back reveals a painting that turned out surprisingly well.",
        },
      },
      "n3-graduation-scene": {
        0: {
          src: "/koza-scenes/l112-grammar-04.webp",
          alt: "Seen through Kissaten Kohaku's glowing twilight window, Leo, Mika, and Kenji clink coffee mugs while Mochi sits on the ledge",
          caption: "A warm toast at Kissaten Kohaku celebrates completing JLPT N3.",
        },
      },
    },
  },
  "surviving-conference-room-keigo": {
    hero: {
      src: "/koza-scenes/l113-conference-rehearsal.webp",
      alt: "Leo bows beside his manager in a conference room",
      caption: "Leo rehearses for a client presentation and learns the elevator model of keigo.",
    },
    sections: {
      "elevator-model-uchi-soto": {
        0: {
          src: "/koza-scenes/l113-grammar-01.webp",
          alt: "Leo and his colleague Sato chat outside a glass-walled meeting room in a sunlit office corridor",
          caption: "Whether someone counts as in-group or out-group determines which polite register to choose.",
        },
      },
      "o-negau-formal-requests": {
        0: {
          src: "/koza-scenes/l113-grammar-02.webp",
          alt: "A polite receptionist presents an open signature folder and pen to a smiling visitor at a wooden counter",
          caption: "Crisp official requests invite a visitor to sign or follow building etiquette.",
        },
      },
      "tamae-superior-command": {
        0: {
          src: "/koza-scenes/l113-grammar-03.webp",
          alt: "Manager Takahashi smiles encouragingly across his desk at Leo holding a presentation binder",
          caption: "A warm, old-fashioned directive from a mentor expresses encouraging authority.",
        },
      },
      "conference-room-4b-scene": {
        0: {
          src: "/koza-scenes/l113-grammar-04.webp",
          alt: "Leo bows politely and offers a presentation folder with both hands to an arriving client executive beside Manager Takahashi",
          caption: "Greeting an external guest flips the company team into humble in-group phrasing.",
        },
      },
    },
  },
  "respectful-humble-baito-keigo": {
    hero: {
      src: "/koza-scenes/l114-keigo-coffee.webp",
      alt: "Leo serves coffee to Mika during a polite speech practice",
      caption: "Leo practices serving a client without accidentally elevating the coffee.",
    },
    sections: {
      "core-irregular-pairs": {
        0: {
          src: "/koza-scenes/l114-grammar-01.webp",
          alt: "Leo smiles at his open laptop beside his leather briefcase at a sunlit office desk",
          caption: "Irregular respectful and humble verb pairs distinguish the client's actions from your own.",
        },
      },
      "productive-keigo-templates": {
        0: {
          src: "/koza-scenes/l114-grammar-02.webp",
          alt: "Leo carries a heavy tan travel bag through a bright office lobby for an appreciative older visitor",
          caption: "Humble and grateful templates frame helpful offers and appreciation cleanly.",
        },
      },
      "double-keigo-and-baito-keigo": {
        0: {
          src: "/koza-scenes/l114-grammar-03.webp",
          alt: "Leo grins sheepishly beside stacked folders in an office lounge while Mika laughs warmly across the table",
          caption: "Catching double honorifics and part-time-job phrasing keeps business speech natural.",
        },
      },
      "vip-rehearsal-scene": {
        0: {
          src: "/koza-scenes/l114-grammar-04.webp",
          alt: "Mika wearing oversized sunglasses role-plays a picky VIP client on an office lounge sofa while Leo practices with his briefcase",
          caption: "Practicing with Mika helps Leo smooth out every respectful and humble exchange.",
        },
      },
    },
  },
  "cushion-words-business-emails": {
    hero: {
      src: "/koza-scenes/l115-client-email.webp",
      alt: "Leo and Mika work on an email together at a laptop",
      caption: "Mika helps Leo soften a client email with a diplomatic cushion.",
    },
    sections: {
      "cushion-words-and-email-anatomy": {
        0: {
          src: "/koza-scenes/l115-grammar-01.webp",
          alt: "An office worker types calmly at a wooden desk beside green tea and a pastel desk calendar",
          caption: "Thoughtful cushion phrases soften schedule checks and deadline requests.",
        },
      },
      "kaneru-diplomatic-no": {
        0: {
          src: "/koza-scenes/l115-grammar-02.webp",
          alt: "A poised staff member bows gently across a wooden counter while explaining a policy to an understanding visitor",
          caption: "A diplomatic refusal conveys regretful inability without sounding blunt.",
        },
      },
      "kanenai-risk-warning": {
        0: {
          src: "/koza-scenes/l115-grammar-03.webp",
          alt: "Leo and a colleague examine red and orange warning bars on an office monitor with serious expressions",
          caption: "Warning that a rushed schedule could cause trouble highlights a real risk.",
        },
      },
      "client-email-scene": {
        0: {
          src: "/koza-scenes/l115-grammar-04.webp",
          alt: "Leo and Mika smile joyfully beside an open laptop and iced coffees at a sunlit cafe table",
          caption: "Pairing a polite refusal with a constructive alternative wins a warm client reply.",
        },
      },
    },
  },
  "classic-negatives-zaru-o-enai": {
    hero: {
      src: "/koza-scenes/l116-elevator-notice.webp",
      alt: "Leo reads an elevator repair notice beside a staircase",
      caption: "A building notice leaves Leo with no choice but to take the stairs.",
    },
    sections: {
      "classical-nu-and-nebanaranai": {
        0: {
          src: "/koza-scenes/l116-grammar-01.webp",
          alt: "A hiker with a daypack smiles at a scenic wooden detour bridge over a stream beside a closed path barrier",
          caption: "An unforeseen detour can turn into a memorable moment on a trip.",
        },
      },
      "zaru-o-enai-no-choice": {
        0: {
          src: "/koza-scenes/l116-grammar-02.webp",
          alt: "A young man with a cooling strip on his forehead holds a warm mug in bed while looking at a closed suitcase by the door",
          caption: "Sudden illness can leave someone with no choice but to cancel a planned trip.",
        },
      },
      "yorihokanai-last-resort": {
        0: {
          src: "/koza-scenes/l116-grammar-03.webp",
          alt: "A commuter walks toward a glowing yellow taxi outside a shuttered suburban station at night",
          caption: "After the last train leaves, taking a cab becomes the only option left.",
        },
      },
      "elevator-repair-scene": {
        0: {
          src: "/koza-scenes/l116-grammar-04.webp",
          alt: "Leo and Sato climb a sunlit office stairwell together with determined smiles",
          caption: "With the elevator out of service, Leo and Sato tackle the seven-flight climb together.",
        },
      },
    },
  },
  "will-not-and-cannot-afford-n2": {
    hero: {
      src: "/koza-scenes/l117-taxi-or-walk.webp",
      alt: "Leo considers a taxi on a rainy city street at night",
      caption: "After a long night, Leo weighs taking a taxi against walking home.",
    },
    sections: {
      "mai-and-youka-maika": {
        0: {
          src: "/koza-scenes/l117-grammar-01.webp",
          alt: "Leo stands with hands in his jacket pockets outside an evening shop window, torn over a pair of colorful sneakers on display",
          caption: "Wavering in front of a shop window captures being torn between buying or walking away.",
        },
      },
      "tewa-irarenai-urgency": {
        0: {
          src: "/koza-scenes/l117-grammar-02.webp",
          alt: "Leo sets his phone face-down under a warm desk lamp and opens a study notebook with determination",
          caption: "With an exam approaching, there is no time to keep procrastinating.",
        },
      },
      "tewa-naranai-moral-rule": {
        0: {
          src: "/koza-scenes/l117-grammar-03.webp",
          alt: "Commuters wait behind yellow tactile paving blocks at a rain-slicked dusk crosswalk while traffic passes",
          caption: "Formal prohibitions express rules that must not be broken even when in a hurry.",
        },
      },
      "late-night-drizzle-scene": {
        0: {
          src: "/koza-scenes/l117-grammar-04.webp",
          alt: "Manager Takahashi smiles across a bright conference table at refreshed Leo and Sato beside morning coffee mugs",
          caption: "Starting Saturday's workshop refreshed puts last night's crunch behind the team.",
        },
      },
    },
  },
  "cant-help-it-naranai-tamaranai": {
    hero: {
      src: "/koza-scenes/l118-exam-results.webp",
      alt: "Leo checks a laptop while Mika watches eagerly over coffee",
      caption: "Leo can hardly contain his curiosity while checking his exam results.",
    },
    sections: {
      "tenaranai-vs-tetamaranai": {
        0: {
          src: "/koza-scenes/l118-grammar-01.webp",
          alt: "Leo happily sips a frosty glass of iced barley tea at a shaded outdoor stand on a bright summer afternoon",
          caption: "Stepping out of midsummer heat makes a cold glass of barley tea irresistible.",
        },
      },
      "naidewa-irarenai": {
        0: {
          src: "/koza-scenes/l118-grammar-02.webp",
          alt: "Mika smiles tenderly while photographing calico cat Mochi curled asleep on a living-room cushion",
          caption: "A peacefully sleeping cat makes it impossible to resist taking a photo.",
        },
      },
      "nuku-grit-to-the-end": {
        0: {
          src: "/koza-scenes/l118-grammar-03.webp",
          alt: "Leo smiles with quiet pride at his sunlit desk beside tall stacks of tab-marked study notebooks",
          caption: "Steady effort carried all the way through brings quiet satisfaction at dawn.",
        },
      },
      "exam-results-scene": {
        0: {
          src: "/koza-scenes/l118-grammar-04.webp",
          alt: "Kenji beams behind his siphon brewer as Leo and Mika raise porcelain coffee cups in celebration at Kissaten Kohaku",
          caption: "Kenji, Mika, and Leo celebrate months of perseverance paying off.",
        },
      },
    },
  },
  "getting-by-without-n2": {
    hero: {
      src: "/koza-scenes/l119-printer-jam.webp",
      alt: "Leo pulls a sheet of paper from a jammed office printer",
      caption: "Leo clears the printer jam without having to call IT.",
    },
    sections: {
      "nakutesumu-zunisu-mu": {
        0: {
          src: "/koza-scenes/l119-grammar-01.webp",
          alt: "A relieved young man steps out onto a sunlit station plaza as rainclouds part, his folded umbrella still tucked in his bag",
          caption: "Clearing skies right before the station let him get by without opening an umbrella.",
        },
      },
      "kotonaku-never-once": {
        0: {
          src: "/koza-scenes/l119-grammar-02.webp",
          alt: "A woman in a coral running jacket jogs steadily along an autumn riverside path lined with golden ginkgo trees",
          caption: "Consistent daily training continues steadily without skipping a single day.",
        },
      },
      "nukide-and-mokamawazu": {
        0: {
          src: "/koza-scenes/l119-grammar-03.webp",
          alt: "Two reunited friends hug joyfully in a sunlit public square while commuters walk past around them",
          caption: "Overjoyed friends embrace at their reunion without minding the crowd around them.",
        },
      },
      "printer-jam-and-mochi-scene": {
        0: {
          src: "/koza-scenes/l119-grammar-04.webp",
          alt: "Calico cat Mochi naps across Leo's laptop keyboard at Kissaten Kohaku's counter while Leo watches in amusement and Kenji chuckles",
          caption: "Mochi curls up across Leo's keyboard without caring a bit that he is taking notes.",
        },
      },
    },
  },
  "possible-impossible-eru-kkonai": {
    hero: {
      src: "/koza-scenes/l120-train-delay.webp",
      alt: "Mika shows Leo a train delay on her phone at a cafe",
      caption: "Leo and Mika debate whether a train delay is possible in clear weather.",
    },
    sections: {
      "eru-uru-and-enai": {
        0: {
          src: "/koza-scenes/l120-grammar-01.webp",
          alt: "Two colleagues carefully cross-check color-coded diagram sheets together at a sunlit office table",
          caption: "Careful verification guards against everyday human slips while ruling out impossible errors.",
        },
      },
      "kkonai-no-chance": {
        0: {
          src: "/koza-scenes/l120-grammar-02.webp",
          alt: "A young man holds a basket of folded laundry inside a balcony glass door with a wry smile as heavy rain pours outside",
          caption: "With rain pouring that hard outside, there is not a chance the laundry will dry.",
        },
      },
      "nakuwanai-hedged-yes": {
        0: {
          src: "/koza-scenes/l120-grammar-03.webp",
          alt: "Leo and Mika stroll comfortably with canvas tote bags along a sunlit tree-lined Kichijōji street",
          caption: "On a pleasant afternoon, a twenty-minute walk from the station is far from unmanageable.",
        },
      },
      "clear-sky-delay-scene": {
        0: {
          src: "/koza-scenes/l120-grammar-04.webp",
          alt: "Leo rests both hands on a thick stack of bound pages with a sheepish grin while Mika laughs across the booth and Kenji smiles",
          caption: "Skimming the headings in thirty minutes may be conceivable, even if mastering every page is not.",
        },
      },
    },
  },
  "strong-negatives-mattaku-rokuni": {
    hero: {
      src: "/koza-scenes/l121-flat-pack-shelf.webp",
      alt: "Leo puzzles over a half-assembled shelf while Mika holds the instructions",
      caption: "Leo struggles with flat-pack furniture after barely reading the manual.",
    },
    sections: {
      "chittomo-mattaku-sukoshimo": {
        0: {
          src: "/koza-scenes/l121-grammar-01.webp",
          alt: "Leo holds a small green watering can by a sunlit window, peering puzzledly at a tiny potted sprout",
          caption: "Despite daily watering, the tiny sprout refuses to grow even a little.",
        },
      },
      "rokuni-nai-insufficient": {
        0: {
          src: "/koza-scenes/l121-grammar-02.webp",
          alt: "A flustered host greets arriving friends at an apartment door while cushions and books lie scattered behind him",
          caption: "Welcoming guests before tidying the room properly leads to a sheepish greeting.",
        },
      },
      "counter-toshite-nai": {
        0: {
          src: "/koza-scenes/l121-grammar-03.webp",
          alt: "Kenji pours hot water from a copper gooseneck kettle into a glass coffee dripper under warm cafe lamps",
          caption: "Careful craft ensures that not a single cup is brewed carelessly.",
        },
      },
      "flatpack-bookshelf-scene": {
        0: {
          src: "/koza-scenes/l121-grammar-04.webp",
          alt: "Leo and Mika smile proudly beside a sturdy assembled wooden bookshelf neatly filled with books",
          caption: "Following the steps in order produces a rock-solid shelf with zero leftover screws.",
        },
      },
    },
  },
  "merely-and-far-from-dokoroka": {
    hero: {
      src: "/koza-scenes/l122-office-deadlines.webp",
      alt: "Leo chats with coworkers near an office desk piled with papers",
      caption: "Buried in deadlines, Leo is far from being able to take a vacation.",
    },
    sections: {
      "nisuginai-deshikanai-nomi": {
        0: {
          src: "/koza-scenes/l122-grammar-01.webp",
          alt: "A presenter rests his hands beside a printed circle chart showing one tiny highlighted slice of a much larger whole",
          caption: "Formal modesty frames an early finding as merely a small fraction of the whole.",
        },
      },
      "dokoroka-dramatic-contrast": {
        0: {
          src: "/koza-scenes/l122-grammar-02.webp",
          alt: "Commuters pull warm coats and scarves around themselves as autumn leaves swirl along a chilly twilight street",
          caption: "Far from staying warm, the evening turns brisk enough to call for coats and scarves.",
        },
      },
      "dokorodewanai-no-time-for": {
        0: {
          src: "/koza-scenes/l122-grammar-03.webp",
          alt: "A couple sets a woven picnic basket down on their living-room table while watching dark storm clouds through the window",
          caption: "With a storm rolling in outside, an outdoor picnic is completely out of the question.",
        },
      },
      "launch-crunch-scene": {
        0: {
          src: "/koza-scenes/l122-grammar-04.webp",
          alt: "Sato laughs sheepishly beside an open office mini-fridge of pastel ice-cream cups while Leo glances toward busy desks",
          caption: "During launch week, a weekend beach trip has to wait until final testing is done.",
        },
      },
    },
  },
  "mono-family-part-1": {
    hero: {
      src: "/koza-scenes/l123-late-night-wisdom.webp",
      alt: "Kenji shares a conversation with Leo over siphon coffee at night",
      caption: "Late-night coffee at Kohaku brings out Kenji's old-school wisdom.",
    },
    sections: {
      "monoda-vs-monodewanai": {
        0: {
          src: "/koza-scenes/l123-grammar-01.webp",
          alt: "Mika bows warmly while presenting a ribbon-tied gift box with both hands to Kenji outside a sunlit garden",
          caption: "Even among close friends, everyday courtesy remains worth cherishing.",
        },
      },
      "monogaaru-deep-impression": {
        0: {
          src: "/koza-scenes/l123-grammar-02.webp",
          alt: "A seasoned brass kettle, wooden hand coffee mill, and glass siphon globes gleam softly on Kissaten Kohaku's counter",
          caption: "Tools cared for over decades carry a quiet depth that brand-new ones cannot match.",
        },
      },
      "mono-monodakara-excuses": {
        0: {
          src: "/koza-scenes/l123-grammar-03.webp",
          alt: "Leo looks up sheepishly at colored transit direction arrows outside a busy evening station exit",
          caption: "Taking a wrong transfer at a sprawling station prompts an apologetic explanation.",
        },
      },
      "late-night-kohaku-wisdom-scene": {
        0: {
          src: "/koza-scenes/l123-grammar-04.webp",
          alt: "Kenji serves a caramel custard pudding topped with cream and a cherry to a delighted Mika while Leo laughs beside her",
          caption: "Warm advice and a late-night custard pudding close out a quiet evening at Kohaku.",
        },
      },
    },
  },
  "mono-family-part-2": {
    hero: {
      src: "/koza-scenes/l124-spicy-ramen.webp",
      alt: "A flushed Leo reaches for water after spicy ramen while Mika watches",
      caption: "Leo swears he will never eat that fiery ramen again.",
    },
    sections: {
      "monoka-and-mononara": {
        0: {
          src: "/koza-scenes/l124-grammar-01.webp",
          alt: "A young man rests his chin on folded arms beside a desk globe and coastal postcards while gazing out a sunlit window",
          caption: "Wistful daydreams imagine what one would do if turning back the clock were possible.",
        },
      },
      "monono-formal-although": {
        0: {
          src: "/koza-scenes/l124-grammar-02.webp",
          alt: "Two diners smile over refined plated dishes in a softly lit wooden bistro while an attentive server stands nearby",
          caption: "Even if a bistro is a splurge, impeccable flavor and hospitality make it memorable.",
        },
      },
      "toiumonoda-and-dewanai": {
        0: {
          src: "/koza-scenes/l124-grammar-03.webp",
          alt: "Leo sits calmly at a sunlit studio desk holding a wooden ruler and pencil beside neat pastel layout cards",
          caption: "Quality work is not simply a race for speed; steady precision matters just as much.",
        },
      },
      "ghost-pepper-ramen-scene": {
        0: {
          src: "/koza-scenes/l124-grammar-04.webp",
          alt: "Rosy-cheeked Leo drinks a cold glass of milk in relief at Kissaten Kohaku while Kenji chuckles and Mika smiles teasingly",
          caption: "A tall glass of cold milk rescues Leo after his fiery ramen dare.",
        },
      },
    },
  },
  "koto-family-n2": {
    hero: {
      src: "/koza-scenes/l125-window-seat.webp",
      alt: "Mika smiles at Leo from a sunny cafe window table",
      caption: "As expected of Mika, she arrives early and saves Leo a window seat.",
    },
    sections: {
      "kotoda-and-kotodakara": {
        0: {
          src: "/koza-scenes/l125-grammar-01.webp",
          alt: "A young man in a warm cardigan holds a steaming mug of tea on the edge of his bed beside a glass of water",
          caption: "When fighting off a cold, practical advice points straight to warmth and early rest.",
        },
      },
      "kotoka-and-kotoni": {
        0: {
          src: "/koza-scenes/l125-grammar-02.webp",
          alt: "Mika steps onto a sunlit apartment balcony smiling up at clear blue morning sky after an overnight rainstorm",
          caption: "Stepping out to clear skies after a storm brings a wave of relief.",
        },
      },
      "kotoniha-naranai": {
        0: {
          src: "/koza-scenes/l125-grammar-03.webp",
          alt: "Mika points with a closed pen to color-coded paragraph blocks in a study book while Leo listens attentively",
          caption: "Rushing eyes across a page does not count as understanding how each paragraph connects.",
        },
      },
      "window-seat-study-scene": {
        0: {
          src: "/koza-scenes/l125-grammar-04.webp",
          alt: "Calico cat Mochi sits beside Mika at Kissaten Kohaku's sunny window booth as Leo joins them over morning coffee",
          caption: "Punctual Mika and Mochi welcome Leo to the sunniest table for morning study.",
        },
      },
    },
  },
  "certainty-and-natural-touzen": {
    hero: {
      src: "/koza-scenes/l126-dead-phone.webp",
      alt: "Leo checks his dead phone at a station while Mika looks on",
      caption: "Leo forgot to charge his phone, so its empty battery is no surprise.",
    },
    sections: {
      "nikimatteiru-souinai-hokanaranai": {
        0: {
          src: "/koza-scenes/l126-grammar-01.webp",
          alt: "A groggy young man yawns in bed in bright morning light while an open laptop glows on his desk across the room",
          caption: "Staying up late night after night inevitably makes waking up early a struggle.",
        },
      },
      "motouzen-tetouzen": {
        0: {
          src: "/koza-scenes/l126-grammar-02.webp",
          alt: "A smiling chef bows warmly behind a wooden counter as cheerful regular guests step into a neighborhood restaurant",
          caption: "Warm, attentive hospitality naturally brings regular customers back again and again.",
        },
      },
      "nomo-mottomoda": {
        0: {
          src: "/koza-scenes/l126-grammar-03.webp",
          alt: "Three coworkers look sympathetically at one another beside a freshly wiped blank office whiteboard",
          caption: "When a plan is abruptly reset, it is completely understandable for the team to feel bewildered.",
        },
      },
      "dead-phone-station-scene": {
        0: {
          src: "/koza-scenes/l126-grammar-04.webp",
          alt: "Mika smilingly hands a white portable power bank and cable to a grateful Leo holding his dark-screened phone outside a station",
          caption: "Mika rescues Leo's uncharged phone with a spare battery pack outside the station.",
        },
      },
    },
  },
  "judging-from-kara-miruto": {
    hero: {
      src: "/koza-scenes/l127-bakery-queue.webp",
      alt: "Leo and Mika see a long queue outside a croissant bakery",
      caption: "Judging from the queue and the smell, the new bakery is a hit.",
    },
    sections: {
      "kara-iuto-and-kara-miruto": {
        0: {
          src: "/koza-scenes/l127-grammar-01.webp",
          alt: "A seasoned creative director and Leo compare pastel and deep-blue color swatch fans at a sunlit studio table",
          caption: "Seen through an experienced designer's eyes, subtle color choices reveal room for refinement.",
        },
      },
      "kara-suruto-and-tokoro-o-miruto": {
        0: {
          src: "/koza-scenes/l127-grammar-02.webp",
          alt: "A quiet two-story Japanese house sits with dark upstairs windows under an indigo twilight sky and a soft porch lamp",
          caption: "Darkened upstairs windows offer a clear visual clue that the household is already asleep.",
        },
      },
      "karashite-even-from-one-detail": {
        0: {
          src: "/koza-scenes/l127-grammar-03.webp",
          alt: "Leo and Mika pause happily on a sunny brick sidewalk beside a bakery window piled with golden croissants",
          caption: "Even the buttery aroma drifting outside hints that the new bakery is something special.",
        },
      },
      "new-bakery-line-scene": {
        0: {
          src: "/koza-scenes/l127-grammar-04.webp",
          alt: "Leo and Mika share flaky golden croissants on plates with a smiling Kenji over black coffee at Kissaten Kohaku",
          caption: "Crisp golden croissants prove well worth the splurge alongside Kenji's coffee.",
        },
      },
    },
  },
  "perspective-nishitara-jou": {
    hero: {
      src: "/koza-scenes/l128-remote-work-policy.webp",
      alt: "Leo and colleagues discuss a remote-work policy around a conference table",
      caption: "Leo considers a company policy from a newcomer's perspective.",
    },
    sections: {
      "nishitara-nishireba-shoes": {
        0: {
          src: "/koza-scenes/l128-grammar-01.webp",
          alt: "A slightly nervous new hire in a dark suit listens attentively at his desk as a senior colleague leans over with a folder",
          caption: "Stepping into a newcomer's shoes reveals how well-meant guidance can still feel intimidating.",
        },
      },
      "no-uedewa-and-jou": {
        0: {
          src: "/koza-scenes/l128-grammar-02.webp",
          alt: "A yellow-and-black safety ribbon blocks the glass doorway to a windswept office rooftop terrace under dark storm clouds",
          caption: "From a safety standpoint, closing the rooftop terrace before a storm keeps everyone protected.",
        },
      },
      "to-kangaerareru-and-fuuni": {
        0: {
          src: "/koza-scenes/l128-grammar-03.webp",
          alt: "Leo smiles thoughtfully at his sunlit desk over three colorful guide pages illustrated with clock, house, and chat icons",
          caption: "Formatting complex rules with friendly visual examples makes them approachable for everyone.",
        },
      },
      "flextime-policy-scene": {
        0: {
          src: "/koza-scenes/l128-grammar-04.webp",
          alt: "Manager Takahashi nods approvingly as Leo and Sato smile over an open icon-illustrated handbook by an office window",
          caption: "Adding practical Q&A scenarios turns a dry regulation into a reassuring team guide.",
        },
      },
    },
  },
  "apparently-and-fear-osore": {
    hero: {
      src: "/koza-scenes/l129-typhoon-forecast.webp",
      alt: "Leo and Mochi watch stormy weather from a cafe window",
      caption: "A typhoon forecast and Mochi's watchful gaze hint at the coming storm.",
    },
    sections: {
      "douyara-osoraku-tokade": {
        0: {
          src: "/koza-scenes/l129-grammar-01.webp",
          alt: "Seen through a car windshield at dusk, red brake lights stretch along a congested highway beneath dark purple storm clouds",
          caption: "Gathering clouds and backed-up traffic suggest an evening delay is likely.",
        },
      },
      "osore-ga-aru-formal-warning": {
        0: {
          src: "/koza-scenes/l129-grammar-02.webp",
          alt: "A shopkeeper brings wooden display baskets indoors along a covered arcade while commuters hurry past with closed umbrellas",
          caption: "Early storm warnings prompt neighborhood shops to prepare before heavy rain arrives.",
        },
      },
      "ge-and-kanoyouni": {
        0: {
          src: "/koza-scenes/l129-grammar-03.webp",
          alt: "A young woman on a lantern-lit rainy sidewalk glances back over her shoulder with a wistful expression",
          caption: "A lingering backward glance conveys unspoken emotion without a single word.",
        },
      },
      "typhoon-window-scene": {
        0: {
          src: "/koza-scenes/l129-grammar-04.webp",
          alt: "Kenji offers a cat treat on a small dish to calico cat Mochi while Leo and Mika laugh beside their siphon coffee",
          caption: "Mochi's solemn gaze out the window turns out to be a plea for one extra treat.",
        },
      },
    },
  },
  "precisely-because-dakeni": {
    hero: {
      src: "/koza-scenes/l130-anniversary-coffee.webp",
      alt: "Kenji pours coffee for Leo at the cafe counter",
      caption: "Kenji's carefully prepared specialty blend reflects decades of experience.",
    },
    sections: {
      "dakeatte-and-dakenokotowaaru": {
        0: {
          src: "/koza-scenes/l130-grammar-01.webp",
          alt: "Mika and Leo smile beside glistening bowls of fresh salmon roe and sea urchin at a sunny coastal harbor stall",
          caption: "At a bustling fishing harbor, the seafood lives right up to its reputation for freshness.",
        },
      },
      "dakeni-all-the-more": {
        0: {
          src: "/koza-scenes/l130-grammar-02.webp",
          alt: "Leo strolls with a camera down a sunlit brick neighborhood alley lined with potted flowers and lanterns",
          caption: "Exploring a neighborhood on foot brings its quiet local charm into view.",
        },
      },
      "karakoso-and-tekoso": {
        0: {
          src: "/koza-scenes/l130-grammar-03.webp",
          alt: "Leo and Mika savor fragrant steam rising from delicate porcelain coffee cups inside Kissaten Kohaku",
          caption: "Years of patient practice shine through in the aroma of a milestone roast.",
        },
      },
      "anniversary-roast-scene": {
        0: {
          src: "/koza-scenes/l130-grammar-04.webp",
          alt: "Kenji rests a hand gratefully over his heart beside an anniversary flower bouquet across the counter from smiling Leo and Mika",
          caption:
            "Overcoming tough days makes every regular's enjoyment of the 30th-anniversary blend all the sweeter.",
        },
      },
    },
  },
  "worth-it-kai-sekkaku-semete": {
    hero: {
      src: "/koza-scenes/l131-takao-sunrise.webp",
      alt: "Leo and Mika watch the sunrise above misty mountains",
      caption: "A brief sunrise makes the misty climb up Mount Takao worthwhile.",
    },
    sections: {
      "kai-ga-aru-and-dakewa": {
        0: {
          src: "/koza-scenes/l131-grammar-01.webp",
          alt: "Leo and Mika climb misty stone steps among tall cedar trees in cool pre-dawn mountain twilight",
          caption: "Setting out before dawn puts steady effort into chasing the mountain view.",
        },
      },
      "dakemashida-and-madashimo": {
        0: {
          src: "/koza-scenes/l131-grammar-02.webp",
          alt: "A slightly damp young man unlocks his front door with a relieved smile just as rain begins to fall",
          caption: "Getting caught in light rain right near home feels lucky compared with a long soak.",
        },
      },
      "sekkaku-and-semete": {
        0: {
          src: "/koza-scenes/l131-grammar-03.webp",
          alt: "Leo reads an open paperback novel peacefully under a warm bedside lamp before going to sleep",
          caption: "Even on busy days, reading for ten quiet minutes before bed keeps a good habit alive.",
        },
      },
      "sunrise-hike-scene": {
        0: {
          src: "/koza-scenes/l131-grammar-04.webp",
          alt: "Leo and Mika in hiking jackets happily eat steaming bowls of grated-yam soba at an open-air mountain stall",
          caption: "Hot summit soba rewards an early-morning climb well worth the effort.",
        },
      },
    },
  },
  "now-that-ijouwa-karaniwa": {
    hero: {
      src: "/koza-scenes/l132-half-marathon.webp",
      alt: "Leo and Mika examine a running event flyer on a park bench",
      caption: "Signing up for a half-marathon means committing to finish.",
    },
    sections: {
      "ijouwa-and-karaniwa": {
        0: {
          src: "/koza-scenes/l132-grammar-01.webp",
          alt: "Leo clicks his laptop trackpad showing a green checkmark while Sato pumps her fist cheerfully beside him",
          caption: "Once registration is confirmed, there is no turning back from training seriously.",
        },
      },
      "uewa-formal-now-that": {
        0: {
          src: "/koza-scenes/l132-grammar-02.webp",
          alt: "A newly appointed team leader stands resolutely at the head of a sunlit meeting table surrounded by supportive colleagues",
          caption: "Stepping into a leadership role inspires firm resolve to meet the team's trust.",
        },
      },
      "sorenara-logical-pivot": {
        0: {
          src: "/koza-scenes/l132-grammar-03.webp",
          alt: "Leo and Mika relax over warm lattes beside a rain-dappled cafe window as sunbeams break through outside",
          caption: "Hearing that the rain will clear soon makes lingering over coffee the natural choice.",
        },
      },
      "half-marathon-scene": {
        0: {
          src: "/koza-scenes/l132-grammar-04.webp",
          alt: "Leo, Sato, and Mika jog lightly side by side in windbreakers along the sunny path beside Inokashira Pond",
          caption: "With Mika pacing the first lap, half-marathon training kicks off around the pond.",
        },
      },
    },
  },
  "unless-and-bad-if-n2": {
    hero: {
      src: "/koza-scenes/l133-late-night-debugging.webp",
      alt: "Leo and a colleague work on a computer late at night",
      caption: "A stubborn bug keeps Leo debugging late into the night.",
    },
    sections: {
      "naikotoniha-and-kagiri": {
        0: {
          src: "/koza-scenes/l133-grammar-01.webp",
          alt: "Leo stands inside an empty sunlit hardwood apartment looking attentively out the balcony window",
          caption: "Inspecting an apartment with your own eyes comes before signing any lease.",
        },
      },
      "youdewa-and-teitewa": {
        0: {
          src: "/koza-scenes/l133-grammar-02.webp",
          alt: "A groggy young man in a crooked tie scrambles to put on his shoes and grab his work bag in morning sunlight",
          caption: "Cutting mornings that close every day risks eventually missing an important meeting.",
        },
      },
      "tewa-repetitive-and-conditional": {
        0: {
          src: "/koza-scenes/l133-grammar-03.webp",
          alt: "A student pauses calmly with clasped hands beside stacked textbooks and a warm mug at a lamp-lit night desk",
          caption: "Taking a steady breath breaks the restless cycle of opening and closing textbooks.",
        },
      },
      "late-night-debug-scene": {
        0: {
          src: "/koza-scenes/l133-grammar-04.webp",
          alt: "Refreshed Leo and Sato smile brightly together beside an office monitor displaying a clean green status bar",
          caption: "Fresh morning eyes pinpoint the bug in ten minutes after a good night's sleep.",
        },
      },
    },
  },
  "whether-or-nishiro-toshitemo": {
    hero: {
      src: "/koza-scenes/l134-picnic-backup.webp",
      alt: "Leo and Mika check a rainy forecast while planning a picnic",
      caption: "Whether the weather cooperates or not, the picnic has a backup plan.",
    },
    sections: {
      "niseyo-nishiro-nishitemo": {
        0: {
          src: "/koza-scenes/l134-grammar-01.webp",
          alt: "Leo holds a smartphone while he and Mika smile over illustrated bento and pasta menu cards at a wooden table",
          caption: "Whether choosing Japanese or Western food, booking the table early comes first.",
        },
      },
      "toshitemo-even-assuming": {
        0: {
          src: "/koza-scenes/l134-grammar-02.webp",
          alt: "Two friends walk along a wide lamp-lit park path at dusk rather than taking a dim narrow stone-step shortcut",
          caption: "Even if the well-lit avenue is a slight detour, choosing the safer path pays off.",
        },
      },
      "tomo-literary-even-if": {
        0: {
          src: "/koza-scenes/l134-grammar-03.webp",
          alt: "Three hikers in colorful windbreakers climb steadily together along a sunlit mountain ridge trail",
          caption: "No matter how steep the climb ahead may be, teammates help one another through.",
        },
      },
      "rainproof-picnic-scene": {
        0: {
          src: "/koza-scenes/l134-grammar-04.webp",
          alt: "Sato, Leo, and Mika smile beside woven baskets of sandwiches in a sunny upstairs cafe room overlooking park trees",
          caption: "Reserving an upstairs park-side cafe guarantees a cheerful gathering rain or shine.",
        },
      },
    },
  },
  "regardless-and-excluding-n2": {
    hero: {
      src: "/koza-scenes/l135-art-contest.webp",
      alt: "Leo and Mika look at a colorful art contest flyer",
      caption: "A community art contest welcomes entries regardless of age or experience.",
    },
    sections: {
      "nikakawarazu-wotowazu-nimokakawarazu": {
        0: {
          src: "/koza-scenes/l135-grammar-01.webp",
          alt: "Volunteers of different ages plant marigolds and pansies together in sunny raised park flowerbeds",
          caption: "Community gardening welcomes neighbors regardless of age or background.",
        },
      },
      "wonozoite-and-igai": {
        0: {
          src: "/koza-scenes/l135-grammar-02.webp",
          alt: "Sparkling glasses of homemade lemonade and iced black tea sit beside a porcelain coffee cup on a wooden counter",
          caption: "Beyond house coffee, seasonal lemonade and iced tea draw regulars too.",
        },
      },
      "watomokaku-setting-aside": {
        0: {
          src: "/koza-scenes/l135-grammar-03.webp",
          alt: "Mika glides a stylus smoothly across colorful geometric shapes on a tablet at a sunlit desk",
          caption: "Setting personal style preferences aside, intuitive controls stand out right away.",
        },
      },
      "art-contest-flyer-scene": {
        0: {
          src: "/koza-scenes/l135-grammar-04.webp",
          alt: "Leo sketches on an autumn park bench beside calico cat Mochi while Mika photographs red maple and golden ginkgo leaves",
          caption: "Prize or not, sketching and photographing autumn in Kichijōji becomes a cherished memory.",
        },
      },
    },
  },
  "kagiru-family-n2": {
    hero: {
      src: "/koza-scenes/l136-forgotten-umbrella.webp",
      alt: "A damp Leo shelters from rain under a shop awning",
      caption: "Of all days, it rains on the day Leo forgets his umbrella.",
    },
    sections: {
      "nikagiru-and-nikoshitakotowanai": {
        0: {
          src: "/koza-scenes/l136-grammar-01.webp",
          alt: "A steaming clay pot of white rice porridge with green scallions sits beside hot tea on a warm dining table",
          caption: "When catching a chill, nothing beats warm rice porridge and a quiet rest.",
        },
      },
      "nikagitte-murphys-law": {
        0: {
          src: "/koza-scenes/l136-grammar-02.webp",
          alt: "Leo in hiking clothes sighs wryly beside his daypack while watching heavy rain streak down his apartment window",
          caption: "Of all days, steady rain arrives right on a long-awaited day off.",
        },
      },
      "nikagirazu-not-limited-to": {
        0: {
          src: "/koza-scenes/l136-grammar-03.webp",
          alt: "A tranquil park pond and wooden bridge reflect both lush green foliage and amber autumn leaves",
          caption: "Not limited to spring blossoms, the park stays scenic across every season.",
        },
      },
      "forgotten-umbrella-ramen-scene": {
        0: {
          src: "/koza-scenes/l136-grammar-04.webp",
          alt: "Leo and Mika smile over steaming bowls of golden corn-and-butter miso ramen at a cozy counter on a rainy night",
          caption: "On a chilly, rain-soaked evening, nothing beats piping-hot miso ramen.",
        },
      },
    },
  },
  "just-because-and-tedemo": {
    hero: {
      src: "/koza-scenes/l137-figurine-or-dinner.webp",
      alt: "Leo holds a collectible figurine while discussing dinner with Mika",
      caption: "A coveted figurine sparks a debate about sacrificing dinner to buy it.",
    },
    sections: {
      "karatoitte-and-datte": {
        0: {
          src: "/koza-scenes/l137-grammar-01.webp",
          alt: "Leo and Mika gaze delightedly through a patisserie glass display case at a glossy strawberry shortcake",
          caption: "Spotting a tempting shortcake naturally makes anyone want to order a slice.",
        },
      },
      "kuseshite-colloquial-sting": {
        0: {
          src: "/koza-scenes/l137-grammar-02.webp",
          alt: "Leo stands backstage with arms crossed trying to look composed despite nervous sweat drops while Mika grins beside him",
          caption: "Putting on a cool face backstage cannot hide obvious pre-speech nerves from a friend.",
        },
      },
      "tedemo-vs-temade": {
        0: {
          src: "/koza-scenes/l137-grammar-03.webp",
          alt: "Mika smiles radiantly holding two pastel admission tickets outside a glowing evening concert hall",
          caption: "A farewell concert can feel worth going out of your way to attend.",
        },
      },
      "figurine-debate-scene": {
        0: {
          src: "/koza-scenes/l137-grammar-04.webp",
          alt: "A bespectacled coworker laughs with Leo and Mika at a curry booth beside curry plates, a mecha figurine box, and a piggy bank",
          caption: "Saving steadily in a coin bank beats skipping meals for a rare collectible.",
        },
      },
    },
  },
  "on-the-other-hand-hanmen": {
    hero: {
      src: "/koza-scenes/l138-apartment-listings.webp",
      alt: "Leo and Mika compare apartment listings near a train station",
      caption: "A station-side apartment is convenient, but the trains can be noisy.",
    },
    sections: {
      "ippoude-and-hanmen": {
        0: {
          src: "/koza-scenes/l138-grammar-01.webp",
          alt: "A father in a soft sweater kneels on sunny park grass smiling gently as his young child hands him a dandelion",
          caption: "Someone strict at work can show an entirely gentle side on weekends with family.",
        },
      },
      "gyakuni-vs-kaette": {
        0: {
          src: "/koza-scenes/l138-grammar-02.webp",
          alt: "Leo carrying a glass salad bowl and Mika carrying plates laugh as they nearly bump into each other in a sunny kitchen",
          caption: "Jumping in to help at the wrong moment can ironically slow things down.",
        },
      },
      "mottomo-sorenanoni-sorenishitemo": {
        0: {
          src: "/koza-scenes/l138-grammar-03.webp",
          alt: "Leo looks pleased inside a spacious, plant-filled modern office flooded with daylight",
          caption: "A spacious new office is a welcome upgrade, even if the commute grows a little longer.",
        },
      },
      "apartment-hunting-scene": {
        0: {
          src: "/koza-scenes/l138-grammar-04.webp",
          alt: "Leo drifts peacefully to sleep propped on pillows with an open paperback resting on his blanket under warm lamp light",
          caption: "Giving up on forcing sleep and reading a few pages brings drowsiness right away.",
        },
      },
    },
  },
  "not-only-formal-bakari-ka": {
    hero: {
      src: "/koza-scenes/l139-cafe-review.webp",
      alt: "Leo considers a cafe review on his phone while talking with Mika",
      caption: "Leo considers how to describe Kohaku's appeal to locals and visitors alike.",
    },
    sections: {
      "bakarika-surprising-escalation": {
        0: {
          src: "/koza-scenes/l139-grammar-01.webp",
          alt: "A jubilant young runner in a blue track singlet raises both arms on a sunlit stadium track",
          caption: "Surprising escalation spotlights a newcomer who not only wins, but sets a record.",
        },
      },
      "nominarazu-formal-written": {
        0: {
          src: "/koza-scenes/l139-grammar-02.webp",
          alt: "Smiling children and moved adult moviegoers applaud warmly together inside a softly lit theater",
          caption: "A great film earns warm acclaim not only from children, but from adults as well.",
        },
      },
      "wamotoyori-from-the-start": {
        0: {
          src: "/koza-scenes/l139-grammar-03.webp",
          alt: "A lacquered tray of seasonal dishes rests by an open screen overlooking a steaming outdoor bath framed by autumn maples",
          caption: "At a classic inn, both the seasonal cuisine and the hot-spring waters shine.",
        },
      },
      "kohaku-magazine-column-scene": {
        0: {
          src: "/koza-scenes/l139-grammar-04.webp",
          alt: "Kenji reads from a tablet with a proud smile behind the counter while Leo holds calico cat Mochi on his lap beside Mika",
          caption: "Kenji beams at Leo's polished neighbourhood column celebrating Kohaku and Mochi.",
        },
      },
    },
  },
  "moreover-and-on-top-of-that": {
    hero: {
      src: "/koza-scenes/l140-mismatched-shoes.webp",
      alt: "Leo notices his mismatched shoes in a busy train station",
      caption: "After a chaotic morning, Leo discovers he is wearing two different shoes.",
    },
    sections: {
      "nikuwaete-and-nao": {
        0: {
          src: "/koza-scenes/l140-grammar-01.webp",
          alt: "Blazing midday sun meets towering dark thunderclouds rolling across Tokyo rooftops",
          caption: "Midsummer brings sudden afternoon thunderstorms on top of intense heat.",
        },
      },
      "sonoue-and-shikamo": {
        0: {
          src: "/koza-scenes/l140-grammar-02.webp",
          alt: "A young woman works happily on a slim silver laptop with a green battery icon at a shaded outdoor terrace table",
          caption: "A lightweight laptop becomes even handier when its battery lasts all day.",
        },
      },
      "omakeni-bonus-or-last-straw": {
        0: {
          src: "/koza-scenes/l140-grammar-03.webp",
          alt: "A smiling traveler carries a tray of croissants, berries, and coffee through a sunlit hotel breakfast room",
          caption: "Spacious rooms feel even more welcoming with a complimentary morning buffet.",
        },
      },
      "snowball-monday-scene": {
        0: {
          src: "/koza-scenes/l140-grammar-04.webp",
          alt: "Sato sets a steaming coffee mug and a butter cookie on Leo's desk as windblown Leo smiles in gratitude",
          caption: "A postponed meeting, hot coffee, and a bonus cookie turn Leo's chaotic Monday around.",
        },
      },
    },
  },
  "formal-framing-n2": {
    hero: {
      src: "/koza-scenes/l141-park-redevelopment.webp",
      alt: "Leo and Mika discuss a park redevelopment plan with neighborhood residents",
      caption: "Residents discuss plans for their neighborhood park and the feedback behind them.",
    },
    sections: {
      "megutte-kakawaru": {
        0: {
          src: "/koza-scenes/l141-grammar-01.webp",
          alt: "Neighborhood residents of varied ages gather in a sunlit hall around a miniature architectural model of a park plaza",
          caption: "Public forums bring neighbors together around plans that shape daily community life.",
        },
      },
      "motozuite-moto-ni": {
        0: {
          src: "/koza-scenes/l141-grammar-02.webp",
          alt: "Pastel bar-chart survey pages sit beside children's colorful crayon drawings of curved park benches and a fountain",
          caption: "Budgets rest on survey data, while creative bench designs draw inspiration from local sketches.",
        },
      },
      "sotte-moto-de": {
        0: {
          src: "/koza-scenes/l141-grammar-03.webp",
          alt: "An urban-planning professor in a white safety helmet reviews rolled blueprints with Leo and Mika under green plaza trees",
          caption: "Specialist supervision keeps plaza construction aligned with greenery guidelines.",
        },
      },
      "bulletin-board-scene": {
        0: {
          src: "/koza-scenes/l141-grammar-04.webp",
          alt: "Leo holding a melon-pan, Mika with an iced matcha, and Kenji in his apron laugh at a child's cat doodle on a park-plan board",
          caption: "A young neighbor's cat doodle adds charm to the community bulletin board.",
        },
      },
    },
  },
  "depending-on-oujite-shidai": {
    hero: {
      src: "/koza-scenes/l142-seasonal-roast.webp",
      alt: "Kenji shows Leo roasted coffee beans at the cafe",
      caption: "Kenji adjusts his coffee roast to suit the season and his regulars.",
    },
    sections: {
      "oujite-shidai": {
        0: {
          src: "/koza-scenes/l142-grammar-01.webp",
          alt: "Three ceramic bowls of light, medium, and dark coffee beans sit beside a brass dial thermometer and copper kettle",
          caption: "Roast depth and water temperature shift the character of the very same beans.",
        },
      },
      "kotaete-mukatte": {
        0: {
          src: "/koza-scenes/l142-grammar-02.webp",
          alt: "Thick golden cinnamon-butter toast steams beside a dark-roast coffee cup by a window with early pink plum buds",
          caption: "Brought back by popular request, winter cinnamon toast warms the cafe as spring approaches.",
        },
      },
      "mama-ni": {
        0: {
          src: "/koza-scenes/l142-grammar-03.webp",
          alt: "Leo strolls unhurriedly with hands in his pockets down a sunlit Kichijōji backstreet lined with plants and lanterns",
          caption: "Wandering quiet backstreets wherever curiosity leads makes for an ideal day off.",
        },
      },
      "roastery-scene": {
        0: {
          src: "/koza-scenes/l142-grammar-04.webp",
          alt: "Kenji tends a copper coffee roaster while chatting with Leo and Mika as calico cat Mochi naps on Leo's folded jacket",
          caption: "While Kenji fine-tunes his winter roast, Mochi naps right where he pleases.",
        },
      },
    },
  },
  "occasion-and-span-saishite": {
    hero: {
      src: "/koza-scenes/l143-festival-invitation.webp",
      alt: "Mika shows Leo an autumn festival flyer on a lantern-lined street",
      caption: "A formal invitation announces a festival spanning three days.",
    },
    sections: {
      "saishite-atatte": {
        0: {
          src: "/koza-scenes/l143-grammar-01.webp",
          alt: "Leo smiles in surprise holding a cream invitation envelope sealed with a gold cherry-blossom emblem by apartment mailboxes",
          caption: "An embossed festival invitation marks a special community occasion.",
        },
      },
      "sakidachi-watatte": {
        0: {
          src: "/koza-scenes/l143-grammar-02.webp",
          alt: "A community brass band in navy jackets plays trumpets and saxophones beneath autumn bunting on a sunny civic-hall plaza",
          caption: "A lively brass band performance kicks off ahead of the three-day festival.",
        },
      },
      "nite-yori": {
        0: {
          src: "/koza-scenes/l143-grammar-03.webp",
          alt: "A smiling receptionist hands a green camera-icon lanyard pass to Leo carrying his camera at a civic-hall desk",
          caption: "Checking in at the reception desk sets Leo up before the photographer briefing begins.",
        },
      },
      "festival-invitation-scene": {
        0: {
          src: "/koza-scenes/l143-grammar-04.webp",
          alt: "Leo holds his camera and green lanyard pass while Mika cheers and Kenji smiles beside a painted coffee-cup booth sign",
          caption: "Complimentary coffee at Kenji's rest booth keeps festival photographer Leo energized.",
        },
      },
    },
  },
  "turning-points-kikkake-ageku": {
    hero: {
      src: "/koza-scenes/l144-neighborhood-memories.webp",
      alt: "Leo and Mochi look out at a sunlit neighborhood street",
      caption: "Adopting Mochi became a turning point in Leo's love for the neighborhood.",
    },
    sections: {
      "kikkake-keiki": {
        0: {
          src: "/koza-scenes/l144-grammar-01.webp",
          alt: "Crouching under a clear umbrella in a rainy dusk alley, Leo offers a dry towel to a tiny calico kitten in a cardboard box",
          caption: "Rescuing a damp calico kitten on a rainy evening sparked Leo's bond with Kichijōji.",
        },
      },
      ageku: {
        0: {
          src: "/koza-scenes/l144-grammar-02.webp",
          alt: "A bleary-eyed employee rests his forehead on folded arms at a sunny conference table beside a coffee cup",
          caption: "Staying up all night bargain-hunting ends in fighting sleep at the morning meeting.",
        },
      },
      "sue-ni": {
        0: {
          src: "/koza-scenes/l144-grammar-03.webp",
          alt: "Next to a shuttered shop at night, Leo smiles before a glowing wooden diner window displaying warm home-style meal trays",
          caption: "A long search past a closed noodle shop leads to a welcoming neighborhood diner next door.",
        },
      },
      "toast-and-cat-scene": {
        0: {
          src: "/koza-scenes/l144-grammar-04.webp",
          alt: "Leo laughs sheepishly as Kenji sets down thick buttered toast beside an open dessert menu while Mika giggles and Mochi naps",
          caption: "After thirty minutes of debating the cake menu, Leo happily orders his usual buttered toast.",
        },
      },
    },
  },
  "cause-bakarini-seika-nitsuki": {
    hero: {
      src: "/koza-scenes/l145-missed-flight.webp",
      alt: "Leo looks worried at an airport counter as a plane takes off",
      caption: "A forgotten stamp is all it takes for Leo to miss a flight.",
    },
    sections: {
      "bakari-ni": {
        0: {
          src: "/koza-scenes/l145-grammar-01.webp",
          alt: "A red cylindrical seal stamp and its open case sit forgotten on a sunlit entryway shelf as Leo hurries out the door",
          caption: "Leaving one tiny seal stamp behind at the door can trigger an entire morning scramble.",
        },
      },
      seika: {
        0: {
          src: "/koza-scenes/l145-grammar-02.webp",
          alt: "Mika curls up on a sofa hugging a pillow and yawning sleepily while rain streaks down the living-room window",
          caption: "Steady rain and low air pressure leave the afternoon feeling unusually drowsy.",
        },
      },
      nitsuki: {
        0: {
          src: "/koza-scenes/l145-grammar-03.webp",
          alt: "Wooden sawhorses, drop cloths, and a small easel painted with paintbrush and hammer icons stand outside a closed shop",
          caption: "Concise storefront notices state the reason for a temporary closure at a glance.",
        },
      },
      "rainy-arcade-scene": {
        0: {
          src: "/koza-scenes/l145-grammar-04.webp",
          alt: "Next to a closed bakery shutter in a rainy arcade, Leo and Mika smile as a sweets shopkeeper offers steaming black-bean tea and dorayaki",
          caption: "Missing the bakery by fifteen minutes leads to warm black-bean tea and dorayaki next door.",
        },
      },
    },
  },
  "trends-tomonatte-tsutsuaru": {
    hero: {
      src: "/koza-scenes/l146-changing-kichijoji.webp",
      alt: "Leo and Mika walk past an old shop and new construction",
      caption: "Leo observes how Kichijoji is gradually changing.",
    },
    sections: {
      "tomonatte-shidaini": {
        0: {
          src: "/koza-scenes/l146-grammar-01.webp",
          alt: "Crimson maple branches and golden ginkgo trees arch over Inokashira Park's wooden bridge and pond in autumn",
          caption: "As autumn deepens, the park's foliage gradually shifts into vivid crimson and gold.",
        },
      },
      "tsutsuaru-bakarida": {
        0: {
          src: "/koza-scenes/l146-grammar-02.webp",
          alt: "Leo taps a contactless card against a sleek cafe counter reader glowing with a green checkmark wave icon",
          caption: "With cashless payments spreading steadily, quick card taps are becoming everyday routine.",
        },
      },
      "tsutsu-formal": {
        0: {
          src: "/koza-scenes/l146-grammar-03.webp",
          alt: "Leo sits propped up in bed under a warm lamp absorbed in a paperback novel late into a moonlit night",
          caption: "Even while knowing you should sleep early, a gripping novel keeps the pages turning.",
        },
      },
      "kohaku-tradition-scene": {
        0: {
          src: "/koza-scenes/l146-grammar-04.webp",
          alt: "Kenji tends his glowing glass siphon brewer right beside a compact contactless card reader as Leo smiles across the counter",
          caption: "Kenji welcomes modern card payments while keeping his classic siphon brew unchanged.",
        },
      },
    },
  },
  "no-sooner-than-n2": {
    hero: {
      src: "/koza-scenes/l147-station-cloudburst.webp",
      alt: "Leo shelters near a station entrance during heavy rain",
      caption: "No sooner does Leo leave the station than a sudden shower hits.",
    },
    sections: {
      "ka-naika-toomottara": {
        0: {
          src: "/koza-scenes/l147-grammar-01.webp",
          alt: "Calico cat Mochi sleeps curled up on Leo's lap on a sunny sofa while Leo smiles holding an open book",
          caption: "No sooner does Mochi hop onto Leo's lap than he is already fast asleep.",
        },
      },
      "shidai-verb": {
        0: {
          src: "/koza-scenes/l147-grammar-02.webp",
          alt: "Leo stands with a rolling carry-on suitcase inside a sunlit airport arrival terminal making a reassuring phone call",
          caption: "Checking in by phone right upon arrival keeps teammates updated without delay.",
        },
      },
      "todoujini-tadachini": {
        0: {
          src: "/koza-scenes/l147-grammar-03.webp",
          alt: "Sato and Leo sit side by side reviewing green progress bars on dual monitors while jotting a prevention checklist",
          caption: "Applying a quick fix goes hand in hand with drafting a checklist to prevent repeat issues.",
        },
      },
      "cloudburst-scene": {
        0: {
          src: "/koza-scenes/l147-grammar-04.webp",
          alt: "Slightly damp Mika holding a folded umbrella and Leo smile up at a vivid rainbow over a rain-washed Kichijōji street",
          caption: "Moments after a sudden summer downpour stops, a bright rainbow arches across the sky.",
        },
      },
    },
  },
  "timing-tokorodatta-teirai": {
    hero: {
      src: "/koza-scenes/l148-coffee-tray.webp",
      alt: "Leo steadies a tray of coffee cups while Mika reaches to help",
      caption: "Leo nearly drops a tray of coffee cups at the cafe.",
    },
    sections: {
      "tokorodatta-tokoroni": {
        0: {
          src: "/koza-scenes/l148-grammar-01.webp",
          alt: "Just as Kenji and Mika sit down at a cafe table to catch their breath, cheerful guests with umbrellas walk through the door",
          caption: "Right as the staff sit down after a rush, another lively group walks through the door.",
        },
      },
      "te-irai-naka-o": {
        0: {
          src: "/koza-scenes/l148-grammar-02.webp",
          alt: "A smiling courier in a winter parka hands a dry cardboard parcel with both hands to a grateful resident as snow falls",
          caption: "Delivering a dry package with a warm smile through falling snow earns heartfelt thanks.",
        },
      },
      "ni-tsuke": {
        0: {
          src: "/koza-scenes/l148-grammar-03.webp",
          alt: "Leo pauses nostalgically along a sunlit autumn lane as tiny orange osmanthus blossoms drift on the breeze",
          caption: "Whenever fragrant autumn osmanthus fills the air, memories of arriving in Tokyo return.",
        },
      },
      "kohaku-rush-scene": {
        0: {
          src: "/koza-scenes/l148-grammar-04.webp",
          alt: "Leo in a barista apron, Mika, and Kenji share steaming cups of café au lait with relaxed smiles at Kissaten Kohaku",
          caption: "Ever since Leo began helping out on busy Saturdays, his balance behind the counter has grown.",
        },
      },
    },
  },
  "time-adverbs-tokkuni-iyoiyo": {
    hero: {
      src: "/koza-scenes/l149-last-train-festival.webp",
      alt: "Leo stands outside a quiet station with festival lanterns in the distance",
      caption: "The last train has long since left, while festival preparations continue.",
    },
    sections: {
      "tokkuni-yagate-iyoiyo": {
        0: {
          src: "/koza-scenes/l149-grammar-01.webp",
          alt: "Golden afternoon sunbeams break through parting dark storm clouds above wet Tokyo rooftops",
          caption: "Heavy rain eases in the afternoon, and before long bright sky breaks through.",
        },
      },
      "futatabi-ikkini-ikinari": {
        0: {
          src: "/koza-scenes/l149-grammar-02.webp",
          alt: "Leo sits at a sunlit table beside a coffee mug turning the final page of a thick mystery novel with wide-eyed excitement",
          caption: "A gripping mystery novel pulls Leo all the way to the final page in one sitting.",
        },
      },
      "last-train-scene": {
        0: {
          src: "/koza-scenes/l149-grammar-03.webp",
          alt: "Winded Leo and his friend pause on an empty illuminated midnight station platform after the final train has departed",
          caption: "Despite sprinting up the stairs, the last Chūō Line train had already left minutes ago.",
        },
      },
      "festival-dawn-scene": {
        0: {
          src: "/koza-scenes/l149-grammar-04.webp",
          alt: "Leo, Mika, and Kenji smile together beneath red-and-white lanterns and bunting as neighbors gather on a sunny plaza",
          caption: "Months of preparation pay off as the autumn festival finally gets underway.",
        },
      },
    },
  },
  "degree-ijouni-wazukani-yohodo": {
    hero: {
      src: "/koza-scenes/l150-difficult-hike.webp",
      alt: "Leo and Mika climb a steep wooded mountain trail",
      caption: "The hike up Mount Takao turns out much harder than Leo expected.",
    },
    sections: {
      "ijouni-yohodo": {
        0: {
          src: "/koza-scenes/l150-grammar-01.webp",
          alt: "Leo and Mika ride a sunlit elevated train gliding smoothly past a long line of cars stuck on the highway below",
          caption: "Taking the train beats sitting in holiday highway traffic by a wide margin.",
        },
      },
      "sukunakutomo-wazukani-bakari": {
        0: {
          src: "/koza-scenes/l150-grammar-02.webp",
          alt: "Hikers relax on shaded wooden summit benches sipping from thermoses while overlooking misty blue mountain ridges",
          caption: "Resting for half an hour at the summit restores everyone's energy before heading down.",
        },
      },
      "takao-climb-scene": {
        0: {
          src: "/koza-scenes/l150-grammar-03.webp",
          alt: "A winded friend leans on a wooden railing halfway up steep mossy cedar-lined steps while Leo and Mika encourage him",
          caption: "Trail 6's stone stairs turn out far steeper than an easy stroll.",
        },
      },
      "cable-car-scene": {
        0: {
          src: "/koza-scenes/l150-grammar-04.webp",
          alt: "Leo, Mika, and their friend walk onto a sunset mountain platform toward a retro green-and-cream cable car with Mt. Fuji beyond",
          caption: "With barely five minutes to spare, the group catches the final cable car down at sunset.",
        },
      },
    },
  },
  "stance-ichiou-douse-hatashite": {
    hero: {
      src: "/koza-scenes/l151-launch-day.webp",
      alt: "Leo prepares at a laptop with a spare hoodie on launch day",
      caption: "Leo brings an extra layer just in case and wonders how the launch will go.",
    },
    sections: {
      "ichiou-douse": {
        0: {
          src: "/koza-scenes/l151-grammar-01.webp",
          alt: "Leo slips a compact folded navy umbrella into the side pocket of his backpack at a sunny apartment entryway",
          caption: "Packing a folding umbrella even under clear morning skies keeps you covered just in case.",
        },
      },
      "hatashite-iwayuru": {
        0: {
          src: "/koza-scenes/l151-grammar-02.webp",
          alt: "Mika and Leo smile over emerald melon cream sodas in a classic wood-paneled retro coffeehouse with stained-glass lamps",
          caption: "Warm Shōwa-retro charm draws a new generation of regulars to classic neighborhood cafes.",
        },
      },
      "launch-day-scene": {
        0: {
          src: "/koza-scenes/l151-grammar-03.webp",
          alt: "Manager Takahashi, Sato, and Leo raise ceramic tea mugs in an upbeat morale toast beside Leo's laptop",
          caption: "A quick cup of hot tea steadies launch-day jitters right before release.",
        },
      },
      "hunch-scene": {
        0: {
          src: "/koza-scenes/l151-grammar-04.webp",
          alt: "Leo and Mika peek past the register at calico cat Mochi sitting with scone crumbs beside an empty plate while Kenji holds fresh scones",
          caption: "Sure enough, the missing butter scone leads straight to an innocent-looking Mochi.",
        },
      },
    },
  },
  "discourse-yousuruni-chinamini": {
    hero: {
      src: "/koza-scenes/l152-meeting-wrap-up.webp",
      alt: "Leo and his colleagues gather their notes after a meeting",
      caption: "Leo brings a long discussion together at the meeting wrap-up.",
    },
    sections: {
      "yousuruni-toiu-kotowa": {
        0: {
          src: "/koza-scenes/l152-grammar-01.webp",
          alt: "Leo holds a blue marker beside a whiteboard where tangled lines connect via an arrow to three clean pastel icon boxes",
          caption: "Distilling forty minutes of brainstorming into clear priorities brings focus to the room.",
        },
      },
      "chinamini-souieba-sousuruto": {
        0: {
          src: "/koza-scenes/l152-grammar-02.webp",
          alt: "A helpful local on a sunny corner gestures Leo and Sato toward a brick cafe with a red striped awning and coffee-cup sign",
          caption: "Step-by-step directions guide listeners smoothly to what comes into view next.",
        },
      },
      "you-dewa-naika": {
        0: {
          src: "/koza-scenes/l152-grammar-03.webp",
          alt: "Manager Takahashi smiles warmly at the head of a sunlit glass conference room surrounded by energized teammates",
          caption: "An uplifting call to action rallies the whole team behind the upcoming release.",
        },
      },
      "wrap-up-meeting-scene": {
        0: {
          src: "/koza-scenes/l152-grammar-04.webp",
          alt: "Leo and Mika clink chilled glasses over a sizzling iron skillet of golden pan-fried gyoza at a lantern-lit counter",
          caption: "Wrapping up the planning meeting ahead of schedule calls for a Friday gyoza toast.",
        },
      },
    },
  },
  "listing-oyobi-aruiwa-yarayara": {
    hero: {
      src: "/koza-scenes/l153-moving-contract.webp",
      alt: "Leo reads a contract as Mika packs boxes around him",
      caption: "Formal contract language meets the chaos of moving day.",
    },
    sections: {
      "oyobi-aruiwa": {
        0: {
          src: "/koza-scenes/l153-grammar-01.webp",
          alt: "A courteous real-estate agent gestures toward an open lease document beside a red seal stamp and vermilion inkpad",
          caption: "Formal contracts pair official items and payment choices with crisp precision.",
        },
      },
      "toitta-yarayara": {
        0: {
          src: "/koza-scenes/l153-grammar-02.webp",
          alt: "Two uniformed movers carefully carry a white washing machine from a moving van toward a sunlit apartment entrance",
          caption: "Representative examples group major household appliances cleanly.",
        },
      },
      "moving-contract-scene": {
        0: {
          src: "/koza-scenes/l153-grammar-03.webp",
          alt: "Leo smiles in relief at a sunlit table beside three pastel folders marked with water, flame, and lightning icons",
          caption: "Arranging water, gas, and electricity ahead of move-in day brings peace of mind.",
        },
      },
      "moving-chaos-scene": {
        0: {
          src: "/koza-scenes/l153-grammar-04.webp",
          alt: "Mika laughs holding up a cast-iron frying pan pulled from a box of books while Leo grins and calico cat Mochi peeks from a box",
          caption: "Last-minute packing leaves books, pans, and Mochi jumbled together in cheerful chaos.",
        },
      },
    },
  },
  "written-conjunctions-news": {
    hero: {
      src: "/koza-scenes/l154-train-newspaper.webp",
      alt: "Leo reads a newspaper aboard a commuter train",
      caption: "On the Chuo Line, Leo discovers the compact style of Japanese news.",
    },
    sections: {
      "renyoukei-chaining": {
        0: {
          src: "/koza-scenes/l154-grammar-01.webp",
          alt: "Leo, Mika, and Kenji in straw hats smile beside wooden crates brimming with glossy red apples in a sunny autumn orchard",
          caption: "Written verb-stem chaining links sunny weather, sweet fruit, and a bumper harvest smoothly.",
        },
      },
      "deari-deatte": {
        0: {
          src: "/koza-scenes/l154-grammar-02.webp",
          alt: "Regulars read quietly in Kissaten Kohaku's booths while two daypack travelers admire Kenji's siphon coffee bar",
          caption: "Kissaten Kohaku serves both as a neighborhood gathering spot and as a welcoming find for visitors.",
        },
      },
      "taigendome-headlines": {
        0: {
          src: "/koza-scenes/l154-grammar-03.webp",
          alt: "Evening visitors walk along lit stone paths toward a modern timber-and-glass public library glowing warmly among trees",
          caption: "Compact noun-ending headlines announce major civic openings in just a few crisp words.",
        },
      },
      "chuo-line-news-scene": {
        0: {
          src: "/koza-scenes/l154-grammar-04.webp",
          alt: "Manager Takahashi and Sato smile approvingly as Leo holds open a neatly structured navy report binder in a sunny office",
          caption: "Switching from spoken connectors to crisp written phrasing makes Leo's quarterly report shine.",
        },
      },
    },
  },
  "onomatopoeia-mimetic-precision": {
    hero: {
      src: "/koza-scenes/l155-rainy-park.webp",
      alt: "Leo and Kenji meet under umbrellas in a rainy park",
      caption: "A rainy walk and an unexpected meeting bring mimetic words to life.",
    },
    sections: {
      "sound-symbolism-code": {
        0: {
          src: "/koza-scenes/l155-grammar-01.webp",
          alt: "Well-rested Leo draws open sheer white curtains to bright blue morning sky and green treetops",
          caption: "After ten hours of sound sleep, morning light brings a clear, refreshed start.",
        },
      },
      "everyday-gitaigo-and-slots": {
        0: {
          src: "/koza-scenes/l155-grammar-02.webp",
          alt: "Leo and Mika stop mid-step with joyful surprise upon unexpectedly bumping into each other on a sunny shopping street",
          caption: "Expressive mimetic adverbs capture the surprise of running straight into a friend.",
        },
      },
      "park-walk-scene": {
        0: {
          src: "/koza-scenes/l155-grammar-03.webp",
          alt: "Leo leans back in relief at his apartment desk beside a coffee mug and laptop displaying a sent-mail icon on a misty morning",
          caption: "Sending off an accidentally forgotten email brings an immediate wave of morning relief.",
        },
      },
      "pancake-scene": {
        0: {
          src: "/koza-scenes/l155-grammar-04.webp",
          alt: "Mika and Leo beam before thick golden pancakes topped with melting butter while Kenji pours dark-roast coffee",
          caption: "Crisp-outside, fluffy-inside hotcakes pair ideally with Kenji's dark roast.",
        },
      },
    },
  },
  "pragmatics-indirectness-irony": {
    hero: {
      src: "/koza-scenes/l156-neighbor-guitar.webp",
      alt: "Leo listens to a neighbor at his apartment door with a guitar behind him",
      caption: "A neighbor's polite remark about late-night guitar practice says more than it seems.",
    },
    sections: {
      "tatemae-honne": {
        0: {
          src: "/koza-scenes/l156-grammar-01.webp",
          alt: "Leo wears studio headphones plugged into a tabletop amp while playing his electric guitar quietly on his sofa at night",
          caption: "Catching a polite hint means switching to headphones for late-night practice.",
        },
      },
      "hedging-disagreement": {
        0: {
          src: "/koza-scenes/l156-grammar-02.webp",
          alt: "Mika smiles warmly while pointing gently to one of two side-by-side layout cards between Leo and a colleague",
          caption: "Gentle hedges frame design suggestions thoughtfully without sounding dismissive.",
        },
      },
      "guitar-intervention-scene": {
        0: {
          src: "/koza-scenes/l156-grammar-03.webp",
          alt: "Leo bows courteously in a sunny apartment hallway while offering a ribbon-tied pastel box of sweets to his smiling neighbor",
          caption: "A thoughtful apology and a small box of sweets turn an awkward misunderstanding into goodwill.",
        },
      },
      "n2-graduation-scene": {
        0: {
          src: "/koza-scenes/l156-grammar-04.webp",
          alt: "Leo, Kenji, and Mika raise porcelain coffee cups in a toast across Kissaten Kohaku's counter while calico cat Mochi sits proudly between them",
          caption: "A warm house-blend toast at Kissaten Kohaku celebrates completing JLPT N2.",
        },
      },
    },
  },
  "classical-prohibitions-bekarazu": {
    hero: {
      src: "/koza-scenes/l157-park-plaque.webp",
      alt: "Leo and Kenji examine a wooden plaque at a park shrine gate",
      caption: "A weathered park sign introduces Leo to a classical prohibition.",
    },
    sections: {
      "bekarazu-bekarazaru": {
        0: {
          src: "/koza-scenes/l157-grammar-01.webp",
          alt: "Leo grins playfully while placing a wooden magnet on his open refrigerator door beside a caramel custard pudding as Mika smiles",
          caption: "Classical prohibitions like べからず lend mock-solemn authority even to a household pudding rule.",
        },
      },
      "majiki-tarumono-shikarubeki": {
        0: {
          src: "/koza-scenes/l157-grammar-02.webp",
          alt: "A focused professional photographer under a park pavilion aims her camera toward a white egret on mossy pond stones as morning mist clears",
          caption:
            "Dignified role standards with たるもの expect professionals to aim for their finest work regardless of the weather.",
        },
      },
      "park-sign-scene": {
        0: {
          src: "/koza-scenes/l157-grammar-03.webp",
          alt: "Mika gestures warmly toward blooming camellias and cosmos protected behind a low bamboo border along a sunlit Inokashira Park path as Leo looks on",
          caption: "Historic parks and gardens preserve classical phrasing to protect seasonal flowers and lawns.",
        },
      },
      "coffee-code-scene": {
        0: {
          src: "/koza-scenes/l157-grammar-04.webp",
          alt: "Blushing Kenji slides a plate of two golden scones across Kissaten Kohaku's counter toward delighted Leo and Mika",
          caption:
            "Praising Kenji's uncompromising barista standards with てしかるべきだ earns two warm complimentary scones.",
        },
      },
    },
  },
  "beku-and-ngatameni-n1": {
    hero: {
      src: "/koza-scenes/l158-roaster-biography.webp",
      alt: "Leo reads a coffee roaster's biography at the cafe",
      caption: "A legendary roaster's biography reveals the classical language of purpose.",
    },
    sections: {
      "beku-ngatameni": {
        0: {
          src: "/koza-scenes/l158-grammar-01.webp",
          alt: "A determined young Japanese coffee roaster examines ripe red coffee cherries in a woven tray on a misty sunlit mountain coffee farm beside a smiling local grower",
          caption:
            "Formal purpose expressions like べく and んがために capture single-minded journeys to master a craft.",
        },
      },
      "bekushite-bekumonai": {
        0: {
          src: "/koza-scenes/l158-grammar-02.webp",
          alt: "Leo looks in humble admiration at his plain amateur mug beside Kenji's luminous amber pour-over cup across Kissaten Kohaku's counter",
          caption:
            "Thirty years of craft produce a cup that an amateur brew cannot possibly compare to (比べるべくもない).",
        },
      },
      "biography-scene": {
        0: {
          src: "/koza-scenes/l158-grammar-03.webp",
          alt: "Leo excitedly holds open an illustrated hardcover biography beside Kissaten Kohaku's wooden bookshelf while Kenji chuckles fondly",
          caption:
            "Years of steady research behind a championship win exemplify winning because one was bound to win (勝つべくして勝った).",
        },
      },
      "sports-column-scene": {
        0: {
          src: "/koza-scenes/l158-grammar-04.webp",
          alt: "Daiki pumps his fist with a folded morning paper at a sunny cafe booth while laughing Leo steadies a silver sugar bowl",
          caption: "Sports journalism relies on べく and べくして to dramatize championship comebacks and preparation.",
        },
      },
    },
  },
  "irresistible-emotion-kinjienai": {
    hero: {
      src: "/koza-scenes/l159-farewell-speech.webp",
      alt: "Leo and coworkers listen to a retiring engineer's farewell speech",
      caption: "A heartfelt office farewell brings feelings that are hard to suppress.",
    },
    sections: {
      "kinjienai-shinobinai": {
        0: {
          src: "/koza-scenes/l159-grammar-01.webp",
          alt: "Mika crouches tenderly on a rain-slicked evening sidewalk holding her clear umbrella over a tiny ginger-and-white kitten beside a planter",
          caption: "Compassionate reluctance with に忍びない expresses being unable to walk past someone in distress.",
        },
      },
      "teyamanai-tekanawanai-omoi": {
        0: {
          src: "/koza-scenes/l159-grammar-02.webp",
          alt: "Sato holds a warm white teacup with a respectful smile across a flower-adorned reception table from misty-eyed retiring engineer Tanaka at sunset",
          caption: "Ceremonial wishes with てやまない convey enduring gratitude and hopes for a mentor's next chapter.",
        },
      },
      "farewell-speech-scene": {
        0: {
          src: "/koza-scenes/l159-grammar-03.webp",
          alt: "Rosy-cheeked Leo grins sheepishly at a handheld microphone beside an office lectern while Manager Takahashi and colleagues laugh warmly",
          caption:
            "Forgetting to switch on the microphone turns a nervous 恥ずかしい思い into a warm laugh that relaxes the whole hall.",
        },
      },
      "summer-walk-scene": {
        0: {
          src: "/koza-scenes/l159-grammar-04.webp",
          alt: "Leo with his suit jacket over his arm and Mika walk happily along a humid summer night sidewalk holding cold ice popsicles outside a glowing convenience store",
          caption:
            "Cold convenience-store popsicles rescue the walk home when Tokyo's night humidity becomes unbearably muggy (蒸し暑くて敵わない).",
        },
      },
    },
  },
  "cannot-leave-undone-okanai": {
    hero: {
      src: "/koza-scenes/l160-production-bug.webp",
      alt: "Leo works at his laptop as coworkers leave the office",
      caption: "A production bug strikes just before the holiday, and Leo vows to fix it.",
    },
    sections: {
      "zuniha-okanai-temiseru": {
        0: {
          src: "/koza-scenes/l160-grammar-01.webp",
          alt: "An acoustic vocalist sings under a warm golden spotlight on a wooden stage while Leo and Mika listen deeply moved in the front row",
          caption: "A breathtaking performance inevitably moves everyone listening (感動させずにはおかない).",
        },
      },
      "zuniha-sumanai-dewa-sumanai": {
        0: {
          src: "/koza-scenes/l160-grammar-02.webp",
          alt: "Leo bows sincerely while offering a white compensation envelope across a table holding a vintage camera and cracked lens filter as his friend smiles reassuringly",
          caption:
            "Damaging a borrowed camera creates a clear duty where one cannot get away without making amends (弁償せずには済まない).",
        },
      },
      "friday-bug-scene": {
        0: {
          src: "/koza-scenes/l160-grammar-03.webp",
          alt: "Leo raises a determined fist before red-alert monitor bars at the office desk while Manager Takahashi and Sato stand supportively behind him",
          caption:
            "When a checkout error cannot wait until after the holiday, Leo vows to fix it within the hour (直してみせます).",
        },
      },
      "yakiniku-toast-scene": {
        0: {
          src: "/koza-scenes/l160-grammar-04.webp",
          alt: "Leo and Sato clink frosty glass mugs of iced oolong tea across a sizzling yakiniku grill in celebration",
          caption: "A clean hotfix turns Friday-night pressure into a victory yakiniku toast and renewed exam resolve.",
        },
      },
    },
  },
  "forced-by-fate-yoginaku": {
    hero: {
      src: "/koza-scenes/l161-typhoon-bento.webp",
      alt: "Leo sits beside stacks of bento boxes while a storm rages outside",
      caption: "A typhoon cancels the festival and leaves Leo with boxes of unsold bento.",
    },
    sections: {
      "yoginaku-sareru": {
        0: {
          src: "/koza-scenes/l161-grammar-01.webp",
          alt: "Two festival volunteers in yellow rain ponchos stand under a stone portico watching wind-whipped rain sweep across a closed outdoor stage plaza",
          caption:
            "Severe weather leaves organizers with no choice but to cancel outdoor events (中止を余儀なくされる).",
        },
      },
      "hame-shimatsu-zujimai": {
        0: {
          src: "/koza-scenes/l161-grammar-02.webp",
          alt: "Leo looks ruefully at pristine unworn coral running shoes in his apartment entryway while calico cat Mochi curls up inside the shoebox lid",
          caption: "Plans and gear sometimes end up never used even once (一度も履かずじまい).",
        },
      },
      "typhoon-bento-scene": {
        0: {
          src: "/koza-scenes/l161-grammar-03.webp",
          alt: "Kenji, Mika, and raincoat-clad regulars arrive smiling in the civic hall lobby as relieved Leo stands behind a table of open bento boxes",
          caption: "Kenji and neighborhood regulars rally in raincoats so the extra festival bentō never go to waste.",
        },
      },
      "kyoto-missed-scene": {
        0: {
          src: "/koza-scenes/l161-grammar-04.webp",
          alt: "Leo holding a warm coffee mug and Daiki smile at a laptop displaying a cherry-blossom pagoda confirmation icon at Kissaten Kohaku",
          caption:
            "Booking the spring hotel right away ensures their Kyoto trip will not end as another unfulfilled plan.",
        },
      },
    },
  },
  "not-even-dani-sura-taritomo": {
    hero: {
      src: "/koza-scenes/l162-deadline-war-room.webp",
      alt: "Leo and colleagues work urgently around an office table",
      caption: "With a deadline looming, the team has not even a minute to waste.",
    },
    sections: {
      "dani-sura-taritomo": {
        0: {
          src: "/koza-scenes/l162-grammar-01.webp",
          alt: "Leo holds a cordless stick vacuum with an amused grin while calico cat Mochi sleeps serenely on a sunlit green sofa without moving",
          caption: "Even with the vacuum running nearby, Mochi sleeps on without budging a millimeter (微動だにせず).",
        },
      },
      "zutomo-moshinaide": {
        0: {
          src: "/koza-scenes/l162-grammar-02.webp",
          alt: "Leo reads aloud cheerfully with a coffee mug at his sunlit apartment window desk facing an open book on a wooden stand",
          caption:
            "Steady daily reading aloud builds pronunciation even without buying expensive materials (買わずとも).",
        },
      },
      "bookshelf-manual-scene": {
        0: {
          src: "/koza-scenes/l162-grammar-03.webp",
          alt: "Sheepish Leo holds a screwdriver beside a slightly tilted wooden bookshelf, an unfolded diagram, and four leftover screws while Daiki and Mika laugh",
          caption:
            "Building furniture without even glancing at the manual (読みもしないで) leaves four mystery screws behind.",
        },
      },
      "exam-countdown-scene": {
        0: {
          src: "/koza-scenes/l162-grammar-04.webp",
          alt: "Leo smiles gratefully across a steaming glass cup of chamomile tea and a closed navy notebook at encouraging Kenji behind Kissaten Kohaku's counter",
          caption:
            "Three nights before the exam, protecting sleep matters just as much as making every study minute count.",
        },
      },
    },
  },
  "indispensable-nakushitewa": {
    hero: {
      src: "/koza-scenes/l163-cafe-anniversary.webp",
      alt: "Kenji raises a coffee cup to cafe regulars at an anniversary gathering",
      caption: "Kenji thanks the regulars who make Kissaten Kohaku possible.",
    },
    sections: {
      "nakushitewa-atteno": {
        0: {
          src: "/koza-scenes/l163-grammar-01.webp",
          alt: "Kenji smiles behind Kissaten Kohaku's counter beside a burlap sack of fresh roasted coffee beans across from two happy morning regulars",
          caption:
            "A neighborhood coffee shop stands thanks to its regulars (お客様あっての店) and fresh beans (豆なくしては語れない).",
        },
      },
      "kotonashini-kotononaiyouni": {
        0: {
          src: "/koza-scenes/l163-grammar-02.webp",
          alt: "In quiet pre-dawn light, Kenji pours a steady golden stream from a copper gooseneck kettle into a glass coffee dripper",
          caption:
            "Twenty years of brewing without cutting corners even once (手を抜くことなしに) anchors Kenji's craft.",
        },
      },
      "anniversary-interview-scene": {
        0: {
          src: "/koza-scenes/l163-grammar-03.webp",
          alt: "A smiling magazine reporter photographs calico cat Mochi sitting regally on Kissaten Kohaku's counter beside anniversary flowers while Kenji and Leo laugh",
          caption:
            "Mochi steals the 20th-anniversary interview photo right in the center of Kissaten Kohaku's counter.",
        },
      },
      "postmortem-scene": {
        0: {
          src: "/koza-scenes/l163-grammar-04.webp",
          alt: "Leo gestures warmly toward green automated-test checkmarks on a conference-room screen while Manager Takahashi and Sato smile in approval",
          caption:
            "Automated checks and prior reviews ensure the team avoids repeating the same error (起こすことのないように).",
        },
      },
    },
  },
  "no-way-to-subeganai": {
    hero: {
      src: "/koza-scenes/l164-locked-out.webp",
      alt: "Leo stands outside his locked apartment with a bag of ice cream",
      caption: "Locked out in slippers, Leo realizes his spare key is inside.",
    },
    sections: {
      "subeganai-younimo": {
        0: {
          src: "/koza-scenes/l164-grammar-01.webp",
          alt: "Standing on the night sidewalk in house slippers with a convenience-store bag on his wrist, Leo looks helplessly up at his lit third-floor balcony where calico cat Mochi watches",
          caption:
            "With the spare key locked inside on the third floor, Leo couldn't climb up even if he wanted to (登ろうにも登れない).",
        },
      },
      "dounimo-muri-ga-aru": {
        0: {
          src: "/koza-scenes/l164-grammar-02.webp",
          alt: "Leo gazes upward trying to recall a forgotten actor's face at a sunny cafe booth while Mika laughs over a porcelain teacup",
          caption:
            "Sometimes a familiar face floats clearly in mind, yet the name simply will not come back (どうにも思い出せない).",
        },
      },
      "lockout-scene": {
        0: {
          src: "/koza-scenes/l164-grammar-03.webp",
          alt: "Leo in plaid house slippers grins sheepishly at Daiki's open apartment doorway while holding up a tub of half-melted matcha ice cream with two spoons as Daiki laughs",
          caption:
            "Since panicking changes nothing (焦ってもどうにもならない), Leo brings the melting matcha ice cream straight to Daiki's door.",
        },
      },
      "schedule-pushback-scene": {
        0: {
          src: "/koza-scenes/l164-grammar-04.webp",
          alt: "Leo, Sato, and Manager Takahashi review a visual color-coded timeline board calmly in a sunlit Tokyo office meeting area",
          caption:
            "Pointing out objectively when a schedule is strained (無理がある) helps the team set a realistic launch date.",
        },
      },
    },
  },
  "no-need-mademonai-ataranai": {
    hero: {
      src: "/koza-scenes/l165-intern-reassurance.webp",
      alt: "A coworker reassures a worried intern over a draft while Leo watches",
      caption: "A worried intern learns that a small typo is nothing to panic about.",
    },
    sections: {
      "mademonai-hodonokoto": {
        0: {
          src: "/koza-scenes/l165-grammar-01.webp",
          alt: "Leo gestures warmly down a sunny tree-lined Kichijoji street while a grateful traveler with a daypack bows respectfully",
          caption:
            "Offering quick neighborhood directions is nothing big enough to warrant profuse thanks (お礼を言われるほどのことではない).",
        },
      },
      "ataranai-oyobanai-sashitsukaenai": {
        0: {
          src: "/koza-scenes/l165-grammar-02.webp",
          alt: "Mika smiles peacefully up at golden sunset clouds and ginkgo leaves beside a red street postbox after mailing her documents",
          caption:
            "Once every document is submitted, all that remains is to wait calmly for the results (ただ待つのみだ).",
        },
      },
      "intern-typo-scene": {
        0: {
          src: "/koza-scenes/l165-grammar-03.webp",
          alt: "Sato and Leo smile reassuringly in the sunlit office break lounge as a relieved young intern exhales over a warm ceramic cup of roasted green tea",
          caption:
            "Calm understatement reassures a worried newcomer that an internal draft typo is no cause for alarm (心配には及ばない).",
        },
      },
      "exam-eve-scene": {
        0: {
          src: "/koza-scenes/l165-grammar-04.webp",
          alt: "Confident Leo sits behind his closed laptop at Kissaten Kohaku's counter alongside proud Mika and approving Kenji",
          caption:
            "With preparation complete, Leo closes his slides ready to speak with poise on stage (ただ堂々と話すのみ).",
        },
      },
    },
  },
  "worthy-of-nitaru-niatai": {
    hero: {
      src: "/koza-scenes/l166-ramen-review.webp",
      alt: "Leo and Mika enjoy bowls of ramen at a restaurant",
      caption: "After a disappointing movie, a remarkable bowl of ramen is worthy of praise.",
    },
    sections: {
      "nitaru-niatai": {
        0: {
          src: "/koza-scenes/l166-grammar-01.webp",
          alt: "A young researcher in a white lab coat gestures proudly toward a glowing clean-energy leaf turbine prototype as two visitors admire it",
          caption:
            "Breakthrough clean-energy research earns recognition truly worthy of global attention (注目に値する).",
        },
      },
      "nitaeru-nikatakunai": {
        0: {
          src: "/koza-scenes/l166-grammar-02.webp",
          alt: "Leo holding a popcorn cup sighs dramatically beside ruefully laughing Mika as they walk out of a movie theater lobby at dusk",
          caption:
            "Even forgiving viewers walk out groaning when a sequel's plot proves unbearable to watch (見るに耐えない).",
        },
      },
      "movie-ramen-scene": {
        0: {
          src: "/koza-scenes/l166-grammar-03.webp",
          alt: "A veteran ramen chef in a black headband ladles shimmering golden shoyu broth from a steaming stockpot into a ceramic bowl while Leo and Mika watch delightedly",
          caption:
            "Meticulous golden shoyu broth worthy of high praise (賞賛に値する) redeems the whole Saturday night.",
        },
      },
      "mentor-praise-scene": {
        0: {
          src: "/koza-scenes/l166-grammar-04.webp",
          alt: "Leo speaks earnestly over coffee at a sunny booth with calico cat Mochi napping beside him while Kenji nods with quiet respect",
          caption:
            "Inspired by a senior colleague worthy of trust (信頼に足る), Leo vows to grow into the same kind of engineer.",
        },
      },
    },
  },
  "hedged-possibility-n1": {
    hero: {
      src: "/koza-scenes/l167-strategy-debate.webp",
      alt: "Leo listens to colleagues debating around an office table",
      caption: "At a strategy meeting, the team weighs possibilities with careful language.",
    },
    sections: {
      "naimonodemonai-naitomokagiranai": {
        0: {
          src: "/koza-scenes/l167-grammar-01.webp",
          alt: "Leo hangs a spare house key with a green leather fob onto a wooden wall rack in his sunlit apartment entryway",
          caption:
            "Keeping a spare key ready prepares for the chance that even careful people might lose theirs (なくさないとも限らない).",
        },
      },
      "toienakumonai-naimonoka": {
        0: {
          src: "/koza-scenes/l167-grammar-02.webp",
          alt: "Kenji and Mika smile beneath Kissaten Kohaku's wooden eaves as golden sunlight breaks through a cooling summer sun-shower onto potted hydrangeas",
          caption:
            "When a sudden summer shower cools the hot afternoon air, one could call it a welcome rain (恵みの雨と言えなくもない).",
        },
      },
      "strategy-debate-scene": {
        0: {
          src: "/koza-scenes/l167-grammar-03.webp",
          alt: "Leo gestures optimistically toward an onboarding wireframe and green retention chart on a conference-room screen while Sato and Manager Takahashi listen",
          caption:
            "Improving the onboarding screen makes raising retention next month not entirely out of reach (上げられないものでもない).",
        },
      },
      "rainy-picnic-scene": {
        0: {
          src: "/koza-scenes/l167-grammar-04.webp",
          alt: "Mika, Leo, and Daiki laugh over coffee beside a woven picnic basket and red plaid blanket at an autumn cafe window booth",
          caption:
            "Even if afternoon rain interrupts the park plan, holding an indoor floor picnic is not impossible (できないものでもない).",
        },
      },
    },
  },
  "emphatic-denial-yashinai": {
    hero: {
      src: "/koza-scenes/l168-park-jog.webp",
      alt: "Daiki teases Leo on a leafy park path",
      caption: "Daiki teases Leo that his short walk hardly counts as exercise.",
    },
    sections: {
      "demo-nandemonai-marukkiri": {
        0: {
          src: "/koza-scenes/l168-grammar-01.webp",
          alt: "Leo tilts his head in good-natured puzzlement with a pencil over a geometry workbook while Mika laughs warmly across a sunlit dining table",
          caption:
            "Reopening high-school geometry years later reveals formulas completely forgotten from memory (まるっきり忘れていた).",
        },
      },
      "yashinai-tameshiganai-uchinihairanai": {
        0: {
          src: "/koza-scenes/l168-grammar-02.webp",
          alt: "Calico cat Mochi sits wide-eyed on a counter stool staring up at a saucer of fish-shaped treats held out of reach by chuckling Kenji",
          caption:
            "Announcing a cat diet means little when there is no way Mochi will ever resist treats (我慢しやしない).",
        },
      },
      "sunday-jog-scene": {
        0: {
          src: "/koza-scenes/l168-grammar-03.webp",
          alt: "Leo proudly holds a paper bakery bag with a golden melon-pan outside a sunny parkside bakery as Daiki laughs skeptically and Mika giggles",
          caption:
            "A ten-minute stroll to buy morning melon-pan hardly counts as a real workout (運動のうちに入らない).",
        },
      },
      "trivia-night-scene": {
        0: {
          src: "/koza-scenes/l168-grammar-04.webp",
          alt: "Amazed Daiki looks at modestly smiling Leo across Kissaten Kohaku's evening counter while Kenji holds up a cream trivia card",
          caption:
            "Guessing one history question from yesterday's novel makes Leo insist he is no expert in the least (詳しくも何ともない).",
        },
      },
    },
  },
  "rhetorical-certainty-n1": {
    hero: {
      src: "/koza-scenes/l169-late-coworker.webp",
      alt: "Mika and Leo react as a late coworker enters the meeting room",
      caption: "A wildly late arrival and an absurd excuse test Mika's patience.",
    },
    sections: {
      "denakute-nandarou-dewa-arumaika": {
        0: {
          src: "/koza-scenes/l169-grammar-01.webp",
          alt: "A kind older shopkeeper in an indigo apron offers a spare clear umbrella to a grateful young traveler on a rain-glistening twilight lane",
          caption:
            "Offering a spare umbrella to a stranger captures the true charm of the neighborhood (この町の魅力でなくてなんだろう).",
        },
      },
      "dewa-arumaishi-nimo-hodogaaru": {
        0: {
          src: "/koza-scenes/l169-grammar-02.webp",
          alt: "Mika gestures in playful exasperation across a diner table as sheepish Daiki nudges green bell peppers to the rim of his hamburger-steak plate",
          caption:
            "Pushing disliked vegetables to the edge of the plate invites a playful rebuke (小学生ではあるまいし).",
        },
      },
      "late-alarm-scene": {
        0: {
          src: "/koza-scenes/l169-grammar-03.webp",
          alt: "Daiki raises an apologetic palm beside a clockmaker window of twin-bell alarm clocks while Mika folds her arms and Leo chuckles",
          caption:
            "Arriving forty-five minutes late and blaming a tired phone alarm pushes an excuse too far (遅刻にもほどがある).",
        },
      },
      "editorial-club-scene": {
        0: {
          src: "/koza-scenes/l169-grammar-04.webp",
          alt: "Seated in a sunlit crimson-velvet corner booth at Kissaten Kohaku, Leo beams over a folded Sunday newspaper feature as Kenji smiles warmly beside the table",
          caption:
            "A Sunday column asks whether small craft shops are being rediscovered in an efficiency-driven era (見直されているのではなかろうか).",
        },
      },
    },
  },
  "utmost-extremes-kiwamaru": {
    hero: {
      src: "/koza-scenes/l170-design-award.webp",
      alt: "Leo accepts a design award as colleagues applaud",
      caption: "Leo expresses his delight at a community design awards ceremony.",
    },
    sections: {
      "kiwamaru-kiwamarinai": {
        0: {
          src: "/koza-scenes/l170-grammar-01.webp",
          alt: "An older resident with a garden broom and a young woman beside her parked bicycle look up in concern at a drone buzzing near residential wires",
          caption:
            "Buzzing an unlicensed drone low near neighborhood power lines is an utterly reckless act (危険極まりない).",
        },
      },
      "no-itari-no-kiwami-kagirida": {
        0: {
          src: "/koza-scenes/l170-grammar-02.webp",
          alt: "Leo in a navy yukata and camel haori cradles a steaming teacup on a snowy mountain inn veranda beside an outdoor stone bath",
          caption:
            "Sipping hot green tea on a snowy hot-spring veranda embodies the height of luxury (贅沢の極み).",
        },
      },
      "award-ceremony-scene": {
        0: {
          src: "/koza-scenes/l170-grammar-03.webp",
          alt: "Kenji in a charcoal tweed blazer speaks gratefully behind an oak lectern beside a crystal trophy while Leo and Mika beam in the front row",
          caption:
            "Accepting the community photo-exhibition prize fills Kenji with the utmost honor and joy (光栄の至り・嬉しい限りだ).",
        },
      },
      "youth-folly-scene": {
        0: {
          src: "/koza-scenes/l170-grammar-04.webp",
          alt: "Mika laughs holding up an old photo of bleached-blond twenty-year-old Daiki in a t-shirt beside a snowman while Leo grins and Daiki blushes",
          caption:
            "Posing in short sleeves beside a winter snowman at age twenty prompts blushing over youthful folly (若気の至り).",
        },
      },
    },
  },
  "intensifiers-konouenai": {
    hero: {
      src: "/koza-scenes/l171-fuji-sunrise.webp",
      alt: "Leo and Mika admire a sunrise and Mount Fuji above the clouds",
      caption: "A breathtaking dawn view leaves Leo searching for words.",
    },
    sections: {
      "konouenai-toittaranai-nonannotte": {
        0: {
          src: "/koza-scenes/l171-grammar-01.webp",
          alt: "Bundled in winter parkas on a frosted pre-dawn mountain deck, Leo and Mika smile with rosy cheeks beside two steaming enamel mugs of hot cocoa",
          caption:
            "Steaming hot cocoa on a freezing pre-dawn observatory deck tastes delicious beyond words (美味しいといったらない).",
        },
      },
      "nantoiu-kiriganai": {
        0: {
          src: "/koza-scenes/l171-grammar-02.webp",
          alt: "Mika laughs while drawing dozens of tiny red coffee-cup icons across a hand-drawn neighborhood map of Kichijoji as Leo watches in amazement",
          caption:
            "Once Mika starts listing favorite cafes around Kichijoji, there is truly no end to them (切りがない).",
        },
      },
      "fuji-dawn-scene": {
        0: {
          src: "/koza-scenes/l171-grammar-03.webp",
          alt: "Leo, Mika, and Daiki holding a warm golden coffee can beam in radiant sunrise light above a sea of golden clouds at Mount Fuji",
          caption:
            "Watching a sea of clouds turn gold over warm canned coffee brings unsurpassed happiness (幸せなことこの上ない).",
        },
      },
      "souvenir-shop-scene": {
        0: {
          src: "/koza-scenes/l171-grammar-04.webp",
          alt: "Inside a sunlit Mount Fuji gift shop, Mika carries a basket of cookie boxes, Leo holds roasted coffee beans, and Daiki holds up a Fuji-patterned cat collar",
          caption:
            "Between mountain cookies, local coffee beans for Kenji, and a collar for Mochi, souvenir shopping has no end (切りがない).",
        },
      },
    },
  },
  "unique-and-unmatched-naradewa": {
    hero: {
      src: "/koza-scenes/l172-autumn-street-fair.webp",
      alt: "Leo writes notes as Kenji roasts coffee at an autumn street fair",
      caption: "Leo celebrates Kichijoji's autumn charm and Kenji's roasting skill.",
    },
    sections: {
      "naradewa-kitteno": {
        0: {
          src: "/koza-scenes/l172-grammar-01.webp",
          alt: "Mika admires a warm speckled handmade clay teacup of roasted green tea in a sunlit Kichijoji pottery studio while a smiling potter stands behind his counter",
          caption:
            "Earthy glazed pottery carries a gentle warmth unique to handmade craft (手仕事ならではの温かみ).",
        },
      },
      "ooite-nimomashite-kurabemono": {
        0: {
          src: "/koza-scenes/l172-grammar-02.webp",
          alt: "In a sunlit apartment kitchen, Mika closes her eyes savoring fragrant steam from freshly ground pour-over coffee beside a wooden mill and forgotten instant jar",
          caption:
            "A cup brewed from freshly ground beans offers an aroma incomparable to instant coffee (インスタントとは比べものにならない).",
        },
      },
      "magazine-column-scene": {
        0: {
          src: "/koza-scenes/l172-grammar-03.webp",
          alt: "At an autumn window booth overlooking crimson maples and golden ginkgos, Leo beams beside his open laptop as Mika reads his Kichijoji column draft",
          caption:
            "Leo's feature praises Kichijoji's autumn pace and introduces Kenji as the town's foremost siphon master (吉祥寺きっての名人).",
        },
      },
      "live-jazz-scene": {
        0: {
          src: "/koza-scenes/l172-grammar-04.webp",
          alt: "A jazz musician plays a brass tenor saxophone under a warm spotlight in a brick basement club while Daiki, Mika, and Leo listen at a candlelit table",
          caption:
            "Live basement acoustics deliver a power incomparable to listening through earbuds (イヤホンとは比べものにならない).",
        },
      },
    },
  },
  "universal-concession-deare": {
    hero: {
      src: "/koza-scenes/l173-museum-charter.webp",
      alt: "Leo and Mika read a bronze plaque in an art museum",
      caption: "A museum charter introduces sweeping, formal concessions.",
    },
    sections: {
      "deare-dearouto": {
        0: {
          src: "/koza-scenes/l173-grammar-01.webp",
          alt: "An older gentleman with a vintage film camera and a young art student with a compact camera admire framed photographs together in a sunlit gallery",
          caption:
            "Whether professional or amateur, the neighborhood photography exhibition welcomes every entrant (プロであれアマチュアであれ).",
        },
      },
      "ikanaru-ikani-wadoudeare": {
        0: {
          src: "/koza-scenes/l173-grammar-02.webp",
          alt: "A relieved lead designer at an oak studio workbench holding a park pavilion model smiles as two colleagues arrive with drawing tubes to share the work",
          caption:
            "However talented someone may be, no one can carry an entire project alone (いかに優秀な人であれ).",
        },
      },
      "museum-charter-scene": {
        0: {
          src: "/koza-scenes/l173-grammar-03.webp",
          alt: "Leo proudly slips a crisp white photo submission envelope into an oak entry box in a sunlit museum lobby while Mika smiles encouragingly",
          caption:
            "Whatever the contest outcome may be, Leo takes pride in stepping forward and entering (結果はどうであれ).",
        },
      },
      "company-values-scene": {
        0: {
          src: "/koza-scenes/l173-grammar-04.webp",
          alt: "Manager Takahashi, Sato, and Leo huddle beside a glass whiteboard displaying a smiling user icon and heart-shield graphic in a sunlit office",
          caption:
            "However technology evolves, the team keeps real human peace of mind at the center of every design (いかに技術が進歩しようとも).",
        },
      },
    },
  },
  "no-matter-youga-youto": {
    hero: {
      src: "/koza-scenes/l174-park-concert.webp",
      alt: "Leo and Mika prepare instruments for an outdoor concert under cloudy skies",
      caption: "The neighborhood concert is going ahead, rain or shine.",
    },
    sections: {
      "youga-youto": {
        0: {
          src: "/koza-scenes/l174-grammar-01.webp",
          alt: "Mika waves a warm farewell on a golden-sunset bullet-train platform to a smiling childhood friend standing beside a rolling suitcase",
          caption:
            "No matter how far away a close friend moves, a lasting bond stays unchanged (どんなに遠くへ引っ越そうと).",
        },
      },
      "paired-extremes-izureni": {
        0: {
          src: "/koza-scenes/l174-grammar-02.webp",
          alt: "Daiki holds a soccer ball against his hip with a bright grin alongside two cheerful teammates on a sunlit park field at sunset",
          caption:
            "Whether they win or lose the match, the teammates look forward to celebrating together afterward (勝とうが負けようが).",
        },
      },
      "park-concert-scene": {
        0: {
          src: "/koza-scenes/l174-grammar-03.webp",
          alt: "Beneath a sturdy fairy-lit white waterproof stage canopy in Inokashira Park as storm clouds gather, Mika, Leo, and thumbs-up Daiki stand beside an acoustic guitar",
          caption:
            "Protected by the waterproof tent, the park live show starts at four whether it rains or not (雨が降ろうと降るまいと).",
        },
      },
      "career-chat-scene": {
        0: {
          src: "/koza-scenes/l174-grammar-04.webp",
          alt: "Leo in loosened office attire smiles with fresh resolve over evening coffee at Kissaten Kohaku's counter as Kenji nods encouragingly",
          caption:
            "Whether he is chosen or not, volunteering for the new project is experience that will never go to waste (選ばれようが選ばれまいが).",
        },
      },
    },
  },
  "formal-concession-towaie": {
    hero: {
      src: "/koza-scenes/l175-chilly-spring.webp",
      alt: "Leo reads a magazine over coffee beside a breezy spring window",
      caption: "Although spring has arrived, the morning at Kohaku is still chilly.",
    },
    sections: {
      "towaie-toiedomo-tote": {
        0: {
          src: "/koza-scenes/l175-grammar-01.webp",
          alt: "Mika in a camel spring trench coat holds her cream knit scarf snug against a chilly breeze as pink cherry-blossom petals swirl along a canal path",
          caption:
            "Although April has arrived and cherry blossoms are blooming, a brisk morning wind still calls for a coat (春とはいえ).",
        },
      },
      "tatokorode-nishitatokorode": {
        0: {
          src: "/koza-scenes/l175-grammar-02.webp",
          alt: "In a quiet twilight Tokyo office after hours, Manager Takahashi reviews a pastel-coded team timeline binder beside a cup of green tea",
          caption:
            "Even from a seemingly strict manager's standpoint, quiet after-hours care goes into protecting the team (部長にしたところで).",
        },
      },
      "hybrid-work-scene": {
        0: {
          src: "/koza-scenes/l175-grammar-03.webp",
          alt: "Leo and Mika talk expressively across steaming coffee cups and an illustrated home-office magazine at a spring window booth in Kissaten Kohaku",
          caption:
            "Although remote work is convenient, maintaining warm human connection remains vital for any team (便利だとはいえ).",
        },
      },
      "missed-bus-scene": {
        0: {
          src: "/koza-scenes/l175-grammar-04.webp",
          alt: "On a streetlamp-lit Tokyo avenue at night as the last bus's red taillights recede in the distance, Leo gestures calmly to ruefully laughing Daiki",
          caption:
            "Even if they sprinted to the next light now, catching the departed last bus would be impossible (走ったところで).",
        },
      },
    },
  },
  "partial-concession-kosoare": {
    hero: {
      src: "/koza-scenes/l176-neighborhood-bistro.webp",
      alt: "Leo talks with a dining companion at a cozy bistro",
      caption: "A modest neighborhood restaurant makes an unforgettable impression.",
    },
    sections: {
      "kosoare-kososure": {
        0: {
          src: "/koza-scenes/l176-grammar-01.webp",
          alt: "A regular customer savors a traditional grilled-salmon lunch tray across a hinoki wood counter as a kindly older diner owner smiles in a white apron",
          caption:
            "A neighborhood diner may lack flashiness, yet its gentle home-cooked flavor draws regulars back every day (派手さこそないが).",
        },
      },
      "naimademo-tokoroo": {
        0: {
          src: "/koza-scenes/l176-grammar-02.webp",
          alt: "Seated on a sunlit bench in Inokashira Park beside a closed study book, Leo speaks politely and apologetically on his smartphone",
          caption:
            "Apologizing politely for calling during someone's day off softens an unexpected interruption (お休みのところを).",
        },
      },
      "client-greeting-scene": {
        0: {
          src: "/koza-scenes/l176-grammar-03.webp",
          alt: "Leo holding a navy portfolio and Sato welcome poised client Ms. Hayashi with warm smiles in a sunlit glass office lobby",
          caption:
            "Welcoming a busy visitor with お忙しいところを acknowledges their time while promising steady improvements (完璧ではないまでも).",
        },
      },
      "bistro-dinner-scene": {
        0: {
          src: "/koza-scenes/l176-grammar-04.webp",
          alt: "Across a warm candlelit bistro table holding an empty stew cocotte and a slice of chocolate-strawberry cake, Mika winks playfully as Leo laughs",
          caption:
            "Caught ordering rich cake despite her diet (ダイエット中というところを), Mika earns a warm laugh at the cozy bistro.",
        },
      },
    },
  },
  "defiance-oyosoni-oshite": {
    hero: {
      src: "/koza-scenes/l177-marathon-finish.webp",
      alt: "A veteran runner crosses a marathon finish line in the rain",
      caption: "A veteran runner reaches the finish despite wind and rain.",
    },
    sections: {
      "oyosoni-monotomosezuni": {
        0: {
          src: "/koza-scenes/l177-grammar-01.webp",
          alt: "In a tranquil sunlit back alley far from distant street crowds, calico cat Mochi sleeps on a bench while Kenji waters potted ferns with a copper can",
          caption:
            "Far removed from the bustle by the station, a peaceful rhythm flows outside back-alley Kissaten Kohaku (駅前の喧騒をよそに).",
        },
      },
      "okaerimizu-oshite": {
        0: {
          src: "/koza-scenes/l177-grammar-02.webp",
          alt: "A moved young woodworker holds his hand to his chest beside a sculpted wooden vessel as his elderly master arrives smiling with a rain-damp umbrella",
          caption:
            "Braving wind and rain, a mentor comes to celebrate his apprentice's very first solo exhibition (悪天候を押して).",
        },
      },
      "tama-marathon-scene": {
        0: {
          src: "/koza-scenes/l177-grammar-03.webp",
          alt: "Daiki sprints grinning through silver rain along the Tama River course while Leo and Mika cheer from the sideline beneath clear umbrellas",
          caption:
            "Completely unfazed by the cold rain (冷たい雨をものともせずに), Daiki charges strongly toward the finish.",
        },
      },
      "kenji-origin-scene": {
        0: {
          src: "/koza-scenes/l177-grammar-04.webp",
          alt: "Beside a copper coffee roaster and a framed sepia photo of young Kenji on the wall, silver-bearded Kenji reminisces warmly with admiring Leo",
          caption:
            "Twenty years earlier, Kenji pushed past skepticism (周囲の反対を押し切って) and poured himself into roasting craft.",
        },
      },
    },
  },
  "setting-aside-sateoki": {
    hero: {
      src: "/koza-scenes/l178-jigsaw-dinner.webp",
      alt: "Leo works on a jigsaw puzzle while Mika looks on and dinner waits",
      caption: "Leo becomes so absorbed in a puzzle that dinner goes cold.",
    },
    sections: {
      "sateoki-socchinokede": {
        0: {
          src: "/koza-scenes/l178-grammar-01.webp",
          alt: "Leaving his open textbook untouched under a desk lamp, Leo cheerfully dusts his apartment bookshelf with a yellow feather duster",
          caption:
            "Ignoring exam prep completely to deep-clean the bookshelf is a classic pre-test distraction (試験勉強をそっちのけで).",
        },
      },
      "naraizashirazu-kaimonaku": {
        0: {
          src: "/koza-scenes/l178-grammar-02.webp",
          alt: "Holding a blue wash towel under a porch roof beside a soapy yellow bucket, Daiki stares in comical defeat as heavy rain drenches his freshly washed car",
          caption:
            "An hour of careful car-washing goes all in vain when an afternoon cloudburst hits (丁寧に洗車した甲斐もなく).",
        },
      },
      "puzzle-night-scene": {
        0: {
          src: "/koza-scenes/l178-grammar-03.webp",
          alt: "Laughing Daiki points toward smug calico cat Mochi hiding the final blue jigsaw piece under his paw on the sofa as Leo gasps and Mika giggles beside curry plates",
          caption:
            "Once Mochi's hidden puzzle piece is spotted, Daiki suggests setting jokes aside and reheating the neglected curry (冗談はさておき).",
        },
      },
      "office-priorities-scene": {
        0: {
          src: "/koza-scenes/l178-grammar-04.webp",
          alt: "With pastel color swatches set aside at the desk corner, Sato and Leo focus on green search-performance bars on a wide office monitor",
          caption:
            "Setting fine color shades aside for now lets the team prioritize search speed first (細かい色合いはさておき).",
        },
      },
    },
  },
  "striking-contrasts-hikikae": {
    hero: {
      src: "/koza-scenes/l179-crowded-train.webp",
      alt: "Leo considers a crowded commuter train under a clear blue sky",
      caption: "After yesterday's storm, Leo faces blue skies and a packed train.",
    },
    sections: {
      "hikikae-uttekawatte": {
        0: {
          src: "/koza-scenes/l179-grammar-01.webp",
          alt: "Mika sits serenely behind an immaculate desk with a succulent while Leo grins sheepishly beside teetering stacks of folders and blank notes",
          caption:
            "In stark contrast to Mika's tidy workspace (美香さんに引き換え), Leo's side of the table piles up fast.",
        },
      },
      "kurainara-hougamashida-nara-mo": {
        0: {
          src: "/koza-scenes/l179-grammar-02.webp",
          alt: "Wearing a navy helmet and office suit, Leo rides a mint-green bicycle happily along a sunny riverside path while a distant commuter train crosses a bridge",
          caption:
            "Rather than getting squished on a packed express train, Leo prefers waking early to cycle in the sun (満員電車に乗るくらいなら).",
        },
      },
      "rush-hour-scene": {
        0: {
          src: "/koza-scenes/l179-grammar-03.webp",
          alt: "Under a crystal-clear post-storm blue sky, Mika and Leo walk cheerfully past sparkling sidewalk puddles on their way to the local train station",
          caption:
            "In total reversal from yesterday's downpour (昨日の大雨とは打って変わって), Tuesday dawns clear and bright.",
        },
      },
      "mochi-regulars-scene": {
        0: {
          src: "/koza-scenes/l179-grammar-04.webp",
          alt: "Calico cat Mochi sleeps curled up on Leo's plaid scarf on Kissaten Kohaku's counter while Leo sips coffee quietly and Daiki and Kenji chuckle",
          caption:
            "Mochi sleeps boldly on a guest's scarf, and Leo is just as softhearted for sipping quietly not to wake him (餅も餅ならレオもレオだ).",
        },
      },
    },
  },
  "instant-triggers-yainaya": {
    hero: {
      src: "/koza-scenes/l180-mochi-tuna.webp",
      alt: "Mochi rushes toward Leo as he opens a can of tuna",
      caption: "The instant Leo opens a tuna can, Mochi comes running.",
    },
    sections: {
      "yainaya-gahayaika-nari": {
        0: {
          src: "/koza-scenes/l180-grammar-01.webp",
          alt: "Stepping in from the bright summer sun, Daiki waves enthusiastically for Kissaten Kohaku's coldest iced coffee as Kenji laughs behind a frosty glass",
          caption:
            "The very second Daiki steps through the door, he calls out for Kenji's coldest iced coffee (店に入ってくるなり).",
        },
      },
      "tomiruya-tomiruto": {
        0: {
          src: "/koza-scenes/l180-grammar-02.webp",
          alt: "Calico cat Mochi peeks stealthily over the edge of a sunlit dining table toward a steaming plate of grilled mackerel as Leo spots him in amusement",
          caption:
            "Spotting grilled fish on the table, Mochi creeps silently into position in an instant (焼き魚と見るや).",
        },
      },
      "mochi-tuna-scene": {
        0: {
          src: "/koza-scenes/l180-grammar-03.webp",
          alt: "Calico cat Mochi happily munches flaked tuna from a blue dish on Kissaten Kohaku's counter while Leo, Mika, and Kenji holding a silver tin laugh",
          caption:
            "No sooner does Kenji pop open a tuna tin than Mochi rockets over to feast (缶を開けるや否や).",
        },
      },
      "mystery-novel-scene": {
        0: {
          src: "/koza-scenes/l180-grammar-04.webp",
          alt: "At a cozy cafe booth beside a navy mystery paperback stamped with a gold magnifying glass, Leo raises an animated finger as Mika grins in suspense",
          caption:
            "Thrilling mystery novels rely on instant-trigger expressions to dramatize sudden entrances and plot turns.",
        },
      },
    },
  },
  "unintended-triggers-sobakara": {
    hero: {
      src: "/koza-scenes/l181-kanji-flashcards.webp",
      alt: "Leo studies kanji flashcards scattered across his apartment floor",
      caption: "Leo struggles to remember kanji as fast as he studies them.",
    },
    sections: {
      "n1-181-sobakara": {
        0: {
          src: "/koza-scenes/l181-grammar-01.webp",
          alt: "Mika laughs holding a coral yarn ball beside a tidy toy basket as calico cat Mochi bats colorful felt balls right back across the living-room rug",
          caption:
            "Mochi scatters his toys across the rug as fast as Mika finishes tidying them up (片付けるそばから).",
        },
      },
      "n1-181-hazumi-hyoshi": {
        0: {
          src: "/koza-scenes/l181-grammar-02.webp",
          alt: "At a sunlit desk stacked with blank flashcards, relieved Leo catches a tipping white teacup one-handed by reflex while Mika smiles beside him",
          caption:
            "Bumping a mug on the turn triggers a split-second one-handed reflex save (振り向いた拍子に・とっさに).",
        },
      },
      "n1-181-katoomoikiya-tossani": {
        0: {
          src: "/koza-scenes/l181-grammar-03.webp",
          alt: "Calico cat Mochi pounces atop a stack of blank flashcards on the coffee table sending cards fluttering as Leo gasps and Mika laughs beside two teacups",
          caption:
            "Just when Leo thinks he can catch his breath (一息つけるかと思いきや), Mochi scatters the flashcard stack.",
        },
      },
      "n1-181-comparison": {
        0: {
          src: "/koza-scenes/l181-grammar-04.webp",
          alt: "Standing dry under a walkway canopy holding a closed navy umbrella, Leo smiles wryly as heavy rain pours down beneath a deceptive patch of blue sky",
          caption:
            "Just when the rain seems to have stopped, an even heavier downpour begins (雨がやんだかと思いきや).",
        },
      },
    },
  },
  "milestones-osakaini-kawakiri": {
    hero: {
      src: "/koza-scenes/l182-retired-mug.webp",
      alt: "Kenji and Leo look at a cracked ceramic mug on the cafe counter",
      caption: "Kenji's old cracked mug marks the end of an era at the cafe.",
    },
    sections: {
      "n1-182-sakai-kini": {
        0: {
          src: "/koza-scenes/l182-grammar-01.webp",
          alt: "From a wooden mountain-pass lookout, Leo admires warm golden autumn maples on the left valley side meeting snow-dusted misty pines on the right",
          caption:
            "Across a mountain pass watershed, both the climate and landscape shift dramatically (この峠を境に).",
        },
      },
      "n1-182-kawakiri": {
        0: {
          src: "/koza-scenes/l182-grammar-02.webp",
          alt: "Kenji places his retired twenty-year-old ceramic mug with a fine golden repair seam onto a wooden display shelf while Leo and Mika watch fondly",
          caption:
            "Taking last week's crack as a turning point (ひびが入ったのを機に), Kenji gives his longtime partner mug a place of honor.",
        },
      },
      "n1-182-kagiri-tekaratoiumono": {
        0: {
          src: "/koza-scenes/l182-grammar-03.webp",
          alt: "Calico cat Mochi lounges in Kissaten Kohaku's sunny window as visitors admire him outside while Mika, Leo, and Kenji smile beside kraft coffee-bean bags",
          caption:
            "Starting with last year's event, bean orders and new visitors have grown steadily alongside Mochi's mascot charm (イベントを機に・てからというもの).",
        },
      },
      "n1-182-comparison": {
        0: {
          src: "/koza-scenes/l182-grammar-04.webp",
          alt: "Leo and Mika stroll happily along a sunlit cobblestone shopping street lined with newly opened cafes and flower wreaths",
          caption:
            "Kicking off with one beloved shop's success, new neighborhood cafes opened one after another (成功を皮切りに).",
        },
      },
    },
  },
  "time-frames-ohikaete-katsute": {
    hero: {
      src: "/koza-scenes/l183-riverside-exam.webp",
      alt: "Leo reflects over study books on a riverside bench at dusk",
      caption: "With the N1 exam approaching, Leo reflects on how far he has come.",
    },
    sections: {
      "n1-183-hikaete-hete": {
        0: {
          src: "/koza-scenes/l183-grammar-01.webp",
          alt: "In the sunlit hinoki lobby of a new boutique hotel, a female manager with a clipboard and a male staff member inspect a white-orchid arrangement",
          caption:
            "With grand opening right ahead, hotel staff complete their final lobby inspections (オープンを控えて).",
        },
      },
      "n1-183-orini-arakajime": {
        0: {
          src: "/koza-scenes/l183-grammar-02.webp",
          alt: "Outside a sunlit brick university gate lined with golden ginkgo trees, confident Leo gestures down the path while proud Mika beams beside him",
          caption:
            "Scouting the route to the test center in advance (あらかじめ) shows how far Leo has come since his first day in Tokyo.",
        },
      },
      "n1-183-katsute-mohaya": {
        0: {
          src: "/koza-scenes/l183-grammar-03.webp",
          alt: "Before a conference screen showing three glowing green completion rings, Manager Takahashi stands with poised confidence flanked by smiling Sato and Leo",
          caption:
            "After six months of development (六ヶ月の開発を経て), no one doubts the upcoming service launch any longer (もはや).",
        },
      },
      "n1-183-comparison": {
        0: {
          src: "/koza-scenes/l183-grammar-04.webp",
          alt: "An older fisherman in a cable-knit sweater smiles over a sunny harbor where white wooden fishing boats bob beside a lively seaside promenade",
          caption:
            "Once a quiet fishing village (かつて小さな漁村だった町), the harbor now welcomes visitors along its sunny boardwalk.",
        },
      },
    },
  },
  "dual-actions-katawara-gatera": {
    hero: {
      src: "/koza-scenes/l184-roaster-essay.webp",
      alt: "Kenji writes in a notebook beside his coffee-roasting equipment",
      caption: "Alongside running his cafe, Kenji writes a neighborhood essay.",
    },
    sections: {
      "n1-184-katawara": {
        0: {
          src: "/koza-scenes/l184-grammar-01.webp",
          alt: "In a sunlit book-lined university study, a smiling professor in tortoiseshell glasses holds a fountain pen over an open notebook beside clothbound volumes",
          caption:
            "Alongside teaching at a university, she pursues a second calling as a literary translator (大学で教えるかたわら).",
        },
      },
      "n1-184-gatera-katagata-kanete": {
        0: {
          src: "/koza-scenes/l184-grammar-02.webp",
          alt: "Leo arrives at Kissaten Kohaku carrying two glass milk bottles in a canvas bag while Mika smiles and Kenji stands behind his closed essay notebook",
          caption:
            "Picking up milk while out on a morning walk (散歩がてら) meets Kenji finishing the essay he writes alongside running the cafe.",
        },
      },
      "n1-184-nagarani": {
        0: {
          src: "/koza-scenes/l184-grammar-03.webp",
          alt: "Mika beams with a silver spoon over an old-fashioned caramel custard pudding at Kissaten Kohaku while Leo and Kenji smile and calico cat Mochi naps in a sunbeam",
          caption:
            "Kenji's traditional firm custard pudding (昔ながらの固めプリン) pairs with Mochi's born talent for napping.",
        },
      },
      "n1-184-comparison": {
        0: {
          src: "/koza-scenes/l184-grammar-04.webp",
          alt: "Around a sunlit restaurant table of bento lunches and yellow flowers, Manager Takahashi raises an iced tea glass with Leo and Sato to welcome a smiling new hire",
          caption:
            "A department lunch that also doubles as a newcomer welcome gathering exemplifies 〜を兼ねて.",
        },
      },
    },
  },
  "point-of-no-return-tarasaigo": {
    hero: {
      src: "/koza-scenes/l185-birthday-secret.webp",
      alt: "Leo hesitates over a birthday message on his laptop",
      caption: "Leo thinks twice before sending a secret birthday plan to everyone.",
    },
    sections: {
      "n1-185-tarasaigo-soremadeda": {
        0: {
          src: "/koza-scenes/l185-grammar-01.webp",
          alt: "As pale pink dawn filters through his living-room curtains beside a resting gamepad, bleary-eyed Leo holds a coffee mug realizing he stayed up all night",
          caption:
            "Once an absorbing game begins, there is no turning back before morning light arrives (始めたら最後).",
        },
      },
      "n1-185-samonaito-temoshiranai": {
        0: {
          src: "/koza-scenes/l185-grammar-02.webp",
          alt: "Beside a wrapped gift box, Mika points alertly to recipient icons on Leo's laptop screen as relieved Leo pulls back before hitting send",
          caption:
            "Stopping a Reply-All message in time saves the surprise party before Manager Takahashi sees it (見られたら最後).",
        },
      },
      "n1-185-tara-tade-tokoroda": {
        0: {
          src: "/koza-scenes/l185-grammar-03.webp",
          alt: "Across Kissaten Kohaku's counter, Mika raises a playful teasing finger at sheepish Leo while Kenji laughs warmly",
          caption:
            "Even if Leo got a whole month off, Kenji jokes that having free time brings its own restlessness by day three (休めたら休めたで).",
        },
      },
      "n1-185-summary-map": {
        0: {
          src: "/koza-scenes/l185-grammar-04.webp",
          alt: "At an open doorway as autumn leaves swirl outside, Mika holds out a warm cobalt fleece jacket to Daiki standing in a thin short-sleeved t-shirt",
          caption:
            "Heading into a cold autumn wind in short sleeves invites a caring warning: don't blame me if you catch a cold (風邪を引いても知らないよ).",
        },
      },
    },
  },
  "thresholds-tonaruto-toareba": {
    hero: {
      src: "/koza-scenes/l186-hokkaido-trip.webp",
      alt: "Excited coworkers raise passports at a meeting about a Hokkaido trip",
      caption: "The mention of a free Hokkaido trip brings out eager volunteers.",
    },
    sections: {
      "n1-186-tonaruto-toareba": {
        0: {
          src: "/koza-scenes/l186-grammar-01.webp",
          alt: "Dressed in a crisp white shirt and tie with arms folded, Daiki studies a dual-monitor network diagram with laser-sharp professional focus",
          caption:
            "Even an easygoing friend transforms completely when serious work is on the line (仕事となると).",
        },
      },
      "n1-186-nikakattewa": {
        0: {
          src: "/koza-scenes/l186-grammar-02.webp",
          alt: "Beside a plain brown grocery bag and copper kettle at Kissaten Kohaku, Mika sips her coffee in amazed delight as Leo grins and Kenji beams",
          caption:
            "In Kenji's skilled hands, even ordinary supermarket beans taste like a specialty pour-over (健二さんにかかっては).",
        },
      },
      "n1-186-nikakatteiru": {
        0: {
          src: "/koza-scenes/l186-grammar-03.webp",
          alt: "In front of a presentation screen showing a green silhouette map of Hokkaido, Manager Takahashi and Sato smile as Leo pumps a determined fist",
          caption:
            "With joint-project success hinging on the opening pitch (プレゼンにかかっている), Hokkaido ramen fires up Leo's resolve.",
        },
      },
      "n1-186-comparison": {
        0: {
          src: "/koza-scenes/l186-grammar-04.webp",
          alt: "Outside a sunny apartment walkway beside stacked moving boxes, Leo smiles gratefully as cheerful Daiki gives an enthusiastic thumbs-up",
          caption:
            "When a close friend asks for help, Daiki pitches in without hesitation (親友の頼みとあれば).",
        },
      },
    },
  },
  "depending-on-ikan-n1": {
    hero: {
      src: "/koza-scenes/l187-festival-notice.webp",
      alt: "Leo and Mika read a festival notice at a train station",
      caption: "An official festival notice explains what depends on the weather.",
    },
    sections: {
      "n1-187-ikanda": {
        0: {
          src: "/koza-scenes/l187-grammar-01.webp",
          alt: "Across a sunlit walnut conference table overlooking the Tokyo skyline, Manager Takahashi and a counterpart executive talk calmly over closed leather portfolios",
          caption:
            "Depending on how negotiations proceed, an agreement could be finalized within next month (交渉の進み具合いかんでは).",
        },
      },
      "n1-187-ikannikakawarazu-niyorazu": {
        0: {
          src: "/koza-scenes/l187-grammar-02.webp",
          alt: "In a sunlit entryway, curious calico cat Mochi looks up at Leo and Mika holding a painted goldfish summer fan before they head to the festival",
          caption:
            "Because the festival venue bars pets regardless of the reason (理由のいかんにかかわらず), Mochi stays cozy at home.",
        },
      },
      "n1-187-youniyottewa": {
        0: {
          src: "/koza-scenes/l187-grammar-03.webp",
          alt: "Beside a closed practice workbook and heart-foam latte at Kissaten Kohaku, Leo smiles with renewed optimism as Mika and Kenji encourage him",
          caption:
            "Depending on how one views a tough mock test (受け止めようによっては), spotting weak points early becomes good fortune.",
        },
      },
      "n1-187-comparison": {
        0: {
          src: "/koza-scenes/l187-grammar-04.webp",
          alt: "In a sunlit community workshop, an instructor in an indigo tunic holds up a tied floral furoshiki bundle for three smiling learners of diverse ages and backgrounds",
          caption:
            "Open regardless of nationality or experience (国籍や経験のいかんを問わず), the community course welcomes everyone.",
        },
      },
    },
  },
  "formal-cause-yueni-toatte": {
    hero: {
      src: "/koza-scenes/l188-sold-out-bakery.webp",
      alt: "Leo finds a bakery already sold out in the morning",
      caption: "The holiday crowd has emptied the bakery shelves by nine.",
    },
    sections: {
      "n1-188-yueni-kototote": {
        0: {
          src: "/koza-scenes/l188-grammar-01.webp",
          alt: "Outside Kissaten Kohaku on a sunny cobblestone lane, Kenji smiles warmly in his barista apron as an older grandmother and young neighbor greet him",
          caption:
            "Because of his steady sincerity, Kenji enjoys deep trust throughout the neighborhood (誠実さゆえに).",
        },
      },
      "n1-188-toatte": {
        0: {
          src: "/koza-scenes/l188-grammar-02.webp",
          alt: "Outside a brick bakery with completely empty bread racks in the morning window, sheepish Leo smiles as Mika cheerfully gestures down the sunny street",
          caption:
            "Because the shop was featured on TV yesterday (テレビで紹介されたとあって), every loaf sold out early — sending them to Kohaku for toast.",
        },
      },
      "n1-188-bakoso-monode": {
        0: {
          src: "/koza-scenes/l188-grammar-03.webp",
          alt: "Across Kissaten Kohaku's evening counter, Kenji holds a red pen beside a marked speech draft sheet as Leo in his office suit smiles gratefully",
          caption:
            "Precisely because Kenji believes in Leo's ability (実力を信じていればこそ), he offers thorough feedback before the speech.",
        },
      },
      "n1-188-comparison": {
        0: {
          src: "/koza-scenes/l188-grammar-04.webp",
          alt: "In a sunlit glass airport concourse with a white jet outside and holiday travelers strolling behind them, Leo and Mika smile beside rolling carry-on suitcases",
          caption:
            "Being the opening morning of a three-day holiday weekend (三連休の初日とあって), the terminal buzzes with travelers.",
        },
      },
    },
  },
  "pretexts-and-layered-causes": {
    hero: {
      src: "/koza-scenes/l189-kyoto-ramen-stamps.webp",
      alt: "Daiki shows Leo a notebook of ramen shop stamps",
      caption: "Daiki returns from a Kyoto business trip with a collection of ramen stamps.",
    },
    sections: {
      "n1-189-combined-causes": {
        0: {
          src: "/koza-scenes/l189-grammar-01.webp",
          alt: "From a wooden Kyoto temple veranda at twilight, Leo and Mika admire fiery crimson maple trees reflected in a stone-lantern pond",
          caption:
            "Combined with peak autumn foliage (紅葉の美しさとも相まって), the quiet temple garden feels breathtakingly magical.",
        },
      },
      "n1-189-kakotsukete-kamakete": {
        0: {
          src: "/koza-scenes/l189-grammar-02.webp",
          alt: "In a sunlit office break room beside matcha souvenir boxes and a booklet of red ramen-bowl stamps, sheepish Daiki raises a hand as Mika teases him and Leo chuckles",
          caption:
            "A notebook full of ramen stamps gives away using a Kyoto business trip as a food-hopping pretext (出張にかこつけて).",
        },
      },
      "n1-189-oiikotoni": {
        0: {
          src: "/koza-scenes/l189-grammar-03.webp",
          alt: "Calico cat Mochi sleeps curled atop a sunlit mound of warm unfolded laundry in a wicker basket while Leo smiles helplessly and Mika laughs",
          caption:
            "Taking advantage of the unfolded warm towels (畳んでいないのをいいことに), Mochi claims the laundry basket as his bed.",
        },
      },
      "n1-189-comparison": {
        0: {
          src: "/koza-scenes/l189-grammar-04.webp",
          alt: "At a sunny neighborhood greengrocer stall of fresh vegetables, Leo holds a crisp green cabbage with a woven market basket over his arm",
          caption:
            "With payday still ahead and extra expenses piling up, Leo chooses thrifty home-cooked produce.",
        },
      },
    },
  },
  "appearances-and-regret-temae": {
    hero: {
      src: "/koza-scenes/l190-ten-kilometer-boast.webp",
      alt: "Leo looks sheepish in a meeting after boasting to his coworkers",
      caption: "Having boasted about running a 10K, Leo finds it hard to back down.",
    },
    sections: {
      "n1-190-temae": {
        0: {
          src: "/koza-scenes/l190-grammar-01.webp",
          alt: "At a warm lantern-lit izakaya table over yakitori and iced tea, Leo gives a bold thumbs-up as Sato and Daiki smile across the booth",
          caption:
            "Having boasted in front of everyone at the company dinner that 10K is easy (大口を叩いた手前), Leo cannot back out now.",
        },
      },
      "n1-190-darouni-monoo": {
        0: {
          src: "/koza-scenes/l190-grammar-02.webp",
          alt: "Along a sunny lakeside path in Inokashira Park, puffing sweat-dampened Leo jogs regretfully beside effortlessly smiling Mika",
          caption:
            "Three kilometers in, puffing Leo wishes he had stayed asleep instead of boasting (寝ていればよかったものを).",
        },
      },
      "n1-190-tsumoriwanai-kotonisuru": {
        0: {
          src: "/koza-scenes/l190-grammar-03.webp",
          alt: "With a white sports towel around his neck beside a frosty iced coffee at Kissaten Kohaku, sheepish Leo raises one playful finger as Kenji chuckles",
          caption:
            "After walking two kilometers mid-run, Leo asks Kenji to pretend he never saw it (見なかったことにしてください).",
        },
      },
      "n1-190-comparison": {
        0: {
          src: "/koza-scenes/l190-grammar-04.webp",
          alt: "At a warm lantern-lit apartment doorway on a rainy evening, smiling Mika holds out a fluffy cream towel to rain-soaked Leo",
          caption:
            "Arriving drenched without an umbrella prompts a warm wistful 'if only you had called ahead' (連絡してくれれば迎えに行ったものを).",
        },
      },
    },
  },
  "legal-and-policy-framing-n1": {
    hero: {
      src: "/koza-scenes/l191-policy-proposal.webp",
      alt: "A manager and colleagues review a policy proposal at a conference table",
      caption: "Bucho Takahashi's team weighs a proposal against data and regulations.",
    },
    sections: {
      "n1-191-fumaete-zentei": {
        0: {
          src: "/koza-scenes/l191-grammar-01.webp",
          alt: "Leo reviews survey charts at a conference table with Bucho Takahashi",
          caption: "Leo's remote-work proposal takes the employee survey results into account.",
        },
      },
      "n1-191-sokushite-nottotte-terashite": {
        0: {
          src: "/koza-scenes/l191-grammar-02.webp",
          alt: "Leo and Sato review documents together at the office",
          caption: "Sato suggests checking the proposal against labor regulations.",
        },
      },
      "n1-191-nimatsuwaru": {
        0: {
          src: "/koza-scenes/l191-grammar-03.webp",
          alt: "Leo and Mika visit a small neighborhood shrine with a stone cat",
          caption: "Mika shares a legend associated with the neighborhood shrine.",
        },
      },
      "n1-191-comparison": {
        0: {
          src: "/koza-scenes/l191-grammar-04.webp",
          alt: "Leo and Bucho Takahashi talk beside an office window",
          caption: "Leo and Bucho discuss the survey-informed proposal.",
        },
      },
    },
  },
  "itaru-family-n1": {
    hero: {
      src: "/koza-scenes/l192-bookstore-revival.webp",
      alt: "Leo and Mika visit an independent bookstore on a lively shopping street",
      caption: "A small bookstore helps spark a neighborhood revival.",
    },
    sections: {
      "n1-192-niitaru-made": {
        0: {
          src: "/koza-scenes/l192-grammar-01.webp",
          alt: "Leo and Mika browse a bookshop with shelves of books and a display of bookmarks",
          caption: "Komorebi Books pays attention to details from its shelves to its handmade bookmarks.",
        },
      },
      "n1-192-niitattemo-niitattewa": {
        0: {
          src: "/koza-scenes/l192-grammar-02.webp",
          alt: "Leo and Mika discover a tatami reading corner in the bookshop",
          caption: "The bookshop's back corner even offers a place to read on tatami.",
        },
      },
      "n1-192-nisakigakete-niatte": {
        0: {
          src: "/koza-scenes/l192-grammar-03.webp",
          alt: "Leo writes in a notebook at a cafe table while Mika watches",
          caption: "Ahead of the exam, Leo prepares a notebook of difficult vocabulary.",
        },
      },
      "n1-192-comparison": {
        0: {
          src: "/koza-scenes/l192-grammar-04.webp",
          alt: "Leo and Mika sit with tea in the bookshop's reading cafe",
          caption: "The independent bookstore's reading cafe helps bring life to the shopping street.",
        },
      },
    },
  },
  "status-and-means-omotte": {
    hero: {
      src: "/koza-scenes/l193-awards-ceremony.webp",
      alt: "A manager bows at a microphone during a company ceremony",
      caption: "Bucho Takahashi formally closes the company awards ceremony.",
    },
    sections: {
      "n1-193-omotte": {
        0: {
          src: "/koza-scenes/l193-grammar-01.webp",
          alt: "Bucho Takahashi addresses colleagues at an evening awards ceremony",
          caption: "Bucho formally closes the company's awards ceremony.",
        },
      },
      "n1-193-nishite": {
        0: {
          src: "/koza-scenes/l193-grammar-02.webp",
          alt: "Bucho Takahashi laughs with Leo and Sato backstage",
          caption: "Bucho admits he left his reading glasses behind before his speech.",
        },
      },
      "n1-193-exasperation": {
        0: {
          src: "/koza-scenes/l193-grammar-03.webp",
          alt: "Calico cat Mochi grooms himself on the floor while Leo and Mika smile",
          caption: "After slipping on a jump, Mochi grooms himself as if nothing happened.",
        },
      },
      "n1-193-comparison": {
        0: {
          src: "/koza-scenes/l193-grammar-04.webp",
          alt: "Reading glasses and an award rosette rest on a backstage dressing table",
          caption: "Bucho gave his closing speech despite leaving his glasses backstage.",
        },
      },
    },
  },
  "formal-assumptions-monotosuru": {
    hero: {
      src: "/koza-scenes/l194-contract-and-news.webp",
      alt: "Leo reads a contract while a news broadcast plays on television",
      caption: "A rental contract and the evening news offer two kinds of formal language.",
    },
    sections: {
      "n1-194-monotosuru": {
        0: {
          src: "/koza-scenes/l194-grammar-01.webp",
          alt: "A contract and an envelope lie on a living-room table beside a mug",
          caption: "Leo reviews the formal stipulations in his apartment renewal contract.",
        },
      },
      "n1-194-monotoomowareru-tosareru": {
        0: {
          src: "/koza-scenes/l194-grammar-02.webp",
          alt: "Leo and Mika watch a typhoon forecast on television",
          caption: "The evening news reports that a typhoon is expected to make landfall.",
        },
      },
      "n1-194-niiwasereba": {
        0: {
          src: "/koza-scenes/l194-grammar-03.webp",
          alt: "Kenji talks to Leo across the cafe counter beside jars of light and dark coffee beans",
          caption: "Kenji offers a coffee roaster's perspective on caffeine in different roasts.",
        },
      },
      "n1-194-comparison": {
        0: {
          src: "/koza-scenes/l194-grammar-04.webp",
          alt: "A contract, snacks and radio sit on a table beneath storm clouds",
          caption: "Mika suggests getting emergency snacks ahead of the forecast storm.",
        },
      },
    },
  },
  "escalation-waoroka-todomarazu": {
    hero: {
      src: "/koza-scenes/l195-busy-week.webp",
      alt: "Leo works late at an office desk piled with project papers",
      caption: "Three deadlines leave Leo with no time for hobbies, let alone sleep.",
    },
    sections: {
      "n1-195-waoroka": {
        0: {
          src: "/koza-scenes/l195-grammar-01.webp",
          alt: "Leo faces a laptop and stacks of papers at the office late in the evening",
          caption: "Overtime leaves Leo no time for a relaxing bath, let alone hobbies.",
        },
      },
      "n1-195-todomarazu-kagitta": {
        0: {
          src: "/koza-scenes/l195-grammar-02.webp",
          alt: "Leo and Mika talk with Kenji across the cafe counter at night",
          caption: "Kenji reminds Leo that year-end pressure is not limited to his company.",
        },
      },
      "n1-195-mosarukotonagara-demoari": {
        0: {
          src: "/koza-scenes/l195-grammar-03.webp",
          alt: "Leo and Mika smile at calico cat Mochi sitting on a cafe stool",
          caption: "Mochi is both Leo's companion and the cafe's unofficial head of public relations.",
        },
      },
      "n1-195-comparison": {
        0: {
          src: "/koza-scenes/l195-grammar-04.webp",
          alt: "Leo and Mika sit with coffee by the cafe window on a dark evening",
          caption: "The cafe is both a place for coffee and a quiet refuge after a busy week.",
        },
      },
    },
  },
  "totality-kotogotoku-mamire": {
    hero: {
      src: "/koza-scenes/l196-festival-takoyaki.webp",
      alt: "Leo covered in flour helps at a festival food stall under lanterns",
      caption: "A lantern-lit summer festival leaves Leo covered in takoyaki flour.",
    },
    sections: {
      "n1-196-toiu-kotogotoku": {
        0: {
          src: "/koza-scenes/l196-grammar-01.webp",
          alt: "Leo, Mika and Kenji admire rows of glowing lanterns at the summer festival",
          caption: "Every lantern on the shopping street is lit for the festival.",
        },
      },
      "n1-196-gurumi": {
        0: {
          src: "/koza-scenes/l196-grammar-02.webp",
          alt: "Leo, Kenji and Mika talk at a festival stall with three boxes of takoyaki",
          caption: "The whole town helped prepare the festival together.",
        },
      },
      "n1-196-zukume-mamire": {
        0: {
          src: "/koza-scenes/l196-grammar-03.webp",
          alt: "Mika laughs as flour-covered Leo stands at the takoyaki stall",
          caption: "Opening the flour bag leaves Leo covered in flour.",
        },
      },
      "n1-196-comparison": {
        0: {
          src: "/koza-scenes/l196-grammar-04.webp",
          alt: "Leo and Mika notice a large black cat on a wall along a lantern-lit street",
          caption: "On the way home, Mika mistakes a black cat for someone dressed like a ninja.",
        },
      },
    },
  },
  "vivid-similes-nbakarini": {
    hero: {
      src: "/koza-scenes/l197-mochi-fridge.webp",
      alt: "Calico cat Mochi stares at a refrigerator as rain falls outside",
      caption: "Mochi watches the refrigerator as if to demand a meal.",
    },
    sections: {
      "n1-197-nbakarini-tobakarini": {
        0: {
          src: "/koza-scenes/l197-grammar-01.webp",
          alt: "Calico cat Mochi meows up at Leo's feet in a rainy apartment",
          caption: "Mochi demands dinner as if it were already six o'clock.",
        },
      },
      "n1-197-gotoki-modouzenda": {
        0: {
          src: "/koza-scenes/l197-grammar-02.webp",
          alt: "Leo and Mika smile at meowing Mochi beneath the table on a rainy evening",
          caption: "Mochi meows as if he hadn't eaten all day, even though he just had a snack.",
        },
      },
      "n1-197-samo-ikanimo": {
        0: {
          src: "/koza-scenes/l197-grammar-03.webp",
          alt: "Leo and Kenji talk across the cafe counter beside a practice-test sheet",
          caption: "Leo beams after nearly achieving a perfect score on his practice test.",
        },
      },
      "n1-197-comparison": {
        0: {
          src: "/koza-scenes/l197-grammar-04.webp",
          alt: "Calico cat Mochi eats from his bowl in the kitchen while rain falls outside",
          caption: "After Mochi's dramatic dinner demand, Leo gives him his meal.",
        },
      },
    },
  },
  "seeming-suffixes-biru-buru": {
    hero: {
      src: "/koza-scenes/l198-antique-cafe.webp",
      alt: "Leo listens to an acquaintance discuss wine in an antique cafe",
      caption: "A weathered cafe and a would-be wine expert invite nuanced descriptions.",
    },
    sections: {
      "n1-198-biru-meku-jimita": {
        0: {
          src: "/koza-scenes/l198-grammar-01.webp",
          alt: "Leo and Mika sit inside a weathered cafe framed by spring blossoms",
          caption: "An antique-looking cafe feels especially welcoming on a spring-like morning.",
        },
      },
      "n1-198-buru": {
        0: {
          src: "/koza-scenes/l198-grammar-02.webp",
          alt: "Daiki talks over coffee while Leo and Mika listen at an old wooden table",
          caption: "Daiki plays the coffee expert after secretly reading the menu.",
        },
      },
      "n1-198-gamashii-kiraigaaru": {
        0: {
          src: "/koza-scenes/l198-grammar-03.webp",
          alt: "Leo and Sato look at a graph on an office monitor",
          caption: "Leo politely points out an error in the graph to Sato.",
        },
      },
      "n1-198-comparison": {
        0: {
          src: "/koza-scenes/l198-grammar-04.webp",
          alt: "Coffee cups and an open menu sit by a weathered cafe window overlooking blossoms",
          caption: "A weathered cafe, spring blossoms and a coffee menu bring the day's descriptions together.",
        },
      },
    },
  },
  "action-suffixes-makuru-sokonau": {
    hero: {
      src: "/koza-scenes/l199-gyoza-feast.webp",
      alt: "Leo and Mika photograph plates of gyoza at a lively restaurant",
      caption: "An all-you-can-eat gyoza outing fills the table with plates and photos.",
    },
    sections: {
      "n1-199-makuru-tsukusu-houdai": {
        0: {
          src: "/koza-scenes/l199-grammar-01.webp",
          alt: "Leo and Mika enjoy a table crowded with gyoza and empty plates",
          caption: "At the all-you-can-eat restaurant, Leo reaches his fourth plate of gyoza.",
        },
      },
      "n1-199-sobireru-sokonau": {
        0: {
          src: "/koza-scenes/l199-grammar-02.webp",
          alt: "Mika talks with Leo over gyoza at the restaurant",
          caption: "Leo realizes he missed his chance to ask for a receipt.",
        },
      },
      "n1-199-nikasanete": {
        0: {
          src: "/koza-scenes/l199-grammar-03.webp",
          alt: "Kenji talks with Leo and Mika across a cafe counter beside jars of coffee beans",
          caption: "Kenji describes the months of repeated trials behind his new coffee blend.",
        },
      },
      "n1-199-comparison": {
        0: {
          src: "/koza-scenes/l199-grammar-04.webp",
          alt: "Leo and Mika look toward the register from inside the busy gyoza restaurant",
          caption: "Mika urges Leo to return for the receipt before they miss the last train.",
        },
      },
    },
  },
  "paired-patterns-toii-tsutsu": {
    hero: {
      src: "/koza-scenes/l200-lesson-200-coffee.webp",
      alt: "Leo celebrates with Mika and Kenji over coffee at the cafe",
      caption: "Leo celebrates lesson 200 with coffee and music at Kohaku.",
    },
    sections: {
      "n1-200-toii-toiwazu": {
        0: {
          src: "/koza-scenes/l200-grammar-01.webp",
          alt: "Leo and Mika celebrate with Kenji in the warmly lit cafe",
          caption: "Coffee and music set the mood for Leo's lesson 200 celebration.",
        },
      },
      "n1-200-narinari-ni": {
        0: {
          src: "/koza-scenes/l200-grammar-02.webp",
          alt: "A caramel pudding and a slice of cake sit beside coffee on the cafe counter",
          caption: "Kenji offers Leo a choice of cake or pudding; Leo chooses pudding.",
        },
      },
      "n1-200-tsutsu-karekare": {
        0: {
          src: "/koza-scenes/l200-grammar-03.webp",
          alt: "Leo and Mika talk as they walk through a neighborhood at night",
          caption: "Walking home, the friends reflect on their close mock-test scores and mutual support.",
        },
      },
      "n1-200-comparison": {
        0: {
          src: "/koza-scenes/l200-grammar-04.webp",
          alt: "Leo and Mika look at an open study notebook at a cafe table",
          caption: "Leo and Mika help each other study as they approach the end of N1.",
        },
      },
    },
  },
  "complaining-lists-danodano": {
    hero: {
      src: "/koza-scenes/l201-izakaya-unwind.webp",
      alt: "Leo and Mika talk over dinner at an izakaya",
      caption: "Leo and Mika decompress after a chaotic summer week.",
    },
    sections: {
      "n1-201-venting-lists": {
        0: {
          src: "/koza-scenes/l201-grammar-01.webp",
          alt: "Leo tells Mika about his week over dinner at an izakaya",
          caption: "Leo recounts a hectic week of meetings and slide revisions.",
        },
      },
      "n1-201-noyara": {
        0: {
          src: "/koza-scenes/l201-grammar-02.webp",
          alt: "Mika listens to Leo across a table of izakaya dishes",
          caption: "Mika encourages Leo to forget work for the evening.",
        },
      },
      "n1-201-tomotomo": {
        0: {
          src: "/koza-scenes/l201-grammar-03.webp",
          alt: "Leo and Mika examine a colorful salad at the izakaya",
          caption: "The chef's creative salad tastes neither distinctly sweet nor spicy.",
        },
      },
      "n1-201-comparison": {
        0: {
          src: "/koza-scenes/l201-grammar-04.webp",
          alt: "A lantern-lit neighborhood izakaya glows along a Tokyo street at dusk",
          caption: "The neighborhood izakaya offers a break after a chaotic week.",
        },
      },
    },
  },
  "hedging-kainaka-oyoso": {
    hero: {
      src: "/koza-scenes/l202-neon-sculpture.webp",
      alt: "Leo and Mika examine a colorful sculpture in a modern art museum",
      caption: "At the museum, Leo searches for the right words for a striking sculpture.",
    },
    sections: {
      "n1-202-kainaka-moshikuwa": {
        0: {
          src: "/koza-scenes/l202-grammar-01.webp",
          alt: "A giant sculpture of colorful interwoven ribbons fills a modern museum gallery",
          caption: "Leo and Mika encounter a striking neon sculpture at the museum.",
        },
      },
      "n1-202-toiuka-toiutokoroda": {
        0: {
          src: "/koza-scenes/l202-grammar-02.webp",
          alt: "Leo and Mika look up at a bright abstract sculpture in a museum",
          caption: "Leo searches for words to describe the sculpture's intense presence.",
        },
      },
      "n1-202-oyoso": {
        0: {
          src: "/koza-scenes/l202-grammar-03.webp",
          alt: "Leo and Mika talk over tea in a museum cafe overlooking the city",
          caption: "At the museum cafe, Leo estimates how long he will review for the exam.",
        },
      },
      "n1-202-comparison": {
        0: {
          src: "/koza-scenes/l202-grammar-04.webp",
          alt: "Leo and Mika view the neon sculpture from across the museum gallery",
          caption: "The gallery visit invites both rough estimates and hard-to-find descriptions.",
        },
      },
    },
  },
  "measure-narini-nami-karaaru": {
    hero: {
      src: "/koza-scenes/l203-ancient-cedar.webp",
      alt: "Leo and Mika stand beneath a towering cedar beside a mountain shrine",
      caption: "A giant cedar tree inspires Leo to describe its extraordinary height.",
    },
    sections: {
      "n1-203-narini-nami-buri": {
        0: {
          src: "/koza-scenes/l203-grammar-01.webp",
          alt: "Leo and Mika follow a wooded path toward a mountain shrine",
          caption: "On a hot day, Leo and Mika hike toward the mountain shrine.",
        },
      },
      "n1-203-karaaru": {
        0: {
          src: "/koza-scenes/l203-grammar-02.webp",
          alt: "A massive cedar stands beside a mountain shrine",
          caption: "The shrine's ancient cedar towers more than thirty meters high.",
        },
      },
      "n1-203-naritomo-kurainomonoda": {
        0: {
          src: "/koza-scenes/l203-grammar-03.webp",
          alt: "Leo and Mika talk with Kenji beside his coffee equipment",
          caption: "Kenji describes his own approach to brewing coffee.",
        },
      },
      "n1-203-comparison": {
        0: {
          src: "/koza-scenes/l203-grammar-04.webp",
          alt: "Two glasses of iced tea sit in the shade of a cedar near a shrine",
          caption: "After the hot hike, Leo looks forward to a cup of cold tea.",
        },
      },
    },
  },
  "stance-adverbs-aete-annojou": {
    hero: {
      src: "/koza-scenes/l204-chefs-special.webp",
      alt: "Leo and Mika enjoy a spicy dish at a restaurant as rain falls outside",
      caption: "Leo dares to order the chef's mystery special as rain falls outside.",
    },
    sections: {
      "n1-204-aete-akumademo": {
        0: {
          src: "/koza-scenes/l204-grammar-01.webp",
          alt: "A steaming bowl of spicy mapo tofu sits on a bistro counter",
          caption: "The chef's mystery special turns out to be spicy mapo tofu.",
        },
      },
      "n1-204-annojou-sazo-toriwake": {
        0: {
          src: "/koza-scenes/l204-grammar-02.webp",
          alt: "Leo and Mika talk at a bistro table behind a rain-streaked window",
          caption: "Leo insists on paying, and rain arrives just as Mika feared.",
        },
      },
      "n1-204-pitfall-scene": {
        0: {
          src: "/koza-scenes/l204-grammar-03.webp",
          alt: "Leo and Sato talk over tea in the office pantry",
          caption: "Leo checks in on Sato after her demanding project.",
        },
      },
      "n1-204-comparison": {
        0: {
          src: "/koza-scenes/l204-grammar-04.webp",
          alt: "Rain falls outside the warmly lit bistro window",
          caption: "The evening shower arrives after Leo and Mika leave their umbrellas behind.",
        },
      },
    },
  },
  "nuance-adverbs-tomonaku-nanishiro": {
    hero: {
      src: "/koza-scenes/l205-evening-train.webp",
      alt: "Leo gazes at city lights through a train window",
      caption: "On an evening train, Leo watches the city pass without thinking.",
    },
    sections: {
      "n1-205-tomonaku-tomosureba": {
        0: {
          src: "/koza-scenes/l205-grammar-01.webp",
          alt: "Leo watches glowing city lights through an evening train window",
          caption: "On the Chuo Line, Leo absently watches Tokyo pass by.",
        },
      },
      "n1-205-nanishiro-madeda": {
        0: {
          src: "/koza-scenes/l205-grammar-02.webp",
          alt: "Leo and Mika talk together on an evening train",
          caption: "Leo reflects on a year of Japanese and calmly considers retaking the exam if needed.",
        },
      },
      "n1-205-toiumono": {
        0: {
          src: "/koza-scenes/l205-grammar-03.webp",
          alt: "Kenji talks to Leo beside a notebook and coffee at the cafe",
          caption: "Kenji notices Leo has come to study every morning for a month.",
        },
      },
      "n1-205-comparison": {
        0: {
          src: "/koza-scenes/l205-grammar-04.webp",
          alt: "An open notebook and coffee rest on a sunlit cafe table",
          caption: "Leo's study routine gives him time to pause, reflect and continue.",
        },
      },
    },
  },
  "wrapup-toiuwakeda-towa": {
    hero: {
      src: "/koza-scenes/l206-coffee-secret.webp",
      alt: "Kenji shares coffee with Leo as calico cat Mochi rests at the cafe",
      caption: "Kenji reveals a coffee trick and Mochi's surprising age.",
    },
    sections: {
      "n1-206-toiuwakeda": {
        0: {
          src: "/koza-scenes/l206-grammar-01.webp",
          alt: "Leo listens to Kenji across the cafe counter",
          caption: "At Kohaku, Kenji explains the reasoning behind his coffee.",
        },
      },
      "n1-206-toiuwakedewanai": {
        0: {
          src: "/koza-scenes/l206-grammar-02.webp",
          alt: "Calico cat Mochi naps on a cafe stool while Leo and Kenji talk",
          caption: "Kenji reveals that fourteen-year-old Mochi keeps a regular nap schedule.",
        },
      },
      "n1-206-towa": {
        0: {
          src: "/koza-scenes/l206-grammar-03.webp",
          alt: "A thick slice of toast and a small spray bottle sit on the cafe counter",
          caption: "Kenji lightly mists the bread before toasting it.",
        },
      },
      "n1-206-comparison": {
        0: {
          src: "/koza-scenes/l206-grammar-04.webp",
          alt: "Leo and Mika talk across a cafe counter beside toast and coffee",
          caption: "A simple toast-making trick surprises Leo and Mika.",
        },
      },
    },
  },
  "expressive-endings-sa-wa-zo": {
    hero: {
      src: "/koza-scenes/l207-novel-aloud.webp",
      alt: "Leo and Mika read a novel together at the kitchen table",
      caption: "Reading a novel aloud lets Leo and Mika bring character voices to life.",
    },
    sections: {
      "n1-207-sa-wa": {
        0: {
          src: "/koza-scenes/l207-grammar-01.webp",
          alt: "Leo and Mika read an open novel together at the kitchen table",
          caption: "Leo and Mika bring the novel's characters to life by reading aloud.",
        },
      },
      "n1-207-zo-ze": {
        0: {
          src: "/koza-scenes/l207-grammar-02.webp",
          alt: "Calico cat Mochi sprawls across an open book on the table",
          caption: "Mochi interrupts their dramatic reading by settling on the novel.",
        },
      },
      "n1-207-tteba-ttara": {
        0: {
          src: "/koza-scenes/l207-grammar-03.webp",
          alt: "Leo and Mika talk outside the station on a sunny morning",
          caption: "Mika reminds Leo not to stay up too late studying.",
        },
      },
      "n1-207-comparison": {
        0: {
          src: "/koza-scenes/l207-grammar-04.webp",
          alt: "An open novel and two cups sit on a table by an evening window",
          caption: "A novel gives the friends a chance to practice expressive endings aloud.",
        },
      },
    },
  },
  "yojijukugo-metaphorical-verbs": {
    hero: {
      src: "/koza-scenes/l208-launch-reflection.webp",
      alt: "A manager discusses a product launch with Leo and colleagues",
      caption: "Bucho sums up months of trial and error in a compact four-character idiom.",
    },
    sections: {
      "n1-208-yojijukugo": {
        0: {
          src: "/koza-scenes/l208-grammar-01.webp",
          alt: "Leo, Bucho Takahashi and Sato discuss a project at a conference table",
          caption: "The team reflects on the trial and error behind a successful launch.",
        },
      },
      "n1-208-body-idioms": {
        0: {
          src: "/koza-scenes/l208-grammar-02.webp",
          alt: "Leo and Sato discuss a project chart at the office",
          caption: "Sato recalls how the team responded to a last-minute glitch.",
        },
      },
      "n1-208-register-pitfall": {
        0: {
          src: "/koza-scenes/l208-grammar-03.webp",
          alt: "Leo and Mika talk over coffee at a cafe table",
          caption: "Leo and Mika discuss Kenji's connections and his eye for coffee beans.",
        },
      },
      "n1-208-comparison": {
        0: {
          src: "/koza-scenes/l208-grammar-04.webp",
          alt: "Project papers and a whiteboard remain in an empty meeting room",
          caption: "The launch retrospective brings months of work into focus.",
        },
      },
    },
  },
  "reading-essays-fiction-n1": {
    hero: {
      src: "/koza-scenes/l209-park-essays.webp",
      alt: "Leo reads a paperback on a sunny park bench",
      caption: "Leo practices reading an unadapted essay in Inokashira Park.",
    },
    sections: {
      "n1-209-left-to-right": {
        0: {
          src: "/koza-scenes/l209-grammar-01.webp",
          alt: "Leo reads on a park bench beside Inokashira Pond",
          caption: "Leo reads a native Japanese paperback on a sunny park bench.",
        },
      },
      "n1-209-omitted-subjects": {
        0: {
          src: "/koza-scenes/l209-grammar-02.webp",
          alt: "Leo and Mika read a paperback together on a bench by the pond",
          caption: "Mika discovers Leo reading an essay without furigana.",
        },
      },
      "n1-209-voice-shifts": {
        0: {
          src: "/koza-scenes/l209-grammar-03.webp",
          alt: "Mika and Leo discuss an open paperback on a park bench",
          caption: "The friends discuss how an essay shifts between voices and reveals its thesis.",
        },
      },
      "n1-209-reading-playbook": {
        0: {
          src: "/koza-scenes/l209-grammar-04.webp",
          alt: "An open paperback and a thermos rest on a bench beside the pond",
          caption: "Reading in context helps Leo tackle unfamiliar native prose.",
        },
      },
    },
  },
  "last-pour-kissaten-kohaku": {
    hero: {
      src: "/koza-scenes/l210-last-pour.webp",
      alt: "At golden hour, Leo and Mika talk with Kenji at the cafe while calico cat Mochi sits on a stool",
      caption: "One year later at Kissaten Kohaku — no longer translating Japanese, just living in it.",
    },
    sections: {
      "n1-210-full-register": {
        0: {
          src: "/koza-scenes/l210-grammar-01.webp",
          alt: "Leo and Mika talk with Kenji inside the cafe, seen through its window",
          caption: "A year of study lets Leo converse comfortably over coffee.",
        },
      },
      "n1-210-reading-aloud": {
        0: {
          src: "/koza-scenes/l210-grammar-02.webp",
          alt: "A copper kettle and steaming pour-over coffee sit on the cafe counter at golden hour",
          caption: "Kenji brews the same coffee blend Leo enjoyed a year earlier.",
        },
      },
      "n1-210-sustaining-immersion": {
        0: {
          src: "/koza-scenes/l210-grammar-03.webp",
          alt: "Leo, Mika and Kenji talk outside the cafe at twilight",
          caption: "Outside Kohaku, the friends celebrate and look ahead to new discoveries.",
        },
      },
      "n1-210-farewell": {
        0: {
          src: "/koza-scenes/l210-grammar-04.webp",
          alt: "Leo speaks with a convenience-store clerk beside a rice ball and microwave",
          caption: "Leo looks forward to confidently asking for a warmed rice ball on his way home.",
        },
      },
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
