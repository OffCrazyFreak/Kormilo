import { useId } from "react";
import { useTranslations } from "use-intl";
import Stage from "../shared/offshore/stage";
import { PATTERNS, type PatternId, scheduleSignal } from "./sound-patterns";

interface ISignalSourceProps {
	pattern: PatternId;
	elapsed: number | null;
}
export default function SignalSource({ pattern, elapsed }: ISignalSourceProps) {
	const t = useTranslations("visualGallery.titles");
	const id = useId();
	const element = PATTERNS[pattern].elements[0];
	const bell = element === "bell" || element === "stroke";
	const lit =
		elapsed !== null &&
		scheduleSignal(pattern).some(
			(s) => s.start <= elapsed && elapsed < s.start + s.duration,
		);
	const time = elapsed ?? 0;
	const stroke = lit ? "#6affe3" : "#447089";
	return (
		<Stage
			model={{ id: "sound-signal-player", kind: bell ? "bell" : "horn" }}
			frame={{ lit, value: time }}
		>
			<svg
				role="img"
				aria-label={t("sound-signal-player")}
				viewBox="0 0 360 200"
				className="block w-full rounded-xl bg-[#102e44]"
			>
				<defs>
					<linearGradient
						id={id}
						x2={bell ? "100%" : "0"}
						y2={bell ? "0" : "100%"}
					>
						{(bell
							? ["#89481d", "#ffac39", "#fff4a8", "#c57720", "#73390f"]
							: ["#788b9f", "#edfcff", "#9cc0cb", "#3a627d", "#7ba3b8"]
						).map((color, i) => (
							<stop key={color} offset={i / 4} stopColor={color} />
						))}
					</linearGradient>
				</defs>
				<g fill="#4a7187" stroke="#9ebac9">
					<rect x="84" y="34" width="13" height="141" rx="3" />
					<path d="M66 175H115L124 185H54Z" />
				</g>
				{bell ? (
					<g>
						<path
							d="M87 35V19H154V51"
							stroke="#accedb"
							strokeWidth="9"
							fill="none"
						/>
						<g
							transform={`rotate(${lit ? 11 * Math.sin(time * 16) : 0} 154 44)`}
						>
							<path d="M154 93V145" stroke="#edb35b" strokeWidth="6" />
							<circle cx="154" cy="145" r="8" fill="#ffc554" />
							<path
								d="M97 137C131 110 101 57 143 50V42H165V50C207 57 177 110 211 137Z"
								fill={`url(#${id})`}
								stroke="#ffc65b"
							/>
							<path
								d="M100 133H208M115 113H193M125 71H183"
								stroke="#724011"
								strokeWidth="3"
							/>
						</g>
					</g>
				) : (
					[62, 129].map((y) => (
						<g key={y} transform={`translate(0 ${y})`} fill={`url(#${id})`}>
							<rect x="26" y="-16" width="68" height="32" rx="8" />
							<path d="M90 -9Q159 -8 181 -29V29Q159 8 90 9Z" />
							<ellipse
								cx="181"
								rx="10"
								ry="29"
								stroke="#bce8f7"
								fill="#061926"
								strokeWidth="4"
							/>
							{[37, 44, 51, 58, 86, 94].map((x) => (
								<rect key={x} x={x} y="-18" width="4" height="36" rx="2" />
							))}
						</g>
					))
				)}
				{Array.from({ length: 5 }, (_, i) => {
					const offset = i + (lit ? (time * 3) % 1 : 0);
					const radius = 26 + offset * 9;
					return (
						<path
							key={i.toString()}
							d={`M${221 + offset * 19} ${100 - radius}q${radius * 0.65} ${radius} 0 ${radius * 2}`}
							fill="none"
							stroke={stroke}
							strokeWidth="4"
							strokeLinecap="round"
							opacity={1 - offset / 7}
						/>
					);
				})}
			</svg>
		</Stage>
	);
}
