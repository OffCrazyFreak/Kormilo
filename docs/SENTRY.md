# Sentry

Sentry shows errors from real visitors, in the browser and on the server, with the real file and line. The project is `kormilo` in the "Learning apps" organization (the free Developer plan: 5,000 errors and 5M spans a month, pay-as-you-go is off, so it cannot bill).

## What is on

- Errors in the browser and on the server (pages, server functions and the sign-in routes).
- Tracing: 100% of traces locally, 10% in production (`src/lib/monitoring/trace-sample-rate.ts`).
- Source maps, uploaded by the build, so a production stack trace is readable.
- No IP address or user details (`dataCollection: { userInfo: false }`), because the app is anonymous-first.

Session Replay, logs and metrics are off on purpose: replay records what a visitor does, which needs a privacy text first, and the free plan has 50 replays a month.

## Where it is wired

| File | What it does |
| --- | --- |
| `src/instrument.client.ts` | Starts Sentry in the browser; imported first in `src/client.tsx` |
| `src/instrument.server.ts` | Starts Sentry on the server; imported first in `src/server.ts` (Netlify builds without Nitro, so Sentry's plugin does not load it) |
| `src/server.ts` | Wraps the request handler so server errors and traces are captured |
| `src/start.ts` | Sentry's request and server function middleware, first in the list |
| `src/router.tsx` | `defaultOnCatch` sends every error the router catches (the error page); the browser tracing integration times page changes |
| `visual-error-boundary.tsx` | Sends the lesson visual that failed, which the fallback otherwise hides |
| `vite.config.ts` | `sentryTanstackStart`, last in the plugin list, uploads source maps |

## Variables

| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_SENTRY_DSN` | Browser, read at build time | Where browser events go. A DSN is public |
| `SENTRY_DSN` | Server, read at run time | Where server events go; the same value |
| `SENTRY_AUTH_TOKEN` | Netlify build only | Uploads source maps. A secret; never commit it |

Without a DSN Sentry stays off and sends nothing, so a fresh clone and CI need no setup. Netlify has the three variables for the production context only, so deploy previews send nothing. Without the token the build still passes and skips the upload.

## Check it works

1. Put the DSN in `.env.local` as both `VITE_SENTRY_DSN` and `SENTRY_DSN`, then run `pnpm dev`.
2. Add a temporary route whose server handler throws, and a button whose click handler throws. Open the page, click, and call the route.
3. Both errors show in the project's Issues page within about 30 seconds, the browser one with `src/...` file names. Remove the temporary routes and resolve the test issues.

An ad blocker can drop browser events; Sentry's tunnel option (`tunnel: true` plus `serveTunnelIntegration` on the server) sends them through our own address if that turns out to matter.

## Open points

- The privacy page does not mention error reports yet; they carry the page address, the browser type and the stack trace.
