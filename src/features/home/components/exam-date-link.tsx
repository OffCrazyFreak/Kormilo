import { Link } from "@tanstack/react-router";
import { CalendarDays } from "lucide-react";

export const BAND_TEXT_BUTTON =
	"inline-flex min-h-11 items-center gap-2 rounded-full font-semibold text-[#ffd48a] underline underline-offset-2 focus-visible:outline-hidden hover:text-[#ffe2b0] focus-visible:ring-[3px] focus-visible:ring-white/70";

interface IExamDateLinkProps {
	children: string;
}

/** A text button on the band that links to Preference, where the exam date is set. */
export default function ExamDateLink({ children }: IExamDateLinkProps) {
	return (
		<Link to="/preference" className={BAND_TEXT_BUTTON}>
			<CalendarDays className="size-4" aria-hidden="true" />
			{children}
		</Link>
	);
}
