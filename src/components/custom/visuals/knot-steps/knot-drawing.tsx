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
	a: { y: number; x: number; z: number };
	b: { y: number; x: number; z: number };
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
	const dx = b.x - a.x,
		dz = b.z - a.z,
		h = Math.hypot(dx, dz),
		r = width / 2;
	c.save();
	c.translate(a.x, a.z);
	c.rotate(Math.atan2(dz, dx));
	const gradient = c.createLinearGradient(0, -r, 0, r);
	const colors = palette(i, tip);
	colors.forEach((color, k) => {
		gradient.addColorStop(k / 2, color);
	});
	c.fillStyle = "#041d29";
	c.fillRect(-h * 0.42, -r - 0.036, h * 1.84, width + 0.092);
	c.fillStyle = gradient;
	c.fillRect(-h * 0.42, -r, h * 1.84, width);
	if (j % 4 === 0 && tip > 10) {
		c.beginPath();
		c.moveTo(-0.067, -r);
		c.lineTo(0.079, r);
		c.strokeStyle = "#04142156";
		c.lineWidth = 0.024;
		c.stroke();
	}
	c.restore();
}
function palette(i: number, tip: number) {
	if (tip === 9 || tip === 10) return ["#b0c7d7", "#ffffff", "#b0c7d7"];
	if (tip < 9)
		return i
			? ["#0c609e", "#1ccffe", "#0088c5"]
			: ["#bf3411", "#ff9045", "#df4213"];
	return i
		? ["#155575", "#81e1ff", "#238bbb"]
		: ["#935019", "#ffe4a3", "#c77c31"];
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
	const steel = c.createLinearGradient(0, -0.84, 0, 0.84);
	steel.addColorStop(0, "#456171");
	steel.addColorStop(0.33, "#cbdfeb");
	steel.addColorStop(0.78, "#688894");
	steel.addColorStop(1, "#314856");
	c.strokeStyle = paths[knot].rail ? steel : "#94aebd";
	c.stroke();
	c.lineWidth = 0.08;
	c.strokeStyle = "#d1eaf2";
	c.stroke();
}
function drawing(knot: KnotId) {
	const def = paths[knot];
	const strands = [def.base, ...(def.second ? [def.second] : [])].map(
		(start, i) => {
			const { path, total, progress, tighten } = strandPath(knot, i, start);
			const points = path.getSpacedPoints(Math.ceil(total * 22));
			return {
				points,
				progress,
				update(value: number) {
					if (!tighten(value)) return false;
					points.forEach((point, i) => {
						path.getPointAt(i / (points.length - 1), point);
					});
					return true;
				},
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
	function reshape(value: number) {
		let changed = false;
		for (const strand of strands) if (strand.update(value)) changed = true;
		if (changed) {
			for (const piece of pieces) piece.y = (piece.a.y + piece.b.y) / 2;
			pieces.sort((a, b) => a.y - b.y);
		}
	}
	return function paint(c: CanvasRenderingContext2D, value: number) {
		reshape(value);
		const scale = knot === "osmica" ? 104 : 95;
		c.setTransform(scale, 0, 0, scale, 540, 495);
		const bg = c.createRadialGradient(0, 0, 0, 0, 0, 7);
		bg.addColorStop(0, "#1b4754");
		bg.addColorStop(1, "#041b28");
		c.fillStyle = bg;
		c.fillRect(-6, -6, 12, 12);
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
		if (c) paint(c, value ?? paths[knot].moves.length + 1);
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
