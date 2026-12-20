# iPhone app (App Store)

Kormilo ships to the App Store as a Capacitor app that carries its own screens. `pnpm build:ios` writes every screen as static files (TanStack Start's SPA mode), and the app shows them from the phone, so lessons, practice and the mock exam work without a connection. The app calls kormilo.eu only for what needs the server: sign-in, sync and reminders. Unlike the Android app ([ANDROID.md](./ANDROID.md)), a website deploy does not reach the iPhone app: changed screens reach iPhones with the next App Store release.

The work is tracked in issue #291. Everything waits for the Apple Developer account; until then the app builds and runs only in the simulator on GitHub's macOS runner.

## Quick reference

| Thing | Value |
| --- | --- |
| Bundle id | `eu.kormilo.app`, the same as the Play package |
| Generator | Capacitor 9.2 (`capacitor.config.ts`, the Xcode project in `ios/`) |
| App files | `dist/client` from `KORMILO_TARGET=ios vite build`, copied into the app by `cap sync ios` |
| Address inside the app | `capacitor://localhost` (`IOS_APP_ORIGIN` in `src/lib/native/ios-app.ts`) |
| Devices | iPhone only (`TARGETED_DEVICE_FAMILY = 1`), iOS 16.4 and later, the oldest WebKit the web code supports (docs/DEVELOPMENT.md) |
| Languages | `CFBundleLocalizations` lists the six site languages |
| Native features | haptics, the share sheet (copying the link when it fails) and the status bar through `@capacitor/haptics`, `@capacitor/share` and `@capacitor/status-bar` |
| CI | `.github/workflows/ios.yml` builds for the simulator and saves a screenshot of the first screen |

## Why the screens ship inside the app

The first trial (2026-12-19) loaded kormilo.eu in the app through Capacitor's `server.url`. Capacitor's config docs say that setting "is not intended for use in production" ([config](https://capacitorjs.com/docs/config)), a Capacitor maintainer wrote in 2026 that loading an external website "may put you at risk of app store rejection" ([capacitor#8242](https://github.com/ionic-team/capacitor/issues/8242)), and App Review guideline 4.2 asks for more than "a repackaged website" ([guidelines](https://developer.apple.com/app-store/review/guidelines/)). The popular open source Capacitor apps (AFFiNE, Logseq, Audiobookshelf, Compass) all ship their web build inside the app. The owner approved this on 2026-12-20.

## How the build differs

One flag, `__KORMILO_IOS_APP__`, set by `vite.config.ts` when `KORMILO_TARGET=ios`, becomes `IS_IOS_APP`. The website build has it false, so every app-only branch and plugin drops out of the website bundle.

- `vite.config.ts` turns on SPA mode with the shell written to `index.html`, and leaves out the Netlify adapter, the localized manifests and the service worker. Capacitor answers every address with `index.html`, and the router takes it from there.
- Server functions go to `https://kormilo.eu` through `createStart({ serverFns: { fetch } })` in `src/start.ts` (`serverUrl` in `src/lib/native/ios-app.ts`).
- The shell is prerendered once, in Croatian. On another language's address `useAppShellLanguage` loads the root again on the phone and hides the page meanwhile, so the launch colour shows instead of Croatian text.
- The app opens on "/", where the website has its landing page; the app goes to Početna in the learner's chosen language, else the phone's (`launchLocale`).
- The app counts as installed, so no install offer shows, registers no service worker (WebKit allows none on `capacitor://`) and offers no web push. Its reminders go through Apple's push service (issue #291, PR 2).
- Sign-in stays off in the app until native sign-in lands (issue #291, PR 3), because Google refuses its web sign-in inside an app's web view ([Google policy](https://developers.google.com/identity/protocols/oauth2/policies)).
- Analytics counts the app like kormilo.eu (`canTrackHere` in `src/lib/analytics/gate.ts`, with the same opt-out and Global Privacy Control rules) and reports `display_mode: "ios-app"`.

## What the server allows the app

The app calls across origins, from `capacitor://localhost` to kormilo.eu. `src/lib/http/ios-app-cors.ts` answers its preflight and lets it read answers, only for `/_serverFn/` and `/api/`, and only for that exact Origin. The CSRF check in `src/start.ts` accepts the app's cross-site requests by the same Origin. No website can send `capacitor://localhost` as its Origin, and the app's web view has a cookie store of its own, so these requests never carry a learner's browser cookies.

## Building

The Capacitor command line needs Node 24 (`npx node@24` works where the default is older).

```sh
pnpm build:ios            # KORMILO_TARGET=ios vite build && cap sync ios
```

To try the app files in a desktop browser, serve `dist/client` with every unknown path answered by `index.html` (what Capacitor does). Server calls then go to kormilo.eu.

The icon (`AppIcon-512@2x.png`, 1024 pixels, opaque) and the launch image (`splash-2732x2732*.png`) come from `scripts/generate-pwa-assets.mjs` with the rest of the icons ([PWA.md](./PWA.md)).

## Still to come (issue #291)

1. Reminders through Apple's push service.
2. Native Google and Apple sign-in with bearer tokens.
3. Signing and TestFlight upload in CI, once the Apple keys exist.
