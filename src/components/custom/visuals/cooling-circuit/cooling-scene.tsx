import { useTranslations } from "use-intl";
import {
	type CoolingMode,
	ENGINE_BOX,
	EXCHANGER_BOX,
	FRESH_PIPE,
	SEA_PIPE,
} from "@/components/custom/visuals/cooling-circuit/cooling-geometry";
import FlowPipe from "@/components/custom/visuals/cooling-circuit/flow-pipe";
import Stage from "@/components/custom/visuals/shared/offshore/stage";

interface ICoolingSceneProps {
	mode: CoolingMode;
	playing: boolean;
	label: string;
	/** Question media: the schematic with no labels. */
	hideAnswer: boolean;
}

interface IBoxProps {
	box: { x: number; y: number; width: number; height: number };
	title?: string;
	/** Centre of the title; the exchanger moves it left so the sea pipe does not cross it. */
	titleX?: number;
}

function Box({ box, title, titleX }: IBoxProps) {
	return (
		<g>
			<rect
				{...box}
				rx="10"
				fill="#1b5264"
				stroke="#82afb8"
				strokeWidth="2.5"
			/>
			{Array.from({ length: 6 }, (_, i) => (
				<g key={String(10 + 16 * i)}>
					<rect
						x={box.x + 9 + i * 16}
						y={box.y + 24}
						width="12"
						height="56"
						rx="3"
						fill={titleX ? "#8babb3" : "#447889"}
					/>
					<path
						d={`M${box.x + 13 + i * 16} ${box.y + 28}v48`}
						stroke="#c1d9e3"
						strokeWidth="2"
					/>
				</g>
			))}
			{!titleX && (
				<g>
					<circle
						cx="80"
						cy="116"
						r="20"
						fill="#122d43"
						stroke="#90b5c8"
						strokeWidth="4"
					/>
					{[0, 60, 120, 180, 240, 300].map((angle) => (
						<ellipse
							key={angle}
							cx="80"
							cy="106"
							rx="3"
							ry="7"
							fill="#ffb965"
							transform={`rotate(${angle} 80 116)`}
						/>
					))}
					<circle cx="80" cy="116" r="5" fill="#a2c2d6" />
				</g>
			)}
			{title && (
				<text
					x={titleX ?? box.x + box.width / 2}
					y={box.y + 17}
					textAnchor="middle"
					fontSize="12"
					fontWeight="700"
					fill="#f3f5e6"
				>
					{title}
				</text>
			)}
		</g>
	);
}

/** Side schematic of the hull: sea water enters at the valve and leaves at the outlet; in indirect mode a closed fresh-water loop links engine and heat exchanger. */
export default function CoolingScene({
	mode,
	playing,
	label,
	hideAnswer,
}: ICoolingSceneProps) {
	const t = useTranslations("visuals.cooling-circuit.scene");
	const indirect = mode === "indirect";

	return (
		<Stage
			model={{ id: "cooling-circuit", kind: mode }}
			label={label}
			moving={playing}
			disabled={hideAnswer}
		>
			<svg
				viewBox="0 0 360 275"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<rect width="360" height="300" fill="#113748" />
				<rect y="230" width="360" height="70" fill="#125478" />
				<rect
					x="10"
					y="20"
					width="340"
					height="210"
					rx="14"
					fill="#0b2536"
					stroke="#82afb8"
					strokeWidth="3"
				/>

				{Array.from({ length: 15 }, (_, i) => (
					<path
						key={String(i * 24)}
						d={`M${i * 24} 22v206M12 ${24 + 14 * i}h336`}
						stroke="#6999ad"
						opacity=".14"
					/>
				))}
				<path d="M10 230H350 M0 238H360" stroke="#72e1ff" strokeWidth="2" />
				<Box box={ENGINE_BOX} title={hideAnswer ? undefined : t("engine")} />
				{indirect && (
					<Box
						box={EXCHANGER_BOX}
						title={hideAnswer ? undefined : t("exchanger")}
						titleX={242}
					/>
				)}

				<FlowPipe
					key={`sea-${mode}`}
					water="sea"
					path={SEA_PIPE[mode].path}
					arrows={SEA_PIPE[mode].arrows}
					playing={playing}
				/>
				{indirect && (
					<FlowPipe
						water="fresh"
						path={FRESH_PIPE.path}
						arrows={FRESH_PIPE.arrows}
						playing={playing}
					/>
				)}

				<g fill="#ffb654" stroke="#0f243d" strokeWidth="1.5">
					<polygon points="283,218 283,234 290,226" />
					<polygon points="297,218 297,234 290,226" />
				</g>

				{!hideAnswer && (
					<g fontSize="11" fill="#f3f5e6">
						<text x="278" y="206" textAnchor="end">
							{t("valveFirstLine")}
						</text>
						<text x="278" y="219" textAnchor="end">
							{t("valveSecondLine")}
						</text>
						<text x="350" y="258" textAnchor="end">
							{t("outlet")}
						</text>
					</g>
				)}
			</svg>
		</Stage>
	);
}
