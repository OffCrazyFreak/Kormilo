import {
	brushes,
	paintHull,
} from "@/components/custom/visuals/wave-heading/hull";

const { sin, cos, min } = Math;
export function profile(
	c: CanvasRenderingContext2D,
	w: number,
	h: number,
	p: number,
) {
	const { grad, disk, path } = brushes(c);
	const night = min(1, Math.max(0, (p - 7) / 6)),
		horizon = h * 0.46;
	c.fillStyle = grad(0, horizon, "#68b9d1", "#ffd9a1", "#f39a60");
	c.fillRect(0, 0, w, horizon + 1);
	disk(w * 0.78, h * (0.22 + 0.3 * night), min(w, h) * 0.07, "#fff1c8");
	c.fillStyle = grad(horizon, h, "#22899a", "#033e60");
	c.fillRect(0, horizon, w, h);
	c.fillStyle = grad(0, h, "#06142c", "#25375e", "#102340");
	c.globalAlpha = night;
	c.fillRect(0, 0, w, h);
	for (let i = 0; i < 130; i++)
		disk(
			w * (0.5 + 0.49 * sin(17 * i)),
			horizon * (0.5 + 0.49 * cos(33 * i)),
			0.5 + (i % 4) * 0.3,
			"#fff6dd",
		);
	disk(0.2 * w, 0.22 * h, min(w, h) * 0.046, "#fff1ca");
	c.globalAlpha = 1;
	for (let j = 0; j < 3; j++) {
		c.beginPath();
		c.moveTo(0, horizon + 6 * j);
		for (let x = 0; x < w + 5; x += 4) {
			const a = x / h + p * 0.06 * (j + 1) + j;
			c.lineTo(
				x,
				horizon +
					6 * j -
					(h *
						(0.055 +
							0.034 * sin(8 * a) +
							0.018 * cos(19 * a) +
							0.006 * sin(45 * a))) /
						(1 + j * 0.35),
			);
		}
		c.lineTo(w, horizon + 6 * j);
		c.fillStyle = ["#51647b", "#304c63", "#173648"][j] ?? "#173648";
		c.fill();
	}
	c.globalAlpha = 0.4 + night * 0.6;
	for (let j = 0; j < 24; j++)
		disk(
			w * (0.5 + 0.49 * cos(18 * j + p * 0.09)),
			horizon + 7 + sin(j) * 2,
			1.5,
			"#ffd78b",
		);
	c.globalAlpha = 1;
	for (let i = 0; i < 420; i++) {
		const y = (i / 420) ** 1.35,
			x = (0.5 + 0.52 * sin(i * 143.3 + p * 0.23)) * w;
		c.fillStyle =
			Math.abs(x - w * 0.2) < w * 0.085 && night > 0.64
				? "#ffeac859"
				: "#a5e0ee30";
		c.fillRect(x, horizon + 15 + y * h * 0.53, 4 + 31 * y, 1 + y * 1.6);
	}
	const lesson = Math.exp(-((p - 6) ** 2) * 2),
		k = min(w / 420, h / 385) * (1 + 0.09 * sin(p * 1.7)) * (1 - 0.46 * lesson),
		x = w * (0.5 + 0.072 * sin((p - 15) * 1.3)),
		y = h * (0.605 + 0.09 * cos((p - 15) * 1.37) - 0.155 * lesson);
	c.save();
	c.translate(x, y);
	c.scale(-k, k);
	c.rotate(0.022 * sin(p * 8));
	path("M-146 13Q0 24 177 7L197 19Q20 36 -146 13", "#011d3299");
	paintHull(c, false, false);
	if (night > 0.35) {
		c.globalAlpha = night;
		path(
			"M-50 -43L-36 -64H-13V-43ZM-9 -64H17V-43H-9ZM21 -64H47L58 -43H21Z",
			"#f7c275",
		);
		disk(34, -103, 3, "#fffad1");
		c.globalAlpha = 1;
	}
	if (p > 14) {
		c.strokeStyle = "#efcb87";
		c.lineWidth = 1.6;
		c.beginPath();
		c.moveTo(-153, -31);
		c.lineTo(-170, -31 + min(1, (p - 14) * 1.4) * 102);
		c.stroke();
	}
	c.restore();
	return { x: x - 116 * k, y: y + 39 * k, size: Math.min(1.35, k) };
}
