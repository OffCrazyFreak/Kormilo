import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

// Brand gold, ivory, sea blue and signal green, so it reads as Kormilo rather than a party.
const COLOURS = ["#e0ab45", "#fffae8", "#4cc2ff", "#5fe0a8"];
const PIECES = 22;

interface ICelebrationBurstProps {
	className?: string;
	/** How far the flags fly, in pixels; a short picture needs a short throw to stay visible. */
	reach?: number;
}

/** A one-off burst of small flags for a real milestone; CSS only, and hidden for anyone who asks for less motion. */
export default function CelebrationBurst({
	className,
	reach = 70,
}: ICelebrationBurstProps) {
	return (
		<div
			aria-hidden="true"
			className={cn(
				"pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden",
				className,
			)}
		>
			{Array.from({ length: PIECES }, (_, index) => {
				const angle = (index / PIECES) * 360;
				const distance = reach + ((index * 37) % Math.round(reach * 0.85));
				const style = {
					"--burst-x": `${Math.cos((angle * Math.PI) / 180) * distance}px`,
					"--burst-y": `${Math.sin((angle * Math.PI) / 180) * distance}px`,
					"--burst-turn": `${(index % 2 === 0 ? 1 : -1) * (180 + index * 23)}deg`,
					animationDelay: `${(index % 5) * 30}ms`,
					backgroundColor: COLOURS[index % COLOURS.length],
				} as CSSProperties;

				return (
					<span
						key={angle}
						className="celebration-piece absolute top-1/2 left-1/2 h-2.5 w-1.5 rounded-[1px]"
						style={style}
					/>
				);
			})}
		</div>
	);
}
