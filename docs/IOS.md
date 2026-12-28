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
| CI | `.github/workflows/ios.yml` builds for the simulator (Vite `--mode simulator`, so its runs never reach the visit counts) and saves a screenshot of the first screen; its second job runs the [sign-in check](#sign-in-check) |

## Why the screens ship inside the app

The first trial (2026-12-19) loaded kormilo.eu in the app through Capacitor's `server.url`. Capacitor's config docs say that setting "is not intended for use in production" ([config](https://capacitorjs.com/docs/config)), a Capacitor maintainer wrote in 2026 that loading an external website "may put you at risk of app store rejection" ([capacitor#8242](https://github.com/ionic-team/capacitor/issues/8242)), and App Review guideline 4.2 asks for more than "a repackaged website" ([guidelines](https://developer.apple.com/app-store/review/guidelines/)). The popular open source Capacitor apps (AFFiNE, Logseq, Audiobookshelf, Compass) all ship their web build inside the app. The owner approved this on 2026-12-20.

## How the build differs

One flag, `__KORMILO_IOS_APP__`, set by `vite.config.ts` when `KORMILO_TARGET=ios`, becomes `IS_IOS_APP`. The website build has it false, so every app-only branch and plugin drops out of the website bundle.

- `vite.config.ts` turns on SPA mode with the shell written to `index.html`, and leaves out the Netlify adapter, the localized manifests and the service worker. Capacitor answers every address with `index.html`, and the router takes it from there.
- Server functions go to `https://kormilo.eu` through `createStart({ serverFns: { fetch } })` in `src/start.ts` (`serverUrl` in `src/lib/native/ios-app.ts`).
- The shell is prerendered once, in Croatian. On another language's address `useAppShellLanguage` loads the root again on the phone and hides the page meanwhile, so the launch colour shows instead of Croatian text.
- The app opens on "/", where the website has its landing page; the app goes to Početna in the learner's chosen language, else the phone's (`launchLocale`).
- The app counts as installed, so no install offer shows, registers no service worker (WebKit allows none on `capacitor://`) and offers no web push. Its reminders go through Apple's push service ([REMINDERS.md](./REMINDERS.md#iphone-app)).
- Analytics counts the app like kormilo.eu (`canTrackHere` in `src/lib/analytics/gate.ts`, with the same opt-out and Global Privacy Control rules) and reports `display_mode: "ios-app"`.

## Signing in inside the app

Google refuses its web sign-in inside an app's web view ([Google policy](https://developers.google.com/identity/protocols/oauth2/policies)), and the web view keeps no cookies for kormilo.eu, so the app signs in natively and carries its session as a bearer token.

1. The root asks `getAuthConfig` without waiting for it, so the app starts offline too. The server returns the iPhone app's Google client IDs only when `GOOGLE_IOS_CLIENT_ID` is set; without them the app shows no Prijava.
2. Prijava opens Google's own iOS sheet through `@capgo/capacitor-social-login` (`src/lib/native/native-google-sign-in.ts`) with a fresh nonce, so the sheet shows every time (no silent return of the last account after Odjava) and the token is bound to that sign-in. A closed sheet is no error.
3. The ID token goes to better-auth's `signIn.social({ provider: "google", idToken })`. The Google provider accepts the web and the iOS client as audiences (`src/lib/auth/auth.ts`).
4. better-auth's `bearer` plugin (with `requireSignature`, so only the signed token counts) answers with the session token in `set-auth-token`, which the server strips from every answer not meant for the app, so no script on the website can read it (inside the app, its own page code holds the token); the app keeps it with `@capacitor/preferences` (`src/lib/native/session-token.ts` through `phone-storage.ts`) and sends `Authorization: Bearer` with every better-auth call (`authClient`) and server function call (`src/start.ts`). Then the app loads again, as the website does after Google's redirect, but only once the token is saved on the phone; until then the running app keeps it and asks for the session itself.
5. Odjava ends that session with `authClient.signOut()` (with the same timeout and cancel as the website) and forgets the token unless a newer sign-in replaced it; account deletion forgets it too. The app's better-auth calls send no cookies (`credentials: "omit"`).

The token sits in iOS UserDefaults as plain text, which device backups include, so a restored backup carries the session to the new phone. A Keychain item with a `ThisDeviceOnly` setting would stay on the phone; the default Keychain setting migrates through an encrypted backup too.

`capacitor.config.ts` turns off the plugin's Facebook and Twitter providers, so the Facebook SDK never ships (App Review flags it as tracking). Sign in with Apple uses Apple's own sheet with the same server settings as the website ([ACCOUNTS.md](./ACCOUNTS.md#sign-in-with-apple)); the App ID needs the Sign in with Apple capability and the `com.apple.developer.applesignin` entitlement.

### The app's Google client

The iOS client (bundle ID `eu.kormilo.app`) was created on 2026-12-22 in the Google Cloud project of the website's client. Its ID lives in two places that must name the same client:

- `GOOGLE_IOS_CLIENT_ID` in Netlify (production), which the server hands to the app and accepts as a second audience. A changed value reaches the server with the next deploy.
- The reversed ID as a URL scheme under `CFBundleURLTypes` in `ios/App/App/Info.plist`, which Google's SDK needs to return to the app. Client IDs are public, so this one is in the repo, and changing it needs a new App Store build.

## What the server allows the app

The app calls across origins, from `capacitor://localhost` to kormilo.eu. `src/lib/http/ios-app-cors.ts` answers its preflight and lets it read answers, only for `/_serverFn/` and `/api/`, and only for that exact Origin. The CSRF check in `src/start.ts` accepts the app's cross-site requests by the same Origin. No website can send `capacitor://localhost` as its Origin, and the app's web view has a cookie store of its own, so these requests never carry a learner's browser cookies. better-auth trusts the same Origin (`trustedOrigins`) and the CORS answer exposes `set-auth-token`. Every Capacitor app on a phone has this Origin, so it proves nothing about who calls: only the bearer token does.

## Trap: never return a plugin from an async function

A Capacitor plugin is a proxy that answers every property, `then` included. JavaScript takes a value with `then` for a promise, so `async () => (await import("@capacitor/preferences")).Preferences` never finishes on the phone, and nothing reports it except `"Preferences.then()" is not implemented`. Hand on the module and take the plugin out where it is used, as `phone-storage.ts` and `native-push.ts` do. The simulator run starts the app without a stored session, so it does not catch this; the [sign-in check](#sign-in-check) does.

## Sign-in check

`pnpm check:iphone-sign-in` (`scripts/checks/check-iphone-sign-in.mjs`) builds the app and the website, starts the website on port 3100 with the local database, and opens the app's files in a desktop Chromium. It signs in, opens the app again and signs out, and fails when the session is not saved on the phone, not sent to the server, or still on the phone or valid on the server after signing out. It needs the browser once: `pnpm exec playwright-core install --only-shell chromium`. It overwrites `dist` and adds a session for the demo learner to `local.db`.

`scripts/checks/iphone-bridge.mjs` stands in for the phone: it answers the storage and Google plugins the way iOS does. The check passes the app's server calls to the local server with the app's Origin, and the server's own CORS answer must allow it. Google's sheet, the server's check of Google's token, WebKit and Apple push are made up or missing here, so a real iPhone still has to confirm sign-in.

The owner removed automatic tests on 2026-12-07 and approved this one as an exception on 2026-12-23, because the app could never read its saved session and no check noticed.

## Building

The Capacitor command line needs Node 24 or newer. Both iPhone workflows use Node 26. The website still uses the version in `.nvmrc`.

```sh
pnpm build:ios            # KORMILO_TARGET=ios vite build && cap sync ios
pnpm build:ios:simulator  # the same in Vite's simulator mode: use it for test runs, they never count as visits
```

To try the app files in a desktop browser, serve `dist/client` with every unknown path answered by `index.html` (what Capacitor does). The screens work, but server calls to kormilo.eu fail: the server answers only the Origin `capacitor://localhost`, and a desktop page has an `http://localhost` one. Test sign-in, sync and reminders in the simulator.

The icon (`AppIcon-512@2x.png`, 1024 pixels, opaque) and the launch image (`splash-2732x2732*.png`) come from `scripts/generate-pwa-assets.mjs` with the rest of the icons ([PWA.md](./PWA.md)).

## TestFlight and the App Store

`.github/workflows/ios-release.yml` (started by hand on `main`) has two jobs. `build` installs the dependencies and builds the screens on its own machine, with no secret and no access to the `app-store` environment. `testflight` starts only after an owner approves the `app-store` GitHub environment; it takes only the screens from the first job, installs the native plugins from the lockfile and prepares them with `scripts/link-ios-plugins.mjs` (what `cap sync` does, without running any dependency's code), archives the app with automatic signing, takes the version from `IOS_APP_VERSION` in `src/lib/native/ios-app-version.ts`, sets the build number to the [run number and attempt](https://docs.github.com/en/actions/reference/workflows-and-actions/variables) separated by a period and uploads it to App Store Connect, where it appears in TestFlight. For example, the first two attempts of run 17 use `17.1` and `17.2`. After a newer run has uploaded, start a new dispatch instead of retrying an older run. It stops with a notice while `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` or `APPLE_TEAM_ID` is missing from that environment's secrets. `ios/App/ExportOptions.plist` holds the export settings; the team id is added at run time.

The split exists because installing and building run the dependencies' own code: on the same machine, any bad package could have stolen the App Store Connect key. Two risks stay: a bad package can still change what the app shows and does (its screens and `capacitor.config.json` come from the first job), and Xcode builds Capacitor, the native plugins and their Swift packages on the machine that holds the key, so review those updates before a release. The release uses the committed `ios/App/CapApp-SPM/Package.swift` as its list of plugins; the "iPhone app" run fails when a plugin is missing from it.

`ios/App/App.xcodeproj/project.xcworkspace/xcshareddata/swiftpm/Package.resolved` pins the Swift packages that the plugins download (Google sign-in and what it needs) to exact commits, and both iPhone workflows refuse other versions, so a release holds only versions that a PR already built. When a plugin update needs newer ones, the "iPhone app" run on its PR fails at "Build for the simulator" and puts a fresh `Package.resolved` in the `iphone-simulator` files; check the changes and commit it.

### Versions and older apps

Raise `IOS_APP_VERSION` in the PR that prepares the next App Store release, because Apple takes no more builds for a version it has already released.

An installed app keeps its own screens, so it can meet a newer server. On start, and again when the learner returns after an hour, it reads `GET /api/ios-app-version`. When its version is older than `OLDEST_SUPPORTED_IOS_APP_VERSION`, a notice that stays on screen until closed asks for an update. The answer also carries the App Store address from `src/lib/pwa/app-stores.ts`, because version 1.0 is built before its listing exists. Learning goes on, because the lessons are on the phone. Raise the oldest version only when a server change breaks older apps (a renamed server function file, a changed input) and the newer app is already in the App Store. Never change the address or the shape of that answer.

`ios/App/App/PrivacyInfo.xcprivacy` is the app's privacy manifest: no tracking, the reason `CA92.1` for UserDefaults (`@capacitor/preferences` keeps the session token and the push address there; Capacitor declares its own), and the data the app collects, matching the Play Data safety answers. The App Store privacy labels in App Store Connect must say the same:

| Data | Linked to the learner | Used for |
| --- | --- | --- |
| Name, email address, user ID | Yes (only with an account) | App functionality |
| Other user content (profile fields, reminder time, zone and language) | Yes | App functionality |
| Product interaction (progress synced to the account; PostHog counts) | Yes | App functionality, analytics |
| Device ID (the Apple push token, only with the reminder on) | Yes | App functionality |
| Coarse location (country for PostHog) | No | Analytics |
| Crash data and performance data (Sentry) | No | Analytics |

Nothing is used for tracking. The privacy page names the iPhone app in the signed-in section (`privacy.sections.signedIn.blocks.iosApp`).

### Owner steps for Apple

1. Enroll in the Apple Developer Program (99 USD a year): https://developer.apple.com/programs/enroll/
2. In Certificates, Identifiers & Profiles, register the App ID `eu.kormilo.app` with Push Notifications (and Sign in with Apple for #276): https://developer.apple.com/account/resources/identifiers/list
3. Create a key with Apple Push Notifications service (APNs), environment "Sandbox & Production": https://developer.apple.com/account/resources/authkeys/list . Set `APPLE_TEAM_ID`, `APNS_KEY_ID` and `APNS_PRIVATE_KEY` in Netlify ([REMINDERS.md](./REMINDERS.md#iphone-app)).
4. In App Store Connect, create the app with bundle ID `eu.kormilo.app`: https://appstoreconnect.apple.com/apps
5. Create a team App Store Connect API key with the Admin role, which can create the cloud-managed distribution certificate a fresh GitHub runner needs (App Manager keys are reported to fail there; unverified until the first run): https://appstoreconnect.apple.com/access/integrations/api
6. In the repository's `app-store` environment (already created: you are its required reviewer and it runs only from `main`), add the secrets `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (the key file's text) and `APPLE_TEAM_ID`: https://github.com/OffCrazyFreak/kormilo/settings/environments
7. Run "iPhone app to TestFlight" from the Actions tab on `main` and approve it; the key check comes after the approval, so a run without the secrets ends with a notice. Then add testers in TestFlight. If the archive fails with "no devices" for the provisioning profile, register one iPhone in the developer account and run it again.
