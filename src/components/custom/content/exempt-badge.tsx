import { CarFront } from "lucide-react";
import { useTranslations } from "use-intl";
import { cn } from "@/lib/utils";

interface IExemptBadgeProps {
	/** "small" fits the meta line of a row, "normal" the chips under a lesson title. */
	size?: "small" | "normal";
}

/** "Uz vozačku se ne polaže": the first-aid parts a learner with a driving licence may skip. */
export default function ExemptBadge({ size = "normal" }: IExemptBadgeProps) {
	const t = useTranslations("content");

	return (
		<span
			className={cn(
				"inline-flex w-fit items-center gap-1 rounded-full bg-emerald-50 font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300",
				size === "normal"
					? "gap-2 px-3 py-1 text-[0.85rem]"
					: "px-2 py-px text-[0.72rem]",
			)}
		>
			<CarFront
				className={size === "normal" ? "size-3.5" : "size-3"}
				aria-hidden="true"
			/>
			{t("exemptBadge")}
		</span>
	);
}
