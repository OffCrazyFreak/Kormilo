import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import SignInButton from "@/components/custom/auth/sign-in-button";
import lectureZero from "@/content/voditelj-brodice/lecture-0";
import useHasLocalProgress from "@/features/landing/hooks/use-has-local-progress";
import useAuthStatus, { canOfferSignIn } from "@/lib/auth/use-auth-status";
export default function LandingCtas() {
	const t = useTranslations("landing.cta");
	const hasProgress = useHasLocalProgress();
	const showSignIn = canOfferSignIn(useAuthStatus());
	return (
		<div className="flex flex-wrap justify-center gap-2">
			{hasProgress ? (
				<Link className="start" to="/pocetna">
					{t("continue")}
					<span aria-hidden>↗</span>
				</Link>
			) : (
				<Link
					className="start"
					to="/ucenje/$area/$lesson"
					params={{ area: lectureZero.area, lesson: lectureZero.slug }}
				>
					{t("start")}
					<span aria-hidden>↗</span>
				</Link>
			)}
			{showSignIn && (
				<SignInButton
					variant="pill"
					returnTo="/pocetna"
					className="h-auto rounded-full border-white/45 bg-transparent px-6 py-3.5 text-white hover:bg-white/10 hover:text-white"
				/>
			)}
		</div>
	);
}
