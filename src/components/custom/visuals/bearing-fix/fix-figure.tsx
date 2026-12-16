import { useTranslations } from "use-intl";
import Lighthouse from "@/components/custom/visuals/bearing-fix/lighthouse";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import Viewport from "@/components/custom/visuals/shared/stage/viewport";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import { landmarks } from "./landmarks";

interface IFixFigureProps {
	/** How many bearing lines are drawn, 0 to 2. */
	lines: number;
	showPosition: boolean;
	showLabels: boolean;
}

const POSITION = { x: 190, y: 178 };

/** True bearings from the boat to each object; 040 and 310 cross at 90 degrees, the best case. */
const FIX_OBJECTS = [
	{ id: "lighthouse", bearing: 40, distance: 150 },
	{ id: "church", bearing: 310, distance: 140 },
] as const;

function along(degrees: number, distance: number) {
	const radians = (degrees * Math.PI) / 180;

	return {
		x: POSITION.x + distance * Math.sin(radians),
		y: POSITION.y - distance * Math.cos(radians),
	};
}

const LIGHT = along(FIX_OBJECTS[0].bearing, FIX_OBJECTS[0].distance);
const CHURCH = along(FIX_OBJECTS[1].bearing, FIX_OBJECTS[1].distance);

/** Two charted objects on the coast and the bearing lines drawn from them; the boat is where they cross. */
export default function FixFigure({
	lines,
	showPosition,
	showLabels,
}: IFixFigureProps) {
	const t = useTranslations("visuals.bearing-fix.fix");

	return (
		<Viewport
			label={t("figureLabel")}
			disabled={!showLabels}
			draw={(s) =>
				landmarks(s, lines, showPosition, [
					t("lighthouse"),
					t("church"),
					t("youAreHere"),
				])
			}
		>
			<svg
				viewBox="0 0 360 236"
				role="img"
				aria-label={t("figureLabel")}
				className="block h-auto w-full rounded-[0.6rem] border border-ink/15"
				style={{ background: PALETTE.sea }}
			>
				<path
					d={`M0 0 H360 V54 C330 60 300 76 ${LIGHT.x + 10} ${LIGHT.y + 12} C250 74 220 60 180 66 C140 72 110 98 ${CHURCH.x} ${CHURCH.y + 12} C60 104 30 96 0 100 Z`}
					fill={PALETTE.land}
					stroke={PALETTE.landEdge}
				/>
				<Lighthouse
					x={LIGHT.x}
					y={LIGHT.y}
					label={showLabels ? t("lighthouse") : undefined}
				/>
				<g fill={SIGNAL.white} stroke={PALETTE.navy} strokeWidth="1.2">
					<rect x={CHURCH.x - 4} y={CHURCH.y - 4} width="8" height="16" />
					<path
						d={`M${CHURCH.x} ${CHURCH.y - 12} V${CHURCH.y - 4} M${CHURCH.x - 3} ${CHURCH.y - 9} H${CHURCH.x + 3}`}
					/>
				</g>
				{showLabels && (
					<text
						x={CHURCH.x}
						y={CHURCH.y - 16}
						fontSize="11"
						fontWeight="600"
						textAnchor="middle"
						fill={PALETTE.navy}
					>
						{t("church")}
					</text>
				)}

				{FIX_OBJECTS.slice(0, lines).map((object) => {
					const from = along(object.bearing, object.distance);
					const beyond = along(object.bearing, -46);
					const label = along(object.bearing, object.distance * 0.45);

					return (
						<g key={object.id}>
							<line
								x1={from.x}
								y1={from.y}
								x2={beyond.x}
								y2={beyond.y}
								stroke={PALETTE.ocean}
								strokeWidth="2"
							/>
							<text
								x={label.x + 8}
								y={label.y}
								fontSize="12"
								fontWeight="700"
								fill={PALETTE.ocean}
							>
								{String(object.bearing).padStart(3, "0")}°
							</text>
						</g>
					);
				})}

				{showPosition && (
					<g>
						<circle
							cx={POSITION.x}
							cy={POSITION.y}
							r="15"
							fill="none"
							stroke={SIGNAL.red}
							strokeWidth="2"
						/>
						<BoatIcon x={POSITION.x} y={POSITION.y} heading={0} scale={0.7} />
						<text
							x={POSITION.x + 20}
							y={POSITION.y + 4}
							fontSize="12"
							fontWeight="700"
							fill={SIGNAL.red}
						>
							{t("youAreHere")}
						</text>
					</g>
				)}

				<g fill={PALETTE.navy}>
					<path d="M24 222 L30 204 L36 222 L30 218 Z" />
					<text
						x="30"
						y="200"
						fontSize="11"
						fontWeight="700"
						textAnchor="middle"
					>
						N
					</text>
				</g>
			</svg>
		</Viewport>
	);
}
