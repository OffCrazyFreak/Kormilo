import {
	type CurrentSide,
	formatKnots,
	type ISpeeds,
} from "@/components/custom/visuals/speed-over-ground/sog-math";

/** The one-line sum the learner should take away, worded like the lesson and question 037. */
export function summaryLine(
	log: number,
	currentSpeed: number,
	side: CurrentSide,
	speeds: ISpeeds,
): string {
	if (side === "pramac") {
		return `Struja u pramac oduzima: ${log} - ${currentSpeed} = ${formatKnots(speeds.groundSpeed)} preko dna.`;
	}

	if (side === "krma") {
		return `Struja u krmu dodaje: ${log} + ${currentSpeed} = ${formatKnots(speeds.groundSpeed)} preko dna.`;
	}

	return "Struja s boka te zanosi u stranu: pramac gleda naprijed, a brodica ide ukoso.";
}

export function figureLabel(
	log: number,
	currentSpeed: number,
	side: CurrentSide,
	speeds: ISpeeds | undefined,
): string {
	const where = {
		pramac: "u pramac",
		krma: "u krmu",
		bok: "s desnog boka",
	}[side];
	const base = `Brodica odozgo, pramac gore. Brzinomjer kroz vodu ${formatKnots(log)}, struja ${where} ${formatKnots(currentSpeed)}`;

	if (!speeds) {
		return `${base}.`;
	}

	return side === "bok"
		? `${base}, struja zanosi brodicu u stranu.`
		: `${base}, GPS preko dna ${formatKnots(speeds.groundSpeed)}.`;
}
