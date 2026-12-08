import { Link } from "@tanstack/react-router";
import {
	ArrowRight,
	CircleCheck,
	ListChecks,
	NotebookText,
	RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AreaSlug, ILesson } from "@/content/types";

interface ILessonEndCardProps {
	lesson: ILesson;
	next: ILesson | undefined;
	/** The learner's area title, shown when the area is finished. */
	areaTitle: string | undefined;
	done: boolean;
	/** Runs when the learner follows the one forward link: it marks the lesson done. */
	onFinish: () => void;
	onUnread: () => void;
	/** Null for the intro lesson, which has no area cheat sheet. */
	cheatSheetArea: AreaSlug | null;
}

const FORWARD_LINK_CLASS =
	"mt-5 flex items-center gap-3 rounded-2xl bg-white/10 p-4 text-white outline-none hover:bg-white/15 hover:text-white focus-visible:ring-[3px] focus-visible:ring-[#00aef3]";

export default function LessonEndCard({
	lesson,
	next,
	areaTitle,
	done,
	onFinish,
	onUnread,
	cheatSheetArea,
}: ILessonEndCardProps) {
	return (
		<section
			aria-label="Kraj lekcije"
			className="rounded-[1rem] bg-brand dark:ring-1 dark:ring-white/15 p-5 text-[#eaf3ff] sm:p-7"
		>
			<p className="font-mono text-[0.74rem] tracking-[0.2em] text-[#ffb43c]">
				KRAJ LEKCIJE
			</p>

			{next ? (
				<Link
					to="/ucenje/$area/$lesson"
					params={{ area: next.area, lesson: next.slug }}
					onClick={onFinish}
					className={FORWARD_LINK_CLASS}
				>
					<span className="min-w-0 flex-1">
						<span className="block text-[0.8rem] text-[#eaf3ff]/75">
							Sljedeća lekcija, {next.minutes} min
						</span>
						<span className="mt-0.5 block font-semibold">{next.title}</span>
					</span>
					<ArrowRight className="size-5 shrink-0" aria-hidden="true" />
				</Link>
			) : (
				<Link to="/ucenje" onClick={onFinish} className={FORWARD_LINK_CLASS}>
					<span className="min-w-0 flex-1">
						<span className="block text-[0.8rem] text-[#eaf3ff]/75">
							{areaTitle ? `Područje gotovo: ${areaTitle}` : "Područje gotovo"}
						</span>
						<span className="mt-0.5 block font-semibold">Natrag na učenje</span>
					</span>
					<CircleCheck className="size-5 shrink-0" aria-hidden="true" />
				</Link>
			)}

			<div className="mt-3 flex flex-col gap-2 sm:flex-row">
				<Button
					asChild
					variant="secondary"
					className="h-12 rounded-full text-[0.95rem] font-semibold dark:bg-[#00aef3] dark:text-[#04142e] dark:hover:bg-[#4cc2ff]"
				>
					<Link
						to="/vjezba/serija"
						search={{
							mode: "podrucje",
							area: lesson.area,
							lesson: lesson.slug,
							length: 10,
						}}
					>
						<ListChecks className="size-4" aria-hidden="true" />
						Vježbaj ovu temu
					</Link>
				</Button>

				{cheatSheetArea && (
					<Button
						asChild
						variant="ghost"
						className="h-12 rounded-full text-[0.95rem] font-semibold text-[#eaf3ff] hover:bg-white/10 hover:text-white"
					>
						<Link
							to="/ucenje/$area"
							params={{ area: cheatSheetArea }}
							hash="brzi-pregled"
						>
							<NotebookText className="size-4" aria-hidden="true" />
							Brzi pregled područja
						</Link>
					</Button>
				)}

				{done && (
					<Button
						type="button"
						variant="ghost"
						onClick={onUnread}
						className="h-12 rounded-full text-[0.95rem] font-semibold text-[#eaf3ff] hover:bg-white/10 hover:text-white"
					>
						<RotateCcw className="size-4" aria-hidden="true" />
						Vrati u nepročitano
					</Button>
				)}
			</div>
		</section>
	);
}
