import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createClient } from "@libsql/client";
import { resolveDbConfig } from "../../src/db/config.ts";

function netlify(operation, data) {
	try {
		return JSON.parse(
			execFileSync(
				"netlify",
				["api", operation, "--data", JSON.stringify(data)],
				{
					stdio: ["ignore", "pipe", "ignore"],
					timeout: 30000,
				},
			),
		);
	} catch {
		throw new Error(
			`Netlify ${operation} failed. Check the CLI, login and site access.`,
		);
	}
}

function productionEntry(variable) {
	if (!variable.scopes?.includes("functions")) return undefined;
	return (
		variable.values.find((entry) => entry.context === "production") ??
		variable.values.find((entry) => entry.context === "all")
	);
}

function productionValue(site, key) {
	const account = { account_id: site.account_id, key };
	const variable = netlify("getEnvVar", { ...account, site_id: site.id });
	const selected =
		productionEntry(variable) ?? productionEntry(netlify("getEnvVar", account));
	return selected?.value;
}

function checkDeploy(expected) {
	const site = netlify("getSite", { site_id: "kormilo.eu" });
	const deploy = site.published_deploy;
	if (
		!deploy?.id ||
		deploy.context !== "production" ||
		deploy.state !== "ready" ||
		deploy.branch !== "main" ||
		deploy.commit_ref !== expected
	) {
		throw new Error(
			`Expected ready production on main at ${expected}. Published commit: ${deploy?.commit_ref ?? "unknown"}.`,
		);
	}
	return site;
}

function releaseMigrations(expected) {
	function read(file) {
		return execFileSync("git", ["show", `${expected}:drizzle/${file}`]);
	}
	const journal = JSON.parse(read("meta/_journal.json"));
	return journal.entries.map(({ tag, when }) => ({
		tag,
		when,
		hash: createHash("sha256")
			.update(read(`${tag}.sql`))
			.digest("hex"),
	}));
}

async function history(config) {
	try {
		const client = createClient(config);
		try {
			const result = await client.execute(
				"SELECT created_at, hash FROM __drizzle_migrations",
			);
			return result.rows;
		} finally {
			client.close();
		}
	} catch {
		throw new Error(
			"Cannot read the Turso migration history. Check access and the migration table.",
		);
	}
}

function compare(migrations, rows) {
	const remaining = new Map(migrations.map((item) => [item.when, item]));
	const issues = [];
	for (const row of rows) {
		const timestamp = Number(row.created_at);
		const migration = remaining.get(timestamp);
		if (!migration) issues.push(`Unexpected migration at ${timestamp}`);
		else if (migration.hash !== row.hash)
			issues.push(`Changed migration ${migration.tag}`);
		remaining.delete(timestamp);
	}
	for (const { tag } of remaining.values())
		issues.push(`Missing migration ${tag}`);
	if (issues.length) throw new Error(issues.join("\n"));
}

async function main() {
	const expected = process.argv[2];
	if (!/^[a-f0-9]{40}$/.test(expected) || process.env.DB_MODE !== "turso") {
		throw new Error("Run DB_MODE=turso pnpm check:release FULL_RELEASE_COMMIT");
	}
	const config = resolveDbConfig();
	const migrations = releaseMigrations(expected);
	const site = checkDeploy(expected);
	if (
		productionValue(site, "DB_MODE") !== "turso" ||
		productionValue(site, "TURSO_DATABASE_URL") !== config.url ||
		!config.url.startsWith("libsql://")
	) {
		throw new Error(
			"Cannot confirm that the configured Turso database matches Netlify production.",
		);
	}
	compare(migrations, await history(config));
	const current = checkDeploy(expected);
	if (current.published_deploy.id !== site.published_deploy.id) {
		throw new Error(
			"Netlify switched deployments during verification. Run the check again.",
		);
	}
	console.log(
		`Netlify published ${expected}. All ${migrations.length} migrations match the database in current production settings.`,
	);
}

main().catch((error) => {
	console.error(error.message);
	process.exitCode = 1;
});
