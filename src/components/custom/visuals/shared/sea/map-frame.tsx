import { type ReactNode, useRef } from "react";
import SceneTools from "../offshore/lessons/scene-tools";

interface IMapFrameProps {
	children: ReactNode;
	question: boolean;
}
export default function MapFrame({ children, question }: IMapFrameProps) {
	const host = useRef<HTMLDivElement>(null);
	return (
		<div className="relative fullscreen:grid fullscreen:place-items-center fullscreen:bg-[#082638]">
			<div
				ref={host}
				className="w-full [div:fullscreen>&_svg]:max-w-full [div:fullscreen>&_svg]:h-screen"
			>
				{children}
			</div>
			{!question && <SceneTools host={host} />}
		</div>
	);
}
