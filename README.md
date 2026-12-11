# Kormilo (WIP)

## Description

Kormilo je web aplikacija za ucenje i pripremu ispita kroz kratke, jasne i vizualno zanimljive lekcije te vjezbanje pitanja. Umjesto suhoparnog citanja skripte, gradivo je podijeljeno na manje cjeline, objasnjeno jednostavnim jezikom, uz vizuale, primjere i provjere znanja.

Prva verzija pokriva ispit za **Voditelja brodice A i B kategorije**. Arhitektura je zamisljena tako da se kasnije lako prosiri na druga podrucja (autoskola, matura, faks kolegiji, certifikati).

Fokus prve verzije: banka pitanja (vjezbanje + simulacija ispita + "spreman za ispit" mjerac), uz vizualne lekcije za teme koje su prirodno vizualne (svjetla, plovne oznake, pravila mimoilazenja).

## Link

_(uskoro)_

## Visuals

_(uskoro)_

## Tech stack

- **Core:** TanStack Start (React, file-based routing), TypeScript, pnpm
- **Auth:** Better Auth (Google login only) + `tanstackStartCookies`
- **Database:** libSQL + Drizzle ORM / Drizzle Kit; a local SQLite file in development, Turso in production
- **UI:** Tailwind CSS v4, shadcn/ui (Radix), Motion, lucide-react
- **Validation:** Zod
- **Tooling:** Biome (lint/format), React Compiler
- **Deploy:** Netlify

Exact versions are in `package.json`.

## How to run

### Prerequisites

- Node.js 22.18+ and pnpm

### Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create the local env file and the local database in one step:

   ```bash
   pnpm local:setup
   ```

   It copies `.env.example` to `.env.local`, generates `BETTER_AUTH_SECRET`, applies the migrations to `local.db` (add `--demo` for a demo learner) and never overwrites a value you set. Run it again any time. The app works without anything else; only Google sign-in stays off until you add credentials:

   - `BETTER_AUTH_URL` - keep `http://localhost:3000` for development; in production it is the site address, for example `https://kormilo.eu`
   - `BETTER_AUTH_SECRET` - generate with `pnpm dlx @better-auth/cli secret`
   - `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` - from Google Cloud Console. Authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
   - `DB_MODE` - leave it `local` (or unset) for development, which uses `file:local.db`. Turso is used only with `DB_MODE=turso`, even when `TURSO_DATABASE_URL` / `TURSO_AUTH_TOKEN` are filled in.
   - `VITE_SENTRY_DSN` / `SENTRY_DSN` - optional; leave them empty and Sentry stays off. See [docs/SENTRY.md](docs/SENTRY.md).

3. Start the dev server:

   ```bash
   pnpm dev
   ```

   App runs on http://localhost:3000

### Local sign-in

Fill `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local` (the same Google OAuth client as production works) and add `http://localhost:3000/api/auth/callback/google` to its Authorized redirect URIs in https://console.cloud.google.com/auth/clients. Restart `pnpm dev`. Local sign-in uses `local.db`, never Turso.

To try signed-in screens and sync without Google, run `pnpm local:setup --demo` once and then `pnpm dev:login`. It signs the demo learner in on `local.db` only and prints a cookie to paste in the browser console (or to use with curl). It refuses to run against Turso.

### Production build on your machine

`pnpm build`, then `pnpm preview` serves the production build on http://localhost:3000 (the port sign-in expects) with the local database unless you set `DB_MODE`. Stop `pnpm dev` first, both use port 3000.

### Scripts

- `pnpm local:setup` (first start) / `pnpm dev` / `pnpm build` / `pnpm preview`
- `pnpm db:seed` (`--demo` for a demo learner) / `db:push` / `db:generate` / `db:migrate` / `db:studio`
- `pnpm check` (Biome and TypeScript) / `pnpm lint` / `pnpm format` (Biome)
- `pnpm dead-code` / `pnpm code-audit` (Fallow: unused code and what a change adds)

More detail (database switch, hooks, the Netlify dev workaround) is in [docs/DEVELOPMENT.md](./docs/DEVELOPMENT.md).

## Database (Drizzle + Turso)

- Schema: `src/db/schema/` with the Better Auth tables in `auth.ts` (`user` / `session` / `account` / `verification`) and the learner progress tables beside them; see [docs/DATABASE.md](./docs/DATABASE.md). The auth tables are hand-maintained, because `@better-auth/cli` (1.4.x) currently lags behind `better-auth` 1.7.x and its generator crashes. Regenerate when the CLI catches up.
- Client: `src/db/index.ts` (libSQL). `src/db/config.ts` picks the local `file:local.db` unless `DB_MODE=turso`.

## Auth (Better Auth)

- Config: `src/lib/auth/auth.ts` - Drizzle adapter (`sqlite`) + Google provider, no email/password.
- API route: `src/routes/api/auth/$.ts`, client: `src/lib/auth/auth-client.ts`.

## Note: pnpm 12 and build scripts

pnpm 12 skips dependency build scripts by default, so the ones this project needs are approved in `pnpm-workspace.yaml`:

- `onlyBuiltDependencies` + `allowBuilds: true` for `esbuild`, `sharp`, `lightningcss`, `@parcel/watcher`, `@biomejs/biome`.
- `better-sqlite3` and `@prisma/client` are intentionally `false` (we use Turso/libSQL).
- Added a new native dependency? Run `pnpm approve-builds`.

## Deployment

Netlify (`@netlify/vite-plugin-tanstack-start`). Cloudflare DNS for the domain is planned. See the roadmap for later infrastructure.

## Roadmap / TODO

**App logic (soon):**

- [ ] Content editing without a code change (an admin area) is planned for a later version.

**Infra:**

- Netlify (deploy)
- Cloudflare DNS (domain)
- Sentry (error monitoring, see [docs/SENTRY.md](docs/SENTRY.md))
- Cloudflare Turnstile (later, if needed)

**Later:**

- Umami (analytics)
- UptimeRobot (uptime monitoring)
- PWA
- TanStack Table (if needed)
- PostHog (if Umami becomes too limited)
- Stripe (if monetized)
- Resend (if emails are needed)
- AI mentor (sometime later)

## Attribution

**Created by: Jakov Jakovac**

## License [![License: PolyForm NC 1.0.0](https://img.shields.io/badge/license-PolyForm%20Noncommercial%201.0.0-blue.svg)](./LICENSE)

This work is licensed under the [PolyForm Noncommercial License 1.0.0](./LICENSE): everyone may use, fork, modify, and contribute for **noncommercial** purposes only.

- **Commercial use** by anyone other than the owner requires a separate written license: see [COMMERCIAL_LICENSE.md](./COMMERCIAL_LICENSE.md).
- **Contributions** are accepted under the [Contributor License Agreement](./CLA.md), which lets the owner (Jakov Jakovac) include them in commercial offerings while the public project stays noncommercial.

As the copyright holder, the owner reserves all commercial rights to the project.

## Contributing

Contributions are welcome (bugs, ideas, docs, designs, code). Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and the [CLA](./CLA.md) first, and follow the conventions in [AGENTS.md](./AGENTS.md).

Branch from `dev` and open pull requests into `dev`; `main` only receives release pull requests from `dev`.
