import {
	KNOTS,
	type KnotId,
} from "@/components/custom/visuals/knot-steps/knots";
import RopePath from "@/components/custom/visuals/knot-steps/rope-path";
import Viewport from "@/components/custom/visuals/shared/stage/viewport";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import { cord } from "./cord";

interface IKnotDrawingProps {
	knot: KnotId;
	step: number;
	/** Leave out when the text beside the drawing already names it, so a screen reader does not read the name twice. */
	label?: string;
}

/** One step of a knot: the rope stretches in order, the part that moves in this step in orange. */
export default function KnotDrawing({ knot, step, label }: IKnotDrawingProps) {
	const { prop, steps } = KNOTS[knot];
	const current = steps[Math.min(step, steps.length - 1)];

	const ropes = current?.ropes ?? [];
	return (
		<Viewport label={label} orbit={9} draw={(s) => cord(s, prop, ropes)}>
			<svg
				viewBox="0 0 240 200"
				className="block w-full"
				role={label ? "img" : undefined}
				aria-label={label}
				aria-hidden={label ? undefined : true}
			>
				<rect width="240" height="200" rx="16" fill={PALETTE.light} />
				{prop === "rail" && (
					<rect x="0" y="52" width="240" height="26" fill="#8a94a6" />
				)}
				{prop === "ring" && (
					<circle
						cx="120"
						cy="40"
						r="22"
						fill="none"
						stroke="#5b6475"
						strokeWidth="7"
					/>
				)}
				{ropes.map((rope) => (
					<RopePath
						key={`${rope.tone}-${rope.d}`}
						d={rope.d}
						tone={rope.tone}
					/>
				))}
			</svg>
		</Viewport>
	);
}
