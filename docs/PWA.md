# Installable app (PWA)

eInstruktor installs to the home screen or desktop and keeps working without signal. The setup follows the owner's other app: a manifest, a service worker, one shared install hook and the same install surfaces. The stack differs (TanStack Start on Vite, not Next.js), so the worker is built with vite-plugin-pwa and Workbox instead of Serwist.

## Quick reference

| Thing | Value |
| --- | --- |
| Manifest | built by vite-plugin-pwa from `vite.config.ts`, served at `/manifest.webmanifest` |
| Start page | `/pocetna`, scope `/`, `display: standalone`, `lang: hr`, no orientation lock |
| Colours | `background_color` and `theme_color` both `#04122a` (the dark app background, because an installed app takes the system bar colour from the manifest alone and cannot follow the theme; the generated iOS launch screens and icons keep the brand navy `#002c78`; the page head still has a light and a dark `theme-color`). The bars along the screen edge (bottom tabs, exam and practice action bars) carry the `dark` class, so they are `#04122a` in light mode too and the system bar next to them has the same colour; the light page above them keeps its own colour |
| Worker source | `src/sw/sw.ts`, type-checked on its own with `tsc -p src/sw` (the DOM and WebWorker types clash, so the root `tsconfig.json` excludes it) |
| Worker active in | production builds only; `registerType: "prompt"`, so a deploy waits for the learner's "Osvježi" |
| Page head | `viewport-fit=cover` and `interactive-widget=resizes-content` (as the owner's other app), so `env(safe-area-inset-*)` works; `body` pads the left and right insets for landscape phones |
| Icons | navy tile with the white compass: `public/brand/icons` (any and maskable 192 and 512, apple-touch 180), `public/splash` (18 iOS launch screens), `public/brand/shortcuts` (Učenje, Vježba, Ispit, two tiles each) |
| Screenshots | `public/screenshots`, one narrow (390x844) and one wide (1920x1080), of the Učenje screen, listed in the manifest and used on the landing, where the phone sits at the left and the desktop one in front of it at the right, covering a corner of the phone |

## How the worker is built

vite-plugin-pwa 2.0 skips building the worker with TanStack Start: it reads its output folder from the last Vite config it saw, which is the server build, and treats that as a server build. `vite.config.ts` therefore sets `outDir: "dist/client"` and a small plugin, `build-service-worker`, calls the plugin's `generateSW()` after the client build. Check `dist/client/sw.js` and its "precache N entries" line after a build when you change the plugin or Vite.

The worker precaches the hashed files in `assets/` and the favicons (about 2.8 MB, fetched in the background on the first visit), plus `/offline`, which is server rendered, so it is listed as an extra entry and fetched when the worker installs.

## What the worker does

- Account sync and every other server call (`/_serverFn/`, `/api/`) go straight to the network and never touch Cache Storage, so private data stays out of it.
- Page loads try the network first (4 seconds), keep the last answer in the `pages` cache (40 entries, 7 days) and use it when the network fails. `/racun` is never kept, because its HTML carries the signed-in learner's name and email. The whole cache is deleted when a new worker activates, because cached pages point at the previous build's chunks.
- A page that is neither online nor cached gets the precached `/offline` document. The browser hydrates it at the real address, React reports error 418 (the markup is the offline page, the route is another) and renders the right route in the browser. Every route is in the precached bundle, so lessons, practice and the mock exam work without signal this way. The console error is expected and harmless offline; do not "fix" it by caching more documents.
- Images and fonts use stale-while-revalidate (`static` cache, 80 entries, 30 days).
- `skipWaiting` is off: the old worker keeps serving the chunks that open tabs ask for. `ServiceWorkerRegistration` (mounted in the root) registers the worker, asks it for updates when the tab becomes visible again, and stores the "update ready" callback in `src/lib/pwa/service-worker-update.ts`. `AppUpdatePrompt`, mounted where a Toaster exists (app layout and site layout), shows "Dostupna je nova verzija aplikacije eInstruktor." with "Osvježi".
- `netlify.toml` serves `/sw.js` and `/manifest.webmanifest` with `max-age=0, must-revalidate`, so a browser always asks for a new copy.

## Install surfaces (`src/components/custom/pwa/`)

`use-install-prompt.ts` is a module-level store read with `useSyncExternalStore`. It keeps one captured `beforeinstallprompt` event (a script in the root head stashes it on `window.__installPrompt` before hydration, because Chrome never fires it again), detects installed mode, iOS, macOS Safari, Android and desktop, and in-app browsers, and exposes three gates:

| Gate | Means | Used by |
| --- | --- | --- |
| `canShowInstallUI` | an install is one tap away: a captured prompt, or iOS | the floating banner, `InstallCard` without `permanent` |
| `canPromoteInstall` | an install is possible at all, prompt or browser menu | the landing section |
| `showUnsupportedNotice` | no install route (Firefox on a computer, in-app browsers) | the landing card, which then names another browser |

- `install-banner.tsx`: a dismissible floating banner. It is a card at the bottom right from `md` (full width below). In the app layout it stays above the bottom bar until `lg`, where the bottom bar goes; on the site layout it sits at the bottom edge. It is not mounted on full-screen routes (lesson, practice, exam). Closing it snoozes it for 7 days (`src/lib/pwa/install-banner-snooze.ts`, localStorage key `einstruktor:install-banner-dismissed-at`). It carries `data-bottom-bar`, so the back to top button sits above it.
- `install-card.tsx` with `permanent`: the landing card; `install-perk.tsx`: the landing row "Instaliraj kao aplikaciju". Both live in `src/features/landing/components/sections/pwa-section.tsx`.
- `install-instructions-sheet.tsx`: manual steps in a bottom sheet, one list each for iOS, macOS Safari, Android and desktop.
- `install-copy.ts`: all install wording in one place, so the banner, card and sheet cannot contradict each other.
- `request-persistent-storage.tsx`: asks the browser to keep the learner's progress (localStorage) from being evicted, silently.

## Regenerating the images

`scripts/generate-pwa-assets.mjs` draws the icons, launch screens and shortcut tiles from the logo mark. sharp is not a dependency: install it in a throwaway folder (`npm i sharp`) and run `SHARP_FROM=/that/folder/ node scripts/generate-pwa-assets.mjs`. The iOS device list is `src/lib/pwa/ios-splash-screens.json`; the head tags come from `src/lib/pwa/ios-startup-images.ts`. Retake the two screenshots from a production build when the Učenje screen changes.

## Left out on purpose

`share_target` (the app has no search to receive a shared link), push notifications and app badges.
