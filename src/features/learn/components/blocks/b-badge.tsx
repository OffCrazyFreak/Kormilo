import { useTranslations } from "use-intl";
export default function BBadge() {
	const t = useTranslations("learn");

	return (
		<span className="inline-flex items-center gap-2 font-mono text-[0.72rem] font-semibold tracking-[0.14em] text-ocean dark:text-[#4cc2ff]">
			<span className="grid size-5 place-items-center rounded-full bg-primary text-[0.7rem] text-primary-foreground">
				B
			</span>
			{t("blocks.forCategoryB")}
		</span>
	);
}
