import { useTranslations } from "use-intl";
import type { LightMeaning } from "@/components/custom/visuals/shared/light/light-code";

/** Returns a function that writes out what one part of a light code means. */
export function useLightMeaning() {
	const t = useTranslations("visuals.shared-light");

	function describeRhythm({
		rhythm,
		groups,
		morse,
		plusLongFlash,
	}: Extract<LightMeaning, { kind: "rhythm" }>) {
		const parts: string[] = [t(`rhythms.${rhythm}`)];

		if (groups.length > 1) {
			const list = groups
				.map(String)
				.reduce((first, second) => t("parts.groupPair", { first, second }));

			parts.push(t("parts.groups", { groups: list }));
		} else if (groups[0]) {
			parts.push(t("parts.singleGroup", { count: groups[0] }));
		}

		if (morse) {
			parts.push(t("parts.morseLetter", { letter: morse }));
		}

		if (plusLongFlash) {
			parts.push(t("parts.plusLongFlash"));
		}

		return parts.join("; ");
	}

	return function describe(meaning: LightMeaning): string {
		switch (meaning.kind) {
			case "rhythm":
				return describeRhythm(meaning);

			case "colors": {
				const colors = meaning.colors
					.map((color): string => t(`colors.${color}`))
					.reduce((first, second) => t("parts.colorPair", { first, second }));

				return meaning.alternating
					? t("parts.alternatingColor", { colors })
					: t("parts.color", { colors });
			}

			case "period":
			case "height":
				return t(`parts.${meaning.kind}`, { value: meaning.value });

			case "range": {
				const miles = meaning.miles
					.map(String)
					.reduce((first, second) => t("parts.rangePair", { first, second }));

				return t("parts.range", { miles });
			}

			case "range-by-color": {
				const ranges = meaning.ranges
					.map(({ miles, color }) =>
						t("parts.rangeForColor", {
							miles: String(miles),
							color: t(`colors.${color}`),
						}),
					)
					.join(", ");

				return t("parts.rangeByColor", { ranges });
			}

			case "invalid-groups":
				return t("parts.invalidGroups", {
					flashes: meaning.flashes,
					groups: meaning.groups,
				});

			case "invalid-morse":
				return t("parts.invalidMorse");

			case "unknown":
				return t("parts.unknown");
		}
	};
}
