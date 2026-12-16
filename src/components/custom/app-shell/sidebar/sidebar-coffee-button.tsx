import { Coffee } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import SupportDialog from "@/components/custom/support/support-dialog";
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";

export default function SidebarCoffeeButton() {
	const [open, setOpen] = useState(false);
	const t = useTranslations("common.support");
	const label = t("coffee");

	return (
		<SidebarMenuItem>
			<SidebarMenuButton
				type="button"
				size="sm"
				tooltip={label}
				aria-label={label}
				aria-haspopup="dialog"
				onClick={() => setOpen(true)}
				className="text-sidebar-foreground/70 hover:text-sidebar-foreground"
			>
				<Coffee aria-hidden="true" />
				<span>{label}</span>
			</SidebarMenuButton>
			<SupportDialog occasion="weekly" open={open} onOpenChange={setOpen} />
		</SidebarMenuItem>
	);
}
