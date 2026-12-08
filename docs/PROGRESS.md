# Local progress

Progress is stored in the browser under `PROGRESS_STORAGE_KEY` (`src/lib/progress/storage-key.ts`) for every learner. It is the single source every screen reads; while signed in, the account sync ([SYNC.md](./SYNC.md)) merges it with the account in the background.

## Shape

`src/lib/progress/progress-schema.ts` defines the state with zod. Every field falls back on its own, and lists and records are read entry by entry, so one damaged field or entry never wipes the rest:

- `targetLevel` (`A`, `B` or null before the learner picks; screens show B until then) and `examDate` (a `YYYY-MM-DD` day).
- `hasDrivingLicence` (null until answered) and `examOffice` (a course exam office id, null for "Ne znam još"), set in the level form. An unknown office id shows as no office.
- `attempts`: client uuid, question id, correct, selected option ids, mode (`practice`, `exam`, `check`), session id and time. Append only, keeping the newest 4000 (`MAX_STORED_ATTEMPTS`) so localStorage stays well under its quota.
- `lessonsDone` (slug to time), `lastLesson` (slug, time, share read), `flagged`.
- `questionBoxes` and `cardBoxes`: three-box Leitner state per question and per oral card.
- `examSessions`: level, seed, ordered question ids, start, finish, score and passed, plus the optional `endsAt`, `answers`, `flaggedIds` and `perSubject` the exam screens write (sessions saved without them still parse).
- `studyDays` (Zagreb calendar days that counted) and `dismissedNudges` (the login nudge keeps its dismissal times and showing count here, see [ACCOUNTS.md](./ACCOUNTS.md)).
- `badges` (badge id to the time it was earned) and `passedAt` (when the learner switched on "Ispit je položen", or null).

A new field with its own fallback, like `badges` and `passedAt`, parses old saved state and needs no new key. Renaming or reshaping a field needs a new version suffix on the key and a migration.

## Store and hook

- `createProgressStore(getStorage, { onWriteError })` keeps the state in memory, writes every change to storage and follows changes from other tabs. It re-reads storage before each `update` and on the first subscribe, so a change from another tab is never overwritten. When a write fails it keeps working in memory for the visit and calls `onWriteError` once; the browser store shows the toast "Napredak se ne može spremiti u ovom pregledniku".
- `ProgressProvider` (used by the app layout) puts a store in context; tests pass their own.
- `useProgress()` returns `{ progress, ready, level, update }` through `useSyncExternalStore`. The server and the hydration render get the empty state with `ready` false, so the markup never mismatches; show progress-dependent UI only when `ready`.
- `progress-actions.ts` has the pure updates: `recordAnswer`, `markLessonDone`, `markLessonUnread`, `openLesson`, `setLessonPercent`, `toggleFlag`, `setTargetLevel`, `setExamDate`, `setDrivingLicence`, `setExamOffice`, `awardBadges` (adds only new badges and never removes one) and `setPassed`. Call them as `update((current) => recordAnswer(current, answer))`. `isFirstAidExempt(progress, level)` is true for a B learner with a driving licence.
- `practice/practice-actions.ts` has `gradeCard` for the oral cards, and `practice/practice-selectors.ts` has `wrongQuestionIds` and `flaggedIds` for the practice modes (see [PRACTICE.md](./PRACTICE.md)).
- `exam-session-actions.ts` and `exam-session-selectors.ts` hold the mock exam updates and reads; see [EXAM.md](./EXAM.md).

## Derived values

All pure and unit tested next to the code:

- `accuracy.ts`: `firstAttempts` (the first answer per question in each session), `coverage` (share of questions answered at least once), `recentAccuracy` (the last 20 first attempts) and `weakGroups` (under 70 percent with at least 5 answers, weakest first, three at most).
- `readiness.ts`: counts only practice and exam attempts, never the `check` attempts from lesson questions (they follow the explanation and are too easy); per subject "Premalo podataka" under 10 answers, "Spremno" at 85 percent recent accuracy and 80 percent coverage, "Na dobrom putu" from 70 percent, else "Za početak". The overall label and the highlighted weakest subject come from the subjects with enough answers, because the exam is passed per subject; with none it is "Premalo podataka". For a B learner with a driving licence (`isFirstAidExempt`) the first-aid lessons' questions are left out of the subjects (`subjectGroups(course, level, { firstAidExempt })`), so readiness, the progress page and the "80 % u svakom predmetu" badge ignore them. The thresholds are the owner's approved starting values, to be tuned with real data; the UI says "Procjena, ne jamstvo".
- `streak.ts`: study days among the last seven and the current run, where one missed day a week is skipped over and today stays open until the learner studies.
- `daily-goal.ts`: a day counts with 5 answers or one finished lesson; `recordAnswer` and `markLessonDone` add the day to `studyDays` once it counts.
- `leitner.ts`: a wrong answer goes to box 1; a right one moves up a box only when the item is new or due, so answering it again the same day does not skip ahead. Box 1 is due every day, box 2 after 2 days, box 3 after 6. Exam answers do not move boxes. `dueIds(boxes, today, pool?)` limits the result to a pool of ids when given.

## Last week before the exam

When `examDate` is 0 to 7 days away, Početna shows `ExamPlanCard` (`src/features/home/components/exam-plan-card.tsx`) above the "Nastavi" lesson card: the days left and four links, in order: due review questions (only when some are due), ten questions from the weakest measured subject (or a warm-up set when none is measured yet), one mock exam and the oral cards with their due count. From one day before it says "Bez novih lekcija: ponovi i odmori se." The card states no exam facts, only links into screens that already exist.

## Badges

`src/features/progress/constants/badges.ts` is the one typed list of the eight badges, each with an id (stored, never rename it), title, description, icon and a pure `earned(context)` rule from `utils/badge-rules.ts`. All are tied to competence (UX research section 7): Uvod gotov (the lesson Kako do dozvole), Prvo područje (every lesson of one area for the level), Sto odgovora (100 answers), Serija od 20 (20 right first answers in a row, so repeats after an explanation do not count), Učiš redovito (7 study days inside any 14), 80 % u svakom predmetu (recent accuracy of at least 80 percent in every exam subject, each with the 10 answers readiness needs), Prvi položen probni ispit and Sve lekcije (for the level). There are no time-spent or login badges and no leaderboards.

`newlyEarnedBadges()` returns the badges reached but not stored. The progress page awards them on each visit (`useBadgeAwards`), stores them with `awardBadges`, and celebrates them once with a banner and a ring around the new medal; with `prefers-reduced-motion` both appear without movement. A stored badge stays even if its condition later stops holding.

## Groups

`src/lib/content/question-groups.ts` builds the groups these functions take: one group for A, the five exam subjects for B, and one per area, all without the Lekcija 0 questions.
