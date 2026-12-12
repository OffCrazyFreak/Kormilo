import { useTranslations } from "use-intl";
import PlayRow from "@/components/custom/visuals/shared/play-row";
import { CALL_RECORDINGS } from "@/components/custom/visuals/vhf-radio-call/call-recordings";
import type { CallId } from "@/components/custom/visuals/vhf-radio-call/call-scripts";
import { useCallPlayer } from "@/components/custom/visuals/vhf-radio-call/use-call-player";
import { cn } from "@/lib/utils";

interface ICallListenProps {
	call: CallId;
}

/** The whole call read aloud in English, with the line being said marked in the transcript. */
export default function CallListen({ call }: ICallListenProps) {
	const t = useTranslations("visuals.vhf-radio-call");
	const { audio, lines } = CALL_RECORDINGS[call];
	const player = useCallPlayer(audio);
	const active = player.status === "playing" || player.status === "loading";
	const spoken =
		player.status === "playing"
			? lines.findLastIndex((line) => line.start <= player.elapsed)
			: -1;

	return (
		<div className="space-y-4">
			<PlayRow
				playing={active}
				onToggle={active ? player.stop : () => void player.play()}
				playLabel={t("listen.play", { name: t(`calls.${call}.name`) })}
				pauseLabel={t("listen.stop")}
			>
				<div className="min-w-0">
					<p className="font-serif text-lg leading-tight">
						{t("listen.title", { name: t(`calls.${call}.name`) })}
					</p>
					<p aria-live="polite" className="text-[0.8rem] text-ink/65">
						{player.status === "failed"
							? t("listen.failed")
							: t("listen.computerVoice")}
					</p>
				</div>
			</PlayRow>

			<ol lang="en" className="list-none space-y-2 p-0">
				{lines.map((line, position) => (
					<li
						key={line.start}
						className={cn(
							"rounded-2xl px-3 py-2 text-[0.94rem] leading-snug",
							line.reply
								? "ml-8 bg-tint"
								: "mr-8 border border-ink/12 bg-paper",
							position === spoken && "ring-2 ring-[#ffb43c]",
						)}
					>
						{line.text}
					</li>
				))}
			</ol>
		</div>
	);
}
