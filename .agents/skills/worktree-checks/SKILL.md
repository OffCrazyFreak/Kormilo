---
name: worktree-checks
description: Sets up a Kormilo git worktree to run the checks, the dev server, or a dependency change. Use when working in a linked worktree and a check, build, server or install is needed.
---

# Checks inside a worktree

Create a worktree from `origin/dev`, never with `git checkout -B dev`, and give it its own branch named `<type>/<kebab-description>`.

## Install

Give every worktree its own install, which takes seconds when the pnpm store is warm:

```bash
pnpm install --frozen-lockfile
```

Never link or symlink the main checkout's `node_modules` into a worktree. pnpm run there rewrites the shared links to point into the worktree, and the main checkout breaks once the worktree is deleted. Check the main checkout with `find node_modules -maxdepth 1 -type l -lname '*worktrees*'`; any output means it needs `rm -rf node_modules && pnpm install --frozen-lockfile`.

The install also sets `core.hooksPath` to `.githooks`, which holds the commit message check.

## Checks

Run each until it passes:

```bash
pnpm check
pnpm dead-code
pnpm code-audit --base origin/dev
```

Without `--base`, the audit compares nothing and passes. Run `pnpm build` too when the change touches routing, server functions or config.

## Dev server

`pnpm dev` takes port 3000 and stops when it is taken, because local sign-in expects `http://localhost:3000`. When the main checkout's server holds 3000 and the change needs no sign-in, run `./node_modules/.bin/vite dev --port 3001` instead.

Copy `.env.local` from the main checkout when the change needs it, and delete the copy when done. Without it the app runs on `local.db` with sign-in off; `pnpm local:setup` creates that database and `.env.local`.

Stop the server by its PID from `ss -ltnp`, never with `pkill -f`, whose pattern can match and kill your own shell. Stop it before switching branches too, because it rewrites `src/routeTree.gen.ts`.

## Dependency change

Ask the owner before adding a dependency. Regenerate the lockfile in full for every dependency change, a single bump included:

```bash
rm -rf node_modules pnpm-lock.yaml dist
pnpm install
```

For a new package, run `pnpm add <name>@<version>` first. Check that its licence is MIT, Apache-2.0, ISC or BSD, and list the unrelated updates in the PR body.

## Cleanup

After the merge, remove the worktree with `git worktree remove` and delete its branch.
