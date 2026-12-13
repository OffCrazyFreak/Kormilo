import { Link, useRouter } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";

interface IErrorPageProps {
	reset: () => void;
}

// The message stays generic on purpose: a raw error can carry paths or values that are not for visitors.
export default function ErrorPage({ reset }: IErrorPageProps) {
	const router = useRouter();
	const t = useTranslations("layout");

	// A failed loader stays failed until the router loads again, so clearing the boundary alone would show the same page.
	function handleRetry() {
		reset();
		void router.invalidate();
	}

	return (
		<main className="grid min-h-svh place-items-center p-6 text-center">
			<div>
				<p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
					{t("errorPage.eyebrow")}
				</p>
				<h1 className="mt-2 text-2xl font-semibold">{t("errorPage.title")}</h1>
				<p className="mx-auto mt-2 max-w-sm text-sm text-neutral-600 dark:text-neutral-300">
					{t("errorPage.description")}
				</p>
				<div className="mt-4 flex items-center justify-center gap-4 text-sm">
					<Button
						size="compact"
						type="button"
						variant="link"
						onClick={handleRetry}
						className="h-auto p-0 font-normal text-current underline underline-offset-[auto]"
					>
						{t("errorPage.retry")}
					</Button>
					<Link to="/" className="underline">
						{t("backHome")}
					</Link>
				</div>
			</div>
		</main>
	);
}
