// Sentry starts before the app code so the server's own libraries are instrumented; Netlify builds without Nitro, so the plugin does not load this file.
import "./instrument.server";

import { wrapFetchWithSentry } from "@sentry/tanstackstart-react";
import type { ServerEntry } from "@tanstack/react-start/server-entry";
import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

const requestHandler: ServerEntry = wrapFetchWithSentry({
	fetch(request, opts) {
		return handler.fetch(request, opts);
	},
});

export default createServerEntry(requestHandler);
