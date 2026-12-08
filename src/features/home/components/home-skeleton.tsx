import { useTranslations } from "use-intl";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomeSkeleton() {
	const t = useTranslations("home");

	return (
		<div aria-busy="true" className="space-y-4">
			<span className="sr-only">{t("loading")}</span>
			<Skeleton className="h-9 w-56 rounded-xl" />
			<Skeleton className="h-48 rounded-[1rem]" />
			<Skeleton className="h-32 rounded-[0.9rem]" />
		</div>
	);
}
