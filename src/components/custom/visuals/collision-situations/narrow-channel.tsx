import { useTranslations } from "use-intl";
import DeckPlan from "@/components/custom/visuals/shared/sea/deck-plan";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import Stage from "../shared/offshore/stage";

interface INarrowChannelProps {
	/** Question media: the channel and the large vessel, without your boat on its side of the channel. */
	hideAnswer?: boolean;
}

/** A narrow channel: keep to its starboard side and do not hamper a larger vessel that can only use the fairway. */
export default function NarrowChannel({
	hideAnswer = false,
}: INarrowChannelProps) {
	const t = useTranslations("visuals.collision-situations.channel");

	return (
		<div className="space-y-4">
			<Stage
				disabled={hideAnswer}
				model={{
					id: "collision-situations",
					kind: "channel",
					variant: "large",
				}}
				frame={{
					boats: [
						{ x: 212, y: 220, heading: 0 },
						{ x: 150, y: 125, heading: 0 },
					],
				}}
				label={t("label")}
			>
				<svg
					viewBox="0 0 300 300"
					className="mx-auto block w-full max-w-lg"
					role="img"
					aria-label={hideAnswer ? t("hiddenLabel") : t("label")}
				>
					<rect width="300" height="300" rx="16" fill={PALETTE.land} />
					<path
						d="M70 0 C60 80 80 200 64 300 H236 C220 200 240 80 230 0 z"
						fill={PALETTE.sea}
					/>
					<path
						d="M118 0 C112 100 124 200 116 300 M182 0 C176 100 188 200 184 300"
						stroke={PALETTE.seaDeep}
						strokeWidth="2"
						strokeDasharray="6 6"
						fill="none"
					/>
					<rect
						x="136"
						y="70"
						width="28"
						height="110"
						rx="12"
						fill={PALETTE.ocean}
					/>
					<text
						x="150"
						y="196"
						textAnchor="middle"
						fontSize="10"
						fill={PALETTE.navy}
					>
						{t("largeShip")}
					</text>
					{!hideAnswer && (
						<>
							<DeckPlan x={212} y={220} heading={0} scale={1.3} />
							<text
								x="212"
								y="248"
								textAnchor="middle"
								fontSize="11"
								fontWeight="700"
								fill={PALETTE.navy}
							>
								{t("you")}
							</text>
							<path
								d="M212 200 V120"
								stroke={PALETTE.sun}
								strokeWidth="3"
								strokeDasharray="2 6"
								strokeLinecap="round"
							/>
						</>
					)}
				</svg>
			</Stage>
			{!hideAnswer && (
				<p className="text-[0.9rem] leading-relaxed">{t("explanation")}</p>
			)}
		</div>
	);
}
