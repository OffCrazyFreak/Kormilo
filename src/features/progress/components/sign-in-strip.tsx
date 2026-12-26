import { Lock } from "lucide-react";
import { useTranslations } from "use-intl";
import SignInButton from "@/components/custom/auth/sign-in-button";
import SignInConsent from "@/components/custom/auth/sign-in-consent";
import useAuthStatus from "@/lib/auth/use-auth-status";

/** The quiet note for anonymous learners; it promises only what sign-in does today. */
export default function SignInStrip() {
	const t = useTranslations("progress.localOnly");
	const tAuth = useTranslations("auth");
	const { signInAvailable } = useAuthStatus();

	return (
		<section
			aria-labelledby="local-only-title"
			className="border-t border-border pt-8"
		>
			<h2
				id="local-only-title"
				className="flex items-center gap-2 font-semibold"
			>
				<Lock
					className="size-4 text-ocean dark:text-[#4cc2ff]"
					aria-hidden="true"
				/>
				{t("title")}
			</h2>
			<p className="mt-2 max-w-prose text-[0.92rem] leading-relaxed text-muted-foreground">
				{t("description")}
			</p>
			{signInAvailable ? (
				<SignInButton variant="row" className="mt-4 sm:w-auto" />
			) : (
				<p className="mt-4 text-[0.9rem] text-muted-foreground">
					{tAuth("signInOff")}
				</p>
			)}
			<SignInConsent className="mt-2" />
		</section>
	);
}
