# Practice and oral cards

Practice reads questions and study cards from `src/content` through `src/lib/content`, and writes answers and grades to the local progress store ([PROGRESS.md](./PROGRESS.md)). The shared logic (pool, search params, session, decks) lives in `src/lib/practice`, because the app shell reads it for the sidebar badges.

`/vjezba?sheet=<mode>` opens that mode's set-up sheet on the hub; it is how the sidebar links reach it. A mode with nothing to practise leaves the sheet shut, like its card.

## Set search params

An unknown value in a set's search params falls back instead of failing, so an old or hand-edited link still opens a set.

The oral deck links and the route guard share `ORAL_DECK_IDS` in `src/content/active-course.ts`. The practice hub hides the oral deck entry when the course has no study cards.

Practice links use the area and subject IDs from `src/content/active-course.ts`. Route validation needs only these IDs, so it can reject an unknown area without loading questions. A mistyped area falls back to an unspecified area as before.

## Modes

In Pogrešni odgovori a question enters when an answer is wrong and leaves after right answers in two later sessions; a right answer in the same session as the mistake does not count, because it comes straight after the explanation. Exam answers count too.

Slaba područja lists the areas below 70 % over the last 20 first answers with at least 5 answers (`weakAreaSlugs` in `practice-pool.ts`, mock exam answers included). The hub card says how many areas that is and names them; the sheet names them too, and the set draws from all their questions.

## Running a set

With `feedback=end` "Provjeri" becomes "Dalje" and moves straight on, and the result waits for the end. Each answer is recorded at once with `recordAnswer` as mode `practice` and one session id per set, so it moves the Leitner box, counts towards the study day and feeds readiness.

## Continuing where you left off

A running practice set and an oral card session are saved in the tab's session storage (`src/lib/session/session-snapshot.ts`, keys `kormilo:session:practice:<JSON of the set's search params>` and `kormilo:session:oral:<deck>:<asAskedOnly>`). The back button, a menu link or a reload brings the same questions or cards back at the same position, with the picked answer. A set is dropped when it is finished, when the learner leaves on purpose (the "Izađi" button or the close X), or when a saved question or card no longer exists. Answers themselves are always saved in the progress store when they are checked; only the set's order and position live in the snapshot. Mock exams resume from the progress store ([EXAM.md](./EXAM.md)), and an unfinished lesson scrolls to the saved reading position when it is opened (`useResumeReading`), unless the router already restored a scroll position.

## Answer order

`QuestionView` shows the options through `displayOptions()` (`src/lib/content/option-order.ts`): a fixed shuffle per question, seeded by the question id, so a question always looks the same in practice, the exam, the lesson check and the review. The content lists the right answer first in most single-choice questions so showing the options as written taught "pick the first one" and inflated accuracy and readiness. True/false questions skip the shuffle and keep "Točno" before "Netočno".

After checking, a question with several right answers shows an unticked right one with a dashed outline, an empty box and "Nedostaje u tvom odgovoru", so it does not look ticked.

## Oral cards

The 116 study cards (41 from pages 1 to 5 of the owner's document and 75 from the lists on pages 6 to 8) are grouped by the exam subject of their area; an A learner sees only common and A cards. We wrote every model answer from our lessons and the rules in force; none is copied from the document. No card shows where it came from. "Znam" and "Ne znam" move a card between the three Leitner boxes. A card or question missed today stays in box 1 until tomorrow even when the next answer is right, because the answer was just shown, so it still counts as one to review today (`nextLeitnerEntry`). Owner's decision, 2026-12-24. Card grades do not count towards the study day.

Every card is in exactly one part of the deck stats (`deckStats`): `unknown` (box 1: last graded "Ne znam", or missed earlier today and known since), `due` (box 2 or 3 and the wait is over), `waiting` (box 2 or 3 inside the wait) or `fresh` (never graded), so the parts add up to the deck size. The sidebar badge, the hub and the home dashboard show `toReview`, the unknown and due cards together.

The round summary ("Kraj kruga") is saved with the round, so a reload keeps it. Leaving the summary by any route, the close X or "Ponovi" ends the saved round (a cleanup that a reload does not run).

While questions or cards run, the top bar title is the page's h1; the end, empty and summary screens have their own.

The document often lists only a topic heading or a note ("Kompas", "Rad na karti: ..."). For 90 of the 116 cards the prompt is a question we wrote from that heading and the card carries `reworded: true`; the other 26 keep the document's own question. Written practice questions are all our own (`source: "original"`), none comes from the document.

## Project support

The first support prompt appears after a question set or oral round once an answer, lesson, card review or recorded practice finish is at least a week old. The next prompt waits at least seven days from the previous showing. It skips offline practice and learners who marked their real exam as passed. A practice result offers either support or sign-in, so closing one never opens the other.

The browser keeps these times in the existing progress field `dismissedNudges`. They stay on this device. Both dialogs explain that a €3 coffee supports Kormilo and all the creator’s other apps. Opening Ko-fi sends the learner to a new tab and tells Kormilo nothing about payment.
