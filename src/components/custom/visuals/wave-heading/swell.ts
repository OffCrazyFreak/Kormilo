import { boat, noise, ocean } from "../shared/stage/harbour";
import { type Point, rad, range, type Scene } from "../shared/stage/scene";

export function swell(s: Scene, heading: number, wave: string) {
	const yaw = s.orbit;
	s.camera(yaw, 32, 69, 267);
	ocean(s, 84);
	function height(x: number, z: number) {
		const phase = z * 1.17 - s.time * 2.15 + 0.18 * Math.sin(x * 1.2);
		return (
			0.41 * Math.sin(phase) +
			0.068 * Math.sin(phase * 2) +
			0.048 * Math.sin(x * 2 + z + s.time)
		);
	}
	function crest(z: number): [number, number][] {
		return range(81).map((i) => {
			const x = i * 0.28 - 11;
			const [u, v] = s.project([x, height(x, z), z]);
			return [u, v];
		});
	}
	function water(z: number) {
		const band = crest(z);
		const light = Math.cos(z * 1.17 - s.time * 2.15);
		const fill = `hsl(${192 + 7 * light} 72% ${31 - light * 10}%)`;
		s.path([...band, [1200, 900], [-400, 900]], fill);
		if (Math.abs(light) < 0.19 && height(0, z) > 0)
			s.path(band, "#c6fff7ac", 3);
		band.forEach((p, i) => {
			const q = band[i + 1];
			if (q && noise(i + z * 13) > 0.89) s.path([p, q], "#dbffff50", 1.4);
		});
	}
	s.c.save();
	s.c.beginPath();
	s.c.rect(0, 84, 800, 366);
	s.c.clip();
	for (let i = -70; i <= 65; i++) water(i * 0.115);
	const a = heading * rad;
	function at(x: number, z: number) {
		return height(
			x * Math.cos(a) - z * Math.sin(a),
			z * Math.cos(a) + x * Math.sin(a),
		);
	}
	const pitch = (at(0, 1.55) - at(0, -1.55)) / 3.1,
		roll = (at(0.82, 0) - at(-0.82, 0)) / 1.64;
	const [x0, y0] = s.project([0, at(0, 0) * 0.62, 0]);
	s.c.save();
	s.c.translate(x0, y0);
	const turn = a + yaw * rad;
	s.c.rotate(Math.atan2(Math.sin(turn), Math.cos(turn) * 0.53));
	const shadow = s.c.createRadialGradient(0, 0, 10, 0, 0, 130);
	shadow.addColorStop(0, "#031e36dc");
	shadow.addColorStop(1, "#072f4700");
	s.c.fillStyle = shadow;
	s.c.beginPath();
	s.c.ellipse(0, 0, 89, 134, 0, 0, Math.PI * 2);
	s.c.fill();
	s.c.restore();
	foam(s, heading, pitch, roll, at(0, 0) * 0.62);
	boat(s, [0, at(0, 0) * 0.62, 0], 1, heading, pitch, roll);
	for (let i = 1; i <= 65; i++) {
		const z = i * 0.115;
		if (z > 1 + 1.6 * Math.abs(Math.cos(turn))) water(z);
	}

	s.c.restore();
	const start: Point = [-4.4, 0.15, -3.3];
	s.line(start, [-4.4, 0.15, -1.6], "#ffffff", 5, true);
	const [x, y] = s.project(start);
	s.tag(x, y - 25, wave);
}
function foam(
	s: Scene,
	heading: number,
	pitch: number,
	roll: number,
	level: number,
) {
	const a = heading * rad;
	for (const side of [-1, 1]) {
		for (const i of range(70)) {
			const z = noise(i) * 4.7 - 2.1;
			const x =
				side *
				(0.98 + 0.15 * Math.sin(i + s.time * 2) + Math.min(0, z + 1) * 0.31);
			const [u, v] = s.project([
				x * Math.cos(a) - z * Math.sin(a),
				level + z * pitch + x * roll,
				x * Math.sin(a) + z * Math.cos(a),
			]);
			s.c.fillStyle = "#dafffa72";
			s.c.fillRect(u, v, noise(i + 9) * 9, 1.8);
		}
	}
}
