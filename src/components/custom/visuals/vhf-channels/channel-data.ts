export type ChannelKind = "duplex" | "simplex" | "distress" | "dsc";

/** Rows of ten channels, one decade per row, so a number is easy to find. */
export const LOWER_ROWS: readonly (readonly number[])[] = [
	range(1, 10),
	range(11, 20),
	range(21, 28),
];
export const UPPER_ROWS: readonly (readonly number[])[] = [
	range(60, 69),
	range(70, 79),
	range(80, 88),
];

function range(from: number, to: number): number[] {
	return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

/** ITU Dodatak 18 as the lesson lists it: duplex 1 to 5, 7, 18 to 28, 60 to 66, 78 to 86; the rest is simplex. */
function isDuplex(channel: number): boolean {
	return (
		(channel >= 1 && channel <= 5) ||
		channel === 7 ||
		(channel >= 18 && channel <= 28) ||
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

/** One or two sentences for the card under the strip; wording follows the lesson "Kanali i služba bdijenja". */
export function channelInfo(channel: number): string {
	const kind = channelKind(channel);

	if (kind === "distress") {
		return "Kanal 16 (156,8 MHz): pogibelj, sigurnost i pozivanje. Simpleks je, pa govori jedan pa drugi.";
	}

	if (kind === "dsc") {
		return "Kanal 70: samo za digitalno pozivanje (DSC). Nije za govor.";
	}

	const base =
		kind === "duplex"
			? `Kanal ${channel}: dupleks. Dvije frekvencije, pa razgovaraš kao telefonom. Služi za vezu s obalnom postajom.`
			: `Kanal ${channel}: simpleks. Slanje i prijem su na istoj frekvenciji, govori jedan pa drugi. Veza brod-brod je uvijek simpleks.`;

	if (channel === 27 || channel === 28) {
		return `${base} Ima od 2019. i simpleks inačicu ${1000 + channel} za govor.`;
	}

	return base;
}
