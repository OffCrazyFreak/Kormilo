import FourMooringScene from "@/components/custom/visuals/mooring-lines/four-mooring-scene";
import {
	MODE_DESCRIPTIONS,
	type MooringMode,
} from "@/components/custom/visuals/mooring-lines/mooring-data";
import SideToScene from "@/components/custom/visuals/mooring-lines/side-to-scene";

interface IMooringSceneProps {
	mode: MooringMode;
	/** Question media: the drawing without the names of the lines. */
	hideAnswer: boolean;
}

export default function MooringScene({ mode, hideAnswer }: IMooringSceneProps) {
	const showNames = !hideAnswer;

	return (
		<svg
			viewBox={`0 0 340 ${mode === "side" ? 190 : 290}`}
			className="mx-auto block w-full max-w-md rounded-2xl"
			role="img"
			aria-label={
				hideAnswer
					? "Brodica vezana uz obalu, pogled odozgo."
					: MODE_DESCRIPTIONS[mode]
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
	);
}
