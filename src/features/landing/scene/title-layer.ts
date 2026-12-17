import * as T from "three";

function titleTexture(image: HTMLImageElement) {
	// Some browsers upload the SVG at its CSS size into a full-size texture.
	const canvas = document.createElement("canvas");
	canvas.width = image.naturalWidth;
	canvas.height = image.naturalHeight;
	const context = canvas.getContext("2d");
	if (!context) throw new Error("Cannot draw the landing wordmark");
	context.drawImage(image, 0, 0, canvas.width, canvas.height);

	const texture = new T.CanvasTexture(canvas);
	texture.colorSpace = T.SRGBColorSpace;
	texture.minFilter = T.LinearMipmapNearestFilter;
	return texture;
}

export function titleLayer(
	layer: T.Scene,
	renderer: T.WebGLRenderer,
	scene: T.Scene,
	camera: T.PerspectiveCamera,
	image: HTMLImageElement,
) {
	const ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 2);
	const plane = new T.Mesh(
		new T.PlaneGeometry(2, 2),
		new T.MeshBasicMaterial({
			map: titleTexture(image),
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

export function visibleTitle(width: number, height: number, centerY: number) {
	const scaleX = Math.min(1, (height / width) * 2.03);
	const scaleY = (scaleX * width * 0.45) / height;
	const y = 1 - (2 * centerY) / height;
	if (Math.abs(y) >= 1 + scaleY) return null;
	return { scaleX, scaleY, y };
}
