import { useTranslations } from "use-intl";
import ShareButton from "@/components/custom/share/share-button";
import { withLocale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { totalQuestions } from "@/lib/progress/exam/exam-session-selectors";
import type { IExamSession } from "@/lib/progress/progress-schema";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/seo/site";

interface IExamResultShareProps {
	session: IExamSession;
}

/** Shares a passed mock exam; a failed one is nothing to send around. */
export default function ExamResultShare({ session }: IExamResultShareProps) {
	const t = useTranslations("exam.result");
	const locale = useAppLocale();

	if (session.passed !== true) {
		return null;
	}

	return (
		<ShareButton
			size="primary"
			variant="ghost"
			className="text-[0.98rem] sm:col-span-2"
			subject="exam_result"
			label={t("actions.share")}
			title={SITE_NAME}
			text={t("shareText", {
				level: session.level,
				score: session.score ?? 0,
				total: totalQuestions(session),
			})}
			url={`${SITE_ORIGIN}${withLocale("/", locale)}`}
		/>
	);
}
