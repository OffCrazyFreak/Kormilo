import * as T from "three";
import { ocean } from "@/components/custom/visuals/shared/offshore/ocean";
import { rnd } from "@/components/custom/visuals/shared/offshore/parts";
import { throwShaderError } from "@/lib/animation/shader-error";
import { companion } from "./companion";
import { chartRoute, positionCamera } from "./journey";
import { scenery } from "./scenery";
import { titleLayer, visibleTitle } from "./title-layer";
import { vessel } from "./vessel";

function daylight(scene: T.Scene) {
	function light<L extends T.Light>(type: new () => L, index: number) {
		const item = scene.children[index];
		if (!(item instanceof type)) throw new Error("Missing ocean light");
		return item;
	}
	const hemi = light(T.HemisphereLight, 0),
		sun = light(T.DirectionalLight, 1),
		rim = light(T.DirectionalLight, 2);
	const fog = scene.fog;
	if (!(fog instanceof T.FogExp2)) throw new Error("Missing ocean fog");
	for (const light of [hemi, sun, rim]) light.layers.enable(1);
	const stars = new T.BufferGeometry(),
		positions: number[] = [];
	for (let j = 0; j < 1750; j++) {
		const az = rnd(2 * j) * 2 * Math.PI,
			el = rnd(2 * j + 1) * 0.65;
		positions.push(
			145 * Math.cos(az) * Math.cos(el),
			145 * Math.sin(el),
			145 * Math.sin(az) * Math.cos(el),
		);
	}
	stars.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
	const points = new T.Points(
		stars,
		new T.PointsMaterial({
			color: 0xfff9dd,
			size: 0.24,
			transparent: true,
			fog: false,
			depthWrite: false,
		}),
	);
	scene.add(points);
	const moon = new T.Color(0x739fee),
		sky = new T.Color(0x7b9ffd),
		haze = new T.Color(0x152640);
	return function illuminate(night: number) {
		points.material.opacity = night * 0.86;
		hemi.intensity = 1.83 - night * 0.98;
		sun.intensity = 2.3 - night * 1.63;
		rim.intensity = 0.78 - night * 0.53;
		sun.color.set(0xffebc8).lerp(moon, night);
		hemi.color.set(0xe4faff).lerp(sky, night);
		fog.color.set(0xffdbba).lerp(haze, night);
		fog.density = 0.011 + night * 0.009;
	};
}

function releaseMaterials(material: T.Material | T.Material[]) {
	for (const mat of [material].flat()) {
		if ("map" in mat && mat.map instanceof T.Texture) mat.map.dispose();
		mat.dispose();
	}
}
function renderable(object: T.Object3D) {
	return (
		object instanceof T.Mesh ||
		object instanceof T.Line ||
		object instanceof T.Points ||
		object instanceof T.Sprite
	);
}
function release(scene: T.Scene) {
	scene.traverse((object) => {
		if (object instanceof T.InstancedMesh) object.dispose();
		if (renderable(object)) {
			object.geometry.dispose();
			releaseMaterials(object.material);
		}
	});
}

export function mount(
	sea: HTMLCanvasElement,
	context: WebGL2RenderingContext,
	wordmark: HTMLImageElement,
) {
	const renderer = new T.WebGLRenderer({
		canvas: sea,
		context,
		antialias: true,
	});
	renderer.debug.onShaderError = throwShaderError;
	const scene = new T.Scene(),
		layer = new T.Scene();
	const camera = new T.PerspectiveCamera(39, 1, 0.04, 320);
	function dispose() {
		release(scene);
		release(layer);
		renderer.dispose();
	}

	try {
		const { u } = ocean(scene, false, 0.12);
		scene.background = null;
		const illuminate = daylight(scene);
		const { world, signal } = scenery(scene, u);
		const sail = vessel(scene);
		const swim = companion(scene);
		const move = chartRoute(world);
		const paint = titleLayer(layer, renderer, scene, camera, wordmark);
		let width = 0,
			height = 0,
			pixelRatio = 0;

		function draw(progress: number, time: number, heroOffset: number) {
			const w = sea.clientWidth,
				h = sea.clientHeight;
			if (w * h === 0) return false;
			const title = visibleTitle(w, h, heroOffset + wordmark.offsetTop);
			const budget = title ? 2073600 : 1040000;
			const ratio = Math.min(
				1.6,
				window.devicePixelRatio,
				Math.sqrt(budget / (w * h)),
			);
			if (w !== width || h !== height || ratio !== pixelRatio) {
				width = w;
				height = h;
				pixelRatio = ratio;
				renderer.setDrawingBufferSize(w, h, ratio);
			}

			const night = T.MathUtils.smoothstep(progress, 6.9, 12.6);
			const speed =
				T.MathUtils.smoothstep(progress, 0, 0.6) *
				(1 - T.MathUtils.smoothstep(progress, 13.2, 14));
			const yaw = move(progress);
			const amplitude = 0.07 + 0.14 * speed;
			u.yaw.value = yaw;
			u.t.value = time;
			u.night.value = night;
			u.wake.value = speed;
			u.amp.value = amplitude;
			u.sun.value
				.set(
					-0.94,
					0.37 - 0.35 * T.MathUtils.smoothstep(progress, 0, 8) + 0.16 * night,
					-0.35,
				)
				.normalize();

			signal(progress);
			illuminate(night);
			sail(progress, time, yaw, amplitude, speed, night);
			positionCamera(camera, progress, w, h);
			swim(camera, progress, time, amplitude, w < 768);
			paint(title);
			return true;
		}
		return { draw, dispose };
	} catch (error) {
		dispose();
		throw error;
	}
}
