import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	DEPTH_RANGE,
	formatMetres,
} from "@/components/custom/visuals/anchoring-scope/scope";

interface IDepthSliderProps {
	value: number;
	onChange: (value: number) => void;
}

export default function DepthSlider({ value, onChange }: IDepthSliderProps) {
	const t = useTranslations("visuals.anchoring-scope");
	const id = useId();

	return (
		<div>
			<label
				htmlFor={id}
				className="flex justify-between gap-2 text-[0.85rem] font-medium"
			>
				<span>{t("depthSlider")}</span>
				<span className="font-mono">{formatMetres(value)}</span>
			</label>
			<input
				id={id}
				type="range"
				min={DEPTH_RANGE.min}
				max={DEPTH_RANGE.max}
				step={DEPTH_RANGE.step}
				value={value}
				onChange={(event) => onChange(Number(event.target.value))}
				className="mt-1 min-h-11 w-full accent-ink"
			/>
		</div>
	);
}
