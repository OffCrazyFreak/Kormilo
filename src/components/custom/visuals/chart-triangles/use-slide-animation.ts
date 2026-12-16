import { useAnimationFrame, useInView } from "motion/react";
import { useRef, useState } from "react";
import { useAutoplay } from "../shared/use-autoplay";
import { plottingTime, SLIDE } from "./triangles-geometry";

const { slide: slideStart, read, end: duration } = plottingTime;
const slideDuration = read - slideStart;
const hold = 2000;

export function useSlideAnimation(enabled: boolean) {
	const host = useRef<HTMLDivElement>(null);
	const visible = useInView(host);
	const [playing, setPlaying] = useAutoplay(enabled);
	const [time, setTime] = useState(0);
	useAnimationFrame((_, dt) => {
		if (playing && enabled && visible)
			setTime((t) => (t + Math.min(dt, 100)) % (duration + hold));
	});
	function seek(percent: number) {
		setPlaying(false);
		setTime((duration * percent) / 100);
	}
	function slide(offset: number) {
		setPlaying(false);
		setTime(
			offset === SLIDE
				? duration
				: slideStart + (slideDuration * offset) / SLIDE,
		);
	}
	const elapsed = Math.min(duration, time);
	const travel = Math.max(
		0,
		Math.min(1, (elapsed - slideStart) / slideDuration),
	);
	const step =
		elapsed < plottingTime.first
			? 0
			: elapsed < plottingTime.second
				? 1
				: elapsed < slideStart
					? 2
					: travel < 1
						? 3
						: 4;
	return {
		host,
		playing,
		setPlaying,
		seek,
		slide,
		elapsed,
		step,
		offset: travel * SLIDE,
		progress: elapsed / duration,
	};
}
