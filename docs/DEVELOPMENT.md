# Development

## Setup

1. Use Node 22.22.0 or newer and pnpm 12 (`.nvmrc` is 22; `packageManager` in `package.json` pins the exact pnpm). Node 22.22.0 meets the server analytics requirement and strips TypeScript types by default; the alias loader also needs `module.registerHooks` (22.15).
2. Run `pnpm install`.
3. Run `pnpm local:setup`. Every variable is optional for local work: without Google credentials the app runs and only sign-in is off (every sign-in button is hidden or replaced by a note, see [ACCOUNTS.md](./ACCOUNTS.md)).
4. Run `pnpm dev` (http://localhost:3000). For sign-in, fill the Google values in `.env.local` and add `http://localhost:3000/api/auth/callback/google` to the Google OAuth client.

## Environments

| Where | Command or URL | Database | Sign-in |
| --- | --- | --- | --- |
| Local dev | `pnpm dev`, port 3000 | `local.db` | On with Google credentials in `.env.local` |
| Local production build | `pnpm build`, then `pnpm preview`, port 3000 | `local.db` (`DB_MODE` defaults to `local` in the script) | Off until `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are all set in `.env.local`, because a production build requires all four (`src/lib/server-env.ts`) |
| Netlify deploy preview | `deploy-preview-<PR>--<site>.netlify.app` | none | Off: the Netlify site settings hold the variables for the production context only (they are not in `netlify.toml`), and Google accepts only exact redirect URIs, so a changing preview URL cannot sign in |
| Production | https://kormilo.eu | Turso | On |
| iPhone app files | `pnpm build:ios` (Node 24 for the Capacitor step), see [IOS.md](./IOS.md) | the production server's, through kormilo.eu | Google, through the app's own iOS client ([IOS.md](./IOS.md)) |

## Domain

`kormilo.eu` is the production address. Its DNS lives on Cloudflare with the records set to DNS only (no orange cloud), because Netlify must terminate TLS to issue the certificate: the apex is a flattened CNAME to `apex-loadbalancer.netlify.com` and `www` is a CNAME to the Netlify site address, and `e` is a CNAME to the PostHog managed proxy (`*.europehog.com`, see `docs/ANALYTICS.md`). The one proxied (orange cloud) host is `geo`, the custom domain of the Cloudflare Worker that finds the visitor's country; Cloudflare serves it, Netlify does not. `SITE_ORIGIN` in `src/lib/seo/site.ts`, `BETTER_AUTH_URL` on Netlify and the Google redirect URI `https://kormilo.eu/api/auth/callback/google` must all use the same origin; analytics only run on the host of `SITE_ORIGIN`.

The `www` host redirects to the apex address (Netlify). DNSSEC is on: Cloudflare signs the zone and the DS record is set at the registrar. Cloudflare Email Routing forwards `contact@`, `support@`, `info@` and `dmarc@kormilo.eu` to the owner's inbox; its MX, SPF, DKIM and DMARC records are in the same zone, and mail to any other address is rejected.

## Database switch

`resolveDbConfig()` in `src/db/config.ts` picks the database for the app, `drizzle.config.ts` and scripts.

`DB_MODE=turso` is a Netlify site setting for the production context, not in `netlify.toml`; `pnpm preview` sets `DB_MODE=local` itself unless you export another value.

Set `DB_MODE=turso` only in Netlify, or for a deliberate one-off command such as `DB_MODE=turso pnpm db:migrate`. A shell variable beats `.env.local`.

A production server without `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` or a complete database setting still serves every anonymous page with sign-in and sync off, and logs one line naming the missing variables (names only, never values), for example in the Netlify function log. The four `APPLE_*` variables are optional: without them, or with a key that cannot sign, only Sign in with Apple stays off ([ACCOUNTS.md](./ACCOUNTS.md)).

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server on port 3000; it stops instead of moving to another port when 3000 is taken, because local sign-in expects that URL |
| `pnpm check` | Biome, the type checks (app and service worker), `check:architecture`, the spacing check (`scripts/checks/check-spacing.mjs`, which fails on a `gap`, `gap-x`, `gap-y`, `space-y`, `mt` or `mb` class that is not on the five spacing steps, see Spacing below), the nested surface check (`scripts/checks/check-nested-surfaces.mjs`, warnings only, see Nested surface check below), the messages index check, `check:i18n`, `check:messages` and `check:course`. `pnpm check:spacing`, `pnpm check:surfaces`, `pnpm check:i18n` and `pnpm check:messages` run one each |
| `pnpm answers:confirm` | Record the correct answers after a question is added, removed or its answer changed on purpose ([CONTENT.md](./CONTENT.md#invariants)); it prints each change |
| `pnpm check:course` | Check the [course catalog](./CONTENT.md#invariants), exam draws and translations without starting the app or touching the database |
| `pnpm check:architecture` | Fallow check for [feature import boundaries](#feature-import-boundaries). It reports the source file and line for each forbidden import |
| `pnpm dead-code` / `pnpm code-audit` | Fallow: unused files, exports, types and dependencies, and an audit of what a change adds (complexity, duplication). CI runs `pnpm dead-code` after `pnpm check` and fails the PR on unused code; on a pull request it also runs `pnpm code-audit --base origin/<target branch>`, which judges only the files the PR changes (the checkout is a full clone so the base exists), and locally you pass the same `--base origin/dev` or the audit compares nothing. `.fallowrc.json` skips the shadcn `src/components/ui` folder, the visuals' `fromVisualProps` convention, and adds the manual PWA asset script as an entry point |
| `pnpm db:push` | Apply `src/db/schema/` to the selected database without a migration, for quick local experiments |
| `pnpm db:generate` / `pnpm db:migrate` | Write a SQL migration and apply it; Turso gets it only with a deliberate `DB_MODE=turso pnpm db:migrate` |

TypeScript scripts in `scripts/` run with plain Node through `scripts/alias-loader.mjs`; see [scripts/README.md](../scripts/README.md).

## Verify a production release

After Netlify publishes a release or rollback, run this from a trusted checkout before marking the release verified. Take the full commit ID from the intended release on main. For a normal release, use the merge commit, not the tip of dev. Fetch it locally first.

```sh
git fetch origin main
DB_MODE=turso pnpm check:release FULL_RELEASE_COMMIT
```

Replace the placeholder with the 40-character commit ID. Use an authenticated Netlify CLI on PATH with access to the site and production function settings. Supply the production Turso URL and token through the existing local configuration. Prefer a read-only token. Keep the command out of public checks and preview builds.

Run `netlify --version` before the release check. If the shell cannot find Netlify, locate the `netlify` executable in an existing trusted installation. In Bash or Zsh, replace the example directory below with the directory containing that executable. The change lasts only for this shell and its child processes.

```sh
export PATH="/path/to/trusted/bin:$PATH"
netlify --version
```

Once the version prints, run the release command above in the same shell. The check needs network access to Netlify and Turso.

The command checks the published main deployment before and after reading Turso. It rejects a deployment switch even if the commit stays the same. For each function setting, it checks the site first and then the team if the site record has no applicable entry. Within each record, production takes precedence over all deploy contexts. A failed lookup stops verification. It matches the local database address to the current production function settings and compares migration timestamps and SQL hashes with the Git revision, ignoring local edits. It reads only the migration ledger. It cannot detect manual schema edits or prove which settings a running deployment loaded before a configuration change.

A nonzero exit means the release is unverified. Check the deployment and access first. Investigate missing or changed migrations before taking action. Extra migrations can remain after a rollback. Review compatibility before proceeding. The check never applies or reverses migrations.

## Feature import boundaries

Fallow reads the groups and allowed import directions from `.fallowrc.json`. Continuous integration runs the check through `pnpm check`. The same rules apply to static imports, type imports and lazy `import()` calls with a resolvable path.

- Routes under `src/routes/` and TypeScript files directly under `src/` can import other app files, features and shared code. The single asterisk in `src/*.ts` and `src/*.tsx` matches only that level.
- Each immediate folder under `src/features/` can import its own files and shared code. Fallow discovers new feature folders automatically.
- Shared code in `src/components/`, `src/content/`, `src/db/`, `src/hooks/`, `src/lib/`, `src/messages/`, `src/sw/` and any future `src/utils/` can import other shared files.

Run `pnpm exec fallow list --boundaries` to see which groups Fallow discovered. See the [Fallow boundary configuration reference](https://fallow.tools/docs/configuration/boundaries/) for the rule syntax.

## UI components

Use the shadcn component from `src/components/ui/` wherever one exists (Button, Tooltip, Select, RadioGroup, Progress, Skeleton, Label, Input, Sheet, Dropdown Menu, Alert Dialog, Switch, Sidebar, Toaster, Calendar, Popover, Wheel Picker) instead of a hand-styled element; restyle it with `className` at the call site, and add a missing one with `pnpm dlx shadcn@latest add <name>` (ask before it adds a package, then rebuild the lockfile as the dependency rules say, and answer no when it offers to overwrite an existing file) or by hand in the style of the existing files, importing from `radix-ui`. Time and date are never native `input type="time"` or `"date"`: the reminder time is the two-wheel `WheelPicker` and the exam date a `Calendar` in a `Popover`. The vendored `WheelPicker` sets `role="spinbutton"` and a name on the package's focusable element, because the package renders no ARIA. A label around a `RadioGroupItem` passes Biome's label rule (`biome.json` lists it as an input). Native elements stay where the docs say so: the quiz answers are native radios and checkboxes ([APP-SHELL.md](./APP-SHELL.md)), folds are native `details`, and fixed or segmented bars animated with `scaleX` (reading progress, practice and exam top bars, readiness bars) stay plain divs.

Focus: a control that hides the browser outline uses `focus-visible:outline-hidden` (it draws a 2px outline in forced-colors mode, Windows high contrast) together with a `focus-visible` ring; an inset ring gets `focus-visible:-outline-offset-2` too. Containers that only take programmatic focus (`tabIndex={-1}`, and the dialog content in `src/components/ui/dialog.tsx`) keep `outline-none`. The vendored Button, Input, Select, Switch, Radio Group and Accordion follow the same rule.

## Browser baseline

The app supports iOS 16.4 and later (Safari 16.4, the first iPhone version with web push, [REMINDERS.md](./REMINDERS.md)). Vite 8 builds for its default target `baseline-widely-available` (Chrome 111, Edge 111, Firefox 114, Safari 16.4, iOS 16.4), which rewrites new syntax but adds no missing APIs. Use no API or CSS feature newer than iOS 16.4 without a fallback, in client code and in shared code that runs in the browser. Known traps: `Map.groupBy` and `Object.groupBy` (Safari 17.4, use `groupBy` from `src/lib/group-by.ts`), `Promise.withResolvers` (17.4), and the Set methods `union` and `intersection` (17). `toSorted`, `toSpliced`, `with`, `findLast`, `at`, `replaceAll`, `Object.hasOwn`, `structuredClone`, `:has`, `@container`, `color-mix` and the `svh`, `dvh` units work in Safari 16.4 or earlier. The last sweep of `src` found only the two `Map.groupBy` calls, now replaced.

## Spacing

Vertical space between things in `gap-*`, `space-y-*`, `mt-*`, `mb-*` and card `p-*` uses five steps, all plain Tailwind classes on the 4 px unit:

| Step | Size | Use |
| --- | --- | --- |
| 1 | 4 px | label to value, title to hint (`mt-1`, `gap-1`) |
| 2 | 8 px | between controls in a row, compact list items, a drawing to its own control row (`gap-2`, `space-y-2`) |
| 3 | 12 px | blocks inside a card or status box, status box padding, caption (`space-y-3`, `p-3`, `mt-3`) |
| 4 | 16 px | selector, drawing and status of a visual, grid columns, card padding (`space-y-4`, `gap-4`, `p-4`) |
| 8 | 32 px | between page sections, including a page header to its first block (`mt-8`, `space-y-8`, `gap-8`) |

Half steps and the 20 px, 24 px and 40 px values are not used, and the check script keeps it so for `gap-*`, `space-y-*`, `mt-*` and `mb-*` (padding is not checked). Layout values that are not a step stay as they are: the page shell (`px-4 sm:px-6 pt-6 lg:pt-10 pb-8`), safe-area calculations, the inside of controls (`px-3 py-1` on a chip) and everything in `src/components/ui/`.

## Nested surface check

`scripts/checks/check-nested-surfaces.mjs` (`pnpm check:surfaces`, part of `pnpm check`) looks for a break of the first rule of [VISUALS.md](./VISUALS.md#containers): a bordered, ringed or shadowed surface inside another surface. It only warns: it prints `file:line` for each finding and exits 0, so `pnpm check` does not fail on a finding (it still prints a warning if a file cannot be read).

What it detects, read from literal class strings in `.tsx` files under `src/` (not `src/components/ui/`):

- A surface is a `Card`, a `GlassPanel`, or an element whose own `className` has a large radius (`rounded-lg`, `-xl`, `-2xl`, `-3xl` or a `rem` value), padding of `p-3`, `p-4`, `p-5`, `p-6` or `p-8` (other paddings such as `p-2` or `px-4` do not count), and an edge: `border`, `border-<n>`, `ring`, `ring-<n>` or a plain `shadow` or `shadow-<size>`. `border-0`, `ring-0` and `shadow-none` are no edge, and a coloured shadow such as `shadow-ink/10` is not recognised.
- It warns when a surface is rendered inside another one in the same file, or when a component whose returned root element is a surface (matched by name, one level deep, across all files) is rendered inside a surface.
- Buttons, inputs, textareas, selects and `summary` are controls and never count. A dialog, alert dialog, sheet or popover content restarts the count. Tint-only insets are allowed and not looked at.

Limits: it cannot see classes that come from props, `cva` variants or computed names, and it cannot see that `VisualFrame` drops its own border inside a `FlatSurface`, because that is decided at render time. Variant classes (`sm:`, `dark:`, `hover:`) are ignored. A class inside a `cn()` branch counts as always on. Two components with the same name in different files are treated as one. Inset media frames, quiz options and dark device or scene screens that the rule allows are not detected as such.

A legitimate finding goes into the `ALLOWED` list at the top of the script: one file per entry (not one line), with a one-line reason. The script warns when an entry no longer has a finding, so a stale entry is removed. The list is currently empty.

## Tests

The owner removed the automatic test suite on 2026-12-07. The one exception is the iPhone app's [sign-in check](./IOS.md#sign-in-check). The content checks in [CONTENT.md](./CONTENT.md#invariants) catch invalid course data. Run the app to verify learner interactions and review copy by hand.

## Git hooks

`pnpm install` runs the `prepare` script, which copies `.githooks/` into `.git/kormilo-hooks/` and points `core.hooksPath` there (`scripts/install-git-hooks.mjs`). Git never runs hooks from the checkout itself, because checking out a stranger's branch would then run their version before anyone read it. A changed hook works after the next `pnpm install`. `pnpm install` on a stranger's branch still runs that branch's own scripts, so read the pull request first. All worktrees share one set of hooks, and the last install wins, so run `pnpm install` on `dev` after installing on any other branch that changes them, and after moving the repository folder. The `commit-msg` hook checks the commit subject (`type(scope): Summary`, at most 72 characters) and rejects long dashes. Never skip the hooks with `--no-verify`.

## Security headers

Pages, server functions and `/api/auth/*` get their security headers from the middleware in `src/start.ts`, static files from `netlify.toml`. Nothing checks these automatically since the tests were removed, so keep the header lists in `netlify.toml` and `src/lib/security-headers.ts` equal by hand, and keep the CSRF check listed in `src/start.ts`. Responses built outside the middleware (the error response of a failed server function) carry only Netlify's `nosniff`. In `pnpm dev` the Netlify plugin also emulates `netlify.toml`, so to check the middleware alone, change a value in `security-headers.ts` only and see that the response carries it.

## Cold start after a deploy

The server runs as one Netlify function. The first request to a fresh function instance takes about 10 seconds (measured on 2026-12-13: five of 100 requests in an hour, each the first one after a release deploy, even a plain redirect), while the median is 0.5 s. The same server starts in 0.2 s on a laptop, so the time goes into the host starting the 9 MB bundle (a hypothesis; the bundle size on Netlify was not readable). After a deploy to production, request the home page once (`curl -s -o /dev/null https://kormilo.eu/`) so the first visitor does not wait. A function that has been idle for a while starts cold again, and nothing here prevents that.

## Page cache on Netlify

Every page the server builds and every server function costs one function call, and Netlify's free plan has 125,000 a month for the site. Netlify marked the site as over that limit on 2026-12-23. In one hour of 2026-12-24 there were 592 calls: 152 for the offline page, which each new service worker fetches in all six languages, 104 for the home page (58 of them from Sentry's uptime check) and 90 for the session check.

`cachePage` in `src/lib/http/page-cache.ts`, called from `src/start.ts`, therefore marks every successful page with `Netlify-CDN-Cache-Control: public, durable, max-age=86400, stale-while-revalidate=86400`. Netlify then [answers from its cache](https://docs.netlify.com/build/caching/caching-overview/) without a call, and a new deploy empties that cache. The browser still gets `no-cache`. Redirects, errors, `/api/*`, server functions and responses that set a cookie are never kept.

- A page must never read the session, a cookie or `Accept-Language` on the server, because the next visitor would get the same copy. The browser asks who is signed in after the page loads, which still costs a call when sign-in is on.
- A changed Netlify variable needs a new deploy before the pages show it.
- Pages carry Sentry's trace tags of whoever opened them first, so `src/instrument.client.ts` removes them before Sentry starts.
- Sentry's uptime check runs every 10 minutes and opens `/api/ios-app-version`, which is never cached, because a cached home page would hide a server that is down.

To check it, run `curl -s -o /dev/null -D - https://kormilo.eu/offline` twice: `cache-status` shows a `hit`. A `curl -I` asks with HEAD, which is not kept.

## Netlify head comment

On the live site Netlify inserts an HTML comment and a line break at the start of `<head>`. The comment is not there locally or on deploy previews, so to test the cleanup script in `src/routes/__root.tsx` run `pnpm build`, `pnpm preview` and put a small proxy in front that adds the comment after `<meta charSet="utf-8"/>`; the browser console must stay free of `Minified React error #418`.

## Netlify dev workaround

The Netlify plugin's local edge function emulator starts Deno with `--allow-scripts`, which current Deno releases reject, and `pnpm dev` crashed with "Could not establish a connection". The app has no edge functions, so nothing is lost. Remove the `edgeFunctions` option in `vite.config.ts` once netlify/primitives PR 790 (drop the flag) is released; netlify/framework-adapters issue 67 tracks the bug.

## Line endings

`.gitattributes` keeps LF in the working copy. Without it, a checkout with `core.autocrlf=true` (common on Windows and on NTFS drives) writes CRLF files that Biome rejects.

## Coding agents

The setup works the same in Claude Code and Codex. `AGENTS.md` holds the rules, and `CLAUDE.md` only imports it.

Skills live once in `.agents/skills/<name>/`, where Codex finds them; `.claude/skills/<name>` is a symlink to the same folder for Claude Code. To add a skill, put its folder in `.agents/skills/` and run `ln -s ../../.agents/skills/<name> .claude/skills/<name>`. Biome skips `.agents`, because the vendored skills carry their own scripts.

| Skill | What it is for |
| --- | --- |
| `ui-handover` | Accessibility, browser check at 375 and 1440 wide and PR screenshots before a UI change is handed over |
| `document-subsystem` | Writing or updating one `docs/<NAME>.md` |
| `worktree-checks` | Install, checks, dev server and dependency changes inside a git worktree |
| `design-taste-frontend` | Visual direction for new or redesigned UI |
| `shadcn` | Looking up shadcn/ui components; add them by hand as [UI components](#ui-components) says, never with `shadcn add`, which changes `package.json` |
| `better-auth-best-practices` | Sign-in and session setup |
| `sentry-debug-issue` | Finding and fixing an error reported in Sentry |

MCP servers (connections that let an agent read a service directly) are listed twice with the same entries: `.mcp.json` for Claude Code and `.codex/config.toml` for Codex. Keep both files in step. They hold no keys: Sentry, PostHog, Cloudflare and Netlify ask each person to sign in on first use (`/mcp` in Claude Code, `codex mcp login <name>` in Codex, and `npx netlify-cli login` for Netlify). Sentry is scoped to the `kormilo` project. Claude Code asks you to approve the project's servers on first use, and Codex loads `.codex/config.toml` only after you trust the project. Browser tools such as `chrome-devtools` stay in each person's own user config, because the browser path differs per machine.

## Dependency updates and build inputs

[Renovate](https://docs.renovatebot.com/configuration-options/#basebranchpatterns) reads the configuration on main and opens updates against dev once the GitHub app has access.

Renovate [waits at least 24 hours](https://docs.renovatebot.com/configuration-options/#minimumreleaseage) before proposing routine npm updates. Its default strict filter skips versions still in that window. This uses the same 24-hour window as pnpm. A newer indirect dependency can still block installation. In that case, rerun the check after the newest blocked package is 24 hours old.

Review and merge each update manually. Keep the action pins at full commit hashes. Check the package scripts and lockfile before running code from a contributor.

Local Vite development disables Netlify edge functions. GitHub checks install the locked packages and build the submitted code on pull requests and the pushed code on dev and main. Netlify previews and releases build their respective source revisions. Package installation and cache restoration have their own archive readers. A clean project audit does not cover the hosting service or its caches.

The [edge bundler](https://unpkg.com/@netlify/edge-bundler@16.2.0/dist/node/formats/tarball.js) packs local files. The [file tracer](https://unpkg.com/@vercel/nft@1.3.1/out/utils/binary-locators.js) uses Mapbox to locate native binaries without invoking its installer. No learner upload reaches either operation in this project. Recheck that assumption before enabling edge functions or adding archive imports. Workbox matches built assets against patterns from vite.config.ts. The database tooling uses esbuild to transform code and does not start its development server.

The 2026-12-16 audit found 21 high and 7 moderate alerts in development tooling. Production dependencies had none. Updating the direct packages alone left the same alerts. The overrides in pnpm-workspace.yaml target the individual callers. Recheck them when those callers update and retire each override once the parent accepts a fixed version. Run pnpm why tar, pnpm audit and pnpm audit --prod alongside the normal checks.

The 2026-12-21 refresh kept both audits at zero advisories. For a major glob override, build the same revision with each version. Compare the sorted URLs injected into dist/client/sw.js and the file list from running @vercel/nft on .netlify/v1/functions/netlify-vite-plugin.mjs. Compare both lists before changing other dependencies, since changes to bundled code can rename assets. The local trace covers file selection. Check the deployed function separately after release.

Both posthog-node 6.10.0 and 6.13.1 declare Node 22.22.0 or newer. Use the latest Node 22 patch within the project’s runtime major to meet that requirement. For analytics updates, check preview exclusion, the saved opt-out and Global Privacy Control before testing the production proxy.

Keep Node and @types/node together in the Renovate rule on the runtime major in .nvmrc so editor suggestions match the APIs available in CI. TypeScript 7 checks the app and service worker. The translation and nested surface scripts use @typescript/typescript6 because they need the earlier syntax tree API. Keep that development package until both scripts migrate.

Mapbox 2.0.3 expects tar.extract to return a writable stream. With tar 8 that call fails before extraction. The version-specific [pnpm patch](https://pnpm.io/cli/patch) follows [Mapbox's fix](https://github.com/mapbox/node-pre-gyp/releases/tag/v3.0.0) for packing and reading archives. At the time of the upgrade the registry still offered 2.0.3. Remove the patch and its Mapbox override together once the file tracer resolves a compatible release. Check a local package and install round trip as well as a build, since the build never invokes the installer.
