import { type PointerEvent, useId, useRef } from "react";
import ChartBackdrop from "@/components/custom/visuals/chart-triangles/chart-backdrop";
import ChartRose from "@/components/custom/visuals/chart-triangles/chart-rose";
import ReadingMark from "@/components/custom/visuals/chart-triangles/reading-mark";
import RoutePoint from "@/components/custom/visuals/chart-triangles/route-point";
import {
	layoutFor,
	SIZE,
	slideFromDrag,
	toPoints,
} from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface ITrianglesFigureProps {
	bearing: number;
	startLabel: string;
	endLabel: string;
	/** 0 line, 1 first triangle, 2 second triangle, 3 slide, 4 reading. */
	step: number;
	offset: number;
	onOffsetChange: (offset: number) => void;
	label: string;
}

/** A chart patch with a course line, a compass rose and two navigation triangles; the first one slides at step 4. */
export default function TrianglesFigure({
	bearing,
	startLabel,
	endLabel,
	step,
	offset,
	onOffsetChange,
	label,
}: ITrianglesFigureProps) {
	const svgRef = useRef<SVGSVGElement>(null);
	const drag = useRef<{ x: number; y: number; offset: number } | null>(null);
	const arrowId = useId();
	const layout = layoutFor(bearing);
	const triangle = layout.firstTriangle(offset);
	const edge = triangle.slice(0, 2);

	function toSvg(event: PointerEvent<SVGElement>) {
		const box = svgRef.current?.getBoundingClientRect();
		const scale = box ? SIZE / box.width : 1;

		return {
			x: (event.clientX - (box?.left ?? 0)) * scale,
			y: (event.clientY - (box?.top ?? 0)) * scale,
		};
	}

	function move(event: PointerEvent<SVGSVGElement>) {
		if (drag.current) {
			const point = toSvg(event);

			onOffsetChange(
				slideFromDrag(
					drag.current.offset,
					point.x - drag.current.x,
					point.y - drag.current.y,
					layout.away,
				),
			);
		}
	}

	function stopDrag() {
		drag.current = null;
	}

	return (
		<svg
			ref={svgRef}
			viewBox={`0 0 ${SIZE} ${SIZE}`}
			role="img"
			aria-label={label}
			className="block h-auto w-full touch-pan-y select-none rounded-[0.6rem] border border-ink/15"
			onPointerMove={move}
			onPointerUp={stopDrag}
			onPointerCancel={stopDrag}
		>
			<ChartBackdrop arrowId={arrowId} />

			<ChartRose />

			<polyline
				points={toPoints([
					layout.start,
					{
						x: (layout.start.x + layout.end.x) / 2,
						y: (layout.start.y + layout.end.y) / 2,
					},
					layout.end,
				])}
				fill="none"
				stroke={SIGNAL.red}
				strokeWidth="2.5"
				markerMid={`url(#${arrowId})`}
			/>
			<RoutePoint point={layout.start} side={layout.away} name={startLabel} />
			<RoutePoint point={layout.end} side={layout.away} name={endLabel} />

			{step >= 2 && (
				<polygon
					points={toPoints(layout.secondTriangle)}
					fill={PALETTE.sky}
					fillOpacity="0.28"
					stroke={PALETTE.ocean}
					strokeWidth="1.5"
				/>
			)}
			{step >= 1 && (
				<polygon
					points={toPoints(triangle)}
					fill={PALETTE.sun}
					fillOpacity="0.3"
					stroke="#b97700"
					strokeWidth="1.5"
					className={step === 3 ? "cursor-grab touch-none" : undefined}
					onPointerDown={(event) => {
						if (step !== 3) {
							return;
						}

						svgRef.current?.setPointerCapture(event.pointerId);
						drag.current = { ...toSvg(event), offset };
					}}
				/>
			)}
			{step >= 1 && (
				<polyline
					points={toPoints(edge)}
					stroke="#8a5a00"
					strokeWidth="3"
					strokeLinecap="round"
					pointerEvents="none"
				/>
			)}

			{step === 4 && <ReadingMark bearing={bearing} arrowId={arrowId} />}
		</svg>
	);
}
