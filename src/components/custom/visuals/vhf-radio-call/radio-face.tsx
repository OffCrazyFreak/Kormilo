import { ChevronDown, ChevronUp, Mic, Sun } from "lucide-react";
import { useTranslations } from "use-intl";
import type { ControlId } from "@/components/custom/visuals/vhf-radio-call/radio-controls";
import RadioKey from "@/components/custom/visuals/vhf-radio-call/radio-key";
import SquelchSlider from "@/components/custom/visuals/vhf-radio-call/squelch-slider";
import { cn } from "@/lib/utils";
import RadioStage from "./radio-stage";

export interface IRadioState {
	on: boolean;
	channel: number;
	power: "1 W" | "25 W";
	squelch: number;
	dualWatch: boolean;
	dim: boolean;
	transmitting: boolean;
}

interface IRadioFaceProps {
	state: IRadioState;
	highlight?: ControlId | null;
	onControl: (control: ControlId) => void;
	onChange: (state: IRadioState) => void;
}

const VALID_CHANNELS = [
	...Array.from({ length: 28 }, (_, index) => index + 1),
	...Array.from({ length: 29 }, (_, index) => index + 60),
].filter((channel) => channel !== 70);

function stepChannel(channel: number, direction: 1 | -1): number {
	const index = VALID_CHANNELS.indexOf(channel);

	return (
		VALID_CHANNELS[
			(index + direction + VALID_CHANNELS.length) % VALID_CHANNELS.length
		] ?? 16
	);
}

/** A fixed marine VHF set: amber display, channel keys, the 16 key, power switch, squelch and the covered DISTRESS key. */
export default function RadioFace({
	state,
	highlight,
	onControl,
	onChange,
}: IRadioFaceProps) {
	const t = useTranslations("visuals.vhf-radio-call.radio");

	function set(patch: Partial<IRadioState>, control: ControlId) {
		onChange({ ...state, ...patch });
		onControl(control);
	}

	return (
		<div className="rounded-[1rem] bg-[#1d2433] p-3 text-[#eaf3ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
			<RadioStage
				id="vhf-radio-call"
				radio={{
					text: state.on ? String(state.channel).padStart(2, "0") : t("off"),
					indicator: state.on
						? [state.power, state.dualWatch ? "DW 16" : ""].join(" ")
						: "",
					tx: state.on && state.transmitting,
					dim: state.dim,
					on: state.on,
					squelch: state.squelch,
				}}
			/>
			<p className="sr-only" aria-live="polite">
				{state.on
					? [
							t("channelPrefix"),
							state.channel,
							state.power,
							state.transmitting ? t("transmitIndicator") : "",
						].join(" ")
					: t("off")}
			</p>
			<div className="mt-3 grid grid-cols-4 gap-2">
				<RadioKey
					label={t("volumeKey")}
					active={highlight === "volume"}
					pressed={state.on}
					onClick={() =>
						set({ on: !state.on, channel: 16, transmitting: false }, "volume")
					}
				>
					{state.on ? "ON" : "OFF"}
				</RadioKey>
				<RadioKey
					label={t("channelUp")}
					active={highlight === "channel"}
					onClick={() =>
						set({ channel: stepChannel(state.channel, 1) }, "channel")
					}
				>
					<ChevronUp className="size-5" aria-hidden />
				</RadioKey>
				<RadioKey
					label={t("channelDown")}
					active={highlight === "channel"}
					onClick={() =>
						set({ channel: stepChannel(state.channel, -1) }, "channel")
					}
				>
					<ChevronDown className="size-5" aria-hidden />
				</RadioKey>
				<RadioKey
					label="16"
					active={highlight === "sixteen"}
					onClick={() => set({ channel: 16 }, "sixteen")}
					className="bg-[#e0322b] text-white"
				>
					16
				</RadioKey>
				<RadioKey
					label="1/25 W"
					active={highlight === "power"}
					onClick={() =>
						set({ power: state.power === "25 W" ? "1 W" : "25 W" }, "power")
					}
				>
					1/25
				</RadioKey>
				<RadioKey
					label={t("dualWatch")}
					active={highlight === "dual-watch"}
					pressed={state.dualWatch}
					onClick={() => set({ dualWatch: !state.dualWatch }, "dual-watch")}
				>
					{t("dualWatchKey")}
				</RadioKey>
				<RadioKey
					label={t("dimmer")}
					active={highlight === "dimmer"}
					pressed={state.dim}
					onClick={() => set({ dim: !state.dim }, "dimmer")}
				>
					<Sun className="size-4" aria-hidden />
				</RadioKey>
				<RadioKey
					label={t("distressLabel")}
					active={highlight === "distress"}
					onClick={() => onControl("distress")}
					className="border-2 border-dashed border-[#ff5a4a] bg-[#7a1d18] text-[0.62rem] text-white"
				>
					{t("distressKey")}
				</RadioKey>
			</div>

			<div
				className={cn(
					"mt-3 flex items-center gap-3 rounded-xl p-2",
					highlight === "squelch" && "ring-2 ring-[#ffb43c]",
				)}
			>
				<SquelchSlider
					value={state.squelch}
					onChange={(squelch) => set({ squelch }, "squelch")}
				/>
				<button
					type="button"
					onPointerDown={() => set({ transmitting: state.on }, "ptt")}
					onPointerUp={() => onChange({ ...state, transmitting: false })}
					onPointerCancel={() => onChange({ ...state, transmitting: false })}
					onBlur={() =>
						state.transmitting && onChange({ ...state, transmitting: false })
					}
					onPointerLeave={() =>
						state.transmitting && onChange({ ...state, transmitting: false })
					}
					onKeyDown={(event) =>
						event.key === " " && set({ transmitting: state.on }, "ptt")
					}
					onKeyUp={() => onChange({ ...state, transmitting: false })}
					aria-label={t("talkKey")}
					className={cn(
						"inline-flex size-12 items-center justify-center rounded-full bg-[#3a4253] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
						highlight === "ptt" && "ring-2 ring-[#ffb43c]",
						state.transmitting && "bg-[#e0322b]",
					)}
				>
					<Mic className="size-5" aria-hidden />
				</button>
			</div>
		</div>
	);
}
