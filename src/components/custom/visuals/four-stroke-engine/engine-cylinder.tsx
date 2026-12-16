import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	type EngineMode,
	pistonLift,
	strokeIndexAt,
} from "@/components/custom/visuals/four-stroke-engine/engine-cycles";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IEngineCylinderProps {
	mode: EngineMode;
	angle: number;
	label: string;
	caption?: string;
}

const HEAD = 60;
const BDC_TOP = 146.8;
const STROKE_PX = 72;
const CRANK = { x: 120, y: 252, r: 36 };

const GAS = {
	"four-stroke": ["#8fd3f7", "#3f8fca", "#ffb43c", "#9aa3b2"],
	diesel: ["#cfe8fb", "#3f8fca", "#ff8a3c", "#9aa3b2"],
	"two-stroke": ["#3f8fca", "#ffb43c"],
} as const;

function cylinderState(mode: EngineMode, angle: number) {
	const lift = pistonLift(mode, angle);
	const pistonTop = BDC_TOP - lift * STROKE_PX;
	const crankAngle =
		((mode === "two-stroke" ? angle + 180 : angle) * Math.PI) / 180;
	const pin = {
		x: CRANK.x + CRANK.r * Math.sin(crankAngle),
		y: CRANK.y - CRANK.r * Math.cos(crankAngle),
	};
	const index = strokeIndexAt(mode, angle);
	const within = (((angle % 180) + 180) % 180) / 180;
	const opening = Math.sin(within * Math.PI) * 12;
	const intakeOpen = mode !== "two-stroke" && index === 0 ? opening : 0;
	const exhaustOpen = mode !== "two-stroke" && index === 3 ? opening : 0;
	const igniting =
		(mode === "two-stroke" ? index === 1 : index === 2) && within < 0.18;
	const goingUp = mode === "two-stroke" ? index === 0 : index % 2 === 1;

	return {
		lift,
		pistonTop,
		crankAngle,
		pin,
		index,
		intakeOpen,
		exhaustOpen,
		igniting,
		goingUp,
	};
}

/** Cross-section of one cylinder: valves or ports, spark plug or injector, piston, rod and crank. */
export default function EngineCylinder({
	mode,
	angle,
	label,
	caption,
}: IEngineCylinderProps) {
	const uid = useId();
	const steel = `url(#${uid}steel)`;
	const t = useTranslations("visuals.four-stroke-engine.cylinder");
	const {
		lift,
		pistonTop,
		crankAngle,
		pin,
		index,
		intakeOpen,
		exhaustOpen,
		igniting,
		goingUp,
	} = cylinderState(mode, angle);
	return (
		<Stage
			model={{ id: "four-stroke-engine", kind: mode }}
			frame={{
				value: crankAngle,
				lift,
				lit: igniting,
				intake: intakeOpen,
				exhaust: exhaustOpen,
				color: GAS[mode][index],
			}}
			label={label}
			caption={caption}
		>
			<svg
				viewBox="-30 0 300 308"
				className="mx-auto block w-full max-w-md"
				role="img"
				aria-label={label}
			>
				<defs>
					<linearGradient id={`${uid}steel`}>
						<stop stopColor="#406079" />
						<stop offset=".25" stopColor="#e2f5ff" />
						<stop offset=".54" stopColor="#a5becb" />
						<stop offset=".96" stopColor="#40546b" />
					</linearGradient>
					<pattern
						id={`${uid}grid`}
						width="16"
						height="16"
						patternUnits="userSpaceOnUse"
					>
						<path
							d="M16 0H0V16"
							stroke="#285266"
							strokeWidth=".7"
							fill="none"
						/>
					</pattern>
				</defs>
				<rect x="-30" width="300" height="308" rx="14" fill="#0b293b" />
				<rect
					x="-30"
					width="300"
					height="308"
					rx="14"
					fill={`url(#${uid}grid)`}
				/>
				<circle
					cx="120"
					cy="252"
					r="46"
					fill="#1e455d"
					stroke="#d98b4d"
					strokeWidth="4"
				/>
				<circle cx="120" cy="252" r="41" fill="none" stroke="#78a8c0" />
				{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
					<rect
						key={n}
						x="51"
						y={66 + n * 11}
						width="138"
						height="4"
						rx="1"
						fill={steel}
					/>
				))}
				<rect x="70" y={HEAD} width="100" height="140" fill="#0b2132" />
				{mode !== "two-stroke" && (
					<g fill="none" strokeWidth="12">
						<path d="M92 57Q92 34 68 34H8" stroke="#36bdeb" />
						<path d="M148 57Q148 34 172 34H232" stroke="#e57141" />
					</g>
				)}
				<rect
					x="70"
					y={HEAD}
					width="100"
					height={pistonTop - HEAD}
					fill={GAS[mode][index] ?? PALETTE.sea}
					opacity="0.85"
				/>
				<path
					d={`M62 ${HEAD - 18} H178 V200 H170 V${HEAD} H70 V200 H62 z`}
					fill={steel}
				/>

				{mode === "two-stroke" ? (
					<g>
						{[128, 124].map((top, index) => (
							<rect
								key={top}
								x={index === 0 ? 62 : 170}
								y={top}
								width="8"
								height="17"
								fill={pistonTop > top ? PALETTE.sun : "#3a4253"}
							/>
						))}
					</g>
				) : (
					<g stroke="#1d2433" strokeWidth="3" fill="#1d2433">
						<line x1="92" y1={HEAD - 30} x2="92" y2={HEAD + intakeOpen - 2} />
						<rect x="82" y={HEAD - 3 + intakeOpen} width="20" height="4" />
						<line
							x1="148"
							y1={HEAD - 30}
							x2="148"
							y2={HEAD + exhaustOpen - 2}
						/>
						<rect x="138" y={HEAD - 3 + exhaustOpen} width="20" height="4" />
					</g>
				)}

				{mode === "diesel" ? (
					<g>
						<rect
							x="114"
							y={HEAD - 34}
							width="12"
							height="30"
							rx="3"
							fill="#d89037"
						/>
						{igniting && (
							<path
								d={`M120 ${HEAD} l-14 26 h28 z`}
								fill="#ff8a3c"
								opacity="0.8"
							/>
						)}
					</g>
				) : (
					<g>
						<rect
							x="115"
							y={HEAD - 36}
							width="10"
							height="32"
							rx="2"
							fill="#eaf3ff"
							stroke="#1d2433"
						/>
						{igniting && (
							<circle
								cx="120"
								cy={HEAD + 6}
								r="10"
								fill={PALETTE.sunPale}
								stroke={PALETTE.sun}
								strokeWidth="3"
							/>
						)}
					</g>
				)}

				<rect
					x="72"
					y={pistonTop}
					width="96"
					height="40"
					rx="4"
					fill={steel}
					stroke="#1d2433"
				/>
				{[4, 9, 14].map((offset) => (
					<rect
						key={offset}
						x="72"
						y={pistonTop + offset}
						width="96"
						height="2.5"
						fill={offset === 4 ? "#dd8435" : "#152535"}
					/>
				))}
				<path
					d={`M120 ${pistonTop + 26}L${pin.x} ${pin.y}`}
					stroke="#89a8bd"
					strokeWidth="15"
					strokeLinecap="round"
				/>
				<circle cx="120" cy={pistonTop + 26} r="10" fill="#da8342" />
				<line
					x1="120"
					y1={pistonTop + 26}
					x2={pin.x}
					y2={pin.y}
					stroke="#1d2433"
					strokeWidth="8"
					strokeLinecap="round"
				/>
				<circle
					cx={CRANK.x}
					cy={CRANK.y}
					r={CRANK.r + 6}
					fill="none"
					stroke="#5b6475"
					strokeWidth="2"
					strokeDasharray="3 4"
				/>
				<circle
					cx={pin.x}
					cy={pin.y}
					r="8"
					fill="#da8342"
					stroke="#132b3b"
					strokeWidth="2"
				/>
				<circle cx={CRANK.x} cy={CRANK.y} r="5" fill={steel} />

				<g
					transform={`translate(206 ${(HEAD + BDC_TOP) / 2}) rotate(${goingUp ? 0 : 180})`}
				>
					<path d="M0 -26 L12 -8 H4 V26 H-4 V-8 H-12 z" fill="#ffcd88" />
				</g>
				<g fontSize="10" fill="#ffcd88" textAnchor="middle">
					{mode !== "two-stroke" && (
						<text x="32" y="16">
							{t("intake")}
						</text>
					)}
					{mode !== "two-stroke" && (
						<text x="208" y="16">
							{t("exhaust")}
						</text>
					)}
					<text x="120" y="16">
						{mode === "diesel" ? t("injector") : t("sparkPlug")}
					</text>
				</g>
			</svg>
		</Stage>
	);
}
