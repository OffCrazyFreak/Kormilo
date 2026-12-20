import type { CapacitorConfig } from "@capacitor/cli";

// The app carries its own screens (`pnpm build:ios` writes them to dist/client) and calls kormilo.eu only for sign-in, sync and reminders; docs/IOS.md explains why there is no `server.url`.
const config: CapacitorConfig = {
	appId: "eu.kormilo.app",
	appName: "Kormilo",
	webDir: "dist/client",
	// The dark app navy, the same as the web manifest, so the launch never flashes white.
	backgroundColor: "#04122a",
	ios: {
		// The pages pad themselves with env(safe-area-inset-*), as they do in an installed web app.
		contentInset: "never",
	},
};

export default config;
