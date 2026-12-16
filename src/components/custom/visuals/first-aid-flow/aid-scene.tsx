import { useTranslations } from "use-intl";
import Stage from "../shared/offshore/stage";
import type { FlowStep } from "./first-aid-steps";

interface IAidSceneProps {
	step: FlowStep;
}

export default function AidScene({ step }: IAidSceneProps) {
	const t = useTranslations("visuals.first-aid-flow");
	const title = t(`cards.${step}.title`);
	const side = step === "recovery";
	return (
		<Stage model={{ id: "first-aid-flow", kind: step }} label={title}>
			<svg
				viewBox="0 0 360 200"
				role="img"
				aria-label={title}
				className="w-full rounded-xl"
			>
				<rect width="360" height="200" fill="#355565" />
				{Array.from({ length: 10 }, (_, i) => (
					<path
						key={String(20 * i)}
						d={`M0 ${20 * i}h360`}
						stroke="#173643"
						strokeWidth="2"
					/>
				))}
				<path d="M5 8H355 M5 192H355" stroke="#90b4c5" />
				<rect
					x="14"
					y="16"
					width="46"
					height="37"
					rx="6"
					fill="#007064"
					stroke="#82ddc4"
				/>
				<path d="M37 24V45 M26 34H48" stroke="#fff9ee" strokeWidth="7" />
				<g strokeLinecap="round" strokeLinejoin="round">
					<path
						d={
							side
								? "M164 98L307 98 M167 106L209 159L255 107"
								: "M163 87L307 86 M163 113L307 114"
						}
						fill="none"
						stroke="#152c42"
						strokeWidth="21"
					/>
					{[86, 114].map((y, i) => (
						<g
							key={y}
							transform={`translate(${side && i ? 255 : 307} ${side ? 98 + i * 9 : y})`}
						>
							<rect
								x="-5"
								y="-10"
								width="24"
								height="20"
								rx="8"
								fill="#071729"
								stroke="#8ba9b2"
							/>
							<path d="M16 -6V6" stroke="#fff6e2" strokeWidth="4" />
							<path d="M2 -5V5M7 -5V5" stroke="#bbd3da" strokeWidth="2" />
						</g>
					))}
					<path d="M76 100H99" stroke="#edb58a" strokeWidth="17" />
					<path
						d={side ? "M93 100H161" : "M96 91H160 M96 109H160"}
						stroke="#009e9a"
						strokeWidth={side ? 39 : 34}
					/>
					<path
						d={side ? "M159 82V118" : "M159 77V123"}
						stroke="#042434"
						strokeWidth="6"
					/>
					<path
						d={
							side
								? "M96 105V156 M92 98L125 141"
								: "M92 79L124 63 M92 121L124 137"
						}
						stroke="#067f82"
						strokeWidth="18"
					/>
					<path
						d={
							side
								? "M96 156L51 156 M125 141L68 120"
								: "M124 63H164 M124 137H164"
						}
						stroke="#eeb585"
						strokeWidth="13"
					/>
					<circle cx="57" cy="100" r="23" fill="#50372a" />
					<ellipse cx="62" cy="100" rx="18" ry="19" fill="#eeb585" />
					<path d="M47 85Q57 81 53 89L47 113Q37 102 47 85" fill="#50372a" />
					{side ? (
						<path d="M61 114L67 123L70 113" fill="#eeb585" />
					) : (
						<path
							d="M60 92H62 M60 108H62"
							stroke="#452827"
							strokeWidth={step === "responds" ? 4 : 2}
						/>
					)}
					<path
						d="M72 95Q74 100 72 105"
						stroke="#9e553d"
						fill="none"
						strokeWidth="2"
					/>
					<g fill="none" stroke="#ffb64c" strokeWidth="3">
						{step === "check-response" && (
							<>
								<circle cx="94" cy="79" r="14" />
								<circle cx="94" cy="121" r="14" />
							</>
						)}
						{step === "check-breathing" && <circle cx="59" cy="100" r="30" />}
						{step === "responds" && (
							<path d="M65 70L70 60 M55 69V59 M45 70L40 60" stroke="#5af5cc" />
						)}
						{step === "cpr" && (
							<>
								<circle cx="111" cy="100" r="13" />
								<circle cx="111" cy="100" r="4" fill="#ffb64c" />
							</>
						)}
					</g>
				</g>
			</svg>
		</Stage>
	);
}
