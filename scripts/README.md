# Scripts

The `.mjs` scripts run in Node. The translation scripts also read TypeScript through the alias loader.

- `local-setup.mjs` backs `pnpm local:setup`: copies `.env.example` to `.env.local`, fills `BETTER_AUTH_SECRET` and runs `seed.ts` (migrations).
- `preview.mjs` backs `pnpm preview`: the production build on port 3000 with the local database unless `DB_MODE` says otherwise.
- `checks/check-release.mjs` backs `pnpm check:release`. See [production verification](../docs/DEVELOPMENT.md#verify-a-production-release) for the required access and command.
- `checks/check-spacing.mjs` backs `pnpm check:spacing`: fails on a gap, stack or vertical margin off the five spacing steps.
- `checks/check-nested-surfaces.mjs` backs `pnpm check:surfaces`: warns, never fails, about a bordered, ringed or shadowed surface inside another one.
- `checks/check-i18n.mjs` backs `pnpm check:i18n`: fails on interface text written in code instead of `src/messages`.
- `checks/check-iphone-sign-in.mjs` backs `pnpm check:iphone-sign-in`: signs in, reopens and signs out in the iPhone app's files, with `checks/iphone-bridge.mjs` standing in for the phone ([IOS.md](../docs/IOS.md#sign-in-check)).
- `link-ios-plugins.mjs`: points the iPhone app's native plugins at the installed Capacitor, for the release and the simulator run ([IOS.md](../docs/IOS.md#testflight-and-the-app-store)); run it once after an install.
- `checks/check-messages.mjs` backs `pnpm check:messages`: every message is valid ICU and every language has the keys and placeholders of Croatian.
- `pnpm check:course` runs `checks/check-course.mjs` and the `checks/course-*.mjs` helpers. See [course invariants](../docs/CONTENT.md#invariants) for the catalog, answer, sync and exam checks. This includes translation validation and runs once in `pnpm check`.
- `checks/course-answers.mjs` backs `pnpm answers:confirm`: records the correct answers in the course's `answer-key.json`, which `check:course` compares with the questions.
- `checks/check-content-i18n.mjs` compares raw translations and source hashes. Use `--report` for progress and [the translation workflow](../docs/I18N.md#course-content) for manual hash updates.
- `generate-messages-index.mjs`: writes `src/messages/<locale>/index.ts`; run it after adding or removing a message file (`--check` runs in `pnpm check`).
- `dump-translation-packs.mjs` backs `pnpm i18n:packs`: writes review packs of one language to a folder.
- `lib-load-content.mjs` uses `alias-loader.mjs` to read the selected course and each raw translation. Both the checker and review packs use the same source.
- `generate-pwa-assets.mjs`: one-off generator for app icons, launch screens and shortcut tiles; needs `sharp` installed outside the app.
- `alias-loader.mjs`: the loader that runs the TypeScript scripts below.

The TypeScript scripts use `src/` code:

- `seed.ts` backs `pnpm db:seed`: applies migrations, and with `--demo` the demo learner, to the local database only, never Turso.
- `seed-demo.ts`: writes the demo learner's rows; `seed.ts` calls it.
- `dev-session.ts` backs `pnpm dev:login`: signs the demo learner in locally without Google and prints a session cookie.
- `session-cookie.ts`: signs a session token the way better-auth expects; `dev-session.ts` uses it.
- `env-file.ts`: fills an empty `BETTER_AUTH_SECRET` line without touching other lines; `local-setup.mjs` uses it.

Run a TypeScript script with `node --env-file-if-exists=.env.local --import ./scripts/alias-loader.mjs scripts/<name>.ts`. Node 22.18 or newer strips the types, and `alias-loader.mjs` resolves the `@/` alias and extensionless imports, so scripts reuse `src/` code without a build step. Node type stripping does not support enums, parameter properties or `.tsx` files.
