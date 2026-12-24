# Progress sync

While a learner is signed in, the browser progress store ([PROGRESS.md](./PROGRESS.md)) and the account tables ([DATABASE.md](./DATABASE.md)) are kept in step. The browser store stays the source every screen reads; the account is where progress survives cleared browser data and reaches other devices. Anonymous learners never sync.

## When it runs

A sync run lasts as long as the `_app` layout is mounted. Leaving it (for the landing or a legal page) and coming back starts a new run, which begins with another full sync, one that also pulls the account's attempts and finished exams. When the retries of a failed request run out, one quiet toast says so, once per run, and the next change tries again.

## What is sent

The profile (level, exam date, passed time, driving licence, exam office) goes up with all values and mode `fill` whenever this browser has no saved baseline for the user (the first sync, a damaged baseline, a second account on the same browser), and later with only the changed fields and mode `set`. With `fill` the account keeps its values and local ones fill its blanks; with `set` the learner's new choice wins, clearing included. Only the fields that change are written, so two devices editing different fields keep both edits.

An exam answer links to `exam_session_id` only when that exam belongs to the same user, so a client cannot attach rows to someone else's exam. Every insert is idempotent, so a retry, a double fire or two tabs sending the same rows change nothing and need no lock.

A sync admitted just before the account was deleted cannot bring the profile or the sync counters back: after writing the profile, `mergeProfile` removes both again when the user row is already anonymized.

## Retrying lesson and flag edits

The browser keeps one unconfirmed group of edits per account under `kormilo:mark-sync:v1:` in local storage. It saves the original marks and changes before sending. Before adopting any response, including a download with no local mark edits, the browser stages the returned marks with a random reply ID. The progress store saves that ID with the merged marks. After a crash the ID distinguishes a response already applied from one still waiting, so downloaded marks cannot turn into new local edits. Later edits stay in the progress store and the next request compares them with the confirmed state. Tabs share a Web Lock during the exchange. If storage is blocked, the group lives only in memory. Clearing browser progress also clears the pending edits.

The server stores the highest processed number per account and random browser ID in `mark_sync_cursor`. A transaction advances it and applies the marks together. A repeated or older number skips the writes and still returns the current account state. The number never expires. A deliberate new edit gets another number. This follows the [Replicache push protocol](https://doc.replicache.dev/reference/server-push). Older clients without a number retain the earlier behavior. Deploy migration 0006 before the updated server.

## What comes back

When `applySyncResponse()` adopts the account's answer:

- lessons and flags follow the account, except for changes this device made while the request was on its way (a key added, removed, or removed and added again), which are kept and sent next time, and for one the account never held, because the server does not know that lesson or question; it stays on the device;
- a profile field the learner changed during the request keeps the local value.

## Baseline

The baseline (`sync-baseline.ts`) is this browser's record of what the account held after the last sync. Attempts are tracked by id, so an answer given in the same millisecond as a sent one, or after one stamped by a clock that ran ahead, still goes up, and the answers a new device pulls are not uploaded again. Study days count as synced once sent, even when the server ignored them, because they are never taken back and resending them would never stop. Badges count as synced only when the account returns them, so an id a server dropped as unknown is sent again by a later build that knows it. Lessons, flags and answers work the same way: the server names the questions it does not know (`unknownQuestionIds`), and their answers do not count as synced. The server also lists unknown additions in `unknownLessonSlugs` and `unknownFlagIds`. If another device deletes a known mark between the write and the read, the client accepts the deletion. Once another tab confirms a mark in the shared baseline, an earlier refusal in this tab no longer protects it from deletion. Older servers without those lists leave the client to keep missing additions, which can restore a concurrent deletion. Without `unknownQuestionIds`, a dropped answer still counts as synced. What a server refused, badges included, is sent again only when the next run starts (`refused-items.ts`), because every adopted answer changes the store and would start another sync 3 seconds later. This matters after a rollback of the website, and for an iPhone app whose older course still has a lesson or question we removed. A baseline saved before `attemptIds` existed fails to parse and counts as empty; one saved before the driving licence and exam office fields reads them as null. A removed flag or lesson is one in the baseline but no longer in the store, which is how an unflag on one device reaches the account, and the other device on its next sync. A baseline for another user id, or a damaged one, counts as empty: the next sync sends everything again, which the server ignores, and the profile goes up in `fill` mode.

## Known limits

- Another device's changes do not arrive live. A sync is checked when a run starts, when the browser comes back online and 3 seconds after any change in the progress store (a debounce); a request goes out only when synced data changed, or on a full sync. Lessons, flags, study days, badges and the profile come back with every sync; attempts and finished exams only with a full one.
- A full sync pulls up to 4000 attempts (roughly 800 KB of JSON, estimated) and up to 100 finished exams each time a signed-in learner's sync run starts, newest first.
- A different Google account signing in on the same browser receives the progress left in it (UX research accepted this; sign-out keeps local progress).
- Running exams, oral card boxes, the last opened lesson and exam flags stay on the device.

## Limits

- Request size, checked by `sync-schema.ts` per request: 5000 attempts, 150 exam sessions, 500 lessons, 2000 flags, 1000 study days, and 64 characters per id. Lists that arrive as records are counted before their entries are read, because every bad entry adds an error and enough of them would fill the server's memory. `src/start.ts` answers 413 to any request over 4 MB (`src/lib/http/body-limit.ts`); a first sync with a full browser store was measured at 2.4 MB. Badge ids the server does not know are dropped from the request instead of failing it, and an account stores at most one row per known badge (`BADGE_IDS`, `src/lib/progress/badge-ids.ts`). The client sends the newest study days first, so a longer history goes up over several syncs.
- Per account, the server silently ignores new rows past 20000 attempts, 500 exam sessions, 3660 study days and one row per known badge.
- Per account and UTC day, the server accepts 1500 syncs and 100,000 sent items, where a full sync counts as 500 more (so at most 200 of them), (`sync-allowance.server.ts`, table `sync_usage`), so one account cannot use up the free Turso plan for everyone. A refused sync writes nothing and is neither logged nor counted as an event; the client treats it like any failed sync, keeps the progress in the browser and sends it with the first change after midnight UTC.
- The number of stored answers is kept in `sync_usage.attempt_rows` instead of counted on every sync, because counting reads every answer of the account. It is counted once, on the first new answer after the column was added.
- The server also drops answers to questions that are not in the course, options a question does not have (also inside exams, whose own list of question ids is kept as sent, because the score refers to its length), lesson slugs and flags the course does not know, and study days that are not a real calendar day between 2025-01-01 and tomorrow. Of these, only answers to unknown questions, unknown lessons and unknown flags are kept for another try (see Baseline); a finished exam keeps the answers stored the first time.
- Retries after a failed request wait 5 s, 30 s and 120 s; then one warning toast shows per run. Nothing is sent while the browser is offline, and a sync starts again when it comes back.
