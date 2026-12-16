import { Maximize, Minimize, RotateCcw } from "lucide-react";
import { type RefObject, useEffect, useState } from "react";
import { useTranslations } from "use-intl";

interface ISceneToolsProps {
	host: RefObject<HTMLDivElement | null>;
	onReset?: () => void;
}

export default function SceneTools({ host, onReset }: ISceneToolsProps) {
	const t = useTranslations("visuals.shared.frame");
	const [supported, setSupported] = useState(false);
	const [full, setFull] = useState(false);
	const [orbit, setOrbit] = useState(false);
	async function toggleFullscreen() {
		const shell = host.current?.parentElement;
		if (!shell) return;
		try {
			if (document.fullscreenElement === shell) await document.exitFullscreen();
			else await shell.requestFullscreen();
		} catch {
			setFull(document.fullscreenElement === shell);
		}
	}
	useEffect(() => {
		const node = host.current;
		if (!node) return;
		setSupported(document.fullscreenEnabled);
		function sync() {
			setFull(document.fullscreenElement === node?.parentElement);
		}
		function syncOrbit() {
			setOrbit(!!node?.querySelector("canvas[tabindex]"));
		}
		sync();
		syncOrbit();
		const observer = new MutationObserver(syncOrbit);
		observer.observe(node, {
			childList: true,
			subtree: true,
			attributeFilter: ["tabindex"],
		});
		document.addEventListener("fullscreenchange", sync);
		return () => {
			observer.disconnect();
			document.removeEventListener("fullscreenchange", sync);
		};
	}, [host]);
	const label = full ? t("exit") : t("expand");
	return (
		<div className="absolute top-1 right-1 z-10 flex gap-1 [&_button]:grid [&_button]:size-11 [&_button]:place-items-center [&_button]:rounded-lg [&_button]:bg-[#041b27]/85 [&_button]:text-white [&_button:hover]:bg-[#145169]">
			{orbit && onReset && (
				<button
					type="button"
					onClick={onReset}
					aria-label={t("camera")}
					title={t("camera")}
				>
					<RotateCcw size={18} />
				</button>
			)}
			{supported && (
				<button
					type="button"
					aria-label={label}
					title={label}
					onClick={toggleFullscreen}
				>
					{full ? <Minimize size={18} /> : <Maximize size={18} />}
				</button>
			)}
		</div>
	);
}
