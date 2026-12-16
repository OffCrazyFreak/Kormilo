import { useId } from "react";
import Horizon from "../light/horizon";
import type { LightColor } from "../light/light-code";
import { LAMP_COLORS } from "../light/light-colors";
import BuoyFigure, { BODY_PATHS, BODY_TOP } from "./buoy-figure";
import type { IMark } from "./buoy-marks";

interface IBuoyWaterlineProps {
	mark: IMark;
	lit: boolean;
	color: LightColor;
	daylight: number;
	label: string;
}

export default function BuoyWaterline({
	mark,
	lit,
	color,
	daylight,
	label,
}: IBuoyWaterlineProps) {
	const id = useId();
	const top = BODY_TOP[mark.shape];
	return (
		<svg
			viewBox="0 0 320 200"
			className="block w-full rounded-xl"
			role="img"
			aria-label={label}
		>
			<Horizon daylight={daylight} />
			<defs>
				<linearGradient id={id}>
					<stop stopColor="#061632" stopOpacity=".75" />
					<stop offset=".35" stopColor="#fff" stopOpacity=".19" />
					<stop offset=".56" stopColor="#fff" stopOpacity="0" />
					<stop offset="1" stopColor="#061632" stopOpacity=".69" />
				</linearGradient>
			</defs>
			<g transform="translate(109 8) scale(.85)">
				<BuoyFigure mark={mark} lit={lit} lampColor={color} />
				<g clipPath={`url(#${id}body)`}>
					<rect
						x="30"
						y={top}
						width="60"
						height={182 - top}
						fill={`url(#${id})`}
					/>
					<rect
						x="30"
						y={top}
						width="60"
						height={182 - top}
						fill="#09152b"
						opacity={(1 - daylight) * 0.6}
					/>
				</g>
				<clipPath id={`${id}body`}>
					<path d={BODY_PATHS[mark.shape]} />
				</clipPath>
				<path
					d={`M42 ${top}L52 ${top - 12}M78 ${top}L68 ${top - 12}M50 ${top - 5}H70M52 ${top - 19}H68`}
					stroke="#435268"
					strokeWidth="2"
				/>
				<rect x="28" y="175" width="64" height="9" rx="4" fill="#172f43" />
				<path d="M29 177H91" stroke="#bfd3de" strokeWidth="1.5" />
				{[34, 43, 52, 61, 70, 79, 88].map((x) => (
					<circle key={x} cx={x} cy="180" r="1" fill="#93baca" />
				))}
			</g>
			<path
				d="M112 164q7 -3 13 0t17 0t15 0t19 0t12 0t12 0M120 169h28m16 0h18m12 0h6"
				fill="none"
				stroke="#bceffb"
				opacity=".8"
			/>
			{lit && (
				<path
					d="M151 172h21m-12 5h14m-25 4h16m-9 5h12m-18 6h28"
					stroke={LAMP_COLORS[color]}
					strokeWidth="2"
					opacity={1 - daylight * 0.74}
				/>
			)}
		</svg>
	);
}
