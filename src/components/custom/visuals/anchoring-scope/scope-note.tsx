import {
	formatChainRange,
	formatMetres,
	type Weather,
} from "@/components/custom/visuals/anchoring-scope/scope";

interface IScopeNoteProps {
	depth: number;
	weather: Weather;
}

/** The lesson's chain rule for the chosen depth; in wind it says "more" with no number, as the lesson does. */
export default function ScopeNote({ depth, weather }: IScopeNoteProps) {
	const calmText = formatChainRange(depth);

	return (
		<div
			className="rounded-2xl bg-tint p-3 text-[0.9rem] leading-relaxed"
			aria-live="polite"
		>
			{weather === "calm" ? (
				<p>
					Dubina {formatMetres(depth)}: daj <strong>{calmText}</strong> lanca
					ili konopa, 3 do 4 puta više od dubine.
				</p>
			) : (
				<p>
					Kad puše, kad očekuješ vjetar ili ostaješ preko noći, daj{" "}
					<strong>još više</strong> lanca nego po lijepom vremenu. Po lijepom
					vremenu to je {calmText}, a za vjetar lekcija ne daje broj.
				</p>
			)}
			<p className="mt-2 text-[0.8rem] text-ink/70">
				Crtež je okviran, brodica nije u mjerilu.
			</p>
		</div>
	);
}
