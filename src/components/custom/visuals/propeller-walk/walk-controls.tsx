import { useTranslations } from "use-intl";
import {
	GEARS,
	type Gear,
	MODES,
	type Mode,
	PROPELLERS,
	type Propeller,
	RUDDERS,
	type Rudder,
} from "@/components/custom/visuals/propeller-walk/propeller-walk-logic";
import OptionButtons from "@/components/custom/visuals/shared/option-buttons";

interface IWalkControlsProps {
	mode: Mode;
	propeller: Propeller;
	gear: Gear;
	rudder: Rudder;
	onMode: (mode: Mode) => void;
	onPropeller: (propeller: Propeller) => void;
	onGear: (gear: Gear) => void;
	onRudder: (rudder: Rudder) => void;
}

const ROW = "flex flex-wrap items-center gap-x-3 gap-y-1";
const ROW_TITLE = "w-16 text-[0.8rem] text-ink/70";

/** The view switch plus the propeller, gear and rudder toggles the view uses. */
export default function WalkControls(props: IWalkControlsProps) {
	const t = useTranslations("visuals.propeller-walk.controls");

	return (
		<div className="space-y-2">
			<OptionButtons
				tone="night"
				label={t("viewLabel")}
				options={MODES.map((value) => ({
					value,
					label: t(`modes.${value}`),
				}))}
				value={props.mode}
				onChange={props.onMode}
			/>

			{props.mode === "izboj" && (
				<div className={ROW}>
					<span aria-hidden="true" className={ROW_TITLE}>
						{t("propellerLabel")}
					</span>
					<OptionButtons
						tone="night"
						label={t("propellerLabel")}
						options={PROPELLERS.map((value) => ({
							value,
							label: t(`propellers.${value}`),
						}))}
						value={props.propeller}
						onChange={props.onPropeller}
					/>
				</div>
			)}
			<div className={ROW}>
				<span aria-hidden="true" className={ROW_TITLE}>
					{t("gearLabel")}
				</span>
				<OptionButtons
					tone="night"
					label={t("gearLabel")}
					options={GEARS.map((value) => ({
						value,
						label: t(`gears.${value}`),
					}))}
					value={props.gear}
					onChange={props.onGear}
				/>
			</div>
			{props.mode === "kormilo" && (
				<div className={ROW}>
					<span aria-hidden="true" className={ROW_TITLE}>
						{t("rudderLabel")}
					</span>
					<OptionButtons
						tone="night"
						label={t("rudderLabel")}
						options={RUDDERS.map((value) => ({
							value,
							label: t(`rudders.${value}`),
						}))}
						value={props.rudder}
						onChange={props.onRudder}
					/>
				</div>
			)}
		</div>
	);
}
