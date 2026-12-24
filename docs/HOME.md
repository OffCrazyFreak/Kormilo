# Početna

Početna (`/pocetna`) answers "what now?". The proof (every subject, exams, badges) lives on Napredak ([PROGRESS.md](./PROGRESS.md)). The page is a flat column of sections on the page background, divided by hairlines; the only surfaces are the dark band and the amber banner of a running exam. The page, dashboard and skeleton live directly in `src/features/home/components/`. That folder groups the band and its controls in `band/`, the exam banner and date controls in `exam/` with the office notes, and the plan rows and weekly study section in `plan/`.

## States

`HomePage` shows the welcome (`FirstVisit`) until there is a first answer, a graded oral card, a finished lesson, a running mock exam or a passed mark (`hasStarted`). Choosing a category or an exam date does not end it, because that left a new learner with empty gauges. After that it shows `HomeDashboard`.

Without a chosen category the page is built for B (`useProgress` returns B). Every state names it: the band has "Kategorija B" with a "Promijeni" link to Preference.

## The band

`DashboardBand` holds the exam date, the countdown, one sentence for the stage, the category, today's goal and the run of study days as plain facts, and the buttons. The first button is the primary one:

1. A running mock exam (`activeExamSession`) shows the amber `ExamBanner` above the band with the time left (`useExamClock`, the same clock as the exam), the answered count and "Nastavi ispit". The band's own button then steps back to an outline. When the exam's time is up the banner offers "Pogledaj rezultat" and the band keeps its filled button (`isExpired`).
2. From 14 days before the exam on, the first plan row, written with its subject ("Vježbaj najslabiji predmet: Pomorska plovidba").
3. Otherwise the next lesson (`continueTarget`), or "Idi na vježbu" when every lesson is done.

In the plan tiers the next lesson stays as a second outline button all the way to the exam day. With no exam date the band shows the next lesson as its title and "Kad polažeš? Postavi datum", which links to Preference. With a past date and no passed mark it asks how it went and links to "Postavke ispita" (`/preference`); once passed it congratulates and drops the streak.

## Plan tiers

`planTier(daysLeft, passed)`:

- More than 14 days (`far`): the band says how many lessons are left and, only with a date, the pace (lessons left divided by days left, rounded up). The left column is "Što vježbati".
- 8 to 14 days (`soon`): the first row is practice of the weakest subject, then "Nakon toga" lists the first mock exam.
- 7 days or fewer (`final`): `PLAN_ROWS` gives due review (when something is due), the weakest subject, a mock exam and the oral cards if the learner's category has any. The first row is the band's button, the rest are numbered from 2 under "Nakon toga". The due counts are computed only in this tier.

In the two plan tiers the weakest subject is already a plan row, so the left column does not repeat it and the right column shows "Spremnost" (the verdict sentence and a link to Napredak) above "Ovaj tjedan".

## Sections

- "Što vježbati" (`PracticeFocusSection`): the overall label, the weakest subject as a shared `SubjectLinkRow`, an outline button that practises it, and under it the areas below 70 % with at least 5 answers (`weakGroups`, at most 3, across all subjects). The five-bar list is on Napredak only.
- "Ovaj tjedan" (`WeekSection`): the seven dots (`StudyWeek`, shared with Napredak), the lessons count and a thin line for the share done. The counts include the intro lesson, so they match Napredak and /lekcije.
- Office notes (`OfficeNotes`): only for a chosen office and only from 14 days before the exam to the exam day.

## Desktop

From `lg` the band spans both columns, the left column is "what now" and the right one is the narrow status, separated by a hairline. On phones it is one column in the same order.

## Traps

- Everything on the page reads real progress; nothing is invented. The pace needs a date and unread lessons.
- `ExamBanner` ticks once a second, so it is its own component and the rest of the page does not re-render.
- The exam clock and timer helpers live in `src/hooks/use-exam-clock.ts` and `src/lib/exam/exam-timer.ts` because both the exam and Početna use them.
