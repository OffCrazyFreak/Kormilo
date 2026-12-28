import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import {
	BOW_HEIGHT,
	formatChainRange,
	formatMetres,
	type Weather,
} from "@/components/custom/visuals/anchoring-scope/scope";
import StatusBox from "@/components/custom/visuals/shared/status-box";

interface IScopeNoteProps {
	depth: number;
	weather: Weather;
}

/** The lesson's chain rule for the chosen depth; in wind it says "more" with no number, as the lesson does. */
export default function ScopeNote({ depth, weather }: IScopeNoteProps) {
	const t = useTranslations("visuals.anchoring-scope");
	const values = {
		depth: formatMetres(depth),
		bow: formatMetres(BOW_HEIGHT),
		range: t("chainRange", formatChainRange(depth)),
		b: (chunks: ReactNode) => <strong>{chunks}</strong>,
	};

	return (
		<StatusBox className="text-[0.9rem] leading-relaxed" aria-live="polite">
			<p>{t.rich(weather === "calm" ? "note.calm" : "note.wind", values)}</p>
			<p className="mt-3 text-[0.8rem] text-ink/70">{t("note.scale")}</p>
		</StatusBox>
	);
}
