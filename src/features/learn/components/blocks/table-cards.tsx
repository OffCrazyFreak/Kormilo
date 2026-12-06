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
	// With two columns the title already says what the value is, so a label would only repeat the header.
	const labelled = columns.length > 2;

	return (
		<section
			aria-label={caption ?? "Tablica"}
			className="overflow-hidden rounded-2xl border border-border bg-card sm:hidden"
		>
			{caption && <h3 className="px-3 pt-3 pb-2 font-semibold">{caption}</h3>}

			<ul className="m-0 list-none p-0">
				{rows.map(([title, ...values], rowIndex) => (
					<li
						// biome-ignore lint/suspicious/noArrayIndexKey: static lesson content, never reordered
						key={rowIndex}
						className="border-t border-border px-3 py-2.5"
					>
						<p className="m-0 font-semibold">{title}</p>

						<dl className="m-0 mt-1 space-y-1 text-[0.94rem]">
							{values.map((value, index) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: static lesson content, never reordered
								<div key={index}>
									{labelled && (
										<dt className="text-[0.8rem] font-medium text-muted-foreground">
											{columns[index + 1]}
										</dt>
									)}
									<dd className="m-0">{value}</dd>
								</div>
							))}
						</dl>
					</li>
				))}
			</ul>
		</section>
	);
}
