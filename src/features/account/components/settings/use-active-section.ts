import { useEffect, useState } from "react";

/** The id of the section whose heading is nearest the top of the screen, for the anchor list to mark. */
export default function useActiveSection(ids: readonly string[]): string {
	const [active, setActive] = useState(ids[0] ?? "");

	useEffect(() => {
		// A thin band near the top, so exactly one section counts as current while scrolling.
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						setActive(entry.target.id);
					}
				}
			},
			{ rootMargin: "-10% 0px -80% 0px" },
		);

		for (const id of ids) {
			const section = document.getElementById(id);

			if (section) {
				observer.observe(section);
			}
		}

		return () => observer.disconnect();
	}, [ids]);

	return active;
}
