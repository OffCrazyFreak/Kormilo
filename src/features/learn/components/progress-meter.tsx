import type { ReactNode } from "react";

interface IProgressMeterProps {
	done: number;
	total: number;
	/** False until local progress is read, so the server and the first paint show an empty meter. */
	ready: boolean;
	/** Sits beside the count, so a hint about the lessons shares its line. */
	badge?: ReactNode;
}

export default function ProgressMeter({
	done,
	total,
	ready,
	badge,
}: IProgressMeterProps) {
	const shown = ready ? done : 0;
	const share = total === 0 ? 0 : shown / total;

	return (
		<div>
			<div
				aria-hidden="true"
				className="h-1.5 overflow-hidden rounded-full bg-tint dark:bg-accent"
			>
				<div
					className="h-full rounded-full bg-[#00aef3] transition-[width] duration-500"
					style={{ width: `${share * 100}%` }}
				/>
			</div>

			<div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
				<p className="text-[0.8rem] text-muted-foreground">
					<span className={ready ? undefined : "invisible"}>
						{shown} od {total} lekcija
					</span>
				</p>

				{badge}
			</div>
		</div>
	);
}
