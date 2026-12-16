import { type ReactNode, useEffect, useRef, useState } from "react";
import { Scene } from "./scene";

interface IViewportProps {
	children: ReactNode;
	disabled?: boolean;
	label?: string;
	moving?: boolean;
	orbit?: number;
	draw: (scene: Scene) => void;
}
export default function Viewport({
	children,
	disabled,
	label,
	moving = false,
	orbit = 0,
	draw,
}: IViewportProps) {
	const canvas = useRef<HTMLCanvasElement>(null);
	const angle = useRef(0),
		time = useRef(0);
	const [fallback, setFallback] = useState(false);
	useEffect(() => {
		const node = disabled ? null : canvas.current;
		if (!node) return;
		const c = node.getContext("2d");
		if (!c) {
			setFallback(true);
			return;
		}
		let frame = 0,
			last = 0,
			start = 0,
			visible = false;
		function render(now: number) {
			if (!c) return;
			last = now;
			c.save();
			c.setTransform(2, 0, 0, 2, 0, 0);
			c.lineJoin = "round";
			c.lineCap = "round";
			draw(new Scene(c, time.current, angle.current));
			c.restore();
		}
		function tick(now: number) {
			frame = requestAnimationFrame(tick);
			if (now - last < 32) return;
			if (last) time.current += Math.min(0.08, (now - last) / 1000);
			render(now);
		}
		function down(e: PointerEvent) {
			if (node && orbit) {
				node.setPointerCapture(e.pointerId);
				start = e.clientX - (angle.current * node.clientWidth) / 180;
			}
		}
		function move(e: PointerEvent) {
			if (!node?.hasPointerCapture(e.pointerId)) return;
			angle.current = Math.max(
				-orbit,
				Math.min(orbit, ((e.clientX - start) * 180) / node.clientWidth),
			);
			if (!moving) {
				last = 0;
				render(performance.now());
			}
		}
		node.addEventListener("pointerdown", down);
		node.addEventListener("pointermove", move);
		render(performance.now());
		const observer = new IntersectionObserver((entries) => {
			visible = !!entries[0]?.isIntersecting;
			cancelAnimationFrame(frame);
			last = 0;
			if (visible) frame = requestAnimationFrame(tick);
		});
		watchMotion(observer, node, moving);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			node.removeEventListener("pointerdown", down);
			node.removeEventListener("pointermove", move);
		};
	}, [draw, moving, orbit, disabled]);
	if (disabled || fallback) return children;
	return (
		<canvas
			ref={canvas}
			width={1600}
			height={900}
			role={label ? "img" : undefined}
			aria-label={label}
			aria-hidden={!label}
			className="block w-full rounded-2xl"
			style={orbitStyle(orbit)}
		/>
	);
}

function orbitStyle(limit: number) {
	return limit ? { cursor: "grab", touchAction: "pan-y" as const } : undefined;
}

function watchMotion(
	observer: IntersectionObserver,
	node: HTMLCanvasElement,
	moving: boolean,
) {
	if (moving) observer.observe(node);
}
