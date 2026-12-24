# Local progress

Progress is stored in the browser under `PROGRESS_STORAGE_KEY` (`src/lib/product/storage.ts`) for every learner. It is the single source every screen reads; while signed in, the account sync ([SYNC.md](./SYNC.md)) merges it with the account in the background.

In `src/lib/progress/`, `exam/` holds mock exam session actions and selectors, `metrics/` holds accuracy, readiness, daily goals and streaks, and `practice/` holds practice actions and selectors. The store, schema and hooks are available directly in `src/lib/progress/`.

When a tab gets its turn to sync, it reads the latest stored progress before comparing it with the account. Storage notifications can arrive after another tab has already saved a newer version. The optional `markReplyId` identifies the last applied mark reply for crash recovery (see [SYNC.md](./SYNC.md)).

## Shape

A new field with its own fallback, like `badges` and `passedAt`, parses old saved state and needs no new storage key. Renaming or reshaping a field needs a new version suffix on the key and a migration.

## Store and hook

- `createProgressStore(getStorage, { onWriteError })` keeps the state in memory, writes every change to storage and follows changes from other tabs. It re-reads storage before each `update` and on the first subscribe, so a change from another tab is never overwritten. When a write fails it keeps working in memory for the visit and calls `onWriteError` once; the browser store shows the toast "Napredak se ne može spremiti u ovom pregledniku".
- The server and the hydration render get the empty state from `useProgress()` with `ready` false, so the markup never mismatches; show progress-dependent UI only when `ready`.

## Reading position

`lastLesson.percent` is what "Nastavi" resumes from. The lesson reader (`LessonReader`) renders only when the reading step (5 percent) changes (`useReadingStep`); the bar at the top paints itself from the scroll position through refs (`ReadingProgress`), so scrolling renders nothing in React. `useSaveReadingPosition` writes the step to the store 1.5 seconds after the learner pauses, when the page is hidden (`visibilitychange`, `pagehide`) and when the reader closes, so a lesson read in one go costs one write instead of one per step. Closing the tab can lose only the step reached in the last second and a half or less; finishing a lesson still writes `lessonsDone` at once through the end card. A write rewrites the whole stored state (about 600 KB at 4000 attempts) and wakes every screen that reads progress, so keep writes out of per-frame code.

## Derived values

Readiness, the answer, run and subject badges, the coverage, accuracy and answer count on the progress page and the weak areas count only practice and exam attempts (`measuredAttempts`), never the `check` attempts from lesson questions (they follow the explanation and are too easy). The hint on the exam start screen counts practice answers only, because it compares with the practice target. The lesson total on the progress page counts Lekcija 0 (the intro), like the learn headline and the "Sve lekcije" badge.

For a B learner with a driving licence (`isFirstAidExempt`) the first-aid lessons' questions are left out of the subjects (`subjectGroups(course, level, { firstAidExempt })`), so readiness, the progress page and the subject badges ignore them.

The readiness thresholds are the owner's approved starting values, to be tuned with real data; the terms page says that readiness is an estimate, not a guarantee. The shared calculations in `src/lib/progress/metrics/accuracy.ts` measure accuracy and unique coverage. The selected policy in `src/content/voditelj-brodice/assessment/readiness.ts` interprets those measurements per subject. Accuracy is the share correct over the last 20 first answers. "Spremno" needs 85 % accuracy and 80 % coverage, "Na dobrom putu" 70 % accuracy, below that is "Za početak", and under 10 measured answers in the subject gives "Premalo podataka". The overall label is the weakest measured subject, because the real pass rule is per subject, but "Spremno" overall also needs every subject of the learner's level to be measured (at least 10 answers each); while one is not, a result that would be "Spremno" shows "Na dobrom putu" (`overallLabel`). A failing measured subject still shows its own lower label. While the label is held back, the mark, the button and the exam plan row point at the first unmeasured subject in course order and say "Najprije ovo", "Vježbaj ovo prvo" and "Najprije vježbaj predmet bez rezultata" instead of "Najslabije", "Vježbaj najslabije" and "Vježbaj najslabiji predmet", and a subject that is itself "Spremno" never carries the mark. The explainer takes the 10 from `MIN_ANSWERS`.

## Last week before the exam

Početna changes with the days left (the tiers are in [HOME.md](./HOME.md)). The plan rows state no exam facts, only links into screens that already exist.

## Exam date and passed mark

`examDate` and `passedAt` are read together on Početna. Once `passedAt` is set, the band says "Ispit položen" whatever the date is, and no plan is shown. With a past date and no mark, the band asks "Kako je prošlo?" and links to "Postavke ispita" (`/preference`). The "Ispit je položen" switch is `ExamPassedSwitch` (`src/components/custom/exam-settings/`), shown next to the exam date in the Priprema group of Preference (only once a date is set or the exam is marked passed) and nowhere else; it calls `setPassed`. The progress page has no switch. The exam date is chosen with `ExamDateRow` in Preference, with `ExamDateCalendar`, a shadcn calendar in a popover (Monday first, written in the active language, with a button to clear it).

## Badges

All badges are tied to competence (UX research section 7). There are no time-spent or login badges and no leaderboards. A badge id is stored in `progress.badges` and in the `user_badge` table, so never rename one; `BADGE_IDS` (`src/lib/progress/badge-ids.ts`) lists them all and the sync accepts only these ([SYNC.md](./SYNC.md)).

Each rule in `src/features/progress/utils/` returns `{ current, goal, unit }`, and a badge is earned when `current` reaches `goal`. The same value drives the bar and the "37 od 100" label on a locked badge. `BADGES` (`src/features/progress/constants/badges.ts`) lists them with their icon; the text is under `progress.badges.<id>` (the five subject badges and the one for A share `progress.badges.subjectMaster` and name their subject).

### Timing

`BadgeAwarder` sits in the app layout (next to the account sync) and `useBadgeAwards` checks every rule after each change to the progress store, on any screen; a check takes about 9 ms on a store of 4000 attempts (measured in Node), and the attempts are sorted and grouped once per check (`createBadgeContext`) and shared by the rules. Exam answers become attempts only when the exam is handed in, so an exam's badges arrive at the result screen, never during the exam.

A badge is stored with the time of the newest recorded activity (`lastActivityAt`: attempts, finished lessons and exams, the passed mark and oral card reviews through `reviewedAt` on a card box entry; capped at now). For a badge earned just now that is the finishing event itself; for one found later, such as after the account sync pulled history from another device or one earned before badges were awarded everywhere, it is the best known time. The notice (Sonner, 8 seconds, paused while hovered or focused) names one new badge or counts several, with a "Pogledaj" button to `/napredak`. It shows only when the newest activity is under 10 seconds old, or on the first check of a visit that finds progress in the store; badges a sync pull unlocks later are stored silently with their honest time. The first check waits for a store with progress, because hydration can show the empty store for one render. Only ids that were new inside the store write are announced, so a second tab never repeats a notice. Storing is idempotent (`awardBadges` ignores a held id) and a badge is never taken back. Sonner's stylesheet sets `transition: none` and `animation: none` under `prefers-reduced-motion`.

### Rules

| Id | Title | Rule |
| --- | --- | --- |
| `uvod-gotov` | Uvod gotov | Lesson "Kako do dozvole" is done |
| `prvo-podrucje` | Prvo područje | Every lesson of one area is done (first-aid lessons dropped for a licence holder) |
| `sve-lekcije` | Sve lekcije | Every lesson of the learner's category is done, same exemption; needs at least one lesson |
| `sto-pitanja` | Sto odgovora | 100 different questions answered in practice or exams (lesson checks excluded) |
| `prvi-put-tocno` | Iz prvog pokušaja | 25 questions whose very first answer was right |
| `ispravljene-greske` | Ispravljene greške | 20 questions answered wrong once and right later in another set |
| `serija-20` | Serija od 20 | 20 different questions right in a row, first try, inside one practice set |
| `tjedan-ucenja` | Učiš redovito | 7 study days inside any 14 (no consecutive run, no login needed) |
| `kutija-3` | Dobro uvježbano | 30 questions of the learner's category or oral cards in the last Leitner box (right again after at least 2 days); lesson-check answers move boxes too |
| `svi-predmeti-80` | 80 % u svakom predmetu | In every subject of the category: 15 different questions answered and 80 % of the last 20 first answers right |
| `majstor-<subject>` | Svladano: predmet | In one subject: 15 different questions answered and 85 % of the last 20 first answers right; `osnove-plovidbe` for A, the five exam subjects for B; a locked one shows only for its category |
| `prvi-polozen-ispit` | Prvi položen probni ispit | A finished mock exam is passed |
| `dva-polozena-ispita` | Dva položena ispita | Two finished mock exams are passed |
| `gotovo-bez-greske` | Gotovo bez greške | A passed mock exam with at least 90 % of its scored questions right (the saved per-subject totals) |
| `ispit-polozen` | Pravi ispit položen | The learner marked the real exam as passed (`passedAt`) |

Counting answers uses `measuredAttempts` (practice and exam, never `check`) and, for accuracy, first answers per set (`firstAttempts`). The stored attempts are the newest 4000, so after that "first ever answer" (`prvi-put-tocno`) and "wrong once, right later" (`ispravljene-greske`) can be credited from an older attempt that was dropped.

### Badges on the progress page

`BadgesSection` shows earned badges (newest first) as medals with their name and date, then the three locked badges closest to their goal as "Sljedeće", each as a flat row with its plain requirement and, when it has steps, a bar and "37 od 100" (or "72 % od 85 %"). Every other locked badge sits in a `details` fold, "Sve značke (N)", with the same rows in a smaller size.

## Progress page

`/napredak` is a flat column of sections on the page background, divided by hairlines, with no card inside a card. The order is the title, one verdict sentence, readiness, mock exams, study days and numbers, the sign-in strip for anonymous learners, and badges. From 1024 px wide the readiness section is a sticky left column, split from exams, study days and numbers by a vertical hairline; the strip and badges run full width below. The readiness column scrolls inside itself when it is taller than the viewport, so its button stays reachable.

- The verdict sentence comes from `useReadinessVerdict` (`src/components/custom/readiness/`): "Spremno si u svim predmetima", "Još N predmeta do Spremno. Najslabije: X", a start hint for a subject without enough answers, the rule for a one-subject category (A), or "Riješi još pitanja" while nothing is measured.
- Each subject is a `SubjectLinkRow` (shared, so Početna can reuse it) that opens a mixed practice set for that subject (`/vjezba/serija`, `isExamSubjectId`). It shows accuracy, the target tick at 85 %, the label, and "Viđeno 24 od 120 pitanja · 20 %". When accuracy meets the target but coverage is under 80 %, it says how many more different questions are needed, so "90 % but Na dobrom putu" is explained. The row opens a random mixed set of 10 for the subject; practice has no "unseen first" order, so the line makes no promise about which questions come up. The seen count is the coverage share times the subject's question count, and the coverage percent is rounded down. The link's accessible name starts with "Vježbaj 10 pitanja iz predmeta:" and an unmeasured row reads "3 od 10 odgovora".
- A learner with no recorded answers of any kind (practice, exam or lesson checks) and no finished lesson (`attempts` and `lessonsDone` both empty; choosing a category alone does not count) sees only the intro, one button into a practice set of ten and the sign-in strip.
- Mock exams show "Položeno N od M", the latest result and `ExamTrend` (`src/components/custom/exam/`, shared with the exam history), the last ten results with passed and failed bars. There is no pass mark line: the real exam is oral and has no official numeric pass rule that this app could quote (see [EXAM.md](./EXAM.md)), and the 6 of 8 per subject and 70 % for A that the mock uses are the app's own simulation, so they are not presented as the official limit. The mock rule is checked in `src/content/voditelj-brodice/assessment/score.ts`; nothing here was checked against Narodne novine.
- Opening the page computes everything in one render from the store: readiness per subject, the stats, and the badge rules for the badges section. At 4000 attempts that is about 12 ms in Node, so `recentAccuracy`, `coverage` and `subjectStanding` narrow the attempts to the subject first (and `subjectStanding` stops after the newest 20 first answers) instead of scanning, grouping and sorting all of them for every subject. A change to them must keep the results identical; compare the page text before and after on a seeded store of 4000 attempts. Measured with the production build, 375 wide, CPU 4x slowdown, navigating from Početna: the badges section appears after a median of 119 ms and the page has painted after 203 ms before, 86 ms and 164 ms after.
- Study days show the last seven days as dots, the run when it is above 1, and the total only when it differs from the run.
- Lessons are counted with the intro lesson everywhere: the figure here ("11 od 79"), the "Sve lekcije" badge ("70 od 79") and the `/lekcije` headline ("79 kratkih lekcija") use the same total, so the three never disagree. The count drops the first-aid lessons for a licence holder.
