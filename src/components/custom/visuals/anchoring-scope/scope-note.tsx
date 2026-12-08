import { useTranslations } from "use-intl";
import {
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
	const calmText = t("chainRange", formatChainRange(depth));

	return (
		<StatusBox className="text-[0.9rem] leading-relaxed" aria-live="polite">
			{weather === "calm" ? (
				<p>
					{t.rich("note.calm", {
						depth: formatMetres(depth),
						range: calmText,
						b: (chunks) => <strong>{chunks}</strong>,
					})}
				</p>
			) : (
				<p>
					{t.rich("note.wind", {
						range: calmText,
						b: (chunks) => <strong>{chunks}</strong>,
					})}
				</p>
			)}
			<p className="mt-3 text-[0.8rem] text-ink/70">{t("note.scale")}</p>
		</StatusBox>
	);
}
