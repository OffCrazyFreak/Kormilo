import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";

interface IViewControlsProps {
	diagram: boolean;
	setDiagram: (v: boolean) => void;
	animate: boolean;
	running: boolean;
	setRunning: (v: boolean) => void;
}
export default function ViewControls({
	diagram,
	setDiagram,
	animate,
	running,
	setRunning,
}: IViewControlsProps) {
	const t = useTranslations("visuals.shared");
	return (
		<div className="flex items-center justify-end gap-1">
			{animate && !diagram && (
				<Button
					type="button"
					className="min-h-11"
					variant="outline"
					onClick={() => setRunning(!running)}
				>
					{running ? t("pause") : t("play")}
				</Button>
			)}
			{["3D", "2D"].map((item, i) => (
				<Button
					key={item}
					type="button"
					className="min-h-11"
					variant={diagram === (i === 1) ? "default" : "outline"}
					aria-pressed={diagram === (i === 1)}
					onClick={() => setDiagram(i === 1)}
				>
					{item}
				</Button>
			))}
		</div>
	);
}
