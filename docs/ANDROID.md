# Android app (Google Play)

Kormilo ships to Google Play as a Trusted Web Activity (TWA): a small Android app that opens kormilo.eu in the phone's Chrome, full screen and without an address bar. The website stays the app. A deploy of the site reaches the Android app the same way it reaches the browser (the update prompt from the service worker, see [PWA.md](./PWA.md)), so a new Play release is only needed when something in `android/` changes (name, icon, colours, version, Android settings).

## Quick reference

| Thing | Value |
| --- | --- |
| Package name | `eu.kormilo.app` (permanent: Play never lets it change) |
| Store name | `Kormilo: voditelj brodice` (30 characters at most on Play) |
| Generator | [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) CLI 1.28.1, which writes the Gradle project from `android/twa-manifest.json` |
| Start URL | `/pocetna`, scope `/`, the same as the web manifest |
| Fallback | Custom Tabs when the phone has no browser that supports TWA |
| Notifications | `enableNotifications: true`: the daily Web Push reminder shows as a notification of the Kormilo app (notification delegation) |
| Trust file | `public/.well-known/assetlinks.json`, served as JSON by the header in `netlify.toml` |
| Signing key | upload key outside the repo, alias `upload`; Google re-signs releases with its own key (Play App Signing) |

## How the app trusts the site

Android only hides the address bar when the site says the app is its own. Chrome reads `https://kormilo.eu/.well-known/assetlinks.json` and compares the SHA-256 fingerprints listed there with the certificate of the installed app. The file lists the upload key today. Play signs new apps with hybrid signing, which gives three Google keys ([Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756)), so after the first upload the file holds four fingerprints:

1. The upload key, which signs the builds made on this machine (for the emulator and sideloaded tests).
2. Google's three app signing keys, which sign what Play delivers. After the first upload copy them all with "Copy all certificate fingerprints" on the Play app signing page; the Digital Asset Links snippet there shows only one of them. Add the three to `sha256_cert_fingerprints` in `public/.well-known/assetlinks.json` next to the upload key and release that file to `main` before anyone tests the Play build.

When the address bar shows inside the installed app, a fingerprint is missing or wrong; `adb logcat | grep OriginVerifier` says which. The file must be live on `main` before testers install the Play build, and every later deploy must keep it: a Netlify rollback to a deploy without it (or without Google's fingerprints) brings the address bar back on installed phones, so check `curl https://kormilo.eu/.well-known/assetlinks.json` after a rollback.

## Building

Bubblewrap needs JDK 17 and the Android SDK; neither is part of the repo or of `package.json`. `~/.bubblewrap/config.json` points at both. The SDK path needs a `tools` folder (Bubblewrap still checks the old layout), so link `cmdline-tools/latest` to `tools` inside the SDK.

```bash
cd android
ln -s /path/to/backup/upload-keystore.jks upload-keystore.jks   # the key is never committed
export BUBBLEWRAP_KEYSTORE_PASSWORD=...  BUBBLEWRAP_KEY_PASSWORD=...
npx @bubblewrap/cli@1.28.1 update --skipVersionUpgrade   # after editing twa-manifest.json
git diff -- build.gradle gradle/wrapper/gradle-wrapper.properties
# Restore only the generator’s version downgrades after checking the diff.
git restore --source=HEAD --patch -- build.gradle gradle/wrapper/gradle-wrapper.properties
bash gradlew :app:assembleDebug
npx @bubblewrap/cli@1.28.1 build --skipPwaValidation      # writes app-release-bundle.aab and app-release-signed.apk
```

`update` downloads the icons from the URLs in `twa-manifest.json`, so deploy a changed icon to kormilo.eu first. It rewrites the Gradle project from `twa-manifest.json`, so change `twa-manifest.json` and never the generated files by hand. For a Play release raise `appVersionCode` (and `appVersionName`) first, or `bubblewrap update` without `--skipVersionUpgrade` does it. Upload `app-release-bundle.aab`; the `.apk` is for the emulator. Build output and the key are ignored by `android/.gitignore`.

Start from a clean checkout. Bubblewrap 1.28.1 can restore Gradle 8.11.1 and Android Gradle plugin 8.9.1. Keep the reviewed versions when regenerating. [Android Gradle plugin 8.13.2](https://developer.android.com/build/releases/agp-8-13-0-release-notes) supports the project’s API level 36 and requires Gradle 8.13 or newer. The debug build passed with Gradle 8.14.9 on 2026-12-21. The website checks do not build this Android package; `.github/workflows/android.yml` builds the debug app and an unsigned Play bundle when a pull request changes `android/`. The automatic updates of Gradle and the Android Gradle plugin belong together, so merge them as one.

Bubblewrap writes the launcher shortcut labels only in Croatian. The other languages live in `app/src/main/res/values-<lang>/shortcuts.xml`. `update` deletes these files, so restore them after it with `git checkout -- app/src/main/res/values-*`, and keep them in step with the shortcuts in the web manifests.

Keep `enableSiteSettingsShortcut: true`. With `false`, android-browser-helper 2.8.0 still enables its site settings activity on launch, the generated manifest no longer declares it, and the app crashes at start with "Component class ... does not exist" (seen with Bubblewrap 1.28.1 on 2026-12-19).

## The signing key

The upload key is a file plus a password, kept outside the repo with two backups. Losing it does not lose the app, because Play App Signing holds the real key: the owner can ask Google support to reset the upload key, which takes days. Never commit it, never paste its password into an issue or a log.

## Testing

On Linux the Android emulator with a Google Play system image works (KVM). From `android/`, install with `adb install -r app-release-signed.apk`, open with `adb shell am start -n eu.kormilo.app/.LauncherActivity`. Check that:

- the address bar is hidden (it shows until `assetlinks.json` with this key's fingerprint is live);
- Google sign-in opens Google's page with a small toolbar and returns into the app (the callback stays in the app because it is inside the verified scope);
- the daily reminder arrives as a Kormilo notification after it is switched on in Preference;
- lessons opened before still open offline;
- a link to a kormilo.eu lesson opens in the app.

## Play Console

When the app reaches production, turn on the store link for Android in `src/lib/pwa/app-stores.ts` (see [PWA.md](./PWA.md#installing-from-a-store)), so the website's install buttons send Android visitors to Google Play.

The developer account is a personal account. Google requires personal accounts made after 2023-11-13 to run a closed test with at least 12 testers opted in for 14 days in a row before the first production release ([Play Console Help](https://support.google.com/googleplay/android-developer/answer/14151465)); testers have to use the app and give feedback, and an update during the test helps. The listing needs a privacy policy link (`https://kormilo.eu/pravila-privatnosti`), the Data safety form, the content rating questionnaire, the target audience, an account deletion link that works without the app (`https://kormilo.eu/pravila-privatnosti#deletion`, the "Brisanje računa" section; every legal section has its key as an anchor) and a note for reviewers that everything works without an account.

## Ratings

Inside the Play app only (`isInAndroidApp`), Postavke, Aplikacija has "Ocijeni Kormilo", a plain link to the Play listing, and a mock exam passed moments ago shows a card with the same link and "Ne, hvala" (`RateOnPlayCard`). It counts as asked only when the learner taps either button (stored under `kormilo:play-rating-asked`), so a card hidden behind the sign-in sheet or scrolled past comes back after the next pass; once answered it never shows again on that device. The text states a fact with no question before it and no reward. While the app is in the closed test the listing opens only for opted-in testers, which is everyone who has the Play app. Google's own in-app review card cannot be opened from a Trusted Web Activity: Bubblewrap closed it as not feasible ([bubblewrap#649](https://github.com/GoogleChromeLabs/bubblewrap/issues/649)), and the workaround is a custom Android Activity that `bubblewrap update` would have to keep. Play's guidance allows a plain link to the listing for a button ([in-app review](https://developer.android.com/guide/playcore/in-app-review)); the policy forbids rewards for ratings ([Play policy](https://support.google.com/googleplay/android-developer/answer/9898684)).
