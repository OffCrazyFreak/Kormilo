import { useState } from "react";
import FireJet, {
	type JetAim,
} from "@/components/custom/visuals/fire-wind/fire-jet";
import FirePlan from "@/components/custom/visuals/fire-wind/fire-plan";
import {
	FIRE_LOCAL,
	isInSmoke,
	PEOPLE_LOCAL,
	placeOnBoat,
} from "@/components/custom/visuals/fire-wind/fire-wind-geometry";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import {
	readBoolean,
	readNumber,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import { cn } from "@/lib/utils";

const VIEWS = ["wind", "jet"] as const;
type FireView = (typeof VIEWS)[number];

const HEADING_RANGE = { min: 0, max: 345, step: 15 };

export interface IFireWindProps {
	view?: FireView;
	/** Degrees clockwise from up that the bow points; the wind blows down the picture. */
	heading?: number;
	/** Question media: the drawing only, with no steps, verdicts or jet. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IFireWindProps {
	return {
		view: readOption(props, "view", VIEWS),
		heading: readNumber(props, "heading", HEADING_RANGE),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

export default function FireWind({
	view = "wind",
	heading,
	hideAnswer = false,
}: IFireWindProps) {
	const [selected, setSelected] = useState<FireView>(view);
	const [turn, setTurn] = useState(heading ?? 150);
	const [aim, setAim] = useState<JetAim>("base");

	const fire = placeOnBoat(FIRE_LOCAL, turn);
	const smoky = PEOPLE_LOCAL.some((local) =>
		isInSmoke(fire, placeOnBoat(local, turn)),
	);

	if (hideAnswer) {
		return selected === "jet" ? (
			<FireJet aim={undefined} label="Plamen na palubi i aparat za gašenje" />
		) : (
			<FirePlan
				heading={turn}
				hideAnswer
				label="Brodica odozgo s požarom na krmi, ljudima i smjerom vjetra"
			/>
		);
	}

	return (
		<div className="space-y-3">
			<OptionButtons
				label="Prikaz"
				options={[
					{ value: "wind", label: "Okreni brodicu" },
					{ value: "jet", label: "Kamo mlaz" },
				]}
				value={selected}
				onChange={setSelected}
			/>

			{selected === "wind" ? (
				<div className="space-y-2">
					<FirePlan
						heading={turn}
						hideAnswer={false}
						label={`Brodica odozgo, pramac pod kutom ${turn} stupnjeva. ${smoky ? "Dim ide prema ljudima." : "Vjetar odnosi dim od ljudi."}`}
					/>
					<label className="block text-[0.82rem]">
						<span className="mb-1 flex justify-between">
							<span>Okreni brodicu</span>
							<span className="font-mono">{turn}°</span>
						</span>
						<input
							type="range"
							{...HEADING_RANGE}
							value={turn}
							onChange={(event) => setTurn(Number(event.target.value))}
							className="h-11 w-full accent-[#0a63b0]"
						/>
					</label>
					<p
						aria-live="polite"
						className={cn(
							"rounded-2xl px-3 py-2 text-[0.9rem] font-medium text-white",
							smoky ? "bg-[#e0322b]" : "bg-[#14a05a]",
						)}
					>
						{smoky
							? "Vjetar nosi dim i plamen prema ljudima."
							: "Vjetar odnosi dim i plamen od ljudi."}
					</p>
					<p className="text-[0.82rem] text-ink/70">
						Požar je na krmi. Kad gori na pramcu, okreni krmu u vjetar.
					</p>
				</div>
			) : (
				<div className="space-y-2">
					<FireJet
						aim={aim}
						label={
							aim === "base"
								? "Mlaz aparata ide u podnožje plamena"
								: "Mlaz aparata ide u vrh plamena"
						}
					/>
					<OptionButtons
						label="Kamo ciljaš mlaz"
						options={[
							{ value: "base", label: "U podnožje" },
							{ value: "top", label: "U vrh" },
						]}
						value={aim}
						onChange={setAim}
					/>
					<p
						aria-live="polite"
						className={cn(
							"rounded-2xl px-3 py-2 text-[0.9rem] font-medium text-white",
							aim === "base" ? "bg-[#14a05a]" : "bg-[#e0322b]",
						)}
					>
						{aim === "base"
							? "Mlaz usmjeri u podnožje plamena."
							: "Ne u vrh plamena."}
					</p>
				</div>
			)}
		</div>
	);
}
