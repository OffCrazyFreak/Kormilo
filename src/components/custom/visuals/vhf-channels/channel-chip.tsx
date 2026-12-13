import { useTranslations } from "use-intl";
import {
	type ChannelKind,
	channelKind,
} from "@/components/custom/visuals/vhf-channels/channel-data";
import { cn } from "@/lib/utils";

const KIND_STYLE: Record<ChannelKind, string> = {
	duplex: "border-[#0a63b0] bg-[#0a63b0] text-white dark:border-ocean",
	simplex: "force-light border-ink/35 bg-white text-ink",
	distress: "border-[#ffb43c] bg-[#ffb43c] font-bold text-[#04142e]",
	dsc: "border-[#04142e] bg-[#04142e] font-bold text-[#ffb43c] dark:border-ink/60",
};

interface IChannelChipProps {
	channel: number;
	selected: boolean;
	onSelect: (channel: number) => void;
}

export default function ChannelChip({
	channel,
	selected,
	onSelect,
}: IChannelChipProps) {
	const t = useTranslations("visuals.vhf-channels");

	return (
		<button
			type="button"
			aria-pressed={selected}
			aria-label={t("chipLabel", { channel })}
			onClick={() => onSelect(channel)}
			className={cn(
				"min-h-11 min-w-0 rounded-lg border font-mono text-[0.8rem] focus-visible:outline-hidden focus-visible:ring-[3px] focus-visible:ring-[#00aef3]/60",
				KIND_STYLE[channelKind(channel)],
				selected && "ring-[3px] ring-[#00aef3]",
			)}
		>
			{channel}
		</button>
	);
}
