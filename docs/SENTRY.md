# Sentry

Sentry shows errors from real visitors, in the browser and on the server, with the real file and line. The project is `kormilo` in the `kormilo` organization (the free Developer plan: 5,000 errors and 5M spans a month, pay-as-you-go is off, so it cannot bill).

## What is on

- Errors in the browser and on the server (pages, server functions and the sign-in routes).
- Tracing: 100% of traces locally, 10% in production (`tracesSampleRate` in `src/lib/monitoring/init-options.ts`).
- Source maps, uploaded by the build, so a production stack trace is readable.
- No IP address, user details, cookies, query strings, request or response bodies, database query data or local variables, and of the request headers only `User-Agent` (the browser type) (`dataCollection` in `src/lib/monitoring/init-options.ts`, where every key is set because an omitted one defaults to collecting; `frameContextLines: 5` is the SDK default, written out so the list is complete), because the app is anonymous-first. The Sentry project also has "Prevent Storing of IP Addresses" on.
- Five kinds of error are ignored on purpose: a sync past the account's daily limit ("Dnevni limit sinkronizacije", [SYNC.md](./SYNC.md)), `AbortError` (a tap during a page transition), an `InvalidStateError` from a page transition the browser skipped because the window was resized or hidden (the page still changes), a visitor whose session ended (`UnauthorizedError`, and the message "Prijava je potrebna") and the failed code load of a tab that was open during a deploy ("Failed to fetch dynamically imported module", "error loading dynamically imported module", "Importing a module script failed"). A plain "Failed to fetch" from our own API is still reported. A server function error reaches the browser as a plain `Error` with only its message (TanStack Router's `ShallowErrorPlugin`), so the name `UnauthorizedError` is lost there and the message is matched too. Any other server error is still reported. Trade-off: a release that breaks a code chunk for every visitor now produces no Sentry event for those messages, so check the site after each deploy.
- Errors whose stack has no frame from our build are dropped in the browser (`thirdPartyErrorFilterIntegration`, mode `drop-error-if-exclusively-contains-third-party-frames`). The Vite plugin marks every file of our build with the key in `src/lib/monitoring/application-key.ts`, so scripts that in-app browsers, extensions or automation put into the page no longer reach Sentry (KORMILO-5 and KORMILO-7 were such scripts). Every build carries the key, and the filter runs only in production builds (`import.meta.env.PROD`, deploy previews included). Trade-off: an error inside our own small inline scripts in the page head, or one whose stack has only frames without a file and line (native code only), is dropped too; an error with no stack at all is kept. A browser extension can also reject with a plain object, which has no stack for this filter, so `beforeSend` drops it when the object's own `stack` text points to an extension address, or when its message is "The provider is disconnected from all chains." (a crypto wallet extension, KORMILO-C and KORMILO-D).

Session Replay, logs and metrics are off on purpose: replay records what a visitor does, which needs a privacy text first, and the free plan has 50 replays a month.

## Server packaging

On Node 22 the [Sentry runtime hook](https://github.com/getsentry/sentry-javascript/tree/11.27.0/packages/server-runtime-injection) loads files beside its own module. Vite leaves that package external. pnpm exposes the copy supplied by Sentry at the app root so [Netlify](https://docs.netlify.com/build/configure-builds/file-based-configuration/#functions) can include it with the generated server function. Keep the framework adapter bundled so it can name routes.

After changing the SDK or server build, package `.netlify/v1/functions/netlify-vite-plugin.mjs` with Netlify’s function bundler. Unpack it outside the checkout, run on Node 22 with a local test DSN and debug logging, and request `/ispit`. Check for registration through `Module.register()`, a successful page response and no missing runtime hook warning. Check the first server requests in Netlify’s function logs after deployment.

## Where it is wired

| File | What it does |
| --- | --- |
| `src/instrument.client.ts` | Starts Sentry in the browser; imported first in `src/client.tsx`. It first removes the trace tags of a [cached page](./DEVELOPMENT.md#page-cache-on-netlify) |
| `src/instrument.server.ts` | Starts Sentry on the server; imported first in `src/server.ts` (Netlify builds without Nitro, so Sentry's plugin does not load it) |
| `src/server.ts` | Wraps the request handler so server errors and traces are captured |
| `src/start.ts` | Sentry's request and server function middleware, first in the list |
| `src/router.tsx` | `defaultOnCatch` sends every error the router catches (the error page); the browser tracing integration times page changes |
| `visual-error-boundary.tsx` | Sends the lesson visual that failed, which the fallback otherwise hides |
| `vite.config.ts` | `sentryTanstackStart`, last in the plugin list, uploads source maps; a failed upload only warns, so Sentry cannot stop a deploy |
| `src/lib/monitoring/init-options.ts` | The settings both starts share |
| `src/lib/monitoring/application-key.ts` | The key the Vite plugin stamps on our files and the third-party filter looks for |

## Variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SENTRY_DSN` | Browser, read at build time | Where browser events go. A DSN is public |
| `SENTRY_DSN` | Server, read at run time | Where server events go; the same value |
| `SENTRY_AUTH_TOKEN` | Netlify build only | Uploads source maps. A secret; never commit it |

Without a DSN Sentry stays off and sends nothing, so a fresh clone and CI need no setup. Netlify has the three variables for the production context only, so deploy previews send nothing. Without the token the build still passes and skips the upload. `SECRETS_SCAN_OMIT_KEYS=SENTRY_DSN,VITE_SENTRY_DSN` is set on Netlify too, because the DSN is inside the browser bundle on purpose and Netlify's secret scan would otherwise fail the deploy.

## Check it works

1. Put the DSN in `.env.local` as both `VITE_SENTRY_DSN` and `SENTRY_DSN`, then run `pnpm dev`.
2. Add a temporary route whose server handler throws, and a button whose click handler throws. Open the page, click, and call the route.
3. Both errors show in the project's Issues page within about 30 seconds, the browser one with `src/...` file names. Remove the temporary routes and resolve the test issues.

The privacy page lists Sentry under "Who else processes data" in every language; error reports carry the page address, the browser type and the stack trace.

An ad blocker can drop browser events; Sentry's tunnel option (`tunnel: true` plus `serveTunnelIntegration` on the server) sends them through our own address if that turns out to matter.

## Open points

- A loader that fails after a server function error can be reported twice (once from the server, once when the browser shows the error page); the two events have different stacks, so Sentry does not merge them. Leave it until the monthly error count shows it matters.
- The service worker's source map is not generated (`injectManifest.sourcemap: false` in `vite.config.ts`), so `dist/client` has no `.map` file and `/sw.js.map` is not served. The Sentry plugin never saw it (the worker is built after the plugin's bundle step), it was never uploaded, and `sw.js` has no `sourceMappingURL` and no Sentry code, so nothing lost readable names. `sourcemaps.filesToDeleteAfterUpload` from the first idea is deprecated and would not have matched a file the plugin does not know. Check after the first deploy that `https://kormilo.eu/sw.js.map` returns 404.
