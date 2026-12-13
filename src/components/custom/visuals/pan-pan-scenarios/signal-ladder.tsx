import { Check, X } from "lucide-react";
import { useTranslations } from "use-intl";
import {
	SIGNAL_IDS,
	type SignalId,
	useSignalLevels,
} from "@/components/custom/visuals/pan-pan-scenarios/signal-levels";
import { cn } from "@/lib/utils";

interface ISignalLadderProps {
	answer: SignalId;
	picked: SignalId | null;
	onPick: (signal: SignalId) => void;
}

/** The three rungs, most urgent on top; after the answer the right rung turns green and a wrong pick red. */
export default function SignalLadder({
	answer,
	picked,
	onPick,
}: ISignalLadderProps) {
	const t = useTranslations("visuals.pan-pan-scenarios");
	const levels = useSignalLevels();
	const answered = picked !== null;

	return (
		<fieldset className="min-w-0 space-y-2 border-0 p-0">
			<legend className="mb-2 font-serif text-[1.02rem]">
				{t("question")}
			</legend>

			{SIGNAL_IDS.map((id) => {
				const level = levels[id];
				const isAnswer = id === answer;
				const isPicked = id === picked;

				return (
					<button
						key={id}
						type="button"
						aria-disabled={answered}
						aria-pressed={isPicked}
						onClick={() => {
							if (!answered) {
								onPick(id);
							}
						}}
						style={{ borderLeftColor: level.color }}
						className={cn(
							"flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl border border-l-8 border-ink/15 bg-paper px-4 py-2 text-left text-ink focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60 aria-disabled:cursor-default aria-[disabled=false]:hover:border-r-[#00aef3] aria-[disabled=false]:hover:border-y-[#00aef3]",
							answered && isAnswer && "bg-[#14a05a]/12",
							answered && isPicked && !isAnswer && "bg-[#e0322b]/10",
						)}
					>
						<span className="min-w-0">
							<span className="block text-[0.95rem] font-bold">
								{level.name}
							</span>
							<span className="block text-[0.82rem] leading-snug opacity-75">
								{level.meaning}
							</span>
						</span>

						{answered && isAnswer && (
							<Check className="size-5 shrink-0 text-[#14a05a]" aria-hidden />
						)}
						{answered && isPicked && !isAnswer && (
							<X className="size-5 shrink-0 text-[#e0322b]" aria-hidden />
						)}
					</button>
				);
			})}
		</fieldset>
	);
}
