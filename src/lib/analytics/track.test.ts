import { describe, expect, it, vi } from "vitest";
import { createTracker } from "@/lib/analytics/track";

describe("createTracker", () => {
	it("sends nothing until a sender is registered", () => {
		const tracker = createTracker(() => true);

		tracker.setViewerStatus("anonymous");
		tracker.track("exam_started", { level: "B" });

		const send = vi.fn();

		tracker.registerSender(send);

		expect(send).not.toHaveBeenCalled();
	});

	it("holds events while the session loads and sends them to an anonymous visitor", () => {
		const send = vi.fn();
		const tracker = createTracker(() => true);

		tracker.registerSender(send);
		tracker.track("exam_started", { level: "A" });
		expect(send).not.toHaveBeenCalled();

		tracker.setViewerStatus("anonymous");

		expect(send).toHaveBeenCalledWith("exam_started", { level: "A" });
	});

	it("drops what waited when the visitor turns out to be signed in", () => {
		const send = vi.fn();
		const tracker = createTracker(() => true);

		tracker.registerSender(send);
		tracker.track("exam_started", { level: "A" });
		tracker.setViewerStatus("signed-in");
		tracker.setViewerStatus("anonymous");

		expect(send).not.toHaveBeenCalled();
	});

	it("does not send when the gate is closed", () => {
		const send = vi.fn();
		const tracker = createTracker(() => false);

		tracker.registerSender(send);
		tracker.setViewerStatus("anonymous");
		tracker.track("exam_submitted", { ended_by_clock: false });

		expect(send).not.toHaveBeenCalled();
	});
});
