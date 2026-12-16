import type { ReactNode, RefObject } from "react";
import { useTranslations } from "use-intl";
import SceneTools from "./scene-tools";

interface ISceneSurfaceProps {
	host: RefObject<HTMLDivElement | null>;
	label: string;
	offshore: boolean;
	id: string;
	diagram?: ReactNode;
	caption?: string;
	onReset: () => void;
}
export default function SceneSurface({
	host,
	label,
	offshore,
	id,
	diagram,
	caption,
	onReset,
}: ISceneSurfaceProps) {
	const paper = id === "chart-triangles" ? diagram : undefined;
	const square = [
		"adriatic-current",
		"adriatic-winds",
		"wind-current-arrows",
	].includes(id);
	const t = useTranslations("visuals.shared");
	return (
		<div
			className={
				paper
					? "relative aspect-square w-full"
					: "relative fullscreen:grid fullscreen:place-items-center fullscreen:bg-[#082638]"
			}
		>
			{paper}
			<div
				ref={host}
				aria-hidden={paper ? true : undefined}
				role="img"
				aria-label={label}
				className={
					paper
						? "pointer-events-none absolute inset-0 [&_canvas]:size-full"
						: square
							? "relative aspect-square w-full overflow-hidden rounded-xl bg-[#082638] [&_canvas]:size-full [div:fullscreen>&]:h-full [div:fullscreen>&]:aspect-auto"
							: offshore
								? "relative aspect-[1.07] w-full overflow-hidden rounded-xl bg-[#082638] sm:aspect-[1.78] [&_canvas]:size-full [&_canvas]:touch-pan-y [div:fullscreen>&]:h-full [div:fullscreen>&]:aspect-auto"
								: "relative aspect-[1.24] w-full overflow-hidden rounded-xl bg-[#082638] sm:aspect-[1.64] [&_canvas]:size-full [&_canvas]:touch-pan-y"
				}
			>
				<span
					aria-hidden
					className="absolute inset-0 grid place-items-center text-white text-sm"
				>
					{!paper && t("frame.loading")}
				</span>
				<span className="empty:hidden pointer-events-none absolute top-2 left-2 z-10 max-w-[55%] rounded-md bg-[#082638]/90 px-2 py-1 font-semibold text-sm text-white">
					{caption}
				</span>
			</div>
			{offshore && !paper && <SceneTools host={host} onReset={onReset} />}
		</div>
	);
}
