import { useEffect, useMemo, useRef } from "react";
import type { KnotId } from "./knots";
import { paths } from "./paths";
import { strandPath } from "./strand";

interface IKnotDrawingProps {
	knot: KnotId;
	value?: number;
	label?: string;
}

interface IPiece {
	a: { x: number; z: number };
	b: { x: number; z: number };
	i: number;
	j: number;
	y: number;
}
function drawPiece(
	c: CanvasRenderingContext2D,
	{ a, b, i, j }: IPiece,
	width: number,
	tip: number,
) {
	c.beginPath();
	const x = b.x - a.x,
		z = b.z - a.z;
	c.moveTo(a.x - x * 0.42, a.z - z * 0.42);
	c.lineTo(b.x + x * 0.42, b.z + z * 0.42);

	c.lineWidth = width;
	const rim = i ? "#19739a" : "#9d551e";
	const marker = i ? "#008fe2" : "#ff6817";
	c.strokeStyle = tip < 10 ? (tip === 8 ? "#fff" : marker) : rim;
	c.stroke();
	c.lineWidth = width * 0.69;
	c.strokeStyle = tip < 10 ? "#ffffff2e" : i ? "#59c8ed" : "#ffda94";
	c.stroke();
	if (tip >= 10 && j % 4 === 0) {
		const dx = (b.x - a.x) * width * 7,
			dz = (b.z - a.z) * width * 7;
		c.beginPath();
		c.moveTo(a.x - dz - dx * 0.4, a.z + dx - dz * 0.4);
		c.lineTo(a.x + dz + dx * 0.4, a.z - dx + dz * 0.4);
		c.lineWidth = 0.039;
		c.strokeStyle = "#48240850";
		c.stroke();
	}
}
function hardware(c: CanvasRenderingContext2D, knot: KnotId) {
	c.beginPath();
	if (paths[knot].rail) {
		c.moveTo(-6, 0);
		c.lineTo(6, 0);
		c.lineWidth = 1.68;
	} else if (paths[knot].anchor) {
		c.moveTo(0, -6);
		c.lineTo(0, -4.24);
		c.moveTo(1.63, -2.61);
		c.arc(0, -2.61, 1.63, 0, Math.PI * 2);
		c.lineWidth = 0.49;
	} else return;
	c.strokeStyle = "#7596a9dc";
	c.stroke();
	c.lineWidth = 0.08;
	c.strokeStyle = "#d1eaf2";
	c.stroke();
}
function drawing(knot: KnotId) {
	const def = paths[knot];
	const strands = [def.base, ...(def.second ? [def.second] : [])].map(
		(start, i) => {
			const { path, total, progress } = strandPath(knot, i, start);
			const points = path.getSpacedPoints(Math.ceil(total * 22));
			return {
				points,
				progress,
				width: knot === "zastavni" ? (i ? 0.436 : 0.292) : 0.348,
			};
		},
	);
	// Draw the higher strand last at every crossing, including the ring and rail.
	const pieces = strands
		.flatMap(({ points }, i) =>
			points.slice(1).map((b, j) => {
				const a = points[j] ?? b;
				return { a, b, i, j, y: (a.y + b.y) / 2 };
			}),
		)
		.sort((a, b) => a.y - b.y);
	return function paint(c: CanvasRenderingContext2D, value: number) {
		c.setTransform(90, 0, 0, 90, 540, 495);
		c.fillStyle = "#0d293a";
		c.fillRect(-6, -5.5, 12, 11);
		c.lineWidth = 0.012;
		c.strokeStyle = "#265061";
		c.beginPath();
		for (let i = -6; i <= 6; i++) {
			c.moveTo(i, -6);
			c.lineTo(i, 6);
			c.moveTo(-6, i);
			c.lineTo(6, i);
		}
		c.stroke();
		const ends = strands.map(({ progress, points }, i) => {
			const { amount, hi } = progress(value);
			const end = Math.round(amount * (points.length - 1));
			c.setLineDash([0.14, 0.11]);
			c.lineWidth = 0.05;
			c.strokeStyle = i ? "#7feaff" : "#ffc15a";
			c.beginPath();
			for (const p of points.slice(
				end,
				Math.ceil(hi * (points.length - 1)) + 1,
			))
				c.lineTo(p.x, p.z);
			c.stroke();
			c.setLineDash([]);
			return end;
		});
		c.lineCap = "butt";
		let prop = false;
		for (const piece of pieces) {
			const { i, j, y } = piece;
			const end = ends[i] ?? 0;
			if (j >= end) continue;
			if (!prop && y >= (def.anchor ? 1.54 : 1.6)) {
				hardware(c, knot);
				prop = true;
			}
			const width = strands[i]?.width ?? 0.348;
			const tip = i && knot === "zastavni" ? j : end - 1 - j;
			drawPiece(c, piece, width, tip);
		}
		if (!prop) hardware(c, knot);
	};
}
export default function KnotDrawing({ knot, value, label }: IKnotDrawingProps) {
	const ref = useRef<HTMLCanvasElement>(null);
	const paint = useMemo(() => drawing(knot), [knot]);
	useEffect(() => {
		const c = ref.current?.getContext("2d");
		if (c) paint(c, value ?? paths[knot].moves.length);
	}, [paint, value, knot]);
	return (
		<canvas
			ref={ref}
			width={1080}
			height={990}
			className="mx-auto block max-h-[60svh] w-full rounded-xl object-contain"
			role={label ? "img" : undefined}
			aria-label={label}
			aria-hidden={!label}
		/>
	);
}
