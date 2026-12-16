import { useState } from "react";
import { useTranslations } from "use-intl";
import {
	type CallId,
	callSteps,
	defaultFields,
	type StepId,
} from "@/components/custom/visuals/vhf-radio-call/call-scripts";
import { cn } from "@/lib/utils";
import RadioStage from "./radio-stage";

interface ICallOrderProps {
	call: CallId;
	/** Question media: the parts in shuffled order, with no tapping and no check. */
	hideAnswer?: boolean;
}

/** Fixed shuffle so the server and the browser render the same order. */
const SHUFFLE = [3, 0, 6, 2, 7, 1, 5, 4];

/** Tap the parts of the call in the order you would say them. */
export default function CallOrder({
	call,
	hideAnswer = false,
}: ICallOrderProps) {
	const t = useTranslations("visuals.vhf-radio-call");
	const name = t(`calls.${call}.name`);
	const steps = callSteps(call, defaultFields(call, t), t);
	const shuffled = SHUFFLE.filter((index) => index < steps.length)
		.map((index) => steps[index])
		.filter((step) => step !== undefined);
	const [picked, setPicked] = useState<StepId[]>([]);
	const [wrong, setWrong] = useState<StepId | null>(null);
	const done = picked.length === steps.length;
	const last = steps[picked.length - 1];

	if (hideAnswer) {
		return (
			<div className="space-y-2">
				<p className="font-serif text-[1.02rem]">
					{t("order.shuffledTitle", { name })}
				</p>
				<ul className="flex list-none flex-wrap gap-2 p-0">
					{shuffled.map((step) => (
						<li
							key={step.id}
							className="rounded-2xl border border-ink/15 bg-paper px-3 py-2 text-[0.88rem]"
						>
							{step.title}
						</li>
					))}
				</ul>
			</div>
		);
	}

	function pick(id: StepId) {
		if (steps[picked.length]?.id === id) {
			setPicked([...picked, id]);
			setWrong(null);
		} else {
			setWrong(id);
		}
	}

	return (
		<div className="space-y-4">
			<RadioStage
				id="vhf-radio-call"
				radio={{
					text: String(last?.channel ?? steps[0]?.channel ?? 16).padStart(
						2,
						"0",
					),
					indicator: `${picked.length} / ${steps.length}`,
					tx: !!last && !last.reply,
				}}
			/>
			<p className="font-serif text-[1.02rem]">{t("order.prompt", { name })}</p>

			<ol className="list-none space-y-2 p-0">
				{picked.map((id, position) => (
					<li
						key={id}
						className="rounded-xl bg-[#14a05a]/10 px-3 py-2 text-[0.9rem]"
					>
						{position + 1}. {t(`steps.${id}.title`)}
					</li>
				))}
			</ol>

			{!done && (
				<div className="flex flex-wrap gap-2">
					{shuffled
						.filter((step) => !picked.includes(step.id))
						.map((step) => (
							<button
								key={step.id}
								type="button"
								onClick={() => pick(step.id)}
								className={cn(
									"min-h-11 rounded-2xl border px-3 text-[0.88rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
									wrong === step.id
										? "border-[#e0322b] bg-[#e0322b]/10"
										: "border-ink/15 bg-paper hover:border-[#00aef3]",
								)}
							>
								{step.title}
							</button>
						))}
				</div>
			)}

			<div aria-live="polite" className="text-[0.9rem]">
				{wrong && !done && <p>{t("order.wrong", { count: picked.length })}</p>}
				{done && (
					<div className="space-y-2">
						<p className="font-semibold">{t("order.done")}</p>
						<p className="leading-relaxed">
							{steps.map((step) => step.line).join(" ")}
						</p>
						<button
							type="button"
							onClick={() => setPicked([])}
							className="min-h-11 rounded-full border border-ink/20 px-4 text-[0.85rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
						>
							{t("order.repeat")}
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
