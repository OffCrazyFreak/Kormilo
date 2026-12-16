import { useId } from "react";
import { useFormatter, useTranslations } from "use-intl";
import {
	WIND_IDS,
	WINDS,
	type WindId,
} from "@/components/custom/visuals/adriatic-winds/winds";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import AdriaticBasin from "../shared/sea/adriatic-basin";
import MapFrame from "../shared/sea/map-frame";

interface IAdriaticMapProps {
	selected: readonly WindId[];
	/** Quiz mode: arrows carry no names. */
	hideNames?: boolean;
	onSelect?: (wind: WindId) => void;
}

const C = { x: 162, y: 150 };

function polar(angle: number, radius: number): [number, number] {
	const radians = (angle * Math.PI) / 180;

	return [C.x + radius * Math.sin(radians), C.y - radius * Math.cos(radians)];
}

/** A simplified Adriatic with an eight point wind rose; each arrow blows from its direction toward the middle. */
export default function AdriaticMap({
	selected,
	hideNames = false,
	onSelect,
}: IAdriaticMapProps) {
	const clipId = useId();
	const t = useTranslations("visuals.adriatic-winds");
	const format = useFormatter();
	const names = selected.map((id) => t(`names.${id}`));

	return (
		<MapFrame question={hideNames}>
			<svg
				viewBox="0 0 320 300"
				className="block w-full"
				role="img"
				aria-label={
					selected.length && !hideNames
						? t("map.labelWithWinds", { winds: format.list(names) })
						: t("map.label")
				}
			>
				<defs>
					<clipPath id={clipId}>
						<rect width="320" height="300" rx="16" />
					</clipPath>
				</defs>

				<g clipPath={`url(#${clipId})`}>
					<AdriaticBasin />
				</g>
				<g
					fontSize="10"
					fill={PALETTE.navy}
					opacity="0.95"
					stroke="#fff9e7"
					strokeWidth="2.5"
					paintOrder="stroke"
					fontFamily="var(--font-serif)"
				>
					<text x="211" y="35">
						{t("map.croatia")}
					</text>
					<text x="42" y="185">
						{t("map.italy")}
					</text>
				</g>

				<circle
					cx={C.x}
					cy={C.y}
					r="108"
					stroke="#fafff7"
					fill="#062c43"
					fillOpacity=".15"
					strokeWidth=".9"
				/>
				<circle
					cx={C.x}
					cy={C.y}
					r="101"
					stroke="#fff"
					strokeWidth="4"
					strokeDasharray=".75 8.064"
					fill="none"
				/>
				{WIND_IDS.map((id) => {
					const wind = WINDS[id];
					const active = selected.includes(id);
					const [tailX, tailY] = polar(wind.from, 105);
					const [headX, headY] = polar(wind.from, 36);
					const [labelX, labelY] = polar(wind.from, 124);

					return (
						<g
							key={id}
							onClick={() => onSelect?.(id)}
							className={onSelect ? "cursor-pointer" : undefined}
							aria-hidden
						>
							<circle
								cx={labelX}
								cy={labelY}
								r="12"
								fill={active ? "#ffbb47" : "#0c384d"}
								stroke="#fff9e8"
							/>
							<line
								x1={tailX}
								y1={tailY}
								x2={headX}
								y2={headY}
								stroke="#062839"
								strokeOpacity=".42"
								strokeWidth={active ? 9 : 5}
								strokeLinecap="round"
							/>
							<line
								x1={tailX}
								y1={tailY}
								x2={headX}
								y2={headY}
								stroke={active ? "#ffb436" : "#f4ffff"}
								strokeOpacity={active ? 1 : 0.82}
								strokeWidth={active ? 6 : 3}
								strokeLinecap="round"
							/>
							<path
								d="M-7 -9 L0 4 L7 -9 Z"
								transform={`translate(${headX} ${headY}) rotate(${wind.from})`}
								fill={active ? "#ffae25" : "#ffffff"}
								opacity={active ? 1 : 0.6}
							/>
							<text
								x={labelX}
								y={labelY + 4}
								textAnchor="middle"
								fontSize="11"
								stroke="none"
								strokeWidth="3"
								paintOrder="stroke"
								fontWeight={active ? 700 : 500}
								fill={active ? PALETTE.navy : "#ffffff"}
							>
								{wind.direction}
							</text>
						</g>
					);
				})}
				<circle cx={C.x} cy={C.y} r="5" fill={PALETTE.navy} />
			</svg>
		</MapFrame>
	);
}
