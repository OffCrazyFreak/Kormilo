import { ocean, tower } from "../shared/stage/harbour";
import { range, type Scene } from "../shared/stage/scene";

export function headland(s: Scene, lit: boolean, color: string) {
	s.camera(23 + s.orbit, 10, 60, 359, 253);
	ocean(s, 288, true);
	tower(s, 0, 0, 1);

	for (const i of range(3)) {
		const [x, y] = s.project([
			0.62 * Math.sin(i * 2.1),
			1.31 + i * 1.02,
			0.62 * Math.cos(i * 2.1),
		]);
		if (Math.cos(i * 2.1 - ((23 + s.orbit) * Math.PI) / 180) > 0)
			s.c.fillStyle = "#132638";
		else continue;
		s.c.fillRect(x - 4, y - 8, 8, 18);
	}
	if (!lit) return;
	beamPair(s, color);
}
function beamPair(s: Scene, color: string) {
	for (const a of [-1, 1]) {
		const [x, y] = s.project([0, 4.36, 0]);
		const beam = s.c.createLinearGradient(x, y, x + 570 * a, y);
		beam.addColorStop(0, `${color}91`);
		beam.addColorStop(1, `${color}00`);
		s.path(
			[
				[x, y],
				[x + a * 620, y - 86],
				[x + a * 620, y + 170],
			],
			beam,
		);
		s.glow(x, y, 103, color);
		for (const j of range(13)) {
			s.c.fillStyle = `${color}94`;
			s.c.fillRect(
				240 + a * Math.sin(j * 3.4) * j * 4,
				389 + j * 5,
				18 + j * 2,
				2,
			);
		}
	}
}
