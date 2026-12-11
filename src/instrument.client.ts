import * as Sentry from "@sentry/tanstackstart-react";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import { traceSampleRate } from "@/lib/monitoring/trace-sample-rate";

const dsn: string | undefined = import.meta.env.VITE_SENTRY_DSN;

// Without a DSN (a fresh clone, a deploy preview) the SDK stays off and sends nothing.
if (dsn) {
	Sentry.init({
		dsn,
		environment: isProductionRuntime() ? "production" : "development",
		tracesSampleRate: traceSampleRate(),
		// The app is anonymous-first, so no IP address or user details leave the browser.
		dataCollection: { userInfo: false },
	});
}
