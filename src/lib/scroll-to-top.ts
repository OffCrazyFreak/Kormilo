/** CSS `scroll-behavior` honours prefers-reduced-motion but the `scrollTo` option does not, so the choice is made here. */
export default function scrollToTop(): void {
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

	window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
