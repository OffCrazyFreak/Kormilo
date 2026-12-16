import { useId } from "react";
import { useTranslations } from "use-intl";
import {
	PALETTE,
	SIGNAL,
} from "@/components/custom/visuals/shared/visual-palette";
import { dialPoint } from "../shared/bearing";

interface IGaugeProps {
	name: string;
	unit: string;
	/** Needle position, 0 to 1 of the dial. */
	value: number;
	/** Normal band on the dial, 0 to 1. */
	normal: [number, number];
}

const START = -120;
const SWEEP = 240;

function polar(fraction: number, radius: number): [number, number] {
	return dialPoint(50, 52, START + fraction * SWEEP, radius);
}

function arc(from: number, to: number, radius: number): string {
	const [x1, y1] = polar(from, radius);
	const [x2, y2] = polar(to, radius);

	return `M${x1} ${y1} A${radius} ${radius} 0 ${(to - from) * SWEEP > 180 ? 1 : 0} 1 ${x2} ${y2}`;
}

/** Round dial with an unnumbered green band: the normal range depends on the engine. */
export default function Gauge({ name, unit, value, normal }: IGaugeProps) {
	const t = useTranslations("visuals.four-stroke-engine.panel");
	const id = useId();
	const [needleX, needleY] = polar(value, 30);
	const inRange = value >= normal[0] && value <= normal[1];

	return (
		<figure className="rounded-2xl bg-[#0d3344] p-2 text-center text-[#eaf3ff]">
			<svg
				viewBox="0 0 100 102"
				className="block w-full"
				role="img"
				aria-label={t("gaugeState", {
					name,
					state: inRange ? "normal" : "outside",
				})}
			>
				<defs>
					<linearGradient id={id} x2="0" y2="100%">
						<stop stopColor="#92acb4" />
						<stop offset=".4" stopColor="#36576c" />
						<stop offset="1" stopColor="#bcd1d4" />
					</linearGradient>
				</defs>
				<circle
					cx="50"
					cy="52"
					r="47"
					stroke={`url(#${id})`}
					strokeWidth="4"
					fill="#051d2b"
				/>
				<circle cx="50" cy="52" r="44" stroke="#1b4255" fill="none" />
				{Array.from({ length: 41 }, (_, i) => {
					const [x1, y1] = polar(i / 40, 34);
					const [x2, y2] = polar(i / 40, i % 5 === 0 ? 27 : 31);
					return (
						<line
							key={`${x1}:${y1}`}
							x1={x1}
							y1={y1}
							x2={x2}
							y2={y2}
							stroke="#bedde5"
							strokeWidth={i % 5 === 0 ? 1.6 : 0.8}
						/>
					);
				})}
				<path d={arc(0, 1, 38)} fill="none" stroke="#3a4253" strokeWidth="7" />
				<path
					d={arc(normal[0], normal[1], 38)}
					fill="none"
					stroke={SIGNAL.green}
					strokeWidth="7"
				/>
				<line
					x1="50"
					y1="52"
					x2={needleX}
					y2={needleY}
					stroke={inRange ? PALETTE.sunPale : SIGNAL.lightRed}
					strokeWidth="3"
					strokeLinecap="round"
				/>
				<circle cx="50" cy="52" r="5" fill={`url(#${id})`} />
				<circle cx="50" cy="52" r="2" fill="#082432" />
				<circle
					cx="50"
					cy="85"
					r="3"
					fill={inRange ? SIGNAL.green : SIGNAL.lightRed}
				/>
				<text
					x="50"
					y="74"
					textAnchor="middle"
					fontSize="8"
					fill="#eaf3ff"
					opacity="0.7"
				>
					{unit}
				</text>
			</svg>
			<figcaption className="text-[0.75rem] leading-tight font-medium">
				{name}
			</figcaption>
		</figure>
	);
}
