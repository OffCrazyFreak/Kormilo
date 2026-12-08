# App shell and lessons

The app screens live under the pathless `_app` layout route; the landing, the legal pages and the visual gallery live under the pathless `_site` layout with the site header and footer.

## Layout

- `src/routes/_app.tsx` renders `AppLayout` from `src/components/custom/app-shell/`: the page and five sections (Početna, Učenje, Vježba, Ispit, Napredak). Below `lg` there is a sticky top bar (logo, level button, account button) that slides away while scrolling down (`src/lib/use-hide-on-scroll.ts`) and a bottom bar with the safe-area inset. From `lg` there is no top bar: the shadcn sidebar (`ui/sidebar.tsx`, `collapsible="icon"`, breakpoint moved from 768 to 1024 px in `src/hooks/use-mobile.ts` and the `lg:` classes of the file) holds a header row, the five sections and a footer.
- Sidebar (`app-sidebar.tsx`): the header row is the logo, the wordmark and the trigger on the right; on the icon rail the trigger sits under the logo. Učenje, Vježba and Ispit are accordions (`sidebar-nav-item.tsx`, subpages in `app-nav-links.ts`: Pregled, Lekcija 0 and the ten chapters; the six practice modes and Usmeni ispit; Novi probni ispit and Povijest); Početna and Napredak are plain links. A section is open while it is the current one; the learner can open or close it until the route enters or leaves the section. The fixed exam and practice action bars and the reading progress bar start beside the sidebar (`sidebar-offset.ts`), and on the icon rail the first tap opens the sidebar. The footer holds the category row (`sidebar-level-button.tsx`, opens the level sheet) and the account row (`sidebar-account.tsx`: sign-in, or the avatar with name, email and the shared `account-menu-content.tsx`). The open state is not saved between visits.
- Bottom bar (`bottom-nav.tsx`): Napredak, Učenje, Početna, Vježba, Ispit. The bar is always dark navy, also in light mode, to match the manifest theme colour. Početna sits in the middle inside a ring; the active tab gets a line above it, and the active Početna a filled ring.
- A route that needs the whole screen sets `staticData: { immersive: true }` (typed in `src/router.tsx`). The layout then hides the top bar and the bottom bar; the sidebar stays. The lesson reader uses it: it has no header, only a thin reading progress bar at the top of the screen, and a back link to its area above the title.
- The level button (`LevelChip`, one letter in a round button, a "?" with an amber dot until a level is chosen) opens `LevelSheet`, a bottom sheet with the A and B choice, an optional exam date, for B the switch "Imaš vozačku dozvolu?" and the exam office picker (`LevelForm`, shared with the account page; the two new fields live in `src/components/custom/exam-settings/`). The office picker shows `OfficeNotesCard` under it, open: the candidate notes for that office with when each is from and its source link, the note "Prema izvještajima kandidata, nije službeno; ovisi i o ispitivaču." and "Zadnje provjereno". The office changes nothing else. The same sheet opens from the first-visit card and from the exam-date chip on Početna.
- The account button is `AccountMenu`: "Prijava Googleom" when signed out, a menu with Račun and Odjava when signed in (Napredak is a tab already), and nothing while Google sign-in is not configured; see [ACCOUNTS.md](./ACCOUNTS.md).
- `AppLayout` takes a `background` slot rendered inside the progress provider; the `_app` route mounts the account sync there ([SYNC.md](./SYNC.md)), so the shared layout never imports a feature.
- Every tap target in the shell, the reader and the sheets is at least 44 px, except the three header circles (logo, category chip, account), which are 32 px circles with a 40 px tap area so they match the compass. Sheets close with a round "Zatvori" button; the level sheet also keeps its "Gotovo" button.
- The layout mounts the sonner `Toaster`, used for the progress write-error toast.

## Routes

| Path | Screen | Search |
| --- | --- | --- |
| `/pocetna` | Home: "Nastavi" card, today's goal and the last seven days, readiness per subject, weak areas, exam-date chip, and under the heading the folded office notes card when an office is chosen; a first visit shows "Kreni od Lekcije 0" instead | noindex |
| `/ucenje` | A "Nastavi" banner (the lesson last opened and unfinished, else the first unread one; hidden when every lesson is done), then the chapter grid with Lekcija 0 as its first card and every area after it with its lesson progress | indexed |
| `/ucenje/$area` | The area's lessons with done and in-progress marks, and "Brzi pregled" (every lesson's cheat sheet) | indexed |
| `/ucenje/$area/$lesson` | The lesson reader; Lekcija 0 is `/ucenje/propisi/kako-do-dozvole` | indexed |
| `/vjezba` and below | Practice and oral cards, see [PRACTICE.md](./PRACTICE.md) | noindex |
| `/ispit`, `/ispit/$sessionId`, `/ispit/rezultat/$sessionId`, `/ispit/povijest` | The mock exam: start, running exam (immersive), result with review, history; see [EXAM.md](./EXAM.md) | noindex |
| `/napredak` | Progress: readiness per subject with the weakest highlighted, "Kako računamo?" and "Procjena, ne jamstvo"; coverage and accuracy; study days with the "Ispit je položen" switch that ends them; mock exam summary linking `/ispit/povijest`; the eight badges; the "Napredak je samo u ovom pregledniku" card while anonymous. Components in `src/features/progress/` | noindex |
| `/racun` | Account: profile, level and exam date, sign out, delete account; guarded by the pathless `_authed` layout, see [ACCOUNTS.md](./ACCOUNTS.md) | noindex |

Unknown areas and lessons, or a lesson under the wrong area, return a 404 from the loader. Under `_app` it renders `AppNotFoundPage` inside the shell (never immersive) with a link to `/ucenje`; under `_site` it renders the site `NotFoundPage`. Loaders return only the title and summary for the head, so the lesson body is not sent twice in the page payload.

## Lesson reader

- `src/features/learn/components/reader/` renders the reading progress bar (a fixed 4 px bar, no header), the back link to the area above the title, every block, the end card "KRAJ LEKCIJE". There is no fixed bottom bar. The end card has one forward link, "Sljedeća lekcija, N min" with the next lesson's title; following it marks the lesson done and opens the next lesson in course order. After the last lesson of an area the same link reads "Područje gotovo: <area>" and "Natrag na učenje" and leads to `/ucenje` (Lekcija 0 still leads on to the first lesson). Beside it the end card has "Vježbaj ovu temu", "Brzi pregled područja" and, for a finished lesson, "Vrati u nepročitano". A "Provjeri se" block shows the learner's last saved answer on a return visit, with "Odgovori ponovno".
- For a B learner with a driving licence the first-aid lessons are skippable and say so everywhere they appear: the lesson row is faded (full strength on hover) and carries the chip "Uz vozačku se ne polaže" (`exempt-lesson-badge.tsx`, built on `exempt-badge.tsx`); the lesson page has the chip under the title and a note at the top (`exempt-lesson-note.tsx`); "Brzi pregled" fades that lesson's block and repeats the chip (`cheat-sheet-lesson.tsx`); the oral card `qa-040` (`course.firstAidCardIds`) carries the chip in `card-tags.tsx`. All read `useFirstAidExempt()` and stay open to read. Practice leaves the first-aid lessons' questions out of every mode, as mock exams do, unless one of those lessons is picked. The badges "Sve lekcije" and "Prvo područje", the weak-area list and the area count in practice apply the same exemption, so a licence holder can earn them without the first-aid lessons. Questions a learner flagged or got wrong in a first-aid lesson stay out of "Označeno", "Pogrešni" and "Ponavljanje" while the exemption holds.
- Blocks come from `getVisibleBlocks(lesson, "B")`. B-only blocks carry a "Za kategoriju B" badge: open for B learners, folded into a one-line summary (`<details>`) for A learners. A whole B lesson is not badged block by block, and an A learner who opens one sees a short note.
- Text, warning, example and source-note blocks go through `SafeMarkdown` (`src/components/custom/markdown/`), which reads paragraphs, line breaks, lists, bold, italics and http, mailto or site links, and never renders HTML.
- Check blocks use the shared question component inline. An answer is recorded as a `check` attempt with one session id per lesson visit, made by `randomId()` (`src/lib/random-id.ts`, which falls back when `crypto.randomUUID` is missing).
- Callouts are `role="note"` with their label, and a wide table scrolls in a focusable region named by its caption.

## Question component

`src/components/custom/question/question-view.tsx` is the one question view for learn, practice and exam. The caller owns the selection, the check button and what an answer records. The exam passes `revealed={false}` while it runs, which is its no-feedback mode, and `revealed` in the review.

- Single and true-false questions are a `radiogroup` of native radios named by the prompt, so arrow keys work; multi questions are checkboxes in a fieldset. Rows are at least 56 px high and show focus.
- With `revealed`, every option shows whether it was right (icon and text, never colour alone), and the feedback panel shows "Točno" or "Netočno", the explanation, the rule and a "Pročitaj lekciju" link. Focus moves to the panel and a polite live region announces it, but only when the answer is revealed after mount; a question shown already answered leaves focus alone.
- Question media renders through `VisualFrame` with `hideAnswer` until the answer is revealed, keyed on the question id.
- `grade-answer.ts` has the pure grading used by every mode.

## SSR and hydration

Progress lives in localStorage, so the server and the first client render show the empty state (`ready` is false). Početna and Napredak show a skeleton until then; lists show empty meters. The readiness rows (`SubjectRow`) and the "Kako računamo?" fold (`ReadinessExplainer`) are shared from `src/components/custom/readiness/`. See [PROGRESS.md](./PROGRESS.md).

## Motion

All motion comes from tokens and a few classes in `src/styles.css`: `--motion-fast` 160 ms, `--motion-base` 240 ms, `--motion-slow` 400 ms, two easings and a 40 ms stagger. Classes: `motion-fade-in` (content that replaces a skeleton), `motion-rise-in` (feedback panels), `motion-stagger` (card grids and dashboard columns, the first eight children enter one after another), `motion-bar-grow` (progress bars grow from the left), `skeleton` (shimmer) and `motion-route-bar` (the thin loading bar in `RouteProgress`, which starts after 150 ms so quick loads show nothing).

Page changes cross-fade through the View Transitions API (`defaultViewTransition` in `src/router.tsx`). The `types` callback returns false when only the search changed, which keeps the exam from fading between questions. The site header, app top bar, bottom bar and sidebar have `view-transition-name`s, so they stay still. Browsers without the API change page as before. Native `details` open with a height and opacity ease through `::details-content` (Chromium animates the height, other browsers fade).

Under `prefers-reduced-motion: reduce` movement and shimmer are off and page changes do not animate. Do not branch markup on `useReducedMotion()` (it differs between server and first client render and breaks hydration); use these CSS classes instead. Leave still: the exam clock, answer options while answering, question changes in the exam and practice, and anything that would set `opacity: 0` in the server HTML.

## Content width and back to top

Reading and session pages use a `max-w-4xl` column (896 px), with top and action bars of the same width; overview pages keep `max-w-5xl`. `BackToTopButton` (`src/components/custom/layout/back-to-top-button.tsx`) is mounted once in `__root.tsx`, so every page has it. It shows after 600 px of scroll, sits bottom right, 16 px (24 px from md) above any fixed bottom bar marked `data-bottom-bar` (the tab bar, the practice and exam action bars) and near the screen edge on pages without one, is `inert` while hidden and scrolls smoothly unless the learner prefers reduced motion (`src/lib/scroll-to-top.ts`).
