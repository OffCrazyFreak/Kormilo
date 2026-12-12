import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ISettingRowProps {
	title: string;
	description?: string;
	/** The id of the control on the right, so the title is its label. */
	controlId?: string;
	/** The control sits under the title instead of beside it. */
	stacked?: boolean;
	children?: ReactNode;
}

/** One line of a settings section: the title and its hint on the left, the control or its current value on the right. */
export default function SettingRow({
	title,
	description,
	controlId,
	stacked = false,
	children,
}: ISettingRowProps) {
	const TitleTag = controlId ? "label" : "p";

	return (
		<div
			className={cn(
				"flex min-h-14 gap-x-4 gap-y-2 py-3",
				stacked ? "flex-col" : "items-center justify-between",
			)}
		>
			<div className="min-w-0">
				<TitleTag
					htmlFor={controlId}
					className="block text-[0.95rem] leading-6 font-semibold"
				>
					{title}
				</TitleTag>

				{description && (
					<p className="text-[0.85rem] leading-snug text-muted-foreground">
						{description}
					</p>
				)}
			</div>

			{children && (
				<div className={stacked ? undefined : "shrink-0"}>{children}</div>
			)}
		</div>
	);
}
