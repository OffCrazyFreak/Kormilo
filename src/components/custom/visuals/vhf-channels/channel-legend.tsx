import { useTranslations } from "use-intl";

const ITEMS = [
	{
		id: "duplex",
		swatch: "border-[#0a63b0] bg-[#0a63b0] dark:border-ocean",
	},
	{ id: "simplex", swatch: "force-light border-ink/35 bg-white" },
	{
		id: "distress",
		swatch: "border-[#ffb43c] bg-[#ffb43c]",
	},
	{
		id: "dsc",
		swatch: "border-[#04142e] bg-[#04142e] dark:border-ink/60",
	},
] as const;

export default function ChannelLegend() {
	const t = useTranslations("visuals.vhf-channels.legend");

	return (
		<ul className="flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-[0.82rem]">
			{ITEMS.map((item) => (
				<li key={item.id} className="inline-flex items-center gap-2">
					<span
						className={`size-3.5 rounded border ${item.swatch}`}
						aria-hidden
					/>
					{t(item.id)}
				</li>
			))}
		</ul>
	);
}
