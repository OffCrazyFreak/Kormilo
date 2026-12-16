import Stage from "../shared/offshore/stage";
import PlayToggle from "../shared/play-toggle";
import { useAutoplay } from "../shared/use-autoplay";
import WaveScene from "../wave-heading/wave-scene";
import { seaAmplitude } from "./beaufort-data";

interface ISeaStateProps {
	force: number;
	label: string;
	frozen?: boolean;
}

export default function SeaState({
	force,
	label,
	frozen = false,
}: ISeaStateProps) {
	const [playing, setPlaying] = useAutoplay(!frozen);
	const height = seaAmplitude(force) * 2;
	return (
		<div className="space-y-2">
			<Stage
				model={{ id: "beaufort-scale" }}
				disabled={frozen}
				label={label}
				moving={playing}
				frame={{ value: force, waveHeight: height }}
			>
				<WaveScene
					label={label}
					heading={0}
					height={height}
					moving={playing}
					force={force}
				/>
			</Stage>
			{!frozen && (
				<div className="flex items-center gap-3">
					<PlayToggle
						playing={playing}
						tone="night"
						onToggle={() => setPlaying(!playing)}
					/>
					<div className="flex h-6 flex-1 items-end gap-1" aria-hidden>
						{Array.from({ length: 13 }, (_, i) => (
							<span
								key={String(i + 1)}
								className="flex-1 rounded-sm"
								style={{
									height: 4 + i * 1.6,
									opacity: i <= force ? 1 : 0.22,
									background:
										i < 4 ? "#7be0db" : i <= 6 ? "#ffd585" : "#ff8b67",
								}}
							/>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
