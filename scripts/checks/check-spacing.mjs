// Fails when a class puts a gap, stack or vertical margin off the five spacing steps (docs/DEVELOPMENT.md, "Spacing").
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const STEPS = new Set(["0", "1", "2", "3", "4", "8", "px", "auto"]);
const SKIPPED = ["src/components/ui"];
const CLASS =
	/(?<![\w[\]-])(?:[\w[\]&>*:-]+:)?(gap|gap-x|gap-y|space-y|mt|mb)-(\d+(?:\.\d+)?|px|auto)(?![\w.-])/g;

function sourceFiles(dir) {
	return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
		const path = join(dir, entry.name);

		if (SKIPPED.includes(path)) {
			return [];
		}

		if (entry.isDirectory()) {
			return sourceFiles(path);
		}

		return /\.(ts|tsx)$/.test(entry.name) ? [path] : [];
	});
}

const offenders = [];

for (const file of sourceFiles("src")) {
	readFileSync(file, "utf8")
		.split("\n")
		.forEach((line, index) => {
			for (const match of line.matchAll(CLASS)) {
				if (!STEPS.has(match[2])) {
					offenders.push(`${file}:${index + 1}  ${match[0]}`);
				}
			}
		});
}

if (offenders.length > 0) {
	console.error(
		`${offenders.length} spacing classes are off the steps 1, 2, 3, 4 and 8:\n${offenders.join("\n")}`,
	);
	process.exit(1);
}
