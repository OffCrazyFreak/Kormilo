# Analytics (PostHog)

Kormilo counts visits and learning steps with PostHog (EU Cloud, project id 395229) to learn which lessons and questions help and where people get stuck. It runs in cookieless mode: nothing is stored in the browser, nobody is identified, signed-in learners included, so no cookie banner is needed. Errors are Sentry's job, not PostHog's (`capture_exceptions: false` keeps a project setting from turning PostHog's error capture on); PostHog error tracking, session replay, surveys and feature flags are off on purpose.

## How it works

1. `AnalyticsBridge` (rendered once in `__root.tsx`) waits until the session is known (a remembered learner whose session check failed counts as not known yet, so those page views are not sent rather than counted as signed out), so the `signed_in` flag is right from the first page view, then checks `canTrackHere()`. It passes only in a production build on the host of `SITE_ORIGIN` (`kormilo.eu`) or inside the iPhone app built in the production mode (the CI simulator builds with `--mode simulator` and never counts), so development, deploy previews and localhost never start the SDK, and never when the browser sends Global Privacy Control or `localStorage["kormilo:analytics-off"]` is `"1"`, which the switch in the privacy page's "Brojanje posjeta" section sets. The bridge also listens for that choice (the `kormilo:analytics-choice` event in this tab, the `storage` event from other tabs), so turning counting back on starts PostHog through the same session-aware path without a reload.
2. `startPostHog()` loads posthog-js from its own chunk (the service worker precaches that chunk for every visitor, but nothing in it runs or sends until `startPostHog()` is called) and starts it with `cookieless_mode: "always"` and `person_profiles: "never"`. Cookieless means the SDK sends the fixed id `$posthog_cookieless` and PostHog's servers turn the IP address, browser type, host and day into a one-way hash that counts a visitor for that day only. The project setting "Cookieless tracking" (stateless) must stay on, or PostHog drops every event.
3. PostHog records page views on its own (`capture_pageview: "history_change"`, once per path change), clicks (autocapture), heatmaps, dead clicks (not on a slider or a draggable chart, marked with `data-slot="slider"`, the `cursor-grab` class or an inline `cursor: grab`: tapping a handle without moving it changes nothing, and most of the 112 dead clicks of 14 days were such taps; the ignore list is `css_selector_ignorelist` in `start-posthog.ts`), page leaves and web vitals (page speed).
4. Named events go through `track()` in `track.ts`, typed by `IAnalyticsEvents` in `events.ts`. `track()` drops an event when `canTrackHere()` fails, so nothing from an opted-out visit can wait for the switch to turn on; events fired before the SDK has loaded wait in a queue of 20.
5. Every event passes `before_send` before it leaves the browser. It drops the event when `canTrackHere()` fails, so switching counting off or turning on Global Privacy Control stops sending without a reload, and otherwise runs `scrubEvent()`: the query string and hash are cut from every address anywhere in the event (including heatmap data, web vitals and clicked link addresses), every referrer property (`$referrer`, `$session_entry_referrer`, `$initial_referrer`) keeps only its origin, and it adds `path` (language prefix removed, UUIDs replaced by `:id`), `locale` (from the address), `signed_in` (true or false), `display_mode` (`ios-app` inside the iPhone app, `twa` inside the Google Play app, `standalone` for the installed web app, else `browser`) and `$geoip_country_code` (the visitor's country, see "Country" below). Campaign tags in the address (`utm_source`, `utm_medium`, `utm_campaign` and the rest of posthog-js's list) stay on purpose as separate event properties, sent with every event of the visit, and the privacy page names them; `mask_personal_data_properties` replaces the click ids (`fbclid`, `gclid`, `msclkid` and similar) with `<masked>`, but not `gad_source` or `mc_cid`.
6. The server sends a few events of its own through `trackServerEvent()` with posthog-node, all under the fixed id `kormilo-server` and without a person profile, only on the real site and never for a request with the `Sec-GPC: 1` header.

## Events

| Event | Sent from | Properties |
| --- | --- | --- |
| `$pageview`, `$autocapture`, `$pageleave`, `$web_vitals`, heatmap and dead click events | posthog-js on its own | PostHog's defaults plus the scrubbed ones above |
| `lesson_completed` | lesson reader, end card link | `lesson_slug`, `is_intro` |
| `practice_finished` | practice set end screen | `total`, `correct` |
| `exam_started` | exam start page | `level` |
| `exam_submitted` | exam runner (hand-in or clock), or the start page when it hands in an exam whose time ran out while the learner was away | `level`, `passed`, `correct`, `total`, `answered`, `ended_by_clock` |
| `sign_in_started` | Google sign-in button, once per press: every sign-in button is disabled from the press until Google's page takes over or the sign-in fails | `provider` |
| `install_prompt_answered` | the browser's install prompt | `outcome` |
| `app_installed` | the `appinstalled` browser event | none |
| `install_store_opened` | an install button that leads to a store listing | `store` (`googlePlay` or `appStore`) |
| `content_shared` | a share button (Postavke, Podijeli Kormilo; the passed mock exam result) after the share sheet reported success or the copy worked (some desktop sheets report success with no target, so `sheet` is an upper bound) | `subject` (`app` or `exam_result`), `method` (`sheet` or `copy`) |
| `play_rating_opened` | the rating link to the Google Play listing, inside the Play app only | `from` (`settings` or `exam_result`) |
| `account_created`, `signed_in`, `account_deleted` | better-auth database hooks, account deletion (server) | none |
| `progress_sync_failed` | sync server function (server) | `error_name` |
| `reminder_send_failed` | reminder run, on a failed send or a run error (server; an expired reminder sends none, and `Sec-GPC` cannot apply because the scheduler calls) | `channel` (`web`, `apns` or `run`), `reason` (a status or error code) |

Adding an event: add it to `IAnalyticsEvents` (or `IServerEvents` in `server-events.server.ts`), call `track()` or `trackServerEvent()`, and add a line to the "Brojanje posjeta" section of the privacy page in every language when it sends a new kind of data.

## Automatic and manual

| What | How |
| --- | --- |
| Page views, clicks, heatmaps, web vitals | Automatic in posthog-js |
| Language prefixes and exam ids in PostHog's own reports | Path cleaning rules in the project: `^/(en\|de\|it)(/\|$)` to `/`, UUIDs to `<id>` |
| Hiding names and emails from click capture | Manual: add `NO_CAPTURE_CLASS` (`ph-no-capture`) to any element that shows them; PostHog then skips clicks on it and its text |
| Project settings (cookieless on, replay, console logs and surveys off, dead clicks on, time zone Europe/Zagreb) | Set once in PostHog, through the PostHog MCP or Settings |
| Country in `$geoip_country_code` | Automatic: `startPostHog()` asks the Cloudflare Worker at `geo.kormilo.eu` for a two-letter code (at most 1 s, in parallel with the SDK download) before the SDK starts; `scrubEvent()` adds it to every event. See "Country" |
| Proxy `e.kormilo.eu` | PostHog managed reverse proxy (free, DNS only CNAME on Cloudflare); browsers send events through it, server events go straight to `eu.i.posthog.com` |

## Key files

| File | Role |
| --- | --- |
| `src/lib/analytics/project-config.ts` | Public project token, hosts and the no-capture class |
| `src/lib/analytics/gate.ts` | Where measuring is allowed |
| `src/lib/analytics/start-posthog.ts` | SDK options and the `signed_in` flag |
| `src/lib/analytics/scrub-event.ts` | What every event loses and gains before it is sent |
| `src/lib/analytics/visitor-country.ts` | The browser's lookup of the visitor's country |
| `workers/visitor-country.js` | The Cloudflare Worker behind `geo.kormilo.eu`; source only, deployed by hand |
| `src/lib/analytics/server-events.server.ts` | posthog-node client and server events |
| `src/lib/auth/auth.ts` | `databaseHooks` that send `account_created` and `signed_in` |

## Config

No environment variables. The project token (`phc_...`) is public by design: it ships in every browser bundle and can only send events, never read them, so it lives in `project-config.ts`. The same token and the EU ingestion host serve the server events.

## Country

PostHog removes the visitor IP before its location lookup in cookieless mode, so it can never add a country itself ([PostHog docs](https://posthog.com/tutorials/cookieless-tracking#limitations); upstream issue [PostHog/posthog#48660](https://github.com/PostHog/posthog/issues/48660), GeoIP returns null for cookieless events). The world map and the Countries table in Web analytics read `$geoip_country_code`, so the browser supplies it.

`workers/visitor-country.js` is a Cloudflare Worker (free plan, 100,000 requests a day, name `kormilo-visitor-country`, custom domain `geo.kormilo.eu` in the kormilo.eu zone). It answers `{"country":"HR"}` from `request.cf.country`, or `null` for an unknown country or Tor, never returns or stores the IP, and allows only `https://kormilo.eu` and the iPhone app's `capacitor://localhost` in its CORS header. `lookUpVisitorCountry()` runs next to the SDK download, after the gate has passed, so a visitor who has opted out, or has Global Privacy Control on, when the page opens makes no request (a switch turned off during the lookup still stops every event in `before_send`, but that one request has already left). A blocked, failed or slow lookup (over 1 s) only leaves the country out, and a lookup that hangs delays the first page view by up to that second.

Time zone (`$timezone`) is a separate property and is never used as a country. Events from before this change have no country and cannot get one, because PostHog never kept the IP. To redeploy the Worker, upload the file as an ES module with the Cloudflare API or dashboard and attach it to the custom domain. When PostHog fixes #48660, delete the Worker, the custom domain, `visitor-country.ts`, its import and the `Promise.all` lookup in `start-posthog.ts`, the `country` argument and line in `scrub-event.ts`, and `VISITOR_COUNTRY_URL` in `project-config.ts`.

## Libraries

- posthog-js: the browser SDK, loaded with a dynamic `import()` so pages that never measure skip it.
- posthog-node: the server SDK; it is created on first use and sends each event on its own with `captureImmediate` (at most 2 seconds, no retry). On Netlify the send goes to the request context's `waitUntil` (read from the runtime's shared context store, so no `@netlify/functions` dependency), which keeps the function alive after the response; elsewhere it is awaited, because a function can be frozen as soon as it answers.

## Traps

- PostHog records a page view before React updates `<html lang>`, so the language must come from the address (`localeOfPath`), not the document.
- posthog-js drops every event from an automated browser (its bot filter). To check events locally, import `/src/lib/analytics/start-posthog.ts` in a dev server console, replace `window.fetch` and `navigator.sendBeacon` before `startPostHog()` so nothing is sent (closing the page flushes through `sendBeacon`), and decode the gzip bodies; the gate blocks localhost, which is intended.
- A server event never throws and never delays the response on Netlify. If Netlify renames its context store, the events fall back to being awaited (at most 2 seconds), so sign-in slows down instead of losing events; keep the timeout low for that case.
- `getRequestHost()` decides whether the server is the real site. It works only inside a request; scripts such as `pnpm db:seed` send nothing, which is intended.
- Turning on session replay or surveys does nothing in cookieless mode; they need a consent banner and `cookieless_mode: "on_reject"`.

## Limits

- If the proxy record stops being `valid` in PostHog (Settings, Proxy), browser events stop arriving; check `proxy-get` first. Most visitors with ad blockers are counted through `e.kormilo.eu`; a filter list can still block the proxy paths.
- After a change to the proxy, check in PostHog that page views still arrive and unique visitor counts look consistent with traffic. Check that the SDK assets under `e.kormilo.eu/static/` return successfully. PostHog uses the visitor IP for the cookieless hash, then removes it before its own location lookup ([PostHog cookieless tracking](https://posthog.com/tutorials/cookieless-tracking#limitations)), so the country comes from the Worker described under "Country" and there is no city. After a change to the Worker or the SDK start, check that `$geoip_country_code` is set on new page views.
- Do Not Track is not honoured; the switch and Global Privacy Control are. The server events cannot see the switch (it lives in the browser), so they follow only Global Privacy Control, which the privacy page's "we also count nothing" line covers.
- Server events (sign-ins, new accounts) carry no country: posthog-node turns the lookup off by default, and the server's address would show the data centre anyway.
- The Worker's free plan stops at 100,000 requests a day; beyond that events simply carry no country. The country follows the IP address's location, so a VPN shows its exit country.
- Cookieless counting cannot follow anyone across days, so retention charts count a returning learner as new each day.
- No identity: funnels work within a day and per event, not per person across devices.
