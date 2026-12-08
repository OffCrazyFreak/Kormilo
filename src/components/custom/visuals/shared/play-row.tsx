import type { ReactNode } from "react";
import PlayToggle from "@/components/custom/visuals/shared/play-toggle";

interface IPlayRowProps {
	playing: boolean;
	onToggle: () => void;
	playLabel?: string;
	pauseLabel?: string;
	/** The note next to the button. */
	children: ReactNode;
}

/** The play button with a short note beside it, under a drawing. */
export default function PlayRow({
	playing,
	onToggle,
	playLabel,
	pauseLabel,
	children,
}: IPlayRowProps) {
	return (
		<div className="flex items-center gap-3">
			<PlayToggle
				playing={playing}
				onToggle={onToggle}
				playLabel={playLabel}
				pauseLabel={pauseLabel}
			/>
			{children}
		</div>
	);
}
