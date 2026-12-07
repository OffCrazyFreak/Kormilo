import { useEffect, useState } from "react";

// Small jitters and the iOS rubber band must not flip the bar.
const MOVE_THRESHOLD = 8;

/** True while the page is scrolled down past `offset` pixels and the last movement was downward. */
export default function useHideOnScroll(offset = 80): boolean {
	const [hidden, setHidden] = useState(false);

	useEffect(() => {
		let lastY = window.scrollY;
		let frame = 0;

		function update() {
			const y = Math.max(window.scrollY, 0);
			const moved = y - lastY;

			if (y <= offset) {
				setHidden(false);
				lastY = y;
			} else if (Math.abs(moved) >= MOVE_THRESHOLD) {
				setHidden(moved > 0);
				lastY = y;
			}
		}

		function onScroll() {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		}

		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", onScroll);
		};
	}, [offset]);

	return hidden;
}
