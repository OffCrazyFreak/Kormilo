export const WIRINGS = ["serijski", "paralelni"] as const;
export type Wiring = (typeof WIRINGS)[number];

export const BATTERY_VOLTS = 12;
export const BATTERY_AH = 100;

interface IWiringInfo {
	volts: number;
	ampereHours: number;
	/** Which of the two results the connection adds up; the other stays as it is for one battery. */
	adds: "napon" | "kapacitet";
}

/** Labels and sentences are in `visuals.battery-wiring.wirings.<id>`. */
export const WIRING_INFO: Record<Wiring, IWiringInfo> = {
	serijski: {
		volts: BATTERY_VOLTS * 2,
		ampereHours: BATTERY_AH,
		adds: "napon",
	},
	paralelni: {
		volts: BATTERY_VOLTS,
		ampereHours: BATTERY_AH * 2,
		adds: "kapacitet",
	},
};
