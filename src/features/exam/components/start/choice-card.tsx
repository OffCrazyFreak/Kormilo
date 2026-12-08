import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface IChoiceCardProps {
	value: string;
	checked: boolean;
	/** Short text in the round marker, such as "A"; a check replaces it when chosen. */
	marker: ReactNode;
	title: string;
	detail: string;
}

/** One radio row of the start screen, styled like the level sheet's choices; it belongs inside a RadioGroup. */
export default function ChoiceCard({
	value,
	checked,
	marker,
	title,
	detail,
}: IChoiceCardProps) {
	return (
		<label
			className={cn(
				"flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border-2 bg-card p-4 has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/60",
				checked
					? "border-primary bg-tint dark:bg-accent"
					: "border-border hover:border-ocean/45 dark:hover:border-[#4cc2ff]/50",
			)}
		>
			<RadioGroupItem value={value} className="sr-only" />

			<span
				aria-hidden="true"
				className={cn(
					"grid size-9 shrink-0 place-items-center rounded-full border-2 font-mono text-[0.85rem] font-semibold",
					checked
						? "border-primary bg-primary text-primary-foreground"
						: "border-ink/25 text-ocean dark:border-white/20 dark:text-[#4cc2ff]",
				)}
			>
				{checked ? <Check className="size-4" /> : marker}
			</span>

			<span className="min-w-0">
				<span className="block font-semibold">{title}</span>
				<span className="mt-0.5 block text-[0.9rem] leading-snug text-muted-foreground">
					{detail}
				</span>
			</span>
		</label>
	);
}
