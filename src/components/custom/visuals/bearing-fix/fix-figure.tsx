import { useId } from "react";
import { useTranslations } from "use-intl";
import Stage from "../shared/offshore/stage";
import Lighthouse from "./lighthouse";
import { plot } from "./plot";

interface IFixFigureProps {
	church: number;
	light: number;
	showLabels: boolean;
}

export default function FixFigure({
	church,
	light,
	showLabels,
}: IFixFigureProps) {
	const t = useTranslations("visuals.bearing-fix.fix");
	const { lines, point, error } = plot(church, light);
	const id = useId();
	const x = 180 + point.x * 134,
		y = 177 + point.y * 134;
	return (
		<Stage
			disabled={!showLabels}
			label={t("figureLabel")}
			model={{ id: "bearing-fix" }}
			frame={{
				lines: lines.map(({ d }) => d),
				value: point.x,
				track: point.y,
				lit: showLabels && error === 0,
			}}
			caption={showLabels ? "310° / 040°" : undefined}
		>
			<svg
				viewBox="0 0 360 262"
				className="w-full rounded-xl"
				role="img"
				aria-label={t("figureLabel")}
			>
				<defs>
					<linearGradient id={id} x2="0" y2="1">
						<stop stopColor="#0d938f" />
						<stop offset="1" stopColor="#073150" />
					</linearGradient>
					<pattern
						id={`${id}grid`}
						width="24"
						height="24"
						patternUnits="userSpaceOnUse"
					>
						<path d="M24 0H0V24" stroke="white" opacity=".16" fill="none" />
					</pattern>
				</defs>
				<rect width="360" height="262" fill={`url(#${id})`} />
				<rect width="360" height="262" fill={`url(#${id}grid)`} />
				{lines.map(({ origin, d, id: key, angle }, i) => {
					const a = 180 + origin.x * 134,
						b = 177 + origin.y * 134;
					const color = i ? "#8bffec" : "#ffd185";
					return (
						<g key={key} transform={`translate(${a} ${b})`}>
							<path
								d="M-32 0 Q-31 -25 -5 -21 L12 -16 Q34 -13 25 6 Q17 22 -6 15 L-24 13Z"
								stroke="#88efdd"
								strokeWidth="5"
								fill="#ecc88d"
							/>
							<path d="M-24 2L-15 -13L2 -14L18 -8L13 5L-9 10Z" fill="#6d9667" />
							<line
								x2={-d.x * 212}
								y2={-d.y * 212}
								stroke={color}
								strokeWidth="2"
							/>
							{i ? (
								<g stroke="#443428">
									<path d="M-7 5V-15H7V5Z" fill="#fff0d4" />
									<path d="M-9 -15L0 -29L9 -15Z" fill="#e25534" />
									<path d="M-2 -6V-11H2V-6Z" />
								</g>
							) : (
								<Lighthouse x={0} y={0} />
							)}
							{showLabels && (
								<text
									textAnchor="middle"
									y={-34}
									fontSize={12}
									fontWeight={650}
									fill="white"
								>
									{t(key)}
								</text>
							)}
							<text
								x={i ? -19 : 19}
								y={35}
								fontSize={14}
								fill={color}
								fontWeight="bold"
								textAnchor="middle"
							>
								{String(angle).padStart(3, "0")}°
							</text>
						</g>
					);
				})}
				{showLabels && (
					<g transform={`translate(${x} ${y})`}>
						<circle r="10" stroke="white" fill="none" strokeWidth="1.8" />
						{error === 0 && (
							<>
								<path d="M0 -11Q8 -5 5 9H-5Q-8 -5 0 -11" fill="white" />
								<text y={31} textAnchor="middle" fill="white" fontSize="13">
									{t("youAreHere")}
								</text>
							</>
						)}
					</g>
				)}
				<path d="M17 240L23 222L29 240L23 236Z" fill="white" />
				<text x="23" y="218" fill="white" textAnchor="middle">
					N
				</text>
			</svg>
		</Stage>
	);
}
