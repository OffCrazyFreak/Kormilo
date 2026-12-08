import { useFormatter, useTranslations } from "use-intl";

/** Returns a function that writes a speed in knots with at most one decimal. */
export function useFormatKnots() {
	const t = useTranslations("visuals.speed-over-ground");
	const format = useFormatter();

	return function formatKnots(value: number): string {
		return t("knots", {
			value: format.number(value, { maximumFractionDigits: 1 }),
		});
	};
}
