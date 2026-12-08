import { useTranslations } from "use-intl";
import type { ILesson } from "@/content/types";
import CheatSheetLesson from "@/features/learn/components/cheat-sheet-lesson";

interface ICheatSheetProps {
	lessons: ILesson[];
}

export default function CheatSheet({ lessons }: ICheatSheetProps) {
	const t = useTranslations("learn");
	const withNotes = lessons.filter((lesson) => lesson.cheatSheet.length > 0);

	return (
		<section
			id="brzi-pregled"
			aria-labelledby="brzi-pregled-title"
			className="scroll-mt-20 rounded-[1rem] border border-border bg-card p-4"
		>
			<h2 id="brzi-pregled-title" className="font-serif text-2xl">
				{t("cheatSheet.title")}
			</h2>
			<p className="mt-1 text-[0.92rem] text-muted-foreground">
				{t("cheatSheet.description")}
			</p>

			<div className="mt-4 space-y-4">
				{withNotes.map((lesson) => (
					<CheatSheetLesson key={lesson.slug} lesson={lesson} />
				))}
			</div>
		</section>
	);
}
