export type LightColor = "white" | "red" | "green" | "yellow" | "blue";

type RhythmKind =
	| "fixed"
	| "flash"
	| "long-flash"
	| "occulting"
	| "isophase"
	| "quick"
	| "very-quick"
	| "ultra-quick"
	| "morse"
	| "alternating";

/** What one part of a code says, as data; `useLightMeaning` turns it into text. */
export type LightMeaning =
	| {
			kind: "rhythm";
			rhythm: RhythmKind;
			groups: number[];
			morse: string | null;
			plusLongFlash: boolean;
	  }
	| { kind: "colors"; colors: LightColor[]; alternating: boolean }
	| { kind: "period" | "height"; value: string }
	| { kind: "range"; miles: number[] }
	| {
			kind: "range-by-color";
			ranges: { miles: number; color: LightColor }[];
	  }
	| { kind: "invalid-groups"; flashes: number; groups: number }
	| { kind: "invalid-morse" | "unknown" };

export interface ILightPart {
	text: string;
	meaning: LightMeaning;
	known: boolean;
}

export interface ILightCharacteristic {
	rhythm: RhythmKind;
	/** Flashes per group: [] for none, [3] for Fl(3), [2, 1] for Fl(2+1). */
	groups: number[];
	plusLongFlash: boolean;
	morse: string | null;
	colors: LightColor[];
	period: number | null;
	height: number | null;
	ranges: number[];
	parts: ILightPart[];
}

/** International abbreviations first, then the HHI (Croatian) ones from the Popis svjetala legend. */
export const RHYTHM_CODES: Record<string, RhythmKind> = {
	F: "fixed",
	Fl: "flash",
	Bl: "flash",
	LFl: "long-flash",
	DBl: "long-flash",
	Oc: "occulting",
	Pk: "occulting",
	Iso: "isophase",
	Izo: "isophase",
	Q: "quick",
	K: "quick",
	VQ: "very-quick",
	VK: "very-quick",
	UQ: "ultra-quick",
	UK: "ultra-quick",
	Mo: "morse",
};

/** "B" is white in HHI notation; English charts write W. */
export const COLOR_CODES: Record<string, LightColor> = {
	W: "white",
	B: "white",
	R: "red",
	C: "red",
	G: "green",
	Z: "green",
	Y: "yellow",
	Ž: "yellow",
	Bu: "blue",
	Pl: "blue",
};
