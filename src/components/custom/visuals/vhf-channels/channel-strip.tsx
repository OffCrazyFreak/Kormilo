import { useTranslations } from "use-intl";
import ChannelChip from "@/components/custom/visuals/vhf-channels/channel-chip";
import {
	LOWER_ROWS,
	UPPER_ROWS,
} from "@/components/custom/visuals/vhf-channels/channel-data";

interface IChannelStripProps {
	selected: number;
	onSelect: (channel: number) => void;
}

function Rows({
	rows,
	selected,
	onSelect,
}: IChannelStripProps & { rows: readonly (readonly number[])[] }) {
	return (
		<div className="grid gap-2">
			{rows.map((row) => (
				<div key={row[0]} className="grid grid-cols-10 gap-2">
					{row.map((channel) => (
						<ChannelChip
							key={channel}
							channel={channel}
							selected={channel === selected}
							onSelect={onSelect}
						/>
					))}
				</div>
			))}
		</div>
	);
}

/** The labelled strip: channels 1 to 28, the empty stretch, channels 60 to 88. */
export default function ChannelStrip({
	selected,
	onSelect,
}: IChannelStripProps) {
	const t = useTranslations("visuals.vhf-channels.strip");

	return (
		<div className="space-y-3">
			<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
				{t("lower")}
			</p>
			<Rows rows={LOWER_ROWS} selected={selected} onSelect={onSelect} />

			<div
				className="flex min-h-14 items-center justify-center rounded-lg border border-dashed border-ink/35 px-3 text-center text-[0.85rem] text-ink/80"
				style={{
					backgroundImage:
						"repeating-linear-gradient(135deg, rgba(0,44,120,0.08) 0 6px, transparent 6px 12px)",
				}}
			>
				{t("gap")}
			</div>

			<p className="font-mono text-[0.72rem] tracking-[0.14em] text-ocean uppercase">
				{t("upper")}
			</p>
			<Rows rows={UPPER_ROWS} selected={selected} onSelect={onSelect} />
		</div>
	);
}
