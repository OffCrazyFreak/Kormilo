import { useTranslations } from "use-intl";
import type {
	Gear,
	ISwing,
	Rudder,
} from "@/components/custom/visuals/propeller-walk/propeller-walk-logic";
import PushArrow from "@/components/custom/visuals/propeller-walk/push-arrow";
import RudderFlow from "@/components/custom/visuals/propeller-walk/rudder-flow";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IBoatSceneProps {
	gear: Gear;
	/** Turned rudder for the rudder view; straight when absent. */
	rudder?: Rudder;
	/** The result to draw; absent for question media. */
	swing?: ISwing;
	arrowId: string;
	flowArrowId: string;
}

const HULL =
	"M115 40 C150 70 149 120 149 170 L147 250 L83 250 L81 170 C81 120 80 70 115 40 Z";

/** Top view, bow up and port on the left: hull, propeller, rudder and the push on the stern (and bow). */
export default function BoatScene({
	gear,
	rudder,
	swing,
	arrowId,
	flowArrowId,
}: IBoatSceneProps) {
	const t = useTranslations("visuals.propeller-walk.scene");
	const angle = swing?.angle ?? 0;
	const rudderAngle = rudder === "desno" ? -28 : rudder === "lijevo" ? 28 : 0;
	const ahead = gear === "naprijed";

	return (
		<g>
			{angle !== 0 && (
				<path
					d={HULL}
					fill="none"
					stroke={PALETTE.navy}
					strokeOpacity={0.35}
					strokeDasharray="4 4"
				/>
			)}

			<g
				style={{
					transform: `rotate(${angle}deg)`,
					transformOrigin: "115px 150px",
				}}
				className="motion-safe:transition-transform motion-safe:duration-700"
			>
				<line
					x1={115}
					y1={240}
					x2={115}
					y2={258}
					stroke={PALETTE.mute}
					strokeWidth={2}
				/>
				<path
					d={HULL}
					fill={PALETTE.foam}
					stroke={PALETTE.navy}
					strokeWidth={2}
				/>
				<rect
					x={101}
					y={255}
					width={28}
					height={6}
					rx={3}
					fill={PALETTE.sun}
					stroke={PALETTE.navy}
				/>
				<line
					x1={115}
					y1={266}
					x2={115}
					y2={290}
					stroke={PALETTE.navy}
					strokeWidth={5}
					strokeLinecap="round"
					transform={`rotate(${rudderAngle} 115 266)`}
				/>

				{rudder && ahead && (
					<RudderFlow rudder={rudder} arrowId={flowArrowId} />
				)}

				<line
					x1={115}
					y1={ahead ? 190 : 110}
					x2={115}
					y2={ahead ? 110 : 190}
					stroke={PALETTE.ocean}
					strokeWidth={3}
					markerEnd={`url(#${flowArrowId})`}
				/>
				<text
					x={115}
					y={ahead ? 208 : 98}
					textAnchor="middle"
					fontSize="12"
					fontWeight="600"
					fill={PALETTE.ocean}
				>
					{t(`gears.${gear}`)}
				</text>

				{swing?.stern && (
					<PushArrow
						side={swing.stern}
						y={234}
						edge={34}
						strength={swing.strength}
						label={t("stern")}
						arrowId={arrowId}
					/>
				)}
				{swing?.stern && rudder && (
					<PushArrow
						side={swing.stern === "lijevo" ? "desno" : "lijevo"}
						y={80}
						edge={30}
						strength={swing.strength}
						label={t("bow")}
						arrowId={arrowId}
					/>
				)}
			</g>

			<text
				x={10}
				y={150}
				fontSize="12"
				fill={PALETTE.mute}
				transform="rotate(-90 10 150)"
				textAnchor="middle"
			>
				{t("port")}
			</text>
			<text
				x={222}
				y={150}
				fontSize="12"
				fill={PALETTE.mute}
				transform="rotate(90 222 150)"
				textAnchor="middle"
			>
				{t("starboard")}
			</text>
		</g>
	);
}
