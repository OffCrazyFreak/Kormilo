import { Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useTranslations } from "use-intl";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { LOCALES, withLocale } from "@/lib/i18n/locales";
import useAppLocale from "@/lib/i18n/use-app-locale";
import { clearSnapshot, readSnapshot } from "@/lib/session/session-snapshot";

export default function InterruptedSignIn() {
	const current = useAppLocale();
	useEffect(() => {
		const locale = readSnapshot("sign-in-language", z.enum(LOCALES));
		clearSnapshot("sign-in-language");
		if (locale && locale !== current) {
			window.location.replace(
				withLocale("/offline?signIn=interrupted", locale),
			);
		}
	}, [current]);
	const t = useTranslations("pwaPage");

	return (
		<main className="flex min-h-svh flex-col items-center justify-center bg-[#06162c] px-5 text-center text-[#e3edff]">
			<h1 className="font-serif text-3xl leading-tight">{t("signInTitle")}</h1>
			<p className="mt-3 leading-relaxed">{t("signInDescription")}</p>
			<Button
				asChild
				size="primary"
				className="mt-8 bg-[#ffd390] text-[#10243a] hover:bg-[#ffe4b9]"
			>
				<Link to="/">{t("home")}</Link>
			</Button>
		</main>
	);
}
