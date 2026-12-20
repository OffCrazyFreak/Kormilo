import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import { canRateOnPlay, PLAY_LISTING_URL } from "@/lib/pwa/play-rating";

/** A standing link to the Play listing, inside the Play app only; read after mount because the server cannot know. */
export default function RateRow() {
	const t = useTranslations("pwa.rate");
	const [show, setShow] = useState(false);

	useEffect(() => {
		setShow(canRateOnPlay());
	}, []);

	if (!show) {
		return null;
	}

	return (
		<SettingRow title={t("title")} description={t("description")}>
			<Button asChild variant="outline">
				<a
					href={PLAY_LISTING_URL}
					onClick={() => track("play_rating_opened", { from: "settings" })}
				>
					{t("action")}
				</a>
			</Button>
		</SettingRow>
	);
}
