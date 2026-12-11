import * as Sentry from "@sentry/tanstackstart-react";
import { isProductionRuntime } from "@/lib/is-production-runtime";
import { traceSampleRate } from "@/lib/monitoring/trace-sample-rate";

const dsn = process.env.SENTRY_DSN;

if (dsn) {
	Sentry.init({
		dsn,
		environment: isProductionRuntime() ? "production" : "development",
		tracesSampleRate: traceSampleRate(),
		dataCollection: { userInfo: false },
	});
}
