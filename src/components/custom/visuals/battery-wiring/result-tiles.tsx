import { useTranslations } from "use-intl";
import {
	WIRING_INFO,
	type Wiring,
} from "@/components/custom/visuals/battery-wiring/battery-wiring-data";
import { cn } from "@/lib/utils";

interface IResultTilesProps {
	wiring: Wiring;
}

interface ITileProps {
	title: string;
	value: string;
	added: boolean;
}

function Tile({ title, value, added }: ITileProps) {
	const t = useTranslations("visuals.battery-wiring");

	return (
		<div
			className={cn(
				"rounded-2xl p-3",
				added ? "bg-brand text-white" : "bg-tint text-ink",
			)}
		>
			<p className="text-[0.8rem] opacity-80">{title}</p>
			<p className="font-serif text-2xl">{value}</p>
			<p className="text-[0.8rem]">{added ? t("added") : t("unchanged")}</p>
		</div>
	);
}

/** The resulting voltage and capacity; the tile of the quantity that adds up is highlighted. */
export default function ResultTiles({ wiring }: IResultTilesProps) {
	const info = WIRING_INFO[wiring];
	const t = useTranslations("visuals.battery-wiring");

	return (
		<div className="space-y-3">
			<div className="grid grid-cols-2 gap-3">
				<Tile
					title={t("voltage")}
					value={t("volts", { value: info.volts })}
					added={info.adds === "napon"}
				/>
				<Tile
					title={t("capacity")}
					value={t("ampereHours", { value: info.ampereHours })}
					added={info.adds === "kapacitet"}
				/>
			</div>

			<p className="text-[0.9rem] leading-relaxed">
				{t(`wirings.${wiring}.summary`)}
			</p>
		</div>
	);
}
