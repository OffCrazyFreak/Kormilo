# Content

Course content is typed data in `src/content/`, so adding a topic needs no new UI code and no database change.

## Files

- `types.ts`: the content schema (`IArea`, `ILesson` with its blocks, `IQuestion`, `IStudyCard`, `Level`, `VisualId`). Biome formatting is switched off for this file in `biome.json`, because it started as a copy of the shared schema; it has since gained `StudyCardSource`.
- `course-types.ts`: `ICourse` (with `introLessonSlug`, the lesson shown on its own; `firstAidLessonSlugs`, the lessons a B candidate with a driving licence is exempt from, and `firstAidCardIds`, the oral cards on the same topic; and `examOffices`), the two mock exam formats and `ExamLevel` (`A` or `B`).
- `voditelj-brodice/`: the first course. `index.ts` exports one `ICourse` built from `areas/<slug>/{area,lessons,questions}.ts`, `lecture-0.ts` (lesson `kako-do-dozvole`, always first) and the study cards from the owner's question and answer document. `study-cards.ts` holds pages 1 to 5 (question and answer as written, with `correction` where the old wording is wrong). `study-cards-topics.ts`, `study-cards-oral-questions.ts`, `study-cards-practical.ts` and `study-cards-radio.ts` hold the lists on pages 6 to 8: the questions are the document's words, the answers are ours, written from our lessons, with `correction` where the document is out of date. The closing tip of the document (advice on which script to study from) is not in the app, on the owner's decision.

Every lesson, block and question has a `level` (`A`, `B` or `common`) and a `source` (`original` or `qa-doc`), so imported material can be found and removed later. A study card has a `source` of `qa-doc` (question and answer from the document) or `qa-doc-question` (question from the document, answer ours). A card with `reworded: true` has a question we wrote from a topic heading in the document, and every prompt we wrote ends with a question mark (a test checks it). The learner never sees the source: no screen shows a badge or a note saying where a question or card came from, because the app must hold everything the learner needs.

## Where the facts come from

Current law beats the scripts, and the newest script (Diverso Impex 2025) beats the older ones (Motobajs, Nika Nautika). The law the content follows: Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, amended by NN 40/26), Pravilnik o brodicama, čamcima i jahtama (NN 13/20, 52/20), Pravilnik o uvjetima i načinu održavanja reda u lukama (NN 72/21, port bans), Pravilnik o pomorskom peljarenju (NN 52/25, the pilot flag H) and the Pomorski zakonik. Advice with no rule in force behind it (for example landing passengers before refuelling) is worded as good practice, never as a rule. When a script still teaches the old rule, the lesson says so in a `source-note` block and the card in its `correction`. In December 2026 all 116 cards were compared with the three scripts, the owner's notes and the lessons, and the gaps found were filled (flags, anchor weight, anchor knot, harbour entry in a beam sea, equipment by navigation area, sea zones, simplex and duplex, chart symbols, the 70 m mooring distance). Re-check these Pravilnici on Narodne novine before every release, because a rule change turns a lesson wrong without any code change.

## Mock exam format

The real exam is oral and has no official question count, so the app runs its own simulation, set in `examFormats` of the course:

- A: 20 questions from `common` and `A` content, 20 minutes, pass at 70 percent.
- B: 8 questions from each of the five exam subjects, 45 minutes, a subject passes with 6 of 8.

## Recurring topics

`voditelj-brodice/recurring-topics.ts` lists the topics that candidates report being asked at (nearly) every oral exam: work on the chart (2 questions per mock exam), collision rules, cardinal and other marks, vessel lights at night, the number 195 and MRCC Rijeka, the bowline and other knots, bura, jugo and maestral, and radio distress, urgency and safety calls with spelling (1 each). The radio topic was added on 2026-12-07 after a research pass over about 28 candidate reports (radio came up in 12, spelling in 5); the same pass found knots asked at some offices and not at others, so treat that topic as examiner-dependent. Shore distance and swimmers (distance from the coast by vessel length, planing beyond 300 m, bathing areas, swimmers inside the fence or within 100 m of a natural beach) was added on 2026-12-08 from the owner's own exam on 2026-12-07 and two 2025 candidate reports (one forum post and one video comment, neither gave figures); treat it as a guide. Each topic has the question ids and study card ids it covers and its `perExam` share. The list comes from candidate reports, not from an official source, so it is a guide to what to practise first and never a promise about the real exam.

The list drives three things: the badge "Redovito na ispitu" on those questions and cards (`recurring-badge.tsx`), the guaranteed share in every mock exam draw ([EXAM.md](./EXAM.md)), and the oral deck "Redovito na ispitu" (`/vjezba/usmeno/redovito`), where recurring cards also come first inside every other deck. The same list marks lessons and chapters: a lesson counts as "Redovito na ispitu" when at least one of its questions (the question's `lesson` slug) is in a topic, and a chapter card and page say how many of their lessons do, as a short badge ("4 redovite") on the same line as the lesson count (`recurring-area-badge.tsx` passed to `progress-meter.tsx`; helpers in `lib/content/recurring.ts`). The first lesson is shown as "Kako do dozvole", with no "Lekcija 0" prefix anywhere the learner reads it; code comments and docs still call it Lekcija 0. A topic keeps its questions in one area so a B exam draws them inside one subject. Keep every id real, let no two topics share an id, and leave each subject room for questions outside the topics (the fixed share must stay below 8).

## Exam offices

`voditelj-brodice/exam-offices.ts` lists the places the exam is held (Pula, Rijeka, Senj, Zadar, Šibenik, Split, Ploče, Dubrovnik and the ministry in Zagreb). Each office has short candidate notes with when they are from and a `source` link, collected on 2026-12-07 from public candidate posts and one course ad (`EXAM_OFFICES_CHECKED_ON`). They are unofficial and depend on the examiner, and the card says so. An office with no recent report has an empty `notes` list. Keep an office `id` once it exists, because it is stored in the learner's progress and account.

## Invariants

Nothing checks these automatically since the tests were removed (2026-12-07), so keep them by hand: no duplicate ids or slugs, a `check` block points at an existing question, a single or true-false question has exactly one correct option, a multi question has at least two, a true-false question has exactly the options `t` and `f`, a question's `lesson` exists, a `check` block's question is visible at the block's level (a `common` block needs a `common` question), only known visuals, no long dash (en, em, minus sign or horizontal bar), every area has questions for each level it teaches, and enough questions exist to build both mock exams.

## Writing lessons

A full explanation lives in one place. When a second lesson or chapter needs practically the same text, write a short pointer ("Isto kao u lekciji X.") plus only what is new there. Tables, "Zapamti" boxes, cheat sheets, one-line reminders and application examples may repeat a fact. A chapter summary and a first-lesson introduction only say what comes, they do not teach the rules that later lessons own (Lekcija 0 is an overview too). Copy is informal singular and ungendered.

## Reading content

`src/lib/content/` has pure functions over an `ICourse`:

- `getArea`, `subjectOfArea`, `getLesson`, `getLessonsByArea(course, area, level?)` and `getQuestions(course, { area, lesson, level, ids })`. A level filter keeps `common` content plus the chosen level. With `ids`, questions come back in that order. `getLessonsByArea` leaves out lecture 0.
- `getVisibleBlocks(lesson, level)`: level A keeps `common` and `A` blocks; level B keeps every block, and `isBOnly` marks the B ones. The lesson reader always asks for B, so an A learner still gets the B blocks, folded (see [APP-SHELL.md](./APP-SHELL.md)). The A filter is for screens that must leave B content out entirely.
- `continueTarget` in `lib/progress/continue-target.ts` picks the lesson the home and learn banners continue with.
- `courseLessonOrder`, `nextLesson` and `firstUnreadLesson` in `lesson-order.ts`: Lekcija 0 first, then each area's lessons for the level in area order.
- `subjectGroups` and `areaGroups` in `question-groups.ts`: question ids per exam subject (one group for A) and per area, for readiness and weak areas. Subject names are in `voditelj-brodice/subjects.ts`.
- `questionsForExam(course, level, seed)` builds a mock exam from everything except the lecture 0 questions. The same seed always gives the same questions in the same order, and `exam_session` stores the seed and the question ids.
