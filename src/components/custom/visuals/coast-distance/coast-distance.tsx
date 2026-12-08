import { useState } from "react";
import {
	DEFAULT_LENGTH,
	LENGTH_RANGE,
	lengthClass,
	minDistance,
	SPEED_LIMIT_KN,
	SPEED_ZONE_M,
} from "@/components/custom/visuals/coast-distance/coast-rules";
import CoastScene from "@/components/custom/visuals/coast-distance/coast-scene";
import LengthSlider from "@/components/custom/visuals/coast-distance/length-slider";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readNumber,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";

interface ICoastDistanceProps {
	/** Vessel length in metres to start with, 5 to 40. */
	length?: number;
	/** Question media: the coast, the zone lines and a boat, with no numbers or slider. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): ICoastDistanceProps {
	return {
		length: readNumber(props, "length", LENGTH_RANGE),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function CoastDistance({
	length = DEFAULT_LENGTH,
	hideAnswer = false,
}: ICoastDistanceProps) {
	const [value, setValue] = useState(length);
	const distance = minDistance(value);

	if (hideAnswer) {
		return (
			<CoastScene
				length={length}
				showLabels={false}
				label="Odozgo: obala na vrhu, a ispod nje u moru tri crte udaljenosti od obale i brodica"
			/>
		);
	}

	return (
		<div className="space-y-4">
			<LengthSlider value={value} onChange={setValue} />

			<div className="grid gap-4 md:grid-cols-2 md:items-start">
				<CoastScene
					length={value}
					minDistance={distance}
					showLabels
					label={`Odozgo: plovilo od ${value} m drži najmanje ${distance} m od obale, do ${SPEED_ZONE_M} m od obale plovi najviše ${SPEED_LIMIT_KN} čvorova, a glisira samo dalje od ${SPEED_ZONE_M} m`}
				/>

				<StatusBox className="space-y-3 text-[0.9rem] leading-relaxed">
					<p className="font-serif text-lg">
						Plovilo {lengthClass(value)}: najmanje {distance} m od obale
					</p>
					<ul className="list-disc space-y-1 pl-5">
						<li>
							Do {SPEED_ZONE_M} m od obale najviše {SPEED_LIMIT_KN} čvorova, ako
							nije drukčije propisano (čl. 50. st. 1).
						</li>
						<li>
							Glisiranje samo dalje od {SPEED_ZONE_M} m, gdje nije zabranjeno.
						</li>
						<li>
							Bliže smiješ samo radi uplovljavanja u luku ili isplovljavanja iz
							nje, sidrenja ili pristajanja, ili ako to zahtijeva oblik plovnog
							puta, uz toliko malu brzinu da možeš brzo skrenuti ili stati.
						</li>
					</ul>
					<p className="text-[0.8rem] text-ink/70">
						Sve se mjeri od obale. Ograda kupališta, sidrenje i privez imaju
						druge mjere, vidi tablicu i tekst lekcije. Brodica na crtežu nije u
						mjerilu. Izvor: Pravilnik o sigurnosti pomorske plovidbe (NN 52/25,
						izmjena NN 40/26).
					</p>
				</StatusBox>
			</div>
		</div>
	);
}
