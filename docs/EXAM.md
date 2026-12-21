# Mock exam

The real exam is oral and has no official question count, so the mock exam is the app's own simulation (`examFormats` in the course, see [CONTENT.md](./CONTENT.md#mock-exam-format)). The start and result screens say so.

## Which rules apply

`src/content/active-assessment.ts` selects the rules for this build. In `src/content/voditelj-brodice/assessment/`, `questions.ts` chooses eligible questions and applies recurring quotas before filling the remaining places. Keep the seed offsets and the subject order from the first occurrence of each subject in the area list stable. They determine which questions a saved seed produces.

`blocks.ts` reconstructs groups for review. Its stricter `playableExamBlocks` check protects unfinished sessions. The saved draw does not record the original exemption setting. Changing a preference later must not invalidate an otherwise complete draw. `score.ts` grades it with the thresholds from `rules.ts`, which also supplies the figures and reason shown to the learner. A needs 14 of 20. B needs 6 of 8 in each subject, so even 37 of 40 can fail. The runner owns navigation and the clock. Submission records attempts only for answered questions.

## Running an exam

- A B learner with a driving licence is exempt from first aid at the real exam (a driving licence counts as proof of first aid, as the lesson "Kako do dozvole" says), so the mock exam leaves out the first-aid lessons' questions. The subject still draws 8 questions from its other lessons, so the format and the per-subject results stay the same.
- Flags belong to the exam session, not to the practice "Označena" list.

Resume, submission and expiry require the full saved draw. Each question must still exist once and match the level. A needs its configured total and B needs the configured count in every subject, with either first aid setting. Starting another exam sends an incompatible draw to the existing recovery screen. The start screen keeps the answered count, hides the timer and explains why grading is unavailable. Both View controls open recovery directly, without asking to replace the session first. Only the learner can discard it. No grade or attempts are recorded. Finished results keep their stored marks. A running exam stores IDs without copies of the original answer keys, so a change under the same ID can still affect grading.

## Timer

- At zero the clock hands the exam in once, with `finishedAt` set to the end time; an exam opened after its end is handed in at once, and its attempts and study day carry the time it was reopened. Starting a new exam hands in an expired one the same way (`submitIfExpired` in `src/features/exam/utils/submit-exam.ts`) instead of dropping it. An unfinished exam with time left is dropped only after the learner confirms in the `NewExamDialog` on the start screen (`startExamSession` in `src/lib/progress/exam/exam-session-actions.ts`).
- The clock trusts the device clock, so a learner who moves the device time can stretch or cut the exam; that is acceptable for a practice exam with no stakes.
- The 45 and 20 minutes are not official, so per WCAG 2.2.1 the learner can switch the limit off or double it before starting.

## Storage

The exam lives in the local progress store (see [PROGRESS.md](./PROGRESS.md)). Finishing records each answered question as an attempt with mode `exam` and the session id, so readiness and coverage include exam answers. An unanswered question scores as wrong and is not recorded as an attempt (`scoreExam`). Exam answers do not move Leitner boxes.

The hint on the start page ("Preporučeno kad ti točnost u vježbi prijeđe 80 %") compares with practice answers only (`mode: "practice"`); readiness, by contrast, counts practice and exam answers.

A stored session matches `exam_session` and `question_attempt.exam_session_id` in the database. While signed in, finished exams sync to the account with their answers and grades, so the result and the review open on another device; a running exam and its flags stay on the device ([SYNC.md](./SYNC.md)).

## Sharing a passed result

A passed mock exam shows "Podijeli rezultat" under the result actions. It shares the level, the score and a link to the home page in the current language through `ShareButton`, which uses the system share sheet where there is one (phones and the Play app) and copies the text with a toast elsewhere. A failed exam offers no sharing.
