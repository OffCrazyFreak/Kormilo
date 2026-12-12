/** True when the address has more path segments than the route's own. A route with its own not found page still matches such an address loosely, so it would show its page instead of a 404. */
export default function hasExtraSegments(
	pathname: string,
	routeSegments: number,
): boolean {
	return pathname.split("/").filter(Boolean).length > routeSegments;
}
