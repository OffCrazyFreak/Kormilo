import { chart } from "./chart";
import { profile } from "./profile";

export function illustrate(view: HTMLElement) {
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("2d", { alpha: false });
	if (!context) return;
	canvas.className = "illustration";
	canvas.style.opacity = "0";
	view.append(canvas);
	view.style.backgroundImage = "";
	let previous = -1;
	function draw(point: number) {
		const w = view.clientWidth,
			h = view.clientHeight;
		if (!w || !h || !context) return;
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		} else if (point === previous) return;
		previous = point;
		canvas.style.opacity = String(
			Math.max(0, Math.min(1, (point - 0.1) / 0.9)),
		);
		if (point <= 0.1) return;
		if (point < 5) chart(context, w, h, point);
		else profile(context, w, h, point);
		const dusk = 1 - Math.abs(point - 5) * 2;
		if (dusk > 0) {
			context.fillStyle = `rgba(5,53,73,${dusk})`;
			context.fillRect(0, 0, w, h);
		}
	}
	return {
		draw,
		dispose() {
			canvas.remove();
		},
	};
}
