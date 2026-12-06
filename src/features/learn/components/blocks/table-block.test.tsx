import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TableBlock from "@/features/learn/components/blocks/table-block";

describe("TableBlock", () => {
	it("keeps the real table and adds a card per row for phones", () => {
		const { container } = render(
			<TableBlock
				caption="Visine oblaka"
				columns={["Oblak", "Visina", "Izgled"]}
				rows={[
					["Cirrus", "iznad 6 km", "vlaknast"],
					["Cumulus", "do oko 2 km", "kupast"],
				]}
			/>,
		);

		expect(screen.getAllByRole("table")).toHaveLength(1);
		expect(container.querySelectorAll("ul > li")).toHaveLength(2);
	});

	it("labels each value on a card when the table has more than two columns", () => {
		const { container } = render(
			<TableBlock
				columns={["Oblak", "Visina", "Izgled"]}
				rows={[["Cirrus", "iznad 6 km", "vlaknast"]]}
			/>,
		);
		const card = container.querySelector("ul > li") as HTMLElement;

		expect(within(card).getByText("Visina")).toBeTruthy();
		expect(within(card).getByText("iznad 6 km")).toBeTruthy();
		expect(within(card).getByText("Izgled")).toBeTruthy();
	});

	it("does not repeat the header as a label when there are two columns", () => {
		const { container } = render(
			<TableBlock columns={["Slovo", "Dno"]} rows={[["M", "mulj"]]} />,
		);
		const card = container.querySelector("ul > li") as HTMLElement;

		expect(within(card).getByText("mulj")).toBeTruthy();
		expect(card.querySelector("dt")).toBeNull();
	});
});
