import { useId, useState } from "react";
import { useTranslations } from "use-intl";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	readOption,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import LightsQuiz from "@/components/custom/visuals/ship-lights-viewer/lights-quiz";
import NightView from "@/components/custom/visuals/ship-lights-viewer/night-view";
import {
	TOW_LENGTHS,
	type TowLength,
} from "@/components/custom/visuals/ship-lights-viewer/tow-length";
import TowLengthDiagram from "@/components/custom/visuals/ship-lights-viewer/tow-length-diagram";
import {
	isVisibleFrom,
	sectorNotes,
	VESSEL_IDS,
	type VesselId,
	vesselLights,
} from "@/components/custom/visuals/ship-lights-viewer/vessel-lights";
import {
	VESSELS,
	type VesselGroup,
} from "@/components/custom/visuals/ship-lights-viewer/vessels";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import useProgress from "@/lib/progress/use-progress";
import VesselOrbit from "./vessel-orbit";

const FOCUSES = ["sectors", "power-driven", "sailing", "special"] as const;
const VIEWS = ["bow", "starboard", "port", "stern", "beam"] as const;
const MODES = ["explore", "quiz"] as const;

type View = (typeof VIEWS)[number];

interface IShipLightsViewerProps {
	/** Limits the vessel list to one group; "sectors" keeps every vessel and opens on the arcs. */
	focus?: (typeof FOCUSES)[number];
	vessel?: VesselId;
	/** "beam" is the starboard side. */
	view?: View;
	mode?: (typeof MODES)[number];
	/** Length of the tow of the tug: "short" is 200 m or less, "long" is over 200 m. Opens on the tug when no vessel is given. */
	tow?: TowLength;
	/** Question media: the lights from the given view only, with no vessel name or arcs. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IShipLightsViewerProps {
	return {
		focus: readOption(props, "focus", FOCUSES),
		vessel: readOption(props, "vessel", VESSEL_IDS),
		view: readOption(props, "view", VIEWS),
		mode: readOption(props, "mode", MODES),
		tow: readOption(props, "tow", TOW_LENGTHS),
		hideAnswer: readBoolean(props, "hideAnswer"),
	};
}

const VIEW_BEARINGS: Record<View, number> = {
	bow: 0,
	starboard: 90,
	beam: 90,
	stern: 180,
	port: 270,
};

export default function ShipLightsViewer({
	focus,
	vessel,
	view,
	mode = "explore",
	tow,
	hideAnswer = false,
}: IShipLightsViewerProps) {
	const t = useTranslations("visuals.ship-lights-viewer");
	const selectId = useId();
	const { level } = useProgress();
	const startVessel = vessel ?? (tow ? "towing" : undefined);
	const [choice, setVesselId] = useState<VesselId>();
	const vesselId = choice ?? startVessel ?? defaultVessel(focus, level === "A");
	const [towLength, setTowLength] = useState<TowLength>(tow ?? "short");
	const [bearing, setBearing] = useState(
		view ? VIEW_BEARINGS[view] : hideAnswer ? 0 : 45,
	);
	if (hideAnswer) {
		return (
			<div className="rounded-2xl bg-[#04142e] p-3">
				<NightView
					vessel={vesselId}
					bearing={bearing}
					tow={towLength}
					hideTowSignals
					lightsOnly
					label={t("nightView.hiddenLabel")}
				/>
			</div>
		);
	}

	if (mode === "quiz") {
		return <LightsQuiz />;
	}

	const { listed, groups } = vesselOptions(focus, startVessel);
	const towing = vesselId === "towing";
	const mastheadsVisible = vesselLights(vesselId, towLength).some(
		(shipLight) =>
			shipLight.kind === "masthead" && isVisibleFrom(shipLight, bearing),
	);
	const viewLabel = t("viewLabel", {
		name: t(`vessels.${vesselId}.name`),
		tow: towing ? towLength : "none",
		degrees: String(Math.round(bearing)),
	});

	return (
		<div className="space-y-4">
			<div className="flex flex-col gap-2">
				<Label htmlFor={selectId} className="text-[0.82rem] font-semibold">
					{t("vesselLabel")}
				</Label>
				<Select
					value={vesselId}
					onValueChange={(next) => setVesselId(next as VesselId)}
				>
					<SelectTrigger
						id={selectId}
						className="min-h-11 w-full rounded-xl border-ink/20 bg-paper px-3 text-[0.92rem] shadow-none dark:bg-paper dark:hover:bg-paper"
					>
						<SelectValue />
					</SelectTrigger>

					<SelectContent>
						{groups.map((group) => (
							<SelectGroup key={group}>
								<SelectLabel>{t(`groups.${group}`)}</SelectLabel>
								{listed
									.filter((id) => VESSELS[id].group === group)
									.map((id) => (
										<SelectItem key={id} value={id} className="min-h-11">
											{t(`vessels.${id}.name`)}
										</SelectItem>
									))}
							</SelectGroup>
						))}
					</SelectContent>
				</Select>
			</div>

			{towing && (
				<OptionButtons
					label={t("towLengthLabel")}
					options={TOW_LENGTHS.map((value) => ({
						value,
						label: t(`tow.options.${value}`),
					}))}
					value={towLength}
					onChange={setTowLength}
				/>
			)}

			<VesselOrbit
				vesselId={vesselId}
				towLength={towLength}
				viewLabel={viewLabel}
				bearing={bearing}
				setBearing={setBearing}
			/>
			<StatusBox className="text-[0.9rem] leading-relaxed">
				<p className="font-serif text-lg">{t(`vessels.${vesselId}.name`)}</p>
				<p>
					{towing
						? t(`tow.descriptions.${towLength}`)
						: t(`vessels.${vesselId}.note`)}
				</p>
				{towing && (
					<>
						<p className="mt-1">{t("tow.otherLights")}</p>
						{!mastheadsVisible && (
							<p className="mt-1 text-ink/75">{t("tow.mastheadsHidden")}</p>
						)}
						<p className="mt-3 text-ink/75">{t("tow.howMeasured")}</p>
						<div className="mt-2 max-w-96">
							<TowLengthDiagram tow={towLength} />
						</div>
					</>
				)}
				{focus === "sectors" && (
					<p className="mt-1 text-ink/75">
						{sectorNotes(vesselId, towLength)
							.map((key) => t(`sectorsNote.${key}`))
							.join(" ")}
					</p>
				)}
			</StatusBox>
		</div>
	);
}
function vesselOptions(
	focus: IShipLightsViewerProps["focus"],
	startVessel: VesselId | undefined,
) {
	const focusGroups: VesselGroup[] =
		focus && focus !== "sectors"
			? [focus]
			: ["power-driven", "sailing", "special"];
	const listed = VESSEL_IDS.filter(
		(id) => focusGroups.includes(VESSELS[id].group) || id === startVessel,
	);
	// A starting vessel from outside the focus gets its own group, or the select would have no option for its value.
	const groups = [
		...new Set([...focusGroups, ...listed.map((id) => VESSELS[id].group)]),
	];
	return { listed, groups };
}
function defaultVessel(
	focus: IShipLightsViewerProps["focus"],
	small: boolean,
): VesselId {
	if (focus === "sailing" || focus === "special") {
		const matching = VESSEL_IDS.find((id) => VESSELS[id].group === focus);
		if (matching) return matching;
	}
	return small ? "power-under-7m" : "power-12-50m";
}
