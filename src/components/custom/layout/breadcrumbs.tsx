import { Link, type LinkProps } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useTranslations } from "use-intl";

export interface IBreadcrumbItem {
	label: string;
	/** Where the step leads; the last step is the current page and has none. */
	link?: LinkProps;
}

interface IBreadcrumbsProps {
	items: IBreadcrumbItem[];
}

/** The trail from the learn screen down to the current page; each chevron follows its step, so a wrapped line never starts with one; the structured data of the same trail is in the route's head. */
export default function Breadcrumbs({ items }: IBreadcrumbsProps) {
	const t = useTranslations("common");

	return (
		<nav aria-label={t("breadcrumbLabel")} className="-ml-1 mb-2">
			<ol className="flex flex-wrap items-center text-[0.9rem]">
				{items.map(({ label, link }, index) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: the trail is fixed for a page and its labels can repeat
					<li key={index} className="flex min-w-0 items-center">
						{link ? (
							<Link
								{...link}
								className="inline-flex min-h-11 items-center rounded-lg px-1 font-semibold text-ocean hover:text-emphasis dark:text-[#4cc2ff]"
							>
								{label}
							</Link>
						) : (
							<span
								aria-current="page"
								className="truncate px-1 text-muted-foreground"
							>
								{label}
							</span>
						)}
						{index < items.length - 1 && (
							<ChevronRight
								className="mx-0.5 size-4 shrink-0 text-muted-foreground"
								aria-hidden="true"
							/>
						)}
					</li>
				))}
			</ol>
		</nav>
	);
}
