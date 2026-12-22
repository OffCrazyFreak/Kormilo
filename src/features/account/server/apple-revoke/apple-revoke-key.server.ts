import { appleKeyOf, type IAppleKey } from "@/lib/auth/apple-key";
import { getSignInSettings } from "@/lib/auth/sign-in-settings";

/** The Services ID key, or null while Apple sign-in is off or its key is unusable. */
export function getAppleRevokeKey(): IAppleKey | null {
	const settings = getSignInSettings();

	return settings.available ? appleKeyOf(settings.env) : null;
}
