import { Link } from "@tanstack/react-router";
import { Timer } from "lucide-react";
import { useTranslations } from "use-intl";
import ExamBannerStatus from "@/features/home/components/exam/exam-banner-status";
import useExamClock from "@/hooks/use-exam-clock";
import type { IExamSession } from "@/lib/progress/progress-schema";

interface IExamBannerProps {
	session: IExamSession;
}

function ignoreExpiry() {}

/** The one alert on Početna: a mock exam is running and its clock does not stop while the learner is away. */
export default function ExamBanner({ session }: IExamBannerProps) {
	const t = useTranslations("home.examBanner");
	const remaining = useExamClock(session.endsAt ?? null, ignoreExpiry);
	const timeUp = remaining === 0;

	return (
		<section
			aria-labelledby="exam-banner-title"
			className="rounded-[1.1rem] bg-[#ffb43c] p-4 text-[#002c78]"
		>
			<div className="flex items-start gap-3">
				<Timer className="mt-1 size-6 shrink-0" aria-hidden="true" />
				<div className="min-w-0">
					<h2
						id="exam-banner-title"
						className="font-serif text-xl leading-tight"
					>
						{t(timeUp ? "timeUpTitle" : "title")}
					</h2>
					<ExamBannerStatus session={session} remaining={remaining} />
				</div>
			</div>

			<Link
				to="/ispit/$sessionId"
				params={{ sessionId: session.id }}
				className="mt-3 inline-flex action-primary w-full items-center justify-center bg-[#002c78] px-3 font-semibold text-white focus-visible:outline-hidden hover:bg-[#04122a] hover:text-white focus-visible:ring-[3px] focus-visible:ring-[#002c78]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#ffb43c] sm:w-auto"
			>
				{t(timeUp ? "viewResult" : "resume")}
			</Link>
		</section>
	);
}
