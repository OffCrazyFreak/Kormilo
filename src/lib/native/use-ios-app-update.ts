import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { IS_IOS_APP, serverUrl } from "@/lib/native/ios-app";
import { IOS_APP_VERSION, isOlderVersion } from "@/lib/native/ios-app-version";

// The server sends the App Store address, because the first version ships before its listing exists.
const answerSchema = z.object({
	oldestSupported: z.string(),
	storeUrl: z.url().nullable(),
});

const HOUR_MS = 60 * 60 * 1000;

async function readSupportedVersion() {
	const response = await fetch(serverUrl("/api/ios-app-version"));

	return answerSchema.parse(await response.json());
}

/** Whether the server has moved past this copy of the iPhone app, and where to update it. `outdated` is null until the server has answered, so offline nothing is claimed. */
export default function useIosAppUpdate() {
	const { data } = useQuery({
		queryKey: ["ios-app-version"],
		queryFn: readSupportedVersion,
		enabled: IS_IOS_APP,
		staleTime: HOUR_MS,
	});

	return {
		outdated: data
			? isOlderVersion(IOS_APP_VERSION, data.oldestSupported)
			: null,
		storeUrl: data?.storeUrl ?? null,
	};
}
