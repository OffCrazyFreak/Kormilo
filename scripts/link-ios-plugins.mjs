// Prepares the iPhone app's native plugins for Xcode the way `cap sync` does, but without running any dependency's code, because the release does this on the machine that signs the app (docs/IOS.md).
import assert from "node:assert/strict";
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const APP_PACKAGE = "ios/App/CapApp-SPM";
const CAPACITOR_LINK = join(APP_PACKAGE, "symlinks/capacitor-ios");
const APP_MANIFEST = join(APP_PACKAGE, "Package.swift");
const PLUGIN_PATH =
	/path: "[./]*(?:node_modules\/\.pnpm\/[^"]*\/)?(node_modules\/[^"]*)"/g;
const CAPACITOR_DOWNLOAD =
	/\.package\(url: "https:\/\/github\.com\/ionic-team\/capacitor\.git", [^)]*\)/;
const CAPACITOR_PRODUCT = '.product(name: "Capacitor", package: "capacitor")';
// capacitor.config.ts leaves Facebook sign-in out, so its SDK must stay out of the app.
const FACEBOOK_LINE = /^.*facebook-ios-sdk.*\n/gm;

function installedFolder(plugin) {
	return relative(".", realpathSync(plugin));
}

function linkCapacitor(plugin) {
	const folder = installedFolder(plugin);
	const manifest = join(folder, "Package.swift");
	const source = readFileSync(manifest, "utf8");

	assert.match(source, CAPACITOR_DOWNLOAD, `${manifest} has a new layout`);
	assert.ok(source.includes(CAPACITOR_PRODUCT), `${manifest} has a new layout`);

	writeFileSync(
		manifest,
		source
			.replace(
				CAPACITOR_DOWNLOAD,
				`.package(name: "capacitor-ios", path: "${relative(folder, CAPACITOR_LINK)}")`,
			)
			.replace(
				CAPACITOR_PRODUCT,
				'.product(name: "Capacitor", package: "capacitor-ios")',
			)
			.replace(FACEBOOK_LINE, ""),
	);
}

const appManifest = readFileSync(APP_MANIFEST, "utf8");
const plugins = [...appManifest.matchAll(PLUGIN_PATH)].map(([, path]) => path);
assert.ok(plugins.length > 0, `${APP_MANIFEST} names no plugins`);

for (const plugin of plugins) {
	linkCapacitor(plugin);
}

writeFileSync(
	APP_MANIFEST,
	appManifest.replace(
		PLUGIN_PATH,
		(_, plugin) => `path: "${relative(APP_PACKAGE, installedFolder(plugin))}"`,
	),
);
