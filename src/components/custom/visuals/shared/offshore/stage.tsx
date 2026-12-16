import { type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import useProgress from "@/lib/progress/use-progress";
import { useAutoplay } from "../use-autoplay";
import { isOffshoreLesson } from "./lessons/offshore-lessons";
import SceneSurface from "./lessons/scene-surface";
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
	const [reset, setReset] = useState(0);
	const offshore = isOffshoreLesson(model.id);

	const { diagram, setDiagram, running, setRunning, host, fallback } = useStage(
		{
			model,
			frame,
			animate,
			moving,
			disabled,
			onDiagram,
			diagramFirst,
		},
		reset,
	);

	const title = useTranslations("visualGallery.titles");
	if (fallback) return children ?? unavailable;

	return (
		<div className="min-w-0 space-y-2">
			{children && !offshore && (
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
				<SceneSurface
					host={host}
					id={model.id}
					diagram={children}
					label={label ?? title(model.id)}
					offshore={offshore}
					caption={caption}
					onReset={() => setReset((n) => n + 1)}
				/>
			)}
		</div>
	);
}

function observeScene(
	node: HTMLDivElement,
	key: string,
	small: boolean,
	read: () => { frame: IFrame; moving: boolean; reset: number },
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

function useStage(
	{
		model,
		frame = {},
		animate = false,
		moving = false,
		disabled,
		onDiagram,
		diagramFirst,
	}: IStageProps,
	reset: number,
) {
	const question = useContext(QuestionContext);
	const { level } = useProgress();

	const [diagram, setDiagram] = useState(
		Boolean(diagramFirst && !isOffshoreLesson(model.id)),
	);
	const [failed, setFailed] = useState(false);
	const host = useRef<HTMLDivElement>(null);
	const latest = useRef({ frame, moving, reset });
	const key = JSON.stringify(model);
	const [running, setRunning] = useAutoplay(true);
	const playing = moving || (animate && running);
	const fallback = [question, disabled, failed].some(Boolean);
	useEffect(() => {
		onDiagram?.(fallback || diagram);
	}, [onDiagram, diagram, fallback]);
	useEffect(() => {
		latest.current = { frame, moving: playing, reset };
	}, [frame, playing, reset]);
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
