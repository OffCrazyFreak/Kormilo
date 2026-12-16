import { boat, noise, ocean } from "../shared/stage/harbour";
import { type Point, range, type Scene } from "../shared/stage/scene";
export function mooring(
	s: Scene,
	reach: number,
	depth: number,
	down: boolean,
	manoeuvre: string,
	wind: string,
	metres: string,
	chain: string,
) {
	ocean(s, 76);
	const bed = 192 + depth;
	s.gradient(155, bed, "#197f9c", "#082a43");
	s.gradient(bed, 450, "#a18c69", "#4f473d");
	range(170).forEach((i) => {
		s.c.fillStyle = "#f2dfa332";
		s.c.fillRect(
			noise(i) * 800,
			bed + noise(i + 9) * (450 - bed),
			noise(i + 90) * 12,
			3,
		);
	});
	s.camera(0, 0, 1, 155, 0);
	const bow = 165 + reach;
	boat(s, [bow + 78, 0, 0], 26, -90, 0, 0, false, true);
	s.line([41, 101, 0], [200, 101, 0], "#ffffff", 5, true);
	s.tag(130, 26, wind);
	s.line([66, 0, 0], [66, 155 - bed, 0], "#c7ffff", 4, true);
	s.tag(74, (155 + bed) / 2, metres);
	if (manoeuvre) movement(s, down, bow, manoeuvre);
	if (!down) return;
	chainView(s, bed, reach, chain);
}
function movement(s: Scene, down: boolean, bow: number, manoeuvre: string) {
	const dir = down ? 1 : -1;
	s.line(
		[bow + 76 - dir * 67, 88, 0],
		[bow + 76 + dir * 67, 88, 0],
		"#ffce77",
		5,
		true,
	);
	s.tag(bow + 76, 32, manoeuvre);
}
function chainView(s: Scene, bed: number, reach: number, chain: string) {
	const d = 155 - bed + 8;
	let last: Point = [165, d, 0];
	for (const i of range(81)) {
		const u = i / 80;
		const next: Point = [165 + reach * u, d + (12 - d) * u ** 2, 0];
		s.line(last, next, i % 2 ? "#ffc76e" : "#fff0c6", 5);
		last = next;
	}
	s.line([165, d + 27, 0], [165, d - 8, 0], "#172d44", 7);
	s.line([143, d + 7, 0], [165, d - 8, 0], "#172d44", 7);
	s.line([187, d + 7, 0], [165, d - 8, 0], "#172d44", 7);
	s.line([154, d + 19, 0], [176, d + 19, 0], "#172d44", 5);
	if (chain) s.tag(395, bed + 42, chain, "#ffdc86");
}
