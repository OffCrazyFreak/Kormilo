# Mock exam

The real exam is oral and has no official question count, so the mock exam is the app's own simulation (reasons in the exam facts research, section 4). The start and result screens say so.

## Running an exam

- A B learner with a driving licence is exempt from first aid at the real exam (item 8 of subject IV on the harbour master's exam record), so the mock exam leaves out the first-aid lessons' questions. The subject still draws 8 questions from its other lessons, so the format and the per-subject results stay the same.
- Flags belong to the exam session, not to the practice "Označena" list.

## Timer

- At zero the clock hands the exam in once, with `finishedAt` set to the end time; an exam opened after its end is handed in at once, and its attempts and study day carry the time it was reopened. Starting a new exam hands in an expired one the same way (`submitIfExpired` in `src/features/exam/utils/submit-exam.ts`) instead of dropping it; an unfinished exam with time left is dropped.
- The clock trusts the device clock, so a learner who moves the device time can stretch or cut the exam; that is acceptable for a practice exam with no stakes.
- The 45 and 20 minutes are not official, so per WCAG 2.2.1 the learner can switch the limit off or double it before starting.

## Storage

The exam lives in the local progress store (see [PROGRESS.md](./PROGRESS.md)). Finishing records each answered question as an attempt with mode `exam` and the session id, so readiness and coverage include exam answers. Exam answers do not move Leitner boxes.

A stored session matches `exam_session` and `question_attempt.exam_session_id` in the database. While signed in, finished exams sync to the account with their answers and grades, so the result and the review open on another device; a running exam and its flags stay on the device ([SYNC.md](./SYNC.md)).
