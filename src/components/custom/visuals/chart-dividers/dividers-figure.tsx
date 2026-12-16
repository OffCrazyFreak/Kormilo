import { useTranslations } from "use-intl";
import type { DividersStep } from "@/components/custom/visuals/chart-dividers/dividers-steps";
import ChartPaper from "../shared/offshore/chart-paper";

interface IDividersFigureProps {
	step: DividersStep;
}

const X0 = 52;
const Y0 = 31;
const WIDTH = 290;
const HEIGHT = 200;
/** One minute of latitude is one nautical mile. */
const PX_PER_MINUTE = 20;
/** A minute of longitude is shorter by the cosine of the latitude, about 0.727 at 43.4 degrees north, 14.5 px matches 43.5 degrees. */
const PX_PER_LON_MINUTE = 14.5;

const A = { x: X0 + 50, y: Y0 + 160 };
const B = { x: X0 + 210, y: Y0 + 40 };
const SPAN = Math.hypot(B.x - A.x, B.y - A.y);
const ANGLE = (Math.atan2(B.y - A.y, B.x - A.x) * 180) / Math.PI;

const INK = "#0b2a5b";

const ROUTE = "#d9304f";
const METAL = "#a76c2a";

function dividersTransform(step: DividersStep): string {
	if (step === 0) {
		return `translate(${A.x}px, ${A.y + 70}px) rotate(0deg)`;
	}

	if (step === 1) {
		return `translate(${A.x}px, ${A.y}px) rotate(${ANGLE}deg)`;
	}

	return `translate(${X0}px, ${Y0 + HEIGHT}px) rotate(-90deg)`;
}

const MINUTES = Array.from({ length: 11 }, (_, index) => index);
const LON_MINUTES = Array.from({ length: 11 }, (_, index) => index * 2);

/** A chart with its two scales and a pair of dividers that carries a distance from the route to the latitude scale. */
export default function DividersFigure({ step }: IDividersFigureProps) {
	const t = useTranslations("visuals.chart-dividers.figure");

	return (
		<svg
			viewBox="0 0 360 262"
			role="img"
			aria-label={t("label")}
			className="block h-auto w-full rounded-[0.6rem] border border-ink/15 bg-white"
		>
			<rect
				x={X0}
				y={Y0}
				width={WIDTH}
				height={HEIGHT}
				fill="#fbfdff"
				stroke={INK}
				strokeWidth="1.4"
			/>
			<g transform={`translate(${X0} ${Y0})`}>
				<ChartPaper
					width={WIDTH}
					height={HEIGHT}
					corner="ne"
					edgeTicks={false}
				/>
				{[1, 2, 3, 4].map((n) => (
					<path
						key={n}
						d={`M${n * 4 * PX_PER_LON_MINUTE} 0v${HEIGHT}M0 ${n * 2 * PX_PER_MINUTE}h${WIDTH}`}
						stroke={INK}
						strokeWidth=".45"
						opacity=".3"
					/>
				))}
				{[
					[34, 32, 41],
					[98, 60, 32],
					[174, 26, 19],
					[259, 90, 16],
					[152, 151, 35],
					[234, 130, 28],
				].map(([x, y, d]) => (
					<text
						key={d}
						x={x}
						y={y}
						fontSize="9"
						fontStyle="italic"
						fill="#435971"
					>
						{d}
					</text>
				))}
				{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
					<g key={n}>
						{[1, 2, 3, 4].map((tick) => (
							<path
								key={tick}
								d={`M0 ${n * 20 + tick * 4} h-2.8`}
								stroke={INK}
								strokeWidth=".65"
							/>
						))}
					</g>
				))}
			</g>
			{MINUTES.map((minute) => (
				<g key={minute}>
					<path
						d={`M${X0 - (minute % 2 === 0 ? 8 : 4)} ${Y0 + HEIGHT - minute * PX_PER_MINUTE} H${X0}`}
						stroke={INK}
						strokeWidth="1"
					/>
					{minute % 2 === 0 && (
						<text
							x={X0 - 11}
							y={Y0 + HEIGHT - minute * PX_PER_MINUTE + 4}
							fontSize="11"
							textAnchor="end"
							fill={INK}
						>
							{20 + minute}
						</text>
					)}
				</g>
			))}

			{LON_MINUTES.map((minute) => (
				<g key={minute}>
					<path
						d={`M${X0 + minute * PX_PER_LON_MINUTE} ${Y0} v-${minute % 4 === 0 ? 8 : 4}`}
						stroke={INK}
						strokeWidth="1"
					/>
					{minute % 4 === 0 && minute < 20 && (
						<text
							x={X0 + minute * PX_PER_LON_MINUTE}
							y={Y0 - 12}
							fontSize="11"
							textAnchor="middle"
							fill={INK}
						>
							{30 + minute}
						</text>
					)}
				</g>
			))}

			<text x="6" y="14" fontSize="11" fill={INK}>
				43°N
			</text>
			<text
				x="358"
				y="14"
				fontSizeAdjust="0.4"
				fontSize="11"
				textAnchor="end"
				fill={INK}
			>
				16°E
			</text>

			<line
				x1={A.x}
				y1={A.y}
				x2={B.x}
				y2={B.y}
				stroke={ROUTE}
				strokeWidth="2"
				strokeDasharray="6 4"
			/>
			{[
				{ label: "A", point: A },
				{ label: "B", point: B },
			].map(({ label, point }) => (
				<g key={label}>
					<circle cx={point.x} cy={point.y} r="4" fill={ROUTE} />
					<text
						x={point.x + 8}
						y={point.y + 14}
						paintOrder="stroke"
						stroke="#fffdf0"
						strokeWidth="3"
						fontSize="13"
						fontWeight="700"
						fill={ROUTE}
					>
						{label}
					</text>
				</g>
			))}

			{step === 3 && (
				<g>
					<rect
						x={X0 - 4}
						y={Y0}
						width="8"
						height={HEIGHT}
						fill="#00aef3"
						opacity="0.25"
					/>
					<text
						x={X0 + WIDTH / 2}
						textAnchor="middle"
						paintOrder="stroke"
						stroke="#fffdf0"
						strokeWidth="5"
						y={Y0 + HEIGHT - 12}
						fontSize="13"
						fontWeight="700"
						fill={INK}
					>
						{t("reading")}
					</text>
				</g>
			)}

			<g
				style={{
					transform: dividersTransform(step),
					transformOrigin: "0 0",
					transition: "transform 800ms cubic-bezier(0.16, 1, 0.3, 1)",
				}}
				className="motion-reduce:transition-none!"
				opacity={step === 0 ? 0 : 1}
			>
				<path
					d={`M0 0 L${SPAN / 2} 62 L${SPAN} 0`}
					fill="none"
					stroke={METAL}
					strokeWidth="6"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<path
					d={`M0 0 L${SPAN / 2} 62 L${SPAN} 0`}
					stroke="#f8d895"
					strokeWidth="2"
					fill="none"
				/>
				<path
					d={`M${SPAN * 0.25} 31Q${SPAN * 0.5} 15 ${SPAN * 0.75} 31`}
					stroke="#82582a"
					strokeWidth="2"
					fill="none"
				/>
				<circle cx={SPAN / 2} cy="23" r="3" fill="#f3cb76" stroke={INK} />
				<circle
					cx={SPAN / 2}
					cy={62}
					r="7"
					stroke="#643e1d"
					strokeWidth="2"
					fill="#e2bb70"
				/>
				<circle cx={SPAN / 2} cy="62" r="2.7" fill="#674418" />
				<circle cx="0" cy="0" r="2.5" fill={INK} />
				<circle cx={SPAN} cy="0" r="2.5" fill={INK} />
			</g>
		</svg>
	);
}
