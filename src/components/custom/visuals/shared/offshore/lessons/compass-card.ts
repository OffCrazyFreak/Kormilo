import * as T from "three";
import {
	box,
	cos,
	cyl,
	D,
	ink,
	mat,
	mesh,
	metal,
	PI,
	ring,
	sin,
} from "../parts";

function printCard(g: CanvasRenderingContext2D) {
	g.translate(512, 512);
	const bg = g.createRadialGradient(-130, -170, 10, 0, 0, 505);
	bg.addColorStop(0, "#245165");
	bg.addColorStop(0.85, "#0a2537");
	bg.addColorStop(1, "#031624");
	g.fillStyle = bg;
	g.fillRect(-512, -512, 1024, 1024);
	for (const r of [62, 275, 302, 327, 435, 498]) {
		g.strokeStyle = r === 327 ? "#dbae68" : "#628891";
		g.lineWidth = r === 327 ? 3 : 2;
		g.beginPath();
		g.arc(0, 0, r, 0, Math.PI * 2);
		g.stroke();
	}
	drawRose(g);
	drawScale(g);
}
function drawRose(g: CanvasRenderingContext2D) {
	for (let i = 0; i < 16; i++) {
		g.save();
		g.rotate((i * PI) / 8);
		const length = i % 2 ? 175 : i % 4 ? 245 : 300;
		for (const side of [-1, 1]) {
			g.beginPath();
			g.moveTo(0, -length);
			g.lineTo(side * 42, -54);
			g.lineTo(0, 0);
			g.closePath();
			g.fillStyle = side < 0 ? "#497489" : "#163749";
			g.fill();
			g.strokeStyle = "#72909c";
			g.lineWidth = 1;
			g.stroke();
		}
		g.restore();
	}
}
function drawScale(g: CanvasRenderingContext2D) {
	for (let deg = 0; deg < 360; deg++) {
		const major = deg % 10 === 0;
		g.save();
		g.rotate(deg * D);
		g.fillStyle = major ? "#fbe1ad" : "#9dbfc6";
		g.fillRect(
			major ? -2 : -1,
			-495,
			major ? 4 : 2,
			major ? 58 : deg % 5 ? 16 : 36,
		);
		g.restore();
		if (deg % 30 !== 0) continue;
		drawBearing(g, deg);
	}
}
function drawBearing(g: CanvasRenderingContext2D, deg: number) {
	const cardinal = deg % 90 === 0;
	g.font = cardinal ? "bold 66px Georgia" : "bold 47px monospace";
	g.fillStyle = deg === 0 ? "#ffbb57" : "#fff7dd";
	g.textAlign = "center";
	g.textBaseline = "middle";
	g.fillText(
		["N", "E", "S", "W"][deg / 90] ?? String(deg),
		380 * sin(deg * D),
		-380 * cos(deg * D),
	);
}
export function compassCard(scene: T.Scene) {
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = 1024;
	const g = canvas.getContext("2d");
	if (!g) throw new Error("Compass canvas");
	printCard(g);
	const texture = new T.CanvasTexture(canvas);
	texture.colorSpace = T.SRGBColorSpace;
	mesh(
		scene,
		new T.CircleGeometry(3.08, 128),
		new T.MeshBasicMaterial({ map: texture }),
		0,
		0.482,
		0,
	).rotation.x = -PI / 2;
	const brass = mat(0xcb9041, { metalness: 0.73, roughness: 0.27 });
	for (const r of [3.05, 3.126, 3.36, 3.415])
		ring(scene, brass, 0, 0.465, 0, r, 0.039);
	for (let i = 0; i < 12; i++) {
		const a = (i * 30 + 15) * D,
			x = 3.245 * sin(a),
			z = -3.245 * cos(a);
		cyl(scene, ink, x, 0.516, z, 0.085, 0.023);
		cyl(scene, metal, x, 0.532, z, 0.072, 0.018);
		box(scene, ink, x, 0.543, z, 0.101, 0.006, 0.014).rotation.y = a;
	}
	for (const [y, r, c] of [
		[0.806, 0.293, ink],
		[0.878, 0.24, brass],
		[0.922, 0.159, metal],
		[0.967, 0.085, ink],
	] as const)
		cyl(scene, c, 0, y, 0, r, 0.081);
}
