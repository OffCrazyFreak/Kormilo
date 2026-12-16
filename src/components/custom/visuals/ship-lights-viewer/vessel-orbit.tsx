import { type Dispatch, type SetStateAction, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import NightView from "./night-view";
import SectorDiagram from "./sector-diagram";
import type { TowLength } from "./tow-length";
import type { VesselId } from "./vessel-lights";

interface IVesselOrbitProps {
	vesselId: VesselId;
	towLength: TowLength;
	viewLabel: string;
	bearing: number;
	setBearing: Dispatch<SetStateAction<number>>;
}
const VIEW_OPTIONS = [
	{ value: "0", labelKey: "views.bow" },
	{ value: "90", labelKey: "views.starboard" },
	{ value: "180", labelKey: "views.stern" },
	{ value: "270", labelKey: "views.port" },
] as const;

export default function VesselOrbit({
	vesselId,
	towLength,
	viewLabel,
	bearing,
	setBearing,
}: IVesselOrbitProps) {
	const t = useTranslations("visuals.ship-lights-viewer");
	const [elevation, setElevation] = useState(12);
	const drag = useRef<{
		x: number;
		y: number;
		az: number;
		pitch: number;
	} | null>(null);

	return (
		<div className="grid gap-x-4 gap-y-2 rounded-2xl bg-[#04142e] p-3 text-[#eaf3ff] md:grid-cols-[minmax(0,1fr)_minmax(0,180px)] md:items-center">
			<div
				className="touch-pan-y cursor-grab active:cursor-grabbing md:col-span-2"
				onPointerDown={(e) => {
					if ((e.target as Element).closest("button")) return;
					e.currentTarget.setPointerCapture(e.pointerId);
					drag.current = {
						x: e.clientX,
						y: e.clientY,
						az: bearing,
						pitch: elevation,
					};
				}}
				onPointerMove={(e) => {
					const start = drag.current;
					if (!start || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
					const angle = Math.round(
						start.az -
							(240 * (e.clientX - start.x)) / e.currentTarget.clientWidth,
					);
					setBearing(((angle % 360) + 360) % 360);
					setElevation(
						Math.min(
							55,
							Math.max(
								3,
								Math.round(
									start.pitch +
										(85 * (e.clientY - start.y)) / e.currentTarget.clientHeight,
								),
							),
						),
					);
				}}
				onLostPointerCapture={() => {
					drag.current = null;
					setBearing((last) => {
						const stop = Math.round(last / 90) * 90;
						return Math.abs(stop - last) <= 4 ? stop % 360 : last;
					});
				}}
			>
				<NightView
					vessel={vesselId}
					bearing={bearing}
					tow={towLength}
					label={viewLabel}
					elevation={elevation}
				/>
			</div>
			<div>
				<LabelledSlider
					label={t("orbitSlider")}
					value={bearing}
					min={0}
					max={360}
					display={`${Math.round(bearing)}°`}
					onChange={(v) => {
						const nearest = Math.round(v / 90) * 90;
						setBearing(
							Math.abs(v - bearing) > 1 && Math.abs(v - nearest) <= 3
								? nearest
								: v,
						);
					}}
					className="[--slider-accent:#ffb43c] md:col-span-2"
				/>
				<div className="grid grid-cols-4 md:col-span-2">
					{VIEW_OPTIONS.map(({ value, labelKey }) => (
						<button
							type="button"
							className="min-h-11 cursor-pointer wrap-anywhere px-0.5 text-xs aria-pressed:text-[#ffb43c]"
							key={value}
							aria-pressed={bearing % 360 === Number(value)}
							onClick={() => setBearing(Number(value))}
						>
							{value}°<br />
							{t(labelKey)}
						</button>
					))}
				</div>
				<LabelledSlider
					label={t("elevation")}
					min={3}
					max={55}
					value={elevation}
					onChange={setElevation}
					display={`${elevation}°`}
					className="[--slider-accent:#ffb43c]"
				/>
			</div>
			<div className="mx-auto w-full max-w-48">
				<SectorDiagram bearing={bearing} />
			</div>
		</div>
	);
}
