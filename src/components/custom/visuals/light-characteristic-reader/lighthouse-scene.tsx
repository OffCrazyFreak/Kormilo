import { useId } from "react";
import Horizon from "../shared/light/horizon";
import Lamp from "../shared/light/lamp";
import type { LightColor } from "../shared/light/light-code";
import { LAMP_COLORS } from "../shared/light/light-colors";
import Stage from "../shared/offshore/stage";

interface ILighthouseSceneProps {
	lit: boolean;
	color: LightColor;
	label: string;
	playing: boolean;
}

export default function LighthouseScene({
	lit,
	color,
	label,
	playing,
}: ILighthouseSceneProps) {
	const id = useId(),
		tint = LAMP_COLORS[color];
	return (
		<Stage
			model={{ id: "light-characteristic-reader" }}
			frame={{ lit, color: tint }}
			label={label}
			moving={playing}
		>
			<svg
				viewBox="0 0 320 200"
				role="img"
				aria-label={label}
				className="block w-full rounded-xl"
			>
				<defs>
					<linearGradient id={id}>
						<stop stopColor="#6b8193" />
						<stop offset=".42" stopColor="#eef3da" />
						<stop offset=".75" stopColor="#b0bdc9" />
						<stop offset="1" stopColor="#364969" />
					</linearGradient>
				</defs>
				<Horizon />
				<path
					d="M44 145L60 136L86 133L105 120L147 116L196 117L236 134L253 136L270 146L216 155L127 151L89 156Z"
					fill="#101e30"
				/>
				<path
					d="M60 137L87 133L106 120L140 118L111 124L102 134L78 132L97 143ZM184 117L208 122L235 134L220 132L204 125L193 128Z"
					fill="#61778a"
				/>
				<path d="M121 135H199L197 126H123Z" fill="#36435b" />
				<path d="M130 126L141 58H179L190 126Z" fill={`url(#${id})`} />
				<path d="M135 94L138 77H182L185 94Z" fill="#c72d33" opacity=".88" />
				<path
					d="M154 126V111Q160 104 166 111V126ZM157 73V64H163V73Z"
					fill="#0c2032"
				/>
				<path d="M142 54V34H178V54Z" fill="#041529" />
				<path d="M140 34L160 23L180 34Z" fill="#d84432" />
				<path d="M160 24V17M132 45H188M132 50H188" stroke="#90a5ba" />
				<path d="M131 54H189V60H131Z" fill="#102037" />
				{[132, 140, 148, 156, 164, 172, 180, 188].map((x) => (
					<path key={x} d={`M${x} 54V45`} stroke="#899aa8" />
				))}
				{lit && (
					<g fill={tint}>
						<path d="M160 44L0 22V72ZM160 44L320 21V68Z" opacity=".29" />
						{Array.from({ length: 15 }, (_, i) => ({ y: 154 + i * 3, i })).map(
							({ y, i }) => (
								<rect
									key={y}
									y={y}
									x={143 + (i % 3) * 8}
									height={1 + (i % 3) * 0.35}
									width={12 + (i % 4) * 4}
									opacity={0.8 - i * 0.04}
								/>
							),
						)}
					</g>
				)}
				<Lamp cx={160} cy={44} r={6.6} lit={lit} color={color} />
			</svg>
		</Stage>
	);
}
