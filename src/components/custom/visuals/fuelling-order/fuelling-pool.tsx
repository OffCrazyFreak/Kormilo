import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "use-intl";
import { FUELLING_STEPS } from "@/components/custom/visuals/fuelling-order/fuelling-steps";
import { cn } from "@/lib/utils";

interface IFuellingPoolProps {
	/** Indexes of the steps not placed yet, in the shuffled order. */
	remaining: number[];
	/** The step that was tapped wrongly last, which shakes. */
	shaken: number | undefined;
	shakeKey: number;
	/** The step that should have been tapped, shown after a wrong tap. */
	hint: number | undefined;
	onPick: (index: number) => void;
}

export default function FuellingPool({
	remaining,
	shaken,
	shakeKey,
	hint,
	onPick,
}: IFuellingPoolProps) {
	const t = useTranslations("visuals.fuelling-order.steps");
	const reduce = useReducedMotion();

	return (
		<ul className="grid list-none gap-2 p-0">
			{remaining.map((index) => {
				const step = FUELLING_STEPS[index];

				return (
					<li key={index}>
						<motion.button
							key={index === shaken ? `${index}-${shakeKey}` : index}
							type="button"
							onClick={() => onPick(index)}
							animate={
								index === shaken && !reduce
									? { x: [0, -8, 8, -6, 6, 0] }
									: { x: 0 }
							}
							transition={{ duration: 0.4 }}
							className={cn(
								"min-h-11 w-full rounded-2xl border bg-paper px-3 py-2 text-left text-[0.92rem] leading-snug focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
								index === shaken
									? "border-[#e0322b]"
									: index === hint
										? "border-[#14a05a] ring-2 ring-[#14a05a]/30"
										: "border-ink/15 hover:border-[#00aef3] hover:bg-tint",
							)}
						>
							{step && t(`${step}.text`)}
						</motion.button>
					</li>
				);
			})}
		</ul>
	);
}
