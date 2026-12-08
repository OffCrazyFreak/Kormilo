# Local progress

Progress is stored in the browser under `PROGRESS_STORAGE_KEY` (`src/lib/progress/storage-key.ts`) for every learner. It is the single source every screen reads; while signed in, the account sync ([SYNC.md](./SYNC.md)) merges it with the account in the background.

## Shape

A new field with its own fallback, like `badges` and `passedAt`, parses old saved state and needs no new storage key. Renaming or reshaping a field needs a new version suffix on the key and a migration.

## Store and hook

- `createProgressStore(getStorage, { onWriteError })` keeps the state in memory, writes every change to storage and follows changes from other tabs. It re-reads storage before each `update` and on the first subscribe, so a change from another tab is never overwritten. When a write fails it keeps working in memory for the visit and calls `onWriteError` once; the browser store shows the toast "Napredak se ne može spremiti u ovom pregledniku".
- The server and the hydration render get the empty state from `useProgress()` with `ready` false, so the markup never mismatches; show progress-dependent UI only when `ready`.

## Derived values

Readiness, the "80 % u svakom predmetu", "Sto odgovora" and correct-run badges, the hint on the exam start screen, the coverage, accuracy and answer count on the progress page and the weak areas count only practice and exam attempts (`measuredAttempts`), never the `check` attempts from lesson questions (they follow the explanation and are too easy).

For a B learner with a driving licence (`isFirstAidExempt`) the first-aid lessons' questions are left out of the subjects (`subjectGroups(course, level, { firstAidExempt })`), so readiness, the progress page and the "80 % u svakom predmetu" badge ignore them.

The readiness thresholds are the owner's approved starting values, to be tuned with real data; the terms page says that readiness is an estimate, not a guarantee.

## Last week before the exam

The card Početna shows in the last week before the exam (`ExamPlanCard`) states no exam facts, only links into screens that already exist.

## Exam date and passed mark

`examDate` and `passedAt` are read together on Početna. Once `passedAt` is set, the chip says "Ispit je položen" whatever the date is, and the last-week plan card is hidden. With a past date and no mark, the chip reads "Ispit je bio {date} Položen?" and opens the settings sheet. The "Ispit je položen" switch sits in `LevelForm` (the sheet and the account page) and on the progress page; all of them call `setPassed`.

## Badges

All badges are tied to competence (UX research section 7). There are no time-spent or login badges and no leaderboards.

Badges are awarded only on the progress page, on each visit (`useBadgeAwards`), which stores them with `awardBadges` and celebrates them once with a banner and a ring around the new medal; with `prefers-reduced-motion` both appear without movement.
