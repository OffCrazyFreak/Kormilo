import { useTranslations } from "use-intl";
import type {
	AheadAnswer,
	PassSide,
} from "@/components/custom/visuals/manoeuvre-signals/passing-signals";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

interface IPassingSceneProps {
	side: PassSide;
	answer: AheadAnswer;
	/** Question media: the channel and the two vessels only, with no track and no side labels. */
	hideAnswer: boolean;
}

const HALO = {
	paintOrder: "stroke",
	stroke: "white",
	strokeWidth: 3,
	strokeLinejoin: "round",
} as const;

const TRACKS: Record<PassSide, string> = {
	starboard: "M170 254 C170 214 252 220 252 170 V78 C252 40 170 52 170 30",
	port: "M170 254 C170 214 88 220 88 170 V78 C88 40 170 52 170 30",
};

export default function PassingScene({
	side,
	answer,
	hideAnswer,
}: IPassingSceneProps) {
	const t = useTranslations("visuals.manoeuvre-signals.scene");
	const agreed = answer === "agree";
	const label = hideAnswer
		? t("hiddenLabel")
		: t(agreed ? "overtakingLabel" : "holdingLabel", { side });

	return (
		<Stage
			model={{ id: "manoeuvre-signals", kind: side, variant: answer }}
			label={label}
		>
			<svg
				viewBox="0 0 340 330"
				className="mx-auto block w-full max-w-md"
				role="img"
				aria-label={label}
			>
				<rect width="340" height="330" rx="16" fill={PALETTE.land} />
				<path
					d="M50 0 C44 100 56 220 46 330 H294 C284 220 296 100 290 0 z"
					fill={PALETTE.sea}
				/>

				<path
					d="M47 0V330 M293 0V330"
					stroke="#82644c"
					strokeDasharray="9 3"
					strokeWidth="4"
				/>
				<path
					d="M118 0V330 M222 0V330"
					stroke="#4587a5"
					strokeDasharray="8 7"
					strokeWidth="1.2"
				/>
				{!hideAnswer && (
					<>
						<path
							d={TRACKS[side]}
							fill="none"
							stroke={agreed ? SIGNAL.green : PALETTE.mute}
							strokeWidth="4"
							strokeLinecap="round"
							strokeDasharray={agreed ? undefined : "2 8"}
						/>
						{agreed && (
							<path
								d="M170 26 l-8 12 M170 26 l8 12"
								stroke={SIGNAL.green}
								strokeWidth="4"
								strokeLinecap="round"
							/>
						)}
					</>
				)}

				<BoatIcon
					x={170}
					y={130}
					heading={0}
					scale={1.7}
					fill={PALETTE.ocean}
				/>
				<BoatIcon x={170} y={272} heading={0} scale={1.7} fill={PALETTE.navy} />

				{!hideAnswer && !agreed && (
					<g stroke={SIGNAL.red} strokeWidth="5" strokeLinecap="round">
						<path d="M154 214 l32 -32 M154 182 l32 32" />
					</g>
				)}

				<g
					fontWeight="700"
					textAnchor="middle"
					fill={PALETTE.navy}
					style={HALO}
				>
					<text x="170" y="164" fontSize="12">
						{t("ahead")}
					</text>
					<text x="170" y="306" fontSize="12">
						{t("astern")}
					</text>
				</g>

				{!hideAnswer && (
					<g fontSize="12" fontWeight="700" fill={PALETTE.navy} style={HALO}>
						<text x="194" y="116">
							{t("starboardSide.first")}
						</text>
						<text x="194" y="130">
							{t("starboardSide.second")}
						</text>
						<text x="146" y="116" textAnchor="end">
							{t("portSide.first")}
						</text>
						<text x="146" y="130" textAnchor="end">
							{t("portSide.second")}
						</text>
					</g>
				)}
			</svg>
		</Stage>
	);
}
