# Local progress

Progress is stored in the browser under `PROGRESS_STORAGE_KEY` (`src/lib/progress/storage-key.ts`) for every learner. It is the single source every screen reads; while signed in, the account sync ([SYNC.md](./SYNC.md)) merges it with the account in the background.

## Shape

A new field with its own fallback, like `badges` and `passedAt`, parses old saved state and needs no new storage key. Renaming or reshaping a field needs a new version suffix on the key and a migration.

## Store and hook

- `createProgressStore(getStorage, { onWriteError })` keeps the state in memory, writes every change to storage and follows changes from other tabs. It re-reads storage before each `update` and on the first subscribe, so a change from another tab is never overwritten. When a write fails it keeps working in memory for the visit and calls `onWriteError` once; the browser store shows the toast "Napredak se ne može spremiti u ovom pregledniku".
- The server and the hydration render get the empty state from `useProgress()` with `ready` false, so the markup never mismatches; show progress-dependent UI only when `ready`.

## Derived values

Readiness, the answer, run and subject badges, the hint on the exam start screen, the coverage, accuracy and answer count on the progress page and the weak areas count only practice and exam attempts (`measuredAttempts`), never the `check` attempts from lesson questions (they follow the explanation and are too easy).

For a B learner with a driving licence (`isFirstAidExempt`) the first-aid lessons' questions are left out of the subjects (`subjectGroups(course, level, { firstAidExempt })`), so readiness, the progress page and the subject badges ignore them.

The readiness thresholds are the owner's approved starting values, to be tuned with real data; the terms page says that readiness is an estimate, not a guarantee. They live in `src/lib/progress/readiness.ts`, per subject: accuracy is the share correct over the last 20 first answers. "Spremno" needs 85 % accuracy and 80 % coverage, "Na dobrom putu" 70 % accuracy, below that is "Za početak", and under 10 measured answers in the subject gives "Premalo podataka". The overall label is the weakest measured subject, because the real pass rule is per subject, but "Spremno" overall also needs every subject of the learner's level to be measured (at least 10 answers each); while one is not, a result that would be "Spremno" shows "Na dobrom putu" (`overallLabel`). A failing measured subject still shows its own lower label. While the label is held back, the mark, the button and the exam plan row point at the first unmeasured subject in course order and say "Najprije ovo", "Vježbaj ovo prvo" and "Najprije vježbaj predmet bez rezultata" instead of "Najslabije", "Vježbaj najslabije" and "Vježbaj najslabiji predmet", and a subject that is itself "Spremno" never carries the mark. The explainer takes the 10 from `MIN_ANSWERS`.

## Last week before the exam

The card Početna shows in the last week before the exam (`ExamPlanCard`) states no exam facts, only links into screens that already exist.

## Exam date and passed mark

`examDate` and `passedAt` are read together on Početna. Once `passedAt` is set, the chip says "Ispit je položen" whatever the date is, and the last-week plan card is hidden. With a past date and no mark, the chip reads "Ispit je bio {date} Položen?" and opens the settings sheet. The "Ispit je položen" switch is `ExamPassedSwitch` (`src/components/custom/exam-settings/`), shown under the form in the settings sheet and in the reminder card on the account page, and it also sits on the progress page; all of them call `setPassed`. The exam date is chosen with `ExamDateField`, a shadcn calendar in a popover (Monday first, written in the active language, with a button to clear it).

## Badges

All badges are tied to competence (UX research section 7). There are no time-spent or login badges and no leaderboards. A badge id is stored in `progress.badges` and in the `user_badge` table, so never rename one; `BADGE_IDS` (`src/lib/progress/badge-ids.ts`) lists them all and the sync accepts only these ([SYNC.md](./SYNC.md)).

Each rule in `src/features/progress/utils/` returns `{ current, goal, unit }`, and a badge is earned when `current` reaches `goal`. The same value drives the bar and the "37 od 100" label on a locked badge. `BADGES` (`src/features/progress/constants/badges.ts`) lists them with their icon; the text is under `progress.badges.<id>` (the five subject badges and the one for A share `progress.badges.subjectMaster` and name their subject).

### Timing

`BadgeAwarder` sits in the app layout (next to the account sync) and `useBadgeAwards` checks every rule after each change to the progress store, on any screen. A finished answer, lesson, exam or card therefore awards at once, stamped with that moment, and a small Sonner notice names the badge (or counts several) with a "Pogledaj" button to `/napredak`. The first check of a visit finds what was earned before badges were awarded everywhere or arrived through the sync: those get the time of the learner's last recorded activity (`lastActivityAt`) and one notice, however many there are. Storing is idempotent (`awardBadges` ignores a held id), and a badge is never taken back. The toast draws no motion for a learner who asked for less.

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
| `kutija-3` | Dobro uvježbano | 30 questions or oral cards in the last Leitner box (right again after at least 2 days) |
| `svi-predmeti-80` | 80 % u svakom predmetu | In every subject of the category: 15 different questions answered and 80 % of the last 20 first answers right |
| `majstor-<subject>` | Majstor: predmet | In one subject: 15 different questions answered and 85 % of the last 20 first answers right; `osnove-plovidbe` for A, the five exam subjects for B; a locked one shows only for its category |
| `prvi-polozen-ispit` | Prvi položen probni ispit | A finished mock exam is passed |
| `dva-polozena-ispita` | Dva položena ispita | Two finished mock exams are passed |
| `gotovo-bez-greske` | Gotovo bez greške | A passed mock exam with at least 90 % of the questions right |
| `ispit-polozen` | Pravi ispit položen | The learner marked the real exam as passed (`passedAt`) |

Counting answers uses `measuredAttempts` (practice and exam, never `check`) and, for accuracy, first answers per set (`firstAttempts`). The stored attempts are the newest 4000, so "first ever" is exact until a learner passes that.

### Progress page

`BadgesSection` shows earned badges (newest first), then the three locked badges closest to their goal as "Sljedeće", then the rest as smaller cards, each locked one with its plain requirement and, when it has steps, a bar and "37 od 100" (or "72 % od 85 %").
