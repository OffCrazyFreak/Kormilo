import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useTranslations } from "use-intl";
import AccountMenu from "@/components/custom/app-shell/account-menu";
import GoogleIcon from "@/components/custom/icons/google-icon";
import BrandMark from "@/components/custom/layout/brand-mark";
import LanguageMenu from "@/components/custom/layout/language-menu";
import Wordmark from "@/components/custom/layout/wordmark";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus, { canOfferSignIn } from "@/lib/auth/use-auth-status";

// Real routes instead of landing anchors, so the links work on the legal pages and the gallery too.
const NAV = [
	{ labelKey: "lessons", to: "/ucenje" },
	{ labelKey: "practice", to: "/vjezba" },
	{ labelKey: "exam", to: "/ispit" },
] as const;

export default function Header() {
	const t = useTranslations("layout.header");
	const tCommon = useTranslations("common");
	const authStatus = useAuthStatus();
	const { viewer } = authStatus;
	// The remembered viewer already fills the spot while the session loads, as in the app header.
	const showAccount =
		viewer.status === "signed-in" ||
		(viewer.status === "loading" && viewer.hint !== null);
	const showSignIn = !showAccount && canOfferSignIn(authStatus);

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/70 backdrop-blur-md [view-transition-name:site-header]">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
				<Link
					to="/"
					className="flex items-center gap-2"
					aria-label={tCommon("homeLinkLabel")}
				>
					<BrandMark />
					<Wordmark />
				</Link>

				<nav
					className="hidden items-center gap-8 md:flex"
					aria-label={tCommon("mainNavigation")}
				>
					{NAV.map((n) => (
						<Link
							key={n.to}
							to={n.to}
							className="group relative text-sm font-medium text-ink data-[status=active]:text-[#00aef3]"
						>
							{t(`nav.${n.labelKey}`)}
							<span className="absolute -bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#00aef3] transition-transform duration-300 ease-out group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
						</Link>
					))}
				</nav>

				<div className="flex items-center gap-2">
					<LanguageMenu className="text-ink" />

					{showAccount && <AccountMenu />}

					{showSignIn && (
						<Button
							type="button"
							onClick={() => signInWithGoogle()}
							variant="outline"
							className="h-9 gap-2 rounded-full border-ocean bg-transparent px-3.5 text-ocean hover:bg-[#0a63b0]/5 hover:text-ocean md:px-4"
						>
							<GoogleIcon className="h-4 w-4" />
							{tCommon("signIn")}
						</Button>
					)}

					<Sheet>
						<SheetTrigger asChild>
							<Button
								variant="outline"
								size="icon"
								className="rounded-full border-ink/20 bg-transparent text-ink md:hidden"
								aria-label={t("openMenu")}
							>
								<Menu className="h-5 w-5" />
							</Button>
						</SheetTrigger>
						<SheetContent side="right" className="w-72 bg-paper">
							<SheetTitle className="px-5 pt-5 text-ink">
								<span className="text-[#00aef3]">e</span>Instruktor
							</SheetTitle>
							<nav
								className="mt-4 flex flex-col px-3"
								aria-label={t("mobileNav")}
							>
								{NAV.map((n) => (
									<SheetClose asChild key={n.to}>
										<Link
											to={n.to}
											className="rounded-lg px-3 py-3 text-base font-medium text-ink/80 transition-colors hover:bg-tint hover:text-ink"
										>
											{t(`nav.${n.labelKey}`)}
										</Link>
									</SheetClose>
								))}
							</nav>
							{showSignIn && (
								<div className="mt-4 px-5">
									<SheetClose asChild>
										<Button
											type="button"
											onClick={() => signInWithGoogle()}
											className="w-full gap-2 rounded-full"
										>
											<GoogleIcon className="h-4 w-4" />
											{tCommon("signInWithGoogle")}
										</Button>
									</SheetClose>
								</div>
							)}
						</SheetContent>
					</Sheet>
				</div>
			</div>
		</header>
	);
}
