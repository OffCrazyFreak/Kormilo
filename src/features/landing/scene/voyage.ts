import { frameCadence } from "@/lib/animation/frame-cadence";
import type { VisualMode } from "@/lib/animation/visual-mode";
import type { illustrate } from "./illustration";
import type { mount } from "./renderer";
import { shade } from "./shade";

function stopsFor(page: HTMLElement, height: number) {
	function at(id: string, fraction = 0.5) {
		const section = page.querySelector<HTMLElement>(`#${id}`);
		if (!section) throw new Error(`Missing landing section ${id}`);
		return section.offsetTop + section.offsetHeight * fraction - height * 0.5;
	}
	const stops = [
		0,
		at("intro"),
		at("categories"),
		at("route"),
		at("route", 0.87),
		at("areas"),
		at("lessons", 0.2),
		at("lessons", 0.73),
		at("ready", 0.12),
		at("ready"),
		at("price"),
		at("phone"),
		at("quote"),
		at("faq"),
		at("end", 0.12),
		page.clientHeight - height,
	];
	let limit = page.clientHeight - height;
	return stops
		.reverse()
		.map((stop) => {
			limit = Math.min(stop, limit);
			const y = limit;
			limit -= 100;
			return y;
		})
		.reverse();
}
function progressAt(stops: number[], y: number) {
	let start = 0;
	for (const [i, end] of stops.entries()) {
		if (i && y <= end) return i - 1 + Math.max(0, (y - start) / (end - start));
		start = end;
	}
	return stops.length - 1;
}
function required<T extends HTMLElement>(page: HTMLElement, selector: string) {
	const node = page.querySelector<T>(selector);
	if (!node) throw new Error(`Missing ${selector}`);
	return node;
}
export function startVoyage(page: HTMLElement, mode: VisualMode) {
	const view = required(page, ".seascape");
	const mask = required<HTMLCanvasElement>(page, ".shade");
	const sea = required<HTMLCanvasElement>(view, "canvas");
	const grid = required(view, ".chart-grid");
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");
	let context: WebGL2RenderingContext | null = null;
	let scene: ReturnType<typeof mount> | undefined;
	let drawing: ReturnType<typeof illustrate>;
	const cadence = frameCadence();
	let attempted = false;
	let requested = false;
	let lastOverlay = -1;
	let displayed: number | undefined;
	let previousFrame = 0;
	let viewportHeight = 0;
	let lastStill = -1;
	let active = true,
		frame = 0,
		last = 0,
		time = 1,
		stops: number[] = [],
		current = -1;
	function releaseScene(releaseContext: boolean) {
		scene?.dispose();
		if (releaseContext && context && !context.isContextLost())
			context.getExtension("WEBGL_lose_context")?.loseContext();
		context = null;
		scene = undefined;
	}
	function fallback() {
		if (!active || attempted) return;
		attempted = true;
		releaseScene(true);
		import("./illustration")
			.then(({ illustrate }) => {
				if (!active) return;
				drawing = illustrate(view, switchToStills);
				request();
			})
			.catch(() => {
				/* The static frames also work without Canvas 2D. */
			});
		page.removeAttribute("data-live");
		request();
	}
	function followScroll(target: number, now: number) {
		const gap = target - (displayed ?? target);
		const delta = now - previousFrame;
		const elapsed = previousFrame ? Math.max(0, delta) : 16;
		previousFrame = 0;
		if (reduced.matches || Math.abs(gap) > viewportHeight * 0.75) return target;

		// Start a new step with a short interval even after the 2D canvas has been idle.
		const remaining = gap * Math.exp(-elapsed / 46);
		if (Math.abs(remaining) < 0.75) return target;
		previousFrame = now;
		return target - remaining;
	}
	function voyagePoint(target: number, now: number) {
		if (!scene && !drawing) {
			previousFrame = 0;
			displayed = target;
		} else displayed = followScroll(target, now);
		const progress = progressAt(stops, displayed);
		return reduced.matches ? Math.round(progress) : progress;
	}
	function paint(now: number) {
		frame = 0;
		requested = false;
		if (document.hidden || !stops.length) return;
		const offset = page.getBoundingClientRect().top;
		const point = voyagePoint(-offset, now);
		if (scene) {
			if (
				reduced.matches &&
				point === lastStill &&
				offset <= -view.clientHeight
			)
				return;
			lastStill = reduced.matches && offset <= -view.clientHeight ? point : -1;
			animate(scene, now, point, offset);
		} else if (drawing) {
			try {
				drawing.draw(point, reduced.matches);
			} catch {
				switchToStills();
			}
		} else showStill(point);
		if (previousFrame) request();
	}
	function switchToStills() {
		drawing?.dispose();
		drawing = undefined;
		current = -1;
		request();
	}
	function showStill(point: number) {
		const index = Math.round(point / 3);
		if (index !== current)
			view.style.backgroundImage =
				index === 0 ? "" : `url(/riva/${index}.webp)`;
		current = index;
	}
	function updateGrid(point: number) {
		const overlay = Math.max(
			0,
			Math.min(1, (point - 1.05) / 1.16, (4.36 - point) / 0.92),
		);
		if (overlay !== lastOverlay) {
			grid.style.opacity = String(overlay * overlay * (3 - 2 * overlay) * 0.6);
			lastOverlay = overlay;
		}
	}
	function animate(
		model: ReturnType<typeof mount>,
		now: number,
		point: number,
		offset: number,
	) {
		updateGrid(point);
		time += Math.min(0.055, (now - last) / 1000);
		last = now;
		try {
			if (!model.draw(point, reduced.matches ? 1 : time, offset)) return;
			if (reduced.matches) cadence.reset();
			else if (cadence.tooSlow(now)) return fallback();
			if (page.dataset.live === undefined) page.dataset.live = "";
		} catch {
			fallback();
			return;
		}
		if (!reduced.matches) frame = requestAnimationFrame(idle);
	}
	function idle(now: number) {
		if (!requested && now - last < 32) frame = requestAnimationFrame(idle);
		else paint(now);
	}
	function request() {
		if (!active) return;
		requested = true;
		if (!frame) frame = requestAnimationFrame(paint);
	}
	function resetMotion() {
		displayed = undefined;
		previousFrame = 0;
		cadence.reset();
		request();
	}
	function measure() {
		viewportHeight = view.clientHeight;
		lastStill = -1;
		stops = stopsFor(page, viewportHeight);
		shade(page, mask);
		resetMotion();
	}
	const footer = document.querySelector<HTMLElement>("footer[data-riva]");
	const footerSize = new ResizeObserver(() => {
		if (!footer) return;
		const height = `${footer.offsetHeight}px`;
		page.style.setProperty("--foot", height);
		footer.style.setProperty("--foot", height);
	});
	if (footer) footerSize.observe(footer);
	const heroObserver = new IntersectionObserver(([entry]) => {
		page.toggleAttribute("data-departed", !entry?.isIntersecting);
	});
	heroObserver.observe(required(page, "#hero"));
	const observer = new ResizeObserver(measure);
	observer.observe(page);
	observer.observe(view);
	for (const section of page.querySelectorAll("section"))
		observer.observe(section);
	window.addEventListener("scroll", request, { passive: true });
	document.addEventListener("visibilitychange", resetMotion);
	reduced.addEventListener("change", resetMotion);
	sea.addEventListener("webglcontextlost", fallback);
	async function loadScene() {
		context = sea.getContext("webgl2", { antialias: true, alpha: false });
		if (!context) return fallback();
		const wordmark = page.querySelector<HTMLImageElement>(".riva-wordmark");
		if (!wordmark) return fallback();
		const [{ mount }] = await Promise.all([
			import("./renderer"),
			wordmark.decode(),
		]);
		if (!active || attempted) return;
		if (context.isContextLost()) return fallback();
		scene = mount(sea, context, wordmark);
		request();
	}
	if (mode === "2D") fallback();
	else loadScene().catch(fallback);
	return function cleanup() {
		active = false;
		cadence.dispose();
		cancelAnimationFrame(frame);
		heroObserver.disconnect();
		footerSize.disconnect();
		footer?.style.removeProperty("--foot");
		observer.disconnect();
		window.removeEventListener("scroll", request);
		document.removeEventListener("visibilitychange", resetMotion);
		reduced.removeEventListener("change", resetMotion);
		sea.removeEventListener("webglcontextlost", fallback);
		// A remounted effect can reuse a connected canvas, while a mode change replaces it.
		releaseScene(!sea.isConnected);
		drawing?.dispose();
	};
}
