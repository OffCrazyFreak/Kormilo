import { useState } from "react";
import CourseSlider from "@/components/custom/visuals/compass-course-calculator/course-slider";
import {
	type OwnKind,
	orbitPose,
	zoneAt,
} from "@/components/custom/visuals/overtaking-zone/overtaking-geometry";
import OvertakingScene from "@/components/custom/visuals/overtaking-zone/overtaking-scene";
import OvertakingVerdict from "@/components/custom/visuals/overtaking-zone/overtaking-verdict";

interface IPositionModeProps {
	startAngle: number;
	ownKind: OwnKind;
}

/** Slide your boat around the other vessel and see whether that position makes you the overtaking vessel. */
export default function PositionMode({
	startAngle,
	ownKind,
}: IPositionModeProps) {
	const [angle, setAngle] = useState(startAngle);
	const zone = zoneAt(angle);

	return (
		<div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start">
			<div className="space-y-2">
				<OvertakingScene
					own={orbitPose(angle)}
					ownKind={ownKind}
					showLane={false}
					showLabels
					label={`Tvoja brodica je na ${angle}° od pramca drugog plovila, u smjeru kazaljke na satu. Osjenčana je zona pretjecanja, više od 22,5° iza njegove poprečnice.`}
				/>
				<CourseSlider
					label="Tvoj položaj oko drugog plovila"
					value={angle}
					min={0}
					max={359}
					display={`${angle}° od pramca`}
					onChange={setAngle}
				/>
			</div>
			<OvertakingVerdict verdict={zone} ownKind={ownKind} />
		</div>
	);
}
