import { createAuthClient } from "better-auth/react";
import { IS_IOS_APP } from "@/lib/native/ios-app";
import { SITE_ORIGIN } from "@/lib/seo/site";

// better-auth takes the page's origin as its address and refuses capacitor://localhost, so the iPhone app names the site itself.
export const authClient = createAuthClient(
	IS_IOS_APP ? { baseURL: SITE_ORIGIN } : undefined,
);
