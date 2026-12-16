import { useTranslations } from "use-intl";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import Viewport from "@/components/custom/visuals/shared/stage/viewport";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import {
	WAVE_HALF_ANGLE,
	type WaveHeadingId,
} from "@/components/custom/visuals/wave-heading/wave-heading-cases";
import WaveLines, {
	WAVE_SPACING,
} from "@/components/custom/visuals/wave-heading/wave-lines";
import { swell } from "./swell";

const CX = 175;
const CY = 135;
const RADIUS = 98;

function pointAt(angle: number, radius: number) {
	const rad = (angle * Math.PI) / 180;

	return { x: CX + radius * Math.sin(rad), y: CY - radius * Math.cos(rad) };
}

function wedgePath() {
	const left = pointAt(-WAVE_HALF_ANGLE, RADIUS);
	const right = pointAt(WAVE_HALF_ANGLE, RADIUS);

	return `M${CX} ${CY} L${left.x} ${left.y} A${RADIUS} ${RADIUS} 0 0 1 ${right.x} ${right.y} Z`;
}

interface IWaveSceneProps {
	heading: number;
	kind: WaveHeadingId;
	label: string;
	/** Question media: only boat and waves, with no wedge, arrow or words that rate the heading. */
	hideAnswer: boolean;
	moving: boolean;
}

/** Plan view: waves come from the top of the picture, the boat turns against them. */
export default function WaveScene({
	heading,
	kind,
	label,
	hideAnswer,
	moving,
}: IWaveSceneProps) {
	const t = useTranslations("visuals.wave-heading.scene");

	return (
		<Viewport
			label={label}
			moving={moving}
			orbit={14}
			disabled={hideAnswer}
			draw={(s) => swell(s, heading, t("wave"))}
		>
			<svg
				viewBox="0 0 340 250"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<style>{`@keyframes wave-heading-slide{to{transform:translateY(${WAVE_SPACING}px)}}`}</style>
				<rect width="340" height="250" fill={PALETTE.sea} />
				<WaveLines shift={moving ? 3 : 0} />

				{!hideAnswer && kind === "bow" && (
					<g>
						<path
							d={wedgePath()}
							fill={SIGNAL.green}
							fillOpacity="0.2"
							stroke={SIGNAL.green}
							strokeWidth="1.5"
							strokeDasharray="5 4"
						/>
						<text
							x={CX}
							y="22"
							textAnchor="middle"
							fontSize="11"
							fontWeight="600"
							fill={PALETTE.navy}
							stroke="white"
							strokeWidth="3"
							paintOrder="stroke"
						>
							{t("wedge")}
						</text>
					</g>
				)}

				{!hideAnswer && kind === "beam" && (
					<g>
						<line
							x1={CX}
							y1="48"
							x2={CX}
							y2="98"
							stroke={SIGNAL.red}
							strokeWidth="4"
							strokeLinecap="round"
						/>
						<path
							d={`M${CX - 9} 92 L${CX} 106 L${CX + 9} 92 Z`}
							fill={SIGNAL.red}
						/>
					</g>
				)}

				<BoatIcon x={CX} y={CY} heading={heading} scale={2.6} />

				<g>
					<line
						x1="30"
						y1="150"
						x2="30"
						y2="214"
						stroke={PALETTE.navy}
						strokeWidth="3"
						strokeLinecap="round"
					/>
					<path d="M21 208 L30 224 L39 208 Z" fill={PALETTE.navy} />
					<text
						x="30"
						y="140"
						textAnchor="middle"
						fontSize="11"
						fontWeight="600"
						fill={PALETTE.navy}
						stroke="white"
						strokeWidth="3"
						paintOrder="stroke"
					>
						{t("wave")}
					</text>
				</g>
			</svg>
		</Viewport>
	);
}
