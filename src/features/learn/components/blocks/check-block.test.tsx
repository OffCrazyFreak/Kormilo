import { fireEvent, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import CheckBlock from "@/features/learn/components/blocks/check-block";
import { renderWithRouter } from "@/lib/testing/render-with-router";

beforeEach(() => {
	localStorage.clear();
});

describe("CheckBlock", () => {
	it("shows the saved answer again when the lesson is opened later", async () => {
		const first = await renderWithRouter(() => (
			<CheckBlock
				questionId="plovne-oznake-013"
				lessonSlug="kardinalne-oznake"
				sessionId="visit-1"
			/>
		));

		fireEvent.click(screen.getAllByRole("radio")[0] as HTMLElement);
		fireEvent.click(screen.getByRole("button", { name: "Provjeri" }));

		expect(
			screen.getByRole("button", { name: "Odgovori ponovno" }),
		).toBeTruthy();

		first.unmount();

		await renderWithRouter(() => (
			<CheckBlock
				questionId="plovne-oznake-013"
				lessonSlug="kardinalne-oznake"
				sessionId="visit-2"
			/>
		));

		expect(
			await screen.findByRole("button", { name: "Odgovori ponovno" }),
		).toBeTruthy();
		expect(screen.queryByRole("button", { name: "Provjeri" })).toBeNull();
	});
});
