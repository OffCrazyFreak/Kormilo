# Installable app (PWA)

Kormilo installs to the home screen or desktop and keeps working without signal. The setup is a manifest, a service worker, one shared install hook and the install surfaces in `src/components/custom/pwa/`. The app is TanStack Start on Vite, so the worker is built with vite-plugin-pwa and Workbox.

The same site also ships to Google Play as a Trusted Web Activity; that wrapper, its asset links file and its release steps are in [ANDROID.md](./ANDROID.md).

## Quick reference

| Thing | Value |
| --- | --- |
| Colours | `background_color` and `theme_color` both `#04122a` (the dark app background, because an installed app takes the system bar colour from the manifest alone and cannot follow the theme; the generated iOS launch screens use the same `#04122a`, while the icons put the ivory wheel and gold arrow on the same navy tile; the page head still has a light and a dark `theme-color`). The bars along the screen edge (bottom tabs, exam and practice action bars) follow the theme, so in light mode an installed app can show a dark system bar under a light bottom bar; `ThemeSync` sets the page's `theme-color` to match the theme |
| Worker source | `src/sw/sw.ts`, type-checked on its own with `tsc -p src/sw` (the DOM and WebWorker types clash, so the root `tsconfig.json` excludes it) |

## Installing from a store

Every install button (the banner, the landing card and perk, and the row in Postavke) goes through `useInstallAction`. Where the device has a public store listing in `src/lib/pwa/app-stores.ts`, the banner, card and perk open that listing (Google Play on Android, the App Store on iPhone and iPad) and say so, and the Postavke row opens a sheet that offers the store or adding the web app from the browser. Without a listing every button works as before: the browser's install prompt where there is one, else the manual steps. The list stays empty until a listing is public, because a store link to an unpublished app shows "not found". When Google Play goes to production, add `android: { store: "googlePlay", url: "https://play.google.com/store/apps/details?id=eu.kormilo.app" }`; add `ios` once the App Store listing is live. Turning a listing on also shows the install banner in every browser on that platform, webviews included, because a store link works everywhere; iPhone reminders still ask for the web app on the home screen, since web push needs it. A desktop has no store, so it always installs from the browser. The manifest lists the Google Play app in `related_applications`, and the Android app's asset statement (`asset_statements`, written by Bubblewrap) confirms the link, so Chrome on Android answers `navigator.getInstalledRelatedApps()` (asked only on Android, where the Play app can exist) and the site hides every install offer on a phone that already has the Play app; the install surfaces wait up to two seconds for that answer before they show, so nothing flashes, and an answer that comes later is ignored so an open install sheet is never pulled away. A Play app from the closed test counts as installed too: someone who has the app needs no second copy from the browser. Other browsers lack that call and keep the offer.

## How the worker is built

vite-plugin-pwa 2.0 skips building the worker with TanStack Start: it reads its output folder from the last Vite config it saw, which is the server build, and treats that as a server build. `vite.config.ts` therefore sets `outDir: "dist/client"` and a small plugin, `build-service-worker`, calls the plugin's `generateSW()` after the client build. Check `dist/client/sw.js` and its "precache N entries" line after a build when you change the plugin or Vite.

The worker precaches the Croatian files in `assets/` and the favicons (fetched in the background on the first visit); `globIgnores` in `vite.config.ts` leaves out the `messages-`, `content-` and `areas-` chunks of every language except Croatian (built from `LOCALES`, so a new language needs no change there), which the `language-chunks` route below keeps the first time they load. It also precaches the offline page of every language (`/offline`, `/en/offline`, `/de/offline`, `/it/offline`, `/sl/offline`, `/hu/offline`), which is server rendered, so each is listed as an extra entry and fetched when the worker installs. The catch handler serves the offline page of the failed address's language.

Each language links its own manifest from the page head (`manifestHref`): `manifest.webmanifest` for Croatian, `manifest-en.webmanifest`, `manifest-de.webmanifest`, `manifest-it.webmanifest`, `manifest-sl.webmanifest` and `manifest-hu.webmanifest` written at build time by `localizedManifests` in `vite.config.ts` from the same base, with the same `id` and `scope` and its own `lang`, name, description, `start_url` and shortcuts. iOS ignores the manifest language, and an installed app keeps the language it was installed from.

## What the worker does

- Account sync and every other server call (`/_serverFn/`, `/api/`) go straight to the network and never touch Cache Storage, so private data stays out of it.
- On a failed document fetch for the Google callback, the worker redirects to the fixed path `/offline?signIn=interrupted`. Other server paths get a network error. The page fallback must never start the client router at a server-only URL. HTTP responses, including valid redirects and error statuses, still pass through.
- Page loads try the network first (4 seconds), keep the last answer in the `pages` cache (40 entries, 7 days) and use it when the network fails.  No page is excluded: the app's HTML is the same for everyone and the name and e-mail load on the client. When a new worker activates, the `pages` cache is deleted, because cached pages point at the previous build's chunks.
- A page that is neither online nor cached gets the precached `/offline` document. The browser hydrates it at the real address, React reports a hydration mismatch (the markup is the offline page, the route is another) and renders the right route in the browser. Every route is in the precached bundle, so lessons, practice and the mock exam work without signal this way. The console error is expected and harmless offline; do not "fix" it by caching more documents.
- The translated message, area and course chunks use cache-first (`language-chunks` cache, 30 days). It holds three chunks per translated language across two builds so previously opened languages also work offline.
- Images and fonts use stale-while-revalidate (`static` cache, 80 entries, 30 days).
- `skipWaiting` is off, so a deploy waits for the learner's "Osvježi" and the old worker keeps serving the chunks that open tabs ask for.

The precache already holds every Croatian route, lesson visual and content chunk after the first visit, so a prefetch of pages or visuals would only move their evaluation earlier. Measured on a production build at 4x CPU slowdown (2026-12-13), preloading visual chunks and idle-preloading the five main screens did not shorten what a learner waits, so neither is built. The router preloads a screen on hover or touch (`defaultPreload: "intent"`), and that is kept.

Caching headers are in `netlify.toml`: `must-revalidate` on `/sw.js` and every language's manifest, `immutable` on `/assets/*`. Change them together with the worker.

## Regenerating the images

The installed shortcut images preserve the original artwork. With sharp 0.35.6, lucide-react 1.94.0 generated different bytes for `ucenje.png` and `ucenje-any.png`. Using lucide-react 0.577.0 in a disposable copy reproduced both published files. Review image differences before replacing the shortcuts. The app itself uses the current dependency.

`scripts/generate-pwa-assets.mjs` draws the favicons (`public/favicon.svg` and `favicon.ico`), icons, launch screens and shortcut tiles from the logo mark, whose shapes live in `src/components/custom/layout/brand/brand-mark-shape.ts` (a trace of the owner's ship's wheel concept, shared with `BrandMark`). The script does not redraw the share image: after a wheel change also render the six share images (`public/og-image.png` and `og-image-<locale>.png` for each translation) as [SEO.md](./SEO.md) describes. sharp is not a dependency: install it in a throwaway folder (`npm i sharp`) and run `SHARP_FROM=/that/folder/ node scripts/generate-pwa-assets.mjs`. The iOS device list is `src/lib/pwa/ios-splash-screens.json`; the head tags come from `src/lib/pwa/ios-startup-images.ts`. Retake the two screenshots in `public/screenshots` from a production build when the Lekcije screen changes. The README's pictures are separate: `docs/screenshots/` holds English phone shots (under `/en`, light theme) of home (Početna), Learn, a lesson, Practice, Exam, Progress and Preferences (`preference-phone.png`) at 390 wide (780 by 1688 pixels) and a desktop Learn shot at 1440 by 900, taken from a production build (`pnpm build`, then `vite preview` on a free port) signed in as the demo learner (`pnpm local:setup --demo`, then `pnpm dev:login` and its cookie), never a real account; compress them with `pngquant --quality=70-95` and retake them when those screens change.

## Left out on purpose

`share_target` (nothing in the app receives a shared link) and app badges. Push is used only for the daily study reminder, see [REMINDERS.md](./REMINDERS.md); the worker answers `push` and `notificationclick` in `src/sw/push.ts`.
