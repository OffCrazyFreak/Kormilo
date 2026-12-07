import {
	ISOBAR_RADII,
	MAP_CENTER,
	type PressureSystem,
	SYSTEM_INFO,
	spiralArrows,
} from "@/components/custom/visuals/pressure-systems/pressure-math";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface IPressureMapProps {
	system: PressureSystem;
	/** Question media: isobars and the centre letter only, with no arrows that show the rotation. */
	hideArrows?: boolean;
}

/** One pressure system seen from above on the northern hemisphere, north up. */
export default function PressureMap({
	system,
	hideArrows = false,
}: IPressureMapProps) {
	const info = SYSTEM_INFO[system];
	const arrows = spiralArrows(system);
	const centreFill = system === "anticiklona" ? PALETTE.sun : PALETTE.navy;
	const letterFill = system === "anticiklona" ? PALETTE.navy : "white";
	const label = hideArrows
		? `Karta tlaka sa sjeverne polutke: središte ${info.letter} s kružnim izobarama`
		: `Karta tlaka sa sjeverne polutke: ${info.name.toLowerCase()} (${info.letter}), strelice vjetra kruže ${info.rotation} i idu ${system === "ciklona" ? "prema središtu" : "od središta"}`;

	return (
		<svg
			viewBox="0 0 320 300"
			className="block w-full rounded-2xl"
			role="img"
			aria-label={label}
		>
			<rect width="320" height="300" fill={PALETTE.light} rx="16" />

			{ISOBAR_RADII.map((radius) => (
				<circle
					key={radius}
					cx={MAP_CENTER.x}
					cy={MAP_CENTER.y}
					r={radius}
					fill="none"
					stroke={PALETTE.seaDeep}
					strokeWidth="1.5"
					strokeDasharray="5 4"
				/>
			))}

			{!hideArrows &&
				arrows.map((arrow) => (
					<g key={arrow.line}>
						<path
							d={arrow.line}
							fill="none"
							stroke={PALETTE.ocean}
							strokeWidth="3"
							strokeLinecap="round"
						/>
						<path d={arrow.head} fill={PALETTE.ocean} />
					</g>
				))}

			<circle
				cx={MAP_CENTER.x}
				cy={MAP_CENTER.y}
				r="26"
				fill={centreFill}
				stroke="white"
				strokeWidth="3"
			/>
			<text
				x={MAP_CENTER.x}
				y={MAP_CENTER.y + 9}
				textAnchor="middle"
				fontSize="26"
				fontWeight="700"
				fill={letterFill}
			>
				{info.letter}
			</text>

			<g transform="translate(286 34)">
				<path d="M0 -16 L6 6 L0 2 L-6 6 Z" fill={PALETTE.navy} />
				<text y="22" textAnchor="middle" fontSize="11" fill={PALETTE.navy}>
					S
				</text>
			</g>

			<text x="14" y="288" fontSize="11" fill={PALETTE.mute}>
				sjeverna polutka
			</text>
		</svg>
	);
}
