import type { ReactNode } from "react";

interface IDangerRowProps {
	title: string;
	description: ReactNode;
	/** The button that opens the confirm dialog. */
	children: ReactNode;
}

/** The only surface on the settings page: a soft red tint, last and apart from the other rows. */
export default function DangerRow({
	title,
	description,
	children,
}: IDangerRowProps) {
	return (
		<div className="flex flex-col items-start gap-3 rounded-2xl bg-destructive/10 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
			<div className="min-w-0">
				<p className="text-[0.95rem] leading-6 font-semibold text-destructive dark:text-red-400">
					{title}
				</p>
				<p className="text-[0.85rem] leading-snug text-muted-foreground">
					{description}
				</p>
			</div>

			<div className="shrink-0">{children}</div>
		</div>
	);
}
