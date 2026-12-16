const { cos, sin, atan2 } = Math;
export function surface(x: number, z: number, t: number, amplitude: number) {
	return (
		amplitude *
		(sin(z * 0.68 - t * 1.63) +
			0.32 * sin(x * 1.12 + z * 0.65 - t * 1.24) +
			0.14 * sin(z * 1.36 - t * 3.26))
	);
}
export function hullMotion(yaw: number, t: number, amplitude: number) {
	const dx = cos(yaw),
		dz = sin(yaw);
	function sample(u: number, v: number) {
		return surface(u * dx + v * dz, v * dx - u * dz, t, amplitude);
	}
	const fore = sample(0, -2.95),
		aft = sample(0, 2.95),
		left = sample(-1, 0),
		right = sample(1, 0);
	return {
		sample,
		heave: (sample(0, 0) + 3 * fore + 3 * aft + left + right) / 9 - 0.08,
		pitch: atan2(fore - aft, 5.9),
		roll: atan2(right - left, 2),
	};
}
