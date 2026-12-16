import { useState } from "react";
import { useTranslations } from "use-intl";
import Stage from "../shared/offshore/stage";
import OptionButtons from "../shared/option-buttons";
import FleetProfile from "./fleet-profile";

const boats = ["sail", "fish", "tug"] as const;
export default function FleetView() {
	const t = useTranslations("visuals.collision-situations.fleet");
	const [variant, select] = useState<(typeof boats)[number]>("sail");
	const [open, setOpen] = useState(false);
	return (
		<details
			onToggle={(e) => setOpen(e.currentTarget.open)}
			className="space-y-3"
		>
			<summary className="cursor-pointer py-3 font-semibold">
				{t("inspect")}
			</summary>
			{open && (
				<>
					<OptionButtons
						tone="night"
						label={t("inspect")}
						options={boats.map((value) => ({ value, label: t(value) }))}
						value={variant}
						onChange={select}
					/>
					<Stage
						model={{ id: "collision-situations", kind: "inspection", variant }}
						label={t(variant)}
					>
						<FleetProfile variant={variant} label={t(variant)} />
					</Stage>
				</>
			)}
		</details>
	);
}
