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
| Sign-in | Google's iOS SDK, session as a bearer token (see below) |
| Native features | haptics, the share sheet (copying the link when it fails) and the status bar through `@capacitor/haptics`, `@capacitor/share` and `@capacitor/status-bar` |
| CI | `.github/workflows/ios.yml` builds for the simulator (Vite `--mode simulator`, so its runs never reach the visit counts) and saves a screenshot of the first screen |

## Why the screens ship inside the app

The first trial (2026-12-19) loaded kormilo.eu in the app through Capacitor's `server.url`. Capacitor's config docs say that setting "is not intended for use in production" ([config](https://capacitorjs.com/docs/config)), a Capacitor maintainer wrote in 2026 that loading an external website "may put you at risk of app store rejection" ([capacitor#8242](https://github.com/ionic-team/capacitor/issues/8242)), and App Review guideline 4.2 asks for more than "a repackaged website" ([guidelines](https://developer.apple.com/app-store/review/guidelines/)). The popular open source Capacitor apps (AFFiNE, Logseq, Audiobookshelf, Compass) all ship their web build inside the app. The owner approved this on 2026-12-20.

## How the build differs

One flag, `__KORMILO_IOS_APP__`, set by `vite.config.ts` when `KORMILO_TARGET=ios`, becomes `IS_IOS_APP`. The website build has it false, so every app-only branch and plugin drops out of the website bundle.

- `vite.config.ts` turns on SPA mode with the shell written to `index.html`, and leaves out the Netlify adapter, the localized manifests and the service worker. Capacitor answers every address with `index.html`, and the router takes it from there.
- Server functions go to `https://kormilo.eu` through `createStart({ serverFns: { fetch } })` in `src/start.ts` (`serverUrl` in `src/lib/native/ios-app.ts`).
- The shell is prerendered once, in Croatian. On another language's address `useAppShellLanguage` loads the root again on the phone and hides the page meanwhile, so the launch colour shows instead of Croatian text.
- The app opens on "/", where the website has its landing page; the app goes to Početna in the learner's chosen language, else the phone's (`launchLocale`).
- The app counts as installed, so no install offer shows, registers no service worker (WebKit allows none on `capacitor://`) and offers no web push. Its reminders go through Apple's push service (issue #291, PR 2).
- Analytics counts the app like kormilo.eu (`canTrackHere` in `src/lib/analytics/gate.ts`, with the same opt-out and Global Privacy Control rules) and reports `display_mode: "ios-app"`.

## Signing in inside the app

Google refuses its web sign-in inside an app's web view ([Google policy](https://developers.google.com/identity/protocols/oauth2/policies)), and the web view keeps no cookies for kormilo.eu, so the app signs in natively and carries its session as a bearer token.

1. The root asks `getAuthConfig` without waiting for it, so the app starts offline too. The server returns the iPhone app's Google client IDs only when `GOOGLE_IOS_CLIENT_ID` is set; without them the app shows no Prijava.
2. Prijava opens Google's own iOS sheet through `@capgo/capacitor-social-login` (`src/lib/native/native-google-sign-in.ts`) with a fresh nonce, so the sheet shows every time (no silent return of the last account after Odjava) and the token is bound to that sign-in. A closed sheet is no error.
3. The ID token goes to better-auth's `signIn.social({ provider: "google", idToken })`. The Google provider accepts the web and the iOS client as audiences (`src/lib/auth/auth.ts`).
4. better-auth's `bearer` plugin (with `requireSignature`, so only the signed token counts) answers with the session token in `set-auth-token`, which the server strips from every answer not meant for the app, so no script on the website can read it (inside the app, its own page code holds the token); the app keeps it with `@capacitor/preferences` (`src/lib/native/session-token.ts`) and sends `Authorization: Bearer` with every better-auth call (`authClient`) and server function call (`src/start.ts`). Then the app loads again, as the website does after Google's redirect.
5. Odjava ends that session with `authClient.signOut()` (with the same timeout and cancel as the website) and forgets the token unless a newer sign-in replaced it; account deletion forgets it too. The app's better-auth calls send no cookies (`credentials: "omit"`).

The token sits in iOS UserDefaults as plain text, which device backups include, so a restored backup carries the session to the new phone. A Keychain item with a `ThisDeviceOnly` setting would stay on the phone; the default Keychain setting migrates through an encrypted backup too.

`capacitor.config.ts` turns off the plugin's Facebook and Twitter providers, so the Facebook SDK never ships (App Review flags it as tracking). Sign in with Apple uses Apple's own sheet with the same server settings as the website ([ACCOUNTS.md](./ACCOUNTS.md#sign-in-with-apple)); the App ID needs the Sign in with Apple capability and the `com.apple.developer.applesignin` entitlement.

### Owner steps for Google in the app

1. In the Google Cloud project of the website's client, create an OAuth client of type iOS with bundle ID `eu.kormilo.app` (free, needs no Apple account).
2. Set its client ID as `GOOGLE_IOS_CLIENT_ID` in Netlify (production).
3. Add the reversed client ID (`com.googleusercontent.apps.<number>-<id>`) as a URL scheme under `CFBundleURLTypes` in `ios/App/App/Info.plist`; Google's SDK needs it to return to the app. Client IDs are public, so this goes in the repo.

## What the server allows the app

The app calls across origins, from `capacitor://localhost` to kormilo.eu. `src/lib/http/ios-app-cors.ts` answers its preflight and lets it read answers, only for `/_serverFn/` and `/api/`, and only for that exact Origin. The CSRF check in `src/start.ts` accepts the app's cross-site requests by the same Origin. No website can send `capacitor://localhost` as its Origin, and the app's web view has a cookie store of its own, so these requests never carry a learner's browser cookies. better-auth trusts the same Origin (`trustedOrigins`) and the CORS answer exposes `set-auth-token`. Every Capacitor app on a phone has this Origin, so it proves nothing about who calls: only the bearer token does.

## Building

The Capacitor command line needs Node 24 (`npx node@24` works where the default is older).

```sh
pnpm build:ios            # KORMILO_TARGET=ios vite build && cap sync ios
pnpm build:ios:simulator  # the same in Vite's simulator mode: use it for test runs, they never count as visits
```

To try the app files in a desktop browser, serve `dist/client` with every unknown path answered by `index.html` (what Capacitor does). The screens work, but server calls to kormilo.eu fail: the server answers only the Origin `capacitor://localhost`, and a desktop page has an `http://localhost` one. Test sign-in, sync and reminders in the simulator.

The icon (`AppIcon-512@2x.png`, 1024 pixels, opaque) and the launch image (`splash-2732x2732*.png`) come from `scripts/generate-pwa-assets.mjs` with the rest of the icons ([PWA.md](./PWA.md)).

## Still to come (issue #291)

1. Reminders through Apple's push service.
2. Signing and TestFlight upload in CI, once the Apple keys exist.
