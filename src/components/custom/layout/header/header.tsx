import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import AccountMenu from "@/components/custom/app-shell/account-menu/account-menu";
import {
	HEADER_CIRCLE,
	HEADER_ICON,
} from "@/components/custom/app-shell/header/header-control";
import SearchButton from "@/components/custom/app-shell/header/search-button";
import SignInButton from "@/components/custom/auth/sign-in-button";
import Logo from "@/components/custom/layout/brand/logo";
import Wordmark from "@/components/custom/layout/brand/wordmark";
import HeaderSearchField from "@/components/custom/layout/header/header-search-field";
import MenuAccountRow from "@/components/custom/layout/header/menu-account-row";
import LanguageMenu from "@/components/custom/layout/language/language-menu";
import MenuLanguageRow from "@/components/custom/layout/language/menu-language-row";
import useIsLanding from "@/components/custom/layout/use-is-landing";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@/components/ui/sheet";
import useAuthStatus, {
	canOfferSignIn,
	showsAccountMenu,
} from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

// Real routes instead of landing anchors, so the links work on the legal pages and the gallery too.
export const studyLinks = [
	{ labelKey: "lessons", to: "/lekcije" },
	{ labelKey: "practice", to: "/vjezba" },
	{ labelKey: "exam", to: "/ispit" },
] as const;

interface IHeaderProps {
	/** Undefined where the search is switched off. */
	onSearch?: () => void;
}

export default function Header({ onSearch }: IHeaderProps) {
	const isLanding = useIsLanding();
	const header = useRef<HTMLElement>(null);
	useEffect(() => {
		const element = header.current;
		if (!isLanding || !element) return;
		function syncHeader() {
			element?.toggleAttribute("data-away", window.scrollY > 38);
		}
		syncHeader();
		window.addEventListener("scroll", syncHeader, { passive: true });
		return () => {
			window.removeEventListener("scroll", syncHeader);
			element.removeAttribute("data-away");
		};
	}, [isLanding]);
	const t = useTranslations("layout.header");
	const tCommon = useTranslations("common");
	const authStatus = useAuthStatus();
	const showAccount = showsAccountMenu(authStatus);
	const showSignIn = canOfferSignIn(authStatus);
	// Set by a menu link, so closing the menu does not pull focus back to its trigger after the new page took it.
	const linkChosen = useRef(false);

	return (
		<header
			ref={header}
			data-riva={isLanding || undefined}
			className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/70 backdrop-blur-md [view-transition-name:site-header]"
		>
			<div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:gap-8 md:px-8">
				<Link
					to="/"
					className="relative flex items-center gap-2 before:absolute before:-inset-2 before:content-['']"
					aria-label={tCommon("homeLinkLabel")}
				>
					<Logo wordmarkFrom={360} />
				</Link>

				<nav
					className="hidden items-center gap-8 md:flex"
					aria-label={tCommon("mainNavigation")}
				>
					{studyLinks.map((n) => (
						<Link
							key={n.to}
							to={n.to}
							className="group relative flex h-11 items-center text-[15px] font-semibold text-ink data-[status=active]:text-ocean"
						>
							{t(`nav.${n.labelKey}`)}
							<span className="absolute bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-ocean transition-transform duration-300 ease-out group-hover:scale-x-100 group-data-[status=active]:scale-x-100" />
						</Link>
					))}
				</nav>

				<div className="ml-auto flex items-center gap-2">
					{onSearch && (
						<>
							<HeaderSearchField onClick={onSearch} />

							<div className="lg:hidden">
								<SearchButton onClick={onSearch} />
							</div>
						</>
					)}

					<div className="hidden md:block">
						<LanguageMenu />
					</div>

					{showAccount && (
						// On a phone the account row sits in the menu sheet instead.
						<div className="hidden md:block">
							<AccountMenu />
						</div>
					)}

					<Sheet>
						<SheetTrigger asChild>
							<button
								type="button"
								className={cn(HEADER_CIRCLE, "md:hidden")}
								aria-label={t("openMenu")}
							>
								<Menu className={HEADER_ICON} aria-hidden="true" />
							</button>
						</SheetTrigger>
						<SheetContent
							data-riva-menu={isLanding || undefined}
							side="right"
							onCloseAutoFocus={(event) => {
								if (linkChosen.current) {
									event.preventDefault();
									linkChosen.current = false;
								}
							}}
							className={cn("w-72 bg-paper", isLanding && "force-light")}
						>
							<SheetTitle className="px-5 pt-5">
								<Wordmark />
							</SheetTitle>
							<nav
								className="mt-4 flex flex-col px-3"
								aria-label={t("mobileNav")}
							>
								{studyLinks.map((n) => (
									<SheetClose asChild key={n.to}>
										<Link
											to={n.to}
											onClick={() => {
												linkChosen.current = true;
											}}
											className="rounded-lg px-3 py-3 text-base font-medium text-ink/80 transition-colors hover:bg-tint hover:text-ink"
										>
											{t(`nav.${n.labelKey}`)}
										</Link>
									</SheetClose>
								))}
							</nav>
							<div className="mt-1 px-3">
								<MenuLanguageRow />
							</div>
							{showAccount && (
								<div className="mt-1 px-3">
									<MenuAccountRow />
								</div>
							)}
						</SheetContent>
					</Sheet>

					{showSignIn && <SignInButton variant="pill" />}
				</div>
			</div>
		</header>
	);
}
