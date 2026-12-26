import { Cloud } from "lucide-react";
import { useTranslations } from "use-intl";
import SignInButton from "@/components/custom/auth/sign-in-button";
import SignInConsent from "@/components/custom/auth/sign-in-consent";
import SignInOptions from "@/components/custom/auth/sign-in-options";
import SheetScrollBody from "@/components/custom/scroll-fade/sheet-scroll-body";
import { Button } from "@/components/ui/button";
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetTitle,
} from "@/components/ui/sheet";
import useAuthStatus from "@/lib/auth/use-auth-status";

interface ILoginSheetProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	title: string;
}

// Promises only what sign-in does today (UX research section 8): no reminders, no email.
export default function LoginSheet({
	open,
	onOpenChange,
	title,
}: ILoginSheetProps) {
	const t = useTranslations("loginNudge");
	const { appleSignIn } = useAuthStatus();

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
			>
				<SheetScrollBody>
					<span className="grid size-12 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
						<Cloud className="size-6" aria-hidden="true" />
					</span>

					<SheetTitle className="mt-4 font-serif text-xl">{title}</SheetTitle>
					<SheetDescription asChild>
						<div className="mt-2 space-y-2 text-[0.95rem] leading-relaxed">
							<p>{t("free")}</p>
							<p>{t("localOnly")}</p>
						</div>
					</SheetDescription>

					{/* This sheet already is the choice, so Google and Apple show here directly. */}
					{appleSignIn ? (
						<SignInOptions className="mt-4" />
					) : (
						<SignInButton variant="row" className="mt-4" />
					)}
					<SignInConsent className="mt-2 text-center" />

					<SheetClose asChild>
						<Button
							size="primary"
							type="button"
							variant="ghost"
							className="text-[1rem] mt-2 w-full"
						>
							{t("notNow")}
						</Button>
					</SheetClose>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
