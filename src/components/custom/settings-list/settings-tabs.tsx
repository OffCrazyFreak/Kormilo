import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";

const TAB_CLASS =
	"flex min-h-11 items-center justify-center rounded-lg px-1 text-[0.9rem] font-semibold whitespace-nowrap text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-hidden data-[status=active]:bg-primary data-[status=active]:text-primary-foreground";

/** Preference | Postavke as two links, so every visitor reaches the other page; the router marks the current one with `aria-current="page"`. */
export default function SettingsTabs() {
	const t = useTranslations("settings");

	return (
		<nav
			aria-label={t("tabs.label")}
			className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1"
		>
			<Link to="/preference" className={TAB_CLASS}>
				{t("preference.title")}
			</Link>

			<Link to="/postavke" className={TAB_CLASS}>
				{t("title")}
			</Link>
		</nav>
	);
}
