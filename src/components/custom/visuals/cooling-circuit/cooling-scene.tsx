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
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";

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
				fill="white"
				stroke={PALETTE.navy}
				strokeWidth="2.5"
			/>
			{title && (
				<text
					x={titleX ?? box.x + box.width / 2}
					y={box.y + 17}
					textAnchor="middle"
					fontSize="12"
					fontWeight="700"
					fill={PALETTE.navy}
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
		>
			<svg
				viewBox="0 0 360 300"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<rect width="360" height="300" fill={PALETTE.foam} />
				<rect y="230" width="360" height="70" fill={PALETTE.sea} />
				<rect
					x="10"
					y="20"
					width="340"
					height="210"
					rx="14"
					fill={PALETTE.light}
					stroke={PALETTE.navy}
					strokeWidth="3"
				/>

				<Box box={ENGINE_BOX} title={hideAnswer ? undefined : t("engine")} />
				{indirect && (
					<Box
						box={EXCHANGER_BOX}
						title={hideAnswer ? undefined : t("exchanger")}
						titleX={238}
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

				<g fill={PALETTE.navy}>
					<polygon points="283,218 283,234 290,226" />
					<polygon points="297,218 297,234 290,226" />
				</g>

				{!hideAnswer && (
					<g fontSize="11" fill={PALETTE.navy}>
						<text x="278" y="206" textAnchor="end">
							{t("valveFirstLine")}
						</text>
						<text x="278" y="219" textAnchor="end">
							{t("valveSecondLine")}
						</text>
						<text x="338" y="256" textAnchor="middle">
							{t("outlet")}
						</text>
					</g>
				)}
			</svg>
		</Stage>
	);
}
