import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import SignInButton from "@/components/custom/auth/sign-in-button";
import { Button } from "@/components/ui/button";
import lectureZero from "@/content/voditelj-brodice/lecture-0";
import useHasLocalProgress from "@/features/landing/hooks/use-has-local-progress";
import useAuthStatus, { canOfferSignIn } from "@/lib/auth/use-auth-status";

export default function LandingCtas() {
	const t = useTranslations("landing.cta");
	const hasProgress = useHasLocalProgress();
	const showSignIn = canOfferSignIn(useAuthStatus());
	return (
		<div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
			<Button asChild size="primary" variant="ghost" className="start">
				{hasProgress ? (
					<Link to="/pocetna">
						{t("continue")}
						<span aria-hidden>↗</span>
					</Link>
				) : (
					<Link
						to="/ucenje/$area/$lesson"
						params={{ area: lectureZero.area, lesson: lectureZero.slug }}
					>
						{t("start")}
						<span aria-hidden>↗</span>
					</Link>
				)}
			</Button>
			{showSignIn && (
				<SignInButton
					variant="primary"
					returnTo="/pocetna"
					className="border-white/60 bg-transparent text-white max-md:has-[>svg]:px-2.5 hover:bg-white/10 hover:text-white"
				/>
			)}
		</div>
	);
}
