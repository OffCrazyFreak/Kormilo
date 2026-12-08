# SEO and legal pages

## Page head

- Set a route's head with `pageHead()` from `src/lib/seo/page-head.ts`; `/vizuali` is the exception and writes its own title and robots tag. To change the share image, replace `public/og-image.png` and keep it 1200 by 630.
- Pass `noindex: true` for app screens that should stay out of search; `/ucenje`, the area pages and every lesson, the intro lesson included, stay indexed.
- When the production domain is set, change `SITE_ORIGIN` in `src/lib/seo/site.ts` and the `Sitemap:` line of `public/robots.txt`, which holds the full sitemap URL.

## Sitemap and robots

- App screens are hidden with `noindex`, not with robots rules, because crawlers must load a page to see `noindex`.

## Legal pages

- The last-changed date and the contact link are in `src/features/legal/constants/legal.ts`. Update the date whenever the text changes.
- Keep the privacy page in step with [ACCOUNTS.md](./ACCOUNTS.md).

## Landing facts

- Exam facts on the landing live in `src/features/landing/constants/landing-content.ts` and must match the intro lesson (`src/content/voditelj-brodice/lecture-0.ts`).
- The area list on the landing reads `src/content/voditelj-brodice/areas-index.ts`, a second hand-kept list that keeps the bundle small (the sitemap, the app navigation and the area page read it too). Add a new area there as well as in the course's `index.ts`.
