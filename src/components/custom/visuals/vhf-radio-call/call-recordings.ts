import transcripts from "@/components/custom/visuals/vhf-radio-call/audio/lines.json";
import maydayAudio from "@/components/custom/visuals/vhf-radio-call/audio/mayday.mp3";
import panPanAudio from "@/components/custom/visuals/vhf-radio-call/audio/pan-pan.mp3";
import routineAudio from "@/components/custom/visuals/vhf-radio-call/audio/routine.mp3";
import securiteAudio from "@/components/custom/visuals/vhf-radio-call/audio/securite.mp3";
import type { CallId } from "@/components/custom/visuals/vhf-radio-call/call-scripts";

interface IRecordedLine {
	/** Seconds into the recording. */
	start: number;
	text: string;
	/** The other station speaking. */
	reply?: boolean;
}

interface ICallRecording {
	audio: string;
	lines: IRecordedLine[];
}

/** The English recordings and what they say when; `scripts/generate-radio-calls.py` writes the audio and `lines.json` together. */
export const CALL_RECORDINGS: Record<CallId, ICallRecording> = {
	mayday: { audio: maydayAudio, lines: transcripts.mayday },
	"pan-pan": { audio: panPanAudio, lines: transcripts["pan-pan"] },
	securite: { audio: securiteAudio, lines: transcripts.securite },
	routine: { audio: routineAudio, lines: transcripts.routine },
};
