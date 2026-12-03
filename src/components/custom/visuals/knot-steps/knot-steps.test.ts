import { describe, expect, it } from "vitest";
import { fromVisualProps } from "@/components/custom/visuals/knot-steps/knot-steps";

describe("knot-steps fromVisualProps", () => {
	it("hides the name only while the answer is hidden", () => {
		expect(
			fromVisualProps({ knot: "pasnjak", hideAnswer: true }).hideName,
		).toBe(true);
		expect(fromVisualProps({ knot: "pasnjak", hideName: true }).hideName).toBe(
			false,
		);
	});
});
