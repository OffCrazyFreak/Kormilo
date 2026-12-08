const ITEMS = [
	{
		label: "Dupleks",
		swatch: "border-[#0a63b0] bg-[#0a63b0] dark:border-ocean",
	},
	{ label: "Simpleks", swatch: "force-light border-ink/35 bg-white" },
	{
		label: "16: pogibelj, sigurnost, pozivanje",
		swatch: "border-[#ffb43c] bg-[#ffb43c]",
	},
	{
		label: "70: samo DSC",
		swatch: "border-[#04142e] bg-[#04142e] dark:border-ink/60",
	},
];

export default function ChannelLegend() {
	return (
		<ul className="flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-[0.82rem]">
			{ITEMS.map((item) => (
				<li key={item.label} className="inline-flex items-center gap-1.5">
					<span
						className={`size-3.5 rounded border ${item.swatch}`}
						aria-hidden
					/>
					{item.label}
				</li>
			))}
		</ul>
	);
}
