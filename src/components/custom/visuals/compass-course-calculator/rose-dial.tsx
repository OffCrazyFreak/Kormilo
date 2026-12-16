import { type PointerEvent, useId } from "react";
import {
	bearingFrom,
	dialPoint,
} from "@/components/custom/visuals/shared/bearing";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface INorthArrow {
	id: "true" | "magnetic" | "compass";
	/** Degrees from true north. */
	offset: number;
	color: string;
}

interface IRoseDialProps {
	heading: number;
	onHeadingChange: (heading: number) => void;
	norths?: INorthArrow[];
	/** Optional dashed track, e.g. the course made good with drift. */
	track?: number;
	label: string;
}

const C = 150;
const TICKS = Array.from({ length: 72 }, (_, index) => index * 5);
const LETTERS = [
	[0, "N"],
	[90, "E"],
	[180, "S"],
	[270, "W"],
] as const;

function polar(angle: number, radius: number): [number, number] {
	return dialPoint(C, C, angle, radius);
}

/** Compass rose you can turn by dragging the bow; north lines show true, magnetic and compass north. */
export default function RoseDial({
	heading,
	onHeadingChange,
	norths = [],
	track,
	label,
}: IRoseDialProps) {
	const face = useId();
	const [bowX, bowY] = polar(heading, 83);

	function turnTo(event: PointerEvent<HTMLDivElement>) {
		const surface = event.currentTarget.querySelector("canvas,svg[role=img]");
		if (!surface) return;
		const box = surface.getBoundingClientRect();
		const x = event.clientX - box.left - box.width / 2;
		const y = event.clientY - box.top - box.height / 2;
		if (Math.hypot(x, y) > 6)
			onHeadingChange(Math.round(bearingFrom(x, y)) % 360);
	}
	return (
		<div
			className="select-none [&_canvas]:touch-none! [&_canvas]:cursor-crosshair"
			onPointerDown={(event) => {
				if (
					!(event.target instanceof Element) ||
					event.target.closest("button")
				)
					return;
				event.currentTarget.setPointerCapture(event.pointerId);
				turnTo(event);
			}}
			onPointerMove={(event) => {
				if (event.currentTarget.hasPointerCapture(event.pointerId))
					turnTo(event);
			}}
		>
			<Stage
				model={{
					id: "compass-course-calculator",
					norths: norths.map((n) => ({ ...n, offset: 0 })),
				}}
				frame={{ value: heading, track, norths }}
				label={label}
			>
				<svg
					viewBox="0 0 300 300"
					className="mx-auto block w-full max-w-96 touch-none"
					role="img"
					aria-label={label}
				>
					<defs>
						<radialGradient id={face}>
							<stop stopColor="#285469" />
							<stop offset="1" stopColor="#0d2739" />
						</radialGradient>
					</defs>
					<circle cx={C} cy={C} r="149" fill="#435e70" />
					<circle
						cx={C}
						cy={C}
						r="146"
						fill={`url(#${face})`}
						stroke="#e9b766"
						strokeWidth="4"
					/>
					{Array.from({ length: 16 }, (_, i) => i * 22.5).map((angle, i) => (
						<g key={angle} transform={`rotate(${angle} 150 150)`} opacity=".55">
							<path
								d={`M150 ${i % 2 ? 98 : i % 4 ? 79 : 62} L138 134 L150 150Z`}
								fill="#678fa2"
							/>
							<path
								d={`M150 ${i % 2 ? 98 : i % 4 ? 79 : 62} L162 134 L150 150Z`}
								fill="#173346"
								stroke="#688897"
								strokeWidth=".45"
							/>
						</g>
					))}
					<circle
						cx={C}
						cy={C}
						r="116"
						fill="none"
						stroke="#d8ae6d"
						strokeWidth=".8"
					/>
					{TICKS.map((angle) => {
						const [x1, y1] = polar(angle, angle % 30 === 0 ? 122 : 134);
						const [x2, y2] = polar(angle, 140);

						return (
							<line
								key={angle}
								x1={x1}
								y1={y1}
								x2={x2}
								y2={y2}
								stroke={angle % 30 === 0 ? "#ffe09f" : "#b9dbe3"}
							/>
						);
					})}
					<circle
						cx={C}
						cy={C}
						r="90"
						fill="none"
						stroke="#88b3bd"
						strokeOpacity=".52"
					/>
					{[30, 60, 120, 150, 210, 240, 300, 330].map((angle) => {
						const [x, y] = polar(angle, 105);
						return (
							<text
								key={angle}
								x={x}
								y={y + 4}
								textAnchor="middle"
								fill="#cfe5e7"
								fontFamily="monospace"
								fontSize="12"
							>
								{angle}
							</text>
						);
					})}
					{LETTERS.map(([angle, letter]) => {
						const [x, y] = polar(angle, 106);

						return (
							<text
								key={letter}
								x={x}
								y={y + 5}
								textAnchor="middle"
								fontSize="15"
								fontWeight="700"
								fontFamily="var(--font-serif)"
								fill={angle === 0 ? "#ffd586" : "#faf7de"}
							>
								{letter}
							</text>
						);
					})}

					{norths.map((north, index) => {
						const [x, y] = polar(north.offset, 92 - index * 12);

						return (
							<g key={north.id}>
								<line
									x1={C}
									y1={C}
									x2={x}
									y2={y}
									stroke={north.color}
									strokeWidth="2.5"
								/>
								<circle cx={x} cy={y} r="4" fill={north.color} />
							</g>
						);
					})}

					{track !== undefined && (
						<line
							x1={C}
							y1={C}
							x2={polar(track, 94)[0]}
							y2={polar(track, 94)[1]}
							stroke="#8efcdf"
							strokeWidth="3"
							strokeDasharray="5 5"
						/>
					)}
					<g className="cursor-grab touch-none">
						<line
							x1={C}
							y1={C}
							x2={bowX}
							y2={bowY}
							stroke={PALETTE.sun}
							strokeWidth="4"
							strokeLinecap="round"
						/>
						<circle cx={bowX} cy={bowY} r="22" fill="transparent" />
						<circle
							cx={bowX}
							cy={bowY}
							r="9"
							fill={PALETTE.sun}
							stroke="white"
							strokeWidth="2"
						/>
					</g>
					<BoatIcon x={C} y={C} heading={heading} scale={2.2} />
				</svg>
			</Stage>
		</div>
	);
}
