import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";
import { BOTTOM_NAV_ITEMS } from "@/components/custom/app-shell/navigation/app-nav-items";

const CENTER = "/pocetna";

/** Phones: five tabs that follow the theme, with Početna in the middle, inside a ring, so the way back to the start is the easiest to hit. */
export default function BottomNav() {
	const t = useTranslations("appShell.nav");
	const tCommon = useTranslations("common");

	return (
		<nav
			aria-label={tCommon("mainNavigation")}
			data-bottom-bar
			className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background text-foreground pb-[env(safe-area-inset-bottom)] [view-transition-name:bottom-nav] lg:hidden"
		>
			<ul className="mx-auto grid max-w-xl grid-cols-5 gap-1 px-1">
				{BOTTOM_NAV_ITEMS.map(({ to, labelKey, icon: Icon }) => (
					<li key={to}>
						<Link
							to={to}
							className="group relative flex min-h-16 flex-col items-center justify-center gap-1 rounded-xl text-[0.72rem] font-medium text-muted-foreground focus-visible:outline-hidden hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 data-[status=active]:font-semibold data-[status=active]:text-foreground"
						>
							{to !== CENTER && (
								<span
									aria-hidden="true"
									className="absolute top-0 h-[3px] w-7 rounded-b-full bg-transparent group-data-[status=active]:bg-emphasis"
								/>
							)}

							{to === CENTER ? (
								<span className="grid size-10 place-items-center rounded-full border-2 border-border transition-colors group-data-[status=active]:border-emphasis group-data-[status=active]:bg-tint group-data-[status=active]:text-emphasis dark:group-data-[status=active]:bg-accent">
									<Icon className="size-5" aria-hidden="true" />
								</span>
							) : (
								<span className="grid size-10 place-items-center">
									<Icon
										className="size-5 group-data-[status=active]:text-emphasis"
										aria-hidden="true"
									/>
								</span>
							)}
							{t(labelKey)}
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
