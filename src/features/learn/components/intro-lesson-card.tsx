import { Link } from "@tanstack/react-router";
import { CircleCheck, Compass } from "lucide-react";
import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";

interface IIntroLessonCardProps {
	lesson: ILesson;
	done: boolean;
}

/** The intro lesson as the first card of the chapter grid, shaped like an area card. */
export default function IntroLessonCard({
	lesson,
	done,
}: IIntroLessonCardProps) {
	const t = useTranslations("learn");

	return (
		<Link
			to="/lekcije/$area/$lesson"
			params={{ area: lesson.area, lesson: lesson.slug }}
			className="flex h-full flex-col rounded-[0.9rem] border border-border bg-card p-4 text-foreground focus-visible:outline-hidden transition-colors hover:border-ocean/40 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 dark:hover:border-[#4cc2ff]/50"
		>
			<span className="flex items-start gap-3">
				<span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
					<Compass className="size-5" aria-hidden="true" />
				</span>

				<span className="min-w-0">
					<span className="block font-semibold leading-snug">
						{lesson.title}
					</span>
					<span className="mt-1 block text-[0.88rem] leading-snug text-muted-foreground">
						{lesson.summary}
					</span>
				</span>
			</span>

			<span className="mt-auto flex items-center gap-2 pt-4 text-[0.8rem] text-muted-foreground">
				{done ? (
					<>
						<CircleCheck className="size-3.5 text-ocean" aria-hidden="true" />
						{t("done")}
					</>
				) : (
					t("minutes", { minutes: lesson.minutes })
				)}
			</span>
		</Link>
	);
}
