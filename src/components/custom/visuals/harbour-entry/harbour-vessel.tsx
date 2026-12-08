import { useTranslations } from "use-intl";
import BoatIcon from "@/components/custom/visuals/shared/sea/boat-icon";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IHarbourVesselProps {
	x: number;
	y: number;
	heading: number;
	large: boolean;
	name: string;
	/** null leaves the tag and the ring out, for question media and the start of the animation. */
	role: "give-way" | "stand-on" | null;
	/** Question media draws the boats without names. */
	named: boolean;
	/** Hulls are drawn first and tags last, so a hull never hides a tag. */
	layer: "hull" | "tag";
}

export default function HarbourVessel({
	x,
	y,
	heading,
	large,
	name,
	role,
	named,
	layer,
}: IHarbourVesselProps) {
	const t = useTranslations("visuals.harbour-entry.roles");
	// The long hull blocks the harbour mouth, so its label goes beside it instead of below.
	const labelX = large ? x + 60 : x;
	const labelY = large ? y - 4 : y + 32;

	if (layer === "hull") {
		return (
			<g>
				{role === "give-way" && (
					<circle
						cx={x}
						cy={y}
						r={large ? 34 : 20}
						fill="none"
						stroke={PALETTE.sun}
						strokeWidth="3"
						strokeDasharray="4 3"
					/>
				)}
				<BoatIcon
					x={x}
					y={y}
					heading={heading}
					scale={large ? 2.2 : 1.1}
					fill={large ? PALETTE.ocean : PALETTE.navy}
				/>
			</g>
		);
	}

	if (!named) {
		return null;
	}

	return (
		<g fontSize="10" fontWeight="700" textAnchor="middle">
			<rect
				x={labelX - 38}
				y={labelY - 11}
				width="76"
				height={role ? 29 : 16}
				rx="6"
				fill="white"
				opacity="0.92"
			/>
			<text x={labelX} y={labelY} fill={PALETTE.navy}>
				{name}
			</text>
			{role && (
				<text
					x={labelX}
					y={labelY + 12}
					fill={role === "give-way" ? "#b46a00" : "#0b7a43"}
				>
					{role === "give-way" ? t("giveWay") : t("standOn")}
				</text>
			)}
		</g>
	);
}
