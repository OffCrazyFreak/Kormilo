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
import SectorDiagram from "@/components/custom/visuals/ship-lights-viewer/sector-diagram";
import {
	TOW_LENGTHS,
	type TowLength,
} from "@/components/custom/visuals/ship-lights-viewer/tow-length";
import TowLengthDiagram from "@/components/custom/visuals/ship-lights-viewer/tow-length-diagram";
import {
	isVisibleFrom,
	VESSEL_IDS,
	type VesselId,
	vesselLights,
} from "@/components/custom/visuals/ship-lights-viewer/vessel-lights";
import {
	VESSELS,
	type VesselGroup,
} from "@/components/custom/visuals/ship-lights-viewer/vessels";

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

const VIEW_OPTIONS = [
	{ value: "0", labelKey: "views.bow" },
	{ value: "90", labelKey: "views.starboard" },
	{ value: "270", labelKey: "views.port" },
	{ value: "180", labelKey: "views.stern" },
] as const;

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
	const sliderId = useId();
	const startVessel = vessel ?? (tow ? "towing" : undefined);
	const [vesselId, setVesselId] = useState<VesselId>(
		startVessel ?? "power-12-50m",
	);
	const [towLength, setTowLength] = useState<TowLength>(tow ?? "short");
	const [bearing, setBearing] = useState(view ? VIEW_BEARINGS[view] : 0);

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
				<label htmlFor={selectId} className="text-[0.82rem] font-semibold">
					{t("vesselLabel")}
				</label>
				<select
					id={selectId}
					value={vesselId}
					onChange={(event) => setVesselId(event.target.value as VesselId)}
					className="min-h-11 w-full rounded-xl border border-ink/20 bg-paper px-3 text-[0.92rem] outline-none focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60"
				>
					{groups.map((group) => (
						<optgroup key={group} label={t(`groups.${group}`)}>
							{listed
								.filter((id) => VESSELS[id].group === group)
								.map((id) => (
									<option key={id} value={id}>
										{t(`vessels.${id}.name`)}
									</option>
								))}
						</optgroup>
					))}
				</select>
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

			<OptionButtons
				label={t("viewpointLabel")}
				options={VIEW_OPTIONS.map(({ value, labelKey }) => ({
					value,
					label: t(labelKey),
				}))}
				value={String(bearing)}
				onChange={(value) => setBearing(Number(value))}
			/>

			<div className="grid gap-x-4 gap-y-2 rounded-2xl bg-[#04142e] p-3 text-[#eaf3ff] md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center">
				<NightView
					vessel={vesselId}
					bearing={bearing}
					tow={towLength}
					label={viewLabel}
				/>
				<div className="mx-auto w-full max-w-64">
					<SectorDiagram bearing={bearing} />
				</div>

				<div className="md:col-span-2">
					<label
						htmlFor={sliderId}
						className="flex justify-between text-[0.82rem]"
					>
						<span>{t("orbitSlider")}</span>
						<span className="font-mono">{Math.round(bearing)}°</span>
					</label>
					<input
						id={sliderId}
						type="range"
						min={0}
						max={359}
						value={bearing}
						onChange={(event) => setBearing(Number(event.target.value))}
						className="mt-1 w-full accent-[#ffb43c]"
					/>
				</div>
			</div>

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
					<p className="mt-1 text-ink/75">{t("sectorsNote")}</p>
				)}
			</StatusBox>
		</div>
	);
}
