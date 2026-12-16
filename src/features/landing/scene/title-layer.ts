import * as T from "three";
import {
	ARROW_FACES,
	RIVA_WHITE,
	WHEEL_PATH,
} from "@/components/custom/layout/brand-mark-shape";

function titleTexture() {
	const label = document.createElement("canvas");
	const ctx = label.getContext("2d");
	if (!ctx) throw new Error("Canvas 2D unavailable");
	const width = 2560;
	label.width = width;
	label.height = width * 0.45;
	ctx.font = "bold 100px Georgia";
	const size = Math.min(
		(100 * width * 0.826) / ctx.measureText("Kormilo").width,
		width * 0.414,
	);
	ctx.font = `bold ${size}px Georgia`;
	ctx.textAlign = "left";
	ctx.textBaseline = "middle";
	ctx.fillStyle = RIVA_WHITE;
	ctx.shadowColor = "#00243e99";
	ctx.shadowBlur = width * 0.008;
	ctx.shadowOffsetY = 3;
	const mark = size * 0.665;
	const left = (width - ctx.measureText("Krmilo").width - mark) / 2;
	const edge = left + ctx.measureText("K").width;
	const baseline = width * 0.23;
	ctx.fillText("K", left, baseline);
	ctx.fillText("rmilo", edge + mark, baseline);
	ctx.translate(edge, baseline - mark * 0.51);
	ctx.scale(mark / 383, mark / 383);
	ctx.fill(new Path2D(WHEEL_PATH), "evenodd");
	ctx.shadowBlur = 0;
	ctx.shadowOffsetY = 0;
	for (const face of ARROW_FACES) {
		ctx.fillStyle = face.fill;
		ctx.fill(new Path2D(`M${face.points}Z`));
	}
	const texture = new T.CanvasTexture(label);
	texture.colorSpace = T.SRGBColorSpace;
	texture.minFilter = T.LinearMipmapNearestFilter;
	return texture;
}

export function titleLayer(
	layer: T.Scene,
	renderer: T.WebGLRenderer,
	scene: T.Scene,
	camera: T.PerspectiveCamera,
) {
	const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
	const plane = new T.Mesh(
		new T.PlaneGeometry(2, 2),
		new T.MeshBasicMaterial({
			map: titleTexture(),
			transparent: true,
			depthTest: false,
			depthWrite: false,
		}),
	);
	plane.position.z = -1;
	layer.add(plane);

	return function paint(title: ReturnType<typeof visibleTitle>) {
		if (!title) {
			camera.layers.enableAll();
			renderer.render(scene, camera);
			return;
		}

		plane.scale.set(title.scaleX, title.scaleY, 1);
		plane.position.y = title.y;

		// Preserve ocean depth so the hull still cuts the water in front of the lettering.
		camera.layers.set(0);
		renderer.render(scene, camera);
		renderer.autoClear = false;
		renderer.render(layer, ortho);
		camera.layers.set(1);
		renderer.render(scene, camera);
		renderer.autoClear = true;
	};
}

export function visibleTitle(
	width: number,
	height: number,
	heroOffset: number,
) {
	const scaleX = Math.min(1, (height / width) * 2.03);
	const scaleY = (scaleX * width * 0.45) / height;
	const y = 1 - 2 * ((width < 768 ? 0.28 : 0.31) + heroOffset / height);
	if (Math.abs(y) >= 1 + scaleY) return null;
	return { scaleX, scaleY, y };
}
