// Git must not run hooks straight from the checkout: a stranger's branch could change them, and git would run the change on checkout, before anyone read it. So the hooks run from copies inside .git, refreshed by every pnpm install.

import { execFileSync } from "node:child_process";
import { chmodSync, copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = join(root, ".githooks");

function git(...args) {
	return execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
}

try {
	// Not .git/hooks: a global hook that also calls the repository's own hook there would call itself forever.
	const target = resolve(
		root,
		git("rev-parse", "--git-common-dir"),
		"kormilo-hooks",
	);

	mkdirSync(target, { recursive: true });

	for (const hook of readdirSync(source)) {
		copyFileSync(join(source, hook), join(target, hook));
		chmodSync(join(target, hook), 0o755);
	}

	git("config", "--local", "core.hooksPath", target);
} catch (error) {
	// An install without git, such as a downloaded copy, must still finish.
	console.warn(`Git hooks were not installed: ${error.message}`);
}
