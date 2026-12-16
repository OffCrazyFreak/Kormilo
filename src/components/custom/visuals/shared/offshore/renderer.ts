import {
	InstancedMesh,
	Line,
	Mesh,
	OrthographicCamera,
	PerspectiveCamera,
	Scene,
	Sprite,
	Texture,
	Vector3,
	WebGLRenderer,
} from "three";
import { frameCadence } from "@/lib/animation/frame-cadence";
import { throwShaderError } from "@/lib/animation/shader-error";
import { assemble } from "./assemble";
import { cos, D, max, min, sin } from "./parts";
import type { IFrame, IModel } from "./spec";
export function mount(
	node: HTMLDivElement,
	id: IModel["id"],
	small: boolean,
	read: () => { key: string; frame: IFrame; moving: boolean; reset: number },
	failed: () => void,
	clock = { current: 0 },
) {
	const canvas = document.createElement("canvas");
	let key = read().key;
	let model: IModel = JSON.parse(key);
	const chart = id === "chart-triangles";
	const gl = canvas.getContext("webgl2", { antialias: true, alpha: chart });
	if (!gl) throw new Error("WebGL2");
	const renderer = new WebGLRenderer({
		canvas,
		context: gl,
		antialias: true,
		alpha: chart,
	});
	renderer.debug.onShaderError = throwShaderError;
	let scene = new Scene();
	const camera = chart
		? new OrthographicCamera(-170, 170, 170, -170, 0.1, 500)
		: new PerspectiveCamera(39, 1, 0.04, 320);
	const cadence = frameCadence();
	let stopped = false;
	let animation = 0,
		lastReset = 0,
		prev = 0,
		yaw = 0,
		pitch = 0,
		zoom = 1,
		dirty = true,
		last = "",
		pointer: { x: number; y: number } | undefined;
	function fail() {
		if (stopped) return;
		stopped = true;
		cancelAnimationFrame(animation);
		failed();
	}
	function dispose() {
		cadence.dispose();
		stopped = true;
		cancelAnimationFrame(animation);
		canvas.removeEventListener("webglcontextlost", fail);
		canvas.remove();
		releaseScene();
		renderer.dispose();
		renderer.forceContextLoss();
	}
	function releaseScene() {
		scene.traverse((o) => {
			if (o instanceof Mesh || o instanceof Line || o instanceof Sprite) {
				if (o instanceof InstancedMesh) o.dispose();
				o.geometry?.dispose();
				for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
					if ("map" in m && m.map instanceof Texture) m.map.dispose();
					m.dispose();
				}
			}
		});
		scene.environment?.dispose();
	}
	try {
		let view = assemble({ scene, model, small });
		const center = new Vector3(...(view.center ?? [0, 0, 0]));
		const compact = [
			"wave-heading",
			"boat-types",
			"overtaking-zone",
			"fire-wind",
			"battery-wiring",
			"coast-distance",
			"ship-lights-viewer",
			"four-stroke-engine",
			"light-characteristic-reader",
			"iala-buoy-explorer",
			"knot-steps",
			"compass-course-calculator",
			"sound-signal-player",
			"day-shapes",
			"man-overboard",
			"collision-situations",
			"harbour-entry",
			"beaufort-scale",
			"wind-current-arrows",
			"chart-triangles",
		].includes(id);
		let width = 0,
			height = 0;
		function resize() {
			cadence.reset();
			const w = node.clientWidth,
				h = node.clientHeight;
			if (!w || !h) return;
			const ratio = min(devicePixelRatio, 1.8, Math.sqrt(1900000 / (w * h)));
			if (w === width && h === height && renderer.getPixelRatio() === ratio)
				return;
			width = w;
			height = h;
			if (camera instanceof PerspectiveCamera) camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setDrawingBufferSize(w, h, ratio);
			dirty = true;
		}
		const observer = new ResizeObserver(resize);
		function replaceScene(nextKey: string) {
			cadence.reset();
			releaseScene();
			scene = new Scene();
			key = nextKey;
			model = JSON.parse(key);
			const previousFixed = view.fixed;
			view = assemble({ scene, model, small });
			if (previousFixed !== view.fixed) {
				yaw = pitch = 0;
				zoom = 1;
			}
			center.set(...(view.center ?? [0, 0, 0]));
			controls();
			clock.current = 0;
			dirty = true;
		}
		function paint(now: number) {
			if (stopped) return;
			try {
				drawFrame(now);
				if (!stopped) animation = requestAnimationFrame(paint);
			} catch {
				fail();
			}
		}
		function drawFrame(now: number) {
			if (!dirty && now - prev < 33) return;
			const stateNow = read();
			if (key !== stateNow.key) replaceScene(stateNow.key);
			const { frame, moving, reset } = stateNow;
			if (reset !== lastReset) {
				yaw = pitch = 0;
				zoom = 1;
				dirty = true;
				lastReset = reset;
			}
			const state = JSON.stringify(frame);
			const delta = Math.min((now - prev) / 1000, 0.065);
			prev = now;
			if (last === state && !dirty && !moving) return cadence.reset();
			last = state;
			dirty = false;
			const elapsed = clock.current + (moving ? delta : 0);
			view.draw?.(frame, elapsed);
			const a = D * (yaw + view.yaw),
				b = D * max(-5, min(89.95, pitch + (view.elevation?.() ?? view.pitch)));
			const d =
				view.distance *
				zoom *
				max(
					1,
					(compact ? 1.21 : 1.49) /
						(camera instanceof PerspectiveCamera ? camera.aspect : 1.5),
				);
			camera.position
				.copy(center)
				.addScaledVector(
					new Vector3(sin(a) * cos(b), sin(b), cos(a) * cos(b)),
					d,
				);
			if (chart) {
				camera.position.set(0, 200, 0);
				camera.up.set(0, 0, -1);
			}
			camera.lookAt(center);
			renderer.render(scene, camera);
			clock.current = elapsed;
			if (cadence.tooSlow(now)) fail();
		}
		function controls() {
			if (view.fixed) {
				canvas.style.cursor = "";
				canvas.removeAttribute("tabindex");
				canvas.removeAttribute("aria-label");
				canvas.onkeydown =
					canvas.onpointerdown =
					canvas.onpointermove =
					canvas.onlostpointercapture =
					canvas.onwheel =
					canvas.ondblclick =
						null;
				return;
			}
			canvas.style.cursor = "grab";
			canvas.tabIndex = 0;
			canvas.setAttribute(
				"aria-label",
				node.getAttribute("aria-label") ?? "3D",
			);
			canvas.onkeydown = (e) => {
				switch (e.key) {
					case "ArrowRight":
						yaw -= 10;
						break;
					case "ArrowLeft":
						yaw += 10;
						break;
					case "ArrowUp":
						pitch = min(88 - view.pitch, pitch + 6);
						break;
					case "ArrowDown":
						pitch = max(4 - view.pitch, pitch - 6);
						break;
					case "+":
					case "=":
						zoom = max(0.66, zoom * 0.9);
						break;
					case "-":
						zoom = min(1.6, zoom * 1.1);
						break;
					case "Home":
						yaw = pitch = 0;
						zoom = 1;
						break;
					default:
						return;
				}
				dirty = true;
				e.preventDefault();
			};
			canvas.onpointerdown = (e) => {
				canvas.setPointerCapture(e.pointerId);
				pointer = { x: e.clientX, y: e.clientY };
			};
			canvas.onpointermove = (e) => {
				if (!pointer || !canvas.hasPointerCapture(e.pointerId)) return;
				yaw -= ((e.clientX - pointer.x) * 190) / canvas.clientWidth;
				pitch = max(
					4 - view.pitch,
					min(
						88 - view.pitch,
						pitch + ((e.clientY - pointer.y) * 95) / canvas.clientHeight,
					),
				);
				pointer = { x: e.clientX, y: e.clientY };
				dirty = true;
			};
			canvas.onlostpointercapture = () => {
				pointer = undefined;
			};
			canvas.onwheel = (e) => {
				if (!e.shiftKey) return;
				e.preventDefault();
				zoom = min(
					1.6,
					max(0.66, zoom * Math.exp((e.deltaY || e.deltaX) * 0.001)),
				);
				dirty = true;
			};
			canvas.ondblclick = () => {
				yaw = pitch = 0;
				zoom = 1;
				dirty = true;
			};
		}
		controls();
		canvas.addEventListener("webglcontextlost", fail);
		resize();
		paint(performance.now());
		node.append(canvas);
		canvas.className = "absolute inset-0";
		observer.observe(node);
		return {
			pause() {
				cadence.reset();
				cancelAnimationFrame(animation);
			},
			resume() {
				if (stopped) return;
				cancelAnimationFrame(animation);
				dirty = true;
				prev = performance.now();
				animation = requestAnimationFrame(paint);
			},
			dispose() {
				observer.disconnect();
				dispose();
			},
		};
	} catch (error) {
		dispose();
		throw error;
	}
}
