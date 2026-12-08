import type { useTranslations } from "use-intl";
import type {
	CurrentSide,
	ISpeeds,
} from "@/components/custom/visuals/speed-over-ground/sog-math";

interface ISogReadings {
	log: number;
	currentSpeed: number;
	side: CurrentSide;
}

type Translate = ReturnType<
	typeof useTranslations<"visuals.speed-over-ground">
>;
type FormatKnots = (value: number) => string;

/** The one-line sum the learner should take away, worded like the lesson and question 037. */
export function summaryLine(
	t: Translate,
	formatKnots: FormatKnots,
	{ log, currentSpeed, side }: ISogReadings,
	speeds: ISpeeds,
): string {
	return t(`summary.${side}`, {
		log: String(log),
		current: String(currentSpeed),
		ground: formatKnots(speeds.groundSpeed),
	});
}

export function figureLabel(
	t: Translate,
	formatKnots: FormatKnots,
	{ log, currentSpeed, side }: ISogReadings,
	speeds: ISpeeds | undefined,
): string {
	const readings = {
		log: formatKnots(log),
		current: formatKnots(currentSpeed),
		side,
	};

	if (!speeds) {
		return t("figure.hiddenLabel", readings);
	}

	return side === "bok"
		? t("figure.driftLabel", readings)
		: t("figure.groundLabel", {
				...readings,
				ground: formatKnots(speeds.groundSpeed),
			});
}
