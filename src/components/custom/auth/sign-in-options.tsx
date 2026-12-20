import { useTranslations } from "use-intl";
import AppleIcon from "@/components/custom/icons/apple-icon";
import GoogleIcon from "@/components/custom/icons/google-icon";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import signInWithProvider, {
	type SignInProvider,
} from "@/lib/auth/sign-in-with-provider";
import { cn } from "@/lib/utils";

interface ISignInOptionsProps {
	/** Where to come back after sign-in; the current page by default. */
	returnTo?: string;
	className?: string;
}

/** Google and Apple side by side for the sheets that offer the choice; the same size, as Apple's rules ask. */
export default function SignInOptions({
	returnTo,
	className,
}: ISignInOptionsProps) {
	const t = useTranslations("auth");

	function start(provider: SignInProvider) {
		track("sign_in_started", { provider });
		signInWithProvider(provider, returnTo);
	}

	return (
		<div className={cn("grid gap-2", className)}>
			<Button
				type="button"
				variant="outline"
				className="w-full font-semibold"
				onClick={() => start("google")}
			>
				<GoogleIcon className="size-4" />
				{t("continueWithGoogle")}
			</Button>
			{/* Apple's rules: black on light, white on dark, never smaller than the other buttons. */}
			<Button
				type="button"
				className="w-full bg-black font-semibold text-white hover:bg-black/85 dark:bg-white dark:text-black dark:hover:bg-white/85"
				onClick={() => start("apple")}
			>
				<AppleIcon className="size-4" />
				{t("continueWithApple")}
			</Button>
		</div>
	);
}
