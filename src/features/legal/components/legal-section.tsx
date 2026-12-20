import type { ReactNode } from "react";

interface ILegalSectionProps {
	id: string;
	title: string;
	children: ReactNode;
}

export default function LegalSection({
	id,
	title,
	children,
}: ILegalSectionProps) {
	return (
		<section id={id} className="scroll-mt-24 border-t border-ink/10 pt-7">
			<h2 className="font-serif text-xl text-ink md:text-2xl">{title}</h2>
			<div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed text-ink/80 [&_a]:font-medium [&_a]:text-ocean [&_a]:underline [&_a]:underline-offset-2 [&_li]:pl-1 [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
				{children}
			</div>
		</section>
	);
}
