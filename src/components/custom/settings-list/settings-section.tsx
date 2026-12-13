import type { ReactNode } from "react";

interface ISettingsSectionProps {
	id: string;
	title: string;
	hint?: string;
	/** Rows of the section; the hairlines between them come from here. */
	children?: ReactNode;
	/** Sits under the rows, outside the hairlines, such as the danger row. */
	footer?: ReactNode;
}

/** A heading with divided rows on the page background: no card around them. A section may hold only its footer. */
export default function SettingsSection({
	id,
	title,
	hint,
	children,
	footer,
}: ISettingsSectionProps) {
	const titleId = `${id}-title`;

	return (
		<section id={id} aria-labelledby={titleId} className="scroll-mt-24">
			<h2 id={titleId} className="font-serif text-xl lg:text-[1.3rem]">
				{title}
			</h2>

			{hint && (
				<p className="mt-1 text-[0.85rem] text-muted-foreground">{hint}</p>
			)}

			{children && (
				<div className="mt-3 divide-y divide-border border-y border-border">
					{children}
				</div>
			)}

			{footer && <div className={children ? "mt-4" : "mt-3"}>{footer}</div>}
		</section>
	);
}
