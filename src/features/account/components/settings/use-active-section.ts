import { useEffect, useState } from "react";

function isAtPageEnd(): boolean {
	return (
		window.innerHeight + window.scrollY >=
		document.documentElement.scrollHeight - 2
	);
}

/** The id of the section whose heading is nearest the top of the screen, for the anchor list to mark. The address hash wins on load, and the last section counts once the page cannot scroll further, because it is too short to reach the top band. */
export default function useActiveSection(ids: readonly string[]): string {
	const [active, setActive] = useState(ids[0] ?? "");

	useEffect(() => {
		const hashed = ids.find((id) => id === window.location.hash.slice(1));

		if (hashed) {
			setActive(hashed);
		}

		// A thin band near the top, so exactly one section counts as current while scrolling.
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting && !isAtPageEnd()) {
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

		function handleScroll() {
			const last = ids.at(-1);

			if (last && isAtPageEnd()) {
				setActive(last);
			}
		}

		window.addEventListener("scroll", handleScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", handleScroll);
		};
	}, [ids]);

	return active;
}
