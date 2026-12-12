import { useAnimationFrame } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { getAudioContext } from "@/components/custom/visuals/shared/audio-context";
import { takeOverSound } from "@/components/custom/visuals/shared/current-sound";

type PlayerStatus = "idle" | "loading" | "playing" | "failed";

/** Plays one recording through Web Audio, because iPhones cannot play an <audio> file that the service worker serves without range support. */
export function useCallPlayer(src: string) {
	const source = useRef<AudioBufferSourceNode | null>(null);
	const startedAt = useRef(0);
	// Counts plays and stops, so a download that ends after a stop does not start to play.
	const attempt = useRef(0);
	const [status, setStatus] = useState<PlayerStatus>("idle");
	const [elapsed, setElapsed] = useState(0);

	function silence() {
		attempt.current += 1;
		source.current?.stop();
		source.current = null;
	}

	function stop() {
		silence();
		setStatus("idle");
		setElapsed(0);
	}

	async function play() {
		takeOverSound(stop);
		silence();

		const current = attempt.current;
		const context = getAudioContext();

		if (!context) {
			setStatus("failed");

			return;
		}

		setStatus("loading");

		try {
			// Started here, inside the tap, because iPhones unlock sound only then.
			const unlocked = context.resume();
			const response = await fetch(src);

			if (!response.ok) {
				throw new Error(`Recording answered ${response.status}`);
			}

			const buffer = await context.decodeAudioData(
				await response.arrayBuffer(),
			);

			await unlocked;

			if (attempt.current !== current) {
				return;
			}

			const node = context.createBufferSource();

			node.buffer = buffer;
			node.connect(context.destination);
			node.onended = () => {
				if (attempt.current === current) {
					stop();
				}
			};
			node.start();
			source.current = node;
			startedAt.current = context.currentTime;
			setElapsed(0);
			setStatus("playing");
		} catch {
			if (attempt.current === current) {
				setStatus("failed");
			}
		}
	}

	useAnimationFrame(() => {
		const context = source.current?.context;

		if (context) {
			setElapsed(context.currentTime - startedAt.current);
		}
	});

	useEffect(() => {
		return () => {
			attempt.current += 1;
			source.current?.stop();
		};
	}, []);

	return { status, elapsed, play, stop };
}
