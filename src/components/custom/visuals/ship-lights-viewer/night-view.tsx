import { useTranslations } from "use-intl";
import Lamp from "@/components/custom/visuals/shared/light/lamp";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import type { TowLength } from "@/components/custom/visuals/ship-lights-viewer/tow-length";
import {
	isVisibleFrom,
	type LightKind,
	screenX,
	type VesselId,
	vesselLights,
} from "@/components/custom/visuals/ship-lights-viewer/vessel-lights";
import Horizon from "../shared/light/horizon";
import { LAMP_COLORS } from "../shared/light/light-colors";
import NightHull from "./night-hull";

interface INightViewProps {
	vessel: VesselId;
	bearing: number;
	/** Length of the tow when the vessel is the tug. */
	tow?: TowLength;
	/** Leaves out a tug's masthead and towing lights, which towing questions ask about (count, colour, position). */
	hideTowSignals?: boolean;
	/** Hides the hull outline so a quiz shows only what you would see at night. */
	lightsOnly?: boolean;
	elevation?: number;
	label: string;
}

const WIDTH = 320;
const HEIGHT = 200;
const WATERLINE = 150;
const HALF_LENGTH = 120;
const MAST_HEIGHT = 120;
const TOW_SIGNALS = new Set<LightKind>(["masthead", "towing"]);

/** What an observer sees at night from the chosen side: only the lights whose sectors face them. */
export default function NightView({
	vessel,
	bearing,
	tow,
	hideTowSignals = false,
	lightsOnly = false,
	label,
	elevation = 0,
}: INightViewProps) {
	const t = useTranslations("visuals.ship-lights-viewer.nightView");
	const pitch = (elevation * Math.PI) / 180;
	const az = (bearing * Math.PI) / 180;
	const visible = vesselLights(vessel, tow).filter(
		(light) =>
			isVisibleFrom(light, bearing) &&
			!(hideTowSignals && vessel === "towing" && TOW_SIGNALS.has(light.kind)),
	);

	return (
		<Stage
			model={{ id: "ship-lights-viewer", kind: vessel }}
			frame={{ value: bearing, lightSet: visible, elevation }}
			label={label}
			disabled={lightsOnly || hideTowSignals}
		>
			<svg
				viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
				className="block w-full"
				role="img"
				aria-label={label}
			>
				{lightsOnly ? (
					<rect width="320" height="200" fill="#04142e" />
				) : (
					<Horizon />
				)}
				<g
					transform={`translate(160 ${150 - 53 * Math.sin(pitch)}) scale(${1 - 0.19 * Math.sin(pitch)}) translate(-160 -150)`}
				>
					{!lightsOnly && (
						<NightHull
							vessel={vessel}
							tow={tow}
							bearing={bearing}
							elevation={elevation}
						/>
					)}
					{visible.map((light) => {
						const mount =
							lightsOnly || !light.across
								? light
								: { ...light, across: Math.sign(light.across) * 0.19 };
						const x = WIDTH / 2 + screenX(mount, bearing) * HALF_LENGTH;
						const depth =
							mount.across * Math.sin(az) + light.along * Math.cos(az);
						const y =
							WATERLINE -
							light.height * MAST_HEIGHT * Math.cos(pitch) +
							depth * HALF_LENGTH * Math.sin(pitch);

						return (
							<g
								key={`${light.kind}-${light.color}-${light.height}-${light.along}`}
							>
								{!lightsOnly && (
									<path
										transform={`translate(${x} ${176 + 28 * Math.sin(pitch)})`}
										stroke={LAMP_COLORS[light.color]}
										opacity=".56"
										d="M-5 0h8m-4 4h6m-13 3h12m-5 4h6m-4 5h6"
										strokeWidth="1.4"
									/>
								)}
								<Lamp cx={x} cy={y} r={4.5} color={light.color} lit />
							</g>
						);
					})}
				</g>
				{visible.length === 0 && (
					<text
						x={WIDTH / 2}
						y={HEIGHT / 2}
						textAnchor="middle"
						fill="#eaf3ff"
						fontSize="12"
					>
						{t("noLights")}
					</text>
				)}
			</svg>
		</Stage>
	);
}
