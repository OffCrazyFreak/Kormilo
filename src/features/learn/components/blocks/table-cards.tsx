import { useTranslations } from "use-intl";

interface ITableCardsProps {
	caption?: string;
	columns: string[];
	rows: string[][];
}

/** The phone layout of a table: one card per row, so nothing scrolls sideways. */
export default function TableCards({
	caption,
	columns,
	rows,
}: ITableCardsProps) {
	const t = useTranslations("learn");
	// With two columns the title already says what the value is, so a label would only repeat the header.
	const labelled = columns.length > 2;

	return (
		<section
			aria-label={caption ?? t("blocks.table")}
			className="overflow-hidden rounded-2xl border border-border bg-card sm:hidden"
		>
			{caption && <h2 className="px-3 pt-3 pb-2 font-semibold">{caption}</h2>}

			<ul className="list-none p-0">
				{rows.map(([title, ...values], rowIndex) => (
					<li
						// biome-ignore lint/suspicious/noArrayIndexKey: static lesson content, never reordered
						key={rowIndex}
						className="border-t border-border px-3 py-2.5"
					>
						<p className="font-semibold">{title}</p>

						<dl className="mt-1 space-y-1 text-[0.94rem]">
							{values.map((value, index) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: static lesson content, never reordered
								<div key={index}>
									{labelled && (
										<dt className="text-[0.8rem] font-medium text-muted-foreground">
											{columns[index + 1]}
										</dt>
									)}
									<dd>{value}</dd>
								</div>
							))}
						</dl>
					</li>
				))}
			</ul>
		</section>
	);
}
