import { useTranslations } from "use-intl";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import SogArrow from "@/components/custom/visuals/speed-over-ground/sog-arrow";
import SogLabel from "@/components/custom/visuals/speed-over-ground/sog-label";
import type {
	CurrentSide,
	ISpeeds,
	IVector,
} from "@/components/custom/visuals/speed-over-ground/sog-math";
import { useFormatKnots } from "@/components/custom/visuals/speed-over-ground/use-format-knots";

interface ISogFigureProps {
	speeds: ISpeeds;
	side: CurrentSide;
	/** Question media: no GPS arrow, since its length would give the answer away. */
	hideGround: boolean;
	label: string;
}

const CX = 160;
const BOW_Y = 244;
const PX_PER_KNOT = 15;
/** Side shift for bow and stern currents, so the three arrows on one line sit in their own columns. */
const COLUMN = 40;

function scaled(origin: IVector, vector: IVector): IVector {
	return {
		x: origin.x + vector.x * PX_PER_KNOT,
		y: origin.y + vector.y * PX_PER_KNOT,
	};
}

/** Top view, bow up: log speed plus current gives the GPS speed over ground. */
export default function SogFigure({
	speeds,
	side,
	hideGround,
	label,
}: ISogFigureProps) {
	const t = useTranslations("visuals.speed-over-ground.figure");
	const formatKnots = useFormatKnots();
	const beam = side === "bok";
	const shift = beam ? 0 : COLUMN;

	const waterFrom = { x: CX - shift, y: BOW_Y };
	const waterTo = scaled(waterFrom, speeds.water);
	const currentFrom = { x: CX, y: waterTo.y };
	const currentTo = scaled(currentFrom, speeds.current);
	const groundFrom = { x: CX + shift, y: BOW_Y };
	const groundTo = scaled(groundFrom, speeds.ground);

	const waterMidY = (waterFrom.y + waterTo.y) / 2;
	const groundMid = {
		x: (groundFrom.x + groundTo.x) / 2,
		y: (groundFrom.y + groundTo.y) / 2,
	};
	const currentTopY = Math.min(currentFrom.y, currentTo.y);
	const currentMidX = (currentFrom.x + currentTo.x) / 2;

	return (
		<Stage
			model={{
				id: "speed-over-ground",
				weight: speeds.ground.y,
				water: speeds.water.y,
				reach: speeds.ground.x,
			}}
			disabled={hideGround}
			label={label}
		>
			<svg
				viewBox="0 0 320 300"
				role="img"
				aria-label={label}
				className="block h-auto w-full rounded-[0.6rem] border border-ink/15"
			>
				<rect width="320" height="300" fill="#b5e4e6" />
				{Array.from({ length: 12 }, (_, i) => (
					<path
						key={String(i * 24)}
						d={`M0 ${i * 24}h320 M${i * 26} 0v300`}
						stroke="#4aa5b2"
						opacity=".25"
					/>
				))}
				<path
					d="M0 164L26 192L23 223L47 253L39 300H0ZM320 300H277L288 261L277 237L320 195Z"
					fill="#d9c790"
					stroke="#79c5b7"
					strokeWidth="7"
				/>

				<path
					d={`M${CX} ${BOW_Y + 2} C${CX + 12} ${BOW_Y + 14} ${CX + 14} ${BOW_Y + 30} ${CX + 12} ${BOW_Y + 52} H${CX - 12} C${CX - 14} ${BOW_Y + 30} ${CX - 12} ${BOW_Y + 14} ${CX} ${BOW_Y + 2} Z`}
					fill={SIGNAL.white}
					stroke={PALETTE.navy}
					strokeWidth="1.6"
				/>

				<g transform={`translate(${CX} ${BOW_Y})`}>
					<path d="M-9 19Q0 11 9 19L8 32H-8Z" fill="#083655" />
					<path d="M-7 21H7V30H-7Z" fill="#fff6da" />
					<rect x="-8" y="35" width="16" height="13" fill="#bf8445" />
				</g>
				{!beam && (
					<path
						d={`M${waterTo.x} ${waterTo.y} H${currentFrom.x}${hideGround ? "" : ` M${currentTo.x} ${currentTo.y} H${groundTo.x}`}`}
						stroke={PALETTE.mute}
						strokeWidth="1.2"
						strokeDasharray="2 4"
					/>
				)}

				<SogArrow from={waterFrom} to={waterTo} color={PALETTE.navy} />
				<SogArrow from={currentFrom} to={currentTo} color={SIGNAL.green} />
				{!hideGround && (
					<SogArrow from={groundFrom} to={groundTo} color={SIGNAL.red} />
				)}

				<SogLabel
					x={beam ? CX + 12 : waterFrom.x - 12}
					y={waterMidY}
					anchor={beam ? "start" : "end"}
					color={PALETTE.navy}
					title={t("log")}
					value={formatKnots(-speeds.water.y)}
				/>
				<SogLabel
					x={currentMidX}
					y={currentTopY - 12}
					anchor="middle"
					color={SIGNAL.green}
					title={t("current")}
					value={formatKnots(Math.hypot(speeds.current.x, speeds.current.y))}
				/>
				{!hideGround && (
					<SogLabel
						x={beam ? groundMid.x - 12 : groundFrom.x + 12}
						y={groundMid.y}
						anchor={beam ? "end" : "start"}
						color={SIGNAL.red}
						title={t("ground")}
						value={beam ? undefined : formatKnots(speeds.groundSpeed)}
					/>
				)}
			</svg>
		</Stage>
	);
}
