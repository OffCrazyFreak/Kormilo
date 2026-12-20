import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import SwitchRow from "@/components/custom/form/switch-row";
import { canVibrate, hapticsEnabled, setHapticsEnabled } from "@/lib/haptics";

/** Shown only where the device can vibrate; read after mount because the server cannot know. */
export default function HapticsRow() {
	const t = useTranslations("settings.appearance.haptics");
	const [state, setState] = useState<{ supported: boolean; on: boolean }>({
		supported: false,
		on: true,
	});

	useEffect(() => {
		setState({ supported: canVibrate(), on: hapticsEnabled() });
	}, []);

	if (!state.supported) {
		return null;
	}

	return (
		<SwitchRow
			className="py-3"
			title={t("title")}
			description={t("description")}
			checked={state.on}
			onCheckedChange={(on) => {
				setHapticsEnabled(on);
				setState((current) => ({ ...current, on }));
			}}
		/>
	);
}
