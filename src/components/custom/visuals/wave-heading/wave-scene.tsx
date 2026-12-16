import { useEffect, useRef } from "react";
import { useTranslations } from "use-intl";
import useProgress from "@/lib/progress/use-progress";
import { crossSection } from "./cross-section";

interface IWaveSceneProps {
	clock?: { current: number };
	heading: number;
	height: number;
	moving: boolean;
	label: string;
	force?: number;
	onMotion?: (pitch: number, roll: number) => void;
}

export default function WaveScene({
	clock,
	heading,
	height,
	moving,
	label,
	onMotion,
	force,
}: IWaveSceneProps) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const localClock = useRef(0);
	const time = clock ?? localClock;
	const t = useTranslations("visuals.wave-heading.scene");
	const { level } = useProgress();
	const side = t("side"),
		aft = t("aft");
	useEffect(() => {
		const node = canvas.current;
		const c = node?.getContext("2d");
		if (!node || !c) return;
		let id = 0,
			last = 0;
		function draw(now: number) {
			if (!node || !c) return;
			if (moving) id = requestAnimationFrame(draw);
			if (last && now - last < 32) return;
			if (moving && last) time.current += Math.min(0.066, (now - last) / 1000);
			last = now;
			const w = node.clientWidth,
				h = node.clientHeight;
			if (!w || !h) return;
			const d = Math.min(2, devicePixelRatio);
			if (
				node.width !== Math.round(w * d) ||
				node.height !== Math.round(h * d)
			) {
				node.width = Math.round(w * d);
				node.height = Math.round(h * d);
				c.setTransform(d, 0, 0, d, 0, 0);
			}
			const motion = crossSection(c, {
				w,
				h,
				t: time.current,
				heading,
				waveHeight: height,
				side,
				aft,
				force,
				small: level === "A",
			});
			onMotion?.(motion.pitch, motion.roll);
		}
		const observer = new IntersectionObserver(([entry]) => {
			cancelAnimationFrame(id);
			if (entry?.isIntersecting) {
				last = 0;
				draw(performance.now());
			}
		});
		observer.observe(node);
		const resize = new ResizeObserver(() => {
			if (!moving) {
				last = 0;
				draw(performance.now());
			}
		});
		resize.observe(node);
		return () => {
			observer.disconnect();
			resize.disconnect();
			cancelAnimationFrame(id);
		};
	}, [heading, height, moving, onMotion, force, level, side, aft, time]);
	return (
		<canvas
			ref={canvas}
			role="img"
			aria-label={label}
			className="block aspect-[1.24] w-full rounded-xl sm:aspect-[2.16]"
		/>
	);
}
