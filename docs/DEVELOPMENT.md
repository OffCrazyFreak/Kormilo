# Development

## Setup

1. Use Node 22.18 or newer (`.nvmrc` says 22; `engines` in `package.json` sets the floor) and pnpm 12.18 (pinned as `packageManager`). Scripts need 22.18 because that is the first Node 22 release that strips TypeScript types by default; the alias loader also needs `module.registerHooks` (22.15).
2. Run `pnpm install`. Its `prepare` script runs `git config core.hooksPath .githooks`, which turns on the commit message hook.
3. Run `pnpm local:setup`. It creates `.env.local` from `.env.example` when missing, fills an empty `BETTER_AUTH_SECRET` with a random value, and builds `local.db` from the migrations (add `--demo` for a demo learner with some progress). It never overwrites a value you set, so run it again whenever you like. Every variable is optional for local work: without Google credentials the app runs and only sign-in is off (every sign-in button is hidden or replaced by a note, see [ACCOUNTS.md](./ACCOUNTS.md)).
4. Run `pnpm dev` (http://localhost:3000). For sign-in, fill the Google values in `.env.local` and add `http://localhost:3000/api/auth/callback/google` to the Google OAuth client.

## Environments

| Where | Command or URL | Database | Sign-in |
| --- | --- | --- | --- |
| Local dev | `pnpm dev`, port 3000 | `local.db` | On with Google credentials in `.env.local` |
| Local production build | `pnpm build`, then `pnpm preview`, port 3000 | `local.db` (`DB_MODE` defaults to `local` in the script) | Same as local dev; all four auth variables are required, as in production |
| Netlify deploy preview | `deploy-preview-<PR>--einstruktor.netlify.app` | none | Off: Netlify sets the variables for production only, and Google accepts only exact redirect URIs, so a changing preview URL cannot sign in |
| Production | https://einstruktor.netlify.app | Turso | On |

## Database switch

`resolveDbConfig()` in `src/db/config.ts` picks the database for the app, `drizzle.config.ts` and scripts:

- `DB_MODE` unset, empty or `local`: the file `local.db` in the repository root (gitignored).
- `DB_MODE=turso`: `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN`; with either missing, the app server turns sign-in and sync off and scripts throw.

In a production build (`pnpm build`, then Netlify or `pnpm preview`) an unset `DB_MODE` never falls back to the local file: the database stays unopened and sign-in and sync are off. Netlify sets `DB_MODE=turso`; `pnpm preview` sets `DB_MODE=local` itself unless you export another value.

Turso credentials in `.env.local` do nothing on their own, so `pnpm dev` and `pnpm db:push` stay local. Set `DB_MODE=turso` only in Netlify, or for a deliberate one-off command such as `DB_MODE=turso pnpm db:migrate`. A shell variable beats `.env.local`.

`src/lib/server-env.ts` validates the auth variables with zod, and `src/lib/auth/sign-in-settings.ts` combines them with the database check on the first request that needs them, never during `pnpm build` or at import. A production server without `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` or a complete database setting still serves every anonymous page with sign-in and sync off, and logs one line naming the missing variables (names only, never values), for example in the Netlify function log.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server on port 3000; it stops instead of moving to another port when 3000 is taken, because local sign-in expects that URL |
| `pnpm dev:login` | Signs the demo learner in locally without Google and prints a session cookie; refuses any database but a local file |
| `pnpm local:setup` | First start on a fresh clone: `.env.local`, secret and `local.db` |
| `pnpm build` / `pnpm preview` | Production build into `dist/` and a local preview of it on port 3000 with `DB_MODE=local` unless set |
| `pnpm check` | Biome, `tsc --noEmit` and `tsc -p src/sw` (the service worker); the gate before every PR and in CI |
| `pnpm dead-code` / `pnpm code-audit` | Fallow: unused files, exports, types and dependencies, and an audit of what a change adds (complexity, duplication). CI runs `pnpm dead-code` after `pnpm check` and fails the PR on unused code. `.fallowrc.json` skips the shadcn `src/components/ui` folder, the visuals' `fromVisualProps` convention, and adds the manual PWA asset script as an entry point |
| `pnpm lint` / `pnpm format` | Biome lint alone, or Biome format that writes its fixes |
| `pnpm db:seed` | Apply the migrations in `drizzle/` to `local.db`; `--demo` adds a demo learner. Refuses any database but a local file |
| `pnpm db:push` | Apply `src/db/schema/` to the selected database without a migration, for quick local experiments |
| `pnpm db:generate` / `pnpm db:migrate` | SQL migrations, for Turso once it is live |
| `pnpm db:studio` | Drizzle Studio |

TypeScript scripts in `scripts/` run with plain Node through `scripts/alias-loader.mjs`; see [scripts/README.md](../scripts/README.md).

## UI components

Use the shadcn component from `src/components/ui/` wherever one exists (Button, Tooltip, Select, RadioGroup, Progress, Skeleton, Label, Input, Sheet, Dropdown Menu, Alert Dialog, Switch, Sidebar, Toaster) instead of a hand-styled element; restyle it with `className` at the call site, and add a missing one by hand in the style of the existing files, importing from `radix-ui`, without changing `package.json`. A label around a `RadioGroupItem` passes Biome's label rule (`biome.json` lists it as an input). Native elements stay where the docs say so: the quiz answers are native radios and checkboxes ([APP-SHELL.md](./APP-SHELL.md)), folds are native `details`, and fixed or segmented bars animated with `scaleX` (reading progress, practice and exam top bars, readiness bars) stay plain divs.

## Tests

The repository has no automatic tests: the owner had them removed on 2026-12-07. `pnpm check` is Biome and `tsc --noEmit` only, so check a change by running the app. Rules the old content test enforced (unique ids and slugs, one correct option per single or true-false question, a visible question behind every `check` block, no long dashes in copy) are now kept by hand, see [CONTENT.md](./CONTENT.md).

## Git hooks

`.githooks/commit-msg` checks the commit template from `AGENTS.md`: a `type(scope): Summary` subject of at most 72 characters, no em or en dashes and no attribution trailers. `.githooks/post-checkout` passes the event on to a global hook if you have one. Never skip the hooks with `--no-verify`.

## Security headers

Netlify applies the `[[headers]]` block of `netlify.toml` to static files only. Pages, server functions and `/api/auth/*` are rendered by a function and get their headers from the global request middleware in `src/start.ts`, which sets the list in `src/lib/security-headers.ts` on every response (a redirect or any response with immutable headers is copied first). Both lists stay equal: `security-headers.test.ts` reads `netlify.toml` and fails when they differ. `src/start.ts` also lists the CSRF check for server functions: Start adds that check by itself only while the file defines no middleware, and `start.test.ts` fails when it is missing. Responses built outside the middleware (the error response of a failed server function) carry only Netlify's `nosniff`. To change a header, edit both files. A second `[[headers]]` block in `netlify.toml` gives `/assets/*` (Vite's content-hashed files) a one-year `immutable` cache, so repeat visits on a weak connection reuse them without a round trip; HTML is not cached. In `pnpm dev` the Netlify plugin also emulates `netlify.toml`, so to check the middleware alone, change a value in `security-headers.ts` only and see that the response carries it.

## Netlify head comment

On the live site Netlify inserts an HTML comment and a line break at the start of `<head>`. React found that stray text, threw hydration error #418 on every page and rendered the page again in the browser. `src/routes/__root.tsx` therefore runs a small inline script in `<head>` that removes Netlify comments and blank text nodes before hydration. The comment is not there locally or on deploy previews, so to test it run `pnpm build`, `pnpm preview` and put a small proxy in front that adds the comment after `<meta charSet="utf-8"/>`; the browser console must stay free of `Minified React error #418`.

## Netlify dev workaround

`vite.config.ts` passes `dev: { edgeFunctions: { enabled: false } }` to the Netlify plugin. Its local edge function emulator starts Deno with `--allow-scripts`, which current Deno releases reject, and `pnpm dev` crashed with "Could not establish a connection". The app has no edge functions, so nothing is lost. Remove the option once netlify/primitives PR 790 (drop the flag) is released; netlify/framework-adapters issue 67 tracks the bug.

## Line endings

`.gitattributes` keeps LF in the working copy. Without it, a checkout with `core.autocrlf=true` (common on Windows and on NTFS drives) writes CRLF files that Biome rejects.
