// Signs in, reopens the app and signs out with the iPhone app's own files in a desktop browser, against this branch's server on this machine.
// Google's answer is made up: its sheet and the server's check of its token need a real iPhone.
import assert from "node:assert/strict";
import { execFile, spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, rmSync } from "node:fs";
import { extname, join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { promisify } from "node:util";
import { chromium } from "playwright-core";
import appShell from "../../src/messages/hr/appShell.json" with {
	type: "json",
};
import common from "../../src/messages/hr/common.json" with { type: "json" };
import "../alias-loader.mjs";
import { installIphoneBridge } from "./iphone-bridge.mjs";

const { IOS_APP_ORIGIN } = await import("@/lib/native/ios-app");
const { SITE_ORIGIN } = await import("@/lib/product/identity");
const { NATIVE_SESSION_TOKEN_KEY } = await import("@/lib/product/storage");

// Not port 3000, so a running dev server can stay up.
const SERVER_PORT = "3100";
const SERVER_ORIGIN = `http://localhost:${SERVER_PORT}`;
const SERVER_START_TRIES = 60;
// A desktop browser cannot open capacitor://, and the app needs a secure address.
const APP_ORIGIN = "https://iphone-app.test";
const APP_FILES = "dist/client";
const SITE_FILES = "node_modules/.cache/iphone-sign-in-site";
const MAX_OUTPUT_BYTES = 50_000_000;
const VITE = "node_modules/vite/bin/vite.js";
const ENV = {
	...process.env,
	DB_MODE: "local",
	BETTER_AUTH_URL: SERVER_ORIGIN,
	BETTER_AUTH_SECRET: randomBytes(32).toString("hex"),
	GOOGLE_CLIENT_ID: "made-up-web-client",
	GOOGLE_CLIENT_SECRET: "made-up-secret",
	GOOGLE_IOS_CLIENT_ID: "made-up-iphone-client",
	// Keeps this run out of the live Sentry project, whatever the shell or .env.local holds.
	SENTRY_AUTH_TOKEN: "",
	SENTRY_DSN: "",
	VITE_SENTRY_DSN: "",
};

async function run(args, env = {}) {
	const { stdout } = await promisify(execFile)(process.execPath, args, {
		env: { ...ENV, ...env },
		maxBuffer: MAX_OUTPUT_BYTES,
	});

	return stdout;
}

function runTypeScript(script) {
	return run(["--import", "./scripts/alias-loader.mjs", script]);
}

/** The app keeps the default folder, because writing its single page works only there. */
function buildAppAndSite() {
	return Promise.all([
		run([VITE, "build", "--mode", "simulator"], { KORMILO_TARGET: "ios" }),
		run([VITE, "build", "--outDir", SITE_FILES]),
	]);
}

async function createDemoSession() {
	await runTypeScript("scripts/seed.ts");

	const output = await runTypeScript("scripts/dev-session.ts");
	const token = output.match(/session_token=([^;]+);/)?.[1];
	assert.ok(token, "scripts/dev-session.ts printed no session");

	return decodeURIComponent(token);
}

function isServerUp() {
	return fetch(SERVER_ORIGIN).then(
		() => true,
		() => false,
	);
}

async function startServer() {
	assert.ok(
		!(await isServerUp()),
		`Port ${SERVER_PORT} is taken, stop what runs there first`,
	);

	const server = spawn(
		process.execPath,
		[
			VITE,
			"preview",
			"--port",
			SERVER_PORT,
			"--strictPort",
			"--outDir",
			SITE_FILES,
		],
		{ env: ENV, stdio: ["ignore", "ignore", "inherit"] },
	);
	// Also covers a crash inside a request handler, which skips the clean-up at the end.
	server.unref();
	process.once("exit", () => server.kill());

	for (let attempt = 0; attempt < SERVER_START_TRIES; attempt++) {
		assert.equal(server.exitCode, null, "The local server stopped");

		if (await isServerUp()) {
			return;
		}

		await sleep(500);
	}

	throw new Error("The local server did not start");
}

async function askLocalServer(request) {
	const { pathname, search } = new URL(request.url());
	const { host, referer, ...headers } = await request.allHeaders();
	const response = await fetch(`${SERVER_ORIGIN}${pathname}${search}`, {
		method: request.method(),
		headers: { ...headers, origin: IOS_APP_ORIGIN },
		body: request.postDataBuffer() ?? undefined,
	});
	const {
		"content-encoding": _encoding,
		"content-length": _length,
		...answerHeaders
	} = Object.fromEntries(response.headers);

	assert.equal(
		answerHeaders["access-control-allow-origin"],
		IOS_APP_ORIGIN,
		`The server does not let the app read ${pathname}`,
	);

	return {
		status: response.status,
		headers: { ...answerHeaders, "access-control-allow-origin": APP_ORIGIN },
		body: Buffer.from(await response.arrayBuffer()),
	};
}

async function openPhone(browser, sessionToken) {
	const storage = new Map();
	const context = await browser.newContext({
		viewport: { width: 375, height: 812 },
		locale: "hr-HR",
	});
	let sessionAnswer;

	await context.exposeFunction("phoneStorage", (method, key, value) => {
		const result = storage[method](key, value);
		return method === "get" ? (result ?? null) : undefined;
	});
	await context.addInitScript(installIphoneBridge);
	await context.route("**/*", (route) => route.abort());
	await context.route(`${APP_ORIGIN}/**`, (route) => {
		const file = join(APP_FILES, new URL(route.request().url()).pathname);

		return route.fulfill({
			path:
				extname(file) && existsSync(file)
					? file
					: join(APP_FILES, "index.html"),
		});
	});
	await context.route(`${SITE_ORIGIN}/**`, async (route) => {
		const answer = await askLocalServer(route.request());

		if (route.request().url().endsWith("/get-session")) {
			sessionAnswer = JSON.parse(answer.body.toString());
		}

		await route.fulfill(answer);
	});
	await context.route(
		`${SITE_ORIGIN}/api/auth/sign-in/social`,
		async (route) => {
			// The server refuses the made-up Google token, but its headers still decide whether the app may read the session.
			const { headers } = await askLocalServer(route.request());

			await route.fulfill({
				headers: { ...headers, "set-auth-token": sessionToken },
				json: { redirect: false, token: sessionToken, user: {} },
			});
		},
	);

	return {
		context,
		savedToken: () => storage.get(NATIVE_SESSION_TOKEN_KEY),
		sessionAnswer: () => sessionAnswer,
		async open() {
			sessionAnswer = undefined;
			const page = await context.newPage();
			await page.goto(`${APP_ORIGIN}/postavke`);
			return page;
		},
	};
}

async function waitUntil(isDone, problem) {
	for (let attempt = 0; attempt < 75; attempt++) {
		if (await isDone()) {
			return;
		}

		await sleep(200);
	}

	throw new Error(problem);
}

async function isSessionValid(sessionToken) {
	const response = await fetch(`${SERVER_ORIGIN}/api/auth/get-session`, {
		headers: { authorization: `Bearer ${sessionToken}` },
	});

	return Boolean((await response.json())?.user);
}

async function checkSignIn(phone, sessionToken) {
	const signInButton = (page) =>
		page.getByRole("button", { name: common.signIn }).first();
	const isSignedIn = () => Boolean(phone.sessionAnswer()?.user);

	assert.ok(await isSessionValid(sessionToken), "The test session is refused");

	const firstOpen = await phone.open();
	await signInButton(firstOpen).click();
	await waitUntil(
		() => phone.savedToken() === sessionToken && isSignedIn(),
		"Signing in did not save the session on the phone and use it",
	);
	await firstOpen.close();

	const secondOpen = await phone.open();
	await waitUntil(isSignedIn, "The reopened app is no longer signed in");
	await secondOpen.getByRole("button", { name: /Demo/ }).first().click();
	await secondOpen
		.getByRole("menuitem", { name: appShell.accountMenu.signOut })
		.click();
	await signInButton(secondOpen).waitFor();
	await waitUntil(
		() => !phone.savedToken(),
		"Signing out left the session on the phone",
	);
	await waitUntil(
		async () => !(await isSessionValid(sessionToken)),
		"Signing out left the session valid on the server",
	);
	await secondOpen.close();

	const thirdOpen = await phone.open();
	await waitUntil(
		() => phone.sessionAnswer() !== undefined,
		"The reopened app never asked for its session",
	);
	await signInButton(thirdOpen).waitFor();
	assert.ok(!isSignedIn(), "The app is signed in again after signing out");
}

let browser;

try {
	const [sessionToken] = await Promise.all([
		createDemoSession(),
		buildAppAndSite(),
	]);
	await startServer();
	browser = await chromium.launch();
	const phone = await openPhone(browser, sessionToken);
	phone.context.setDefaultTimeout(15_000);
	await checkSignIn(phone, sessionToken);
	console.log("iPhone app: signing in, reopening and signing out work.");
} finally {
	await browser?.close();
	rmSync(SITE_FILES, { recursive: true, force: true });
}
