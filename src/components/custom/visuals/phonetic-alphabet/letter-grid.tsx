import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	DIGITS,
	type ICodeWord,
	LETTERS,
	say,
} from "@/components/custom/visuals/phonetic-alphabet/phonetic-data";
import { cn } from "@/lib/utils";
import RadioStage from "../vhf-radio-call/radio-stage";

/** All 26 letters and 10 digits; tap one to see how it is said on the radio. */
export default function LetterGrid() {
	const t = useTranslations("visuals.phonetic-alphabet");
	const [selected, setSelected] = useState<ICodeWord>(LETTERS[0] as ICodeWord);

	return (
		<div className="space-y-4">
			<RadioStage
				id="phonetic-alphabet"
				radio={{ text: say(selected), indicator: selected.symbol, tx: true }}
			/>
			<div aria-live="polite" className="rounded-xl bg-tint px-4 py-3 text-ink">
				<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
					{t("symbolHeading", {
						kind: selected.short ? "digit" : "letter",
						symbol: selected.symbol,
					})}
				</p>
				<p className="font-serif text-3xl">{say(selected)}</p>
				<p className="font-mono text-[0.8rem] text-ink/65">
					{selected.short === undefined
						? t("pronunciation", { value: t(`spoken.${selected.symbol}`) })
						: t("examShort", { value: selected.short })}
				</p>
			</div>

			<SymbolButtons
				words={LETTERS}
				selected={selected}
				onSelect={setSelected}
				className="grid-cols-3 sm:grid-cols-5 lg:grid-cols-6"
			/>
			<SymbolButtons
				words={DIGITS}
				selected={selected}
				onSelect={setSelected}
				className="grid-cols-3 sm:grid-cols-5"
			/>
		</div>
	);
}

interface ISymbolButtonsProps {
	words: readonly ICodeWord[];
	selected: ICodeWord;
	onSelect: (word: ICodeWord) => void;
	className: string;
}

function SymbolButtons({
	words,
	selected,
	onSelect,
	className,
}: ISymbolButtonsProps) {
	const t = useTranslations("visuals.phonetic-alphabet");

	return (
		<ul className={cn("grid list-none gap-2 p-0", className)}>
			{words.map((word) => (
				<li key={word.symbol}>
					<button
						type="button"
						aria-pressed={word.symbol === selected.symbol}
						aria-label={t("symbolLabel", {
							symbol: word.symbol,
							word: say(word),
						})}
						onClick={() => onSelect(word)}
						className={cn(
							"min-h-11 w-full rounded-xl border px-2 py-1 text-left focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
							word.symbol === selected.symbol
								? "border-[#ffcf82] bg-[#ffcf82] text-[#112e40]"
								: "border-ink/10 bg-paper hover:border-[#00aef3]",
						)}
					>
						<span className="font-serif text-xl font-bold">{word.symbol}</span>
						<span className="block truncate text-[0.78rem] leading-tight opacity-75">
							{say(word)}
						</span>
					</button>
				</li>
			))}
		</ul>
	);
}
