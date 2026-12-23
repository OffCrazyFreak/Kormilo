import { createFileRoute } from "@tanstack/react-router";
import { OLDEST_SUPPORTED_IOS_APP_VERSION } from "@/lib/native/ios-app-version";
import { storeListingFor } from "@/lib/pwa/app-stores";

// Installed iPhone apps ask here, so neither this address nor the answer's shape may ever change.
export const Route = createFileRoute("/api/ios-app-version")({
	server: {
		handlers: {
			GET: () =>
				Response.json(
					{
						oldestSupported: OLDEST_SUPPORTED_IOS_APP_VERSION,
						storeUrl: storeListingFor("ios")?.url ?? null,
					},
					{ headers: { "Cache-Control": "no-store" } },
				),
		},
	},
});
