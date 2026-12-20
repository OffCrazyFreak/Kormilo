import { Cloud } from "lucide-react";
import { useTranslations } from "use-intl";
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

interface ISignInSheetProps {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	returnTo?: string;
	onCloseAutoFocus?: (event: Event) => void;
}

// The same sheet as the login nudge, so choosing Google or Apple looks like every other choice in the app.
export default function SignInSheet({
	open,
	onOpenChange,
	returnTo,
	onCloseAutoFocus,
}: ISignInSheetProps) {
	const tCommon = useTranslations("common");
	const tNudge = useTranslations("loginNudge");

	return (
		<Sheet open={open} onOpenChange={onOpenChange}>
			<SheetContent
				side="bottom"
				onCloseAutoFocus={onCloseAutoFocus}
				className="mx-auto max-h-[90svh] max-w-xl gap-0 overflow-hidden rounded-t-[1.6rem] p-0"
			>
				<SheetScrollBody>
					<span className="grid size-12 place-items-center rounded-2xl bg-tint text-ocean dark:bg-accent dark:text-[#4cc2ff]">
						<Cloud className="size-6" aria-hidden="true" />
					</span>

					<SheetTitle className="mt-4 font-serif text-xl">
						{tCommon("signIn")}
					</SheetTitle>
					<SheetDescription className="mt-2 text-[0.95rem] leading-relaxed">
						{tNudge("free")}
					</SheetDescription>

					<SignInOptions returnTo={returnTo} className="mt-4" />
					<SignInConsent className="mt-2 text-center" />

					<SheetClose asChild>
						<Button
							size="primary"
							type="button"
							variant="ghost"
							className="text-[1rem] mt-2 w-full"
						>
							{tNudge("notNow")}
						</Button>
					</SheetClose>
				</SheetScrollBody>
			</SheetContent>
		</Sheet>
	);
}
