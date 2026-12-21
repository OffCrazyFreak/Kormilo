# Start an independent learning app

Start with the lesson renderer and search. Add the question interaction or the rehearsal reducer only when needed. Each product owns its content, rules, learner data, releases and rollback. A lesson made of supported blocks should be a data change. A different way to practise can require a new screen.

## What the local proof established

At `bb9cb044` two disposable builds used the original lesson block dispatcher, search and different practice interactions. An additional searchable lesson needed only a catalog edit in each build. Both restored their own local record offline, even with the same lesson ID. They used new single-page shells, local write endpoints and separate SQLite files. Every web file matched its copy in each unsigned iOS project. The examples did not test login, cross-device sync, native execution, signing or deployment.

A whole-app copy still needs work. Removing boating data breaks the imports in `src/content/active-course-loaders.ts`, `active-assessment.ts` and `base-course.ts`. The visual registry imports marine diagrams. The full reader, course types, [progress](./PROGRESS.md) and account sync schema assume licence categories A and B. The [course checker](./CONTENT.md#invariants) exercises those specific formats. Replace the affected rules in the new product. Never invent a category to make a check pass.

## Export a reviewed set of files

Confirm ownership, use, visibility, notices and third-party rights before distributing anything. Read [the licence](../LICENSE), [commercial terms](../COMMERCIAL_LICENSE.md) and [contributor agreement](../CLA.md). Preserve required notices. Check artwork, fonts and dependencies separately. The public licence restricts commercial use.

Run this Bash block from a clean source checkout. Choose `questions`, `rehearsal` or `reader`. The reader subset was checked as an export only. The other two modes were built with product code. The output is a source selection for a new app. It needs the product files below before it can build. Review the list again when changing the pinned revision.

```bash
set -euo pipefail
mode=questions
revision=bb9cb0444d0b8226021f6c4277a9cfe0d76bc2f5
paths=(
  LICENSE CLA.md COMMERCIAL_LICENSE.md
  src/components/custom/markdown/{parse-markdown.ts,safe-markdown.tsx}
  src/features/learn/components/blocks/{lesson-block,callout-block,table-block,table-cards}.tsx
  src/lib/{utils.ts,i18n/locales.ts,search/{course-search,lesson-text,search-text,text-search}.ts}
)
case "$mode" in
  questions)
    paths+=(
      src/components/custom/question/{answer-option.tsx,grade-answer.ts,question-feedback.tsx,question-view.tsx}
      src/components/custom/surface/flat-surface.ts
      src/lib/{practice/practice-session.ts,exam/grade-selection.ts,content/{option-order,seeded-shuffle}.ts}
      src/messages/en/question.json
    ) ;;
  rehearsal) paths+=(src/features/practice/utils/flashcard-session.ts) ;;
  reader) ;;
  *) exit 2 ;;
esac
out=$(mktemp -d)
git archive "$revision" -- "${paths[@]}" | tar -xf - -C "$out"
diff -u <(printf '%s\n' "${paths[@]}" | LC_ALL=C sort) <(cd "$out" && find . -type f | sed 's|^./||' | LC_ALL=C sort)
test -z "$(find "$out" -type l -print -quit)"
printf 'Review the exported files in %s\n' "$out"
```

[Git archive](https://git-scm.com/docs/git-archive) exports tracked files from a commit. Keep the archive and destination details private. Inspect the extracted files before starting fresh history in a directory outside any existing repository. Exclude credentials, environment files, private notes, databases, Git metadata, agent settings, workflows, hosting links and signing material. Do not copy the repository root or a dependency directory.

## Supply the product files

1. Start a private package with its own lockfile. The proof used Node 24, pnpm 12, TypeScript 7, React 19, React DOM, React type packages, Vite 8, Tailwind CSS 4 with its Vite plugin, Lucide React, use-intl, clsx and tailwind-merge. The question feedback file also imports TanStack React Router. Approve dependencies before installation. Use strict TypeScript with the React JSX transform and resolve `@/` to `src/` in TypeScript and Vite.
2. Define `src/content/types.ts` for the supported lesson blocks, lessons and any question and option types. Define `ICourse` with lessons and a glossary and `ICourseTerm` in `src/content/course-types.ts`. Use stable IDs and keep area, lesson, title, summary and block data local. Configure enabled languages, the provider and messages. Keep `hr` in the `Locale` type even for English-only screens. The search code also calls `queryWords(query, "hr")` for Croatian forms. Change that fallback and its checks together if needed. Supply the `learn.blocks` labels and, for questions, the `question` namespace. Verify [translations](./I18N.md) in every enabled language.
3. Render `LessonBlock` with the block, lesson slug and session ID. Supply `src/components/custom/visuals/visual-frame.tsx` and `src/features/learn/components/blocks/check-block.tsx` even if a block type is unsupported. Both are static imports. Reject unsupported blocks before publishing. Pass `courseIndex(course).lessons`, the query and locale to `searchEntries`. Add a lesson containing a unique body word, find it and confirm the renderer and routes did not change.
4. For questions, use `startSession`, `practiceSessionReducer` and `QuestionView`. Keep weighting and mandatory errors in a product policy. With a custom verdict, pass `correct={null}` and show the reason separately. Replace the feedback link or disable it with `showLessonLink={false}` until the target route exists. For rehearsal, drive reveal, rating and repeat with `startFlashcards` and `flashcardReducer`. Save the current round and validate its IDs and phase on restore. A self-rating is not a grade.
5. Give the app its own origin, product ID, storage keys, database, schema, cache names, media and service worker. Validate the product, lesson, item and selected options before writing. Run two copies with the same lesson ID, reject unknown and foreign records, check both databases after each rejection and reopen each lesson with its server stopped. Cache public assets only. [Browser origins](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy) separate storage by port. Cookies need separate consideration. Keep providers disabled and use isolated profiles for account tests.
6. Start with local development and no credentials. Keep optional services off. Write fresh project instructions and environment examples with approval. Inspect the production output, manifest, cached files and actual requests for inherited hosts, branding, monitoring and old content. Block outbound requests before testing. Repeat the build from a clean directory with a frozen lockfile and no links to the source checkout.

## Reproduce the local checks

- Create `index.html`, `src/main.tsx`, `src/style.css`, `src/identity.ts`, `src/content/course.ts`, `src/policy.ts` and `src/storage.ts`. Mount the reader inside `IntlProvider`. Import Tailwind from the stylesheet and load it from the entry. Configure the Tailwind plugin in `vite.config.mjs`, add Vite client types and review all product colour tokens. Use local assets and restrict browser requests to the same origin.
- Assign two different ports on the loopback interface and different storage and cache prefixes. In each `server.mjs` use a local `node:sqlite` file and accept writes only from that origin. Serve only the built directory. Store one validated JSON record per lesson. The proof restored from browser storage. It did not read the database back or retry failed writes.
- After installing the approved dependencies and generating the lock, run `pnpm install --frozen-lockfile`, `pnpm exec tsc --noEmit` and `pnpm exec vite build`. Use `--offline` for a warm pnpm store. Generate the web manifest and service worker from the emitted public file list in a local `package-web.mjs`. Register the worker on the web only. Each example cached the root, HTML, manifest, stylesheet and script. Never intercept progress writes. Verify offline return with the server stopped.
- Give one multiple-choice item weights of 45, 45 and 10 with a threshold of 80. Make the 10-point choice mandatory and add a fourth, incorrect option worth zero that prevents a pass. Check all 16 selections, including an empty selection. Verify that 55 fails, 90 fails with a reason, all three correct choices pass and adding the incorrect option fails even at 100. Refresh before and after submission. For rehearsal, reveal two spoken prompts and one practical prompt, mark one for review, refresh and repeat only that prompt. Reject grade, pass and certificate fields.
- Submit a valid record, then try another product, unknown IDs, invalid options, a foreign origin and malformed JSON. Confirm that rejected writes leave both databases unchanged. Check the same lesson in each app in one browser tab at different origins. Inspect the resource log and cache contents. Repeat at 375 and 1440 pixels.
- For optional iOS packaging, use the same compatible versions of Capacitor core, CLI and iOS. Create a fresh `capacitor.config.json` with a distinct ID, name and `webDir` set to `dist`. Omit `server.url`. Run `pnpm exec cap add ios` once and `pnpm exec cap copy ios` after packaging. Compare each emitted file to `ios/App/App/public`. Check the generated bundle identifiers and plugin list.

## Before launch and after a fix

- Confirm the audience, syllabus, permissions, factual review and translation review. Approve the project name, repository, costs and deployment separately. Check metadata, legal and support links, sharing images, redirects, notifications, email, trusted login origins, cookie scope, preview telemetry and deletion requests.
- Review the new schema and migration against an empty, isolated database. Check anonymous use, login, account switching, offline return, retry after failed sync, sign-out and deletion in the target test environment. Rehearse deployment and rollback with the target's own backups and a compatible schema.
- Review [iOS](./IOS.md) and [Android](./ANDROID.md) separately. Use distinct package IDs, signing, domains, install links, push projects and store records. Compare [copied web assets](https://capacitorjs.com/docs/cli/commands/copy) with the build and inspect the native server destination. Verify installation and launch on the target platform before release.
- For each fix, record the source revision, behavior, affected products, target revision, test result, release and rollback privately. Record why a product can skip it. Review dependencies and port the smallest relevant diff into a separate branch. With unrelated histories, check a reviewed patch using `git apply --check` or reimplement the behavior. Reproduce the failure first, rerun target checks, then release independently. [Oracle's backporting notes](https://blogs.oracle.com/linux/backporting-patches-using-git) explain why a clean patch alone is insufficient.
