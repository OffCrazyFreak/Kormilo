import { linkOptions } from "@tanstack/react-router";
import { isExamSubjectId } from "@/content/voditelj-brodice/subjects";

/** Ten mixed questions from one subject, or from all of them when the subject is unknown. */
export function subjectPracticeLink(subjectId?: string) {
	return linkOptions({
		to: "/vjezba/serija",
		search: {
			mode: "mjesovito",
			subject:
				subjectId !== undefined && isExamSubjectId(subjectId)
					? subjectId
					: undefined,
			length: 10,
		},
	});
}
