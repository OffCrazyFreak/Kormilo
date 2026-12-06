import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChartDividers from "@/components/custom/visuals/chart-dividers/chart-dividers";
import { DIVIDERS_STEPS } from "@/components/custom/visuals/chart-dividers/dividers-steps";

describe("ChartDividers", () => {
	it("walks through every step and can start again", () => {
		render(<ChartDividers />);

		expect(
			screen.getByText(`KORAK 1 OD ${DIVIDERS_STEPS.length}`),
		).toBeTruthy();
		expect(
			(screen.getByRole("button", { name: "Natrag" }) as HTMLButtonElement)
				.disabled,
		).toBe(true);

		for (let step = 1; step < DIVIDERS_STEPS.length; step++) {
			fireEvent.click(screen.getByRole("button", { name: "Dalje" }));
			expect(
				screen.getByText(`KORAK ${step + 1} OD ${DIVIDERS_STEPS.length}`),
			).toBeTruthy();
		}

		expect(screen.getAllByText(/10 NM/).length).toBeGreaterThan(0);

		fireEvent.click(screen.getByRole("button", { name: "Ponovi" }));
		expect(
			screen.getByText(`KORAK 1 OD ${DIVIDERS_STEPS.length}`),
		).toBeTruthy();
	});

	it("draws the chart with a text alternative", () => {
		render(<ChartDividers />);

		expect(
			screen.getByRole("img", { name: /skalom širine i dužine/ }),
		).toBeTruthy();
	});
});
