import { APP_ID, SITE_NAME } from "./src/lib/product/identity.ts";
import type { CapacitorConfig } from "@capacitor/cli";

// The app carries its own screens (`pnpm build:ios` writes them to dist/client) and calls kormilo.eu only for sign-in, sync and reminders; docs/IOS.md explains why there is no `server.url`.
const config: CapacitorConfig = {
	appId: APP_ID,
	appName: SITE_NAME,
	webDir: "dist/client",
	// The dark app navy, the same as the web manifest, so the launch never flashes white.
	backgroundColor: "#04122a",
	ios: {
		// The pages pad themselves with env(safe-area-inset-*), as they do in an installed web app.
		contentInset: "never",
	},
	plugins: {
		// Only Google and Apple are offered; leaving the others out keeps the Facebook SDK out of the app, which App Review flags as tracking.
		SocialLogin: {
			providers: { google: true, apple: true, facebook: false, twitter: false },
		},
		// A reminder that arrives while the app is open still shows as a banner, as it does on the website.
		PushNotifications: {
			presentationOptions: ["banner", "list", "sound"],
		},
	},
};

export default config;
