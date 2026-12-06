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
  },
  "hiragana-part-2": {
    hero: {
      src: "/koza-scenes/l003-hiragana-2.webp",
      alt: "Leo holding up his open notebook in triumph on a park bench beside Inokashira Pond at sunset while Mika smiles with a taiyaki pastry",
      caption: "Sunset graduation at Inokashira Pond — all 46 hiragana unlocked.",
    },
  },
  "katakana-part-1": {
    hero: {
      src: "/koza-scenes/l004-katakana-1.webp",
      alt: "Leo excitedly pointing up at sharp angular shop signs in Kichijōji's Sunroad shopping arcade while walking with Mika",
      caption: "Once you spot the hiragana twins, Sunroad's signs suddenly start talking to you.",
    },
  },
  "katakana-part-2": {
    hero: {
      src: "/koza-scenes/l005-katakana-2.webp",
      alt: "Leo squinting in concentration at patterned coasters arranged between two iced coffees at Kissaten Kohaku while Mika smirks across the table",
      caption: "The Coaster Showdown: separating シ from ツ and ソ from ン for good.",
    },
  },
  "kana-mechanics-and-loanwords": {
    hero: {
      src: "/koza-scenes/l006-kana-mechanics.webp",
      alt: "Leo crouching with his notebook to decode the chalkboard menu outside Kissaten Kohaku while Mika holds a coffee and Mochi watches from the doorstep",
      caption: "Two tiny dots on a chalkboard menu turn guesswork into readable Japanese.",
    },
  },
  "pitch-accent-and-devoicing": {
    hero: {
      src: "/koza-scenes/l006-pitch-hashi.webp",
      alt: "Leo holding chopsticks and pointing at a sketch of a bridge in his notebook while laughing with Mika at Kissaten Kohaku, with Kenji-san pouring coffee and Mochi napping in the background",
      caption: "Hashi (chopsticks) vs. hashi (bridge): same two syllables, completely different melody.",
    },
  },
  "how-kanji-actually-work": {
    hero: {
      src: "/koza-scenes/l008-kanji-blocks.webp",
      alt: "Leo and Mika assembling colorful wooden blocks on a back table at Kissaten Kohaku while Mochi the calico cat watches from a chair",
      caption: "Kanji aren't 2,000 random drawings — they're reusable meaning and sound blocks.",
    },
  },
  "typing-japanese-ime-survival": {
    hero: {
      src: "/koza-scenes/l009-ime-station.webp",
      alt: "Leo standing under a streetlamp outside Kichijōji Station at twilight staring in comical dismay at his smartphone keyboard",
      caption: "One missing 'n' at Kichijōji Station and autocomplete invents a brand-new word.",
    },
  },
  "greetings-introductions-suffixes": {
    hero: {
      src: "/koza-scenes/l010-bowing-lobby.webp",
      alt: "Leo bowing too enthusiastically and nearly bumping foreheads with a startled Japanese coworker in a Shibuya office lobby while Mika watches with an amused smile",
      caption: "First morning at the Shibuya office: learning the art of bowing without headbutting.",
    },
  },
  "i-am-not-an-iced-coffee": {
    hero: {
      src: "/koza-scenes/l011-iced-coffee.webp",
      alt: "Leo gesturing earnestly between himself and a tall glass of iced coffee at the Kissaten Kohaku counter while Kenji-san raises an eyebrow and Mika hides a laugh",
      caption: "Why は marks the topic of conversation — not a strict equals sign.",
    },
  },
  "japanese-sentence-architecture": {
    hero: {
      src: "/koza-scenes/l012-sentence-tags.webp",
      alt: "Mika using two colored pens to draw connected tag diagrams on a placemat at Kissaten Kohaku while Leo leans in with a lightbulb smile",
      caption: "Particles as movable nametags: once the verb lands last, word order clicks.",
    },
  },
  "great-wa-vs-ga-muffin-trial": {
    hero: {
      src: "/koza-scenes/l013-muffin-trial.webp",
      alt: "Leo inspecting green matcha muffin crumbs on an empty plate at Kissaten Kohaku while Mika points toward Mochi the calico cat licking a paw",
      caption: "Spotlight が vs. stage-setting は: solving the case of the vanished matcha muffin.",
    },
  },
  "polite-verbs-refusing-karaoke": {
    hero: {
      src: "/koza-scenes/l014-refuse-karaoke.webp",
      alt: "Leo smiling nervously and scratching his head outside a Tokyo office building at dusk as two cheerful coworkers invite him toward a glowing karaoke sign",
      caption: "Polite -ます endings and the gentle art of saying 'maybe next time' before midnight.",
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
  },
  "anyone-anything-nowhere": {
    hero: {
      src: "/koza-scenes/l017-lost-glove.webp",
      alt: "Leo crouching with his phone flashlight under a bench in a twilight Tokyo arcade while Mika points to the lost knit glove resting on top of a vending machine",
      caption: "Question word + か or も unlocks someone, something, nobody, and nowhere in one stroke.",
    },
  },
  "clocks-calendars-time": {
    hero: {
      src: "/koza-scenes/l018-four-oclock-ramen.webp",
      alt: "Leo checking his wristwatch at a cozy Tokyo ramen counter under a clock reading 4:00 while Mika calmly eats steaming ramen beside him",
      caption: "Why 4 o'clock is よじ (not よんじ) and how から〜まで frames every ramen meetup.",
    },
  },
  "always-sometimes-frequency": {
    hero: {
      src: "/koza-scenes/l019-frequency-chips.webp",
      alt: "Leo lounging on his couch in gym clothes eating potato chips beside a dusty dumbbell and crossed-out calendar while Mochi judges him from the windowsill",
      caption: "Gym resolutions vs. reality: いつも, ときどき, and negative-paired あまり・ぜんぜん.",
    },
  },
  "two-adjectives-judgmental-cat": {
    hero: {
      src: "/koza-scenes/l020-judgmental-mochi.webp",
      alt: "Mochi the calico cat sitting regally with judgmental eyes on a sunlit garden wall outside Kissaten Kohaku while Leo sketches him and Mika laughs",
      caption: "One judgmental calico cat exposes every い-adjective and な-adjective trap at once.",
    },
  },
  "adjectives-adverbs-becoming": {
    hero: {
      src: "/koza-scenes/l021-spicy-curry.webp",
      alt: "Leo fanning his mouth over a steaming plate of extra-spicy curry while Mika laughs and slides him a glass of ice water as autumn leaves glow outside",
      caption: "From cool autumn evenings (寒くなる) to curry that is way too spicy (辛すぎる).",
    },
  },
  "cat-on-the-counter-iru-aru": {
    hero: {
      src: "/koza-scenes/l022-cat-on-keys.webp",
      alt: "Leo patting his pockets looking for lost keys inside Kissaten Kohaku while Mochi sits smugly on the counter directly on top of the brass keys",
      caption: "Keys take あります, cats take います — especially when the cat is sitting on the keys.",
    },
  },
  "lists-choices-and-limits": {
    hero: {
      src: "/koza-scenes/l023-picnic-lists.webp",
      alt: "Leo and Mika unpacking onigiri, strawberries, tamagoyaki, and green tea on a checkered picnic blanket in Inokashira Park",
      caption: "Packing a park picnic: complete lists with と, sample lists with や, and limits with だけ.",
    },
  },
  "counters-without-tears": {
    hero: {
      src: "/koza-scenes/l024-melon-counters.webp",
      alt: "Leo cradling a large muskmelon and two coffees outside a Kichijōji fruit stand while counting on his fingers",
      caption: "Two coffees, one muskmelon, and why Japanese counters shift sounds to roll off the tongue.",
    },
  },
  "polite-prefixes-and-how-to": {
    hero: {
      src: "/koza-scenes/l025-teacup-how-to.webp",
      alt: "Kenji-san showing Leo how to hold a traditional ceramic teacup at Kissaten Kohaku while Leo studies a menu card",
      caption: "Polite お and ご prefixes, plus turning any verb into 'how to do X' with 〜方.",
    },
  },
  "swiss-army-knife-te-form": {
    hero: {
      src: "/koza-scenes/l026-errand-chain.webp",
      alt: "Leo striding cheerfully down a sunlit Kichijōji street carrying dry cleaning, a bakery bag, and a post-office parcel",
      caption: "One Saturday errand run unlocks the て-form and smooth action chaining.",
    },
  },
  "requests-permission-and-rules": {
    hero: {
      src: "/koza-scenes/l027-museum-rules.webp",
      alt: "Leo hovering his hand near a museum velvet rope while Mika tugs his sleeve and a polite attendant watches nearby",
      caption: "Please do (〜てください), may I (〜てもいい), and do not touch (〜てはいけません).",
    },
  },
  "still-eating-or-already-married": {
    hero: {
      src: "/koza-scenes/l028-already-married.webp",
      alt: "Mika showing a wedding photo on her phone over pasta at a Tokyo café while Leo holds his fork mid-air in surprise",
      caption: "Ongoing actions vs. lasting states with 〜ている, plus もう and まだ〜ていません.",
    },
  },
  "prepared-states-and-without-doing": {
    hero: {
      src: "/koza-scenes/l029-birthday-tearu.webp",
      alt: "Leo stepping into Kissaten Kohaku to find a surprise birthday table already set with cake, flowers, and fairy lights while Kenji-san and Mika smile",
      caption: "When the table has already been set on purpose, Japanese reaches for 〜てある.",
    },
  },
  "likes-skills-and-nominalizing": {
    hero: {
      src: "/koza-scenes/l030-cat-doodle.webp",
      alt: "Leo holding up a lopsided cat doodle on a napkin at an izakaya welcome dinner while Mika and Buchō Takahashi laugh warmly",
      caption: "Wrapping verbs in の lets you talk about what you love, excel at, or hilariously botch.",
    },
  },
  "wants-and-intentions": {
    hero: {
      src: "/koza-scenes/l031-camera-window.webp",
      alt: "Leo leaning toward a camera shop display window in Kichijōji's Sunroad while Mika holds a travel guidebook",
      caption: "Wanting to own (がほしい), wanting to do (たい), and planning ahead (つもり).",
    },
  },
  "going-out-purpose-nagara": {
    hero: {
      src: "/koza-scenes/l032-cinema-walk.webp",
      alt: "Leo sipping iced tea while walking and chatting with Mika toward a retro cinema marquee in Kichijōji",
      caption: "Going out to see a movie (見に行く) and sipping while talking (飲みながら話す).",
    },
  },
  "comparing-everything-kichijoji": {
    hero: {
      src: "/koza-scenes/l033-soba-vs-udon.webp",
      alt: "Leo pointing at soba and udon sketches in a notebook at Kissaten Kohaku while debating with Mika over coffee",
      caption: "Comparing everything with より, どちら, and crowning champions with 一番.",
    },
  },
  "experiences-abilities-tari": {
    hero: {
      src: "/koza-scenes/l034-travel-postcards.webp",
      alt: "Leo telling travel stories at Kissaten Kohaku with snowy mountain postcards spread on the counter as Mika and Kenji-san listen",
      caption: "Sharing past experiences (〜たことがある), abilities (ことができる), and weekend lists (〜たり〜たり).",
    },
  },
  "before-after-when-toki": {
    hero: {
      src: "/koza-scenes/l035-shinkansen-gift.webp",
      alt: "Leo picking up a boxed matcha sweet gift at a station shop while a sleek white Shinkansen waits outside on the platform",
      caption: "Why 行くとき vs. 行ったとき shifts where you stand on the timeline.",
    },
  },
  "because-but-and-however": {
    hero: {
      src: "/koza-scenes/l036-late-picnic.webp",
      alt: "Leo jogging up breathlessly with a paper bakery bag to a picnic blanket in Inokashira Park while Mika taps her wristwatch with a teasing grin",
      caption: "Explaining why you're seven minutes late: direct から, softer ので, and けど vs. しかし.",
    },
  },
  "must-do-and-friendly-advice": {
    hero: {
      src: "/koza-scenes/l037-cold-ginger-tea.webp",
      alt: "Leo wrapped in a scarf hugging a tissue box and reaching for his work bag while Mika insists he take a steaming mug of ginger tea",
      caption: "You must rest (休まなくちゃ), you don't have to work (働かなくてもいい), and friendly ほうがいい.",
    },
  },
  "sentence-endings-and-guesses": {
    hero: {
      src: "/koza-scenes/l038-rain-clouds-pond.webp",
      alt: "Leo and Mika sitting under a wooden pavilion by Inokashira Pond with warm canned drinks as dark rain clouds gather",
      caption: "Warming up flat sentences with ね, よ, なあ, and soft guesses with でしょう・だろう.",
    },
  },
  "explaining-yourself-ndesu": {
    hero: {
      src: "/koza-scenes/l039-three-umbrellas.webp",
      alt: "Leo stepping into Kissaten Kohaku on a sunny afternoon carrying three umbrellas at once while Kenji-san and Mika stare in amusement",
      caption: "Walking in with three umbrellas invites one instant question: どうしたんですか.",
    },
  },
  "souvenirs-gifts-n5": {
    hero: {
      src: "/koza-scenes/l040-matcha-omiyage.webp",
      alt: "Leo cheerfully presenting a wrapped box of Kyoto matcha cookies to Mika and Buchō Takahashi in a sunlit Tokyo office",
      caption: "Closing Stage 2 with omiyage etiquette and the three directional verbs あげる・もらう・くれる.",
    },
  },
  "casual-speech-without-dueling-boss": {
    hero: {
      src: "/koza-scenes/l041-casual-breakroom.webp",
      alt: "Leo striking a dramatic anime pose in the office breakroom while Buchō Takahashi freezes mid-sip and Mika covers her face",
      caption: "Testing anime plain-form Japanese in the office breakroom teaches うち vs. そと fast.",
    },
  },
  "casual-questions-and-wondering": {
    hero: {
      src: "/koza-scenes/l042-yakitori-wondering.webp",
      alt: "Leo and Mika sitting at a lantern-lit yakitori counter at night as Leo wonders out loud over grilled skewers",
      caption: "Casual confirmation with じゃないか, soft questions with かい, and musing with かな.",
    },
  },
  "sentences-inside-sentences": {
    hero: {
      src: "/koza-scenes/l043-ramen-closed.webp",
      alt: "Leo and Mika peeking through the steamed-up glass door of a tiny Tokyo ramen shop under a closed sign in the rain",
      caption: "Nesting thoughts and doubts cleanly inside と思う, と聞いた, and 〜かどうか.",
    },
  },
  "called-named-to-iu": {
    hero: {
      src: "/koza-scenes/l044-festival-takoyaki.webp",
      alt: "Leo explaining a paper boat of sizzling takoyaki to a visiting friend under glowing summer festival lanterns",
      caption: "Introducing names, definitions, and local dishes with という and casual って.",
    },
  },
  "noun-modifiers-relative-clauses": {
    hero: {
      src: "/koza-scenes/l045-umbrella-lostfound.webp",
      alt: "Leo miming a description of his lost umbrella at a Tokyo station lost-and-found counter while the attendant holds up three umbrellas",
      caption: "Stacking entire mini-sentences right before the noun: 昨日駅に忘れた傘.",
    },
  },
  "potential-verbs-can-do": {
    hero: {
      src: "/koza-scenes/l046-cooking-tamagoyaki.webp",
      alt: "Leo proudly flipping a golden tamagoyaki omelette in a cooking class kitchen with Mika cheering and Mount Fuji outside the window",
      caption: "What you can cook (作れる) vs. what naturally meets your eyes (富士山が見える).",
    },
  },
  "easy-hard-yasui-nikui-zurai": {
    hero: {
      src: "/koza-scenes/l047-fountain-pens.webp",
      alt: "Leo testing three fountain pens at a Kichijōji stationery counter next to a heavy overstuffed suitcase while Mika smiles",
      caption: "Easy to write (書きやすい), tough to use (使いにくい), and awkward to carry (持ちづらい).",
    },
  },
  "umbrellas-favors-social-gravity": {
    hero: {
      src: "/koza-scenes/l048-rain-umbrellas.webp",
      alt: "Leo holding a clear vinyl umbrella over Mika outside Kichijōji Station in the rain as Kenji-san walks beside them under a dark umbrella",
      caption: "Tracking social gravity in favors: 〜てあげる, 〜てくれる, and 〜てもらう.",
    },
  },
  "asking-favors-te-hoshii": {
    hero: {
      src: "/koza-scenes/l049-moving-day-favors.webp",
      alt: "Leo carries a box while Mika holds the elevator and their building manager unlocks the service entrance during moving day",
      caption:
        "Moving day asks for help with different degrees of politeness: 〜てくれる, 〜ていただけませんか, and 〜てほしい.",
    },
  },
  "conditionals-to-and-ba": {
    hero: {
      src: "/koza-scenes/l050-corn-soup-conditionals.webp",
      alt: "Leo presses a vending-machine button as hot corn soup dispenses while Mika points to the station card reader",
      caption:
        "Press the button and soup comes out (と), imagine more practice (ば), or follow the emergency procedure (場合は).",
    },
  },
  "conditionals-tara-and-nara": {
    hero: {
      src: "/koza-scenes/l051-tara-nara-platform.webp",
      alt: "Leo and Mika leaning over a train route map on a Tokyo station platform at dusk as an express train arrives",
      caption: "Flexible 〜たら for 'once we get there' and contextual 〜なら for 'if that's the plan'.",
    },
  },
  "even-if-temo-noni": {
    hero: {
      src: "/koza-scenes/l052-soldout-tart.webp",
      alt: "Leo holding a clear umbrella in the rain looking heartbroken at an empty tart stand in a patisserie window while Mika smiles sympathetically",
      caption: "Even if I wait (待っても), even though I waited! (待ったのに), and resilient それでも.",
    },
  },
  "volitional-and-plans": {
    hero: {
      src: "/koza-scenes/l053-takao-map.webp",
      alt: "Leo and Mika spreading out a Mount Takao hiking trail map over coffee at Kissaten Kohaku",
      caption: "From casual 'let's go!' (行こう) to 'thinking of going' (行こうと思う) and firm 予定.",
    },
  },
  "trying-prepping-regret": {
    hero: {
      src: "/koza-scenes/l054-charred-bread.webp",
      alt: "Leo holding a baking tray of comically charred garlic bread in his tiny kitchen while Mika laughs with chilled ramune bottles",
      caption: "Tasting (てみる), prepping drinks ahead (ておく), and accidentally burning the bread (ちゃう).",
    },
  },
  "transitive-intransitive-teapot": {
    hero: {
      src: "/koza-scenes/l055-broken-teapot.webp",
      alt: "Leo and Kenji-san staring in detective mode at a cracked ceramic teapot on the Kissaten Kohaku counter while Mochi sits innocently facing away",
      caption: "Who broke the teapot (割った) vs. the teapot broke (割れた) — transitive vs. intransitive.",
    },
  },
  "making-changes-and-mama": {
    hero: {
      src: "/koza-scenes/l056-lamp-left-on.webp",
      alt: "Leo waking up sleepily at his desk in morning sunlight with his desk lamp still switched on beside open textbooks",
      caption: "Leaving the light on (つけたまま) vs. tidying up deliberately (きれいにする).",
    },
  },
  "gradual-shifts-te-kuru-iku": {
    hero: {
      src: "/koza-scenes/l057-morning-jog.webp",
      alt: "Leo jogging steadily along the sunlit tree-lined path around Inokashira Pond as morning mist lifts off the water",
      caption: "Coming to be able to (ようになる), making an effort (ようにする), and motion through time.",
    },
  },
  "decisions-koto-ni-suru-naru-n4": {
    hero: {
      src: "/koza-scenes/l058-lease-hanko.webp",
      alt: "Leo signing an apartment lease renewal at a Kichijōji real estate desk while an agent prepares a red hanko stamp and Mika smiles",
      caption: "Choices you made yourself (ことにした) vs. external rules and outcomes (ことになった).",
    },
  },
  "starting-continuing-finishing": {
    hero: {
      src: "/koza-scenes/l059-rain-burst.webp",
      alt: "Leo hurrying under the Kissaten Kohaku awning as sudden rain starts, with his workbook tucked under his arm",
      caption:
        "A sudden cloudburst interrupts Leo's walk; once he reaches Kohaku, he starts studying and keeps going until the chapter is done.",
    },
  },
  "timing-tokoro-bakari-madeni": {
    hero: {
      src: "/koza-scenes/l060-post-office-deadline.webp",
      alt: "Leo reaching for his buzzing phone in the entryway, one shoelace half tied and a wrapped parcel ready by the door",
      caption:
        "At 4:42, Leo is about to leave and has just finished wrapping a package, with the post-office cutoff less than twenty minutes away.",
    },
  },
  "while-during-aida-okini": {
    hero: {
      src: "/koza-scenes/l061-train-intervals.webp",
      alt: "Leo dozes beside a train window while Mika reads, and his phone buzzes as the Kamakura-bound train passes the coast",
      caption:
        "Mika reads the whole time Leo sleeps (間), a message arrives during that span (間に), and the train runs at regular intervals (おきに).",
    },
  },
  "purpose-and-necessity": {
    hero: {
      src: "/koza-scenes/l062-library-necessity.webp",
      alt: "Leo presents his ID to a librarian at the bright Musashino library desk beside books and a travel-budget notebook",
      caption:
        "A library card is needed in order to borrow books (のに), alongside practical necessity (必要) and obligations (なければ).",
    },
  },
  "commands-nasai-and-na": {
    hero: {
      src: "/koza-scenes/l063-exam-commands.webp",
      alt: "Leo works through a practice exam at a study meetup with a yellow construction warning visible outside",
      caption: "Exam directions use firm なさい; a construction warning uses blunt な.",
    },
  },
  "possibility-certainty-hazu": {
    hero: {
      src: "/koza-scenes/l064-office-inbox.webp",
      alt: "Leo anxiously checks his laptop inbox while a coworker reassures him and his manager meets in the background",
      caption: "From maybe (かもしれない) through logical expectation (はず) to confident prediction (きっと).",
    },
  },
  "two-faces-of-souda": {
    hero: {
      src: "/koza-scenes/l065-melon-pan-soudah.webp",
      alt: "Leo points at a golden melon-pan in a bakery display while Mika shares a friendly recommendation",
      caption: "It looks delicious (そう) versus I heard it is delicious (そうだ): watch the い.",
    },
  },
  "seems-like-youda-mitai-rashii": {
    hero: {
      src: "/koza-scenes/l066-rain-report-evidence.webp",
      alt: "Leo watches pedestrians fold wet umbrellas while Kenji-san points to a typhoon map on the cafe television",
      caption: "Evidence you see suggests ようだ or みたいだ; news you hear suggests らしい.",
    },
  },
  "senses-noticing-and-garu": {
    hero: {
      src: "/koza-scenes/l067-sensory-coffee.webp",
      alt: "Leo notices his untied shoelace outside Kissaten Kohaku while Sam shivers nearby and Mochi watches from the cafe window",
      caption:
        "The smell of fresh coffee, a twitching tail, and one loose shoelace: Leo notices details before breakfast.",
    },
  },
  "stacking-reasons-shi-toka": {
    hero: {
      src: "/koza-scenes/l068-bookshop-cafe.webp",
      alt: "Leo enthusiastically inviting Mika to a new second-hand bookshop cafe on a Kichijōji shopping street",
      caption: "A persuasive afternoon pitch: the bookshop cafe is close, quiet, and serves great coffee.",
    },
  },
  "limits-and-nuanced-adverbs": {
    hero: {
      src: "/koza-scenes/l069-ramen-bus-stop.webp",
      alt: "Leo checking his watch at a Kichijōji bus stop with an empty ramen bowl and takeaway bag beside him",
      caption: "Nothing but ramen and a bus that refuses to come: a long wait in Kichijōji.",
    },
  },
  "expressive-adverbs-yatto-sasuga": {
    hero: {
      src: "/koza-scenes/l070-passed-exam.webp",
      alt: "Leo and Mika celebrate his passed practice exam inside Kissaten Kohaku as sunshine breaks through the window",
      caption: "At last: a passed practice exam, a sudden patch of sunshine, and coffee worthy of Kenji-san.",
    },
  },
  "passive-voice-n4": {
    hero: {
      src: "/koza-scenes/l071-rain-passive.webp",
      alt: "Leo steps off a crowded train into a sudden downpour and checks his soaked sneaker on the station platform",
      caption:
        "Someone stepped on his shoe (踏まれた), then he got rained on (降られた): passive voice from Leo's unlucky perspective.",
    },
  },
  "causative-and-causative-passive-n4": {
    hero: {
      src: "/koza-scenes/l072-bbq-causative.webp",
      alt: "Leo hauls a heavy charcoal bag up a grassy slope while coworkers set up a riverside summer barbecue",
      caption: "Leo volunteers to help (させてください), then gets made to carry the charcoal (させられる).",
    },
  },
  "first-steps-honorific-keigo": {
    hero: {
      src: "/koza-scenes/l073-honorific-client.webp",
      alt: "Leo and his silver-haired manager bow as they welcome an important client into a bright office lobby",
      caption: "Honorific verbs and お〜になる / お〜ください help Leo welcome a client respectfully.",
    },
  },
  "first-steps-humble-keigo": {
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
