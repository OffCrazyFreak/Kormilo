import { Link } from "@tanstack/react-router";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "use-intl";
import HeaderCircle, {
	HEADER_CIRCLE_TAP_AREA,
} from "@/components/custom/app-shell/header-circle";

/** A learner without an account has no avatar menu, so Preference gets its own round button in the phone top bar. */
export default function PreferenceLink() {
	const t = useTranslations("settings");

	return (
		<Link
			to="/preference"
			aria-label={t("preference.title")}
			className={HEADER_CIRCLE_TAP_AREA}
		>
			<HeaderCircle>
				<SlidersHorizontal className="size-4" aria-hidden="true" />
			</HeaderCircle>
		</Link>
	);
}
