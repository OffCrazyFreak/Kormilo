import netlify from "@netlify/vite-plugin-tanstack-start";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact, { reactCompilerPreset } from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// The plugin finds the output folder from the last config it saw, which is the server build here, and so skips the worker; this builds it after the client build instead.
const pwaPlugins = VitePWA({
	strategies: "injectManifest",
	srcDir: "src/sw",
	filename: "sw.ts",
	outDir: "dist/client",
	// A deploy waits for the reload the app offers; the app registers the worker itself.
	registerType: "prompt",
	injectRegister: false,
	// The app is rendered on the server, so there is no index.html to precache; the offline page is fetched when the worker installs.
	injectManifest: {
		globPatterns: ["assets/**/*.{js,css,woff2}", "favicon.*"],
		// Croatian is precached; English and German chunks (messages, area names, course) are kept by the worker the first time a visitor loads them.
		globIgnores: [
			"assets/messages-en-*",
			"assets/messages-de-*",
			"assets/content-en-*",
			"assets/content-de-*",
			"assets/areas-en-*",
			"assets/areas-de-*",
		],
		additionalManifestEntries: [
			{ url: "/offline", revision: Date.now().toString() },
		],
	},
	manifest: {
		name: "eInstruktor: priprema za ispit za voditelja brodice",
		short_name: "eInstruktor",
		description:
			"Besplatna priprema za ispit za voditelja brodice A i B kategorije: lekcije, vježba, probni ispit i usmeni ispit.",
		id: "/",
		start_url: "/pocetna",
		scope: "/",
		display: "standalone",
		lang: "hr",
		dir: "ltr",
		// The dark app navy shows on Chrome's splash and the title bar; the iOS launch screens are generated with the same colour.
		background_color: "#04122a",
		theme_color: "#04122a",
		categories: ["education"],
		icons: [
			{
				src: "/brand/icons/icon-192.png",
				sizes: "192x192",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/brand/icons/icon-512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "any",
			},
			{
				src: "/brand/icons/icon-maskable-192.png",
				sizes: "192x192",
				type: "image/png",
				purpose: "maskable",
			},
			{
				src: "/brand/icons/icon-maskable-512.png",
				sizes: "512x512",
				type: "image/png",
				purpose: "maskable",
			},
		],
		screenshots: [
			{
				src: "/screenshots/screenshot-narrow.png",
				sizes: "390x844",
				type: "image/png",
				form_factor: "narrow",
				label: "Lekcije na mobitelu",
			},
			{
				src: "/screenshots/screenshot-wide.png",
				sizes: "1920x1080",
				type: "image/png",
				form_factor: "wide",
				label: "Lekcije na računalu",
			},
		],
		shortcuts: [
			{
				name: "Učenje",
				short_name: "Učenje",
				description: "Lekcije po područjima",
				url: "/ucenje",
				icons: [
					{
						src: "/brand/shortcuts/ucenje.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "maskable",
					},
					{
						src: "/brand/shortcuts/ucenje-any.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "any",
					},
				],
			},
			{
				name: "Vježba",
				short_name: "Vježba",
				description: "Pitanja i usmeni ispit",
				url: "/vjezba",
				icons: [
					{
						src: "/brand/shortcuts/vjezba.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "maskable",
					},
					{
						src: "/brand/shortcuts/vjezba-any.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "any",
					},
				],
			},
			{
				name: "Ispit",
				short_name: "Ispit",
				description: "Probni ispit",
				url: "/ispit",
				icons: [
					{
						src: "/brand/shortcuts/ispit.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "maskable",
					},
					{
						src: "/brand/shortcuts/ispit-any.png",
						sizes: "192x192",
						type: "image/png",
						purpose: "any",
					},
				],
			},
		],
		// Keeps the shortcut's url in an open window instead of opening a second one.
		launch_handler: { client_mode: "navigate-existing" },
	},
	devOptions: { enabled: false },
});
const pwaApi = pwaPlugins.find((plugin) => plugin.api)?.api;

function buildServiceWorker(): Plugin {
	return {
		name: "build-service-worker",
		apply: "build",
		applyToEnvironment: (environment) => environment.name === "client",
		closeBundle: {
			sequential: true,
			order: "post",
			async handler() {
				await pwaApi?.generateSW();
			},
		},
	};
}

const config = defineConfig({
	resolve: { tsconfigPaths: true },
	build: {
		rolldownOptions: {
			output: {
				// All files of one language become one chunk with a predictable name, which the service worker uses to leave the other languages out of its precache.
				advancedChunks: {
					groups: [
						// The area names are small and every page needs them; the rest of a language's course is one larger chunk that only the app screens load.
						{
							test: /voditelj-brodice\/translations\/\w+\/areas\.ts/,
							name: (moduleId) => {
								const locale = moduleId.match(/translations\/(\w+)\//)?.[1];

								return locale ? `areas-${locale}` : null;
							},
						},
						{
							test: /voditelj-brodice\/translations\/\w+\//,
							name: (moduleId) => {
								const locale = moduleId.match(/translations\/(\w+)\//)?.[1];

								return locale ? `content-${locale}` : null;
							},
						},
						{
							test: /src\/messages\//,
							name: (moduleId) => {
								const locale = moduleId.match(/src\/messages\/([\w-]+)\//)?.[1];

								return locale ? `messages-${locale}` : null;
							},
						},
					],
				},
			},
		},
	},
	plugins: [
		devtools(),
		// Netlify's Deno emulator passes a flag newer Deno rejects (netlify/primitives PR 790); we have no edge functions.
		netlify({ dev: { edgeFunctions: { enabled: false } } }),
		tailwindcss(),
		tanstackStart(),
		viteReact(),
		babel({ presets: [reactCompilerPreset()] }),
		...pwaPlugins,
		buildServiceWorker(),
	],
});

export default config;
