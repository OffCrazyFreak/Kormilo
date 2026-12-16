import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
import { useTranslations } from "use-intl";
import BilgeBlower from "@/components/custom/visuals/bilge-ventilation/bilge-blower";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface IBilgeSectionProps {
	label: string;
	vapour: boolean;
	blowerOn: boolean;
	playing: boolean;
	/** The engine may start: the spark is no longer a danger. */
	safe: boolean;
	/** Question media: only the hull, the engine and the vapour, with no ventilator and no names. */
	drawingOnly: boolean;
}

const HULL = "M16 72 H344 L324 178 Q318 202 296 202 H64 Q42 202 36 178 Z";
const WISPS = [
	[58, 186, 7],
	[84, 170, 5],
	[150, 190, 8],
	[210, 184, 6],
	[246, 192, 7],
	[300, 180, 6],
	[190, 166, 5],
] as const;

/** Side section of an engine compartment: the vapour is drawn as a soft layer with no depth figure, because the lesson gives none. */
export default function BilgeSection({
	label,
	vapour,
	blowerOn,
	playing,
	safe,
	drawingOnly,
}: IBilgeSectionProps) {
	const t = useTranslations("visuals.bilge-ventilation.drawing");
	const ids = useId();
	const reduce = useReducedMotion();
	const gradientId = `${ids}-vapour`;
	const clipId = `${ids}-hull`;
	const frameId = `${ids}-frame`;
	const arrowId = `${ids}-arrow`;

	return (
		<Stage
			model={{
				id: "bilge-ventilation",
				variant: safe ? "safe" : "wait",
				kind: vapour ? "vapour" : "clear",
			}}
			frame={{ lit: blowerOn }}
			label={label}
			moving={blowerOn && playing}
			disabled={drawingOnly}
		>
			<svg
				viewBox="0 0 360 230"
				className="block w-full"
				role="img"
				aria-label={label}
			>
				<defs>
					<linearGradient id={`${ids}sky`} x2="0" y2="100%">
						<stop stopColor="#066799" />
						<stop offset="1" stopColor="#ffd190" />
					</linearGradient>
					<clipPath id={frameId}>
						<rect width="360" height="230" rx="16" />
					</clipPath>
					<clipPath id={clipId}>
						<path d={HULL} />
					</clipPath>
					<linearGradient
						id={gradientId}
						gradientUnits="userSpaceOnUse"
						x1="0"
						y1="136"
						x2="0"
						y2="200"
					>
						<stop offset="0" stopColor={PALETTE.sun} stopOpacity="0" />
						<stop offset="1" stopColor={PALETTE.sun} stopOpacity="0.85" />
					</linearGradient>
					<RouteArrowMarker id={arrowId} color={PALETTE.sky} />
				</defs>

				<g clipPath={`url(#${frameId})`}>
					<rect width="360" height="230" fill={`url(#${ids}sky)`} />
					<rect y="150" width="360" height="80" fill="#14657e" />
					<path
						d="M0 150 H31 M329 150 H360"
						stroke={PALETTE.seaDeep}
						strokeWidth="2"
					/>
				</g>

				<path
					d="M21 57 H110V38H248V57H339 M124 52H229 M37 59V69M318 59V69"
					stroke="#e8e7d7"
					strokeWidth="6"
					fill="none"
				/>
				<path d="M32 58H327" stroke="#6e422b" strokeWidth="2" />
				<path
					d={HULL}
					fill="#22465b"
					stroke="#acd5dc"
					strokeWidth="3"
					strokeLinejoin="round"
				/>
				<line
					x1="46"
					y1="196"
					x2="314"
					y2="196"
					stroke={PALETTE.line}
					strokeWidth="3"
				/>
				<rect
					x="104"
					y="65"
					width="148"
					height="7"
					rx="3"
					fill={PALETTE.navy}
				/>

				<g aria-hidden>
					<rect x="120" y="170" width="118" height="6" fill={PALETTE.navy} />
					<rect x="130" y="160" width="100" height="10" fill={PALETTE.navy} />
					<rect x="126" y="94" width="108" height="66" rx="6" fill="#057778" />
					<rect
						x="134"
						y="84"
						width="92"
						height="12"
						rx="3"
						fill={PALETTE.navy}
					/>
					<circle
						cx="122"
						cy="128"
						r="13"
						fill={PALETTE.navy}
						stroke="white"
						strokeWidth="2"
					/>
					{[141, 164, 187, 210].map((x) => (
						<g key={x}>
							<rect x={x} y="86" width="17" height="8" fill="#9ab4c2" />
							<path
								d={`M${x + 8} 93q-6 10 5 17v6`}
								stroke="#ffc658"
								strokeWidth="2.5"
								fill="none"
							/>
							<circle
								cx={x + 8}
								cy="148"
								r="4"
								fill="#12273c"
								stroke="#b8d3dd"
							/>
						</g>
					))}
					{!drawingOnly && (
						<text
							x="180"
							y="132"
							textAnchor="middle"
							fontSize="13"
							fontWeight="600"
							fill="white"
						>
							{t("engine")}
						</text>
					)}
				</g>

				<g clipPath={`url(#${clipId})`} aria-hidden>
					<motion.g
						initial={false}
						animate={{ opacity: vapour ? 1 : 0 }}
						transition={{
							duration: reduce || !playing || vapour ? 0 : 3.5,
							ease: "easeOut",
						}}
					>
						<path
							d="M30 148 q16 -8 32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 t32 0 V204 H30 z"
							fill={`url(#${gradientId})`}
						/>
						{WISPS.map(([x, y, r]) => (
							<circle
								key={`${x}-${y}`}
								cx={x}
								cy={y}
								r={r}
								fill={PALETTE.sun}
								opacity="0.35"
							/>
						))}
					</motion.g>
				</g>

				<g aria-hidden>
					<path
						d="M248 142 L240 158 H246 L243 172 L255 153 H249 L253 142 z"
						fill={SIGNAL.lightYellow}
						stroke={safe ? SIGNAL.green : SIGNAL.red}
						strokeWidth="2"
						strokeLinejoin="round"
					/>
				</g>

				{!drawingOnly && (
					<>
						<BilgeBlower
							running={blowerOn}
							moving={blowerOn && playing}
							arrowId={arrowId}
						/>
						<g
							aria-hidden
							fontSize="12"
							stroke="#102737"
							strokeWidth="3"
							paintOrder="stroke"
							fill="#f3fcff"
							fontFamily="var(--font-serif)"
						>
							{vapour && (
								<text x="178" y="185" textAnchor="middle" fontWeight="600">
									{t("vapour")}
								</text>
							)}
							<text x="180" y="221" textAnchor="middle">
								{t("bilge")}
							</text>
							<text x="245" y="118" textAnchor="middle" fontWeight="600">
								{t("spark")}
							</text>
							<text x="300" y="83" textAnchor="middle" fontWeight="600">
								{t("blower")}
							</text>
						</g>
					</>
				)}
			</svg>
		</Stage>
	);
}
