import type { useTranslations } from "use-intl";
import type { ICourse } from "@/content/course-types";
import type { Badge } from "@/features/progress/constants/badges";

export type BadgeTranslator = ReturnType<typeof useTranslations<"progress">>;

/** The title or description of a badge in the active language; a subject badge names its subject. */
export function badgeText(
	t: BadgeTranslator,
	course: ICourse,
	badge: Badge,
	part: "title" | "description",
): string {
	if ("subject" in badge) {
		return t(`badges.subjectMaster.${part}`, {
			subject: course.subjectLabels[badge.subject],
		});
	}

	return t(`badges.${badge.id}.${part}`);
}
