import { useTranslations } from "use-intl";
import { Skeleton } from "@/components/ui/skeleton";

/** Placeholders in the shape of the loaded page: flat sections split by hairlines, two columns from lg. */
export default function ProgressSkeleton() {
	const t = useTranslations("progress");

	return (
		<div
			aria-busy="true"
			className="mt-8 lg:grid lg:grid-cols-2 lg:items-start"
		>
			<span className="sr-only">{t("loading")}</span>

			<div className="space-y-3 lg:pr-8">
				<Skeleton className="h-6 w-2/5" />
				<Skeleton className="h-10 w-3/5" />
				<Skeleton className="h-64 w-full" />
				<Skeleton className="h-12 w-full rounded-full" />
			</div>

			<div className="mt-8 space-y-3 border-t border-border pt-8 lg:mt-0 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
				<Skeleton className="h-6 w-2/5" />
				<Skeleton className="h-32 w-full" />
				<Skeleton className="h-6 w-2/5" />
				<Skeleton className="h-20 w-full" />
			</div>
		</div>
	);
}
