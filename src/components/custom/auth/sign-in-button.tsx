import { LoaderCircle } from "lucide-react";
import { type ComponentProps, useContext, useSyncExternalStore } from "react";
import { useTranslations } from "use-intl";
import {
	HEADER_CONTROL_SURFACE,
	HEADER_ICON,
	HEADER_PILL_HIT_AREA,
} from "@/components/custom/app-shell/header/header-control";
import { SignInChooserContext } from "@/components/custom/auth/sign-in-chooser-context";
import SignInIcon from "@/components/custom/auth/sign-in-icon";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import { isSigningIn, subscribeSigningIn } from "@/lib/auth/sign-in-state";
import signInWithProvider from "@/lib/auth/sign-in-with-provider";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

const VARIANT_CLASS = {
	row: "w-full",
	primary: "px-2.5",
	pill: `h-8 px-3 md:h-9 ${HEADER_PILL_HIT_AREA}`,
	icon: "size-8 p-0",
} as const;

interface ISignInButtonProps
	extends Omit<ComponentProps<typeof Button>, "variant" | "type"> {
	/** `primary` pairs with a primary action, `row` fills its row, `pill` sits in a header, `icon` is the bare Google logo for a narrow rail. */
	variant: keyof typeof VARIANT_CLASS;
	/** Where to come back after sign-in; the current page by default. */
	returnTo?: string;
}

/** The one sign-in button of the app: the Google logo and "Prijava" (the logo alone as `icon`, named for screen readers), or, once Apple is on, "Prijava" that opens the Google or Apple sheet. Nothing while sign-in is off. */
export default function SignInButton({
	variant,
	returnTo,
	className,
	onClick,
	...props
}: ISignInButtonProps) {
	const { googleSignIn, appleSignIn } = useAuthStatus();
	const openChooser = useContext(SignInChooserContext);
	const t = useTranslations("common");
	const pending = useSyncExternalStore(
		subscribeSigningIn,
		isSigningIn,
		() => false,
	);

	function startSignIn() {
		if (appleSignIn) {
			openChooser(returnTo);

			return;
		}

		track("sign_in_started", { provider: "google" });
		signInWithProvider("google", returnTo);
	}

	if (!googleSignIn && !appleSignIn) {
		return null;
	}

	return (
		<Button
			size={
				variant === "primary"
					? "primary"
					: variant === "row"
						? "default"
						: "compact"
			}
			type="button"
			variant="outline"
			// The first request after an idle spell can take about 12 s, so every sign-in button shows work and a press counts once.
			disabled={pending}
			aria-busy={pending}
			onClick={(event) => {
				// Kept so a wrapper such as `SheetClose asChild` still runs its own handler.
				onClick?.(event);
				startSignIn();
			}}
			aria-label={variant === "icon" ? t("signIn") : undefined}
			className={cn(
				HEADER_CONTROL_SURFACE,
				"font-semibold",
				VARIANT_CLASS[variant],
				className,
			)}
			{...props}
		>
			{pending ? (
				<LoaderCircle
					className={cn(HEADER_ICON, "animate-spin motion-reduce:animate-none")}
				/>
			) : (
				<SignInIcon appleSignIn={appleSignIn} iconOnly={variant === "icon"} />
			)}
			{variant !== "icon" && t("signIn")}
		</Button>
	);
}
