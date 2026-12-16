import { useId } from "react";
import { useTranslations } from "use-intl";
import useProgress from "@/lib/progress/use-progress";
import Stage from "../shared/offshore/stage";
import DimensionArrow from "./dimension-arrow";
import type { DimensionId } from "./dimensions";

interface IDimensionDrawingProps {
	focus?: DimensionId;
	showLabels: boolean;
	label: string;
	opacity?: number;
}

const measurements: Record<DimensionId, [number, number, number, number]> = {
	sirina: [89, 195, 271, 195],
	duljina: [28, 195, 310, 195],
	visina: [337, 166, 337, 102],
	gaz: [337, 166, 337, 136],
};
export default function DimensionDrawing({
	focus = "duljina",
	showLabels,
	label,
	opacity = 0.21,
}: IDimensionDrawingProps) {
	const t = useTranslations("visuals.boat-dimensions");
	const small = useProgress().level === "A";
	const uid = useId();
	const stern = focus === "sirina",
		length = focus === "duljina";
	const arrow = measurements[focus];
	return (
		<Stage
			model={{ id: "boat-dimensions", kind: focus }}
			frame={{ value: opacity }}
			label={label}
			caption={showLabels ? t(`dimensions.${focus}.name`) : undefined}
			disabled={!showLabels}
		>
			<svg
				viewBox="0 0 360 224"
				role="img"
				aria-label={label}
				className="block w-full rounded-xl"
			>
				<defs>
					<linearGradient id={`${uid}sky`} x2="0" y2="100%">
						<stop stopColor="#0d2940" />
						<stop offset="1" stopColor="#34637a" />
					</linearGradient>
					<linearGradient id={`${uid}hull`} x2="0" y2="100%">
						<stop stopColor="#fff8d8" />
						<stop offset=".53" stopColor="#e4d1ac" />
						<stop offset=".54" stopColor="#066880" />
						<stop offset="1" stopColor="#092c47" />
					</linearGradient>
					<pattern
						id={`${uid}grid`}
						width="18"
						height="18"
						patternUnits="userSpaceOnUse"
					>
						<path d="M18 0H0V18" fill="none" stroke="#90cedb" opacity=".17" />
					</pattern>
				</defs>
				<rect width="360" height="224" fill={`url(#${uid}sky)`} />
				<rect width="360" height="224" fill={`url(#${uid}grid)`} />
				{stern ? (
					<g>
						<path
							d="M89 102L100 145L164 166H196L260 145L271 102Z"
							fill={`url(#${uid}hull)`}
						/>
						<path d="M94 110H266V119H94Z" fill="#d78a3f" />
						{small ? (
							<g>
								<path d="M150 103V65H210V103" fill="#fff3db" />
								<rect
									x="160"
									y="95"
									width="40"
									height="54"
									rx="8"
									fill="#283546"
									stroke="#839baa"
								/>
								<path d="M160 111H200" stroke="#f54739" strokeWidth="5" />
							</g>
						) : (
							<g>
								<path
									d="M116 95L126 53H234L244 95M176 52V19M162 32H192"
									stroke="#f6e8cd"
									strokeWidth="4"
									fill="#082537"
								/>
								<path
									d="M180 54V94M120 52H240"
									stroke="#fffae7"
									strokeWidth="5"
								/>
								<rect x="101" y="87" width="158" height="19" fill="#fff4dd" />
								<path d="M109 95H251" stroke="#176c71" strokeWidth="8" />
								<circle
									cx="142"
									cy="101"
									r="13"
									fill="none"
									stroke="#f96c27"
									strokeWidth="6"
								/>
							</g>
						)}
						<path d="M89 102V201M271 102V201" stroke="#fff1d2" fill="none" />
					</g>
				) : (
					<g>
						<path
							d="M28 87Q156 102 310 102L303 145L280 166H87Q43 133 28 87"
							fill={`url(#${uid}hull)`}
						/>
						<path
							d="M28 87Q156 102 310 102"
							fill="none"
							stroke="#db934c"
							strokeWidth="4"
						/>
						<path
							d="M33 87V75L108 83V93M76 79V91M246 101V88H306V101M277 88V101"
							fill="none"
							stroke="#baced5"
							strokeWidth="2"
						/>
						{small ? (
							<g>
								<path
									d="M120 97L141 64H175V99M202 98V79H235V101"
									fill="#ffefdb"
								/>
								<path
									d="M141 64L147 43H176V64Z"
									fill="#123545"
									stroke="#ccdbe2"
								/>
								<path
									d="M305 102H326V127L311 142"
									fill="#243745"
									stroke="#829aaf"
								/>
							</g>
						) : (
							<g>
								<path d="M91 95L115 83L138 53H220L236 99Z" fill="#fff2d6" />
								<path
									d="M122 82L140 57H162V82ZM166 57H189V82H166ZM193 57H217L227 82H193Z"
									fill="#102f43"
								/>
								<path
									d="M130 53H242M235 53L250 99M182 53V25M167 35H195"
									stroke="#ebebdc"
									strokeWidth="3"
									fill="none"
								/>
								<rect
									x="193"
									y="41"
									width="20"
									height="10"
									rx="3"
									fill="#f2eada"
								/>
								{[110, 134, 158, 182, 206].map((x) => (
									<ellipse
										key={x}
										cx={x}
										cy={112}
										rx="7"
										ry="4"
										fill="#0b3145"
									/>
								))}
							</g>
						)}
						<path
							d={length ? "M28 87V202M310 102V202" : "M280 166H344M310 102H344"}
							fill="none"
							stroke="#fff1d2"
						/>
					</g>
				)}
				<rect
					y="136"
					width="360"
					height="88"
					fill="#16bad8"
					opacity={opacity}
				/>
				<path d="M0 136H360" stroke="#6bffff" strokeWidth="1.5" />
				{showLabels && !stern && !length && (
					<g
						fontSize="12"
						fontWeight="600"
						fill="white"
						textAnchor="middle"
						stroke="#092434"
						strokeWidth="3"
						paintOrder="stroke"
					>
						<text x="106" y="132">
							{t("waterline")}
						</text>
						<text x="180" y="182">
							{t("keel")}
						</text>
					</g>
				)}
				<DimensionArrow
					x1={arrow[0]}
					y1={arrow[1]}
					x2={arrow[2]}
					y2={arrow[3]}
				/>
			</svg>
		</Stage>
	);
}
