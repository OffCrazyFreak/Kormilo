# SEO and legal pages

## Page head

- Set a route's head with `pageHead()` from `src/lib/seo/page-head.ts`; `/vizuali` is the exception and writes its own title and robots tag. Each language has its own share image (`public/og-image.png` for Croatian, `og-image-en.png`, `og-image-de.png`, `og-image-it.png`, `og-image-sl.png` and `og-image-hu.png`), chosen by `shareImagePath()` in `src/lib/seo/site.ts`. To change them, edit `scripts/og-image.html`, which layers the wheel and wordmark over the Riva marina and stores each language's tagline, subtitle and navigation labels in `COPY` (taken from `landing.json`, `seo.json` and `layout.json`), and render each one at 1200 by 630 with the headless Chrome command at the top of that file, passing `?lang=hr|en|de|it|sl|hu`. A new language needs its own entry and file.
- Pass `noindex: true` for app screens that should stay out of search; `/lekcije`, the glossary, the area pages and every lesson, the intro lesson included, stay indexed.
- Every indexed page names its own language version as canonical (the prefix is part of the address) and lists all language versions plus `x-default` (Croatian) as `hreflang` alternates; `og:locale` follows the page. Pages with `noindex` carry no alternates. The structured breadcrumb and `WebSite` data use the prefixed addresses and `inLanguage`.
- The production domain is `https://kormilo.eu`. To change it, edit `SITE_ORIGIN` in `src/lib/seo/site.ts` and the `Sitemap:` line of `public/robots.txt`, which holds the full sitemap URL; the other steps are in the Domain section of `docs/DEVELOPMENT.md`.

- Structured data (JSON-LD) goes in through `pageHead({ jsonLd })` with the helpers in `src/lib/seo/json-ld.ts`: `WebSite` on the landing, `BreadcrumbList` on area, lesson, glossary and sample pages. The same trail is visible at the top of those pages (`Breadcrumbs`, `src/components/custom/layout/breadcrumbs.tsx`); the first step reads the same message as the learn screen title (`seo.breadcrumb.learn` equals `learn.title`), so keep the two in step. The app emits no FAQ, Practice problem or Course info data, only `WebSite` and `BreadcrumbList`.
- Browser tabs use `Kormilo` on the landing page and `Kormilo - <localized page name>` elsewhere. [TanStack Router](https://tanstack.com/router/latest/docs/framework/react/guide/document-head-management) sets the title through the route head. Pass a short `tabTitle` where the share title is longer.
- Following [Google’s URL migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes), the server permanently redirects the old `/ucenje` tree to `/lekcije` with HTTP 308, preserving the locale, path and query.
- Share titles for areas and lessons read "{area}: lekcije za ispit za voditelja brodice" and lesson titles "{lesson}: ispit za voditelja brodice" (`seo.json`), so link previews carry the topic.
- Lesson block titles (`Zapamti`, `Primjer`, table captions) are `h2` under the lesson's `h1`, styled as before.

The landing page names the Croatian boat skipper exam and categories A and B in each translated share title and in its visible main heading. The slogan is part of that heading. The wordmark remains separate so drawing it on the canvas does not hide the heading. The [site name](https://developers.google.com/search/docs/appearance/site-names) uses one root URL across languages while each translation retains its own canonical URL. Google can [choose a different title](https://developers.google.com/search/docs/appearance/title-link) for a search result.

## Sample question pages

- `/pitanja` lists the areas and `/pitanja/<area>` shows six questions of one area with every option, the right answer marked and the explanation, in the page itself, so search engines and visitors without scripts can read them. They sit in the site layout, are indexed and are in the sitemap.
- The questions come from a server function (`src/features/samples/server/sample-questions.functions.ts`), so the browser never downloads the course for these pages (`site-paths.ts` lists the prefix). `pickSampleQuestions` takes evenly spaced questions without a picture; the choice is the same on every visit, so the page does not change between crawls.
- The Vizualizacije tab on `/pitanja` links to `/pitanja/vizualizacije`. A server function sends the lesson visuals grouped by course area, and the page loads each visual when the learner opens it. The page is available without an account and uses `noindex`.
- The page links to the practice screen. Add a new area and its page exists without more work.

## Sitemap and robots

- The sitemap lists the sample pages next to the learn pages, with one entry per page and language, each listing all versions (`xhtml:link`) and `x-default`. It has no `lastmod`: Google ignores a date it cannot verify, and the content has no real per-page change dates yet.
- App screens are hidden with `noindex`, not with robots rules, because crawlers must load a page to see `noindex`.

## Legal pages

- The pages are `/pravila-privatnosti` (Pravila privatnosti, Privacy Policy, Datenschutzerklärung) and `/uvjeti-koristenja` (Uvjeti korištenja, Terms of Use, Nutzungsbedingungen), with the same slug in every language. The old `/privatnost` and `/uvjeti` addresses, with their `/en`, `/de` and `/it` versions, answer with a 301 from `netlify.toml`; keep those rules for at least a year.
- The text is data: `legal.privacy.sections` and `legal.terms.sections` in `src/messages/<locale>/legal.json` hold ordered sections, each with a `title` and ordered `blocks`. `LegalSections` draws a string block as a paragraph and an object block as a list, so a new section or paragraph needs no code. Each section key is also the section's anchor (`#deletion`, `#rights`), and Google Play's account deletion link points at `/pravila-privatnosti#deletion`, so renaming that key breaks the Play listing; change the link in Play Console in the same release. The block key `optOutSwitch` draws the visit counting switch with its text as the label. Links and bold use the tags from `useLegalTags` (`<contact>`, `<issues>`, `<privacy>`, `<terms>`, `<account>`, `<azop>`, `<license>`, `<gpc>`, `<b>`).
- The last-changed date, the contact email and the outside links are in `src/features/legal/constants/legal.ts`. Write the date as `YYYY-MM-DD` and update it whenever the text changes; `formatWrittenDay` shows it as 12.12.2026. in Croatian, 12.12.2026 in German, 12/12/2026 in Italian, 12. 12. 2026 in Slovenian, 2026. 12. 12. in Hungarian and 2026-12-12 in English.
- Keep the privacy page in step with [ACCOUNTS.md](./ACCOUNTS.md), [ANALYTICS.md](./ANALYTICS.md) and the Sentry settings: every processor, what it receives, where it keeps data and for how long.
- Why the texts say what they say (research of 2026-12-11): liability for intent or gross negligence cannot be excluded in advance (Zakon o obveznim odnosima, članak 345. stavak 1.), so the terms limit liability only "as far as the law allows" and lean on warnings; terms bind only when the user knew or should have known them (članak 295. stavak 5.), so the sign-in sheet and the progress card say that signing in accepts both pages; GDPR article 13 needs the controller's identity and contact, so the privacy page names the operator, Zagreb and contact@kormilo.eu.
- Owner decisions of 2026-12-12: the privacy page names no transfer safeguard for Turso (not in the Data Privacy Framework; its DPA is signed only on paid plans), and the operator is named as "Jakov Jakovac, Zagreb" with no street address. Both were accepted as small gaps to keep the app free and the address private. The consent line stays only in the sign-in sheet and the progress card; the header, sidebar, account menu and landing buttons start Google sign-in without it, by the owner's choice ("Leave as is").

## Landing facts

- Exam facts on the landing live in `src/features/landing/constants/landing-content.ts` and must match the intro lesson (`src/content/voditelj-brodice/lecture-0.ts`).
- The landing page reads only area metadata through `loadAreas`. The sidebar uses the ordered IDs from `src/content/active-course.ts`. The sitemap reads the same areas and lessons from the full base course on the server. [CONTENT.md](./CONTENT.md) explains how to add an area.
