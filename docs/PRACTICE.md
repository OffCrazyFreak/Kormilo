# Practice and oral cards

Practice lives under `/vjezba` in `src/features/practice/`. It reads questions and study cards from `src/content` through `src/lib/content`, and writes answers and grades to the local progress store ([PROGRESS.md](./PROGRESS.md)).

## Routes

| Path | Screen |
| --- | --- |
| `/vjezba` | Hub: "Brza serija, 10 pitanja", one card per mode with its live count, and the oral exam card. `?sheet=<mode>` opens that mode's set-up sheet, which is how the sidebar links reach it; a mode with nothing to practise leaves the sheet shut, like its card |
| `/vjezba/serija` | One practice set (immersive); everything about the set is in the search params |
| `/vjezba/usmeno` | Oral card decks: all cards, the recurring cards ("Redovito na ispitu") and one deck per exam subject, with card, due (studied cards whose wait is over), new and unknown counts |
| `/vjezba/usmeno/$deck` | One deck of cards (immersive); `$deck` is `sve`, `redovito` or an exam subject id, anything else is a 404 |

All four are `noindex`.

## Set search params

`practiceSearchSchema` in `utils/practice-search.ts` validates them with zod; an unknown value falls back instead of failing, so an old or hand-edited link still opens a set.

- `mode`: `podrucje`, `mjesovito` (default), `pogresni`, `slabo`, `oznaceno`, `ponavljanje`.
- `area`, `lesson`, `subject`: narrow the pool to one area, one lesson (its questions first, then the rest of its area) or one exam subject.
- `length`: `10` (default), `20` or `sve`.
- `level`: `A` narrows a B learner to common and A questions. An A learner always gets common and A, whatever the link says.
- `feedback`: `instant` (default) or `end` for "Odgovori na kraju serije".

The area list is written out in `practice-search.ts` and the subject ids come from `voditelj-brodice/subjects.ts`, because route validation runs in the main bundle and importing the course there would ship every question with it. A test keeps both equal to the course.

## Modes

`utils/practice-pool.ts` builds every set from one pool: the questions of the level (and area, lesson or subject), without the Lekcija 0 questions unless that lesson is picked, as in the mock exam.

- Po područjima and Sve mješovito: the whole pool, shuffled.
- Pogrešni odgovori: `wrongQuestionIds` in `src/lib/progress/practice/`. A question enters when an answer is wrong and leaves after right answers in two later sessions; a right answer in the same session as the mistake does not count, because it comes straight after the explanation. Exam answers count too.
- Slaba područja: every question of the areas `weakGroups` returns (under 70 percent of the recent first attempts, with at least 5 answers, three areas at most).
- Označena pitanja: flagged questions, newest first; this mode is the only one not shuffled.
- Za ponoviti danas: `dueIds` over the question Leitner boxes (box 1 every day, box 2 after 2 days, box 3 after 6).

The questions are picked once when the set opens, so answering a mistake right does not pull it out of the running set.

## Running a set

`utils/practice-session.ts` is the reducer: select, "Provjeri", then "Dalje". With `feedback=end` "Provjeri" becomes "Dalje" and moves straight on, and the result waits for the end. Each answer is recorded at once with `recordAnswer` as mode `practice` and one session id per set, so it moves the Leitner box, counts towards the study day and feeds readiness. The flag in the top bar and the "Označi za kasnije" button after checking both use `toggleFlag`.

"Provjeri" and "Dalje" are separate buttons in the same spot, and "Dalje" ignores taps for 400 ms after a check (`constants/double-tap.ts`), so a double tap never skips the feedback. After "Dalje" focus moves to the new question, and at the end to the score. Once the set has an answer, the close button asks first in a small sheet; the answers stay saved either way.

The end screen shows the score, the split by area (`utils/session-summary.ts`), "Pogledaj pogreške" (each wrong question shown answered, with its explanation), "Još 10" and `LoginNudgeSlot` from `src/components/custom/login-nudge/` with the `practice-set` trigger, which offers anonymous learners Google sign-in in a bottom sheet (rules in [ACCOUNTS.md](./ACCOUNTS.md)).

"Još 10" opens the same mode with 10 questions. `againExclusions` leaves out the questions just asked while at least 10 others remain, and falls back to the whole pool otherwise; in Pogrešni it always drops the mistakes just answered right, because they need a right answer in a second session before they leave the list.

## Answer order

`QuestionView` shows the options through `displayOptions()` (`src/lib/content/option-order.ts`): a fixed shuffle per question, seeded by the question id, so a question always looks the same in practice, the exam, the lesson check and the review. The content lists the right answer first in most single-choice questions (230 of 299 four-option ones when this was added), so showing the options as written taught "pick the first one" and inflated accuracy and readiness. True/false keeps "Točno" before "Netočno". A test keeps the first position from holding most right answers.

## Oral cards

The 116 study cards (41 from pages 1 to 5 of the owner's document and 75 from the lists on pages 6 to 8) are grouped by the exam subject of their area; an A learner sees only common and A cards. A deck puts new and due cards first. The front shows the question, the subject and the level; "Prikaži odgovor" (or a tap on the card) shows the model answer, exactly as imported for the first 41 cards and written by us for the other 75, with the `correction` note under it when there is one. No card shows where it came from. "Znao sam" and "Nisam znao" call `gradeCard`, which moves the card through the three Leitner boxes in `cardBoxes`. The missed cards repeat round after round until none are left ("Sve znaš za sada"). Grades ignore taps for 400 ms after the answer shows, and focus moves to the next card after a grade. A deck with no cards for the learner's level, such as Motoristika for category A, shows the empty state with a link back to the decks. `utils/flashcard-session.ts` is the reducer. Card grades do not count towards the study day.

The document often lists only a topic heading or a note ("Kompas", "Rad na karti: ..."). For 90 of the 116 cards the prompt is a question we wrote from that heading and the card carries `reworded: true`; the other 26 keep the document's own question. The deck list has a switch "Samo izvorna pitanja" (search param `izvorna`, also carried to the deck route) that keeps only the 26. Written practice questions have no such switch: all of them are our own (`source: "original"`), none comes from the document.

## Links into practice

- The lesson end card's "Vježbaj ovu temu" opens 10 questions on the lesson, topped up from its area.
- "Vježbaj najslabije" on the readiness card opens 10 mixed questions from the weakest exam subject (all A questions for category A); it shows only once a subject has enough answers to be the weakest.
- A weak area row on Početna opens 10 questions from that area.
