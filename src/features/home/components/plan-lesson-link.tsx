import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";

interface IPlanLessonLinkProps {
	lesson: ILesson;
	lessonsLeft: number;
}

/** The lesson in the last days: a sentence with a text link, not a button. */
export default function PlanLessonLink({
	lesson,
	lessonsLeft,
}: IPlanLessonLinkProps) {
	const t = useTranslations("home.plan");

	return (
		<>
			{t("lessonsLeft", { count: lessonsLeft })}{" "}
			<Link
				to="/ucenje/$area/$lesson"
				params={{ area: lesson.area, lesson: lesson.slug }}
				className="inline-flex min-h-11 items-center font-semibold text-[#0a63b0] underline underline-offset-2 dark:text-[#4cc2ff]"
			>
				{t("lessonLink", { title: lesson.title })}
			</Link>
		</>
	);
}
