import type { PointerEvent } from "react";
import { useTranslations } from "use-intl";
import BearingMark from "@/components/custom/visuals/bearing-fix/bearing-mark";
import Lighthouse from "@/components/custom/visuals/bearing-fix/lighthouse";
import {
	formatClock,
	type IRuleExample,
	relativeBearing,
} from "@/components/custom/visuals/bearing-fix/rule-examples";
import {
	COURSE_Y,
	LIGHT,
	OFFSET,
	POINT_A,
} from "@/components/custom/visuals/bearing-fix/rule-layout";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import Stage from "../shared/offshore/stage";

interface IRuleFigureProps {
	example: IRuleExample;
	/** Minutes after the 45 degree reading; negative before it. */
	minute: number;
	showDistances: boolean;
	onDragX?: (x: number) => void;
}

function svgX(event: PointerEvent<SVGRectElement>): number | undefined {
	const svg = event.currentTarget.ownerSVGElement;
	const matrix = svg?.getScreenCTM();

	if (!svg || !matrix) {
		return undefined;
	}

	const point = new DOMPoint(event.clientX, event.clientY);

	return point.matrixTransform(matrix.inverse()).x;
}

/** A boat on a steady course past a lighthouse, with the relative bearing from the bow at 45 and at 90 degrees. */
export default function RuleFigure({
	example,
	minute,
	showDistances,
	onDragX,
}: IRuleFigureProps) {
	const t = useTranslations("visuals.bearing-fix.rule");
	const pxPerMinute = OFFSET / example.runMinutes;
	const pxPerMile = OFFSET / example.distanceNm;
	const boatX = POINT_A + minute * pxPerMinute;
	const bearing = relativeBearing(LIGHT.x - boatX, OFFSET);
	const passedA = minute >= 0;
	const passedB = minute >= example.runMinutes;
	const nearRecorded =
		(passedA && Math.abs(bearing - 45) < 15) ||
		(passedB && Math.abs(bearing - 90) < 15);
	const miles = Array.from({ length: example.distanceNm + 1 }, (_, i) => i);

	function drag(event: PointerEvent<SVGRectElement>) {
		if (event.buttons === 0 && event.type === "pointermove") {
			return;
		}

		const x = svgX(event);

		if (x !== undefined) {
			onDragX?.(x);
		}
	}

	return (
		<Stage
			model={{ id: "bearing-fix", kind: "rule", weight: example.distanceNm }}
			frame={{ value: minute / example.runMinutes }}
			label={t("figureLabel", { angle: Math.round(bearing) })}
			caption={
				formatClock(example.startMinutes + minute) +
				" · " +
				Math.round(bearing) +
				"°"
			}
			disabled={!showDistances}
		>
			<svg
				viewBox="0 0 360 236"
				role="img"
				aria-label={t("figureLabel", { angle: Math.round(bearing) })}
				className="block h-auto w-full rounded-[0.6rem] border border-ink/15"
				style={{ background: "#bde5de" }}
			>
				<path
					d="M0 236V196Q66 188 130 200T226 179Q256 168 272 184T360 191V236Z"
					fill="#4ab7b2"
					opacity=".5"
				/>
				<path
					d="M0 236 V214 C80 208 170 216 212 204 C228 198 236 196 246 196 C258 196 266 199 282 206 C310 216 340 212 360 210 V236 Z"
					transform="translate(0 -10)"
					fill="#f3eed5"
				/>
				<path
					d="M0 236 V214 C80 208 170 216 212 204 C228 198 236 196 246 196 C258 196 266 199 282 206 C310 216 340 212 360 210 V236 Z"
					fill={PALETTE.land}
					stroke={PALETTE.landEdge}
				/>
				{[12, 34, 73, 102, 288, 322].map((x) => (
					<g key={x} transform={`translate(${x} 208)`}>
						<rect width="15" height="14" fill="#fff3cd" />
						<path d="M-1 0L7 -7L16 0Z" fill="#b35437" />
						<rect x="3" y="3" width="4" height="6" fill="#38434c" />
					</g>
				))}
				<Lighthouse x={LIGHT.x} y={LIGHT.y} />

				<line
					x1="8"
					y1={COURSE_Y}
					x2="342"
					y2={COURSE_Y}
					stroke={PALETTE.navy}
					strokeWidth="1.5"
					strokeDasharray="6 4"
				/>
				<path
					d={`M342 ${COURSE_Y - 5} L352 ${COURSE_Y} L342 ${COURSE_Y + 5} Z`}
					fill={PALETTE.navy}
				/>
				<text
					x="350"
					y={COURSE_Y - 10}
					fontSize="11"
					textAnchor="end"
					fill={PALETTE.navy}
				>
					{t("course")}
				</text>
				{showDistances &&
					miles.map((mile) => (
						<line
							key={mile}
							x1={POINT_A + mile * pxPerMile}
							y1={COURSE_Y - 4}
							x2={POINT_A + mile * pxPerMile}
							y2={COURSE_Y + 4}
							stroke={PALETTE.navy}
						/>
					))}

				{passedA && (
					<BearingMark
						x={POINT_A}
						angle={45}
						time={formatClock(example.startMinutes)}
					/>
				)}
				{passedB && (
					<BearingMark
						x={LIGHT.x}
						angle={90}
						time={formatClock(example.startMinutes + example.runMinutes)}
					/>
				)}

				{showDistances && passedB && (
					<g fill={SIGNAL.red} fontSize="12" fontWeight="700">
						<line
							x1={POINT_A}
							y1={COURSE_Y - 32}
							x2={LIGHT.x}
							y2={COURSE_Y - 32}
							stroke={SIGNAL.red}
							strokeWidth="2"
						/>
						<text
							x={(POINT_A + LIGHT.x) / 2}
							y={COURSE_Y - 38}
							textAnchor="middle"
						>
							{t("distance", { distance: example.distanceNm })}
						</text>
						<line
							x1={LIGHT.x + 10}
							y1={COURSE_Y}
							x2={LIGHT.x + 10}
							y2={LIGHT.y}
							stroke={SIGNAL.red}
							strokeWidth="2"
						/>
						<text x={LIGHT.x + 16} y={(COURSE_Y + LIGHT.y) / 2 + 4}>
							{t("distance", { distance: example.distanceNm })}
						</text>
					</g>
				)}

				<BearingMark x={boatX} angle={bearing} live hideLabel={nearRecorded} />
				<BoatIcon x={boatX} y={COURSE_Y} heading={90} />

				{onDragX && (
					<rect
						x="0"
						y={COURSE_Y - 30}
						width="360"
						height="60"
						fill="transparent"
						style={{ touchAction: "none", cursor: "grab" }}
						onPointerDown={(event) => {
							event.currentTarget.setPointerCapture(event.pointerId);
							drag(event);
						}}
						onPointerMove={drag}
					/>
				)}
			</svg>
		</Stage>
	);
}
