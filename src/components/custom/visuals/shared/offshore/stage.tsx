import { type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { useTranslations } from "use-intl";
import { useVisualMode } from "@/lib/animation/visual-mode";
import useProgress from "@/lib/progress/use-progress";
import { isOffshoreLesson } from "./lessons/offshore-lessons";
import SceneSurface from "./lessons/scene-surface";
import { QuestionContext } from "./question";
import type { IFrame, IModel } from "./spec";

interface IStageProps {
	model: IModel;
	clock?: { current: number };
	frame?: IFrame;
	label?: string;
	children?: ReactNode;
	unavailable?: string;
	caption?: string;
	moving?: boolean;
	disabled?: boolean;
	onDiagram?: (flat: boolean) => void;
}
export default function Stage({
	model,
	clock,
	frame = {},
	label,
	children,
	moving = false,
	disabled,
	onDiagram,
	unavailable,
	caption,
}: IStageProps) {
	const [reset, setReset] = useState(0);
	const offshore = isOffshoreLesson(model.id);

	const { host, fallback } = useStage(
		{ model, clock, frame, moving, disabled, onDiagram },
		reset,
	);
	const title = useTranslations("visualGallery.titles");
	if (fallback) return children ?? unavailable;

	return (
		<div className="min-w-0 space-y-2">
			<SceneSurface
				host={host}
				id={model.id}
				diagram={children}
				label={label ?? title(model.id)}
				offshore={offshore}
				caption={caption}
				onReset={() => setReset((n) => n + 1)}
			/>
		</div>
	);
}

function observeScene(
	node: HTMLDivElement,
	id: IModel["id"],
	small: boolean,
	read: () => { key: string; frame: IFrame; moving: boolean; reset: number },
	failed: () => void,
	clock?: { current: number },
) {
	let session: ReturnType<typeof import("./renderer").mount> | undefined;
	let release: number | undefined;
	let visible = false;
	let cancelled = false;
	const observer = new IntersectionObserver(([entry]) => {
		visible = !!entry?.isIntersecting;
		clearTimeout(release);
		if (!visible) {
			session?.pause();
			release = window.setTimeout(() => {
				session?.dispose();
				session = undefined;
			}, 1500);
			return;
		}
		if (session) {
			session.resume();
			return;
		}
		import("./renderer")
			.then(({ mount }) => {
				if (!cancelled && visible && !session)
					session = mount(node, id, small, read, failed, clock);
			})
			.catch(() => {
				if (!cancelled) failed();
			});
	});
	observer.observe(node);
	return () => {
		cancelled = true;
		observer.disconnect();
		clearTimeout(release);
		session?.dispose();
	};
}

function useStage(
	{
		model,
		clock,
		frame = {},
		moving = false,
		disabled,
		onDiagram,
	}: IStageProps,
	reset: number,
) {
	const mode = useVisualMode();
	const question = useContext(QuestionContext);
	const { level } = useProgress();

	const [failed, setFailed] = useState(false);
	const host = useRef<HTMLDivElement>(null);
	const key = JSON.stringify(model);
	const latest = useRef({ key, frame, moving, reset });
	const fallback = [question, disabled, failed, mode === "2D"].some(Boolean);
	useEffect(() => {
		onDiagram?.(fallback);
	}, [onDiagram, fallback]);
	useEffect(() => {
		latest.current = { key, frame, moving, reset };
	}, [key, frame, moving, reset]);
	useEffect(() => {
		const node = host.current;
		if (!node || fallback || !mode) return;
		return observeScene(
			node,
			model.id,
			level === "A",
			() => latest.current,
			() => setFailed(true),
			clock,
		);
	}, [level, fallback, model.id, clock, mode]);
	return { host, fallback };
}
