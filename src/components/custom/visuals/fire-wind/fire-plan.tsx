import { useTranslations } from "use-intl";
import {
	CENTER,
	FIRE_LOCAL,
	isInSmoke,
	PEOPLE_LOCAL,
	PLUME_HALF_ANGLE,
	placeOnBoat,
	plumeEdge,
} from "@/components/custom/visuals/fire-wind/fire-wind-geometry";
import FlameIcon from "@/components/custom/visuals/fire-wind/flame-icon";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import SurveyWater from "../shared/sea/survey-water";

const HULL = "M0 -80 C28 -50 30 20 26 70 L-26 70 C-30 20 -28 -50 0 -80 Z";

interface IFirePlanProps {
	heading: number;
	label: string;
	/** Question media: no red rings on the people that stand in the smoke. */
	hideAnswer: boolean;
}

/** Plan view: wind blows down the picture, the boat turns, the smoke leaves the fire downwind. */
export default function FirePlan({
	heading,
	label,
	hideAnswer,
}: IFirePlanProps) {
	const t = useTranslations("visuals.fire-wind");
	const fire = placeOnBoat(FIRE_LOCAL, heading);
	const left = plumeEdge(fire, -PLUME_HALF_ANGLE);
	const right = plumeEdge(fire, PLUME_HALF_ANGLE);

	return (
		<Stage model={{ id: "fire-wind" }} frame={{ value: heading }} label={label}>
			<svg
				viewBox="0 0 340 330"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<rect width="340" height="330" fill={PALETTE.sea} />
				<SurveyWater width={340} height={330} />

				{[28, 312].map((x) => (
					<g key={x}>
						<line
							x1={x}
							y1="40"
							x2={x}
							y2="104"
							stroke={PALETTE.navy}
							strokeWidth="3"
							strokeLinecap="round"
						/>
						<path
							d={`M${x - 9} 98 L${x} 114 L${x + 9} 98 Z`}
							fill={PALETTE.navy}
						/>
					</g>
				))}
				<text
					x="170"
					y="22"
					textAnchor="middle"
					fontSize="12"
					fontWeight="600"
					fill={PALETTE.navy}
				>
					{t("wind")}
				</text>

				<g transform={`translate(${CENTER.x} ${CENTER.y}) rotate(${heading})`}>
					<path
						d={HULL}
						fill="white"
						stroke={PALETTE.navy}
						strokeWidth="3"
						strokeLinejoin="round"
					/>
					<rect
						x="-9"
						y="68"
						width="18"
						height="12"
						rx="3"
						fill={PALETTE.navy}
					/>
				</g>

				<path
					d={`M${fire.x} ${fire.y} L${left.x} ${left.y} L${right.x} ${right.y} Z`}
					fill="#5b6472"
					fillOpacity="0.38"
				/>

				{PEOPLE_LOCAL.map((local) => {
					const person = placeOnBoat(local, heading);
					const exposed = !hideAnswer && isInSmoke(fire, person);

					return (
						<g key={`${local.x}-${local.y}`}>
							{exposed && (
								<circle
									cx={person.x}
									cy={person.y}
									r="12"
									fill="none"
									stroke={SIGNAL.red}
									strokeWidth="3"
								/>
							)}
							<circle
								cx={person.x}
								cy={person.y}
								r="7"
								fill={PALETTE.ocean}
								stroke="white"
								strokeWidth="2"
							/>
						</g>
					);
				})}

				<FlameIcon x={fire.x} y={fire.y + 8} scale={1.4} />
			</svg>
		</Stage>
	);
}
