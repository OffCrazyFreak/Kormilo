import { useEffect } from "react";
import { SLIDE } from "@/components/custom/visuals/chart-triangles/triangles-geometry";
import { useAutoplay } from "@/components/custom/visuals/shared/use-autoplay";

const DURATION_MS = 2200;

/** Slides the first triangle to the rose once on its own; with reduced motion the learner slides it. */
export function useSlideAnimation(
	active: boolean,
	setOffset: (offset: number) => void,
) {
	const [playing] = useAutoplay(true);

	useEffect(() => {
		if (!active || !playing) {
			return;
		}

		let frame = 0;
		const started = performance.now();

		function tick(now: number) {
			const progress = Math.min(1, (now - started) / DURATION_MS);
			const eased = 0.5 - Math.cos(progress * Math.PI) / 2;

			setOffset(eased * SLIDE);

			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			}
		}

		frame = requestAnimationFrame(tick);

		return () => cancelAnimationFrame(frame);
	}, [active, playing, setOffset]);
}
