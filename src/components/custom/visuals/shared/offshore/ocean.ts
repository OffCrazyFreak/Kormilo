import * as T from "three";
import { abs, arr, cos, mesh, sin, TAU, V } from "./parts";
export function light(root: T.Scene, night = false) {
	root.background = new T.Color(night ? 0x061126 : 0x9bdce3);
	root.fog = new T.FogExp2(night ? 0x152640 : 0xf9d3a6, night ? 0.012 : 0.007);
	root.add(
		new T.HemisphereLight(
			night ? 0xa9ceff : 0xe6faff,
			night ? 0x354a83 : 0x80969e,
			night ? 0.94 : 1.75,
		),
	);
	const sun = new T.DirectionalLight(
		night ? 0x91bcff : 0xffe6bb,
		night ? 0.85 : 2.55,
	);
	sun.position.set(6, 9, -4);
	root.add(sun);
	const rim = new T.DirectionalLight(0xffbb75, night ? 0.16 : 0.68);
	rim.position.set(-5, 2, 4);
	root.add(rim);
}
export function ocean(root: T.Scene, night = false, amp = 0.08) {
	light(root, night);
	const u = {
		t: { value: 0 },
		amp: { value: amp },
		force: { value: 0 },
		night: { value: night ? 1 : 0 },
		sun: { value: V(0.47, night ? 0.29 : 0.18, -0.9).normalize() },
		wake: { value: 0 },
		yaw: { value: 0 },
		lights: { value: arr(4, () => new T.Vector4(0, 0, 0, 0)) },
		colors: { value: arr(4, () => V()) },
	};
	const common = `
uniform float t,amp,night,wake,yaw,force;
uniform vec3 sun,colors[4];
uniform vec4 lights[4];
varying vec3 world;
float hash(vec2 p){return fract(sin(dot(mod(p,512.),vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
vec3 atm(vec3 dir){
float h=clamp(dir.y,0.,1.);float sunDot=max(0.,dot(dir,sun));
vec3 day=mix(vec3(1.,.68,.37),vec3(.18,.63,.89),smoothstep(.0,.32,h));day=mix(day,vec3(.045,.26,.56),smoothstep(.22,.87,h));
vec3 dark=mix(vec3(.29,.25,.44),vec3(.016,.039,.12),smoothstep(.0,.45,h));
vec3 c=mix(day,dark,night);
c+=mix(vec3(1.,.51,.19),vec3(.29,.41,.62),night)*pow(sunDot,18.)*.56;
c+=mix(vec3(1.,.92,.58),vec3(.79,.92,1.),night)*(pow(sunDot,490.)*.8+smoothstep(.99934,.9995,sunDot));
return c;}
`;
	const sky = mesh(
		root,
		new T.SphereGeometry(195, 40, 32),
		new T.ShaderMaterial({
			side: T.BackSide,
			depthWrite: false,
			uniforms: u,
			vertexShader: `${common}void main(){world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
			fragmentShader: `${common}void main(){
vec3 d=normalize(world);vec3 c=atm(d);vec2 uv=d.xz/max(.015,d.y)*1.1;
float clouds=noise(uv+vec2(.01*t,0.))*.56+noise(uv*2.4)*.26+noise(uv*6.)*.12+noise(uv*17.)*.06;
c=mix(c,mix(vec3(1.,.92,.8),vec3(.16,.19,.3),night),smoothstep(.51,.81,clouds)*smoothstep(.03,.16,d.y)*.77);
float storm=smoothstep(3.,12.,force);
c=mix(c,vec3(.18,.26,.34)+.27*clouds,storm);
float stars=hash(floor(d.xy*410.));c+=night*step(.997,stars)*smoothstep(.06,.4,d.y)*.8;
gl_FragColor=vec4(c,1.);}`,
		}),
	);
	waterSurface ??= buildWater();
	const geo = waterSurface.clone();
	mesh(
		root,
		geo,
		new T.ShaderMaterial({
			side: T.DoubleSide,
			uniforms: u,
			vertexShader: `${common}void main(){
world=position;
world.y=amp*(sin(position.z*.68-t*1.63)+.32*sin(position.x*1.12+position.z*.65-t*1.24)+.14*sin(position.z*1.36-t*3.26));
gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
			fragmentShader: `${common}void main(){
vec2 p=world.xz;vec3 v=normalize(cameraPosition-world);
float a=p.y*.68-t*1.63,b=p.x*1.12+p.y*.65-t*1.24;
float small=noise(p*3.+vec2(.62*t,-t))+.46*noise(p*9.-t);
vec2 slope=amp*vec2(.358*cos(b),.68*cos(a)+.208*cos(b)+.19*cos(a*2.));
slope+=.088*vec2(sin(p.x*4.+p.y*2.+t+small*4.),cos(p.y*6.-t+small*4.))+.065*(small-.7);
vec3 n=normalize(vec3(-slope.x,1.,-slope.y));vec3 r=reflect(-v,n);
float fres=pow(1.-clamp(dot(n,v),0.,1.),3.);
float shoal=noise(p*.27+small*.052);
float ripple=sin(p.x*11.+p.y*4.+small*6.+t)*cos(p.y*9.+small*7.-t);
vec3 c=mix(vec3(.009,.25,.38),vec3(.015,.72,.69),.10+.47*shoal+.13*sin(a)+.18*small);
c+=vec3(.21,.36,.33)*smoothstep(.72,1.,ripple)*(.14+.39*shoal);
c=mix(c,vec3(.013,.079,.17)+vec3(.014,.043,.08)*small,night);
c=mix(c,atm(r),.085+.75*fres);
float spec=pow(max(0.,dot(r,sun)),240.);
c+=spec*mix(vec3(1.6,1.2,.7),vec3(.5,.71,.96),night);
float foam=smoothstep(.86,1.17,sin(a)+.15*small)*smoothstep(.18,.52,amp)*smoothstep(.58,1.3,small);
foam+=smoothstep(4.,12.,force)*smoothstep(.85,1.42,small+.38*sin(a));
c=mix(c,vec3(.12,.29,.34)*(.69+small*.35),smoothstep(3.,12.,force)*.65);
vec2 local=mat2(cos(yaw),sin(yaw),-sin(yaw),cos(yaw))*p;float wakeEdge=abs(abs(local.x)-(.98+.19*local.y));
float trail=smoothstep(-1.9,1.,local.y)*(1.-smoothstep(2.,14.,local.y))*(1.-smoothstep(.06,.69,wakeEdge))*(.4+noise(p*4.-vec2(0,t*4.)));
c=mix(c,vec3(.83,.99,1.),clamp(foam+wake*trail,0.,.9));
for(int i=0;i<4;i++){vec3 d=lights[i].xyz-world;float sparkle=pow(max(0.,dot(r,normalize(d))),38.);c+=colors[i]*lights[i].w*sparkle/(1.+.22*length(d));}
c=mix(c,atm(vec3(v.x,0.,v.z)),smoothstep(36.,130.,length(cameraPosition-world)));
gl_FragColor=vec4(c,1.);}`,
		}),
	);
	return { sky, u };
}
export function coast(root: T.Scene, night = false) {
	coastSurface ??= buildCoast();
	const ridges = coastSurface.clone();
	mesh(
		root,
		ridges,
		new T.MeshStandardMaterial({
			color: night ? 0x19304b : 0x5d8291,
			side: T.DoubleSide,
		}),
	);
}

let waterSurface: T.BufferGeometry | undefined;
function buildWater() {
	// The wave shader calculates its own normals and samples world coordinates.
	const segments = 220;
	const stride = segments + 1;
	const axis = new Float32Array(stride);
	for (let i = 0; i < stride; i++) {
		const x = Math.fround(i * (250 / segments) - 125);
		axis[i] = x * (0.19 + (0.81 * abs(x)) / 125);
	}
	const positions = new Float32Array(stride * stride * 3);
	const indices = new Uint16Array(segments * segments * 6);
	let cursor = 0;
	for (const [row, z] of axis.entries()) {
		for (const [column, x] of axis.entries()) {
			const corner = row * stride + column;
			positions[corner * 3] = x;
			positions[corner * 3 + 2] = z;
			if (column === segments || row === segments) continue;
			const below = corner + stride;
			indices[cursor++] = corner;
			indices[cursor++] = below;
			indices[cursor++] = corner + 1;
			indices[cursor++] = below;
			indices[cursor++] = below + 1;
			indices[cursor++] = corner + 1;
		}
	}
	const geometry = new T.BufferGeometry();
	geometry.setAttribute("position", new T.BufferAttribute(positions, 3));
	geometry.setIndex(new T.BufferAttribute(indices, 1));
	return geometry;
}

let coastSurface: T.PlaneGeometry | undefined;
function buildCoast() {
	const ridges = new T.PlaneGeometry(1, 1, 320, 18);
	const points = ridges.getAttribute("position");
	for (let i = 0; i < points.count; i++) {
		const a = TAU * (points.getX(i) + 0.5);
		const t = 0.5 - points.getY(i);
		const r = 48 + 36 * t + 4 * sin(5 * a) + 2 * cos(11 * a + t);
		const peak =
			3.1 +
			1.6 * sin(8 * a + t) +
			1.4 * cos(15 * a + 4 * t) +
			0.64 * sin(36 * a - 3 * t) +
			0.32 * cos(61 * a);
		const y = Math.sin(t * Math.PI) * peak - 0.8;
		points.setXYZ(i, r * sin(a), y, r * cos(a));
	}
	ridges.computeVertexNormals();
	return ridges;
}
