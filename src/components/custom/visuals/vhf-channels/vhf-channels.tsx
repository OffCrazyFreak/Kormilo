import { useState } from "react";
import { useTranslations } from "use-intl";
import Stage from "@/components/custom/visuals/shared/offshore/stage";
import StatusBox from "@/components/custom/visuals/shared/status-box";
import {
	readBoolean,
	type VisualProps,
} from "@/components/custom/visuals/shared/visual-props";
import ChannelBlankStrip from "@/components/custom/visuals/vhf-channels/channel-blank-strip";
import { channelKind } from "@/components/custom/visuals/vhf-channels/channel-data";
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
	const t = useTranslations("visuals.vhf-channels");
	const [selected, setSelected] = useState(16);

	if (hideAnswer) {
		return <ChannelBlankStrip />;
	}

	const info = t(`info.${channelKind(selected)}`, { channel: selected });

	return (
		<div className="space-y-4">
			<Stage
				model={{ id: "vhf-channels", kind: String(selected).padStart(2, "0") }}
			/>
			<ChannelLegend />
			<ChannelStrip selected={selected} onSelect={setSelected} />

			<StatusBox aria-live="polite">
				<p className="text-[0.92rem] leading-relaxed">{info}</p>
			</StatusBox>

			<p className="text-[0.82rem] text-ink/75">{t("footnote")}</p>
		</div>
	);
}
