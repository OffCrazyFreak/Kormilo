# Product identity and saved data

## Public settings

`src/lib/product/identity.ts` supplies the name, official origin, role address, public links, store and push identifier, and asset paths. Keep this module free of browser APIs, secrets and app imports. The service worker, Vite, Capacitor and server code all read it. Keep the console and footer URL spellings intact when comparing existing links.

The official origin stays fixed on previews. The sitemap, page metadata, sharing and native server calls use it. The analytics gate compares the web host with the official host and checks the production build, consent and privacy signal. Analytics destinations, error reporting projects and server credentials remain separate. Changing the site origin does not provision or disable any of those services.

The manifest descriptions and shortcut labels stay in `vite.config.ts`. Check the six manifest files, localized share images and shortcut links after a build. The illustration, wordmark, marine diagrams, landing scene, CSS roles and translated product copy are separate assets. Check the static sitemap URL in `public/robots.txt`. Review `scripts/og-image.html`, the mark in the header and the landing wordmark together. Follow [PWA](./PWA.md) for icon generation. Compare generated assets in a disposable copy before replacing anything.

The Android package and iPhone bundle currently share the same identifier. Capacitor and the Apple push topic must agree with the signed target. Review `android/twa-manifest.json`, `android/app/build.gradle`, the Xcode project, `Info.plist`, signing associations and the two store records separately. Check [iPhone](./IOS.md) and [Android](./ANDROID.md) before changing any identifier.

## Existing installations

`src/lib/product/storage.ts` names the existing keys independently of the public name. A rename or a change of origin can strand existing records. Preserve each key and the shape it addresses unless a migration has been tested. There is no migration in this change.

- Browser local storage includes `kormilo:progress:v1`, `kormilo:sync-baseline:v1`, the viewer hint, theme, visual mode, vibration, language choice and suggestion dismissal, analytics opt-out, install snooze, Play rating prompt and push fingerprint. The initial theme script and the live switch both read `theme`.
- Tab storage includes the Android launch marker, completed exam celebration, login prompt and the `kormilo:session:` prefix for practice, oral rounds and interrupted sign-in. These records belong to the current tab.
- Native Preferences uses `kormilo.session-token` and `kormilo.apns-endpoint`. Keep sign-out and push cleanup separate from browser sessions.
- The worker owns `pages`, `language-chunks` and `static`. Workbox manages the precache. Account and server requests bypass caches. When an update takes over, reopen visited pages online before testing their offline return. Activation clears old page HTML to avoid references to removed bundles.

Authentication cookies, router history and Workbox internals remain library-managed. Sign-out retains local learning progress. A new account can receive that history on the same browser. The sync baseline belongs to the account that produced it. See [sync](./SYNC.md) and [progress](./PROGRESS.md) before changing that behavior.

## Check a replacement

For a separate product, follow the [reuse guide](./REUSE.md). Give it its own origin, identifiers, storage and data services. Review the product-specific learner profile and sync checks. Verify that old lesson links redirect with their language, path and query intact, legal anchors work, and preview traffic stays out of production analytics. Compare a saved anonymous lesson, practice session and timed exam before and after the change. Check two tabs, a lost sync response, account switching and offline return in two languages.
