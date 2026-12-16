import { useState } from "react";
import { useFormatter, useTranslations } from "use-intl";
import ResetButton from "../shared/reset-button";
import StatusBox from "../shared/status-box";
import type { VisualProps } from "../shared/visual-props";
import DividersFigure from "./dividers-figure";
import { constrain, measure, type Pin, START } from "./dividers-steps";

export function fromVisualProps(_props: VisualProps | undefined): object {
	return {};
}

export default function ChartDividers() {
	const t = useTranslations("visuals.chart-dividers");
	const format = useFormatter();
	const [route, setRoute] = useState(START);
	const [onScale, transfer] = useState(false);
	const { upper, lower, distance } = measure(route);
	function number(value: number) {
		return format.number(value, {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2,
		});
	}
	function move(pin: Pin, x: number, y: number) {
		transfer(false);
		setRoute((current) => ({ ...current, [pin]: constrain(pin, x, y) }));
	}
	return (
		<div className="grid gap-3">
			<DividersFigure
				route={route}
				onScale={onScale}
				move={move}
				upper={number(upper)}
				lower={number(lower)}
			/>
			<div className="flex flex-wrap gap-2">
				<button
					type="button"
					className="min-h-11 rounded-full bg-brand px-5 text-sm font-semibold text-white focus-visible:ring-2"
					onClick={() => transfer(!onScale)}
				>
					{onScale ? t("return") : t("transfer")}
				</button>
				<ResetButton
					onReset={() => {
						setRoute(START);
						transfer(false);
					}}
					disabled={!onScale && route === START}
				/>
			</div>
			<div aria-live="polite">
				{onScale ? (
					<p className="text-center font-mono text-base font-semibold tabular-nums">
						{t("reading", {
							upper: number(upper),
							lower: number(lower),
							distance: number(distance),
						})}
					</p>
				) : (
					<p className="text-[0.95rem] leading-snug">{t("drag")}</p>
				)}
			</div>
			<StatusBox as="p" className="text-[0.85rem] leading-snug text-ink">
				{onScale ? t("read") : t("scaleNote")}
			</StatusBox>
		</div>
	);
}
