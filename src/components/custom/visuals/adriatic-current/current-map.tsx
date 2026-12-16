import { useReducedMotion } from "motion/react";
import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	CURRENT_LEGS,
	type ICurrentLeg,
} from "@/components/custom/visuals/adriatic-current/current-legs";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import AdriaticBasin from "../shared/sea/adriatic-basin";
import MapFrame from "../shared/sea/map-frame";

interface ICurrentMapProps {
	label: string;
	/** Leg to highlight; undefined highlights every leg. */
	active?: ICurrentLeg["id"];
	showNames: boolean;
}

/** Thin arrows on purpose: the current is usually weak, so the loop must not look like a strong stream. */
export default function CurrentMap({
	label,
	active,
	showNames,
}: ICurrentMapProps) {
	const t = useTranslations("visuals.adriatic-current");
	const ids = useId();
	const reduce = useReducedMotion();
	const frameId = `${ids}-frame`;
	const quietId = `${ids}-quiet`;
	const activeId = `${ids}-active`;

	return (
		<MapFrame question={!showNames}>
			<svg
				viewBox="0 0 320 340"
				className="mx-auto block w-full max-w-md"
				role="img"
				aria-label={label}
			>
				<defs>
					<clipPath id={frameId}>
						<rect width="320" height="340" rx="16" />
					</clipPath>
					<RouteArrowMarker id={quietId} color="#c5f7ea" />
					<RouteArrowMarker id={activeId} color="#ffbb51" />
				</defs>

				<g clipPath={`url(#${frameId})`}>
					<AdriaticBasin />
				</g>

				<g aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
					{CURRENT_LEGS.map((leg) => {
						const on = active === undefined || active === leg.id;

						return (
							<g key={leg.id}>
								{on && active !== undefined && (
									<path
										d={leg.d}
										stroke={PALETTE.sun}
										strokeWidth="11"
										strokeOpacity="0.24"
									/>
								)}
								<path
									d={leg.d}
									stroke={on ? "#ffcb60" : "#c5f7ea"}
									strokeOpacity={on ? 1 : 0.72}
									strokeWidth={on ? 2.4 : 1.65}
									strokeDasharray={on ? "8 6" : undefined}
									markerEnd={`url(#${on ? activeId : quietId})`}
								>
									{on && !reduce && (
										<animate
											attributeName="stroke-dashoffset"
											from="14"
											to="0"
											dur="0.9s"
											repeatCount="indefinite"
										/>
									)}
								</path>
							</g>
						);
					})}
				</g>

				{showNames && (
					<g
						aria-hidden
						fontSize="11"
						stroke="#fff6da"
						strokeWidth="3"
						paintOrder="stroke"
						fill={PALETTE.navy}
						fontFamily="var(--font-serif)"
					>
						<text x="170" textAnchor="middle" y="65" fontWeight="600">
							{t("croatia")}
						</text>
						<text x="49" y="192" fontWeight="600">
							{t("italy")}
						</text>
						<text x="234" y="304" textAnchor="end" fontWeight="600">
							{t("otranto")}
						</text>
					</g>
				)}
			</svg>
		</MapFrame>
	);
}
