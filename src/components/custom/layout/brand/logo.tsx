import BrandMark from "@/components/custom/layout/brand/brand-mark";
import Wordmark from "@/components/custom/layout/brand/wordmark";

// Literal class names, because Tailwind cannot read a breakpoint built at run time.
const SWITCH_CLASSES = {
	360: ["min-[360px]:hidden", "hidden min-[360px]:inline"],
	400: ["min-[400px]:hidden", "hidden min-[400px]:inline"],
} as const;

interface ILogoProps {
	/** The viewport width from which the wheel gets its name beside it; the wheel alone is narrower. */
	wordmarkFrom: keyof typeof SWITCH_CLASSES;
}

/** The logo of a header, 28 px high in both forms (32 px from md): the ship's wheel alone on a narrow phone, the wordmark above. */
export default function Logo({ wordmarkFrom }: ILogoProps) {
	const [markClass, wordmarkClass] = SWITCH_CLASSES[wordmarkFrom];

	return (
		<>
			<span className={markClass}>
				<BrandMark className="size-7 md:size-8" />
			</span>

			<span className={wordmarkClass}>
				<Wordmark />
			</span>
		</>
	);
}
