import { useQuery } from "@tanstack/react-query";
import { SUBSCRIBED_HERE_KEY } from "@/features/account/hooks/use-reminder-settings";
import { hasPushSubscription } from "@/lib/pwa/push-support";

/** True or false once known, undefined while the browser is asked; says whether this browser can receive the reminder. */
export default function useSubscribedHere(): boolean | undefined {
	return useQuery({
		queryKey: SUBSCRIBED_HERE_KEY,
		queryFn: hasPushSubscription,
		gcTime: 0,
	}).data;
}
