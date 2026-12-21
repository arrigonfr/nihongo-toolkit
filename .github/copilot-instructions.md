# NihongoToolkit repository instructions

These instructions apply throughout the repository. Follow the user's requested
scope and existing behavior. For page work, inspect a comparable current page,
its entry module, shared components, and relevant browser tests before coding.
Do not assume that copying a page automatically integrates all shared features.
Use the checklist below for new pages and for changes that affect existing page
integration; apply conditional items where relevant and explain material
exceptions instead of silently omitting them.

## Required workflow

- At the start of page work, read the current version of this file, identify
  the checklist items affected by the request, and inspect the corresponding
  shared implementation and tests. Implement those integrations as part of
  the task, not as optional follow-up work.
- When the user specifies a reusable page structure, layout, shared behavior,
  or verification requirement, update the relevant guidance in this file as
  part of the same task. Record the applicable scope and existing shared
  implementation; revise conflicting or outdated instructions. Do not turn
  a clearly one-off request into a repository-wide rule; clarify scope when
  it is genuinely ambiguous.
- Before finishing, check the applicable checklist items against the changes
  and their actual behavior. Report material exceptions or unverified items
  explicitly rather than assuming an integration is present.

## Project shape

- The frontend is a vanilla JavaScript, CSS, and Vite multi-page application in
  `frontend/`; each top-level tool has an HTML entry and a module in
  `frontend/src/`. The Node backend and Cloudflare Worker live in `backend/`.
  Shared UI and behavior belong in the existing shared modules, not in a
  parallel framework or page-specific copy.
- Vite proxies local `/api` requests to the Node backend on 127.0.0.1:3000.
  Cloudflare Pages builds require `VITE_API_BASE_URL` to be the deployed
  Worker's HTTPS origin; the Worker is hosted separately from Pages.
  The canonical `nihongotoolkit` Pages project watches `*` with no exclusions
  so pushes to `main` trigger frontend deployments regardless of changed paths.
- `README.md` documents the current user-visible behavior and development
  commands. Check the relevant section before changing a flow, and update it
  when behavior or setup changes.
- Keep `.github/copilot-instructions.md` aligned with relevant, durable changes
  to the project's architecture, shared integrations, conventions, or
  verification requirements. Update or remove outdated guidance when those
  change; avoid recording temporary task details or duplicating the README.
- Preserve existing URLs, local-storage keys, data, and intended behavior unless
  the task explicitly changes them. Handle migrations and legacy links when
  changes make them necessary.
- The seven tools in `frontend/editorial-tools.js` are included in normal builds
  and navigation. Their API-backed study content remains pending review, and
  Kanji Kaki's stroke-feedback tolerances remain uncalibrated; retain those
  disclosures unless their status is independently verified.

## New page integration checklist

1. **Entry and discovery:** Use an appropriate existing page as a starting
   point. Add the page to the relevant Practice, Reference, Games, or Support
   group in `frontend/index.html`, with its name, icon, description, and link
   using existing conventions. Check direct navigation, menu selection,
   dashboard, Back/Forward, and embedded navigation where applicable. Vite
   discovers top-level HTML entries; do not assume generated or nested pages
   follow the same path. Review `frontend/vite.config.js`,
   `frontend/src/routes.js`, and `frontend/page-availability.js` when adding
   routes or changing availability; preserve redirects for renamed pages.
2. **Metadata and deployment:** Add appropriate page title and description to
   the SEO configuration in `frontend/vite.config.js`. Verify the public
   extensionless URL, canonical metadata, sitemap/robots behavior, production
   build, and any disabled-page behavior relevant to the page. Do not duplicate
   navigation, analytics, or other markup that Vite already injects. Treat
   catalogue, embed, preview, and unavailable pages according to their existing
   special handling.
3. **Shared header and appearance:** Match the site's header, brand, navigation,
   support/contribution affordances, and layout using existing markup and
   shared modules. Study intros follow Eawase: bilingual label, two-line headline
   with an accented second line, and a short learner-facing description. Use
   `frontend/src/tool-intro.css` rather than per-page intro styling.
   For study tools, initialize `mountStudyControls` from
   `frontend/src/study-controls.js` after the expected page DOM exists; it
   integrates appearance, support, tool help, and applicable shared controls.
   For pages without study controls, use the appropriate existing
   `mountAppearance`/site-header pattern instead (`mountAppearance` also mounts
   the shared Google Drive progress-sync button and PayPal support in
   `.study-appearance`). The shared appearance menu contains both palette and
   light/dark controls. Keep the “Privacy settings” analytics consent control
   discreet and at the page footer, independently of sign-in; opening it must
   not change consent. Avoid mounting either module twice.
   Respect the shared palette and light/dark/system preference across pages and
   tabs; use existing CSS variables and components rather than hardcoded colors.
   Tools with dedicated mascot backgrounds use `data-mascot` and
   `frontend/src/mascot-background.css` with optimized images in
   `frontend/public/tool-mascots/`. Landscape artwork uses the shared aspect-ratio
   and positioning variables to keep its subject visible on desktop and mobile.
   Let the mascot show through primary
   workspace cards using the shared 70% surface treatment, retaining contextual
   palette colors and opaque input and feedback controls. Apply the shared
   treatment only to the matching page; the generated kanji catalogue index and
   Kanji of the Day set their mascots in `frontend/kanji/pages.js`, not their
   shared shell or the embedded widget. Keep Shiryō's mascot out of printed sheets.
4. **Study controls and content:** Include shared Furigana and Romaji controls
   in the sticky workspace reading bar, outside the site header, when meaningful;
   use the existing options to hide irrelevant controls. Keep the bar accessible
   during active sessions and long lessons.
   Pronunciation buttons are always available and play on request. Kana,
   Eawase, Kotoba Sagashi, Shiritori and Pazuru use live per-tool automatic
   audio controls, off by default; listening mode prompts for permission.
   Keep the visible play icon proportional to adjacent text while retaining
   a 44px touch target. Do not send mixed English explanations to a Japanese
   voice; Kōza suppresses audio for lesson sentences containing lowercase
   Latin text.
   Render Japanese and speech through the helpers in `study-controls.js` and
   shared sentence/example helpers where applicable. Reading controls and
   appearance apply live, including to already rendered content.
5. **Help and settings:** Register specific tool help in
   `frontend/src/tool-help.js`. Every tool's `#helpDialog` must open with its
   description visible. Put ordered instructions under a collapsed “How to use
   this tool” disclosure: cover setup, the main task, and a useful next step or
   recovery. Maintain them in `frontend/src/help-steps.js` in English, Spanish,
   and Portuguese. On every tool change, check the dialog against the actual flow.
   If controls, labels, modes, grading, availability or results change, update
   the affected steps, detailed help and translations **in the same change**.
   Open the dialog on the clean route and verify its instructions match what a
   learner can do in that edition (including restricted previews). Provide meaningful contextual descriptions
   for applicable setting names and mode choices. Use existing settings,
   `chips.js`, `choice-controls.js`, `jlpt-levels.js`, and
   `japanese-fonts.js` patterns when applicable. Group related settings;
   disable irrelevant dependent controls with an explanation using
   `setSettingAvailability`, without overwriting the user's saved choice.
   Restore valid preferences and synchronize their visual controls and
   dependencies before interaction. For logged-out users, shared controls and
   tool settings save locally via `frontend/src/guest-settings.js`; saved/missed
   study lists remain in memory and reset on reload/navigation. Guest settings
   remain separate from account settings. For logged-in users, settings (`frontend/src/settings-reset.js`),
   shared appearance/study controls, and per-tool saved/missed lists
   (`frontend/src/study-store.js`) save and sync automatically to Google Drive
   `appDataFolder` via `frontend/src/cloud-sync.js` without a Save button or
   backend user database; signing out clears the local `IndexedDB` cache. Keep
   API and SVG caches in `CacheStorage`. Do not persist drafts or active rounds
   as preferences or add a redundant Save button.
6. **Session behavior:** For games and practice pages, follow the shared
   setup/play/results flow in `frontend/src/session-view.js` when suitable:
   settings start expanded except the Eawase, Kotoba Sagashi, Shiritori, Kanji Kuizu and Katsuyō Renshū quick-start pilots,
   which start with customization collapsed. Pazuru also keeps its extra customization
   drawer collapsed on entry and when returning to setup. Starting hides setup; finishing or stopping shows
   results. Eawase, Kotoba Sagashi, Shiritori and Katsuyō Renshū offer replay with the same settings or a return to setup;
   elsewhere Practice again returns to setup without starting a session.
   The quick-start summaries show effective challenge limits: Eawase includes
   active timers, flips, mismatches and Marathon boards; Kotoba Sagashi includes
   timers, mistakes and Marathon rounds; Katsuyō Renshū identifies wrong or
   assisted answers that end a challenge; Shiritori shows its opponent, turn timer
   and effective assistance; Kanji Kuizu shows its question direction and applicable
   challenge limits. Preserve inactive saved limits when
   changing modes, and reject invalid settings before starting a new session.
   Results use the shared `.replay-actions` footer: a transparent, separated,
   right-aligned action row that stays within the results content.
   Keep the start action accessible in the settings footer where the existing
   flow calls for it. Snapshot session-specific settings at start; changes
   apply to the next session unless a control is explicitly live. Shared
   reading, game audio, and appearance controls remain live. Preserve relevant
   results, sidebars, timers, and review behavior for the page's actual flow.
7. **Language and accessibility:** Follow
   `frontend/src/interface-i18n.js`, `interface-messages.js`, and
   `content-language.js` for interface text, dynamic content, and labeled
   translation fallbacks. Preserve Japanese/study content when translating
   interface text. Language selection is feature-gated; do not enable it
   implicitly. Use semantic headings, labels, buttons, dialogs, keyboard
   operation, visible focus, appropriate `lang`, and accessible loading,
   status, and error messages. Setting-name help must work with keyboard,
   pointer, and touch without activating the underlying control.
8. **Responsive layout and input consistency:** Reuse `study-controls.css`,
   `settings-panel.css`, `select-controls.css`, `chips.css`, `ui-kit.css`, and
   existing page patterns instead of independently restyling shared controls.
   Keep a consistent visual standard for every input type (`<select>`,
   text/search/number `<input>`, checkboxes/radios, chips, and buttons) across
   all pages — matching `ui-kit.css` (`38px` control height, `10px` radius,
   `1px solid var(--line)`, `var(--card)` background, `13px`/`500` control text,
   `12.5px`/`650` plum labels, and the shared focus ring) even when controls
   live outside `<details>` or `.ui-panel`. Check usable layout at mobile and
   desktop widths, including narrow screens, long labels, dialogs, menus,
   keyboard focus, touch targets, and horizontal overflow. Check light and dark
   modes and more than one palette; preserve contrast and the shared header and
   button alignment.
   Kotoba Sagashi's quick setup places grid size beside JLPT levels on wide
   screens and stacks them on narrow screens. Eawase similarly places its content
   and vocabulary/kana groups side by side on wide screens and stacks them on narrow screens.
   The mobile native-select picker in `frontend/src/select-controls.css` limits
   its height on short viewports so it stays anchored and scrollable.
9. **Data and failure states:** Reuse the existing API, loading, example, and
   confirmation helpers where applicable. Provide meaningful empty, loading,
   unavailable, and retryable error states; prevent stale asynchronous results
   from replacing a newer state or an ended session. Do not fabricate
   dictionary entries, quiz questions, or sentence examples as fallbacks.
   Place general source credits and licenses below the workspace, outside
   settings; keep item-specific attribution with its example. Escape untrusted content when
   constructing HTML. External calls and storage failures must not appear
   successful when they fail.

Kōza lessons need a brief, story-free instructional wrap-up before key vocabulary,
separate from the existing story takeaway. Authored wrap-ups are keyed by lesson
slug in `frontend/src/lessons/wrap-ups.js` and must cover every published lesson.
Summarize the lesson's actual subject, including scripts and pronunciation where
appropriate, rather than deriving explanations mechanically from story prose.
Kōza lesson prose and callouts use `frontend/src/lessons/inline-format.js` to
render their authored inline emphasis and line-based lists as escaped, styled
HTML. Write actual lists on separate bullet or numbered lines, including
indented nested items; do not rely on literal Markdown markers appearing in the
reader or split narrative sentences heuristically.
Kōza's lesson hero, scene, and teaching-section illustrations are mapped in
`frontend/src/lessons/lesson-media.js`. Section images follow their mapped block;
keep instructional labels in accessible captions rather than in the artwork.
Each teaching section in the 12 Stage 1 · Zero lessons, 28 JLPT N5 lessons,
34 JLPT N4 lessons, 38 JLPT N3 lessons, 44 JLPT N2 lessons, and 54 JLPT N1
lessons (Lessons 157–210) has its own illustration mapped to the
opening block; keep the assets and lesson tests in sync. Illustrations must not be repeated across
lesson media; check for visually similar as well as identical files, and remove
assets only after confirming they have no remaining references.
Kōza quick-check choices are stacked vertically at all screen widths in
`frontend/src/koza.css`.
Kōza lesson blocks (hook, prose, scenes, examples, callouts, pitfalls,
takeaway) span the full reader width, matching the illustration banners and the
vocabulary/check sections; do not reintroduce `ch`-based width caps. Reader
paragraphs and authored list items are justified; table cells stay left-aligned.
Kōza pronunciation buttons play only on request.
Kōza's lesson-specific conjugation tables are selected by lesson and teaching
section in `frontend/src/lessons/conjugation-tables.js`; reuse the shared
conjugator and show only appropriate forms, with non-finite forms labeled as such.
Kōza's unnumbered curriculum entries group related lessons into separate
vocabulary/kanji study and quiz views. Groups and original kanji cues live in
`frontend/src/lessons/checkpoint-content.js`; `frontend/src/lessons/checkpoint.js`
reuses lesson vocabulary/checks and dictionary kanji data. Keep quiz completion
separate from lesson-completion records, preserve the original Lesson 14 pilot
completion, and keep active answers ephemeral. The lesson next button guides
readers into the study, quiz and applicable reading entries before the next
lesson, without blocking direct navigation or requiring quiz answers.
When revising checkpoint study material, feature each vocabulary item and kanji
only once across checkpoints and use the corresponding stage's sourced JLPT
study estimate; exclude unrated items. Level Zero focuses on kana. Supplement
lesson vocabulary with relevant level-matched material where necessary, without
an arbitrary three-kanji limit. The curated selections and pinned-dictionary
verification live in `scripts/build-koza-checkpoint-inventory.mjs`; regenerate
`frontend/src/lessons/checkpoint-inventory.json` and run the script with
`--check` after changing them. Supplemental English dictionary definitions
must remain labeled when the interface uses another language.
Kōza's reading-practice entries begin after lessons 10–12 and use two authored
Japanese dialogues per topic group, with independently revealed English
translations. Content and furigana markup live in
`frontend/src/lessons/reading-practice.js`; render through shared sentence and
audio controls, with an eye button beside each line's audio to toggle its
translation. Each passage should practice its group's lesson content. Earlier
vocabulary and kanji are appropriate in advanced readings; avoid advanced words
and kanji in earlier readings where practical, and provide discreet notes for
unavoidable advanced terms. Collapsed, localized reading notes and their sourced
word and character estimates live in `frontend/src/lessons/reading-notes.js`;
word and individual kanji levels can differ. Keep them aligned with the actual
passage and dictionary estimates. Prefer natural kanji spellings. Keep reveals
ephemeral and maintain separate navigation colors.

The homepage installation dialog and FAQ share the device-specific instructions
in `frontend/src/install-instructions.js`; keep them consistent and do not imply
that adding a shortcut enables offline use.

Translation sync writes are disabled pending a reviewed repair plan and preflight
protection for conflicting machine updates. Preserve remote human translations,
keep per-destination deletion history, report remote-only rows rather than pruning
them automatically, and compare full contents before planning production changes.
Machine translations require a current hash-bound human approval before they are
eligible for sync. Track AI assessments separately; they remain pending human
review and must never be treated as production approval.

## Verification before finishing

- Test the actual changed behavior, not just page rendering. For a new page,
  exercise direct entry and navigation; shared header and relevant controls;
  theme changes and persistence across reloads/pages; settings, dependencies
  and restoration; help; keyboard and mobile layout; and, where applicable,
  setup/start/stop/results/replay, live controls, loading and failures.
  Include relevant production-build and disabled-page checks.
- Add focused coverage to existing tests, and extend explicit page lists in
  shared browser tests where appropriate; a new page is not covered merely
  because an existing cross-page test passes.
- Choose the smallest relevant existing checks from `package.json`. Useful
  starting points include `npm run build`, `npm run test:e2e`,
  `npm run test:tool-fixes`, `npm run test:settings`,
  `npm run test:language`, `npm run test:cloud-sync`, and `npm run test:session-flow`; use the relevant
  tool-specific `test:*` command for page behavior. `npm test` runs Node unit
  tests; some database tests require an imported local SQLite database. Browser
  checks use Playwright. Run additional backend/Cloudflare checks when those
  paths change.
- Report checks actually run and any blocked verification. Do not claim an
  untested page or unsupported feature is complete.
- Track servers and other listening processes started for a task, including
  their ports and process or session IDs. Once they are no longer needed, stop
  those processes and verify their ports are no longer listening before
  finishing, including after failed checks. Leave pre-existing or unrelated
  processes alone. If the user explicitly needs a server left running, report
  its port and stop it when the dependent work is complete.
