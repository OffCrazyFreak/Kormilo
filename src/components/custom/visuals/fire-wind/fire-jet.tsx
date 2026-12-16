import FlameIcon from "@/components/custom/visuals/fire-wind/flame-icon";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";

export type JetAim = "base" | "top";

const TARGETS: Record<JetAim, { x: number; y: number }> = {
	base: { x: 206, y: 160 },
	top: { x: 214, y: 64 },
};

interface IFireJetProps {
	/** Undefined draws the flame and the extinguisher with no jet. */
	aim: JetAim | undefined;
	label: string;
}

/** Side view: a flame on the deck and the jet of an extinguisher aimed at its base or its tip. */
export default function FireJet({ aim, label }: IFireJetProps) {
	const target = aim ? TARGETS[aim] : undefined;
	const color = aim === "top" ? SIGNAL.red : SIGNAL.blue;

	return (
		<Stage model={{ id: "fire-wind", kind: "jet", variant: aim }} label={label}>
			<svg
				viewBox="0 0 340 220"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<rect width="340" height="220" fill={PALETTE.foam} />
				<rect y="176" width="340" height="44" fill={PALETTE.sea} />
				<rect
					y="166"
					width="340"
					height="12"
					fill="white"
					stroke={PALETTE.navy}
					strokeWidth="2"
				/>

				<FlameIcon x={210} y={166} scale={3.2} />

				<rect
					x="22"
					y="104"
					width="26"
					height="62"
					rx="8"
					fill={SIGNAL.red}
					stroke={PALETTE.navy}
					strokeWidth="2"
				/>
				<rect x="29" y="94" width="12" height="12" rx="3" fill={PALETTE.navy} />
				<path
					d="M41 98 C64 86 72 112 96 116"
					fill="none"
					stroke={PALETTE.navy}
					strokeWidth="3"
					strokeLinecap="round"
				/>
				<rect x="94" y="110" width="18" height="9" rx="3" fill={PALETTE.navy} />

				{target && (
					<line
						x1="112"
						y1="114"
						x2={target.x}
						y2={target.y}
						stroke={color}
						strokeWidth="6"
						strokeLinecap="round"
						strokeDasharray="2 10"
					/>
				)}
			</svg>
		</Stage>
	);
}
