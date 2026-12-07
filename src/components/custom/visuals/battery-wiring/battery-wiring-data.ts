export const WIRINGS = ["serijski", "paralelni"] as const;
export type Wiring = (typeof WIRINGS)[number];

export const BATTERY_VOLTS = 12;
export const BATTERY_AH = 100;

export interface IWiringInfo {
	label: string;
	rule: string;
	volts: number;
	ampereHours: number;
	/** Which of the two results the connection adds up; the other stays as it is for one battery. */
	adds: "napon" | "kapacitet";
	sum: string;
}

export const WIRING_INFO: Record<Wiring, IWiringInfo> = {
	serijski: {
		label: "Serijski",
		rule: "plus jednog na minus drugog",
		volts: BATTERY_VOLTS * 2,
		ampereHours: BATTERY_AH,
		adds: "napon",
		sum: "12 V + 12 V = 24 V",
	},
	paralelni: {
		label: "Paralelni",
		rule: "plus na plus, minus na minus",
		volts: BATTERY_VOLTS,
		ampereHours: BATTERY_AH * 2,
		adds: "kapacitet",
		sum: "100 Ah + 100 Ah = 200 Ah",
	},
};
