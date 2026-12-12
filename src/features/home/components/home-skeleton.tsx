import { useTranslations } from "use-intl";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomeSkeleton() {
	const t = useTranslations("home");

	return (
		<div aria-busy="true" className="space-y-8">
			<span className="sr-only">{t("loading")}</span>
			<Skeleton className="h-60 rounded-[1.1rem]" />
			<Skeleton className="h-7 w-40 rounded-xl" />
			<Skeleton className="h-24 rounded-xl" />
		</div>
	);
}
