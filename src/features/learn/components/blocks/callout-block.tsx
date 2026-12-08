import {
	Bookmark,
	History,
	type LucideIcon,
	PenLine,
	TriangleAlert,
} from "lucide-react";
import type { ReactNode } from "react";
import { useTranslations } from "use-intl";
import { cn } from "@/lib/utils";

type CalloutKind = "remember" | "warning" | "example" | "source-note";

interface ICalloutBlockProps {
	kind: CalloutKind;
	title?: string;
	children: ReactNode;
}

const CALLOUTS: Record<
	CalloutKind,
	{
		labelKey: "remember" | "warning" | "example" | "sourceNote";
		icon: LucideIcon;
		className: string;
		iconClassName: string;
	}
> = {
	remember: {
		labelKey: "remember",
		icon: Bookmark,
		className: "border-[#00aef3]/45 bg-tint dark:bg-accent",
		iconClassName: "text-ocean dark:text-[#4cc2ff]",
	},
	warning: {
		labelKey: "warning",
		icon: TriangleAlert,
		className: "border-[#ffb43c]/70 bg-[#fff6e6] dark:bg-[#3a2a0c]",
		iconClassName: "text-[#a35f00] dark:text-[#ffd48a]",
	},
	example: {
		labelKey: "example",
		icon: PenLine,
		className: "border-dashed border-ocean/40 bg-card",
		iconClassName: "text-ocean dark:text-[#4cc2ff]",
	},
	"source-note": {
		labelKey: "sourceNote",
		icon: History,
		className: "border-border bg-muted",
		iconClassName: "text-muted-foreground",
	},
};

export default function CalloutBlock({
	kind,
	title,
	children,
}: ICalloutBlockProps) {
	const t = useTranslations("learn.blocks");
	const { labelKey, icon: Icon, className, iconClassName } = CALLOUTS[kind];
	const label = t(labelKey);

	return (
		<div
			role="note"
			aria-label={label}
			className={cn("rounded-2xl border-2 p-4", className)}
		>
			<p
				className={cn(
					"flex items-center gap-2 font-mono text-[0.74rem] font-semibold tracking-[0.16em]",
					iconClassName,
				)}
			>
				<Icon className="size-4" aria-hidden="true" />
				{label.toUpperCase()}
			</p>

			{title && <h2 className="mt-2 font-semibold">{title}</h2>}

			<div className="mt-2 text-[1rem] leading-relaxed">{children}</div>
		</div>
	);
}
