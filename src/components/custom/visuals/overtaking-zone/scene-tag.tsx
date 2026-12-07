import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

interface ISceneTagProps {
	x: number;
	y: number;
	text: string;
}

/** White pill label drawn on top of the scene, so it never hides under a shape. */
export default function SceneTag({ x, y, text }: ISceneTagProps) {
	const width = text.length * 7 + 12;

	return (
		<g fontSize="12" fontWeight="700" textAnchor="middle">
			<rect
				x={x - width / 2}
				y={y - 12}
				width={width}
				height="17"
				rx="6"
				fill="white"
				opacity="0.92"
			/>
			<text x={x} y={y + 1} fill={PALETTE.navy}>
				{text}
			</text>
		</g>
	);
}
