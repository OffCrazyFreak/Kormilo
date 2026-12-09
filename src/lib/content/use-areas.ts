import { rootRouteId, useMatch } from "@tanstack/react-router";
import type { IArea } from "@/content/types";

/** The areas with names and summaries in the language of the page; the root route loads them for every page. */
export default function useAreas(): IArea[] {
	const loaderData = useMatch({
		from: rootRouteId,
		select: (match) => match.loaderData,
	}) as { areas: IArea[] } | undefined;

	return loaderData?.areas ?? [];
}
