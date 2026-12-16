import { type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import useProgress from "@/lib/progress/use-progress";
import { useAutoplay } from "../use-autoplay";
import { QuestionContext } from "./question";
import type { IFrame, IModel } from "./spec";
import ViewControls from "./view-controls";

interface IStageProps {
	model: IModel;
	frame?: IFrame;
	label?: string;
	children?: ReactNode;
	unavailable?: string;
	caption?: string;
	diagramFirst?: boolean;
	animate?: boolean;
	moving?: boolean;
	disabled?: boolean;
	onDiagram?: (flat: boolean) => void;
}
export default function Stage({
	model,
	frame = {},
	label,
	children,
	diagramFirst,
	animate = false,
	moving = false,
	disabled,
	onDiagram,
	unavailable,
	caption,
}: IStageProps) {
	const { diagram, setDiagram, running, setRunning, host, fallback } = useStage(
		{ model, frame, animate, moving, disabled, onDiagram, diagramFirst },
	);
	const t = useTranslations("visuals.shared");
	const title = useTranslations("visualGallery.titles");
	if (fallback) return children ?? unavailable;

	return (
		<div className="min-w-0 space-y-2">
			{children && (
				<ViewControls
					diagram={diagram}
					setDiagram={setDiagram}
					animate={animate}
					running={running}
					setRunning={setRunning}
				/>
			)}
			{diagram ? (
				children
			) : (
				<div
					ref={host}
					role="img"
					aria-label={label ?? title(model.id)}
					className="relative aspect-[1.24] w-full overflow-hidden rounded-xl bg-[#082638] sm:aspect-[1.64] [&_canvas]:size-full [&_canvas]:touch-pan-y"
				>
					<span className="absolute inset-0 grid place-items-center text-white text-sm">
						{t("frame.loading")}
					</span>
					<span className="empty:hidden pointer-events-none absolute top-2 left-2 z-10 rounded-md bg-[#082638]/90 px-2 py-1 font-semibold text-sm text-white">
						{caption}
					</span>
				</div>
			)}
		</div>
	);
}

function observeScene(
	node: HTMLDivElement,
	key: string,
	small: boolean,
	read: () => { frame: IFrame; moving: boolean },
	failed: () => void,
) {
	let stop: (() => void) | undefined;
	let visible = false;
	let cancelled = false;
	const observer = new IntersectionObserver(([entry]) => {
		visible = !!entry?.isIntersecting;
		if (!visible) {
			stop?.();
			stop = undefined;
			return;
		}
		import("./renderer")
			.then(({ mount }) => {
				if (!cancelled && visible && !stop)
					stop = mount(node, JSON.parse(key), small, read, failed);
			})
			.catch(() => {
				if (!cancelled) failed();
			});
	});
	observer.observe(node);
	return () => {
		cancelled = true;
		observer.disconnect();
		stop?.();
	};
}

function useStage({
	model,
	frame = {},
	animate = false,
	moving = false,
	disabled,
	onDiagram,
	diagramFirst,
}: IStageProps) {
	const question = useContext(QuestionContext);
	const { level } = useProgress();

	const [diagram, setDiagram] = useState(Boolean(diagramFirst));
	const [failed, setFailed] = useState(false);
	const host = useRef<HTMLDivElement>(null);
	const latest = useRef({ frame, moving });
	const key = JSON.stringify(model);
	const [running, setRunning] = useAutoplay(true);
	const playing = moving || (animate && running);
	const fallback = [question, disabled, failed].some(Boolean);
	useEffect(() => {
		onDiagram?.(fallback || diagram);
	}, [onDiagram, diagram, fallback]);
	useEffect(() => {
		latest.current = { frame, moving: playing };
	}, [frame, playing]);
	useEffect(() => {
		const node = host.current;
		if (!node || diagram || fallback) return;
		return observeScene(
			node,
			key,
			level === "A",
			() => latest.current,
			() => setFailed(true),
		);
	}, [key, level, fallback, diagram]);
	return { diagram, setDiagram, running, setRunning, host, fallback };
}
