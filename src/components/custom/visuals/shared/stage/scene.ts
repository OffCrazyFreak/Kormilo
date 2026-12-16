export type Point = [number, number, number];
type XY = [number, number];
export const rad = Math.PI / 180;
export function range(n: number) {
	return Array.from({ length: n }, (_, i) => i);
}
function tint(color: string, factor: number) {
	const value = Number.parseInt(color.slice(1), 16);
	return (
		"rgb(" +
		[16, 8, 0]
			.map((shift) => Math.round(((value >> shift) & 255) * factor))
			.join(",") +
		")"
	);
}

export class Scene {
	private faces: { d: number; points: XY[]; color: string }[] = [];
	private yaw = 0;
	private pitch = 0;
	scale = 1;
	private cx = 400;
	private cy = 230;
	constructor(
		readonly c: CanvasRenderingContext2D,
		readonly time: number,
		readonly orbit: number,
	) {}
	camera(yaw: number, pitch: number, scale: number, cy = 230, cx = 400) {
		this.yaw = yaw * rad;
		this.pitch = pitch * rad;
		this.scale = scale;
		this.cy = cy;
		this.cx = cx;
	}
	project([x, y, z]: Point): Point {
		const a = this.yaw,
			b = this.pitch,
			d = x * Math.sin(a) + z * Math.cos(a);
		return [
			this.cx + (x * Math.cos(a) - z * Math.sin(a)) * this.scale,
			this.cy + (d * Math.sin(b) - y * Math.cos(b)) * this.scale,
			d * Math.cos(b) + y * Math.sin(b),
		];
	}
	path(points: XY[], color: string | CanvasGradient, width = 0) {
		const c = this.c;
		c.beginPath();
		for (const [x, y] of points) c.lineTo(x, y);
		if (width) {
			c.strokeStyle = color;
			c.lineWidth = width;
			c.stroke();
		} else {
			c.closePath();
			c.fillStyle = color;
			c.fill();
		}
	}
	face(points: Point[], color: string) {
		const p = points.map((v) => this.project(v));
		this.faces.push({
			d: p.reduce((n, v) => n + v[2], 0) / p.length,
			points: p.map(([x, y]) => [x, y]),
			color,
		});
	}
	paint() {
		for (const f of this.faces.sort((a, b) => a.d - b.d)) {
			this.path(f.points, f.color);
			if (f.points[0]) this.path([...f.points, f.points[0]], f.color, 0.65);
		}
		this.faces = [];
	}
	line(a: Point, b: Point, color: string, width = 3, arrow = false) {
		const [x, y] = this.project(a),
			[u, v] = this.project(b);
		this.path(
			[
				[x, y],
				[u, v],
			],
			color,
			width,
		);
		if (!arrow) return;
		const angle = Math.atan2(v - y, u - x);
		const tip: XY[] = [-0.44, 0.44].map((offset) => [
			u - 17 * Math.cos(angle + offset),
			v - 17 * Math.sin(angle + offset),
		]);
		this.path([[u, v], ...tip], color);
	}
	loft(bottom: Point[], top: Point[], color: string | string[], cap = true) {
		function shade(i: number) {
			return typeof color === "string"
				? color
				: (color[i % color.length] ?? "#ffffff");
		}
		bottom.forEach((p, i) => {
			const j = (i + 1) % bottom.length,
				q = bottom[j],
				a = top[j],
				b = top[i];
			if (!q || !a || !b) return;
			const angle = Math.atan2(q[2] - p[2], q[0] - p[0]);
			this.face(
				[p, q, a, b],
				tint(shade(i), 0.82 + 0.22 * Math.sin(angle + 0.7)),
			);
		});
		if (cap) this.face(top, shade(0));
	}
	drum(
		[x, y, z]: Point,
		r: number,
		h: number,
		color: string | string[],
		end = r,
		n = 32,
	) {
		function ring(radius: number, level: number): Point[] {
			return range(n).map((i) => [
				x + radius * Math.cos((i * 2 * Math.PI) / n),
				level,
				z + radius * Math.sin((i * 2 * Math.PI) / n),
			]);
		}
		this.loft(ring(r, y), ring(end, y + h), color);
	}
	box([x, y, z]: Point, w: number, h: number, d: number, color: string) {
		function corners(level: number): Point[] {
			return [
				[x - w / 2, level, z - d / 2],
				[x + w / 2, level, z - d / 2],
				[x + w / 2, level, z + d / 2],
				[x - w / 2, level, z + d / 2],
			];
		}
		this.loft(corners(y), corners(y + h), color);
	}
	tag(x: number, y: number, text: string, color = "#ffffff") {
		const c = this.c;
		c.font = "600 24px system-ui";
		c.textAlign = "center";
		c.textBaseline = "middle";
		const width = Math.min(740, c.measureText(text).width + 26);
		const center = Math.max(width / 2 + 6, Math.min(794 - width / 2, x));
		c.fillStyle = "#041d30e6";
		c.beginPath();
		c.roundRect(center - width / 2, y - 20, width, 40, 12);
		c.fill();
		c.fillStyle = color;
		c.fillText(text, center, y, width - 16);
	}
	glow(x: number, y: number, r: number, color: string) {
		const c = this.c,
			g = c.createRadialGradient(x, y, 0, x, y, r);
		g.addColorStop(0, color);
		g.addColorStop(0.24, `${color}80`);
		g.addColorStop(1, `${color}00`);
		c.fillStyle = g;
		c.fillRect(x - r, y - r, 2 * r, 2 * r);
		c.fillStyle = color;
		c.beginPath();
		c.arc(x, y, r * 0.15, 0, Math.PI * 2);
		c.fill();
	}
	gradient(y: number, end: number, ...colors: string[]) {
		const g = this.c.createLinearGradient(0, y, 0, end);
		for (const [i, v] of colors.entries())
			g.addColorStop(i / (colors.length - 1), v);
		this.c.fillStyle = g;
		this.c.fillRect(0, y, 800, end - y);
	}
}
