import { useTranslations } from "use-intl";
import AreaIcon from "@/components/custom/content/area-icon";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { AreaSlug, IArea } from "@/content/types";
import { cn } from "@/lib/utils";

interface IAreaChoice {
	area: IArea;
	count: number;
}

interface IAreaChoiceListProps {
	choices: IAreaChoice[];
	value: AreaSlug | undefined;
	onChange: (area: AreaSlug) => void;
}

export default function AreaChoiceList({
	choices,
	value,
	onChange,
}: IAreaChoiceListProps) {
	const t = useTranslations("practice");

	function handleChange(picked: string) {
		const choice = choices.find(({ area }) => area.slug === picked);

		if (choice) {
			onChange(choice.area.slug);
		}
	}

	return (
		<fieldset className="min-w-0">
			<legend className="text-[0.95rem] font-semibold">
				{t("modeSheet.area")}
			</legend>

			<RadioGroup
				aria-label={t("modeSheet.area")}
				value={value ?? ""}
				onValueChange={handleChange}
				className="mt-2 gap-2"
			>
				{choices.map(({ area, count }) => {
					const chosen = area.slug === value;

					return (
						<label
							key={area.slug}
							className={cn(
								"flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 px-3 py-2 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
								chosen
									? "border-emphasis bg-tint dark:bg-accent"
									: "border-border bg-card hover:border-ocean/45 dark:hover:border-[#4cc2ff]/50",
							)}
						>
							<RadioGroupItem value={area.slug} className="sr-only" />
							<AreaIcon
								name={area.icon}
								className="size-5 shrink-0 text-ocean dark:text-[#4cc2ff]"
							/>
							<span className="min-w-0 flex-1 text-[0.95rem] leading-snug font-semibold">
								{area.title}
							</span>
							<span className="shrink-0 text-[0.82rem] text-muted-foreground">
								{count}
							</span>
						</label>
					);
				})}
			</RadioGroup>
		</fieldset>
	);
}
