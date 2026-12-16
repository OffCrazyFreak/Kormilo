import { Link } from "@tanstack/react-router";
import { useTranslations } from "use-intl";

const TAB_CLASS =
	"flex min-h-11 items-center justify-center rounded-lg px-1 text-sm font-semibold text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-hidden data-[status=active]:bg-primary data-[status=active]:text-primary-foreground";

export default function SampleTabs() {
	const t = useTranslations("samples.tabs");

	return (
		<nav
			aria-label={t("label")}
			className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-muted p-1"
		>
			<Link to="/pitanja" activeOptions={{ exact: true }} className={TAB_CLASS}>
				{t("questions")}
			</Link>
			<Link to="/pitanja/vizualizacije" className={TAB_CLASS}>
				{t("visuals")}
			</Link>
		</nav>
	);
}
