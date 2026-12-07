import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RecurringBadge from "@/components/custom/question/recurring-badge";

describe("RecurringBadge", () => {
	it("marks a recurring question and a recurring card", () => {
		const { rerender } = render(<RecurringBadge itemId="plovne-oznake-013" />);

		expect(screen.getByText("Redovito na ispitu")).toBeTruthy();

		rerender(<RecurringBadge itemId="qa-102" />);

		expect(screen.getByText("Redovito na ispitu")).toBeTruthy();
	});

	it("shows nothing for other items", () => {
		render(<RecurringBadge itemId="motoristika-001" />);

		expect(screen.queryByText("Redovito na ispitu")).toBeNull();
	});
});
