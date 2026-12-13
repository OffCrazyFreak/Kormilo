import { useEffect, useEffectEvent } from "react";

function readPercent(): number {
	const scrollable = document.documentElement.scrollHeight - window.innerHeight;

	return scrollable <= 0 ? 1 : Math.min(window.scrollY / scrollable, 1);
}

/** Calls `onPercent` with how far the page is scrolled, 0 to 1, at most once a frame and again on resize; nothing renders unless the callback sets state. */
export default function useScrollPercent(onPercent: (percent: number) => void) {
	const report = useEffectEvent(onPercent);

	useEffect(() => {
		let frame = 0;

		function onScroll() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(() => report(readPercent()));
		}

		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", onScroll);

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", onScroll);
		};
	}, []);
}
