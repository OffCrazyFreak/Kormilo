import { Link } from "@tanstack/react-router";
import AccountMenu from "@/components/custom/app-shell/account-menu";
import { APP_NAV_ITEMS } from "@/components/custom/app-shell/app-nav-items";
import LevelChip from "@/components/custom/app-shell/level-chip";
import BrandMark from "@/components/custom/layout/brand-mark";

/** The left rail from lg: logo, the five sections, then the learner's category and account at the bottom. */
export default function NavRail() {
	return (
		<nav
			aria-label="Glavna navigacija"
			className="fixed inset-y-0 left-0 z-30 hidden w-24 flex-col items-center border-r border-border bg-card/70 pt-5 pb-5 [view-transition-name:nav-rail] lg:flex"
		>
			<Link
				to="/"
				aria-label="eInstruktor, naslovnica"
				className="mb-3 grid size-12 place-items-center rounded-2xl outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/60"
			>
				<BrandMark />
			</Link>

			<ul className="flex flex-col items-center gap-2">
				{APP_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
					<li key={to}>
						<Link
							to={to}
							className="group flex w-20 flex-col items-center gap-1.5 rounded-2xl py-2.5 text-[0.75rem] font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 data-[status=active]:text-primary"
						>
							<span className="grid h-8 w-14 place-items-center rounded-full transition-colors group-hover:bg-accent group-data-[status=active]:bg-tint dark:group-data-[status=active]:bg-accent">
								<Icon className="size-5" aria-hidden="true" />
							</span>
							{label}
						</Link>
					</li>
				))}
			</ul>

			<div className="mt-auto flex flex-col items-center gap-3">
				<LevelChip />
				<AccountMenu side="right" />
			</div>
		</nav>
	);
}
