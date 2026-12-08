import {
	LOWER_ROWS,
	UPPER_ROWS,
} from "@/components/custom/visuals/vhf-channels/channel-data";

/** For questions: the same strip with only numbers, no colours, legend, headings or text in the gap. */
export default function ChannelBlankStrip() {
	return (
		<div className="space-y-3">
			{[LOWER_ROWS, null, UPPER_ROWS].map((rows) =>
				rows ? (
					<div key={rows[0]?.[0]} className="grid gap-1.5">
						{rows.map((row) => (
							<div key={row[0]} className="grid grid-cols-10 gap-1.5">
								{row.map((channel) => (
									<span
										key={channel}
										className="flex min-h-11 items-center justify-center rounded-lg border border-ink/35 bg-white font-mono text-[0.8rem] dark:bg-paper"
									>
										{channel}
									</span>
								))}
							</div>
						))}
					</div>
				) : (
					<div
						key="gap"
						aria-hidden
						className="min-h-14 rounded-lg border border-dashed border-ink/35"
						style={{
							backgroundImage:
								"repeating-linear-gradient(135deg, rgba(0,44,120,0.08) 0 6px, transparent 6px 12px)",
						}}
					/>
				),
			)}
		</div>
	);
}
