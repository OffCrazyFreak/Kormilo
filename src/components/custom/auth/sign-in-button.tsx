import type { ComponentProps } from "react";
import { useTranslations } from "use-intl";
import {
	HEADER_CONTROL_SURFACE,
	HEADER_ICON,
	HEADER_PILL_HIT_AREA,
} from "@/components/custom/app-shell/header/header-control";
import GoogleIcon from "@/components/custom/icons/google-icon";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import signInWithGoogle from "@/lib/auth/sign-in-with-google";
import useAuthStatus from "@/lib/auth/use-auth-status";
import { cn } from "@/lib/utils";

const VARIANT_CLASS = {
	row: "w-full gap-2 px-4",
	primary: "px-5 has-[>svg]:px-5",
	pill: `h-8 gap-2 px-4 md:h-9 ${HEADER_PILL_HIT_AREA}`,
	icon: "size-8 p-0",
} as const;

interface ISignInButtonProps
	extends Omit<ComponentProps<typeof Button>, "variant" | "type"> {
	/** `primary` pairs with a primary action, `row` fills its row, `pill` sits in a header, `icon` is the bare Google logo for a narrow rail. */
	variant: keyof typeof VARIANT_CLASS;
	/** Where to come back after sign-in; the current page by default. */
	returnTo?: string;
}

/** The one Google sign-in button of the app: the Google logo and "Prijava" (the logo alone as `icon`, named for screen readers). Nothing while sign-in is off. */
export default function SignInButton({
	variant,
	returnTo,
	className,
	onClick,
	...props
}: ISignInButtonProps) {
	const { googleSignIn } = useAuthStatus();
	const t = useTranslations("common");

	if (!googleSignIn) {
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
			onClick={(event) => {
				// Kept so a wrapper such as `SheetClose asChild` still runs its own handler.
				onClick?.(event);
				track("sign_in_started", { provider: "google" });
				signInWithGoogle(returnTo);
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
			<GoogleIcon className={HEADER_ICON} />
			{variant !== "icon" && t("signIn")}
		</Button>
	);
}
