import { useTranslations } from "use-intl";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProgressSkeleton() {
	const t = useTranslations("progress");

	return (
		<div aria-busy="true" className="mt-8 space-y-4">
			<span className="sr-only">{t("loading")}</span>
			<Skeleton className="h-72 rounded-[1rem]" />
			<Skeleton className="h-40 rounded-[0.9rem]" />
		</div>
	);
}
