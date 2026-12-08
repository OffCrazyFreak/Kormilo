import { createFileRoute } from "@tanstack/react-router";
import PracticeSetPage from "@/features/practice/components/session/practice-set-page";
import headTranslator from "@/lib/i18n/head-translator";
import { practiceSearchSchema } from "@/lib/practice/practice-search";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/vjezba/serija")({
	staticData: { immersive: true },
	validateSearch: practiceSearchSchema,
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/vjezba/serija",
			title: t("practiceSet.title"),
			description: t("practiceSet.description"),
			noindex: true,
		});
	},
	component: PracticeSetRoute,
});

function PracticeSetRoute() {
	const search = Route.useSearch();
	const navigate = Route.useNavigate();

	return (
		<PracticeSetPage
			search={search}
			onLengthTen={() =>
				void navigate({ search: (previous) => ({ ...previous, length: 10 }) })
			}
		/>
	);
}
