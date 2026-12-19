import type { CapacitorConfig } from "@capacitor/cli";

// Trial only: the hosted way loads the live site; the bundled way would set webDir to a static client build.
const config: CapacitorConfig = {
	appId: "eu.kormilo.app",
	appName: "Kormilo",
	webDir: "ios-shell",
	backgroundColor: "#04122a",
	server: {
		url: "https://kormilo.eu/pocetna",
		cleartext: false,
	},
	ios: {
		contentInset: "never",
		limitsNavigationsToAppBoundDomains: true,
	},
};

export default config;
