import { LifeBuoy } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "use-intl";
import ContactDialog from "@/components/custom/contact/contact-dialog";
import { Button } from "@/components/ui/button";

/** Phones only: the sidebar carries support from lg, and an anonymous learner has no account menu to hold it. */
export default function SupportRow() {
	const [open, setOpen] = useState(false);
	const t = useTranslations("contact");

	return (
		<div className="lg:hidden">
			<Button
				type="button"
				variant="ghost"
				onClick={() => setOpen(true)}
				className="h-11 gap-2 px-1 text-[0.95rem] font-semibold text-muted-foreground"
			>
				<LifeBuoy className="size-4" aria-hidden="true" />
				{t("menuLabel")}
			</Button>

			<ContactDialog open={open} onOpenChange={setOpen} />
		</div>
	);
}
