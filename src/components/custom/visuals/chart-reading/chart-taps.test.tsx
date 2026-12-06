import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChartReading from "@/components/custom/visuals/chart-reading/chart-reading";

function groups(container: HTMLElement): SVGGElement[] {
	return [...container.querySelectorAll<SVGGElement>("svg g.cursor-pointer")];
}

describe("ChartReading taps on the drawing", () => {
	it("picks a part by tapping the chart and clears it with a second tap", () => {
		const { container } = render(<ChartReading view="colours" />);
		const land = screen.getByRole("button", { name: "Žuto područje" });

		fireEvent.click(groups(container)[2] as SVGGElement);
		expect(land.getAttribute("aria-pressed")).toBe("true");

		fireEvent.click(groups(container)[2] as SVGGElement);
		expect(land.getAttribute("aria-pressed")).toBe("false");
	});

	it("picks a seabed letter by tapping its sounding", () => {
		const { container } = render(<ChartReading view="bottom" />);
		const spots = groups(container).filter((group) =>
			group.textContent?.includes("Kor"),
		);

		fireEvent.click(spots[0] as SVGGElement);

		expect(
			screen.getByRole("button", { name: "Kor" }).getAttribute("aria-pressed"),
		).toBe("true");
	});

	it("picks a chart symbol by tapping it", () => {
		const { container } = render(<ChartReading view="symbols" />);

		fireEvent.click(groups(container)[0] as SVGGElement);

		expect(
			screen
				.getAllByRole("button")
				.filter((button) => button.getAttribute("aria-pressed") === "true"),
		).toHaveLength(1);
	});
});
