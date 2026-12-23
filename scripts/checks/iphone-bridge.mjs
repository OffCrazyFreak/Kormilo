/** Runs in the page before the app: Capacitor finds the bridge a real iPhone would give it, with phone storage kept by the check and a Google sheet that always signs in. */
export function installIphoneBridge() {
	const promiseMethods = (...names) =>
		names.map((name) => ({ name, rtype: "promise" }));

	const answers = {
		"Preferences.get": async ({ key }) => ({
			value: await window.phoneStorage("get", key),
		}),
		"Preferences.set": ({ key, value }) =>
			window.phoneStorage("set", key, value),
		"Preferences.remove": ({ key }) => window.phoneStorage("delete", key),
		"SocialLogin.login": async () => ({
			provider: "google",
			result: { idToken: "made-up-id-token", responseType: "online" },
		}),
		"PushNotifications.checkPermissions": async () => ({ receive: "denied" }),
	};

	window.webkit = { messageHandlers: { bridge: { postMessage() {} } } };
	window.Capacitor = {
		PluginHeaders: [
			{ name: "Preferences", methods: promiseMethods("get", "set", "remove") },
			{
				name: "SocialLogin",
				methods: promiseMethods("initialize", "login", "logout"),
			},
			{
				name: "PushNotifications",
				methods: [
					...promiseMethods("checkPermissions"),
					{ name: "addListener" },
					{ name: "removeListener" },
				],
			},
			{ name: "StatusBar", methods: promiseMethods("setStyle") },
		],
		nativeCallback: async () => "1",
		nativePromise: async (plugin, method, options = {}) =>
			answers[`${plugin}.${method}`]?.(options) ?? {},
	};
}
