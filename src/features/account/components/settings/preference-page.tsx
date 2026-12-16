import { useTranslations } from "use-intl";
import PageShell from "@/components/custom/layout/page-shell";
import ModeSwitch from "@/components/custom/settings-list/mode-switch";
import SettingsPageHeader from "@/components/custom/settings-list/settings-page-header";
import SettingsSection from "@/components/custom/settings-list/settings-section";
import NotificationsSection from "@/features/account/components/settings/notifications-section";
import PreparationSection from "@/features/account/components/settings/preparation-section";
import {
	saveVisualMode,
	useVisualMode,
	VISUAL_MODES,
} from "@/lib/animation/visual-mode";
import useAuthStatus from "@/lib/auth/use-auth-status";

export default function PreferencePage() {
	const t = useTranslations("settings.preference");
	const appearance = useTranslations("settings.appearance");
	const mode = useVisualMode() ?? "3D";
	const { viewer } = useAuthStatus();

	return (
		<PageShell>
			<SettingsPageHeader title={t("title")} lede={t("lede")} />

			<div className="mt-8 space-y-8">
				<PreparationSection
					synced={
						viewer.status === "loading" ? null : viewer.status === "signed-in"
					}
				/>
				<SettingsSection
					id="vizualizacije"
					title={t("visuals")}
					hint={appearance("hint")}
				>
					<div className="space-y-2 py-3">
						<ModeSwitch
							label={t("visuals")}
							modes={VISUAL_MODES}
							mode={mode}
							onChange={saveVisualMode}
						/>
						<p className="text-sm text-muted-foreground">
							{mode === "2D" ? t("flat") : t("spatial")}
						</p>
					</div>
				</SettingsSection>
				<NotificationsSection />
			</div>
		</PageShell>
	);
}
