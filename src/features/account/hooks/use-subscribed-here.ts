import { useQuery } from "@tanstack/react-query";
import { subscribedHereQueryOptions } from "@/features/account/utils/reminder-queries";
import { isPushSupported } from "@/lib/pwa/push-support";

/** True when the server holds this browser's push address, false when it does not, undefined while unknown or when the browser has no push. */
export default function useSubscribedHere(
	registeredEndpoints: string[],
): boolean | undefined {
	const { data: endpoint } = useQuery(subscribedHereQueryOptions());

	// A browser without push cannot turn it on here, so there is nothing to offer.
	if (!isPushSupported() || endpoint === undefined) {
		return undefined;
	}

	return endpoint !== null && registeredEndpoints.includes(endpoint);
}
