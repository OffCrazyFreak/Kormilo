import { useTranslations } from "use-intl";
import {
	type Direction,
	directionAt,
	movingAngle,
	type StreamKind,
	streamEffect,
} from "@/components/custom/visuals/wind-current-arrows/wind-current-logic";

/** Returns a function that writes out the name, the origin and the effect of a wind or current. */
export function useStreamText() {
	const t = useTranslations("visuals.wind-current-arrows");

	return function describeStream(kind: StreamKind, named: Direction) {
		const to = directionAt(movingAngle(kind, named));

		return {
			name: t(`names.${kind}.${named}`),
			origin:
				kind === "wind"
					? t("origin.wind", { from: named, to })
					: t("origin.current", { to: named }),
			effect: t(`effect.${streamEffect(kind, named)}`, { to }),
		};
	};
}
