// @ts-check

/**
 * Wrap SVG illustration primitives in a clean 100x100 storybook icon.
 * @param {string} inner
 * @param {string} label
 */
const pic = (inner, label) =>
  `<svg class="koza-kana-svg" viewBox="0 0 100 100" role="img" aria-label="${label}">${inner}</svg>`;

/** @type {Record<string, import("./kana-mnemonics.js").KanaMnemonic>} */
export const HIRAGANA_MNEMONICS = {
  あ: {
    kana: "あ",
    romaji: "a",
    cue: "Apple with a crossing twig",
    story: "A round red apple hanging from a horizontal twig with a little green leaf—'A' is for apple!",
    svg: pic(
      '<path d="M18 28 H80" stroke="#8c6239" stroke-width="5" stroke-linecap="round"/><path d="M50 26 C48 16 54 12 62 14 C60 22 54 26 50 26 Z" fill="#5ca87c"/><path d="M48 20 V38" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/><path d="M50 38 C32 36 22 52 25 68 C28 84 42 88 50 84 C58 88 72 84 75 68 C78 52 68 36 50 38 Z" fill="#e05a47" stroke="#9e3223" stroke-width="3"/><path d="M35 49 C31 55 31 63 34 69" stroke="#ffd4cc" stroke-width="3.5" stroke-linecap="round" fill="none"/>',
      "Illustrated red apple on a twig for hiragana あ",
    ),
  },
  い: {
    kana: "い",
    romaji: "i",
    cue: "Two smiling eels",
    story: "Two little blue-green eels swimming side by side—the left one longer—saying 'eeee!'",
    svg: pic(
      '<path d="M12 80 Q28 74 44 80 T76 80 T90 78" stroke="#5b9bd5" stroke-width="2.5" fill="none" opacity="0.6"/><path d="M28 20 C20 44 24 66 36 78 C40 82 46 76 44 70 C36 62 34 44 38 24 C39 18 30 16 28 20 Z" fill="#4fa39b" stroke="#28635d" stroke-width="2.8"/><circle cx="32" cy="27" r="2.3" fill="#182220"/><path d="M66 26 C74 40 76 56 72 70 C70 76 78 78 82 70 C86 56 84 36 74 22 C70 17 63 21 66 26 Z" fill="#63b7af" stroke="#28635d" stroke-width="2.8"/><circle cx="72" cy="31" r="2.3" fill="#182220"/>',
      "Two illustrated swimming eels for hiragana い",
    ),
  },
  う: {
    kana: "う",
    romaji: "u",
    cue: "Boxer taking a tummy jab ('oof!')",
    story: "A cartoon boxer hunched over in a big C-curve from a glove jab, groaning 'ooo-f!'",
    svg: pic(
      '<circle cx="46" cy="22" r="10" fill="#f2c49b" stroke="#8a5a36" stroke-width="2.8"/><path d="M44 32 C66 32 74 48 68 64 C63 76 50 82 38 84" stroke="#4a7ab5" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M16 54 H38" stroke="#c94a38" stroke-width="5" stroke-linecap="round"/><circle cx="38" cy="54" r="9" fill="#e05a47" stroke="#962f21" stroke-width="2.6"/><path d="M47 46 L53 41 M49 54 L57 54 M47 62 L53 67" stroke="#e8b954" stroke-width="2.8" stroke-linecap="round"/>',
      "Illustrated boxer doubled over from a boxing glove for hiragana う",
    ),
  },
  え: {
    kana: "え",
    romaji: "e",
    cue: "Energetic exotic crane",
    story: "A proud exotic crane stepping forward with its red crest up and tail sweeping behind.",
    svg: pic(
      '<path d="M44 16 C50 12 58 14 60 20 L48 22 Z" fill="#e05a47"/><circle cx="48" cy="26" r="7" fill="#f5f3ec" stroke="#4b5563" stroke-width="2.5"/><path d="M55 25 L68 28 L55 30 Z" fill="#e8b954"/><circle cx="50" cy="25" r="1.8" fill="#182220"/><path d="M44 32 C38 42 36 52 54 56 C68 58 76 68 82 74 C66 76 50 70 42 60 C34 54 34 40 44 32 Z" fill="#f5f3ec" stroke="#4b5563" stroke-width="2.8"/><path d="M46 62 L34 84 M54 64 L60 84" stroke="#d98b32" stroke-width="3.5" stroke-linecap="round"/>',
      "Illustrated exotic crane stepping forward for hiragana え",
    ),
  },
  お: {
    kana: "お",
    romaji: "o",
    cue: "Golf green & floating UFO",
    story: "A round green golf course with a red flagstick—and a tiny UFO hovering at top-right: 'Oh!'",
    svg: pic(
      '<ellipse cx="48" cy="70" rx="30" ry="16" fill="#5ca87c" stroke="#2d6646" stroke-width="2.8"/><path d="M42 22 V70" stroke="#7c8794" stroke-width="3.2" stroke-linecap="round"/><path d="M42 22 L60 29 L42 36 Z" fill="#e05a47"/><circle cx="56" cy="70" r="5" fill="#ffffff" stroke="#4b5563" stroke-width="2"/><ellipse cx="76" cy="26" rx="13" ry="5" fill="#9ba7b8" stroke="#4b5563" stroke-width="2.2"/><path d="M69 24 C70 16 82 16 83 24" fill="#8fd3e8" stroke="#4b5563" stroke-width="2"/>',
      "Illustrated golf green with flag and tiny UFO for hiragana お",
    ),
  },
  か: {
    kana: "か",
    romaji: "ka",
    cue: "Knife chopping a stick",
    story: "A gleaming kitchen knife slicing cleanly through a stick so a wood chip flies off—'ka-chop!'",
    svg: pic(
      '<path d="M18 44 L56 36 C60 44 56 62 46 76 L34 72 C42 60 44 48 40 42 Z" fill="#c9d4de" stroke="#4b5563" stroke-width="2.8"/><path d="M38 18 L46 38" stroke="#8c6239" stroke-width="7" stroke-linecap="round"/><path d="M22 78 L42 46" stroke="#b38252" stroke-width="5" stroke-linecap="round"/><path d="M68 30 L82 44 L76 52 L64 38 Z" fill="#d9a566" stroke="#8c6239" stroke-width="2.5"/>',
      "Illustrated knife chopping a wooden stick with flying chip for hiragana か",
    ),
  },
  き: {
    kana: "き",
    romaji: "ki",
    cue: "Old-fashioned brass key",
    story: "An antique golden skeleton key with two teeth on top and a round bow at the bottom—'ki' = key!",
    svg: pic(
      '<path d="M46 16 L54 62" stroke="#d4a03a" stroke-width="7" stroke-linecap="round"/><path d="M26 28 L72 22 M26 44 L72 38" stroke="#d4a03a" stroke-width="6" stroke-linecap="round"/><path d="M46 16 L54 62" stroke="#8a6016" stroke-width="2" stroke-linecap="round"/><circle cx="54" cy="72" r="14" fill="none" stroke="#d4a03a" stroke-width="7"/><circle cx="54" cy="72" r="14" fill="none" stroke="#8a6016" stroke-width="2"/>',
      "Illustrated antique brass key for hiragana き",
    ),
  },
  く: {
    kana: "く",
    romaji: "ku",
    cue: "Cuckoo bird's open beak",
    story: "A bright little cuckoo bird head opening its wide beak left—calling 'koo-koo!'",
    svg: pic(
      '<circle cx="68" cy="48" r="18" fill="#6395c9" stroke="#2c537a" stroke-width="2.8"/><path d="M56 36 L22 50 L56 64 Z" fill="#f0b94b" stroke="#996814" stroke-width="2.8"/><path d="M54 44 L22 50 L54 56" fill="#e05a47"/><circle cx="66" cy="43" r="3.2" fill="#182220"/><circle cx="67" cy="42" r="1" fill="#fff"/>',
      "Illustrated cuckoo bird with wide open beak for hiragana く",
    ),
  },
  け: {
    kana: "け",
    romaji: "ke",
    cue: "Wooden cider keg & tap",
    story: "A sturdy wooden barrel keg on the left with a brass spigot pouring cider on the right—'ke' for keg!",
    svg: pic(
      '<path d="M24 22 C16 40 16 62 24 80 H50 C58 62 58 40 50 22 Z" fill="#c2874e" stroke="#6e4720" stroke-width="2.8"/><path d="M20 36 H54 M20 66 H54" stroke="#5b6470" stroke-width="4"/><path d="M54 46 H78 V58" stroke="#d4a03a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M66 36 V46" stroke="#d4a03a" stroke-width="5" stroke-linecap="round"/><path d="M78 64 C74 72 74 80 78 84 C82 80 82 72 78 64 Z" fill="#e8b954"/>',
      "Illustrated wooden cider keg with brass tap for hiragana け",
    ),
  },
  こ: {
    kana: "こ",
    romaji: "ko",
    cue: "Two koi fish swimming",
    story: "Two colorful orange-and-white koi fish gliding in parallel—top one above, bottom one below!",
    svg: pic(
      '<path d="M24 30 C38 20 58 20 72 30 C58 38 38 38 24 30 Z" fill="#f07843" stroke="#9e3f18" stroke-width="2.5"/><path d="M72 30 L84 22 L82 38 Z" fill="#f5a57a" stroke="#9e3f18" stroke-width="2"/><circle cx="34" cy="29" r="2" fill="#182220"/><path d="M22 68 C36 78 58 78 72 68 C58 60 36 60 22 68 Z" fill="#f5f3ec" stroke="#9e3f18" stroke-width="2.5"/><path d="M40 64 C48 64 54 70 46 73 Z" fill="#e05a47"/><path d="M72 68 L84 60 L82 76 Z" fill="#f07843" stroke="#9e3f18" stroke-width="2"/><circle cx="32" cy="68" r="2" fill="#182220"/>',
      "Two illustrated koi fish swimming in parallel for hiragana こ",
    ),
  },
  さ: {
    kana: "さ",
    romaji: "sa",
    cue: "Salsa dancer spinning",
    story: "A salsa dancer with outstretched arms on top and a twirling ruffled red skirt below!",
    svg: pic(
      '<circle cx="48" cy="20" r="8" fill="#f2c49b" stroke="#7d4e2a" stroke-width="2.4"/><path d="M22 36 L76 30" stroke="#e05a47" stroke-width="5" stroke-linecap="round"/><path d="M48 28 L52 52" stroke="#e05a47" stroke-width="6" stroke-linecap="round"/><path d="M36 52 H66 L76 76 C58 84 36 82 26 72 Z" fill="#e05a47" stroke="#962f21" stroke-width="2.8"/><path d="M32 70 C44 76 60 76 72 72" stroke="#ffd27d" stroke-width="3" fill="none"/>',
      "Illustrated salsa dancer spinning in a red skirt for hiragana さ",
    ),
  },
  し: {
    kana: "し",
    romaji: "shi",
    cue: "Fishing hook catching a fish",
    story: "A shiny steel fishing hook dipping down and curving right—'she' caught a fish!",
    svg: pic(
      '<path d="M38 14 V62 C38 80 62 84 74 68 L66 64" stroke="#7a8b9c" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="38" cy="14" r="4.5" fill="none" stroke="#7a8b9c" stroke-width="3"/><path d="M54 50 C62 44 72 44 78 50 C72 56 62 56 54 50 Z" fill="#5b9bd5" stroke="#2c537a" stroke-width="2"/><path d="M78 50 L86 44 L86 56 Z" fill="#5b9bd5"/><circle cx="61" cy="49" r="1.6" fill="#182220"/>',
      "Illustrated fishing hook and little blue fish for hiragana し",
    ),
  },
  す: {
    kana: "す",
    romaji: "su",
    cue: "Loop-the-loop playground swing",
    story: "A playground swing dangling from its top bar, twisting into a super loop-the-loop!",
    svg: pic(
      '<path d="M18 24 H82" stroke="#7a8b9c" stroke-width="6" stroke-linecap="round"/><path d="M54 24 V52 C54 64 38 64 38 52 C38 42 54 44 54 58 C54 70 46 80 38 84" stroke="#d98b32" stroke-width="4.5" stroke-linecap="round" fill="none"/><rect x="30" y="78" width="24" height="7" rx="3" fill="#e05a47" stroke="#962f21" stroke-width="2"/>',
      "Illustrated looping playground swing for hiragana す",
    ),
  },
  せ: {
    kana: "せ",
    romaji: "se",
    cue: "Wide open mouth saying 'Say!'",
    story: "A big cartoon mouth opening wide to 'say' a word, with one bright front tooth!",
    svg: pic(
      '<path d="M20 42 C20 26 80 26 80 42 C80 72 64 82 50 82 C36 82 20 72 20 42 Z" fill="#c94a38" stroke="#7a2318" stroke-width="3"/><rect x="54" y="32" width="12" height="14" rx="3" fill="#ffffff" stroke="#7a2318" stroke-width="2"/><path d="M32 68 C42 60 58 60 68 68 C60 78 40 78 32 68 Z" fill="#f08a8a"/>',
      "Illustrated wide open mouth with front tooth for hiragana せ",
    ),
  },
  そ: {
    kana: "そ",
    romaji: "so",
    cue: "Sewing needle & zigzag stitch",
    story: "A silver sewing needle pulling bright red thread in a zigzag stitch—'so' sounds like 'sew!'",
    svg: pic(
      '<rect x="20" y="18" width="60" height="66" rx="8" fill="#f4ead5" stroke="#bfa882" stroke-width="2.5"/><path d="M30 28 L64 26 L30 48 L70 46 C52 54 42 66 52 76 C58 80 68 78 72 76" stroke="#e05a47" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M64 16 L84 34" stroke="#6d7a88" stroke-width="4" stroke-linecap="round"/><circle cx="80" cy="30" r="2" fill="#f4ead5"/>',
      "Illustrated zigzag sewing stitch and needle on cloth for hiragana そ",
    ),
  },
  た: {
    kana: "た",
    romaji: "ta",
    cue: "Crunchy taco & fork",
    story: "A golden folded taco packed with lettuce and salsa beside a wooden fork—'ta' for taco!",
    svg: pic(
      '<path d="M20 34 H44 M32 18 L24 78" stroke="#7a8b9c" stroke-width="4.5" stroke-linecap="round"/><path d="M46 66 C46 44 82 44 82 66 Z" fill="#5ca87c"/><circle cx="58" cy="54" r="4" fill="#e05a47"/><circle cx="70" cy="54" r="4" fill="#e05a47"/><path d="M44 66 C44 50 84 50 84 66 C84 78 44 78 44 66 Z" fill="#f0c451" stroke="#a67c1e" stroke-width="2.8"/>',
      "Illustrated crunchy taco beside a fork for hiragana た",
    ),
  },
  ち: {
    kana: "ち",
    romaji: "chi",
    cue: "Cheerleader with pom-poms",
    story: "A cheerful number-5 cheerleader kicking high with fluffy yellow pom-poms—'chi!'",
    svg: pic(
      '<circle cx="46" cy="20" r="8" fill="#f2c49b" stroke="#7d4e2a" stroke-width="2.4"/><path d="M24 34 H68" stroke="#5b9bd5" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="34" r="7" fill="#f0c451" stroke="#b38219" stroke-width="2"/><circle cx="70" cy="34" r="7" fill="#f0c451" stroke="#b38219" stroke-width="2"/><path d="M46 28 L42 54 C58 48 72 56 68 70 C64 80 48 84 38 82" stroke="#5b9bd5" stroke-width="6" stroke-linecap="round" fill="none"/>',
      "Illustrated cheerleader holding pom-poms for hiragana ち",
    ),
  },
  つ: {
    kana: "つ",
    romaji: "tsu",
    cue: "Curling tsunami wave",
    story: "One giant blue ocean wave curling over with white foam—'tsu' is for tsunami!",
    svg: pic(
      '<path d="M16 54 C26 24 76 22 82 52 C86 72 64 84 38 82 C54 74 64 62 58 50 C52 40 36 42 26 56 Z" fill="#4f93ce" stroke="#235380" stroke-width="2.8"/><path d="M22 44 C34 30 62 28 74 44" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="48" cy="52" r="3" fill="#ffffff"/><circle cx="38" cy="56" r="2.2" fill="#ffffff"/>',
      "Illustrated curling blue tsunami wave for hiragana つ",
    ),
  },
  て: {
    kana: "て",
    romaji: "te",
    cue: "Happy dog's wagging tail",
    story: "A cute puppy's back curving into a big wagging tail—'te' for tail!",
    svg: pic(
      '<path d="M20 34 C34 26 62 26 72 34 C54 44 46 60 54 74 C60 82 72 82 78 78" stroke="#c98c52" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="24" cy="34" r="10" fill="#d99c62" stroke="#7d4e2a" stroke-width="2.5"/><path d="M18 28 L14 40" stroke="#7d4e2a" stroke-width="4" stroke-linecap="round"/><path d="M74 66 L82 60 M78 74 L86 72" stroke="#e8b954" stroke-width="2.8" stroke-linecap="round"/>',
      "Illustrated dog with a big curved wagging tail for hiragana て",
    ),
  },
  と: {
    kana: "と",
    romaji: "to",
    cue: "Big toe with a splinter",
    story: "A round cartoon big toe with a little wooden splinter poking into the top—'to' for toe!",
    svg: pic(
      '<path d="M78 46 C54 44 30 52 30 68 C30 82 56 86 78 80 Z" fill="#f2c49b" stroke="#8a5a36" stroke-width="2.8"/><ellipse cx="43" cy="66" rx="8" ry="6" fill="#fae1cc" stroke="#b5835a" stroke-width="2"/><path d="M38 18 L48 48" stroke="#8c5828" stroke-width="5.5" stroke-linecap="round"/><path d="M32 32 L26 28 M54 28 L60 24" stroke="#e05a47" stroke-width="2.8" stroke-linecap="round"/>',
      "Illustrated big toe with wooden splinter for hiragana と",
    ),
  },
  な: {
    kana: "な",
    romaji: "na",
    cue: "Tied rope knot",
    story: "A thick golden rope looping into a tidy sailor's knot—'na' sounds like 'knot!'",
    svg: pic(
      '<path d="M22 32 H48 M36 16 L26 60" stroke="#c99a54" stroke-width="5.5" stroke-linecap="round"/><path d="M62 28 L76 38" stroke="#c99a54" stroke-width="5.5" stroke-linecap="round"/><path d="M62 46 V68 C62 82 42 82 42 70 C42 60 58 60 76 74" stroke="#d9a554" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M62 46 V68 C62 82 42 82 42 70 C42 60 58 60 76 74" stroke="#8c6223" stroke-width="2" stroke-linecap="round" fill="none"/>',
      "Illustrated golden rope tied in a knot for hiragana な",
    ),
  },
  に: {
    kana: "に",
    romaji: "ni",
    cue: "Leg & round kneecap",
    story: "A straight leg on the left and a cozy bandage over the kneecap on the right—'ni' = knee!",
    svg: pic(
      '<path d="M24 18 C20 44 22 68 28 84 H44 C40 66 40 44 42 18 Z" fill="#f2c49b" stroke="#8a5a36" stroke-width="2.6"/><rect x="46" y="34" width="32" height="36" rx="12" fill="#f7e2b8" stroke="#b5835a" stroke-width="2.6"/><path d="M52 46 H72 M52 58 H72" stroke="#d4a03a" stroke-width="3" stroke-linecap="round"/>',
      "Illustrated leg with kneecap pad for hiragana に",
    ),
  },
  ぬ: {
    kana: "ぬ",
    romaji: "nu",
    cue: "Chopsticks twirling noodles",
    story: "Two wooden chopsticks swirling a big loop of golden ramen noodles with a curly tail—'nu' for noodles!",
    svg: pic(
      '<path d="M32 16 L48 72 M58 14 L34 74" stroke="#8c5828" stroke-width="4.5" stroke-linecap="round"/><path d="M24 68 C18 52 34 38 56 38 C76 38 82 54 74 68 C66 80 50 78 54 68 C58 60 72 64 82 76" stroke="#f0c451" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M24 68 C18 52 34 38 56 38 C76 38 82 54 74 68 C66 80 50 78 54 68 C58 60 72 64 82 76" stroke="#a67c1e" stroke-width="1.8" stroke-linecap="round" fill="none"/>',
      "Illustrated chopsticks twirling golden ramen noodles for hiragana ぬ",
    ),
  },
  ね: {
    kana: "ね",
    romaji: "ne",
    cue: "Neko (cat) curled by a post",
    story: "A sleepy cat (neko!) sitting beside a wooden scratching post with its tail curled in a neat loop.",
    svg: pic(
      '<rect x="26" y="16" width="10" height="68" rx="4" fill="#c2874e" stroke="#6e4720" stroke-width="2.5"/><path d="M50 38 L56 26 L62 36 L70 26 L74 38 C82 48 80 68 68 74 C56 78 46 68 48 54 Z" fill="#f0a860" stroke="#8a521b" stroke-width="2.6"/><circle cx="58" cy="45" r="2" fill="#182220"/><circle cx="68" cy="45" r="2" fill="#182220"/><path d="M68 74 C56 80 54 66 64 66 C74 66 80 72 86 78" stroke="#8a521b" stroke-width="4.5" stroke-linecap="round" fill="none"/>',
      "Illustrated orange cat with curled tail beside a wooden post for hiragana ね",
    ),
  },
  の: {
    kana: "の",
    romaji: "no",
    cue: "'No!' prohibition sign",
    story: "A bold red circular 'NO!' road sign with a sweeping diagonal slash—instantly unforgettable!",
    svg: pic(
      '<circle cx="50" cy="50" r="32" fill="#ffffff" stroke="#d94436" stroke-width="9"/><path d="M28 72 L72 28" stroke="#d94436" stroke-width="9" stroke-linecap="round"/>',
      "Illustrated red circular No prohibition sign for hiragana の",
    ),
  },
  は: {
    kana: "は",
    romaji: "ha",
    cue: "Harbor post with looped rope",
    story: "A wooden dock post on the left and a tied harbor rope looping neatly at the bottom right—'ha' for harbor!",
    svg: pic(
      '<rect x="20" y="20" width="12" height="62" rx="4" fill="#a87443" stroke="#5e3d1d" stroke-width="2.6"/><path d="M44 36 H78 M62 20 V68" stroke="#6d7a88" stroke-width="5.5" stroke-linecap="round"/><path d="M62 66 C62 80 42 80 42 70 C42 60 58 60 78 74" stroke="#d9a554" stroke-width="5.5" stroke-linecap="round" fill="none"/>',
      "Illustrated harbor dock post with looped rope for hiragana は",
    ),
  },
  ひ: {
    kana: "ひ",
    romaji: "hi",
    cue: "Big cheeky grin ('hee-hee!')",
    story: "A round face with squinting happy eyes and a giant U-shaped smile laughing 'hee-hee!'",
    svg: pic(
      '<circle cx="50" cy="50" r="34" fill="#f7d58b" stroke="#a67c1e" stroke-width="2.8"/><path d="M32 38 Q38 32 44 38 M56 38 Q62 32 68 38" stroke="#4b3619" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M28 52 C30 74 70 74 72 52 Z" fill="#ffffff" stroke="#a67c1e" stroke-width="2.8"/><path d="M36 62 H64" stroke="#e05a47" stroke-width="3" stroke-linecap="round"/>',
      "Illustrated laughing face with giant U-shaped grin for hiragana ひ",
    ),
  },
  ふ: {
    kana: "ふ",
    romaji: "fu",
    cue: "Mount Fuji & drifting clouds",
    story:
      "Iconic snow-capped Mount Fuji rising in the center with two puffy white clouds on either side—'fu' for Fuji!",
    svg: pic(
      '<path d="M14 82 L44 30 H56 L86 82 Z" fill="#5278a8" stroke="#284366" stroke-width="2.8"/><path d="M44 30 H56 L64 46 L56 42 L50 48 L44 42 L36 46 Z" fill="#ffffff"/><ellipse cx="22" cy="56" rx="11" ry="6" fill="#ffffff" stroke="#8da6c4" stroke-width="2"/><ellipse cx="78" cy="54" rx="11" ry="6" fill="#ffffff" stroke="#8da6c4" stroke-width="2"/>',
      "Illustrated snow-capped Mount Fuji with flanking clouds for hiragana ふ",
    ),
  },
  へ: {
    kana: "へ",
    romaji: "he",
    cue: "Green hill pointing to heaven",
    story: "A sunlit green mountain peak pointing up to heaven—and its katakana twin ヘ looks identical!",
    svg: pic(
      '<circle cx="72" cy="28" r="9" fill="#f0c451"/><path d="M12 76 L38 36 L88 76 Z" fill="#5ca87c" stroke="#2d6646" stroke-width="3"/><path d="M38 36 L49 52 L42 50 L38 55 L32 48 Z" fill="#d9f0e2"/>',
      "Illustrated green mountain peak under a sun for hiragana へ",
    ),
  },
  ほ: {
    kana: "ほ",
    romaji: "ho",
    cue: "Harbor post wearing a hat ('ho-ho!')",
    story: "It's は wearing a festive red-and-white Santa hat on top—two bars instead of one ('ho-ho!')",
    svg: pic(
      '<rect x="20" y="24" width="12" height="58" rx="4" fill="#a87443" stroke="#5e3d1d" stroke-width="2.5"/><path d="M44 34 L62 14 L80 34 Z" fill="#e05a47" stroke="#962f21" stroke-width="2.5"/><rect x="42" y="32" width="40" height="8" rx="4" fill="#ffffff" stroke="#962f21" stroke-width="2"/><path d="M44 48 H76 M62 40 V68" stroke="#6d7a88" stroke-width="4.5" stroke-linecap="round"/><path d="M62 66 C62 80 42 80 42 70 C42 60 58 60 78 74" stroke="#d9a554" stroke-width="5" stroke-linecap="round" fill="none"/>',
      "Illustrated harbor post wearing a festive hat for hiragana ほ",
    ),
  },
  ま: {
    kana: "ま",
    romaji: "ma",
    cue: "Ship's mast with two sails",
    story: "A tall wooden ship's mast with two crossbars, white sails, and a coiled rope at the deck—'ma' for mast!",
    svg: pic(
      '<path d="M50 14 V72" stroke="#8c5828" stroke-width="5.5" stroke-linecap="round"/><path d="M24 28 H76 M28 46 H72" stroke="#8c5828" stroke-width="4.5" stroke-linecap="round"/><path d="M28 28 H72 L68 44 H32 Z" fill="#f5f3ec" stroke="#8a96a3" stroke-width="2"/><path d="M50 68 C50 82 32 82 32 72 C32 64 48 64 72 76" stroke="#d9a554" stroke-width="5" stroke-linecap="round" fill="none"/>',
      "Illustrated ship mast with two yardarms and coiled rope for hiragana ま",
    ),
  },
  み: {
    kana: "み",
    romaji: "mi",
    cue: "'Who just turned 21? Me!'",
    story: "A celebratory birthday cake topped with glowing number '21' candles—'21? That's me!'",
    svg: pic(
      '<rect x="20" y="54" width="60" height="28" rx="6" fill="#f2b8c6" stroke="#a64d66" stroke-width="2.6"/><path d="M20 62 Q30 70 40 62 T60 62 T80 62" stroke="#ffffff" stroke-width="4" fill="none"/><text x="38" y="48" font-size="28" font-weight="800" fill="#d94436" font-family="Georgia,serif">21</text><circle cx="44" cy="20" r="3.5" fill="#f0c451"/><circle cx="60" cy="20" r="3.5" fill="#f0c451"/>',
      "Illustrated birthday cake with 21 candles for hiragana み",
    ),
  },
  む: {
    kana: "む",
    romaji: "mu",
    cue: "Friendly cow saying 'moo!'",
    story: "A spotted dairy cow with a round pink snout and an ear flicking up on the right—'mu' = moo!",
    svg: pic(
      '<path d="M24 30 C24 18 72 18 72 30 L74 64 C74 78 24 78 24 64 Z" fill="#ffffff" stroke="#4b5563" stroke-width="2.8"/><path d="M68 28 L84 22 L76 38 Z" fill="#4b5563"/><path d="M24 34 C34 32 38 42 28 48 Z" fill="#4b5563"/><circle cx="38" cy="40" r="3" fill="#182220"/><circle cx="58" cy="40" r="3" fill="#182220"/><ellipse cx="48" cy="62" rx="22" ry="13" fill="#f2b8c6" stroke="#b0657a" stroke-width="2.5"/><circle cx="40" cy="62" r="2.6" fill="#7a3b4e"/><circle cx="56" cy="62" r="2.6" fill="#7a3b4e"/>',
      "Illustrated spotted cow saying moo for hiragana む",
    ),
  },
  め: {
    kana: "め",
    romaji: "me",
    cue: "Expressive eye (no noodle loop!)",
    story: "A clear, wide oval eye (`め` literally means 'eye' in Japanese!)—cleanly closed with no noodle tail.",
    svg: pic(
      '<path d="M14 52 C28 28 72 28 86 52 C72 74 28 74 14 52 Z" fill="#ffffff" stroke="#3b4754" stroke-width="3.2"/><circle cx="50" cy="52" r="15" fill="#5b9bd5" stroke="#285078" stroke-width="2.5"/><circle cx="50" cy="52" r="7" fill="#182220"/><circle cx="55" cy="47" r="3" fill="#ffffff"/><path d="M28 34 L22 24 M50 28 V18 M72 34 L78 24" stroke="#3b4754" stroke-width="2.8" stroke-linecap="round"/>',
      "Illustrated expressive blue eye for hiragana め",
    ),
  },
  も: {
    kana: "も",
    romaji: "mo",
    cue: "Fishhook with MORE worms!",
    story: "Take し's fishhook and thread two wiggling pink worms across it to catch *more* fish—'mo' for more!",
    svg: pic(
      '<path d="M46 14 C42 40 38 62 42 74 C46 84 68 82 74 68" stroke="#7a8b9c" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M22 36 Q38 30 50 36 T74 34" stroke="#e68a98" stroke-width="6.5" stroke-linecap="round" fill="none"/><path d="M24 54 Q40 48 52 54 T72 52" stroke="#e68a98" stroke-width="6.5" stroke-linecap="round" fill="none"/>',
      "Illustrated fishhook baited with two worms for hiragana も",
    ),
  },
  や: {
    kana: "や",
    romaji: "ya",
    cue: "Shaggy yak with curved horn",
    story: "A friendly shaggy mountain yak with a curving horn poking up and a long snout—'ya' for yak!",
    svg: pic(
      '<path d="M24 44 C36 30 68 30 78 46 C82 56 72 68 58 66 L48 78 L34 62 C24 58 20 50 24 44 Z" fill="#8c6239" stroke="#4f3318" stroke-width="2.8"/><path d="M50 32 C54 18 66 16 70 24" stroke="#f0e2c4" stroke-width="5.5" stroke-linecap="round" fill="none"/><circle cx="56" cy="48" r="2.8" fill="#182220"/><ellipse cx="72" cy="54" rx="5" ry="3.5" fill="#c29b78"/>',
      "Illustrated shaggy mountain yak with curved horn for hiragana や",
    ),
  },
  ゆ: {
    kana: "ゆ",
    romaji: "yu",
    cue: "Unique tropical fish",
    story: "A bright yellow-and-blue tropical fish gliding left with a bold vertical stripe—'yu' for unique fish!",
    svg: pic(
      '<path d="M30 50 C42 28 74 28 80 50 C74 72 42 72 30 50 Z" fill="#f0c451" stroke="#996814" stroke-width="2.8"/><path d="M30 50 L16 34 V66 Z" fill="#5b9bd5" stroke="#2c537a" stroke-width="2.5"/><path d="M56 31 V69" stroke="#2c537a" stroke-width="5"/><circle cx="68" cy="46" r="2.8" fill="#182220"/><circle cx="20" cy="24" r="3" fill="#8fd3e8"/>',
      "Illustrated striped tropical fish for hiragana ゆ",
    ),
  },
  よ: {
    kana: "よ",
    romaji: "yo",
    cue: "Spinning yo-yo on a string",
    story: "A finger holding a string straight down to a spinning red-and-gold yo-yo—'yo' for yo-yo!",
    svg: pic(
      '<path d="M50 24 H76" stroke="#f2c49b" stroke-width="8" stroke-linecap="round"/><path d="M50 24 V66" stroke="#6d7a88" stroke-width="3.2" stroke-linecap="round"/><circle cx="50" cy="70" r="15" fill="#e05a47" stroke="#962f21" stroke-width="2.8"/><circle cx="50" cy="70" r="6" fill="#f0c451"/>',
      "Illustrated red yo-yo dangling on a string for hiragana よ",
    ),
  },
  ら: {
    kana: "ら",
    romaji: "ra",
    cue: "Cute sitting rabbit",
    story: "A fluffy white rabbit sitting up with one tall ear tilted back and a round cotton tail—'ra' for rabbit!",
    svg: pic(
      '<ellipse cx="48" cy="22" rx="13" ry="6" transform="rotate(18 48 22)" fill="#f5f3ec" stroke="#7a8490" stroke-width="2.6"/><circle cx="42" cy="40" r="11" fill="#f5f3ec" stroke="#7a8490" stroke-width="2.6"/><ellipse cx="52" cy="64" rx="20" ry="16" fill="#f5f3ec" stroke="#7a8490" stroke-width="2.6"/><circle cx="38" cy="39" r="2.2" fill="#182220"/><circle cx="72" cy="66" r="6" fill="#ffffff" stroke="#7a8490" stroke-width="2.2"/>',
      "Illustrated sitting white rabbit for hiragana ら",
    ),
  },
  り: {
    kana: "り",
    romaji: "ri",
    cue: "Two riverside cattail reeds",
    story: "Two green reeds swaying beside a river—left reed shorter, right reed sweeping tall—'ri' for reeds!",
    svg: pic(
      '<path d="M16 82 Q34 76 52 82 T86 80" stroke="#5b9bd5" stroke-width="3" fill="none"/><path d="M34 22 C30 44 32 62 36 78" stroke="#5ca87c" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="33" cy="32" rx="5" ry="11" fill="#8c5828"/><path d="M66 18 C70 46 66 68 54 82" stroke="#479167" stroke-width="5.5" stroke-linecap="round" fill="none"/><ellipse cx="67" cy="28" rx="5" ry="12" fill="#8c5828"/>',
      "Illustrated two cattail reeds by a river for hiragana り",
    ),
  },
  る: {
    kana: "る",
    romaji: "ru",
    cue: "Sparkling red ruby in a hand",
    story: "A curled golden ribbon cradling a sparkling red ruby at the bottom—remember 'ru' keeps the ruby!",
    svg: pic(
      '<path d="M28 22 H64 L34 48 C54 44 76 52 74 68 C72 82 50 84 44 74" stroke="#d4a03a" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><polygon points="54,60 64,66 60,78 48,78 44,66" fill="#d94436" stroke="#8a1c14" stroke-width="2.4"/><path d="M50 66 L54 62 L58 66" stroke="#ffb8b0" stroke-width="2" fill="none"/>',
      "Illustrated sparkling red ruby inside a golden curl for hiragana る",
    ),
  },
  れ: {
    kana: "れ",
    romaji: "re",
    cue: "Leaping reindeer kicking back",
    story:
      "A lively brown reindeer with antlers leaping beside a post and kicking its hind leg outward—'re' for reindeer!",
    svg: pic(
      '<rect x="26" y="16" width="8" height="68" rx="3" fill="#a87443" stroke="#5e3d1d" stroke-width="2.2"/><path d="M56 32 L50 20 M56 32 L64 22" stroke="#6e4720" stroke-width="3" stroke-linecap="round"/><ellipse cx="58" cy="48" rx="14" ry="11" fill="#b87c48" stroke="#6e4720" stroke-width="2.5"/><path d="M68 56 L78 76 L86 70" stroke="#b87c48" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="62" cy="44" r="2.2" fill="#182220"/><circle cx="71" cy="46" r="3" fill="#e05a47"/>',
      "Illustrated leaping reindeer kicking out beside a post for hiragana れ",
    ),
  },
  ろ: {
    kana: "ろ",
    romaji: "ro",
    cue: "Winding open highway road",
    story: "Like る, but the ruby rolled away—leaving a winding open highway road ('ro' for road!).",
    svg: pic(
      '<path d="M26 22 H64 L34 48 C56 44 76 54 72 68 C68 80 50 84 36 82" stroke="#5b6470" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M26 22 H64 L34 48 C56 44 76 54 72 68 C68 80 50 84 36 82" stroke="#f0c451" stroke-width="2.5" stroke-dasharray="6 6" stroke-linecap="round" fill="none"/>',
      "Illustrated winding asphalt highway road for hiragana ろ",
    ),
  },
  わ: {
    kana: "わ",
    romaji: "wa",
    cue: "Striped wasp's round belly",
    story:
      "Same vertical post as ね and れ, but with a big round yellow-and-black wasp belly curving inward—'wa' for wasp!",
    svg: pic(
      '<rect x="24" y="16" width="8" height="68" rx="3" fill="#a87443" stroke="#5e3d1d" stroke-width="2.2"/><ellipse cx="56" cy="34" rx="12" ry="7" fill="#d9eef7" stroke="#6d8ea6" stroke-width="2"/><ellipse cx="62" cy="58" rx="18" ry="17" fill="#f0c451" stroke="#5e4710" stroke-width="2.8"/><path d="M46 54 H78 M46 64 H76" stroke="#2c2416" stroke-width="4.5"/>',
      "Illustrated yellow and black striped wasp beside a post for hiragana わ",
    ),
  },
  を: {
    kana: "を",
    romaji: "wo (o)",
    cue: "Acrobat shouting 'Whoa!' over a wave",
    story: "A tiny tightrope acrobat balancing over a curling blue wave, yelling 'whoa!' (typed `wo`, spoken 'o').",
    svg: pic(
      '<circle cx="48" cy="20" r="7" fill="#f2c49b" stroke="#7d4e2a" stroke-width="2.2"/><path d="M24 32 H70" stroke="#8c5828" stroke-width="4" stroke-linecap="round"/><path d="M48 27 V46 L38 56 M48 46 L58 56" stroke="#e05a47" stroke-width="4.5" stroke-linecap="round" fill="none"/><path d="M78 52 C48 52 28 62 34 74 C40 84 66 84 82 78" stroke="#4f93ce" stroke-width="8" stroke-linecap="round" fill="none"/>',
      "Illustrated acrobat balancing above a blue wave for hiragana を",
    ),
  },
  ん: {
    kana: "ん",
    romaji: "n",
    cue: "Fountain pen writing a cursive 'n'",
    story: "A sleek fountain pen gliding across paper to write a lowercase cursive 'n'!",
    svg: pic(
      '<path d="M48 22 L24 78 C34 58 48 50 56 54 C60 60 56 76 66 78 C74 80 80 72 82 64" stroke="#3c5590" stroke-width="6" stroke-linecap="round" fill="none"/><path d="M74 20 L86 32 L68 50 L58 48 L56 38 Z" fill="#d4a03a" stroke="#7a5612" stroke-width="2.2"/>',
      "Illustrated fountain pen writing a cursive letter n for hiragana ん",
    ),
  },
};
