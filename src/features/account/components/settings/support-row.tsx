import { useState } from "react";
import { useTranslations } from "use-intl";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import SettingRow from "@/components/custom/settings-list/setting-row";
import { Button } from "@/components/ui/button";

/** Podrška as a settings row; the button opens the contact dialog. */
export default function SupportRow() {
	const [open, setOpen] = useState(false);
	const t = useTranslations("settings.app.support");
	const tContact = useTranslations("contact");

	return (
		<SettingRow title={tContact("menuLabel")} description={t("description")}>
			<Button
				type="button"
				variant="outline"
				onClick={() => setOpen(true)}
				className="h-11 rounded-full px-4 font-semibold"
			>
				{t("action")}
			</Button>

			<ContactDialog open={open} onOpenChange={setOpen} />
		</SettingRow>
	);
}
