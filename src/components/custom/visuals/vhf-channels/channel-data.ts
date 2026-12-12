export type ChannelKind = "duplex" | "simplex" | "distress" | "dsc";

/** Rows of ten channels, one decade per row, so a number is easy to find. */
export const LOWER_ROWS: readonly (readonly number[])[] = [
	range(1, 10),
	range(11, 20),
	range(21, 26),
];
export const UPPER_ROWS: readonly (readonly number[])[] = [
	range(60, 69),
	range(70, 79),
	range(80, 88),
];

function range(from: number, to: number): number[] {
	return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

/** ITU Dodatak 18 as the lesson lists it: duplex 1 to 5, 7, 18 to 26, 60 to 66, 78 to 86; the rest is simplex. */
function isDuplex(channel: number): boolean {
	return (
		(channel >= 1 && channel <= 5) ||
		channel === 7 ||
		(channel >= 18 && channel <= 26) ||
		(channel >= 60 && channel <= 66) ||
		(channel >= 78 && channel <= 86)
	);
}

export function channelKind(channel: number): ChannelKind {
	if (channel === 16) {
		return "distress";
	}

	if (channel === 70) {
		return "dsc";
	}

	return isDuplex(channel) ? "duplex" : "simplex";
}
