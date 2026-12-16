import { useTranslations } from "use-intl";
import Stage from "@/components/custom/visuals/shared/offshore/stage";

/** For questions: a boat at a fuel dock with a pump. No steps and no text, so it gives no answer away. */
interface IFuelDockDrawingProps {
	placed?: number;
}
export default function FuelDockDrawing({ placed }: IFuelDockDrawingProps) {
	const t = useTranslations("visuals.fuelling-order");

	return (
		<Stage
			model={{ id: "fuelling-order" }}
			frame={{ value: placed }}
			label={t("drawingLabel")}
		>
			<svg
				viewBox="0 0 360 200"
				role="img"
				aria-label={t("drawingLabel")}
				className="mx-auto block h-auto w-full max-w-md rounded-xl bg-[#f6fafe]"
			>
				<rect x="0" y="120" width="360" height="80" fill="#cfe8fb" />
				<path
					d="M0 140 q30 -8 60 0 t60 0 t60 0 t60 0 t60 0 t60 0"
					fill="none"
					stroke="#8cc2ee"
					strokeWidth="3"
				/>

				<rect x="236" y="104" width="124" height="20" fill="#d8c48f" />
				<rect x="236" y="124" width="124" height="76" fill="#f3e6c4" />

				<rect x="290" y="46" width="34" height="58" rx="5" fill="#e0322b" />
				<rect x="296" y="54" width="22" height="16" rx="2" fill="#ffffff" />
				<path
					d="M324 62 q22 0 22 20 v8"
					fill="none"
					stroke="#17191f"
					strokeWidth="4"
					strokeLinecap="round"
				/>
				<path
					d="M346 90 q-30 4 -70 22"
					fill="none"
					stroke="#17191f"
					strokeWidth="4"
					strokeLinecap="round"
				/>

				<path
					d="M30 112 h170 l-26 34 h-122 z"
					fill="#ffffff"
					stroke="#002c78"
					strokeWidth="3"
					strokeLinejoin="round"
				/>
				<rect
					x="62"
					y="82"
					width="84"
					height="30"
					rx="4"
					fill="#eaf3ff"
					stroke="#002c78"
					strokeWidth="3"
				/>
				<rect x="74" y="90" width="22" height="14" rx="2" fill="#8cc2ee" />
				<rect x="104" y="90" width="22" height="14" rx="2" fill="#8cc2ee" />

				<path
					d="M196 118 q24 -6 40 -8"
					fill="none"
					stroke="#0a63b0"
					strokeWidth="3"
					strokeLinecap="round"
				/>
				{placed !== undefined && (
					<g>
						{Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
							<rect
								key={n}
								x={12 + (n - 1) * 34}
								y={179}
								width="29"
								height="8"
								rx="3"
								fill={placed >= n ? "#047965" : "#90b8cc"}
							/>
						))}
					</g>
				)}
			</svg>
		</Stage>
	);
}
