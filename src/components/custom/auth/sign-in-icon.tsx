import { LogIn } from "lucide-react";
import { HEADER_ICON } from "@/components/custom/app-shell/header/header-control";
import GoogleIcon from "@/components/custom/icons/google-icon";

interface ISignInIconProps {
	appleSignIn: boolean;
	/** Only the narrow rail shows no text, so only it keeps an icon once Apple is on. */
	iconOnly: boolean;
}

// With two providers the button no longer names Google, so the rail shows a plain sign-in arrow instead of the logo.
export default function SignInIcon({
	appleSignIn,
	iconOnly,
}: ISignInIconProps) {
	if (!appleSignIn) return <GoogleIcon className={HEADER_ICON} />;

	return iconOnly ? <LogIn className={HEADER_ICON} aria-hidden="true" /> : null;
}
