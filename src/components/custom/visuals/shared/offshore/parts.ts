import * as T from "three";

type Paint = T.ColorRepresentation | T.Material;
export const { PI, sin, cos, min, max, abs } = Math,
	D = PI / 180,
	TAU = PI * 2;
export function V(x = 0, y = 0, z = 0) {
	return new T.Vector3(x, y, z);
}
export function rnd(i: number) {
	return (((sin(648.1 * i + 39) * 13796) % 1) + 1) % 1;
}
export function arr<A>(n: number, f: (i: number) => A) {
	return Array.from({ length: n }, (_, i) => f(i));
}
export const white = 0xfff7df,
	ink = 0x102537,
	teal = 0x017a83,
	metal = 0xaac7d2,
	red = 0xe23020,
	gold = 0xff9b32,
	green = 0x00d58d;
export function group(p: T.Object3D, x = 0, y = 0, z = 0) {
	const g = new T.Group();
	p.add(g);
	g.position.set(x, y, z);
	return g;
}
export function mat(
	c: T.ColorRepresentation,
	props: T.MeshStandardMaterialParameters = {},
) {
	return new T.MeshStandardMaterial({ color: c, roughness: 0.52, ...props });
}
export function flat(c: T.ColorRepresentation, alpha = 1) {
	return new T.MeshBasicMaterial({
		color: c,
		transparent: alpha < 1,
		opacity: alpha,
		depthWrite: alpha === 1,
		side: T.DoubleSide,
	});
}
export function mesh(
	p: T.Object3D,
	geo: T.BufferGeometry,
	c: Paint,
	x = 0,
	y = 0,
	z = 0,
) {
	const o = new T.Mesh(geo, c instanceof T.Material ? c : mat(c));
	p.add(o);
	o.position.set(x, y, z);
	return o;
}
export function box(
	p: T.Object3D,
	c: Paint,
	x: number,
	y: number,
	z: number,
	w: number,
	h: number,
	d: number,
) {
	return mesh(p, new T.BoxGeometry(w, h, d), c, x, y, z);
}
export function cyl(
	p: T.Object3D,
	c: Paint,
	x: number,
	y: number,
	z: number,
	r: number,
	h: number,
	top = r,
	n = 32,
) {
	return mesh(p, new T.CylinderGeometry(top, r, h, n), c, x, y, z);
}
export function ball(
	p: T.Object3D,
	c: Paint,
	x: number,
	y: number,
	z: number,
	r: number,
	sy = 1,
	sz = 1,
) {
	const o = mesh(p, new T.SphereGeometry(r, 20, 14), c, x, y, z);
	o.scale.set(1, sy, sz);
	return o;
}
export function rod(
	p: T.Object3D,
	c: Paint,
	a: number[],
	b: number[],
	r = 0.025,
	end = r,
	n = 10,
) {
	const u = V(...a),
		v = V(...b),
		mid = u.clone().lerp(v, 0.5),
		o = cyl(p, c, mid.x, mid.y, mid.z, r, u.distanceTo(v), end, n);
	o.quaternion.setFromUnitVectors(V(0, 1, 0), v.sub(u).normalize());
	return o;
}
export function tube(
	p: T.Object3D,
	c: Paint,
	pts: number[][],
	r = 0.03,
	n = 36,
) {
	return mesh(
		p,
		new T.TubeGeometry(
			new T.CatmullRomCurve3(pts.map((a) => V(...a))),
			n,
			r,
			9,
		),
		c,
	);
}
export function ring(
	p: T.Object3D,
	c: Paint,
	x: number,
	y: number,
	z: number,
	r: number,
	w = 0.024,
) {
	const o = mesh(p, new T.TorusGeometry(r, w, 9, 80), c, x, y, z);
	o.rotation.x = PI / 2;
	return o;
}
export function arrow(
	p: T.Object3D,
	c: Paint,
	a: number[],
	b: number[],
	r = 0.04,
) {
	const end = V(...b),
		neck = end
			.clone()
			.lerp(V(...a), min(0.32, (r * 7) / end.distanceTo(V(...a))))
			.toArray();
	rod(p, c, a, neck, r);
	rod(p, c, neck, b, r * 2.7, 0.001);
}
