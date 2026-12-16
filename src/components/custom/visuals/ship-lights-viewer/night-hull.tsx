import { useId } from "react";
import type { TowLength } from "./tow-length";
import type { VesselId } from "./vessel-lights";
import { vesselLights } from "./vessel-lights";
import { VESSELS } from "./vessels";

interface INightHullProps {
	vessel: VesselId;
	bearing: number;
	elevation: number;
	tow?: TowLength;
}
type Position = [number, number, number];

const bow: Position[] = [
	[0, 1, 0.22],
	[0.17, 0.65, 0.16],
	[0.24, 0.05, 0.15],
	[0.21, -0.89, 0.15],
	[-0.21, -0.89, 0.15],
	[-0.24, 0.05, 0.15],
	[-0.17, 0.65, 0.16],
];
type Corners = [Position, Position, Position, Position];
const deck: Corners = [
	[0.17, 0.47, 0.16],
	[0.17, -0.36, 0.16],
	[-0.17, -0.36, 0.16],
	[-0.17, 0.47, 0.16],
];
const roof: Corners = [
	[0.14, 0.36, 0.38],
	[0.14, -0.38, 0.38],
	[-0.14, -0.38, 0.38],
	[-0.14, 0.36, 0.38],
];

export function hullMount(
	vessel: VesselId,
	light: ReturnType<typeof vesselLights>[number],
) {
	const along = Math.max(-0.89, light.along);
	const width = along > 0.65 ? 0.09 : along === 0.65 ? 0.16 : 0.19;
	const height =
		vessel === "restricted" && light.kind === "masthead" ? 0.49 : light.height;
	return { ...light, height, along, across: Math.sign(light.across) * width };
}

export default function NightHull({
	vessel,
	bearing,
	elevation,
	tow,
}: INightHullProps) {
	const id = useId(),
		a = (bearing * Math.PI) / 180,
		e = (elevation * Math.PI) / 180;
	const { hull } = VESSELS[vessel];
	function point([x, z, y]: Position) {
		return [
			160 + 120 * (z * Math.sin(a) - x * Math.cos(a)),
			150 +
				120 *
					((x * Math.sin(a) + z * Math.cos(a)) * Math.sin(e) - y * Math.cos(e)),
		].join(",");
	}
	function panel(points: Position[]) {
		return `M${points.map(point).join("L")}Z`;
	}
	const mounts = vesselLights(vessel, tow).map((light) =>
		hullMount(vessel, light),
	);
	const bottom = bow.map(([x, z]): Position => [x * 0.86, z * 0.85, -0.03]);
	const body = [...bow, ...bottom].map((p) => point(p));
	const windows = ([0, 1, 2, 3] as const)
		.map((i) => {
			const p = deck[i],
				next = ([1, 2, 3, 0] as const)[i];
			return {
				side: i,
				depth: p[0] * Math.sin(a) + p[1] * Math.cos(a),
				d: panel([p, deck[next], roof[next], roof[i]]),
			};
		})
		.sort((a, b) => a.depth - b.depth);
	return (
		<g strokeLinejoin="round">
			<defs>
				<linearGradient id={id} x2="0" y2="1">
					<stop stopColor="#7896ac" />
					<stop offset=".37" stopColor="#304959" />
					<stop offset="1" stopColor="#06142c" />
				</linearGradient>
			</defs>
			{bow.map((coord, i) => {
				const j = (i + 1) % bow.length;
				return (
					<path
						key={coord.join()}
						fill={`url(#${id})`}
						stroke="#263949"
						strokeWidth=".45"
						d={`M${body[i]}L${body[j]}L${body[j + bow.length]}L${body[i + bow.length]}Z`}
					/>
				);
			})}
			<path d={panel(bow)} fill="#445167" stroke="#7998ae" strokeWidth="1.5" />
			<path
				d={panel(bow.map(([x, z, y]) => [x, z, y + 0.055]))}
				stroke="#90b1c7"
				strokeWidth=".6"
				fill="none"
			/>
			{bow.map((p) => (
				<path
					key={p.join()}
					d={`M${point(p)}v-6`}
					stroke="#80a1b9"
					strokeWidth=".8"
				/>
			))}
			{hull === "power" && (
				<>
					{windows.map(({ d, side }) => (
						<path
							key={side}
							d={d}
							fill="#071f34"
							stroke="#688898"
							strokeWidth="2"
						/>
					))}
					<path
						d={panel(roof)}
						fill="#8ca7b1"
						stroke="#b6c8c9"
						strokeWidth="1.5"
					/>
				</>
			)}
			{hull === "sail" && (
				<>
					<path
						d={panel([
							[0, 0, 0.96],
							[0, -0.8, 0.22],
							[0, 0, 0.22],
						])}
						fill="#687c98"
						stroke="#a3aeb9"
					/>
					<path
						d={panel([
							[0, 0.05, 0.89],
							[0, 0.84, 0.24],
							[0, 0.05, 0.24],
						])}
						fill="#4a6584"
						stroke="#a3aeb9"
					/>
				</>
			)}
			{hull === "small" && (
				<path
					d={panel([
						[0.12, 0.15, 0.17],
						[0.12, 0.15, 0.36],
						[-0.12, 0.15, 0.36],
						[-0.12, 0.15, 0.17],
					])}
					fill="#091e30"
					stroke="#b2c1ca"
				/>
			)}
			{mounts.map(({ across: x, along: z, height: y }) => {
				const base =
					hull === "power" && !x && Math.abs(z) <= 0.36 ? 0.38 : 0.15;
				return (
					<path
						key={[x, z, y].join()}
						d={`M${point([x, z, base])}L${point([x, z, y])}`}
						stroke="#b8cbd3"
						strokeWidth="1.7"
						fill="none"
					/>
				);
			})}
		</g>
	);
}
