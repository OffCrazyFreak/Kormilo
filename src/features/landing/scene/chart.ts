import { brushes } from "@/components/custom/visuals/wave-heading/hull";

const { sin, cos, PI } = Math;
function east(y: number) {
	return 0.13 * sin(y * 3) + 0.05 * cos(y * 5);
}
const islandShapes = new Map<number, Path2D>();

function islandShape(seed: number) {
	const cached = islandShapes.get(seed);
	if (cached) return cached;
	const shape = new Path2D();
	for (let n = 0; n < 96; n++) {
		const a = (n * PI) / 48,
			d =
				1 +
				0.14 * sin(3 * a + seed) +
				0.08 * cos(7 * a) +
				0.038 * sin(17 * a + seed) +
				0.03 * cos(25 * a);
		shape.lineTo(cos(a) * d, sin(a) * d);
	}
	shape.closePath();
	islandShapes.set(seed, shape);
	return shape;
}

function island(
	c: CanvasRenderingContext2D,
	x: number,
	y: number,
	r: number,
	seed: number,
) {
	c.save();
	c.translate(x, y);
	c.rotate(seed);
	c.scale(r, r * 0.62);
	const shape = islandShape(seed);
	for (const [scale, color] of [
		[1.38, "#3da4ab33"],
		[1.23, "#44cbbe4d"],
		[1.12, "#87d6b77a"],
		[1.03, "#fff5ce"],
		[1, "#e8c591"],
		[0.93, "#97a66e"],
		[0.79, "#567d59"],
		[0.58, "#385f51"],
	] as const) {
		c.save();
		c.scale(scale, scale);
		c.fillStyle = color;
		c.fill(shape);
		c.restore();
	}
	c.lineWidth = 1 / r;
	c.strokeStyle = "#fff6c893";
	c.setLineDash([0.04, 0.04]);
	c.scale(1.48, 1.48);
	c.stroke(shape);
	c.restore();
}
function launch(c: CanvasRenderingContext2D) {
	const { path, grad, disk } = brushes(c);
	path(
		"M0 -73 Q26 -54 22 58 Q0 64 -22 58 Q-26 -54 0 -73",
		"#ffedcd",
		"#082837",
		2,
	);
	path("M0 -64 Q18 -46 18 51H-18Q-18 -46 0 -64", "#ba7042", "#fcda9a", 2);
	path("M-15 33V-20Q0 -46 15 -20V33Z", "#fef6da");
	path("M-13 18V-14Q0 -26 13 -14V18Z", "#173645");
	path("M-10 15V-9H10V15Z", grad(-9, 15, "#fffae5", "#dbcaa8"));
	path("M-13 40H13V49H-13Z", "#fbdfb0");
	disk(0, -46, 3, "#ffe1a1");
	disk(0, 5, 4, "#927349");
}
export function chart(
	c: CanvasRenderingContext2D,
	w: number,
	h: number,
	p: number,
) {
	const unit = Math.min(w * 1.35, h),
		distance = p * 0.72,
		offset = east(distance);
	const x =
		w * (0.5 + 0.24 * Math.exp(-((p - 3.1) ** 2))) + unit * offset * 0.34;
	const y = h * 0.48;
	const { grad, path } = brushes(c);
	c.fillStyle = grad(0, h, "#156372", "#087f89", "#063854");
	c.fillRect(0, 0, w, h);
	c.save();
	c.translate(x, y);
	for (let row = -2; row <= 2; row++) {
		const i = Math.floor(distance) + row;
		for (const sign of [-1, 1])
			island(
				c,
				(sign * (0.48 + 0.08 * sin(i * 4 + sign)) - offset) * unit,
				(distance - i - sign * 0.17) * unit,
				unit * (0.18 + 0.055 * cos(i + sign)),
				i * 3 + sign,
			);
	}
	c.strokeStyle = "#ddf9ee36";
	c.lineWidth = 1;
	c.beginPath();
	for (let j = -12; j <= 12; j++) {
		const gx = unit * (j * 0.16 - offset),
			gy = unit * (j * 0.16 + (distance % 0.16));
		c.moveTo(gx, -h);
		c.lineTo(gx, h);
		c.moveTo(-w, gy);
		c.lineTo(w, gy);
	}
	c.stroke();
	c.beginPath();
	for (let j = 0; j <= 96; j++)
		c.lineTo((east(distance - j / 80) - offset) * unit, (j / 80) * unit);
	c.lineWidth = 3;
	c.strokeStyle = "#ffe19f";
	c.setLineDash([2, 10]);
	c.lineCap = "round";
	c.stroke();
	c.setLineDash([]);
	c.rotate(Math.atan((east(distance + 0.01) - offset) * 100));
	const k = (unit / 780) * (1 + Math.min(1.6, (p - 3) ** 2 * 0.38));
	c.scale(k, k);
	path(
		"M-19 22L-51 176L0 87L51 176L19 22Z",
		grad(28, 173, "#fffce798", "#c7ffff00"),
	);
	launch(c);
	c.restore();
	return { x: x - 44 * k, y: y + 72 * k, size: k * 0.59 };
}
