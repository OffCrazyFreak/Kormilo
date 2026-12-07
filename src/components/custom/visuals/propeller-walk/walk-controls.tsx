import type {
	Gear,
	Mode,
	Propeller,
	Rudder,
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

const MODE_OPTIONS = [
	{ value: "izboj", label: "Izboj krme" },
	{ value: "kormilo", label: "Kormilo" },
] as const;

const PROPELLER_OPTIONS = [
	{ value: "desnokretni", label: "Desnokretni" },
	{ value: "lijevokretni", label: "Lijevokretni" },
] as const;

const GEAR_OPTIONS = [
	{ value: "naprijed", label: "Naprijed" },
	{ value: "krmom", label: "Krmom" },
] as const;

const RUDDER_OPTIONS = [
	{ value: "lijevo", label: "Lijevo" },
	{ value: "desno", label: "Desno" },
] as const;

const ROW = "flex flex-wrap items-center gap-x-3 gap-y-1";
const ROW_TITLE = "w-16 text-[0.8rem] text-ink/70";

/** The view switch plus the propeller, gear and rudder toggles the view uses. */
export default function WalkControls(props: IWalkControlsProps) {
	return (
		<div className="space-y-2">
			<OptionButtons
				label="Što gledaš"
				options={MODE_OPTIONS}
				value={props.mode}
				onChange={props.onMode}
			/>

			{props.mode === "izboj" && (
				<div className={ROW}>
					<span aria-hidden="true" className={ROW_TITLE}>
						Vijak
					</span>
					<OptionButtons
						label="Vijak"
						options={PROPELLER_OPTIONS}
						value={props.propeller}
						onChange={props.onPropeller}
					/>
				</div>
			)}
			<div className={ROW}>
				<span aria-hidden="true" className={ROW_TITLE}>
					Vožnja
				</span>
				<OptionButtons
					label="Vožnja"
					options={GEAR_OPTIONS}
					value={props.gear}
					onChange={props.onGear}
				/>
			</div>
			{props.mode === "kormilo" && (
				<div className={ROW}>
					<span aria-hidden="true" className={ROW_TITLE}>
						Kormilo
					</span>
					<OptionButtons
						label="Kormilo"
						options={RUDDER_OPTIONS}
						value={props.rudder}
						onChange={props.onRudder}
					/>
				</div>
			)}
		</div>
	);
}
