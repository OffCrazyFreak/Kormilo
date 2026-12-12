import type {
	AnalyticsEventName,
	IAnalyticsEvents,
} from "@/lib/analytics/events";

type Sender = (name: string, props: object) => void;

interface IQueued {
	name: AnalyticsEventName;
	props: object;
}

/** PostHog loads after the page starts, so the few events fired before that wait here. */
const MAX_QUEUED = 20;

let sender: Sender | null = null;
let queue: IQueued[] = [];

/** Called once by the PostHog adapter when it is ready to send. */
export function registerSender(next: Sender) {
	sender = next;

	for (const event of queue) {
		next(event.name, event.props);
	}

	queue = [];
}

export function track<Name extends AnalyticsEventName>(
	name: Name,
	props: IAnalyticsEvents[Name],
) {
	if (sender) {
		sender(name, props);
		return;
	}

	if (queue.length < MAX_QUEUED) {
		queue.push({ name, props });
	}
}
