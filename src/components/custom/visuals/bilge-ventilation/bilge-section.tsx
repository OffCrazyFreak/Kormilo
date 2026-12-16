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
			animate={blowerOn}
		>
			<svg
				viewBox="0 0 360 230"
				className="block w-full"
				role="img"
				aria-label={label}
			>
				<defs>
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
					<rect width="360" height="230" fill={PALETTE.light} />
					<rect y="150" width="360" height="80" fill={PALETTE.sea} />
					<path
						d="M0 150 H31 M329 150 H360"
						stroke={PALETTE.seaDeep}
						strokeWidth="2"
					/>
				</g>

				<path
					d={HULL}
					fill={PALETTE.foam}
					stroke={PALETTE.navy}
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
					<rect
						x="126"
						y="94"
						width="108"
						height="66"
						rx="6"
						fill={PALETTE.ocean}
					/>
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
						transition={{ duration: reduce ? 0 : 3.5, ease: "easeOut" }}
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
						<BilgeBlower running={blowerOn} arrowId={arrowId} />
						<g
							aria-hidden
							fontSize="11"
							fill={PALETTE.navy}
							fontFamily="var(--font-serif)"
						>
							{vapour && (
								<text x="178" y="190" textAnchor="middle" fontWeight="600">
									{t("vapour")}
								</text>
							)}
							<text x="180" y="221" textAnchor="middle">
								{t("bilge")}
							</text>
							<text x="247" y="138" textAnchor="middle" fontWeight="600">
								{t("spark")}
							</text>
							<text x="296" y="83" textAnchor="middle" fontWeight="600">
								{t("blower")}
							</text>
						</g>
					</>
				)}
			</svg>
		</Stage>
	);
}
