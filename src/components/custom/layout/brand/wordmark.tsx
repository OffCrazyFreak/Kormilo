import BrandMark from "@/components/custom/layout/brand/brand-mark";

interface IWordmarkProps {
	className?: string;
}

export default function Wordmark({
	className = "text-[1.75rem] md:text-[2rem]",
}: IWordmarkProps) {
	return (
		<span
			className={`inline-flex items-center font-[Georgia,serif] font-bold leading-none text-[#05293b] dark:text-[#fffae8] ${className}`}
			data-wordmark
		>
			<span className="sr-only">Kormilo</span>
			<span aria-hidden="true" className="inline-flex items-center">
				K
				<BrandMark className="size-[0.665em] translate-y-[0.065em] text-inherit!" />
				rmilo
			</span>
		</span>
	);
}
