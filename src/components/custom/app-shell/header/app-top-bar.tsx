import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import AccountMenu from "@/components/custom/app-shell/account-menu/account-menu";
import PreferenceLink from "@/components/custom/app-shell/header/preference-link";
import SearchButton from "@/components/custom/app-shell/header/search-button";
import Logo from "@/components/custom/layout/brand/logo";
import useAuthStatus, { showsAccountMenu } from "@/lib/auth/use-auth-status";
import useHideOnScroll from "@/lib/use-hide-on-scroll";

interface IAppTopBarProps {
	onSearch: (() => void) | undefined;
}

/** Phones only: from lg the logo and account live in the left rail. It slides away while scrolling down. */
export default function AppTopBar({ onSearch }: IAppTopBarProps) {
	const hidden = useHideOnScroll();
	const t = useTranslations("common");
	const accountMenu = showsAccountMenu(useAuthStatus());

	return (
		<header
			data-hidden={hidden}
			className="sticky top-0 z-40 border-b border-border bg-background/90 pt-[env(safe-area-inset-top)] backdrop-blur-md transition-[top] duration-200 ease-out [view-transition-name:app-top-bar] data-[hidden=true]:top-[calc(-3.5rem-1px-env(safe-area-inset-top))] data-[hidden=true]:focus-within:top-0 lg:hidden"
		>
			<div className="flex h-14 items-center justify-between gap-3 px-4">
				<Link
					to="/"
					className="relative flex items-center gap-2 rounded-lg before:absolute before:-inset-2 before:content-['']"
					aria-label={t("homeLinkLabel")}
				>
					<Logo wordmarkFrom={400} />
				</Link>

				<div className="flex items-center gap-2">
					{onSearch && <SearchButton onClick={onSearch} />}
					{!accountMenu && <PreferenceLink tooltipSide="bottom" />}

					<AccountMenu />
				</div>
			</div>
		</header>
	);
}
