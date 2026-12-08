import { useState } from "react";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import ChannelBlankStrip from "@/components/custom/visuals/vhf-channels/channel-blank-strip";
import { channelInfo } from "@/components/custom/visuals/vhf-channels/channel-data";
import ChannelLegend from "@/components/custom/visuals/vhf-channels/channel-legend";
import ChannelStrip from "@/components/custom/visuals/vhf-channels/channel-strip";

interface IVhfChannelsProps {
	/** Set by the frame before the learner answers: the strip shows only numbers, with no labels. */
	hideAnswer?: boolean;
}

export function fromVisualProps(
	props: VisualProps | undefined,
): IVhfChannelsProps {
	return { hideAnswer: readBoolean(props, "hideAnswer") };
}

export default function VhfChannels({ hideAnswer = false }: IVhfChannelsProps) {
	const [selected, setSelected] = useState(16);

	if (hideAnswer) {
		return <ChannelBlankStrip />;
	}

	return (
		<div className="space-y-4">
			<ChannelLegend />
			<ChannelStrip selected={selected} onSelect={setSelected} />

			<StatusBox aria-live="polite">
				<p className="text-[0.92rem] leading-relaxed">
					{channelInfo(selected)}
				</p>
			</StatusBox>

			<p className="text-[0.82rem] text-ink/75">
				Kanali 27 i 28 imaju od 2019. i simpleks inačice 1027 i 1028 za govor.
			</p>
		</div>
	);
}
