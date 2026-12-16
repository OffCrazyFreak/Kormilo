import { useTranslations } from "use-intl";
import DimensionArrow from "@/components/custom/visuals/boat-dimensions/dimension-arrow";
import {
	DIMENSIONS,
	type DimensionId,
} from "@/components/custom/visuals/boat-dimensions/dimensions";
import Viewport from "@/components/custom/visuals/shared/stage/viewport";
import { PALETTE } from "@/components/custom/visuals/shared/visual-palette";
import { measure } from "./measure";

interface IDimensionDrawingProps {
	/** The dimension to emphasise; with none, every arrow is shown at full strength. */
	focus?: DimensionId;
	showLabels: boolean;
	label: string;
}

const PROFILE = "M40 52 Q160 56 292 40 Q272 74 238 92 L52 92 Z";
const PLAN =
	"M36 22 L36 78 Q150 82 220 72 Q290 62 308 50 Q290 38 220 28 Q150 18 36 22 Z";

/** A small boat from the side and from above with the four main dimensions drawn as arrows. */
export default function DimensionDrawing({
	focus,
	showLabels,
	label,
}: IDimensionDrawingProps) {
	const t = useTranslations("visuals.boat-dimensions");

	function active(id: DimensionId) {
		return focus === undefined || focus === id;
	}

	function text(id: DimensionId) {
		return showLabels ? t(`dimensions.${id}.name`) : undefined;
	}

	return (
		<Viewport
			label={label}
			disabled={!showLabels}
			draw={(s) => measure(s, focus, text)}
		>
			<svg
				viewBox="0 0 320 262"
				className="block w-full rounded-2xl"
				role="img"
				aria-label={label}
			>
				<rect width="320" height="262" fill={PALETTE.foam} />

				<rect y="72" width="320" height="50" fill={PALETTE.sea} />
				<path
					d={PROFILE}
					fill="white"
					stroke={PALETTE.navy}
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
				<path
					d="M150 52 L172 34 L188 34 L192 52"
					fill="none"
					stroke={PALETTE.navy}
					strokeWidth="2.5"
					strokeLinejoin="round"
				/>
				<rect
					y="72"
					width="320"
					height="50"
					fill={PALETTE.sky}
					opacity="0.28"
				/>
				<line
					x1="0"
					x2="320"
					y1="72"
					y2="72"
					stroke={PALETTE.ocean}
					strokeWidth="1.5"
				/>
				<text x="296" y="68" fontSize="9" fill={PALETTE.ocean} textAnchor="end">
					{t("waterline")}
				</text>
				<text x="64" y="106" fontSize="9" fill={PALETTE.mute}>
					{t("keel")}
				</text>

				<DimensionArrow
					x1={110}
					y1={92}
					x2={110}
					y2={53}
					color={DIMENSIONS.visina.color}
					label={text("visina")}
					labelDx={-8}
					labelDy={-6}
					labelAnchor="end"
					active={active("visina")}
				/>
				<DimensionArrow
					x1={216}
					y1={72}
					x2={216}
					y2={92}
					color={DIMENSIONS.gaz.color}
					label={text("gaz")}
					labelDx={8}
					labelDy={4}
					labelAnchor="start"
					active={active("gaz")}
				/>

				<rect y="130" width="320" height="132" fill={PALETTE.sea} />
				<g transform="translate(0 150)">
					<path
						d={PLAN}
						fill="white"
						stroke={PALETTE.navy}
						strokeWidth="2.5"
						strokeLinejoin="round"
					/>
				</g>

				<DimensionArrow
					x1={100}
					y1={172}
					x2={100}
					y2={230}
					color={DIMENSIONS.sirina.color}
					label={text("sirina")}
					labelDx={8}
					labelDy={4}
					labelAnchor="start"
					active={active("sirina")}
				/>
				<DimensionArrow
					x1={36}
					y1={248}
					x2={308}
					y2={248}
					color={DIMENSIONS.duljina.color}
					label={text("duljina")}
					labelDy={-6}
					active={active("duljina")}
				/>
			</svg>
		</Viewport>
	);
}
