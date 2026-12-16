import { brushes, paintHull } from "./hull";
import { hullMotion } from "./motion";

interface ICrossSection {
	w: number;
	h: number;
	t: number;
	heading: number;
	waveHeight: number;
	side: string;
	aft: string;
	small: boolean;
	force?: number;
}
export function crossSection(
	c: CanvasRenderingContext2D,
	{ w, h, t, heading, waveHeight, side, aft, small, force = 0 }: ICrossSection,
) {
	const {
		sample: water,
		heave: y,
		pitch: p,
		roll: q,
	} = hullMotion((heading * Math.PI) / 180, t, waveHeight / 2);
	const { sin, cos } = Math;
	const { grad, disk, path } = brushes(c);
	const horizon = h * 0.49;
	c.fillStyle = grad(0, horizon, "#5499b0", "#ffbd88", "#ffe495");
	c.fillRect(0, 0, w, h);
	const sx = w * 0.435,
		sy = h * 0.33;
	const glow = c.createRadialGradient(sx, sy, 0, sx, sy, h * 0.42);
	glow.addColorStop(0, "#fff6b8");
	glow.addColorStop(1, "#ffb25100");
	c.fillStyle = glow;
	c.fillRect(0, 0, w, h);
	disk(sx, sy, h * 0.067, "#fff9d6");
	for (let j = 0; j < 3; j++) {
		let d = `M0 ${h}`;
		for (let x = 0; x <= w + 3; x += 3) {
			const v = x / w;
			d +=
				"L" +
				x +
				" " +
				(horizon -
					h *
						(0.09 -
							j * 0.028 +
							0.04 * sin(v * 13 + j) +
							0.024 * cos(26 * v - j) +
							0.006 * sin(v * 95) +
							0.002 * cos(v * 305)));
		}
		path(`${d}V${h}Z`, ["#c79b78", "#998b79", "#55797b"][j] ?? null);
	}
	c.fillStyle = grad(horizon, h, "#4e9b9f", "#067287", "#003954");
	c.fillRect(0, horizon, w, h);
	for (let i = 0; i < 100; i++) {
		const x = (i * 67.7) % w,
			z = horizon + ((i * 29.31) % (h * 0.24));
		c.fillStyle = Math.abs(x - sx) < w * 0.085 ? "#ffde9980" : "#b7fff738";
		c.fillRect(x + 6 * sin(i + t), z, 4 + (i % 24), 1);
	}
	if (force > 3) {
		c.fillStyle = `rgba(32,55,72,${(force - 3) / 12})`;
		c.fillRect(0, 0, w, horizon);
	}
	if (force > 6) {
		c.strokeStyle = "#f1ffff55";
		c.lineWidth = 1;
		c.beginPath();
		for (let i = 0; i < force * 9; i++) {
			const x = w * ((i * 0.618 + t * 0.26) % 1),
				z = horizon * ((i * 0.47 + t * 1.6) % 1);
			c.moveTo(x, z);
			c.lineTo(x + force, z + 5);
		}
		c.stroke();
	}
	const cut = w * 0.606,
		scale = Math.min(w / 636, h / 367);
	function panel(left: number, right: number, stern: boolean) {
		c.save();
		c.beginPath();
		c.rect(left, 0, right - left, h);
		c.clip();
		const mid = (left + right) / 2,
			base = h * 0.665,
			unit = scale * 49;
		function line(x: number) {
			const k = (x - mid) / unit;
			return base - unit * (stern ? water(k, 0) : water(0, k));
		}
		function surf(
			offset: number,
			col: string | CanvasGradient,
			weight?: number,
		) {
			c.beginPath();
			for (let x = left; x < right + 3; x += 2) c.lineTo(x, line(x) + offset);
			if (weight) {
				c.lineWidth = weight;
				c.strokeStyle = col;
				c.stroke();
			} else {
				c.lineTo(right, h);
				c.lineTo(left, h);
				c.fillStyle = col;
				c.fill();
			}
		}
		surf(0, grad(base - 50, h, "#45c5c6", "#08768a", "#002f49"));
		c.save();
		c.translate(mid, base - y * unit);
		c.scale(scale, scale);
		c.rotate(stern ? -q : p);
		paintHull(c, stern, small);
		c.restore();
		surf(0, grad(base - 36, h, "#80f6e86b", "#006883bd", "#002439"));
		surf(0, "#d7ffec", 2);
		surf(5, "#cfffff80", 1);
		if (force >= 3) {
			c.fillStyle = "#e5ffffce";
			for (let i = 0; i < force * 14; i++) {
				const x = left + (right - left) * ((i * 0.618 + t * 0.1) % 1);
				if (line(x) > base) continue;
				c.fillRect(
					x,
					line(x) + Math.sin(i * 9 + t * 2) * force * 0.65,
					2 + (i % 6),
					1 + (i % 2),
				);
			}
		}
		c.setLineDash([5, 6]);
		c.strokeStyle = "#ffffffa3";
		c.lineWidth = 1;
		c.beginPath();
		c.moveTo(left, base);
		c.lineTo(right, base);
		c.stroke();
		c.setLineDash([]);
		c.fillStyle = "#f9ffff";
		c.font = "600 13px system-ui";
		c.textAlign = "center";
		c.fillText(stern ? aft : side, mid, h - 15);
		c.restore();
	}
	panel(0, cut, false);
	panel(cut, w, true);
	c.fillStyle = "#fcffff66";
	c.fillRect(cut, 0, 1, h);
	return { pitch: (p * 180) / Math.PI, roll: (q * 180) / Math.PI };
}
