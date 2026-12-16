import * as T from "three";
import type { ocean } from "@/components/custom/visuals/shared/offshore/ocean";

const { sin, cos, PI } = Math;
export const steps = 68;
export function coastRadius(a: number, phase: number) {
	return (
		1 +
		0.096 * cos(3 * a + phase) +
		0.053 * sin(7 * a) +
		0.027 * cos(13 * a + phase)
	);
}
export function shoal(
	x: number,
	z: number,
	r: number,
	phase: number,
	uniforms: ReturnType<typeof ocean>["u"],
) {
	const vertices: number[] = [],
		uv: number[] = [],
		faces: number[] = [];
	for (let j = 0; j <= 1; j++)
		for (let i = 0; i <= steps; i++) {
			const a = (2 * PI * i) / steps;
			const d =
				(0.86 + j * (0.48 + 0.09 * sin(5 * a))) * r * coastRadius(a, phase);
			vertices.push(x + d * cos(a), 0, z + d * 1.41 * sin(a));
			uv.push(i / steps, j);
		}
	for (let i = 0; i < steps; i++) {
		const b = i + steps + 1;
		faces.push(i, i + 1, b, b, i + 1, b + 1);
	}
	const geo = new T.BufferGeometry();
	geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
	geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
	geo.setIndex(faces);
	return new T.Mesh(
		geo,
		new T.ShaderMaterial({
			transparent: true,
			side: T.DoubleSide,
			depthWrite: false,
			uniforms,
			vertexShader: `
varying vec2 p;
uniform float amp,t;
void main(){
 p=uv;
 vec4 v=modelMatrix*vec4(position,1.);
 v.y=.035+amp*(sin(v.z*.68-t*1.63)+.32*sin(v.x*1.12+v.z*.65-t*1.24)+.14*sin(v.z*1.36-t*3.26));
 gl_Position=projectionMatrix*viewMatrix*v;
}`,
			fragmentShader: `
varying vec2 p;
uniform float t,night;
void main(){
 float a=6.283185*p.x;
 float d=p.y+.021*sin(a*29.+t)+.017*cos(a*71.-t);
 float foam=(1.-smoothstep(.0,.062,abs(d-.244)))*(.4+.26*sin(a*39.0+t*1.6));
 vec3 water=mix(vec3(.05,.81,.76),vec3(.88,1.,.98),foam);
 gl_FragColor=vec4(water,(1.-smoothstep(.18,.93,d))*(.49+foam*.51)*(1.-night*.88));
}`,
		}),
	);
}
