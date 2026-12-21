# Nihon

NihonTools is a browser-based collection of Japanese learning tools: practice
hiragana, katakana, kanji, vocabulary and conjugation; read ordered, story-driven
Japanese lessons (`Kōza`) from beginner sounds to advanced nuance; look up words
and sentence breakdowns; and learn through memory, word-search, crossword and
shiritori games.
The project lives at [arrigonfr/nihongo-toolkit](https://github.com/arrigonfr/nihongo-toolkit).

Kōza lessons include a brief, story-free wrap-up before the vocabulary. The
separate story takeaway remains after the quick checks.
Every teaching section in Level Zero and JLPT N5 through N1 also has its own
illustration.
Kōza's conjugation and formation lessons include tables alongside their
explanations, from beginner verb and adjective forms to honorific, compound,
conditional and classical forms. They use shared pronunciation and reading helpers;
wider tables scroll horizontally on narrow screens.
The pointing-words lesson illustrates demonstrative words, places, and the
difference between choosing an item and requesting it.
The Kōza curriculum includes unnumbered, differently colored study and quiz
entries after groups of lessons across all six stages. Study entries feature
unique lesson vocabulary and related dictionary words matched to the stage's
sourced JLPT study estimates; Level Zero focuses on kana. Kanji appear only
once and match the stage's character estimate, with KANJIDIC meanings, readings
and memory cues. Estimates are community study guides, not official JLPT levels.
Supplemental dictionary definitions are in English and are labeled as such.
Quizzes combine reading and character exercises
with lesson review questions; answers can be retried. Kanji study requires
dictionary data. Quiz completion follows the existing guest and Google Drive
study-progress behavior, separately from lessons; answers are not saved.
The next button guides readers through each group's study and quiz entries
and, where available, reading practice before the next lesson; the curriculum
and direct links remain open and quiz answers are not required to advance.
From lessons 10–12 onward, separate reading entries offer two original Japanese
dialogues per topic group, with optional English translations for individual
lines, revealed with the eye button beside each line's audio. Kōza plays audio
only when a pronunciation button is pressed, regardless of other games'
setting; furigana and romaji follow the shared live controls. Translations start
hidden and are not saved. Collapsed reading notes identify selected words and
individual kanji with higher sourced study estimates than the passage's stage.
Word and character estimates can differ; these are not official JLPT levels.
The inventory can be regenerated against the imported local dictionary with
`node scripts/build-koza-checkpoint-inventory.mjs`; pass `--check` to verify it.

Node.js 24 backend (`backend/`) and Vite multi-page frontend (`frontend/`).
Local development uses SQLite; production uses a Cloudflare Worker API with Turso
and a separately hosted frontend such as Cloudflare Pages. The existing helper pages, filenames,
and local preferences are preserved. Sentence lookups use the dictionary database
first, with an optional server-side Tatoeba API fallback when no local examples exist
or when you request another random example.

The homepage introduces the learning tools through grouped illustrative previews
and provides a compact index where each tool name opens the tool directly.
On phones, a cropped mascot welcomes learners above the headline, and the index
stacks Practice, Reference, and Games with one or two columns of tools per group.
Homepage category links and FAQ topic links scroll to their headings without changing the URL.
The homepage links directly to the shared menu and offers a shortcut to the most
recently visited learning tool. Signed-in appearance preferences sync across the
homepage and tool pages; guest preferences are saved on this device.
Tools with matching artwork, including the support pages, display a subtle,
theme-aware mascot background that stays behind the workspace as you scroll and
shows through translucent workspace cards. The sticky reading bar is translucent
and blurs content behind it where supported, with an opaque fallback.

## Getting started

Frontend keyboard focus uses `outline: var(--ui-focus-ring)` for the standard
palette-colored ring. Keep `outline-offset` local: an inset summary and a
standalone button need different clearance. Selection and answer feedback are
separate states and should not use the keyboard-focus token.

### Additional practice, games, and reference tools

In Joshi Renshuu, select all correct particles and check your answer. On
desktop, number keys select choices and C checks them. In Josūshi Renshuu,
typed counter answers convert romaji to hiragana as you type; desktop number
keys select among six counter choices. Sessions offer 5, 10, 20, 50, or 100
questions when enough are available.
The counter deck combines explicitly authored readings with more than 10,000
number-and-referent practice contexts; it does not generate new readings.
When a particle sentence's furigana cannot be aligned confidently, its full
reading is shown instead of guessing at the alignment.

All study intros use Eawase’s layout: a Japanese and English tool label,
a two-line headline with an accented second line, and a short introduction.

Run `npm run dev` from the repository root to start both the local API
and frontend, then open
<http://127.0.0.1:5173/>. Use the Practice, Games and Reference sections, or
open a [direct route](docs/SEVEN-TOOL-DEVELOPMENT-SPEC.md#completion-record).
Development and production builds include all seven tools.

The seven tools load learning content from the toolkit API, not bundled
frontend decks. After importing the dictionary, provision local SQLite:

```sh
node backend/scripts/seed-study-decks.js
node backend/scripts/provision-study-guide.mjs backend/data/nihon.sqlite
node backend/scripts/provision-study-drawing.mjs backend/data/nihon.sqlite
```

Re-run the seed command after updating the study decks to make new questions
available locally. Joshi Renshuu currently has 5,150 draft questions across five
particle-role groups, including vocabulary variations of shared sentence
frames. Each session draws from the full pool.

Before deploying, run `npm run db:sync-study-turso` to inspect the six local
table counts without contacting Turso. Check `TURSO_DATABASE_URL` and supply a
write-capable `TURSO_AUTH_TOKEN` in `backend/.env`, then run
`npm run db:sync-study-turso -- --apply`. It creates missing tables and upserts
local rows by primary key; remote-only rows are not deleted. Writes commit in
batches, so rerun after an interruption. This command is separate from dictionary
enrichment sync. Deploy the backend serving `/api/study/` before the frontend.

The Japanese content and English glosses remain pending review; Kanji Kaki's
stroke-feedback tolerances also await calibration.
See the [coverage and release gates](docs/SEVEN-TOOL-DEVELOPMENT-SPEC.md#completion-record)
and [icon generation prompts](docs/SEVEN-TOOL-ICON-PROMPTS.md).

### Standard installation

Install **Node.js 24** with npm, then run:

```sh
git clone https://github.com/arrigonfr/nihongo-toolkit.git
cd nihongo-toolkit
npm ci
cp frontend/.env.example frontend/.env.local
npm run db:import
npm run dev
```

The first data import needs internet access and creates a 200+ MiB SQLite
database; downloads are cached for later imports. Open http://localhost:5173
with the backend running at http://localhost:3000. Use the top-center menu to
choose a practice tool, reference tool or game, and the `?` beside its heading
for a description. Expand **How to use this tool** for numbered instructions
and any additional rules. Choose settings and start a session where applicable.
Audio looks for a voice explicitly labeled Japanese on every browser. It prefers
enhanced voices when available, and never asks the browser to choose an unspecified voice.
Without signing in, settings are saved on this device, while saved words and
missed/review study items reset when you leave the page. Guest settings remain
separate from account settings. Signing in with Google from the header sets an encrypted session cookie
and automatically caches your per-tool saved words, missed terms, and preferred
settings in your browser's `IndexedDB` (`nihon-study-v1`), syncing them to your
own Google Drive (`appDataFolder`) across devices without a NihongoToolkit user
database. Signing out clears the local `IndexedDB` cache.
Use the flag picker in the header to choose English, Spanish or Brazilian
Portuguese. The picker is hidden, and the site stays in English, until study
content is fully translated; build with `VITE_LANGUAGE_SELECTION=true` to enable
it (saved choices are kept meanwhile). When enabled, the first visit follows the
browser language; your choice is saved and shared across tools and tabs. It is
the single language setting: it changes interface text and, as translations are
served, study content such as definitions and examples.

So far, Kotoba shows kanji meanings, word and compound definitions and example
sentence translations in the selected language where available. Each item is labeled
"Machine translation", "English fallback" or "Partly in English" as needed, and
switching language re-renders them without a new lookup. Other tools' word lists and
quiz answers are still English.
In the current import, Spanish covers 2,303 of 2,501 frequency-ranked kanji;
Portuguese covers 1,921. These counts describe the imported snapshot, not a
guarantee for future releases.

For the pinned JMdict release (`3.6.2+20261019180022`), 15,857 of 22,647
entries with a common spelling or reading have Spanish glosses, in 17,148
source senses; none have Portuguese glosses. The Spanish and English glosses
occur in separate sense records in that release, so their sense alignment must
not be assumed. The [EDRDG licence](https://www.edrdg.org/edrdg/licence.html)
notes separate copyrights for non-English JMdict equivalents; verify applicable
rights before importing them. Translated sentence sources also require
per-sentence and per-translation licence and attribution checks.

Jump to [local development](#local-development), [data sources](#importing-data),
[Cloudflare deployment](#deploy), or [checks](#checks) for technical details.

## Support

The **FAQ** page covers common questions about typing kana (including small
kana), study controls, preferences, and getting help.
It also explains how to add a browser shortcut or web app on common devices;
the homepage offers the same instructions. Adding it does not enable offline use.

The **Contact** page accepts feedback, feature requests, data inconsistencies,
bug reports and other messages. Its Cloudflare-only API stores submissions in
the existing `PAGE_VIEWS_DB`, not the dictionary database. A private Discord
channel receives notifications; authorized `/reply` commands record a response
and queue an email from a dedicated Gmail support account. No custom domain is
required. Ordinary Discord messages are ignored.
The feature is disabled until configured. See [Contact setup](CONTACT.md) for
Discord, D1, Turnstile, Gmail OAuth, local testing and delivery troubleshooting.

[![Buy me a coffee with PayPal](https://img.shields.io/badge/PayPal-Buy%20me%20a%20coffee-FFD140?logo=paypal&logoColor=003087)](https://www.paypal.com/ncp/payment/BGUN4RBRVZKKJ)

The button uses the same PayPal payment destination as the tools:
[Buy me a coffee](https://www.paypal.com/ncp/payment/BGUN4RBRVZKKJ).
GitHub READMEs do not support payment forms, so this is a linked image rather
than an embedded form. Payments are handled by PayPal, not by this application.

## Contributing

Suggestions, bug reports and pull requests are welcome at
[arrigonfr/nihongo-toolkit](https://github.com/arrigonfr/nihongo-toolkit).

### Reporting bugs and suggesting improvements

Search [existing issues](https://github.com/arrigonfr/nihongo-toolkit/issues) first.
If there is no matching report, [open an issue](https://github.com/arrigonfr/nihongo-toolkit/issues/new)
with the tool name, steps to reproduce, expected and actual behavior, browser
and device details, and relevant screenshots or console errors. For Japanese
data problems, include the exact word, reading or sentence and a reliable source
when possible. Remove private text, credentials and other sensitive information.
For suggestions, explain the learning goal and proposed behavior; discuss large
changes in an issue before implementing them.

### Sending a pull request

1. Fork the repository, clone your fork, and create a focused branch such as
   `git switch -c fix/kana-feedback`.
2. Follow [Getting started](#getting-started) to install dependencies and import
   the database. Use `backend/` for the Node API and import scripts, `frontend/`
   for Vite pages and shared UI, and `scripts/` for browser checks.
3. Follow the existing ES-module style and reuse shared controls, appearance,
   navigation and API helpers. Preserve Japanese filenames and browser storage
   keys unless a deliberate migration is included.
4. Add or update relevant tests and documentation. Run `npm test` and
   `npm run build`; for UI changes, install Chromium with
   `npx playwright install chromium` and run the relevant browser checks listed
   under [Checks](#checks). Record any checks you could not run.
5. Keep generated databases, download caches, `node_modules`, build output and
   private environment files out of the commit. Review [DATA-LICENSES.md](DATA-LICENSES.md)
   before changing imported data, and preserve source attribution and licenses.
6. Push your branch to your fork and
   [open a pull request](https://github.com/arrigonfr/nihongo-toolkit/compare) against
   the repository's default branch. Explain the change, link related issues,
   describe verification and include screenshots for visible changes.

## Using the tools

Games and practice pages open in setup. Eawase, Kotoba Sagashi, Shiritori, Kanji Kuizu and Katsuyō Renshū show quick
choices with customization collapsed. Pazuru also shows quick choices above a collapsed
customization drawer; other tools open settings expanded. Starting a
session hides setup; finishing or stopping shows results. Eawase, Kotoba Sagashi, Shiritori and Katsuyō Renshū offer
**Play again** with the same settings or **Change settings**. Elsewhere, **Practice again**
action sits in the results footer and returns to setup without starting another
session. Shiritori keeps its word chain and sidebar after the round; Eawase keeps its sidebar, and Pazuru keeps its study
inspector. Start buttons in Kanji Kuizu, Pazuru, Shiritori, Eawase, Kotoba Sagashi and Goi remain
available in the settings footer even when settings are collapsed.
Japanese font controls for conjugation practice
are in **Accessibility** at the bottom of setup.

Kotoba and Katsuyo search on Enter or Search, not after a typing delay. Missing sentence
examples load only through **Load example**. Kotoba initially shows one bundled
example for the first result; every result keeps its on-demand example button. Kanji Kuizu uses
`kanji-kuizu.html`; the former `kanji-imposters.html` URL redirects there.

Conjugation sessions avoid random repeats until their available question pool is
exhausted, and ordinary balanced sessions avoid recent pairs when alternatives
exist. Missed questions return once after all primary questions in a finite session;
timed and endless challenges retain their time/mistake limits. Conjugation questions
are bilingual and accept kana, kanji, mixed spelling, or automatically converted romaji.
Answers receive inline feedback without example sentences. A correct answer changes
**Check answer** to **Next question**; the live automatic-advance switch skips that extra click.

Yomi's **Answer options** select on'yomi, kun'yomi, or both. Either kana script is
accepted, romaji converts automatically, and kanji input is cleared. Yomi and Imi's
kanji-review switch and Kanji Kuizu's answer-details switch work during the quiz.
Kana, Yomi and Imi no longer offer Skip or Show answer.

Shiritori keeps JLPT base points (N5 to N1: 10 to 50; unrated: 10).
Independent switches enable **Bonus points** (+5 per additional overlapping syllable
or kanji, never the whole previous word) and **Bonus kana** (+15 when the accepted
word contains the kana offered every third move). A single-unit connection earns no
overlap bonus. Marathon adds 5 per accepted word; feedback itemizes the award.

When no Japanese voice is available or native playback reports an error, the app
loads a Japanese speech model on demand. Its first download and uncached synthesis
can be slow; installing an enhanced Japanese device voice avoids that fallback
when the browser exposes it.

Each tool's intro includes links to report suggestions or bugs and send pull
requests on GitHub, alongside the PayPal support button.

### Discoverable tools and shared navigation

Open the site at `/` to browse the dashboard. Each of the fifteen tools has a
bookmarkable romaji URL and a shared navigation menu. Links and browser Back/Forward
navigate between pages; old Japanese filenames and `/#helper=...` links redirect to
their corresponding tools. Click or tap outside the menu, or press Escape, to close it.

Set `VITE_SITE_URL` to the public HTTPS origin at build time to generate canonical
URLs, robots.txt and a sitemap containing the homepage, tools and data-source credits.
The manually triggered Google Indexing workflow also submits this sitemap to the
matching Search Console URL-prefix property; its service account must have access
to that property. The workflow supplies `SITE_URL` explicitly; the submission
script uses it to send the public `/sitemap.xml` URL, not a local file.
The homepage's Open Graph and `WebSite` structured-data metadata identify the site's
name in search results; keep them aligned with its page title.
When adding a tool, update the dashboard menu; Vite discovers its HTML page for the
sitemap. The Google Tag Manager container is included in generated pages; configure
tags and any required consent settings in the container. Analytics defaults to
host-only cookies (`cookie_domain: 'none'`) before either Google tag loads, avoiding
invalid parent-domain cookies on shared hosts such as `pages.dev`. Keep any
container-level cookie-domain overrides aligned with this setting.
When analytics is configured, visitors can change their consent using the
discreet “Privacy settings” page-footer control, independently of Google sign-in.
`npm run test:tool-fixes` checks direct pages, navigation, canonical URLs and
crawler files in development and the production build.

### Shared appearance and help

Every tool uses the same header, brand sizing, centered button content and study
controls. The appearance button opens the palette selector and light/dark
toggle together; the same header row includes PayPal and a cloud-sync
button that lets learners sign in with Google to back up saved words and per-tool
missed study items automatically to their own Google Drive (`drive.appdata`
scope, stored as `nihon-study-sync-v1.json.gz`). Without signing in, study
lists remain in memory. The Worker (`backend/src/google-sync-auth.js`)
handles PKCE login and silent refresh statelessly using `GOOGLE_SYNC_CLIENT_ID`,
`GOOGLE_SYNC_CLIENT_SECRET`, and `SYNC_COOKIE_SECRET` (no user database or
table); run `npm run test:cloud-sync` to verify OAuth, `IndexedDB` merging, and
automatic Drive sync. The appearance menu offers Matcha, Sakura,
Ocean, Wisteria, Amber and Sumi, each with light and dark styles. Sumi combines a
nearly-black dark palette with a paper-like light palette; Sakura has pinker accents.
Within tools, blue identifies lookup and configuration, plum highlights study
content, and warm tones distinguish help, history, and session statistics.
The selected palette still identifies primary actions.
Kikitori Karuta has 36 pictures and 40 Japanese clues. The original drawings
are supplemented by locally bundled [Tabler Icons](https://tabler.io/icons)
3.31.0 ([MIT license](frontend/public/karuta/tabler/LICENSE)). To add another
sentence for an existing picture, give the clue a unique ID and keep its
`pictureId` and five distractors in the [deck](backend/scripts/study-decks/karuta.js).
Kikitori Karuta and Shuden use labeled, tinted feedback fields to compare your
response with the accepted answer. Shuden groups feedback by numbered journey
leg, including in the end-of-session review.
The same tinted feedback fields appear in the counters, particles, handwriting,
and missing-kanji tools. In Kanji Anaume, select a kanji and check your answer
(on desktop, number keys, C, and R work as shortcuts). Onomatope Jiten keeps guide searches and comparisons out of the
address bar; Back and Forward still restore guide views.
Guest appearance preferences are stored with shared guest settings; signed-in
appearance preferences are cached locally and synced with the account.
They update across tools and other open tabs on the same origin. New users default to Sumi in dark
mode; the appearance setting can follow the system, and the top-bar toggle
chooses light or dark mode. Existing saved preferences are preserved.

Tools automatically save valid guest settings to `localStorage` on this device, including
quiz modes, directions, levels, fonts, session lengths, review/stat toggles,
dictionary Kanji mode, sentence translation, game rules and hint type.
Kanji Kuizu also retains its session limits, variants, reading prompt, font size,
assistance budgets and live details toggle. Restored chip selections reflect the
saved values immediately.
Kana, Imi and Yomi keep independent preferences; Furigana, Romaji and
appearance remain shared. Atlas has only these shared settings.
JLPT filters use checkboxes with All/Clear actions, accepting disjoint selections
as well as individual levels. APIs accept comma-separated levels (for example
`5,3`), and existing saved single-level and range preferences remain supported.
Run `npm run test:study-improvements` for the cross-tool interaction checks.
Run `npm run test:reading-options` for Yomi reading filters, kana conversion,
IME clearing and live kanji-review behavior.

Pazuru, Eawase, Kotoba Sagashi, Katsuyō and Katsuyō Renshuū group settings by
purpose. Currently relevant dependent controls sit inside softly tinted, rounded
outlines with breathing room around the control, without shifting the layout.
The highlight disappears when another choice makes them irrelevant.
Games and practice tools no longer offer date-based challenges or vocabulary
category filters. Saved values for removed options do not restrict new sessions.
Practice mode captions in Goi, Kana, Yomi and Imi are plain labels; individual
mode chips keep their explanations. Kanji Kuizu also explains each game-mode chip.
Dependent controls are disabled when unused, with an explanation beside
the control (for example, hint budgets require limited hints and challenge limits
require the corresponding mode). Mode overrides do not replace saved preferences:
switching back makes those preferences available again. Puzzle and practice
settings still apply to the next round; Katsuyo's display and form filters stay live.
Kotoba Sagashi, Eawase, Shiritori and Katsuyō Renshuū offer a Japanese font
selector: system default, Noto Sans JP, Sawarabi Mincho, M PLUS Rounded 1c and
Zen Kurenaido, plus Rotate fonts and a preview. Rotation chooses a font per game
or practice session (per question in Kana, Yomi, Imi and Goi).
Fonts are saved independently; Eawase and Katsuyō Renshū apply accessibility
changes during play, while the other games use them in the next session. Web fonts use the same Google Fonts source
as Kana and Goi, with local fallback fonts when unavailable.
There are no redundant **Save settings** buttons. Games snapshot their settings
when you start a session or puzzle; edits are saved for the next one without
changing questions, rules, timers or progress mid-session. Eawase and Katsuyō
Renshū additionally offer live accessibility controls during play.
Marathon boards keep the session's original rules. Dictionary and reference
settings apply live. Shared Furigana and Romaji controls sit in a sticky reading
bar inside the workspace; they and the header appearance controls apply live
without restarting games. Kana, Eawase, Kotoba Sagashi,
Shiritori and Pazuru have their own live automatic-audio control, off by default.
Pronunciation buttons remain available independently of automatic audio.
Restoration updates controls and their dependent display without starting a quiz.
Answers, search drafts and ordinary active rounds are not restored as preferences;
Existing history and review progress are retained; removed modes and category
preferences no longer affect new games.
Invalid or unfinished values do not replace valid preferences. Storage failures
are reported. Preferences survive reloads and new tabs on the same browser/origin,
but do not sync between devices and may disappear if browser storage is cleared
or private browsing ends.

Use the `?` beside each tool heading for its description and instructions. Hover,
keyboard-focus or tap a setting name for contextual help, without extra help icons.
Tooltips use a dark speech bubble and never open from the input itself. Tapping a
title shows help without toggling its checkbox or opening its select. Clicking
elsewhere (including the input), moving off a hovered title, leaving title focus,
scrolling or pressing Escape dismisses the bubble.
The color theme selector and Furigana and Romaji quick toggles have no tooltips.
At widths up to 850px, browsers supporting `appearance: base-select` render
select menus in the page, anchored beside their controls with scrollable options
and viewport-aware placement. This avoids relying on macOS-native popup placement
in Chrome's mobile emulator. Other browsers retain their native select pickers.
The launcher groups tools into Practice, Reference and Games, progressing from
kana and kanji drills to vocabulary, conjugation and word games. The renamed
tools retain their original file paths and storage keys, so saved settings,
progress and existing launcher links continue to work.
Sentence panels share translations, available furigana, audio and source credits.
**Another example** requests a randomized local/online example and avoids the
currently displayed sentences when alternatives exist. Missing examples, including
those in the crossword inspector, automatically use the backend fallback. A failed
online refresh preserves available examples and displays a retryable message.

Run `node scripts/requested-improvements-browser-test.mjs` for the focused mobile
and desktop regression coverage added for these UI changes.

Goi offers typing and multiple-choice questions in both directions. Example
sentences remain available in the optional answer review panel.

Question content is sourced from the imported JMdict/JLPT vocabulary and KANJIDIC
datasets, with provider-specific adapters for online dictionary and sentence
lookups. Handwritten vocabulary banks, country-name classifiers, Japanese clue
banks, word-to-picture maps and curated kanji distractor lists are not question
sources. Unavailable content is reported rather than replaced with invented
words or sentences. Kana syllabary tables and grammatical transformation rules
remain deterministic reference rules; static test fixtures, UI examples and
printable reference sheets are not used to supply quiz questions.

Shiritori games sample opening candidates across the common-word
dictionary rather than the same first 60 entries. The last 12 successful starters
are avoided in the current tab (unless a narrow filter exhausts the choices).
Opening words still require a legal continuation.

## Practice tools

Moji has been split into three launcher tools with one shared
quiz engine and stylesheet:

| Tool | Internal page | Practice |
| --- | --- | --- |
| Kana · 仮名 | `kana.html` | Script-specific or mixed kana/romaji directions |
| Imi · 意味 | `imi.html` | Kanji meanings; kanji/English directions |
| Yomi · 読み | `yomi.html` | Kanji readings; romaji, hiragana, katakana, or either kana script |

The legacy Moji URL redirects to Kana. Each tool has one quiz panel containing its relevant settings.
Practice-set checkboxes are removed. Imi and Yomi retain “Pause to review kanji
details” outside the collapsible settings, above the question, so it remains
accessible during practice. All three tools use a fixed question display size
without a Large display checkbox. Imi and Yomi offer JLPT checkboxes for any
combination of N5–N1 and Non-JLPT, with All/Clear actions.
Kana direction uses pills. Yomi converts typed romaji to the selected kana script
(hiragana for either-kana mode). In Imi's reverse direction, submitting a reading
or romaji offers matching Kanji candidates without meanings or pronunciations;
selecting a candidate submits the actual answer.
Non-JLPT means **unrated**, not necessarily “never tested”. Quiz batches require a
unified ideograph with Japanese readings and a non-radical meaning from KANJIDIC,
without a hardcoded character blacklist. Real kanji that also serve as radicals (such as 木 and 一)
remain eligible; radical-index glosses are not used as quiz answers. Changing
level uses a separate batch queue and invalidates any pending previous question.

Kana supports hiragana-only, katakana-only, or mixed questions to romaji, and
romaji questions with hiragana-only, katakana-only, script-tagged mixed, or
untagged either-script answers. The last option accepts both scripts and does not
show a type tag. A saved `romaji-any` preference restores both romaji-to-kana
chips and keeps this untagged behavior until the direction is changed.
Same-sound kana within the selected script are accepted.
Standalone small kana and IME shortcuts (`xa`, `xtsu`, etc.) are not quiz terms.
Romaji answers match taught syllables strictly, ignoring only case and surrounding
whitespace; punctuation, extra text, and mixed-script answers are not accepted.
Kana can play the correct pronunciation after an answer or reveal when Automatic
audio beside Show stats is enabled; it is off by default.
Kana reserves the same glyph height for kana and romaji prompts at each viewport
size. Imi and Yomi playback buttons appear only in review details, not below the glyph.

Practice length, Start, and Stop are in Session Stats for all three tools and Goi.
Kana, Imi, and Yomi wait for Start session in every mode, hide the question until
started, and automatically collapse Quiz settings on start. Their mobile stats use
a compact four-column summary. Kana reserves a 36px feedback slot above the term:
only wrong answers show a brief correction there, without shifting the question.
Explicitly revealing a Kana answer replaces its prompt instead of showing a banner.
Stopping a free, question-count, or timed session shows results without claiming
the target was completed, cancels advancement/timers, and ignores late question
responses. Session controls remain visible when numerical stats are hidden.
The main menu includes all fifteen tools, centered icon separators, and short descriptions.

## Eawase · Japanese Memory

Open **Eawase · 絵合わせ** in the launcher. Flip two cards to
match representations of the same Japanese word or kana. Words supports all
kanji/kana/romaji directions, identical Katakana → Katakana, Hiragana → Hiragana
and Kanji → Kanji pairs, and mixed pairs. Syllabaries includes the two identical
kana modes but hides kanji directions.
Words use the existing JLPT N5–N1 vocabulary endpoint with single-level/range
filters. Kana works without dictionary requests, including basic,
voiced, yōon, small kana, and optional long-vowel/special patterns.
The voiced, yōon, and long-vowel/special-pattern tooltips include kana examples.

Choose any of the 4×3 through 8×6 presets or 1–48 custom pairs. Generation
produces exactly the requested count or explains why the selected pool is too
small. Visible clues cannot be shared by different pairs; identical-script modes
deliberately show the same text on both cards of a pair.
Filters are never silently broadened. New boards prioritize fresh items.
Katakana loanwords are not given invented kanji or forced hiragana forms.
Explicit katakana conversion of kanji-word readings is a script exercise,
not an assertion that katakana is the normal spelling.

Classic, Timed, Move, Sudden Death, Mistake Review, Listening, Meaning,
Reverse, and Marathon modes are included. Move limits count **card flips**;
one move normally contains two flips. Timers include background tabs and open
dialogs. The setup summary shows active time and flip limits, Sudden Death's
mismatch limit, and the number of Marathon boards. Invalid settings must be
corrected before starting a new game. Marathon adds two pairs per board up to
48. Reverse requires a romaji/English Recall card before its Japanese match. Local two-player games
award one point per unassisted pair: matching keeps the turn; mismatching
passes it after the cards turn back.
**Shuffle remaining cards**, before **Hide matched cards**, offers **Never**,
**After match**, **After mismatch**, and **All** (after both). Only unmatched
cards move; mismatches shuffle after their preview ends. Existing shuffle
preferences migrate to Never (off) or After mismatch (on).

Restarts reset the same board's statistics. Legacy Daily settings migrate to
Classic; obsolete category preferences and daily snapshots are discarded.

Card displays include text, furigana, romaji, English supplements, English-only,
and audio-only clues. English/audio clues replace one
side and pair with the natural written form, overriding the script direction.
Picture/emoji clues are disabled because the dictionary has no picture metadata;
saved picture settings migrate to text with an explanation. Review questions reload
dictionary metadata by word and reading rather than trusting imported clues.
Kana English clues describe sounds/usage, not invented
word meanings; small kana have no standalone pronunciation and are excluded
from listening cards. Listening mode prompts the learner to enable automatic
audio. When enabled, every newly flipped audio card plays its clue, including
the second card of a mismatch. Face-up audio cards can be tapped to replay,
including matched cards and hint/correction previews, without adding a flip.
Selecting furigana/romaji display enables the corresponding
shared reading control; those controls can still be switched off during play.

Hints briefly show a pair, its meaning, or reading; reveals match a pair.
Each has independent limited/unlimited/disabled availability. Assistance and
correction previews exclude those pairs from unassisted accuracy/player points.
Mismatch explanations, correct-partner previews, post-match details, meanings,
and real dictionary/Tatoeba example sentences are configurable. Matched pairs
remain accessible in Your connections even when hidden on the board.

Choose content and level above the collapsed **Customize puzzle settings**
panel. New learners start with an N5 six-pair board and hints disabled.
The summary reflects the selected rules; settings save automatically.
Shared Furigana and Romaji controls stay in the workspace reading bar, while
palette and light/dark controls stay in the header. Adjustable Japanese font size,
high contrast, reduced-motion support, tap targets, and arrow/Enter/Space
keyboard controls are included. Large boards scroll within their panel rather
than shrinking the characters.

Completed count and recent pairs remain in the current visit. Up to 5,000
missed/assisted/unfinished/saved review items remain in memory for guests and
sync for signed-in learners. Mistake Review respects the current content, level,
and kana filters. Export/import validates and merges Memory notebook JSON.
Reset requires confirmation and affects only Memory progress, not other tools.
Imported vocabulary is personal study data rather than dictionary verification.

Run `npm run test:memory` for engine invariants and browser interaction coverage.
Run `node scripts/puzzle-removals-browser-test.mjs` for Eawase, Kotoba Sagashi,
and Pazuru legacy-setting migration and playable-round browser checks.

## Kotoba Sagashi · Japanese word search

Open **Kotoba Sagashi · 言葉探し** in the launcher.
Choose JLPT levels and grid size in quick setup, or open **Customize puzzle settings**
for modes and other options. Rules save automatically for the next game; starting a puzzle hides setup.
Drag from a word's first character to its last, or tap both endpoints. Keyboard
users can move with the arrow keys, set endpoints with Enter/Space, and cancel
with Escape. Select the same cell twice for a single-kanji word. Large grids
scroll within their panel instead of shrinking Japanese text to unreadable sizes.

Choose kana, kanji (retaining necessary okurigana), or mixed script; any combination
of JLPT levels using checkboxes; 8/10/12/15/20-square grids or custom 5–20; and
5/8/10/15/20 targets. Each cell contains one character, including small kana and
the katakana long-vowel mark. Directions are right/down, right/down/up, or all
eight (the default); shared characters allow words to intersect at matching letters
and can be disabled. Word count controls density independently of grid dimensions.
Older saved settings
migrate once to all eight directions without losing progress. Direction choices
saved after this migration are preserved. Generation places **exactly** the
requested number of distinct targets or reports why the filters cannot fit.
Any occurrence of a target in a permitted straight direction is accepted, not
just its original placement. Incidental non-target words do not count.

The game reads the complete matching JLPT study pool through
`GET /api/word-search/vocabulary?level=5-4`, without adding out-of-level dictionary
words. Puzzles shuffle vocabulary and prioritize words outside the last 160 targets.
Narrow filters may require repeats; they are never silently widened.

Classic, Timed, Quick, Marathon, Sudden Death, Clue, Kana, Kanji, Reverse,
No List, and Mixed Review modes are included. Settings describe their overrides.
The quick summary shows active countdown, mistake, and Marathon round limits.
Legacy Daily settings migrate to Classic; obsolete category preferences and
daily snapshots are discarded.
Marathon increases grid size, word count, and available directions between rounds;
each round shows its own results. Countdown time includes background tabs and
open dialogs. Ending or abandoning a round offers Cancel, Save & continue, and
Discard & continue for unfinished words; already recorded history is retained.

Clue styles include Japanese, furigana, English meanings, English gloss/POS clues,
first kana, and hidden-list memory mode. Japanese descriptions are disabled because
the dictionary has no Japanese definitions. Saved settings remove that unavailable
style with an explanation, retaining other styles (or selecting Japanese words).
Review questions reload dictionary metadata by word and reading; imported meanings
and other question fields are never used as the lexical source.
Category icons and category-based clue fallbacks are removed; saved icon-only
lists migrate to Japanese words.
Explicit furigana-list style always shows the reading;
other Japanese text follows the shared Furigana toggle. Furigana and romaji use
the workspace reading bar; appearance remains in the header and automatic audio
is controlled in the game.
System appearance preferences from the shared tools are respected. Font size, contrast, and
confirmation animation are configurable, and reduced-motion preferences are
respected.

Found words expose their reading, spelling, meaning, part of speech, device
pronunciation, and dictionary/Tatoeba sentence examples with translations and
credits. Hover, focus, or tap a kanji for meanings, readings, and compounds.
Unavailable network examples or details show an explicit retryable message.
Hints offer first character, direction, length, meaning, or a temporary area
outline. Hints and reveals have separate unlimited/limited/disabled settings.
Reveals are distinguished from manual finds and never earn accuracy credit.

Settings, the last 5,000 found words, up to 5,000 review words, recent targets,
and completed count are local to this browser under
`nihon:word-search-v1`. Mixed Review draws from found, missed, revealed, and
manually saved words, respecting the current vocabulary filters. Notebook JSON
exports can be validated and merged on import; reset requires confirmation.
Review imports are user-provided study data, not dictionary verification.

Run `npm run test:word-search` for generator invariants, vocabulary endpoint,
and browser interaction coverage.

## Shiryō resources (cheatsheets)

Open **Shiryō · 資料** (`frontend/shiryo.html`) for printable cheatsheets:
Hiragana & Katakana, Verb conjugation, Adjective conjugation, Particles, Counters,
and focused word, kanji and grammar contrast sheets. Everything is
generated in the browser (no backend): preview, then download as PNG, PDF (image
based), SVG, standalone HTML, Markdown, plain text or CSV, or use **Print / Save as
PDF** for vector text. Content lives in `src/cheatsheet-data.js`, page layout in
`src/cheatsheet-layout.js`, exporters in `src/cheatsheet-export.js`; unit tests are
in `frontend/test/cheatsheets.test.js`. Portrait and landscape layouts reflow
content for A4, US Letter and US Legal in previews, printing and visual downloads;
worksheet layouts remain independent. Word and grammar contrasts include usage
limits alongside their distinctions and examples.

The grayscale option applies to the preview, printing, and visual exports (PNG,
PDF, SVG, and HTML). Markdown and CSV exports are unaffected.

Pazuru, Kotoba Sagashi, Eawase and Shiritori can export the current game as a
single-page PDF, PNG, SVG or HTML document, or print it. The export dialog offers
answer keys, independent light/dark and grayscale styling, and zoom. Katsuyō can
export the currently filtered conjugations as a printable HTML cheatsheet.

The handwriting worksheet uses locally generated KanjiVG stroke diagrams and
JLPT lists. Choose characters, paper, orientation, font size, stroke opacity and
number size. Printing and PDF include all pages; PNG, SVG and HTML downloads are
ZIP archives of all pages. Regenerate the lists with
`node scripts/build-worksheet-kanji.mjs` after updating the local SQLite database, and the
stroke data with `node scripts/build-worksheet-strokes.mjs`.
The heading fits on one line, leaving more practice space while retaining the
footer credits. Each character gets one practice entry across the entire worksheet
(the tracing copies within that entry are intentional). **Unrated** includes Han
ideographs with bundled stroke diagrams but no assignment in the bundled JLPT
lists. Dedicated Unicode radical symbols and iteration marks are excluded;
kanji that also serve as radicals are retained. It is not an official JLPT category.

### Preview-only builds

Set the build-only `DISABLED_PAGES` variable to comma-separated page names, with
or without `.html`, for example:

```sh
DISABLED_PAGES=shiryo npm run build
# Multiple pages:
DISABLED_PAGES=shiryo,kana npm run build
# Build and preview locally with the backend running (defaults to DISABLED_PAGES=shiryo):
npm run preview:disabled
DISABLED_PAGES=shiryo,kana npm run preview:disabled
```

An empty/unset value preserves all functionality. Unknown names fail the build.
Disabled pages are replaced before Vite collects their imports. Shiryō becomes a
picker of cropped, permanently watermarked PNG samples (one per sheet, including
the worksheet), with the usual header, appearance controls, support button and
analytics. Ko-fi purchase links are not live yet; other disabled pages show an unavailable message. There is no
checkout or paid access flow yet. The Shiryō build fails if its generator or
worksheet modules are accidentally included through another entry point.

Publish **only the freshly built `frontend/dist`**, never the source tree or a
Vite development server. Builds clear stale output and do not emit source maps.
`DISABLED_PAGES` deliberately rejects development-server mode; use a production
build and `npm exec -w frontend vite -- preview` to inspect restricted output.
Clean URLs and `.html` URLs both serve the replacement, not the full tool.
Shared tools/data used by enabled pages remain public. This is build exclusion,
not DRM: previews can be copied, and previous public downloads, cached releases,
old deployments or public repository sources cannot be revoked by this flag.
Retire old deployments and purge hosting/CDN caches when restricting access.
Share-alike source licenses still apply to commercial distribution.

The committed samples live outside the public directory and are bundled only
when referenced. Regenerate them after changing sheet designs using
`DISABLED_PAGES= node scripts/build-shiryo-previews.mjs` (requires Playwright
Chromium). Cropping and watermarks are baked into the PNG pixels; no complete
sheet or removable overlay is sent to preview visitors.
The restricted Shiryō page is maintained independently in
`frontend/templates/shiryo-preview.html`, with its image-only picker in
`frontend/src/shiryo-preview.js`. The template owns its preview-specific copy and
metadata. A small build plugin substitutes it at the existing Shiryō URL before
imports are collected; it is not a second public HTML entry point. Shared Vite
navigation and analytics injection still runs on the replacement.
Validate both editions with `node scripts/page-availability-browser-test.mjs`;
worksheet layout, unique character selection and exports are checked by
`node scripts/worksheet-browser-test.mjs`.

## Katsuyō Japanese conjugator

Open **Katsuyō · 活用** in the launcher. Furigana and Romaji use the shared
top-bar controls; pronunciation buttons play on request. Romaji input
converts to kana as you type. `/api/conjugator?q=...` resolves modern verb and
adjective classes from the local JMdict data, preserving spelling/reading and
sense restrictions. Ambiguous entries require a selection. Unrecognized words
can be used only after explicitly confirming their dictionary spelling, reading,
and class; definitions and JLPT levels are not invented. Common auxiliaries
`だ`, `です`, `ない`, and `たい` have explanatory reference entries.

The table includes plain/polite basic paradigms, te/ta/nai/tari, progressive and
resulting states, desire, potential/passive/causative/causative-passive paradigms,
conditionals, volitional, commands and requests. Adjectives use their own
i-/na-adjective rules. Exceptions include 行く, 来る, する, ある, くれる, いい,
honorific u-verbs and 問う-style endings. Advanced sections include contracted
causative-passives, formal connectives and supported lexical honorific/humble
alternatives. These are **grammatical references**: naturalness, transitivity,
register and sense can limit use; archaic classes and arbitrary grammar phrases
are not treated as regular modern verbs. Connectives with no independent tense
or politeness remain visible with either filter.

Display settings support kana/kanji/both, shared romaji/furigana,
plain/polite, polarity, tense, form groups, compact mode, examples, kanji details,
Japanese font size, high contrast, and shared light/dark/system appearance.
Usage notes explain the exact ending change for the selected word and form,
including relevant irregularities and the extra steps for inflected voice,
progressive and desire forms, rather than repeating a class-wide rule.
I-adjective conditionals use their own endings; polite `です` is not followed
by `ら`. Exact-form example requests search the local corpus and Tatoeba for
sentences containing the written form; a surface form can still have multiple
grammatical interpretations. Missing examples and provider errors are reported,
not replaced with generated teaching templates. Base-word dictionary
examples retain their English translations and source credits.
Desire glosses use natural English such as “wanted to eat”; ないで is “without
eating”, while なくて remains a negative connection/reason rather than an interchangeable
“without doing” form.
Word information includes available related terms and expandable kanji readings,
meanings and examples. Copy a single form or the currently filtered table as
tab-separated text.

Settings, 30 recent words, up to 500 saved words and the last 80 random readings
are stored under `nihon:conjugator-v1`. Saved-word exports are versioned JSON;
imports validate before merging without replacing existing words. Random words
sample the common dictionary with optional JLPT and verb/adjective filters,
excluding recent random readings until the available sampled pool is exhausted.
JLPT assignments are spelling/reading-specific study-list estimates.

Run `npm run test:conjugator` for the engine, dictionary and browser checks.

## Katsuyō conjugation practice

Open **Katsuyō Renshuū · 活用練習** in the launcher.
The trainer loads vocabulary, readings, meanings and word classes from the
JMdict database through `/api/conjugation-practice`, reusing the conjugator's
spelling/sense restrictions and exact JLPT vocabulary links. Grammar rules
generate forms locally after loading. Starting requires the database; an empty
or unavailable source displays an error, never a fallback bank. Kanji details
and example compounds use the dictionary API; speech uses shared Japanese audio.

Choose N5–N1 individually, select several levels for a range, or select All.
Question difficulty combines the estimated word level with the form's suggested
introduction level: N2 honorific practice can use a familiar N5 verb. These are
study estimates, not official JLPT assignments. Multi-select word types and
forms combine with plain/polite, polarity and tense filters. Neutral connectives
remain available under either tense/register filter. Unsupported combinations
show an explicit message rather than silently ignoring the settings.

Modes include Classic (5–100 questions in increments of five), Quick (five), Marathon (zero
means unlimited mistakes), Timed Challenge, Sudden Death, Weak
Form Focus, Mixed Review, Form Comparison and Reverse. Irregular
Verbs Focus uses dictionary irregular classes and exception tags. Mixed Review
requires previously practiced questions; Weak Form Focus uses only missed or
explicitly saved unfinished questions. Comparison accepts multiple valid analyses of homographs such as
食べられる. Reverse can ask for the base word, form, polarity, tense or
politeness. No hardcoded vocabulary substitutes are used. Auxiliary-pattern vocabulary is
unavailable without dictionary classification.
Prompts and grammatical traits continue to use Japanese and English;
interface controls and feedback follow the selected interface language.
Politeness has its own prominent, labeled line, including unmarked connectives.
“Requested form shown as” offers form names, usage descriptions,
or **Mixed**, which randomly chooses a presentation for each new question and
keeps it unchanged during hints and retries. The conjugation-form selector
expands to show every option without a nested scrolling area.

Type kana, kanji or romaji and press Enter (or Check answer). Romaji converts
automatically, including pasted answers; native Japanese IME composition does
not submit prematurely. Answers accept either spelling or reading and supported
mixed-script spellings without a separate input-mode setting. Full-width
Latin letters, katakana, spacing and terminal punctuation are normalized.
Equivalent negative variants are accepted within the requested politeness and
tense: for example, 静かではありません / 静かじゃありません /
静かではないです / 静かじゃないです. This also covers past negatives,
conversational verb negatives such as 食べないです, and polite たい negatives,
alongside applicable command, ている contraction,
and causative-passive alternatives. A specifically requested formal adjective
negative still requires くありません, and colloquial ら抜き potential forms
are not taught.

Checking an incorrect answer reports incorrect/nearly correct **without
revealing the solution** and keeps the answer editable and focused. The input
is styled for correct or incorrect answers, with a nearby hint about polarity,
politeness, tense or word type. Correct the answer and check again, or explicitly
Reveal answer to see the answer inline. Correct answers change the submit button
to Next question. A small green **Correct!** caption stays until you advance,
or for 750 ms when the live automatic-advance checkbox in the session bar is on.
Toggling it off cancels the pending advance; graded text is read-only, and Enter
still advances. No after-answer example sentences or feedback panel are shown.
Compact wrong/empty-answer notices appear above the answer input in a reserved,
scrollable feedback area, so long hints and correct captions do not move the input.
Kana, Yomi, Imi and Goi typing use the same stable feedback placement;
inputs are neutral until checked and reset on each new question. Yomi displays
only the selected reading-type badges. Imi/Yomi's review toggle and Goi's
example/definition toggle hide the entire details panel when off, even after an
incorrect answer. Both controls work live; enabling Goi review cancels a pending
automatic advance and disabling it resumes advancement after a correct answer.
Desktop font
choices use four columns beside font size, reducing to two columns on narrow screens.
Reverse uses answer buttons; on desktop, 1–9 select
the first nine options and H/R/C/N operate hints, reveal, check and next outside text inputs.
Finished challenges still stop input at their time or
mistake limit. Hints progress through type, initial
kana, kana-character count, rule and a partially hidden answer. Hint and reveal
availability are independently unlimited, limited per session, or disabled.
Only the first unassisted correct answer earns credit; retries do not inflate
scores, and assisted answers are included in the “Incorrect / assisted” count.
Sudden Death ends after one wrong or assisted answer. Marathon ends at its
configured limit of wrong or assisted answers; zero disables that limit.
Missed questions return once after all primary questions in a finite session,
without counting toward its question total, and are weighted more heavily in future
sessions. Priority is always balanced. Time and mistake limits still end challenges.

Results show accuracy, correct/incorrect-or-assisted counts, time, forms and
words to revisit. Settings and cumulative
per-word/form progress persist in `nihon:conjugation-practice-v1`; reloading ends
an in-progress session but retains recorded answers. Reset affects only this
trainer's progress and requires confirmation. A persistent missed-word log supports
Weak Form Focus. Ending an unanswered question can save it for review without
counting an attempt, or discard that pending addition; Cancel/backdrop returns to practice.
Furigana and romaji use the shared workspace reading bar; appearance remains in
the header and pronunciation
buttons play on request. Accessibility in setup holds Japanese font
and size settings side by side on desktop for the next session. Base-word readings follow the shared
Furigana toggle rather than a duplicate display setting. JLPT choices disable
conjugation families above the selected proficiency range.
Kanji information is always enabled. Meanings and word types remain
configurable in the practice settings.

Run `npm run test:conjugation-practice` for engine and browser checks.

## Kotoba kanji details

Kanji mode displays all imported on/kun readings and name readings (nanori).
Radical classifications come from the existing `kanjis.radicals` JSON column:
classical numbers are displayed as Kangxi glyphs and numbers; Nelson numbers are
labeled separately, not incorrectly converted using the Kangxi numbering system.
Source-provided radical names are also shown when present.

Compound examples preserve every applicable spelling/reading pair returned by
JMdict, rather than only the first reading. Shared header buttons control
Furigana (on by default) and Romaji across tools. Kana does not show reading
toggles because revealing romaji would give away answers.
The toolbar is defined once in `frontend/src/study-controls.js` and mounted in each
tool at its standalone URL. Theme icons
are consistent, and controls wrap onto a second header row on narrow screens.
Furigana aligns readings above kanji runs, leaving surrounding kana unannotated.
Contiguous compounds retain a combined reading; ambiguous readings are not split
into invented per-character pronunciations. A separate Meaning toggle controls
compound definitions. Display toggles use loaded data without more requests.

Each compound shows available example sentences with English translations and
attribution, using examples already included in the batched response first.
Missing examples in both word and kanji-compound cards use `/api/sentences`,
which falls back to Tatoeba. Two client workers load missing examples progressively,
deduplicate terms, cache successful results, and ignore cancelled/stale searches.
Only sentences containing an applicable compound spelling are displayed.
Sentences use source-provided furigana annotations for ruby and romaji when available;
readings are not invented for unannotated sentences. Their translations remain visible
when compound meanings are hidden. Empty results and provider failures have
distinct messages. Kotoba no longer offers JSON export.

Audio buttons play on request. Firefox uses a browser-local Japanese voice;
other browsers use the browser's speech synthesis.
Playback uses play icons. Outside Firefox it prefers enhanced/natural Japanese
voices when exposed by the device. When needed, the local fallback loads Kokoro's synthetic
`jf_alpha` voice and Japanese phonemizer. The model comes from Hugging Face and the Japanese dictionary and runtime
assets from jsDelivr; the initial download is over 110 MB, and synthesis runs locally.
Loading and synthesis run in a Web Worker so they do not block game rendering or
input. Preloading synthesizes a warm-up greeting so the Japanese dictionary, voice,
and inference runtime initialize before the first click when possible. The worker
reuses up to 32 synthesized clips per page, including that greeting; uncached words
still require inference. Disabling automatic audio stops playback and skips cancelled words that
have not begun synthesis, rather than leaving them ahead of new requests.
The model uses browser storage and the dictionary uses the browser's HTTP cache across
pages; browsers can clear or evict cached data, and storage restrictions can prevent
caching. There is currently no backup host for the Kokoro assets.
No speech text is sent to the asset host. The voice and runtime
credits are listed on the data and licenses page. No paid speech service or API key
is required. Reading quizzes
and reverse vocabulary prompts do not expose pronunciation before the answer is revealed.
Each kana reading, its optional romaji, and its play button are grouped together.

No hosted AI fallback has been enabled. The reviewed providers do not establish
a reliable free, registration-free production service:
[Pollinations](https://gen.pollinations.ai/docs) uses API keys and account credits;
[Puter](https://docs.puter.com/user-pays-model/) uses authenticated users with a
free allowance followed by paid usage. Puter supports temporary-user onboarding,
but that is not a guaranteed anonymous backend allowance.

## Fumitoki analysis and puzzle controls

Fumitoki's `/api/analyze` uses the bundled Kuromoji/IPADIC morphological dictionary
instead of `Intl.Segmenter` plus guessed suffix lists. It groups noun suffixes and
verb/adjective inflections using part-of-speech information, preserves particles
as separate tokens, and uses dictionary lemmas for lookup while retaining the
surface pronunciation for furigana and romaji. Text is preserved exactly.
It no longer displays a guessed split when analysis fails. Tokenization runs
locally on the server with no API subscription or external text transfer.
The existing optional sentence-translation service is separate and still sends
the sentence to translation providers; `TRANSLATION_API_FALLBACK=false` disables it.
The tokenizer is not infallible, especially with names, new slang, and ambiguous
sentences. Yahoo's morphological API was considered but requires a Client ID;
the bundled dictionary avoids credentials and provider quotas.

Pazuru opens without generating a crossword. Daily mode and vocabulary themes
are removed, including theme-based clue hints. Saved Daily mode becomes Classic
and saved theme filters are discarded; JLPT, script, size and other settings remain.
Choose settings, then click **New
puzzle** below the settings panel; this button remains visible when settings are
collapsed. Pazuru's Check button sits beside the clue textbox or inside the cell popover,
not in the status bar. When a clue popup is open, it replaces the active clue bar;
closing it restores the bar. Enter saves textbox answers. Textboxes start empty, without
prefilled crossing letters or gap spaces; enter the complete answer normally.
Backspace/Delete edits the typed answer, while solved intersections remain protected
when answers are submitted or grid cells are edited.
In-square input keeps unfinished romaji and Kanji-word readings visible in the
active input and clue card, using normal text selection and deletion rather
than a hidden buffer. Complete readings resolve to the word's written form;
native Japanese IME commits remain supported. Enter submits pending text,
Escape clears it, and moving to another cell or starting a puzzle clears the draft.
Mobile deletion also works when the keyboard sends input events without keydown.
An unfinished word remains typeable from a locked crossing: after solving 渡す,
selecting 渡る accepts the complete word/reading or just its remaining る, without
changing the shared 渡. In-square clue cards sit below the grid on desktop.
On mobile they sit above the grid and stay visible while scrolling. If the
sticky clue covers a newly focused square, the page scrolls it into view.
Save/Clear and duplicate Close buttons are removed. Direction buttons appear only
at across/down intersections. Check/reveal availability and hint limits still apply.
Kotoba rejects word searches longer than the API's 100-character limit before
making a request, with guidance to shorten the query or use Fumitoki. Server
validation errors display their actual message rather than a connection error.
Recent searches stay within their panel, with ellipsis and the full query on hover.

Goi's direction labels are **Kanji / Kana → Romaji** and **Romaji → Kanji / Kana**.
Typing prompts show the Japanese spelling or romaji for the selected direction,
including randomized questions. Kana-only headwords can display their compatible
kanji spellings above them (reverse ruby). These
hints come from the same JMdict entry and respect reading/sense restrictions;
unlinked entries are not guessed from unrelated homophones.

Typing J→E answers accept the study-list meanings plus applicable
English JMdict glosses. Parenthetical alternatives such as `(swimming) pool`
accept both `swimming pool` and `pool`; arbitrary substrings are not accepted.
Japanese cross-references are not treated as English synonyms. Display glosses
and multiple-choice scoring remain unchanged.

Goi has a single Start quiz control. All shortcut labels, including S, Space and Enter / N,
are visible only in desktop multiple-choice mode.
Goi's vocabulary metadata sits below the word's romaji line, and Next question
appears above feedback. Press Enter or N after reviewing an answer to continue.
Shortcuts ignore held keys, text editing, composition and open dialogs.
Multiple-choice distractors use 100-word batches and a rolling 300-word pool,
avoiding the last 120 displayed meanings (up to 30 questions) when possible.
When a pool is exhausted, the least recently shown choices are reused first;
equally fresh choices and answer positions are randomized.
Pazuru's study and timer checkboxes use the single labels **Use Kanji meanings &
readings as clues** and **Show timer**, with larger checkbox targets.
Every crossword is one connected group of intersecting words. The target word
count is approximate: the generator uses fewer words rather than adding detached
groups. If it cannot connect at least two words, it shows an error and keeps any
existing puzzle.
**Kanji** answer mode and **Kanji Challenge** use only written forms containing
kanji, preserving kana endings such as 食べる. Kana-only words and single-character
spellings are excluded rather than replaced with readings. Kana and mixed modes
still allow kana-only words. These settings apply when starting a new puzzle.
Pazuru clue cards label Selected, Solved, and Unanswered states explicitly; a
dashed outline marks the selected clue independently of its solved status.
Run `npm run test:crossword` for connectivity and answer-script regressions,
plus desktop/mobile label, reveal and error-recovery checks using fixture data.

The shared page header includes the supplied PayPal support form. Payment submission
opens PayPal in a new tab; the app does not process payment details.
On screens up to 600px wide, support appears as a compact PayPal icon with an
accessible label and a touch-friendly target.

The kanji-words endpoint considers all linked candidates before selecting its
bounded result set, prioritizing variety across on/kun readings. Matching uses
reading stems and word boundaries as a heuristic, not verified pronunciation
annotations. For example, 本 can now include 本木 (もとき) alongside ホン/ポン
examples. Some readings have no matching words; irregular readings and a limited
result size mean complete reading coverage cannot be guaranteed.

**Radical-table assessment:** a dedicated `radicals` table and a many-to-many
`kanji_radicals` table would be useful for a component explorer with radical
meanings, variants, and indexed reverse lookups. They are not needed for this
display fix: KANJIDIC supplies dictionary classifications, not a complete list of
graphical components. Keep the existing source-faithful JSON for now rather than
implying a decomposition we do not have. A future join must record classification
system, relationship type (dictionary radical vs component), and source; it should
not treat Nelson numbers as Kangxi IDs. No schema migration or reimport is needed.

## Shiritori · しりとり

Choose **Shiritori** in the Nihon menu. Start a game
against the computer or with one to six local players. The main card shows the
previous word, its reading and the exact required beginning. Played words can
be explored by hover, keyboard focus or tap; the notebook includes kanji detail
buttons, a random translated example when available, pronunciation and Save to
review. The title's **?** opens instructions; dialogs close with Escape or ×.

Settings include game mode, opponents, timers, assistance, scoring and display options.
The Word Rules section (word entry, vocabulary category, allowed word types and
proper nouns), Category Shiritori and Daily Challenge have been removed.
Saved removed options are discarded, and saved Category/Daily modes become Classic
without changing remaining preferences. Ordinary play accepts kana or kanji,
all dictionary word types and dictionary names; Kanji and Katakana modes retain
their mode-specific restrictions.
Proper-noun metadata follows each provider's dictionary tags only. No country-name
list, spelling exception list, or English-gloss guess overrides that metadata.
Hints cycle through the first kana, mora count and a hidden reading; vocabulary
category hints and their classification data are removed.
They appear in an expandable **Game settings** panel directly below the intro,
open initially. Saving settings or successfully starting a new game collapses
the panel; select its heading to reopen it at any time.
Modes appear as labeled buttons that wrap on small screens.
Each option has a focusable/tappable explanation. Rules are fixed during a
round. Furigana and romaji are controlled from the workspace reading bar;
appearance remains in the header and automatic audio is controlled in the game. Font size and high contrast
remain in the panel; these display controls can change while playing. Roman-letter input
uses WanaKana's IME conversion without interfering with Japanese composition.
Kanji Shiritori allows a typed reading to be converted by confirming a dictionary
spelling. Ambiguous entries require an explicit selection before Play.

Rule defaults are **exact**, not the common relaxed classroom variants:

- The next word starts with the last syllable of the previous one, or more of
  it (`けいこ` → `こ…`, `いこ…`); it must be longer than the overlap, so it
  never starts with the whole previous word. Extra overlap earns +5 per syllable.
  The last kanji or kanji compound of the spelling also works.
- Small kana stay attached (`しょ` requires `しょ`; `しょう` is fine).
- In **Kanji Shiritori**, the
  pronunciation must not end in `ん` / `ン`, `を` / `ヲ`, or `ー`. Dictionary
  readings are checked even when the submitted spelling uses kanji, such as
  `校門` (`こうもん`). This applies to players, opening words, hints, reveals
  and computer moves. An internal long-vowel mark is allowed (`ケーキ`).
  Outside Kanji Shiritori, words retain final long vowels, so `コーヒー`
  requires `ヒー`.
- Conjugated verbs and adjectives (`のみました`) are accepted via their base entry.
- Hiragana/katakana are equivalent, including half-width katakana.
  `を` / `ヲ` are prohibited, and words ending in `ん` / `ン` are rejected.
  Voiced/unvoiced equivalence is off.
- All spellings/readings of the same dictionary entry count as repeats.
- Words ending in ん / ン are never accepted, and repeats are never allowed. In Kanji mode the repeater 々 cannot end a word, and candidates must start with the previous word's trailing kanji.
- Dictionary lookups fall back to Jisho, then Jotoba, when a spelling is missing locally.
- Kanji Shiritori mode only accepts kanji / kanji-compound overlaps.

Classic retries rejected submissions; Sudden Death loses on a rejected Play.
Relaxed has unlimited hints and reveals and no timer; an invalid connection loses the round,
while vocabulary-rule violations can be retried. Timed counts wall-clock
time, including dialogs and dictionary requests, and ignores responses arriving
after a timeout or new game. Beginner caps words at four morae, supplies automatic
hints and enables furigana. Kanji and Katakana modes apply their named
filters. Marathon adds five points per valid word. No available legal
dictionary continuation is reported explicitly: the computer loses on its
turn, while an exhausted human chain ends neutrally. Filters are never silently
widened.

N5–N1 earn 10/20/30/40/50 points; unrated entries earn 10. All JLPT levels and
unrated entries are available. Levels are matched to spelling/reading metadata, never guessed from
kanji difficulty. The independent Bonus kana setting offers +15 every third move
for including the displayed kana in an accepted word. Bonus points awards +5 per
extra overlapping syllable or kanji, excluding the whole previous word. A single
final syllable/kanji earns no overlap bonus. Rejected words do
not enter the chain or earn points. Statistics reset for each new game; discoveries and the
optional review list remain local. Settings can export/import validated JSON
review lists or reset progress. Legacy daily progress is discarded without removing
discoveries or review words. Imported words do not enter the game dictionary.

`GET /api/shiritori/words` uses JMdict spellings, reading restrictions, senses
and linked vocabulary levels. Pass `rules` as JSON, `start` and a JSON `used`
array of dictionary IDs for computer/hint candidates; `q` performs an exact
submission lookup. Candidate queries exclude rule violations, including forbidden endings;
exact lookups retain these so Check/Play can explain them. A miss optionally
queries Jisho (`WORD_API_FALLBACK=false` disables this). Remote lookups have a
timeout, bounded concurrency and a bounded cache; failures are reported, never
converted into a word rejection or a computer loss. Existing Tatoeba fallback
and KANJIDIC endpoints provide learning details. No migration or data reimport
is needed.

**Coverage:** thematic categories are approximate English-gloss filters, not
human-curated classifications; names depend on dictionary coverage and do not
establish whether a person is famous. Not every word has a JLPT level, a
translated example or available Japanese audio. Strict endings can legitimately
have no continuation in the installed vocabulary. Opening words are checked for
at least one legal continuation before a round starts.

Run `npm run test:shiritori` for rules/API checks and Chromium gameplay coverage,
including a live-dictionary round, local/computer turns, conversion, safe checks,
terminal rules, timeouts, assistance, review import/export and mobile layouts.

## Local development

```sh
npm ci
npm run db:import
npm run dev
```

Open http://localhost:5173. The backend runs at http://localhost:3000.
If an imported database is already present at `backend/data/nihon.sqlite`, importing
is only needed to regenerate it. The database is not committed.

Without an override, Vite proxies `/api` to the local backend on port 3000.
Alternatively, copy `frontend/.env.example` to `frontend/.env.local` or set
`VITE_API_BASE_URL` to target a different API origin. Vite exposes this public URL
to browsers; never put secrets in `VITE_*` variables. Restart Vite after changes.
Backend optional settings are documented in `backend/.env.example`; copy to
`backend/.env` when needed. `DATABASE_PATH` can override the database location.

On a corporate network whose certificate authority is in the macOS trust store,
use `NODE_USE_SYSTEM_CA=1 npm run db:import`. Alternatively configure Node's
`NODE_EXTRA_CA_CERTS` with your organization's CA file. Do not disable TLS verification.
The backend's `dev` and `start` commands already enable Node's system CA trust
for live sentence requests, while still verifying HTTPS certificates.

### Transport and example settings

Production uses **HTTPS for encryption and gzip for smaller payloads**, not RSA
application encryption (RSA would increase response size). Browsers decompress
gzip transparently, so developer tools still show readable JSON. No private key
is shipped to the browser. The backend sets `Vary: Origin, Accept-Encoding` and
only compresses responses of at least 1 KiB when the client accepts gzip and the
result is smaller. JSON and SVG responses are both supported.

`API_COMPRESSION=true` enables compression locally; `false` disables application
compression. The default is on in production and off locally. A hosting CDN may
also compress responses independently. Set it in `backend/.env` for Node hosting.
The Worker leaves transport compression to Cloudflare. `SENTENCE_API_FALLBACK=false` disables all live sentence
requests; it defaults to enabled. Only the searched Japanese term is sent to
Tatoeba, not quiz answers or full pasted text. The fallback has a six-second timeout,
four concurrent upstream requests per function instance, request deduplication,
and a bounded cache. Provider failures are surfaced instead of shown as “no results.”

## Importing data

`npm run db:init` creates an empty schema without downloads. `npm run db:import`
downloads pinned, openly licensed datasets and performs **all** database inserts:

| Source | Imported information |
| --- | --- |
| KANJIDIC2 via jmdict-simplified | 13,108 characters; multilingual meanings; on/kun/name readings; code points; radicals; strokes; grades; frequency; variants; dictionary/query references |
| JMdict English via jmdict-simplified | 218,930 entries, all spellings/readings and their restrictions, senses, parts of speech, usage notes, cross-references |
| OpenJLPT | 7,811 N5–N1 vocabulary study records, romanization, examples, and estimated modern kanji levels |
| KanjiVG | 6,670 locally stored stroke-order SVGs, where available |

Counts describe the currently pinned snapshots. See `backend/scripts/sources.js`
for revisions. To update, change the pins there, rerun the importer, and redeploy.
Dictionary downloads are cached in `backend/.cache/`. Import/build scripts need
network access, as does the optional runtime sentence fallback. Each downloaded
dictionary file's URL, SHA-256, and size are recorded in SQLite metadata.
The importer is repeatable: it builds a new database, checks constraints and integrity,
and atomically replaces the live file. Failure leaves the previous database untouched.
An exclusive import lock prevents concurrent writers. If a process is forcibly killed,
remove only its stale `backend/data/nihon.sqlite.import-lock` after confirming no import
is running. Restart a running backend after replacing its database.

Production reads the uploaded `backend/data/nihon.sqlite` snapshot from a Turso
libSQL database using `@libsql/client/web`. No additional schema or data migration
is needed for an already uploaded snapshot. Practice-kanji eligibility uses the
same JavaScript predicate as local SQLite, without a remote custom SQL function
or derived table. Local import/seed commands still update only the local file;
upload a new complete snapshot to Turso when publishing a rebuilt dictionary,
or use the additive enrichment and delta-sync workflow below.

### Additive vocabulary and sentence enrichment

Back up the local database before a large enrichment run. These commands append
to the existing database and preserve numeric word IDs:

```sh
npm run db:enrich -- --api-limit 100
npm run db:discover-words
npm run db:generate-examples -- --model llama3.2:latest --minutes 10 --limit 1000
npm run db:review-examples -- --limit 20
npm run db:enrich -- --report
```

`db:enrich` obtains the latest English JMdict-with-examples release, inserts only
previously unknown JMdict IDs, and imports the attributed Japanese/English
Tatoeba pairs distributed by ManyThings. Source URLs and SHA-256 checksums are
retained. Bulk files are cached under `backend/.cache/enrichment`; remove the
specific cached download to refresh a mutable source URL. Corpus processing
checkpoints every 500 pairs and resumes safely; lexical matching uses Kuromoji
base forms and readings, not arbitrary substring matches. Ambiguous dictionary
homographs are not automatically linked. Upstream sentence revisions receive
versioned IDs rather than overwriting previously imported text.

The API pass is rate-limited to one request at a time with a delay, searches up
to `--api-limit` previously unqueried words (100 by default), and records progress.
Use `--skip-bulk` to run only this pass, or `--api-limit 0` for bulk-only imports.
Provider errors stop the run explicitly; committed batches remain available.
`db:discover-words` examines a bounded sample of Wikinews articles and Wikibooks
Japanese vocabulary pages. Unrecognized lexical candidates and their page URLs
are kept in `enrichment_candidates` for dictionary validation, **not** published
as invented definitions or copied news sentences.

The coverage target is **three distinct Japanese sentences per word** in
`sentences`/`word_sentences`. The report measures that normalized corpus; legacy
OpenJLPT examples stored in `vocabulary.examples` remain available separately.
Rare and obsolete entries may still lack authentic examples. Local generation
requires an already running Ollama at `127.0.0.1:11434` and an installed model.
It prioritizes JLPT/common words, saves progress per word/model, and stops at
the first of the word or time limits (finishing the current request).
Re-run to continue; `--retry-failed` also retries incomplete previous attempts.
The generation prompt explicitly pairs the Japanese base word and reading with
its first English dictionary gloss, requiring both sentences to preserve that
single sense. The chosen pair is retained with each draft for review. This reduces
ambiguity but does not guarantee a correct translation.
Generation is structurally checked, **not linguistically verified**. All output
is quarantined in `enrichment_generated`, excluded from coverage, learning screens
and Turso sync. Review both Japanese usage and English translation, then explicitly
run `npm run db:review-examples -- --approve ID` or `--reject ID` (repeat the flag
for multiple IDs). Only approved examples enter the published corpus and sync journal.
Generation may
leave gaps rather than accepting malformed output, and a small model may be
unsuitable for rare Japanese vocabulary. Model name/digest and generation date
are retained. The API and UI label approved examples **AI-generated / reviewed**
and do not link them to Tatoeba or claim a Tatoeba license.

To migrate additions to the already-uploaded Turso snapshot:

```sh
# Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in backend/.env or the environment.
npm run db:sync-turso
npm run db:sync-turso -- --apply
```

The default is a local pending-change report; only `--apply` contacts and writes
to Turso. Use a write-capable migration token, separate from the Worker's
read-only token. Inserts are journaled transactionally in SQLite and sent in
100-row transactions with batched validation. Existing identical rows are
replay-safe; conflicting rows or mismatched word/kanji identities abort and roll
back the batch. Successful batches checkpoint per destination URL, so retrying
after interruption does not replace existing data. The remote database must be
the original local snapshot with the same IDs; this is not a generic merger for
unrelated dictionaries. Discovery candidates, quarantined generations, local
progress and generation attempt records are not published. Core dictionary tag
descriptions are merged.

Keep the local database and its `enrichment_*` tables: they are the durable
migration journal. `db:import` replaces the whole database and would discard
enrichment and sync progress; do not rebuild it after enrichment without a
backup and an explicit full-snapshot replacement plan. Enrichment snapshots,
download caches and generated database files remain gitignored.

### Spanish and Portuguese study-content translations

`content_translations` stores Spanish (`es`) and Portuguese (`pt`) versions of
kanji meanings, JMdict word senses (`${jmdict_id}:${sense index}`) and example
sentences. English source tables are not changed. Each row records whether it is
`human` or `machine`, its source, license, attribution and a hash of the English
source text, so edited source text makes the translation stale instead of silently
wrong. Machine output never replaces a current human translation.

```sh
npm run db:translations -- coverage
npm run db:translations -- import-human
npm run db:translations -- export --lang es --kind sense --out translations/es --chunk-size 500
npm run db:translations -- apply --source "provider/model" translations/es/*.results.jsonl
npm run db:translations -- translate --lang pt --kind sense --limit 1000 --concurrency 4
npm run db:translations -- export-review --lang es --kind sense --out review/es-sense.jsonl --limit 100
npm run db:translations -- apply-review --reviewer "Reviewer name" review/es-sense.checked.jsonl
npm run db:translations -- sync-turso             # local preview only
npm run db:translations -- sync-turso --apply     # publish validated local translations
npm run db:translations -- audit-turso            # read-only comparison; requires URL and a read-capable token
npm run db:translations -- audit-turso --out /path/to/audit.json  # save every differing key
npm run db:translations -- backup-turso --out /path/to/production-translations.sqlite
npm run db:translations -- plan-turso --backup /path/to/production-translations.sqlite --out /path/to/repair-plan.json
```

`audit-turso` compares full translation rows from consistent local and remote read
transactions, without changing either database. Set `TURSO_DATABASE_URL` and a
read-capable `TURSO_AUTH_TOKEN` in `backend/.env` or the environment. It reports exact
matches, different contents, local-only and remote-only rows, and remote-human versus
local-machine conflicts, with sample keys; differences give a nonzero exit status.
Missing remote tables or access errors fail the audit rather than implying a match.
Use `--out` to save all differing keys (never translation values); it refuses to
overwrite an existing report. Pagination uses the primary key to avoid repeatedly
scanning the table, but the audit still reads the remote translations and consumes
Turso quota. The audit does not assess linguistic quality.

`backup-turso` makes an atomic, no-overwrite, owner-only SQLite snapshot of the
remote `content_translations` table in one read-only transaction. It validates the
backup and compares its rows with the local table in the same pass. Protect the file
like a database backup. This reads each remote row once and consumes quota.
`plan-turso` validates the snapshot checksum and writes a no-overwrite plan without
translation text. It categorizes machine additions/updates, human updates and
conflicts, protected remote human rows, and remote-only rows. The plan is not an
approval to apply changes. Machine translations remain unapproved until reviewed.

`export-review` writes a bounded JSONL queue containing each machine translation,
its Japanese context, English source, provenance, and source/value hashes. A
reviewer checks the translated meaning against both Japanese and English, then adds
`"decision": "approved"`, `"rejected"` or `"uncertain"` and an optional `note` to
each row. `apply-review` requires a reviewer name and rejects duplicate, modified,
or stale rows; decisions are bound to both source and translation hashes. Use
`--review-type ai` to record an AI assessment separately from a human decision.
AI and human review decisions remain visible, but they do not gate owner-controlled
publishing. Editing a translation invalidates its review decision. Current human
and machine rows can be published; no translation is auto-approved by a model or
by passing structural checks.

Example review loop:

```sh
npm run db:translations -- export-review --lang es --kind sense --out reviews/es-sense-001.jsonl --limit 100
# Review each row's Japanese context, English source, and translation; add a decision and optional note.
npm run db:translations -- apply-review --reviewer "Reviewer name" reviews/es-sense-001.checked.jsonl
# AI assessments are recorded separately and do not block owner-controlled sync.
npm run db:translations -- apply-review --review-type ai --reviewer "AI model name" reviews/es-sense-001.assessed.jsonl
npm run db:translations -- coverage
```

Human approval remains useful when someone able to read Japanese and the target
language is available. AI assessment can help find likely errors, but cannot
establish full linguistic correctness. Review is optional for owner-controlled
publication and can be added later from user reports or by future reviewers.

**Translation sync writes are owner-controlled.** `sync-turso` previews publishable
local changes and `sync-turso --apply` publishes them to Turso with a write-capable
token. Machine translations no longer require human pre-approval, but they remain
machine-generated in provenance and stale source revisions are excluded. Remote
human translations are never overwritten; user-reported corrections can be applied
through the normal review workflow later.

The local deletion journal records the full deleted row, retains history for each
destination, and skips deletion if that key was reinserted locally. A remote
machine row is deleted only if it matches a recorded prior row; changed or human
remote rows cause a conflict rather than being deleted. Remote human rows are also
protected from upserts. Old deletion records without row contents block the sync
until manually reviewed. Deletions made before journaling cannot be inferred, and
remote-only rows are not pruned automatically. A sync holds a local write lock until
it finishes; remote batches already committed before a failure are retried.

To exercise the sync on Turso, create a **dedicated empty staging database** and
set `TURSO_STAGING_DATABASE_URL` and `TURSO_STAGING_AUTH_TOKEN` in `backend/.env`,
alongside the production `TURSO_DATABASE_URL`. Run
`npm run test:translations:staging`: it rejects the production URL and databases
containing unrelated tables, uses two test rows and removes them afterwards. This
uses Turso quota. It tests a small fixture, not a production backup or full-scale
repair. `db:sync-turso` is a separate enrichment command and does not include
translations.

`import-human` copies KANJIDIC2 meanings and direct Japanese→Spanish/Portuguese
Tatoeba translations (lowest translation ID, translator credited); downloads are
cached in `backend/.cache`. `export` writes pending items in study priority order
(JLPT, then common words) as JSONL with the English source and context. A provider
returns the same rows with a `value` array: one string per sentence, or glosses for
kanji and senses. `apply` validates every row before writing anything and skips rows
whose English source changed after export. JMdict's Spanish glosses are not imported
because they are not aligned with English senses and carry separate rights.

The API attaches current translations to kanji details, word senses and examples
(`translations_by_language`); stale kanji and sense rows are skipped. Human
Tatoeba sentence translations are selected through direct Japanese-to-target
language links; machine sentence translations are generated from the English
source. Sentence items include Tatoeba examples that exist only in word records
(`tatoeba:<id>`), not just the `sentences` table.

`translate` is the free local path: it sends one item per request to Ollama
(default `translategemma:4b`; `ollama pull translategemma:4b` first), commits each
result, and can be stopped and rerun at any time. Gloss lists are translated together
for context and fall back to one gloss per request when the list comes back misaligned.
Ollama handles one request at a time unless the server runs with
`OLLAMA_NUM_PARALLEL=4`; on an Apple M5 that raised throughput from about 1.05 to
1.6 items/s, and 8 slots were no faster. Low Power Mode makes it much slower.

Both `translate` and `apply` deduplicate glosses and leave suspect output pending
instead of storing it: tokenizer artifacts, unbalanced brackets, stray separators,
repetition loops, glosses reduced to a parenthetical, untranslated English, and
sentences with implausible length or a dropped sentence. Offline Spanish sentence
translation with Argos Translate (`backend/scripts/translate-argos.py`) is fast
(about 70 sentences/s on CPU) but is not used for glosses, which lose meaning
without context, or for Portuguese, whose model writes European Portuguese.

### Filling missing JLPT levels

```sh
# Preview published-list matches only; no database changes.
npm run db:enrich-jlpt
# Print the complete JSON plan (no filename required).
npm run db:enrich-jlpt -- --report
# Include explicitly labeled, low-confidence estimates and save an auditable plan.
npm run db:enrich-jlpt -- --estimates --report /tmp/nihon-jlpt-plan.json
# After reviewing the report and backing up the database:
npm run db:enrich-jlpt -- --estimates --offline --apply
# Preview the pending changes for the configured Turso destination.
npm run db:sync-jlpt
# Explicitly authorize remote writes and, separately, estimated assignments.
npm run db:sync-jlpt -- --apply --allow-estimates
```

Both scripts accept `--db PATH` and default to dry-run. `--report` alone (or
`--report -`) prints the full JSON plan to stdout, with status messages on stderr.
Use `npm run --silent db:enrich-jlpt -- --report > plan.json` for JSON redirection
without npm's command banner. `--report FILE` saves to a new file and never
overwrites it. Enrichment uses immutable OpenJLPT, open-anki-jlpt-decks and
Kezuru (Wikibooks-based N4/N5 vocabulary) snapshots, with URL, commit, SHA-256 and license recorded for
each published assignment. `--offline` requires cached snapshots. Full commit
overrides are available via `--openjlpt-revision` and `--anki-revision`.
OpenJLPT and open-anki largely share Jonathan Waller's data: agreement is **not independent
corroboration**. Kezuru supplies an additional Wikibooks-derived study list, not
official certification or proof of independent agreement. Only its spelling,
reading and level are imported, not definitions or example sentences.
No complete official modern JLPT vocabulary/kanji list exists. After updating
sources, run once without `--offline` to cache the new pinned snapshots.

Word matches must have an unambiguous dictionary identity and an exact permitted
spelling/reading and sense (hiragana/katakana readings are equivalent). Existing
non-null ratings in either vocabulary table or the kanji table are preserved.
Conflicting source levels are reported and skipped, not resolved by guessing.
New word levels go into application-facing `vocabulary`; existing null
`vocabulary_words` levels are updated too. Kanji updates include `jlpt_source`.

Optional **heuristic v1** estimates use old JLPT, school grade or Mainichi rank
(at most 2,500) for kanji; common canonical JMdict word forms use their hardest
known constituent kanji, never easier than N3. Common kana-only words are
tentatively N3. These signals do **not** establish lexical proficiency: estimates
have `method=estimate`, `confidence=low`, a rationale and dictionary provenance.
Unsupported rare entries remain unrated rather than being assigned N1.
These are data/report labels, not a new proficiency-certification UI.

`jlpt_assignments` retains provenance; `jlpt_changes` journals only these changes.
The separate JLPT sync remaps word IDs using stable JMdict identities, validates
permitted forms, refuses conflicting remote ratings, and transacts in batches
of 25 with a destination-specific `jlpt_sync` checkpoint. Replaying a committed
batch after a lost checkpoint is safe. Run dictionary enrichment sync first if
the target lacks required words. Dry-run never contacts Turso; apply needs
`TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` from `backend/.env` or the environment.
Preserve the local journal and back it up: a full `db:import` discards it.

## Deploy

### Cloudflare dependency installation

The root `package.json` overrides Sharp to `0.35.5` and Miniflare's Undici
to `7.30.1` to avoid vulnerable transitive versions in the speech and local
Worker tooling dependencies. Keep these overrides until upstream dependency
ranges include the patched versions. After dependency updates, run `npm audit`,
`npm run test:contact`, and `npm run build` to check security and compatibility.

Use Node.js 24 for both Pages and Workers builds. The root `.node-version`
selects major version 24; if the Cloudflare dashboard sets `NODE_VERSION`,
set it to `24` as well so it does not override the repository with Node 22.

The browser speech dependency `kokoro-js-jp` pulls in
`@huggingface/transformers` and `onnxruntime-node`. On Linux, ONNX Runtime's
install script otherwise attempts to download native CUDA binaries, even
though our browser speech runs with ONNX Web and Cloudflare does not use CUDA.
The root `.npmrc` sets `onnxruntime-node-install-cuda=skip` so this optional
GPU download does not break Cloudflare's automatic `npm ci`.
CPU binaries and browser WebAssembly support are unaffected; other package
installation scripts still run.

For an immediate dashboard-only fix, set
`ONNXRUNTIME_NODE_INSTALL_CUDA=skip` in **both** the Pages and Worker build
environments (production and preview as applicable), then retry the builds.
This must be a **build environment** variable, not a Worker runtime variable
or a prefix on `npm run build`: Cloudflare installs dependencies before that
command runs. The environment variable also works with npm versions that no
longer forward custom `.npmrc` settings to lifecycle scripts.

When deploying the frontend separately to Pages, the root `wrangler.jsonc`
is the **Worker** configuration. A Pages warning about its missing
`pages_build_output_dir` is not the ONNX installation failure. Keep Pages'
dashboard build command/output settings (`npm run build`, `frontend/dist`);
do not turn the Worker configuration into a Pages configuration to suppress
that warning.

The production frontend is the `nihongotoolkit` Pages project (without a
hyphen). In its dashboard under **Settings > Build > Build watch paths**, include
`*` and leave exclusions empty so every push to `main` can trigger a production
build, including changes to shared code and build configuration. Production
branch deployments must also remain enabled. The separate `nihongo-toolkit`
Pages project is not the canonical frontend.

### JSON versus a database on Workers Free

Assessment (2026-11-07): keep Turso for dictionary search and relational data;
consider static JSON only for bounded, read-only practice pools. No storage
migration has been made.

The production API uses `backend/src/turso.js`, not a SQLite file loaded into a
Worker. D1 is separate and stores mutable page-view counters. The local dictionary
snapshot measured 377.4 MiB, including SQL indexes; this is not a measurement of
JSON export size or parsed JavaScript heap usage.

Cloudflare currently documents 10 ms CPU per Free HTTP invocation, 128 MB per
isolate, 100,000 Worker requests per day, 20,000 static asset files per version,
and 25 MiB per asset. Network waiting does not count as CPU, while JSON parsing,
filtering and sorting do. A warm isolate cache is opportunistic, not persistent
storage. Loading or scanning the whole dictionary would introduce cold-start,
memory and CPU risks, even if a compressed download looked small.

Sharded JSON is technically possible, but preserving current behavior needs
build-time indexes for spelling/reading, word forms, kanji compounds, sentence
relationships, JLPT/category filtering and Shiritori continuations. Otherwise
each lookup scans many files. Per-word files also risk the asset-count limit.
Publishing changes requires rebuilding consistent, versioned data and indexes;
source attribution and sentence review/provenance must remain intact. Browser-side
search moves these costs to users' devices rather than eliminating them.

A conservative pilot would export one JLPT practice pool into versioned shards,
serve it directly as static assets, retain the API as fallback, and compare cold
and warm latency, bytes downloaded, parsed memory and Worker CPU against Turso.
Keep sentence lookup on demand. Do not convert counters or enrichment bookkeeping
to immutable files. The current Worker handles only `/api/` paths and returns 404
elsewhere with `run_worker_first: true`; static hosting/routing must be reviewed
before relying on Worker-hosted JSON instead of the separately hosted frontend.

D1 is an alternative SQL backend, not a prerequisite for this pilot. Its Free
per-database limit is 500 MB, so the current snapshot leaves limited room for
growth. Query compatibility, read/write quotas and index sizes need measurement
before a migration; no claim of lower production cost or latency is made here.

Sources: [Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
and [D1 limits](https://developers.cloudflare.com/d1/platform/limits/).
Recheck plan limits before deployment.

### Optional daily page views (D1)

Page views are **off by default**. Only the exact string
`process.env.TRACK_VISITS === "true"` enables browser reporting at build time;
the Worker also requires the exact `"true"` in its `TRACK_VISITS` environment
binding (or Node-compatible `process.env`). Values such as `TRUE`, `1`, and boolean
`true` do not enable it. Disabled reporting requires no D1 binding; reading
previously collected counts still requires the binding.

This counter uses **Cloudflare D1, not Turso**. It counts each document load,
including reloads, once per canonical page and UTC day—not unique people.
Legacy redirects count only the destination; queries and fragments are excluded.
No cookies, user IDs, IP addresses or referrers are stored. A non-blocking,
no-retry browser POST schedules an atomic SQL upsert with `ctx.waitUntil`.
The primary key is `(date, page)`; `date` is `YYYY-MM-DD` without a time.
`updated_at` is a separate UTC audit timestamp. Blocked/failed requests can
undercount, and this public aggregate endpoint is not bot-proof analytics.

Read daily totals with `GET /api/page-views?date=2026-11-06` and an
`Authorization: Bearer <PAGE_VIEWS_ADMIN_TOKEN>` header (configure
`PAGE_VIEWS_ADMIN_TOKEN` via `npx wrangler secret put PAGE_VIEWS_ADMIN_TOKEN`).
Omitting `date` defaults to the current UTC day. The response contains only
pages with recorded views, ordered by page:

```json
{
  "date": "2026-11-06",
  "pages": [{ "page": "/", "views": 10 }, { "page": "/fumitoki.html", "views": 30 }],
  "total": 40
}
```

Days without records return `"pages": []` and `"total": 0`. Invalid dates or
repeated `date` parameters return 400; unavailable storage returns 503.
GET does not increment counts and remains available when `TRACK_VISITS` is off.
Like reporting, reads use the configured origin allowlist; there is no
authentication on these aggregate statistics.

To opt in (these commands provision/change Cloudflare resources; run them yourself):

1. The current `wrangler.jsonc` already binds `PAGE_VIEWS_DB` to
   `nihongo_toolkit_view_stg`. Keep this for staging if it is your intended
   database. To create a separate production database, run
   `npx wrangler d1 create nihongo-page-views`.
2. For a new database, replace `database_name` and `database_id` in
   `d1_databases` with the returned values. Retain binding `PAGE_VIEWS_DB` and
   `migrations_dir: "backend/migrations/page-views"`. Do not share staging and
   production aggregates unintentionally.
3. Apply the schema:
   `npx wrangler d1 migrations apply PAGE_VIEWS_DB --local` for local development,
   or `npx wrangler d1 migrations apply PAGE_VIEWS_DB --remote` for the configured
   cloud database. With the current file, `--remote` targets the staging database.
4. Set `"TRACK_VISITS": "true"` in the Worker's `vars`. Leave previews disabled
   unless they have their own D1 binding/migrations. Keep `ALLOWED_ORIGINS` set
   to the exact frontend origin.
5. Set `TRACK_VISITS=true` in the **frontend build environment** as well (for
   example `TRACK_VISITS=true npm run build`), retaining `VITE_API_BASE_URL`
   pointing to the Worker. Rebuild/publish the frontend and deploy the Worker
   through your normal release process. Changing Worker vars alone does not
   change an already-built frontend.

To disable, set the Worker flag to `"false"` immediately and rebuild the
frontend without `TRACK_VISITS=true`. No database deletion is needed.
Local D1 reporting uses `wrangler dev` and its local binding, not the Node
`dev:backend` server. The browser must target that Worker's local origin.

### Loading feedback and Fumitoki totals

Backend-driven game/search buttons show an in-button spinner and a themed,
accessible loading panel. Triggers remain disabled through the request and
for 500 ms after its result/error, preserving cancellation and game-state rules.
Purely local kana/conjugation practice does not simulate network loading.

Fumitoki shows distinct dictionary-word and source-kanji totals with circle
percentages for N5–N1 and Unrated. Repeated dictionary IDs count once; unmatched
words use their base form. Particles are included; punctuation/spacing are not
words. Multiple JLPT word labels use the easiest listed level. Displayed tenths
sum to 100% for nonempty totals; empty totals show 0%. Grammar distribution is
deferred: the existing morphological data cannot reliably identify JLPT grammar
patterns.

Run `npm run test:page-views` for unit and local Miniflare/D1 tests, and
`npm run test:loading` for network-isolated browser loading, Fumitoki and page-view
checks. Neither requires cloud credentials or contacts hosted Turso.

### Dictionary/API deployment

The static kanji catalogue is separate from the interactive atlas. The frontend
build publishes `/kanji/` and one complete HTML page per standalone kanji under
`frontend/dist/kanji/`. These pages do not call the API. The build uses the
tracked [catalogue snapshot](frontend/kanji/catalogue.jsonl), not a live database.
After importing a new dictionary, refresh it with `npm run build:kanji-data`
(or `npm run build:kanji-data -- path/to/database.sqlite`) and include the updated
snapshot in the same change. The export only reads the database. The site sitemap
includes the catalogue when `VITE_SITE_URL` is set. Characters with ambiguous
Unicode filenames use their codepoint in the URL (for example, `/kanji/u-f91d`).
The catalogue defaults to grouping by JLPT study estimate (N5 to N1), with
stroke count and dictionary radical as alternatives. It can be searched by
character, reading, or meaning. The snapshot records
standalone kanji, kanji also used as radicals, and component-only forms
separately. Component-only forms (such as 氵) remain available as dictionary
data but do not get catalogue pages or sitemap entries.
The **Explore in Kanji Atlas** link on a kanji page opens the atlas and looks up
that character automatically.
If an entry lacks an English meaning or any Japanese reading, visitors can open
a prefilled **Data Inconsistency** report. Suggestions should include a source
or example of Japanese usage and are reviewed before any dictionary update.
The displayed radical is the dictionary's indexing form; it may differ in
shape from the component inside the character.

The shareable `/kanji-of-the-day` page is under **Reference** and includes a
**Copy embed code** button. Its public iframe at `/embed/kanji-of-the-day` works
on the `pages.dev` domain as well as a custom domain. Both rotate through common
kanji from the bundled snapshot at midnight UTC. The rotation only includes
entries with a non-blank Japanese on/kun reading and English meaning. The
iframe has no analytics,
cookies, sign-in or dictionary API calls, and is omitted from the sitemap.
Set `VITE_SITE_URL` to the canonical deployment origin so copied snippets use
the public domain. If that domain changes, keep the old embed URL working for
sites that already use it.

The production Worker serves **only `/api/*`**, backed by Turso. Host the frontend
separately, for example on Cloudflare Pages: build it with `npm run build`, set
`VITE_API_BASE_URL` to the Worker's HTTPS origin, and publish `frontend/dist`.
Set this variable in the Pages build environment for both production and any
previews that need the API; an empty or missing value fails the Pages build
instead of sending requests to the Pages site. Rebuild and redeploy Pages after
changing it. For an already deployed site returning HTML 404s from `/api/*`,
configure the Worker origin and redeploy the frontend.
Set `ALLOWED_ORIGINS` in `wrangler.jsonc` to the exact frontend origin. The Worker
still needs its static asset binding for internal tokenizer data; `run_worker_first`
must remain `true` to prevent public access to assets.

1. Install Node 24 and run `npm ci`. Import/seed SQLite locally if needed.
2. Run `npx wrangler login`. Use the Turso libSQL database containing your uploaded
   SQLite snapshot and obtain its database URL and an authentication token
   (prefer a read-only token).
3. Configure the Worker secrets with `npx wrangler secret put TURSO_DATABASE_URL`
   and `npx wrangler secret put TURSO_AUTH_TOKEN`. Enter the `libsql://...` database
   URL and token respectively. Never put tokens in frontend variables or source.
   Configure both secrets separately for any staging/preview deployment.
4. Run `npm run test:cloudflare` and `npm run check:cloudflare`.
5. Run `npm run deploy:cloudflare`. Wrangler prints your HTTPS `workers.dev` URL.
   Open `/api/health` there and confirm `ready: true`, then try the practice,
   dictionary, analysis and shiritori pages on the frontend.
6. Optionally set `VITE_SITE_URL` to the frontend URL when building the frontend.

**Cost and limits:** Workers Paid (currently starting at $5/month, plus usage
overages) is the supported plan for the complete app. Workers Free allows only
10 ms CPU per invocation; loading/tokenizing with the complete Japanese dictionary
cannot reliably fit that budget. Wide substring searches and random samples
still scan data and consume Turso read quota; check your database plan separately.
See [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/)
and [Turso pricing](https://turso.tech/pricing) before provisioning.

**Runtime parity:** both backends share an asynchronous handler and parameterized
queries. Turso batches concurrent enrichment in read transactions, deduplicates request-local lookups and
fetches vocabulary metadata in bounded sets; it never replays synchronous code or
loads the entire SQL database into an isolate. JSON list parameters keep
parameter counts bounded and substring searches use literal string matching.
Dictionary search, kanji candidate lookups, and Shiritori use indexed
spellings/readings (`word_forms`, `kanji_readings`, `vocabulary_romaji`),
external-content FTS5 tables (`words_meanings_fts`, `kanji_meanings_fts`), and a
partial covering index (`words_common_expand`) for fast randomized common-word
sampling. Before deploying this version against
an existing database, run `npm run db:index-words` locally and
`npm run db:index-words -- --turso` with a **write-capable migration token** in
`backend/.env`. The latter changes the configured Turso database; use staging
credentials for staging. The migration is repeatable and backfills existing
rows; triggers keep the indexes current for subsequent imports and enrichment.
New local databases create these indexes automatically. Run the remote migration
before deploying the Worker, which requires the new table.
Gameplay validation sends `examples=0` to avoid waiting for sentence queries;
the word notebook still loads examples separately. Other API callers retain
examples by default.

**Startup performance:** Yomi, Imi and Kanji Kuizu request
`/api/kanji/batch?projection=practice`, which returns readings, meanings and
set-based compound examples, without eager stroke/component/sentence hydration.
Goi and Pazuru use `/api/words/batch?projection=practice` (up to 200 items),
retaining vocabulary examples and lexical notes while loading additional
sentences and kanji notebook details on demand. Pazuru starts with one expanded
pool request. Kanji Kuizu uses a practice batch for each session.
The default batch and detail responses
remain fully enriched for other callers.

Typed conjugator candidates use the existing version-1 `word_forms` index.
Dictionary/deinflection and sentence-analysis exact candidates, JLPT metadata,
and sentence enrichment use set-based reads; broad dictionary substring search
still runs when needed to preserve discovery and ranking. Bulk sentence reads
preserve provenance, review filtering and ordering while bounding returned
examples. `/api/analyze` exposes tokenizer, dictionary, enrichment and translation
phases in `Server-Timing`.

Kanji list counts cache up to 128 filter combinations per isolate for one minute,
coalescing concurrent loads and evicting failures. Random selections are never
cached; remote practice eligibility remains paged rather than loading every
kanji at cold start. Counts can take one minute to reflect imports.
This is not a whole-database cache:
the local November 2026 snapshot alone is 395,710,464 bytes (219,010 words), before
JS objects, sentences or tokenizer memory. It is not a measurement of production.

These startup improvements require deploying **both frontend and Worker**.
They require no additional migration if `metadata.word_forms_version = '1'`;
otherwise apply the existing index migration above before deploying. Local tests
use SQLite and a local libSQL protocol fixture, not hosted Turso. These changes
reduce queries and transfer but do not guarantee the Workers Free CPU budget;
substring discovery and tokenizer cold starts remain relevant costs.

Shiritori reads bounded pages; unusually broad selections that exhaust its search
budget surface a retryable error, not an incorrect rejection.
Workers use the same Kuromoji tokenizer and complete IPADIC dictionary as Node.
The build strips unused binary padding, uses compact typed lookup maps and serves
compressed dictionary assets with the upstream licenses. Loading is lazy,
shared and retryable; there is no fallback that silently drops morphological analysis.

To preview the API on your own computer, create a gitignored `.dev.vars` at the
repository root containing `TURSO_DATABASE_URL=libsql://...` and
`TURSO_AUTH_TOKEN=...`, then run `npm run dev:cloudflare`. This connects to the
configured remote Turso database; use a staging database/token for previews.
`npm run dev` continues to use the local SQLite file without Turso credentials.
Missing Worker database configuration returns HTTP 503 rather than silently
falling back to local data. The Worker returns
404 for frontend paths even locally; use Vite to serve the frontend.
`DEPLOYMENT.md` is an intentionally gitignored, step-by-step operator guide in this
workspace; these public instructions are sufficient for fresh clones.

## Checks

```sh
npm test
npm run test:cloudflare
npm run check:cloudflare
```

The first command runs the existing Node/SQLite and frontend unit tests.
The Cloudflare integration suite builds all pages and dictionary assets, runs the
real workerd/Miniflare runtime and Turso web client against a local libSQL HTTP
protocol fixture backed by SQLite. It exercises API families and tokenizer parity,
100-item enriched batches, exclusions, and practice eligibility without extra tables.
Unit tests also cover real libSQL batches, request-local deduplication and errors.
These checks do not contact your hosted Turso database; verify `/api/health` after
configuring secrets and deploying.
The last command builds and performs a Worker dry-run; it does not deploy.
An imported local SQLite database is required by the dictionary regression tests.
Browser checks remain available through the `test:*` scripts in `package.json`.
`npm run test:language` checks language switching and preservation of study content.
`npm run test:examples` checks enrichment, quarantine/approval, safe delta replay,
and provenance rendering in a real browser.

## Schema and data caveats

- `kanjis`: character, `U+` Unicode notation and numeric code point; full reading arrays;
  multilingual meanings; stroke count and known miscounts; nullable modern `jlpt`
  (1–5, `NULL` means unrated), separate pre-2010 `jlpt_old`; grade; overlapping
  categories; frequency; radicals; nanori; variants; original reading/meaning groups
  and lookup references. Multi-value columns are validated JSON.
- `words`: one entry per stable JMdict ID. Kana-only words are retained too.
  All forms and sense restrictions are preserved, not flattened into invalid
  spelling/reading combinations.
- `kanji_words`: indexed many-to-many relation covering **every** written form,
  not only a headword. The current import creates 504,891 unique links.
- `vocabulary`: form-specific OpenJLPT practice records linked to `words`.
  A word's JLPT level must not be assigned to every alternate spelling/reading/sense.
  Eleven source records lack a matching JMdict ID; they are retained with a null
  relation and explicitly reported by the importer.
- `strokes`: original KanjiVG SVGs, with license notices intact.
- `metadata`: source provenance, revisions, import date, licenses, JMdict tag labels.

Categories are `Joyo`, `Jinmeiyo`, `Kyoiku`, and `Kokuji` (ASCII API spellings).
Kyōiku is a subset of Jōyō, not an exclusive category. Kokuji is recognized from
KANJIDIC2's explicit marker; absence is **unknown**, not false. These classifications
are not exhaustive etymology data. Modern JLPT levels are community estimates,
including OpenJLPT's explicitly identified supplementary estimates. Old JLPT levels
are never relabeled as modern N levels.

The original root `kanjidb.sqlite` is **untouched and unused**. Its provenance/license
was not supplied, so it is not merged into or bundled with the new backend.

## Seeding more vocabulary and example sentences

The dictionary import also seeds the Crossroads, Train, Karuta, Particle, and
Counter decks. To refresh only those decks, run `node backend/scripts/seed-study-decks.js`
from the repository root (`DATABASE_PATH` overrides the SQLite path). For Turso,
set `TURSO_DATABASE_URL` and a write-capable `TURSO_AUTH_TOKEN` in the environment
and run `node backend/scripts/seed-study-decks.js --turso` before deploying the
reader. Both commands atomically replace these five decks and are safe to repeat.

`npm run seed:vocab` (after `npm run db:import`) adds tables to the local SQLite
database without touching existing ones: `vocabulary_words` (word, reading, meaning,
JLPT level, parts of speech, tags, common flag, source, licence), `sentences`
(Japanese, English, source, licence, attribution), `word_sentences` (links to
`words.id`) and `seed_runs` (what was imported, checksum, counts).

```bash
npm run seed:vocab -- --dry-run                 # download, parse, report; write nothing
npm run seed:vocab -- --levels N5,N4 --limit 200
npm run seed:vocab -- --force                   # re-run steps already recorded
```

Downloads are cached in `backend/.cache/seed/` (gitignored, 1 s delay between
requests) and re-runs are idempotent (`INSERT OR IGNORE`, one transaction per step).
Sources: JLPT N5–N1 lists from
[open-anki-jlpt-decks](https://github.com/jamsinclair/open-anki-jlpt-decks)
(Jonathan Waller / tanos.co.uk, CC BY), matched to JMdict entries; common JMdict
words (EDRDG, CC BY-SA 4.0); and Tatoeba example sentences from
[jmdict-examples](https://github.com/scriptin/jmdict-simplified/releases)
(CC BY 2.0 FR, Tatoeba contributors). The generated database is not committed;
`db:import` rebuilds a fresh file, so re-run the seed afterwards.

## Batching and endpoints

Imi, Yomi, and Goi request 40 practice records at a time, keep per-filter queues, and
prefetch when 10 remain. Concurrent consumers share one request. Recent/queued IDs
are excluded on refill. Quiz advancement uses memory, not a request per question.
Buffered questions remain available during a refill failure; exhausted queues show
an error and support retry instead of substituting hardcoded data. Changing a Goi
level uses a separate queue; Random samples all available study levels.

Kanji batch/detail records include all Japanese on/kun/name readings, meanings,
stroke count, level, categories, and up to six example words with readings/meanings.
Imi and Yomi render these as labeled sections rather than repeating meanings.
The atlas also shows related compounds and example sentences. Japanese readings
are not truncated; missing on/kun readings are explicitly marked as unlisted.
For example, KANJIDIC2 lists only an on-reading for 複. We do not invent missing readings.

Unused `variants`, `dictionary_references`, `query_codes`, original multilingual
reading groups, and encoding metadata are no longer serialized in API responses.
They remain in SQLite for provenance. Dictionary word responses use `japanese`
and `senses` rather than duplicate `variants`/`meanings` representations, and include
local sentences linked by JMdict ID. This preserves examples for inflected words.
Goi displays real examples inside feedback, respecting its existing example-review
preference. Fumitoki and Kotoba retain dictionary results while sentence fallbacks load.

| GET endpoint | Response |
| --- | --- |
| `/api/health` | Readiness and table counts; 503 if not imported |
| `/api/kanji/batch?limit=40&mode=both` | `{ items: [...] }`; mode `meaning`, `reading`, or `both` |
| `/api/kanji/candidates?reading=...` | `{ items: [{ kanji }] }`; exact reading candidates, without answer-revealing meanings/readings |
| `/api/words/batch?level=N5&limit=40` | `{ items: [...] }` with readings, meanings, examples, and source IDs |
| `/api/kanji?level=5&q=day&limit=100&offset=0` | `{ items, total, nextOffset }` summaries |
| `/api/kanji/日` | Lean kanji record with Japanese readings, English `meanings`, available `es`/`pt` arrays in `meanings_by_language`, example words and local sentences |
| `/api/kanji/日/words?limit=20` | `{ items: [...] }` via the relation table |
| `/api/kanji/日/strokes` | Local KanjiVG SVG, or 404 when not present. The Atlas shows a loading caption without obscuring playback. |
| `/api/words?keyword=日本` | `{ data: [...] }` dictionary results; Japanese, kana, English, or exact study-list romaji |
| `/api/sentences?q=日本` | `{ data: [...] }` randomized local examples, or optional Tatoeba fallback |
| `/api/sentences?q=日本&random=1` | One random example from local and online pools; optional JSON `exclude` list skips displayed Japanese sentences; `warning` reports degraded online availability |
| `/api/analyze?text=日本語を読みます` | `{ tokens, translation, translationSource }`; up to 500 characters |

Batch sizes are capped at 100. Batch `level` accepts `1`–`5`, `N1`–`N5`, `all`,
or `unrated` (vocabulary study records are all rated). Repeated `exclude` parameters
accept at most 100 IDs. Word-search matching is literal, not regex/SQL. Database
queries are parameterized. All runtime database access is read-only.


See [DATA-LICENSES.md](DATA-LICENSES.md) and the frontend's Data sources page for
attribution and redistribution obligations.
