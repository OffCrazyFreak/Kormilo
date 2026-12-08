import { useTranslations } from "use-intl";
import type { SignalMark } from "@/components/custom/visuals/manoeuvre-signals/passing-signals";
import { cn } from "@/lib/utils";

interface ISignalMarksProps {
	marks: readonly SignalMark[];
}

/** A signal drawn as dashes (long) and dots (short); the words are for screen readers. */
export default function SignalMarks({ marks }: ISignalMarksProps) {
	const t = useTranslations("visuals.manoeuvre-signals");

	if (marks.length === 0) {
		return <span className="text-[0.85rem] text-ink/70">{t("silence")}</span>;
	}

	return (
		<span
			role="img"
			aria-label={marks.map((mark) => t(`marks.${mark}`)).join(", ")}
		>
			<span className="inline-flex items-center gap-2" aria-hidden="true">
				{marks.map((mark, index) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: marks are a fixed list without ids
						key={index}
						className={cn(
							"inline-block h-2.5 rounded-full bg-ink",
							mark === "long" ? "w-7" : "w-2.5",
						)}
					/>
				))}
			</span>
		</span>
	);
}
