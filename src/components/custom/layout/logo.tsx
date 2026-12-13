import BrandMark from "@/components/custom/layout/brand-mark";
import Wordmark from "@/components/custom/layout/wordmark";

// Literal class names, because Tailwind cannot read a breakpoint built at run time.
const SWITCH_CLASSES = {
	360: ["min-[360px]:hidden", "hidden min-[360px]:inline"],
	400: ["min-[400px]:hidden", "hidden min-[400px]:inline"],
} as const;

interface ILogoProps {
	/** The viewport width from which the wheel gets its name beside it; the wheel alone is narrower. */
	wordmarkFrom: keyof typeof SWITCH_CLASSES;
}

/** The logo of a header, 32 px high in both forms (40 px from lg): the ship's wheel alone on a narrow phone, the wordmark above. */
export default function Logo({ wordmarkFrom }: ILogoProps) {
	const [markClass, wordmarkClass] = SWITCH_CLASSES[wordmarkFrom];

	return (
		<>
			<span className={markClass}>
				<BrandMark className="size-8 lg:size-10" />
			</span>

			<span className={wordmarkClass}>
				<Wordmark />
			</span>
		</>
	);
}
