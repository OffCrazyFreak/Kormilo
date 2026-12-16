import Stage from "../shared/offshore/stage";
import { paintScreen, type Readout } from "./radio-screen";

interface IRadioStageProps {
	id: "vhf-radio-call" | "phonetic-alphabet" | "pan-pan-scenarios";
	radio: Readout;
}
export default function RadioStage({ id, radio }: IRadioStageProps) {
	const label = [radio.indicator, radio.text].join(" ");
	return (
		<Stage model={{ id }} frame={{ radio }} label={label}>
			<div className="relative mx-auto flex max-w-xl items-center gap-2 rounded-2xl border-4 border-[#506578] bg-linear-to-b from-[#334759] to-[#0c1928] px-3 py-5 shadow-inner">
				<div aria-hidden className="grid gap-3">
					{[0, 1].map((n) => (
						<div
							key={n}
							style={{
								transform: `rotate(${n ? ((radio.squelch ?? 3) - 5) * 25 : 32}deg)`,
							}}
							className="relative size-8 rounded-full border-2 border-[#b2ced6] bg-[#0a1a29] shadow-md sm:size-12"
						>
							<span className="absolute left-1/2 h-2 w-0.5 bg-[#fff9da]" />
						</div>
					))}
				</div>
				<div className="min-w-0 flex-1">
					<canvas
						width={800}
						height={300}
						ref={(node) => {
							const ctx = node?.getContext("2d");
							if (ctx) paintScreen(ctx, radio);
						}}
						aria-label={label}
						role="img"
						className="w-full rounded-lg border-4 border-[#08151f]"
					/>
					<div className="mt-2 flex gap-1" aria-hidden>
						{["16", "1/25", "DW", "▲", "▼"].map((key) => (
							<span
								key={key}
								className="grow rounded bg-[#43596c] py-1 text-center font-mono text-xs font-bold text-white first:bg-[#bb3827]"
							>
								{key}
							</span>
						))}
					</div>
				</div>
				<div aria-hidden className="grid w-[11%] justify-items-center gap-1">
					{Array.from({ length: 9 }, (_, i) => (
						<span
							key={i.toString()}
							className="h-1 w-full rounded-full bg-[#041421] shadow-[0_1px_#547084]"
						/>
					))}
					<span
						className="mt-1 size-2 rounded-full"
						style={{
							background:
								radio.on === false
									? "#697784"
									: radio.tx
										? "#ff674e"
										: "#50f3bc",
						}}
					/>
				</div>
			</div>
		</Stage>
	);
}
