import { useState } from "react";
import { useTranslations } from "use-intl";
import KnotDrawing from "@/components/custom/visuals/knot-steps/knot-drawing";

import {
	KNOT_IDS,
	type KnotId,
} from "@/components/custom/visuals/knot-steps/knots";
import {
	readBoolean,
	readOption,
	readOptionList,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import { cn } from "@/lib/utils";
import TyingView from "./tying-view";

interface IKnotStepsProps {
	knot?: KnotId;
	/** Knots to show side by side as finished knots; picking one replays it. */
	compare?: KnotId[];
	/** Set by the frame before the learner answers; the name and captions show again after. */
	hideName?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IKnotStepsProps {
	return {
		knot: readOption(props, "knot", KNOT_IDS),
		compare: readOptionList(props, "compare", KNOT_IDS),
		hideName: readBoolean(props, "hideAnswer"),
	};
}

export default function KnotSteps({
	compare = [],
	knot = compare[0] ?? "pasnjak",
	hideName = false,
}: IKnotStepsProps) {
	const t = useTranslations("visuals.knot-steps");
	const [selected, setSelected] = useState<KnotId>(knot);

	if (hideName)
		return <KnotDrawing knot={knot} label={t("hiddenDrawingLabel")} />;
	if (compare.length < 2) {
		return (
			<div className="space-y-3">
				<select
					className="min-h-11 max-w-full rounded-lg bg-[#164052] px-3 text-white"
					aria-label={t("choose")}
					value={selected}
					onChange={(e) => setSelected(e.target.value as KnotId)}
				>
					{KNOT_IDS.map((id) => (
						<option key={id} value={id}>
							{t(`names.${id}`)}
						</option>
					))}
				</select>
				<TyingView knot={selected} key={selected} />
			</div>
		);
	}

	return (
		<div className="space-y-4">
			<div className="grid gap-2 sm:grid-cols-3">
				{compare.map((id) => (
					<button
						key={id}
						type="button"
						aria-pressed={id === selected}
						onClick={() => setSelected(id)}
						className={cn(
							"rounded-2xl border p-2 text-left focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
							id === selected
								? "border-ink ring-2 ring-ink/20"
								: "border-ink/12 hover:border-[#00aef3]",
						)}
					>
						<KnotDrawing knot={id} />
						<span className="mt-1 block font-serif text-[1rem]">
							{t(`names.${id}`)}
						</span>
						<span className="block text-[0.8rem] leading-snug text-ink/70">
							{t(`uses.${id}`)}
						</span>
					</button>
				))}
			</div>
			<TyingView key={selected} knot={selected} />
		</div>
	);
}
