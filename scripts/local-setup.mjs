// One command for a fresh clone: pnpm local:setup. Safe to run again, it never overwrites a value you set.

import { spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { fillSecret } from "./env-file.ts";

const ENV_FILE = ".env.local";

if (!existsSync(ENV_FILE)) {
	copyFileSync(".env.example", ENV_FILE);
	console.log("Created .env.local from .env.example.");
}

const before = readFileSync(ENV_FILE, "utf8");
const after = fillSecret(before, randomBytes(32).toString("hex"));

if (after !== before) {
	writeFileSync(ENV_FILE, after);
	console.log("Generated BETTER_AUTH_SECRET in .env.local.");
}

if (!/^GOOGLE_CLIENT_ID=\S/m.test(after)) {
	console.log(
		"No Google credentials yet: the app works, only sign-in stays off. See README, Local sign-in.",
	);
}

const seed = spawnSync(
	process.execPath,
	[
		"--env-file-if-exists=.env.local",
		"--import",
		"./scripts/alias-loader.mjs",
		"scripts/seed.ts",
		...process.argv.slice(2),
	],
	{ stdio: "inherit" },
);

if (seed.status === 0) {
	console.log("Ready. Start the app with: pnpm dev (http://localhost:3000)");
}

process.exit(seed.status ?? 1);
