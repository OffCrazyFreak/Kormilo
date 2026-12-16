import { useId } from "react";

interface ISurveyWaterProps {
	height?: number;
	width?: number;
	top?: number;
}

export default function SurveyWater({
	height = 300,
	width = 300,
	top = 0,
}: ISurveyWaterProps) {
	const id = useId();
	return (
		<g aria-hidden>
			<defs>
				<linearGradient id={id} x2=".28" y2="1">
					<stop stopColor="#ade4de" />
					<stop offset=".48" stopColor="#84d6df" />
					<stop offset="1" stopColor="#54aebf" />
				</linearGradient>
				<pattern
					id={`${id}grid`}
					width="50"
					height="50"
					patternUnits="userSpaceOnUse"
				>
					<path
						d="M0 50V0H50"
						stroke="#154858"
						strokeOpacity=".22"
						fill="none"
						strokeWidth=".8"
					/>
					<path
						d="M22 25h6m-3 -3v6"
						stroke="#366d78"
						strokeOpacity=".42"
						strokeWidth=".65"
					/>
					<path
						d="M9 34q4 -2 8 -1m-15 -15q2 -2 6 -1m18 -10l11 -2m-6 4l5 -1m-1 35q4 -2 7 -1"
						stroke="white"
						opacity=".35"
						fill="none"
						strokeLinecap="round"
					/>
				</pattern>
			</defs>
			<rect
				width={width}
				height={height}
				y={top}
				rx="14"
				fill={`url(#${id})`}
			/>
			<rect
				width={width}
				height={height}
				y={top}
				rx="14"
				fill={`url(#${id}grid)`}
			/>
		</g>
	);
}
