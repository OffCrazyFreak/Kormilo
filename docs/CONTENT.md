# Content

Course content is typed data in `src/content/`, so adding a topic needs no new UI code and no database change.

## How the app selects a course

Each build has one course. Its small definition in `src/content/active-course.ts` supplies the folder name, ordered area IDs, introduction link, subject IDs and badge associations. Practice links and navigation can read it before a learner opens a lesson. No environment variable or database row selects a course.

Use `defineCourse` to supply optional material. Missing study cards, recurring topics, first aid lesson and card IDs, and offices become empty lists. Supply an office list and its verification date together. Choose subject badge IDs and oral decks in `active-course.ts`. Preserve badge IDs that learners have earned. Select matching exam and readiness rules through `active-assessment.ts` (see [EXAM.md](./EXAM.md)).

`base-course.ts` points to the original catalog for the seed, server checks, sitemap and visual gallery. `active-course-loaders.ts` lists the area and full translation files separately so [Vite can split downloads](https://vite.dev/guide/features.html#dynamic-import). When replacing the course folder, change those import paths along with the definition. Keep the area loader free of lessons and questions. The service worker separately caches the base course for offline reading.

`src/lib/content/load-course.ts` shares pending downloads by language. If a download fails, the next request can retry. Search uses the loaded lessons and glossary. The server validates progress against the original lesson and question IDs, so translations must keep them unchanged.

## Adding an area

1. Register the URL identifier once in `AREA_SLUGS` at the intended position. Its position determines the displayed order and the order in which questions enter the exam pool. Moving an existing entry can change a seeded draw.
2. Supply the metadata in `areas/<slug>/area.ts` and bind it under that ID in `areas-index.ts`. Supply the lessons and questions in the same folder and bind both in `index.ts`. The base and translated lists derive each position from the same IDs. TypeScript checks that the two maps cover every ID and that the supplied data belongs to that area.
3. Add the translated area to each language’s `areas.ts`, and include translated lessons and questions in the language’s `index.ts`. Follow [I18N.md](./I18N.md) for review and source hashes.
4. Run `pnpm answers:confirm` once the new answers are checked, then `pnpm check`. Verify the sidebar link, a lesson title search, a practice link with the new area and the sitemap. None of these needs a new route for an existing lesson block type.

## Files

- `types.ts`: Biome formatting is switched off for this file in `biome.json`, because it started as a copy of the shared schema.
- `voditelj-brodice/`: the first course. Each of its ten areas is a folder `areas/<slug>/` with `area.ts`, `lessons.ts` and `questions.ts`. Next to them: `lecture-0.ts` (the common intro lesson, in the `propisi` area), `subjects.ts` (the exam subjects), `areas-index.ts` (area data without lessons or questions, for small pages), `recurring-topics.ts`, `exam-offices.ts`, `localize.ts` (swaps in a translation, see [I18N.md](./I18N.md)) and `index.ts` (builds the whole course).
- `voditelj-brodice/study-cards*.ts`: the study cards follow the topics of the owner's question and answer document, but every answer is ours, written from our lessons and the rules in force. `study-cards.ts` holds pages 1 to 5, where we reworded every prompt; the other `study-cards-*.ts` files hold the lists on pages 6 to 8, where each prompt is the document's own question or one we wrote from its heading. `correction` says where the document and older scripts are out of date. The closing tip of the document (advice on which script to study from) is not in the app, on the owner's decision.

Every lesson, block and question has a `level` (`A`, `B` or `common`), and every lesson and question also has a `source` (`original` or `qa-doc`), so imported material can be found and removed later. A study card has a `source` of `qa-doc-question` (the topic comes from the document, the answer is ours). A card with `reworded: true` has a question we wrote from a topic heading in the document, and every prompt we write must end with a question mark. The learner never sees the source: no screen shows a badge or a note saying where a question or card came from, because the app must hold everything the learner needs.

The glossary terms are described in [SEARCH.md](./SEARCH.md).

## Where the facts come from

Current law beats the scripts, and the newest script (Diverso Impex 2025) beats the older ones (Motobajs, Nika Nautika). The law the content follows: Pravilnik o sigurnosti pomorske plovidbe (NN 52/25, amended by NN 40/26), Pravilnik o brodicama, čamcima i jahtama (NN 13/20, 52/20), Pravilnik o uvjetima i načinu održavanja reda u lukama (NN 72/21, port bans), Pravilnik o pomorskom peljarenju (NN 52/25, the pilot flag H) and the Pomorski zakonik. Advice with no rule in force behind it (for example landing passengers before refuelling) is worded as good practice, never as a rule. When a script still teaches the old rule, the lesson says so in a `source-note` block and the card in its `correction`. In December 2026 all 116 cards were compared with the three scripts, the owner's notes and the lessons, and the gaps found were filled (flags, anchor weight, anchor knot, harbour entry in a beam sea, equipment by navigation area, sea zones, simplex and duplex, chart symbols, the 70 m mooring distance). Re-check these Pravilnici on Narodne novine before every release, because a rule change turns a lesson wrong without any code change.

Two diver rules look alike and are different objects (checked on Narodne novine 2026-12-13): the buoy a diver tows on the surface is yellow or orange, at least 30 cm (Pravilnik o redu u lukama, NN 72/21, art. 51), and the buoy that marks the dive site is orange or red, at least 30 cm (Pravilnik o obavljanju podvodnih aktivnosti, NN 47/99, art. 4). Lessons, cheat sheets, cards and glossary keep them apart.

The towing rope in the equipment list is "uže za tegalj" in the regulation itself (Pravilnik o brodicama, čamcima i jahtama, NN 13/20, Dodatak, točka 4.1.4 and the equipment table: "Uže za tegalj duljine koja odgovara četiri duljine brodice"), so the lessons and cards keep that wording. "Tegljenje" is the act of towing, as in "svjetlo za tegljenje".

The engine overheating card says to stop the engine if cooling water stops flowing, the temperature keeps rising or the overheating warning stays on. An outboard can still overheat while water flows from the tell-tale. Checked on 2026-12-16 against the [Mercury Marine owner’s manual](https://servicelit.mercurymarine.com/mnetdata/SERVICE/MERMAR/OWNER/01/10126010.PDF#page=42) and the [Yamaha owner’s manual](https://outboards.yamaha-owners-manuals.com/om/LIT-18626-12-45.pdf#page=53).

The navigation lessons and questions follow articles 6, 26, 28 and 46 of Croatia’s navigation safety regulation for engine propulsion, navigation lights and the warning at harbour entrances. The spark-plug question describes a common cause of misfiring in a two-stroke engine. Petrol outboards can also use fuel injection. Checked on 2026-12-16. [Narodne novine, NN 52/25](https://narodne-novine.nn.hr/clanci/sluzbeni/2025_03_52_685.html) · [Yamaha on two-stroke fuel injection](https://global.yamaha-motor.com/design_technology/technology/electronic/002/)

On 2026-12-21 the equipment lesson and matching cards were updated in all six languages. Annex 10, point 4.1.12(7), requires a radar reflector for boats with a maximum speed over 20 knots in areas IIIc through I. The same point also specifies boats navigating at night and in reduced visibility, with no area stated. The reflector row in tables 4.2-1 and 4.2-2 leaves area IV blank. For safety, the lesson recommends carrying a reflector in any area when either condition applies. The tables also list one floating smoke signal in II and two in I. Points 4.1.23 to 4.1.28 cover carbon monoxide detection below deck. Tables 4.2-1 and 4.2-2 set the 2026-12-31 emergency power deadline for new and existing boats with propulsion equipment installed below deck in areas I and II. [Narodne novine, NN 52/20, arts. 5 and 6](https://narodne-novine.nn.hr/clanci/sluzbeni/full/2020_04_52_1047.html)

The coastal lesson, cards and practice explanations now cover the distance exceptions for harbour entry and departure, anchoring, coming alongside the shore and fairway geometry. The 150 m shore band and the 100 m fence band cover vessels from 15 m to under 30 m, and the 300 m bands include vessels exactly 30 m long. Seaplanes also have a 100 m fence limit under the 2026 amendment. NN 52/25, art. 53(9), point 4, requires the vessel to stay at least 50 m from the fence throughout its swing at anchor. The natural bathing area question asks for the general swimming limit. The lesson distinguishes special permission for organised sports, water where the shape of the bathing area prevents navigation, and the conditions for swimming from a safely anchored vessel. Question IDs and answer keys are unchanged. Checked on 2026-12-21. [Narodne novine, NN 52/25, art. 49](https://narodne-novine.nn.hr/clanci/sluzbeni/2025_03_52_685.html) · [NN 40/26, art. 3](https://narodne-novine.nn.hr/clanci/sluzbeni/2026_04_40_495.html) · [NN 72/21, art. 53](https://narodne-novine.nn.hr/clanci/sluzbeni/2021_06_72_1358.html)

The flag lesson and card explain the general flag duty for Croatian small boats inferred from the penalty in art. 1003(2). Courtesy flag practice abroad depends on the coastal state's rules and customs. Exact placement and daylight hours are explicit in the regulation for ships and yachts. Their application to small boats remains unclear. The 2019 Maritime Code amendment added foreign small boats to art. 66(2), which requires both flags in Croatia's territorial sea and internal waters except during innocent passage. Art. 54 of that amendment moved art. 132(11) to art. 132(10), which is the exam fee reference below. Checked on 2026-12-21. [Narodne novine, NN 126/07, arts. 1, 2 and 4](https://narodne-novine.nn.hr/clanci/sluzbeni/full/2007_12_126_3597.html) · [NN 17/19, arts. 19, 54 and 70](https://narodne-novine.nn.hr/clanci/sluzbeni/2019_02_17_360.html)

## Exam fee and course price

The landing page lists the Croatian-language exam fees without a footnote. Keep its amounts in `features/landing/constants/landing-content.ts` in sync with `lecture-0.ts` and the five translated intro lessons. Only the lesson dates the fee check (2026-12-28). The payment step directs candidates to the office handling their application. Do not copy payment references from sample slips.

The Croatian application forms published by Sea Master Class give [A at 23.23 EUR](https://seamasterclass.com.hr/cms/wp-content/uploads/2026/06/VB-kategorije-A-HR-1.pdf), [B at 58.40 EUR](https://seamasterclass.com.hr/cms/wp-content/uploads/2023/01/MOLBA-VB-KATEGORIJE-B.pdf) and [supplementary radiotelephony at 19.24 EUR](https://seamasterclass.com.hr/cms/wp-content/uploads/2023/01/MOLBA-DOPUNSKA-RTF.pdf). B already covers radio. The supplementary exam is separate. Article 132 of the Maritime Code delegates the fee amounts to the minister. The lesson also lists the foreign-language fees, A 42.47, B 108.83 and supplementary radiotelephony 34.51 EUR, as reported by a learner on 2026-12-28 and added by owner decision. No official source was found. They equal 320, 820 and 260 HRK at 7.5345. [Sea Master Class](https://seamasterclass.com.hr/kako-poloziti-ispit-za-voditelja-brodice-b/) gives the same B fee but 43.47 for A. The earlier school estimates for A were 23.23 EUR (Nautika klub) and about 25 EUR (YCZ). The optional private course estimate remains 100 to 350 EUR based on Nautika klub (150), Sea Master Class (210 or from 95 for individuals) and Nautly (150 to 350).

[NN 27/05](https://narodne-novine.nn.hr/clanci/sluzbeni/2005_02_27_472.html), articles 51, 52, 70, 73 to 77 and 81(2), [NN 57/06, article 22](https://narodne-novine.nn.hr/clanci/sluzbeni/2006_05_57_1361.html) and [NN 13/20, articles 37 and 48](https://narodne-novine.nn.hr/clanci/sluzbeni/2020_01_13_223.html) cover ages, vessel limits, areas and bareboat hire. The 18 m yacht limit follows article 81(2) with the substitution in article 48(2). Article 63 of NN 27/05 requires written proof of passing first aid elsewhere. The office decides whether a driving licence suffices. The switch affects practice, mock exams and readiness. Lessons stay open for review.

### Navigation examples checked on 2026-12-27

[NN 52/25, articles 26 and 33](https://narodne-novine.nn.hr/clanci/sluzbeni/2025_03_52_685.html) distinguish vessels under 7 m with a maximum speed of at most 7 knots, vessels under 12 m and vessels of 50 m or more. The additional grounding lights and shapes are optional under 12 m. For [sector lights](https://www.iala.int/product/g1041/), learners check the chart, position and hazards before changing course. For [anchoring](https://www.uscgboating.org/assets/1/AssetManager/Boaters-Guide-to-Federal-Requirements-for-Receational-Boats-20231108.pdf#page=40), measure vertically to the bow roller, including its height above water.

## Mock exam format

The real exam is oral and has no official question count, so the app runs its own simulation, set in `examFormats` of the course.

## Recurring topics

`voditelj-brodice/recurring-topics.ts` lists the topics that candidates report being asked at (nearly) every oral exam. The radio topic was added on 2026-12-07 after a research pass over about 28 candidate reports (radio came up in 12, spelling in 5); the same pass found knots asked at some offices and not at others, so treat that topic as examiner-dependent. Shore distance and swimmers (distance from the coast by vessel length, planing beyond 300 m, bathing areas, swimmers inside the fence or within 100 m of a natural beach) was added on 2026-12-08 from the owner's own exam on 2026-12-07 and two 2025 candidate reports (one forum post and one video comment, neither gave figures); treat it as a guide. The list comes from candidate reports, not from an official source, so it is a guide to what to practise first and never a promise about the real exam.

The list drives the badge "Redovito na ispitu" on those questions and cards, the guaranteed share in every mock exam draw ([EXAM.md](./EXAM.md)), and the oral deck "Redovito na ispitu", where recurring cards also come first inside every other deck. A topic keeps its questions in one area so a B exam draws them inside one subject. Keep every id real, let no two topics share an id, and leave each subject room for questions outside the topics (the fixed share must stay below the 8 questions a B exam draws per subject).

## Exam offices

`voditelj-brodice/exam-offices.ts` lists the places the exam is held. Their short candidate notes, each with when it is from and a `source` link, were collected on 2026-12-07 from public candidate posts and one course ad (`EXAM_OFFICES_CHECKED_ON`). They are unofficial and depend on the examiner, and the card says so. Keep an office `id` once it exists, because it is stored in the learner's progress and account.

## Invariants

Run `pnpm check:course` before publishing. It loads the original and translation files without a database or browser. The same check runs once inside `pnpm check`. Fix the first reported item and rerun. The checker stops before building lookup tables when raw IDs collide and before drawing exams when references are broken.

- Keep unique IDs or slugs within each collection and unique option IDs within a question. Keep the area order, subjects, common introduction and server sync IDs consistent with the active course.
- Give each area practice questions for each level it teaches. A lesson check must link back to its lesson and be visible at the block's level. A common block needs a common question. Glossary entries can point across areas. Use registered visuals and the allowed source and level tags.
- Single and true-false questions have exactly one correct answer. True-false options are `t` then `f`. Multi questions have at least two correct answers. Keep question and option IDs, selectable answers and exam totals within the account sync limits.
- Give a recurring topic questions from one area. Its cards can come from several areas. No question or card may belong to two topics. Reserve fewer places than the draw size. A topic with no candidates for a category has no quota there. An exemption cannot reduce an applicable topic below its quota.
- `voditelj-brodice/answer-key.json` lists the confirmed correct options of every question. A question whose correct options differ from the list, a new question and a removed one all fail the check, because a wrong answer marked as correct in every language is otherwise valid data. Check the answer against its official source, run `pnpm answers:confirm` and commit the changed list with the question, so the review shows each changed answer. The app never reads the list.
- The checker uses the selected course rules to count distinct eligible questions for A, each B subject and B with the first aid exemption. It also draws each scenario twice with seeds 1, 2, 42 and 100 to compare order, membership, group sizes and quotas.

The list holds option IDs, not texts. Swapping the texts of two options changes the right answer without changing the list; the translation check reports it as changed Croatian text.

Review facts, answer meaning, sources, wording and translations by hand. Avoid long dashes in copy, including the minus sign and horizontal bar. A structural check cannot tell when a changed question under an existing ID would change a saved answer's meaning.

## Writing lessons

A full explanation lives in one place. When a second lesson or chapter needs practically the same text, write a short pointer ("Isto kao u lekciji X.") plus only what is new there. Tables, "Zapamti" boxes, cheat sheets, one-line reminders and application examples may repeat a fact. A chapter summary and a first-lesson introduction only say what comes, they do not teach the rules that later lessons own (the intro lesson is an overview too). Copy is informal singular and ungendered.

## Spelling letters and digits on the radio

Letters and digits are written with the official ITU code words (Charlie, Nadazero, Novenine, ITU Radio Regulations Appendix 14) in every language, because the code is the same everywhere. The lessons and the phonetic-alphabet visual never respell a digit (no "Najn", "Ziro") and show no second copy of the same word; only the letters keep a Croatian pronunciation column. Exam questions write digits by their first half (nada, nove); the lesson says so once and the visual shows it as a labelled hint, so keep question texts as they are.

## Exam facts that older material gets wrong

The VHF diagram shows 55 numbers in two ranges (1 to 26 and 60 to 88). [CEPT, pages 8 and 9](https://docdb.cept.org/download/4518#page=8) describes the transition from duplex 27 and 28 to simplex 1027 and 1028 and digital ASM 1 and 2. [Plovput](https://www.plovput.hr/radijska-sluzba/emitiranje-msi-informacija) still lists Ch 28 for Split and Dubrovnik safety broadcasts. "Hr" is not a seabed letter (INT 1 puts a hrid under rocks, K 10). The Stožer in Zagreb no longer exists in the SAR service (Uredba NN 28/24, čl. 4 and 13). The Š rule in the radio spelling is our own convention, since the ITU table has only 26 letters.

## Reading content

The lesson reader, the only caller of `getVisibleBlocks`, always asks for level B, so an A learner still gets the B blocks, folded.
