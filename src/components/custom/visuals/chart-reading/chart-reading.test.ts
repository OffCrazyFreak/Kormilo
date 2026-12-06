import { describe, expect, it } from "vitest";
import {
	CHART_PARTS,
	PART_INFO,
	SEABED,
	SYMBOL_INFO,
	SYMBOL_PARTS,
} from "@/components/custom/visuals/chart-reading/chart-parts";
import { fromVisualProps } from "@/components/custom/visuals/chart-reading/chart-reading";

describe("chart-reading", () => {
	it("reads the view and ignores unknown values", () => {
		expect(fromVisualProps({ view: "bottom" }).view).toBe("bottom");
		expect(fromVisualProps({ view: "nonsense" }).view).toBeUndefined();
		expect(fromVisualProps(undefined).view).toBeUndefined();
	});

	it("explains every part of the chart", () => {
		expect(CHART_PARTS.filter((part) => !PART_INFO[part].meaning)).toEqual([]);
	});

	it("names the same eight seabed letters as the lesson table", () => {
		expect(SEABED.map((entry) => entry.letter)).toEqual([
			"M",
			"P",
			"Š",
			"K",
			"Šk",
			"Kor",
			"T",
			"Hr",
		]);
	});
});

describe("chart-reading seabed spots", () => {
	it("has one sounding for every seabed letter", async () => {
		const { SOUNDINGS } = await import(
			"@/components/custom/visuals/chart-reading/chart-parts"
		);

		expect(SOUNDINGS.map((spot) => spot.letter).sort()).toEqual(
			SEABED.map((entry) => entry.letter).sort(),
		);
	});
});

describe("chart-reading symbols view", () => {
	it("explains every symbol and accepts the symbols view", () => {
		expect(fromVisualProps({ view: "symbols" }).view).toBe("symbols");
		expect(SYMBOL_PARTS.filter((part) => !SYMBOL_INFO[part].meaning)).toEqual(
			[],
		);
	});
});
