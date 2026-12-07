import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

export const HALO = {
	paintOrder: "stroke",
	stroke: "white",
	strokeWidth: 3,
	strokeLinejoin: "round",
} as const;

interface IPoint {
	x: number;
	y: number;
}

/** Quay seen from above along the top of the scene, with its edge at `edge`. */
export function Quay({ edge }: { edge: number }) {
	return (
		<g>
			<rect width="340" height={edge} fill={PALETTE.land} />
			<line
				x1="0"
				x2="340"
				y1={edge}
				y2={edge}
				stroke={PALETTE.landEdge}
				strokeWidth="4"
			/>
		</g>
	);
}

export function Bollard({ x, y }: IPoint) {
	return (
		<circle
			cx={x}
			cy={y}
			r="5"
			fill={PALETTE.navy}
			stroke="white"
			strokeWidth="1.5"
		/>
	);
}

interface IRopeProps {
	from: IPoint;
	to: IPoint;
	color: string;
}

export function Rope({ from, to, color }: IRopeProps) {
	return (
		<g>
			<line
				x1={from.x}
				y1={from.y}
				x2={to.x}
				y2={to.y}
				stroke={color}
				strokeWidth="3.5"
				strokeLinecap="round"
			/>
			<circle cx={from.x} cy={from.y} r="3.5" fill={color} stroke="white" />
		</g>
	);
}

interface ISceneLabelProps extends IPoint {
	children: string;
	anchor?: "start" | "middle" | "end";
}

export function SceneLabel({
	x,
	y,
	children,
	anchor = "middle",
}: ISceneLabelProps) {
	return (
		<text
			x={x}
			y={y}
			textAnchor={anchor}
			fontSize="12"
			fontWeight="700"
			fill={PALETTE.navy}
			style={HALO}
		>
			{children}
		</text>
	);
}

interface IHullProps extends IPoint {
	/** Degrees clockwise from up; the bow points this way. */
	heading: number;
	faded?: boolean;
}

/** Boat hull from above, about 96 long and 38 wide, so ropes can be placed on its deck edge. */
export function Hull({ x, y, heading, faded = false }: IHullProps) {
	return (
		<g
			transform={`translate(${x} ${y}) rotate(${heading})`}
			opacity={faded ? 0.4 : 1}
		>
			<path
				d="M0 -48 C15 -33 19 -6 19 36 Q19 46 11 46 H-11 Q-19 46 -19 36 C-19 -6 -15 -33 0 -48 z"
				fill={PALETTE.navy}
				stroke="white"
				strokeWidth="2"
			/>
			<rect x="-10" y="-6" width="20" height="26" rx="6" fill={PALETTE.ocean} />
		</g>
	);
}
