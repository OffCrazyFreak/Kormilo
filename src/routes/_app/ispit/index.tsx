import { createFileRoute } from "@tanstack/react-router";
import ExamStartPage from "@/features/exam/components/start/exam-start-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/ispit/")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/ispit",
			tabTitle: headTranslator(matches, "appShell")("nav.exam"),
			title: t("exam.title"),
			description: t("exam.description"),
			noindex: true,
		});
	},
	component: ExamStartPage,
});
