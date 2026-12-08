import { CarFront } from "lucide-react";
import { useTranslations } from "use-intl";
import useLessonExempt from "@/features/learn/hooks/use-lesson-exempt";

interface IExemptLessonNoteProps {
	lessonSlug: string;
}

/** Tells a learner with a driving licence, at the top of a first-aid lesson, that the exam does not ask it. */
export default function ExemptLessonNote({
	lessonSlug,
}: IExemptLessonNoteProps) {
	const t = useTranslations("learn");
	const exempt = useLessonExempt(lessonSlug);

	if (!exempt) {
		return null;
	}

	return (
		<p className="mt-4 flex gap-3 rounded-2xl border border-dashed border-emerald-700/40 bg-emerald-50/60 p-4 text-[0.95rem] leading-relaxed dark:border-emerald-400/30 dark:bg-emerald-950/20">
			<CarFront
				className="mt-1 size-5 shrink-0 text-emerald-700 dark:text-emerald-300"
				aria-hidden="true"
			/>
			<span>{t("exemptNote")}</span>
		</p>
	);
}
