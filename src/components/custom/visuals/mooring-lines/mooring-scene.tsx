import { useTranslations } from "use-intl";
import FourMooringScene from "@/components/custom/visuals/mooring-lines/four-mooring-scene";
import type { MooringMode } from "@/components/custom/visuals/mooring-lines/mooring-data";
import SideToScene from "@/components/custom/visuals/mooring-lines/side-to-scene";
import Stage from "@/components/custom/visuals/shared/offshore/stage";

interface IMooringSceneProps {
	mode: MooringMode;
	/** Question media: the drawing without the names of the lines. */
	hideAnswer: boolean;
}

export default function MooringScene({ mode, hideAnswer }: IMooringSceneProps) {
	const showNames = !hideAnswer;
	const t = useTranslations("visuals.mooring-lines");

	return (
		<Stage model={{ id: "mooring-lines", kind: mode }}>
			<svg
				viewBox={`0 0 340 ${mode === "side" ? 190 : 290}`}
				className="mx-auto block w-full max-w-md rounded-2xl"
				role="img"
				aria-label={
					hideAnswer ? t("hiddenSceneLabel") : t(`modes.${mode}.description`)
				}
			>
				{mode === "side" ? (
					<SideToScene showNames={showNames} />
				) : (
					<FourMooringScene
						end={mode === "four-buoy" ? "buoy" : "anchor"}
						showNames={showNames}
					/>
				)}
			</svg>
		</Stage>
	);
}
