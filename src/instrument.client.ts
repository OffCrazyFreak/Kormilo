import * as Sentry from "@sentry/tanstackstart-react";
import { SENTRY_APPLICATION_KEY } from "@/lib/monitoring/application-key";
import { sharedInitOptions } from "@/lib/monitoring/init-options";

const dsn: string | undefined = import.meta.env.VITE_SENTRY_DSN;

// Without a DSN (a fresh clone, a deploy preview) the SDK stays off and sends nothing.
if (dsn) {
	// Netlify keeps built pages, so these tags hold the trace of whoever opened the page first; read here, they would join every visitor into that one trace.
	for (const tag of document.querySelectorAll(
		'meta[name="sentry-trace"], meta[name="baggage"]',
	)) {
		tag.remove();
	}

	Sentry.init({
		dsn,
		...sharedInitOptions(),
		// In-app browsers and extensions run their own scripts in the page; an error with no frame from our build is theirs. Only a production build marks our files, so development keeps every error.
		integrations: import.meta.env.PROD
			? [
					Sentry.thirdPartyErrorFilterIntegration({
						filterKeys: [SENTRY_APPLICATION_KEY],
						behaviour: "drop-error-if-exclusively-contains-third-party-frames",
					}),
				]
			: [],
	});
}
