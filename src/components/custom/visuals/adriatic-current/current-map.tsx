import { useReducedMotion } from "motion/react";
import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	CURRENT_LEGS,
	type ICurrentLeg,
	ISLANDS,
	SEA_PATH,
} from "@/components/custom/visuals/adriatic-current/current-legs";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import RouteArrowMarker from "@/components/custom/visuals/shared/sea/route-arrow-marker";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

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
		<Stage model={{ id: "adriatic-current", kind: active }} label={label}>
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
					<RouteArrowMarker id={quietId} color={PALETTE.ocean} />
					<RouteArrowMarker id={activeId} color={PALETTE.navy} />
				</defs>

				<g clipPath={`url(#${frameId})`}>
					<rect width="320" height="340" fill={PALETTE.land} />
					<path d={SEA_PATH} fill={PALETTE.sea} />
					<g fill={PALETTE.land} stroke={PALETTE.landEdge}>
						{ISLANDS.map(({ cx, cy, rx, ry, angle }) => (
							<ellipse
								key={`${cx}-${cy}`}
								cx={cx}
								cy={cy}
								rx={rx}
								ry={ry}
								transform={`rotate(${angle} ${cx} ${cy})`}
							/>
						))}
					</g>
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
										strokeOpacity="0.7"
									/>
								)}
								<path
									d={leg.d}
									stroke={on ? PALETTE.navy : PALETTE.ocean}
									strokeOpacity={on ? 1 : 0.4}
									strokeWidth={on ? 3.5 : 2.5}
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

					{active === undefined && (
						<path
							d="M196 150 A18 18 0 1 0 214 168"
							stroke={PALETTE.navy}
							strokeWidth="3"
							markerEnd={`url(#${activeId})`}
							transform="translate(-14 -6)"
						/>
					)}
				</g>

				{showNames && (
					<g
						aria-hidden
						fontSize="11"
						fill={PALETTE.navy}
						fontFamily="var(--font-serif)"
					>
						<text x="278" textAnchor="middle" y="166" fontWeight="600">
							{t("croatia")}
						</text>
						<text x="26" y="206" fontWeight="600">
							{t("italy")}
						</text>
						<text x="248" y="326" textAnchor="end" fontWeight="600">
							{t("otranto")}
						</text>
					</g>
				)}
			</svg>
		</Stage>
	);
}
