import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "use-intl";
import IconLink from "@/components/custom/app-shell/header/icon-link";

interface IPreferenceLinkProps {
	tooltipSide?: "right" | "bottom";
}

/** The Preference icon link of a learner without an account, the same in the phone top bar and the sidebar. */
export default function PreferenceLink({ tooltipSide }: IPreferenceLinkProps) {
	const t = useTranslations("settings");

	return (
		<IconLink
			to="/preference"
			icon={SlidersHorizontal}
			label={t("preference.title")}
			tooltipSide={tooltipSide}
		/>
	);
}
