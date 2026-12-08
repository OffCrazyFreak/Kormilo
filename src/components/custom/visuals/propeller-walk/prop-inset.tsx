import { useTranslations } from "use-intl";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IPropInsetProps {
	clockwise: boolean;
	arrowId: string;
	showLabels: boolean;
}

const BLADE_ANGLES = [0, 120, 240];

/** The propeller seen from astern, port on the left like in the top view, with its turning arrow. */
export default function PropInset({
	clockwise,
	arrowId,
	showLabels,
}: IPropInsetProps) {
	const t = useTranslations("visuals.propeller-walk.inset");
	const arc = clockwise
		? "M -39.8 -23 A 46 46 0 0 1 39.8 -23"
		: "M 39.8 -23 A 46 46 0 0 0 -39.8 -23";

	return (
		<g transform="translate(290 120)">
			<line
				x1={-54}
				y1={-110}
				x2={-54}
				y2={170}
				stroke={PALETTE.navy}
				strokeOpacity={0.15}
			/>
			<text
				y={-78}
				textAnchor="middle"
				fontSize="12"
				fontWeight="600"
				fill={PALETTE.navy}
			>
				{t("title")}
			</text>
			<circle r={36} fill={PALETTE.seaDeep} opacity={0.45} />

			<g
				className="origin-center motion-safe:animate-spin [transform-box:fill-box]"
				style={{
					animationDuration: "1.6s",
					animationDirection: clockwise ? "normal" : "reverse",
				}}
			>
				<circle r={30} fill="transparent" />
				{BLADE_ANGLES.map((angle) => (
					<ellipse
						key={angle}
						cy={-15}
						rx={7}
						ry={15}
						fill={PALETTE.sun}
						stroke={PALETTE.navy}
						strokeWidth={1.2}
						transform={`rotate(${angle})`}
					/>
				))}
				<circle r={5} fill={PALETTE.navy} />
			</g>

			<path
				d={arc}
				fill="none"
				stroke={PALETTE.navy}
				strokeWidth={3}
				markerEnd={`url(#${arrowId})`}
			/>
			<text x={-48} y={50} fontSize="12" fill={PALETTE.mute}>
				{t("portShort")}
			</text>
			<text x={38} y={50} fontSize="12" fill={PALETTE.mute}>
				{t("starboardShort")}
			</text>

			{showLabels && (
				<text
					y={72}
					textAnchor="middle"
					fontSize="12"
					fontWeight="600"
					fill={PALETTE.navy}
				>
					{clockwise ? t("turnsRight") : t("turnsLeft")}
				</text>
			)}
		</g>
	);
}
