export const SCALE_IDS = ["1000000", "300000", "100000", "5000"] as const;
export type ScaleId = (typeof SCALE_IDS)[number];

/** Side of the real square drawn on every sheet, in metres. */
export const AREA_M = 500;
/** Side of the chart cut-out that the drawing shows, in centimetres. */
export const SHEET_CM = 10;

export function denominator(id: ScaleId): number {
	return Number(id);
}

/** Groups digits with a no-break space, the way the lesson writes 100 000. */
export function formatNumber(value: number): string {
	return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

/** Real metres that one centimetre on the chart stands for. */
export function metresPerCm(id: ScaleId): number {
	return denominator(id) / 100;
}

export function formatLength(metres: number): string {
	return metres >= 1000
		? `${formatNumber(metres / 1000)} km`
		: `${formatNumber(metres)} m`;
}

export function scaleLabel(id: ScaleId): string {
	return `1:${formatNumber(denominator(id))}`;
}

/** Side of the real square on the chart, in centimetres. */
export function areaOnChartCm(id: ScaleId): number {
	return AREA_M / metresPerCm(id);
}

export function sheetCoverageM(id: ScaleId): number {
	return SHEET_CM * metresPerCm(id);
}
