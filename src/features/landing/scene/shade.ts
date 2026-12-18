interface IZone {
	left: number;
	right: number;
	top: number;
	bottom: number;
	depth: number;
	radius: number;
}
function opacity(zones: IZone[], x: number, y: number) {
	let alpha = 0.035;
	for (const zone of zones) {
		const dx = Math.max(0, zone.left - x, x - zone.right);
		const dy = Math.max(0, zone.top - y, y - zone.bottom);
		const t = Math.min(1, Math.hypot(dx, dy) / zone.radius);
		alpha = Math.max(alpha, zone.depth * (1 - t * t * (3 - 2 * t)));
	}
	return alpha;
}

// One low-resolution mask follows the actual text bounds, including expanded answers.
export function shade(page: HTMLElement, canvas: HTMLCanvasElement) {
	const unit = 9;
	const w = Math.ceil(page.clientWidth / unit),
		h = Math.ceil(page.clientHeight / unit);
	if (!w || !h) return;

	const origin = page.getBoundingClientRect();
	const radius = Math.min(235, page.clientWidth * 0.21) * 1.65;
	const zones: IZone[] = [];
	function add(selector: string, depth: number, spread = 1) {
		for (const el of page.querySelectorAll(selector)) {
			const r = el.getBoundingClientRect();
			if (!r.width || !r.height) continue;
			zones.push({
				left: r.left - origin.left,
				right: r.right - origin.left,
				top: r.top - origin.top,
				bottom: r.bottom - origin.top,
				depth,
				radius: radius * spread,
			});
		}
	}
	add("#hero>div", 0.68, 0.8);
	add(".shortcuts", 0.74, 0.74);
	add("#intro,#areas,#phone,#price,#faq", 0.93);
	add(".paths", 0.91, 1.12);
	add("#route ol", 0.76, 0.83);
	add(
		"#categories h2,.pair article,#route h2,#lessons h2,#ready>div,#quote h2,#quote small,#end h2,#end p",
		0.78,
	);
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	canvas.width = w;
	canvas.height = h;
	const image = ctx.createImageData(w, h);
	for (let row = 0; row < h; row++) {
		const y = row * unit;
		const active = zones.filter(
			(zone) => y > zone.top - zone.radius && y < zone.bottom + zone.radius,
		);
		for (let col = 0; col < w; col++) {
			const i = 4 * (row * w + col);
			image.data[i] = 2;
			image.data[i + 1] = 26;
			image.data[i + 2] = 44;
			image.data[i + 3] = 255 * opacity(active, col * unit, y);
		}
	}
	ctx.putImageData(image, 0, 0);
}
