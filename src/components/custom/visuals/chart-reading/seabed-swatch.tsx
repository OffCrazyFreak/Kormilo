import { useTranslations } from "use-intl";
import type { Seabed } from "@/components/custom/visuals/chart-reading/chart-parts";

interface ISeabedSwatchProps {
	seabed: Seabed;
}

const INK = "#0b2a5b";
const SAND = "#e9d79a";
const WATER = "#a9d8f2";

/** A cross-section of the seabed under the water, so each chart letter has a picture, not only a word. */
function bed(seabed: Seabed) {
	switch (seabed) {
		case "mud":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill="#9b8b73" />
					<path
						d="M4 42 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
						fill="none"
						stroke="#6f6250"
						strokeWidth="1.4"
					/>
					<path
						d="M4 50 q6 -4 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
						fill="none"
						stroke="#6f6250"
						strokeWidth="1.4"
					/>
				</>
			);

		case "sand":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill={SAND} />
					{[8, 22, 36, 50, 64, 78, 15, 29, 43, 57, 71, 85].map((x, index) => (
						<circle
							key={x}
							cx={x}
							cy={index < 6 ? 41 : 52}
							r="1.3"
							fill="#a58d3f"
						/>
					))}
				</>
			);

		case "gravel":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill="#cfc4ad" />
					{[10, 28, 46, 64, 82, 19, 37, 55, 73].map((x, index) => (
						<circle
							key={x}
							cx={x}
							cy={index < 5 ? 42 : 52}
							r="4"
							fill="#a99f8a"
							stroke="#7d7461"
							strokeWidth="1"
						/>
					))}
				</>
			);

		case "stone":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill="#8a8f98" />
					<polygon points="6,44 20,34 34,44 28,58 12,58" fill="#6d727b" />
					<polygon points="40,46 56,34 70,46 62,58 46,58" fill="#757a83" />
					<polygon points="72,44 84,36 94,46 90,58 76,58" fill="#6d727b" />
				</>
			);

		case "shells":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill={SAND} />
					{[14, 40, 66, 28, 54, 80].map((x, index) => (
						<path
							key={x}
							d={`M${x - 7} ${index < 3 ? 46 : 55} a7 7 0 0 1 14 0 z`}
							fill="#f6efe0"
							stroke="#a58d3f"
							strokeWidth="1"
						/>
					))}
				</>
			);

		case "coral":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill="#d9c7a0" />
					{[16, 48, 80].map((x) => (
						<path
							key={x}
							d={`M${x} 60 V40 M${x} 50 L${x - 8} 40 M${x} 46 L${x + 8} 36 M${x - 8} 40 V35 M${x + 8} 36 V31`}
							fill="none"
							stroke="#d9534f"
							strokeWidth="2.2"
							strokeLinecap="round"
						/>
					))}
				</>
			);

		case "grass":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill={SAND} />
					{[8, 18, 28, 40, 52, 62, 74, 86].map((x, index) => (
						<path
							key={x}
							d={`M${x} 40 C${x - 3} ${28 - (index % 3) * 3} ${x + 3} ${20 - (index % 2) * 4} ${x} 8`}
							fill="none"
							stroke="#2f8f4e"
							strokeWidth="2"
							strokeLinecap="round"
						/>
					))}
				</>
			);

		case "reef":
			return (
				<>
					<rect x="0" y="34" width="96" height="26" fill="#9b8b73" />
					<polygon
						points="30,48 40,20 48,8 56,24 66,48"
						fill="#6d727b"
						stroke="#4a4f57"
						strokeWidth="1.2"
					/>
					<polygon points="52,48 62,30 74,48" fill="#7d828b" />
				</>
			);
	}
}

export default function SeabedSwatch({ seabed }: ISeabedSwatchProps) {
	const t = useTranslations("visuals.chart-reading");

	return (
		<svg
			viewBox="0 0 96 60"
			role="img"
			aria-label={t("seabedSwatchLabel")}
			className="block h-auto w-28 shrink-0 rounded-[0.5rem] border border-ink/15"
		>
			<rect width="96" height="34" fill={WATER} />
			<path
				d="M0 6 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0"
				fill="none"
				stroke="#ffffff"
				strokeWidth="1.2"
				opacity=".8"
			/>
			{bed(seabed)}
			<path d="M0 34 H96" stroke={INK} strokeWidth="1" opacity=".5" />
		</svg>
	);
}
