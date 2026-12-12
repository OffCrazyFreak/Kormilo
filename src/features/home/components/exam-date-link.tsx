import { CalendarDays } from "lucide-react";
import LevelSheet from "@/components/custom/app-shell/level-sheet";

interface IExamDateLinkProps {
	children: string;
}

/** A text button on the band that opens the sheet where the exam date is set. */
export default function ExamDateLink({ children }: IExamDateLinkProps) {
	return (
		<LevelSheet>
			<button
				type="button"
				className="inline-flex min-h-11 items-center gap-2 rounded-full font-semibold text-[#ffd48a] underline underline-offset-2 outline-none hover:text-[#ffe2b0] focus-visible:ring-[3px] focus-visible:ring-white/70"
			>
				<CalendarDays className="size-4" aria-hidden="true" />
				{children}
			</button>
		</LevelSheet>
	);
}
