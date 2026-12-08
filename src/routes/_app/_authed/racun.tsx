import { createFileRoute } from "@tanstack/react-router";
import AccountPage from "@/features/account/components/account-page";
import headTranslator from "@/lib/i18n/head-translator";
import pageHead from "@/lib/seo/page-head";

export const Route = createFileRoute("/_app/_authed/racun")({
	head: ({ matches }) => {
		const t = headTranslator(matches, "seo");

		return pageHead({
			t,
			path: "/racun",
			title: t("account.title"),
			description: t("account.description"),
			noindex: true,
		});
	},
	component: AccountRoute,
});

function AccountRoute() {
	const { viewer } = Route.useRouteContext();

	return <AccountPage viewer={viewer} />;
}
