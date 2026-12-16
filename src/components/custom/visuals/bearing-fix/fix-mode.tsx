import { useState } from "react";
import { useTranslations } from "use-intl";
import LabelledSlider from "../shared/labelled-slider";
import ResetButton from "../shared/reset-button";
import FixFigure from "./fix-figure";
import { plot } from "./plot";

export default function FixMode() {
	const t = useTranslations("visuals.bearing-fix.fix");
	const [church, setChurch] = useState(301);
	const [light, setLight] = useState(51);
	const { error } = plot(church, light);
	return (
		<div className="space-y-3">
			<FixFigure church={church} light={light} showLabels />
			<div className="flex items-center justify-between gap-2">
				<p>{t("task")}</p>
				<ResetButton
					onReset={() => {
						setChurch(301);
						setLight(51);
					}}
				/>
			</div>
			<div className="grid gap-3 md:grid-cols-2">
				<LabelledSlider
					label={t("church")}
					value={church}
					display={`${church}°`}
					min={298}
					max={322}
					onChange={setChurch}
				/>
				<LabelledSlider
					label={t("lighthouse")}
					value={light}
					display={`${String(light).padStart(3, "0")}°`}
					min={28}
					max={52}
					onChange={setLight}
				/>
			</div>
			<p className="font-semibold" aria-live="polite">
				{error === 0 ? t("steps.cross") : t("error", { error })}
			</p>
			<p className="text-sm">
				{t("steps.lighthouse")} {t("steps.church")} {t("note")}
			</p>
		</div>
	);
}
