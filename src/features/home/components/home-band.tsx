import type { ReactNode } from "react";

interface IHomeBandProps {
	eyebrow: string;
	title: string;
	/** The sentences under the title. */
	text?: ReactNode;
	/** Small plain facts under the text: category, today's goal, streak. */
	meta?: ReactNode;
	/** The buttons; the first is the primary one. */
	actions?: ReactNode;
}

/** The one dark surface of Početna: where the exam stands and the next step. */
export default function HomeBand({
	eyebrow,
	title,
	text,
	meta,
	actions,
}: IHomeBandProps) {
	return (
		<section
			aria-labelledby="home-band-title"
			className="relative overflow-hidden rounded-[1.1rem] bg-brand p-5 text-[#eaf3ff] sm:p-6 dark:ring-1 dark:ring-white/15"
		>
			<span
				aria-hidden="true"
				className="absolute -top-16 -right-10 size-56 rounded-full bg-[#ffb43c]/25 blur-3xl"
			/>

			<div className="relative lg:flex lg:items-end lg:justify-between lg:gap-8">
				<div className="min-w-0 lg:max-w-xl">
					<p className="font-mono text-[0.74rem] tracking-[0.2em] text-[#ffb43c] uppercase">
						{eyebrow}
					</p>
					<h2
						id="home-band-title"
						className="mt-2 font-serif text-[2rem] leading-tight text-white sm:text-4xl"
					>
						{title}
					</h2>
					{text && (
						<p className="mt-2 text-[1rem] leading-relaxed text-[#eaf3ff]/90">
							{text}
						</p>
					)}
					{meta && (
						<div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.9rem]">
							{meta}
						</div>
					)}
				</div>

				{actions && (
					<div className="mt-4 flex flex-col gap-2 sm:flex-row lg:mt-0 lg:shrink-0">
						{actions}
					</div>
				)}
			</div>
		</section>
	);
}
