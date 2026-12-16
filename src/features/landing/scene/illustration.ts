import { brushes } from "@/components/custom/visuals/wave-heading/hull";
import { chart } from "./chart";
import { profile } from "./profile";

function duck(c: CanvasRenderingContext2D, x: number, y: number, size: number) {
	const { path, disk } = brushes(c);
	c.save();
	c.translate(x, y);
	c.scale(size, size);
	path("M-10 0Q-6 3 2 0L6 3Q4 7 -5 5Z", "#f1b421");
	disk(3, 0, 4, "#ffd341");
	disk(5, -1, 0.8, "#0a1c29");
	path("M6 0L10 1L6 2Z", "#ef7920");
	path("M-1 -3Q2 -9 7 -4L6 -3L0 -2Z", "#fff8e9", "#173348", 0.7);
	c.restore();
}
export function illustrate(view: HTMLElement, onLoss: () => void) {
	const canvas = document.createElement("canvas");
	const context = canvas.getContext("2d", { alpha: false });
	if (!context) return;
	canvas.className = "illustration";
	canvas.style.opacity = "0";
	canvas.addEventListener("contextlost", onLoss);
	view.append(canvas);
	view.style.backgroundImage = "";
	let previous = -1;
	let wasReduced = false;
	function draw(point: number, reduced: boolean) {
		const w = view.clientWidth,
			h = view.clientHeight;
		if (!w || !h || !context) return;
		if (canvas.width !== w || canvas.height !== h) {
			canvas.width = w;
			canvas.height = h;
		} else if (point === previous && reduced === wasReduced) return;
		wasReduced = reduced;
		previous = point;
		canvas.style.opacity = String(
			Math.max(0, Math.min(1, (point - 0.1) / 0.9)),
		);
		if (point <= 0.1) return;
		const location =
			point < 5 ? chart(context, w, h, point) : profile(context, w, h, point);
		duck(context, location.x, location.y, location.size);
		const dusk = 1 - Math.abs(point - 5) * 2;
		if (!reduced && dusk > 0) {
			context.fillStyle = `rgba(5,53,73,${dusk})`;
			context.fillRect(0, 0, w, h);
		}
	}
	return {
		draw,
		dispose() {
			canvas.removeEventListener("contextlost", onLoss);
			canvas.remove();
		},
	};
}
