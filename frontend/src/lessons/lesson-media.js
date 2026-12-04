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
  "conditionals-tara-and-nara": {
    hero: {
      src: "/koza-scenes/l049-tara-nara-platform.webp",
      alt: "Leo and Mika leaning over a train route map on a Tokyo station platform at dusk as an express train arrives",
      caption: "Flexible 〜たら for 'once we get there' and contextual 〜なら for 'if that's the plan'.",
    },
  },
  "even-if-temo-noni": {
    hero: {
      src: "/koza-scenes/l050-soldout-tart.webp",
      alt: "Leo holding a clear umbrella in the rain looking heartbroken at an empty tart stand in a patisserie window while Mika smiles sympathetically",
      caption: "Even if I wait (待っても), even though I waited! (待ったのに), and resilient それでも.",
    },
  },
  "volitional-and-plans": {
    hero: {
      src: "/koza-scenes/l051-takao-map.webp",
      alt: "Leo and Mika spreading out a Mount Takao hiking trail map over coffee at Kissaten Kohaku",
      caption: "From casual 'let's go!' (行こう) to 'thinking of going' (行こうと思う) and firm 予定.",
    },
  },
  "trying-prepping-regret": {
    hero: {
      src: "/koza-scenes/l052-charred-bread.webp",
      alt: "Leo holding a baking tray of comically charred garlic bread in his tiny kitchen while Mika laughs with chilled ramune bottles",
      caption: "Tasting (てみる), prepping drinks ahead (ておく), and accidentally burning the bread (ちゃう).",
    },
  },
  "transitive-intransitive-teapot": {
    hero: {
      src: "/koza-scenes/l053-broken-teapot.webp",
      alt: "Leo and Kenji-san staring in detective mode at a cracked ceramic teapot on the Kissaten Kohaku counter while Mochi sits innocently facing away",
      caption: "Who broke the teapot (割った) vs. the teapot broke (割れた) — transitive vs. intransitive.",
    },
  },
  "making-changes-and-mama": {
    hero: {
      src: "/koza-scenes/l054-lamp-left-on.webp",
      alt: "Leo waking up sleepily at his desk in morning sunlight with his desk lamp still switched on beside open textbooks",
      caption: "Leaving the light on (つけたまま) vs. tidying up deliberately (きれいにする).",
    },
  },
  "gradual-shifts-te-kuru-iku": {
    hero: {
      src: "/koza-scenes/l055-morning-jog.webp",
      alt: "Leo jogging steadily along the sunlit tree-lined path around Inokashira Pond as morning mist lifts off the water",
      caption: "Coming to be able to (ようになる), making an effort (ようにする), and motion through time.",
    },
  },
  "decisions-koto-ni-suru-naru-n4": {
    hero: {
      src: "/koza-scenes/l056-lease-hanko.webp",
      alt: "Leo signing an apartment lease renewal at a Kichijōji real estate desk while an agent prepares a red hanko stamp and Mika smiles",
      caption: "Choices you made yourself (ことにした) vs. external rules and outcomes (ことになった).",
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
