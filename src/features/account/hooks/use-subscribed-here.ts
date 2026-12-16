import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { subscribedHereQueryOptions } from "@/features/account/utils/reminder-queries";
import { isPushSupported, rememberAddress } from "@/lib/pwa/push-support";

/** True when the server holds this browser's push address, false when it does not, undefined while unknown or when the browser has no push. */
export default function useSubscribedHere(
	registeredEndpoints: string[],
): boolean | undefined {
	const { data: endpoint } = useQuery(subscribedHereQueryOptions());

	useEffect(() => {
		if (endpoint && registeredEndpoints.includes(endpoint))
			void rememberAddress(endpoint);
	}, [endpoint, registeredEndpoints]);

	// A browser without push cannot turn it on here, so there is nothing to offer.
	if (!isPushSupported() || endpoint === undefined) {
		return undefined;
	}

	return endpoint !== null && registeredEndpoints.includes(endpoint);
}
