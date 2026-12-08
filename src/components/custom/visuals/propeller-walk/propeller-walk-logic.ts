export const MODES = ["izboj", "kormilo"] as const;
export const PROPELLERS = ["desnokretni", "lijevokretni"] as const;
export const GEARS = ["naprijed", "krmom"] as const;
export const RUDDERS = ["lijevo", "desno"] as const;

export type Mode = (typeof MODES)[number];
export type Propeller = (typeof PROPELLERS)[number];
export type Gear = (typeof GEARS)[number];
export type Rudder = (typeof RUDDERS)[number];
export type Side = "lijevo" | "desno";

export interface ISwing {
	/** Where the stern goes; none when the force is too small to draw. */
	stern?: Side;
	strength: "slabo" | "jako";
	/** Degrees the hull turns on screen, positive is clockwise (stern to the left). */
	angle: number;
	/** Which explanation fits; the component writes it out. */
	note: "astern" | "ahead" | "rudderAstern" | "rudderAhead";
}

/** Seen from astern: a desnokretni propeller turns clockwise going ahead and the other way astern. */
export function turnsClockwise(propeller: Propeller, gear: Gear): boolean {
	return (propeller === "desnokretni") === (gear === "naprijed");
}

function opposite(side: Side): Side {
	return side === "lijevo" ? "desno" : "lijevo";
}

function signed(side: Side, degrees: number): number {
	return side === "lijevo" ? degrees : -degrees;
}

/** Prop walk: astern from the lesson (desnokretni pulls the stern to the left), ahead from standard seamanship (weak, the other way). */
export function propellerSwing(propeller: Propeller, gear: Gear): ISwing {
	const asternSide: Side = propeller === "desnokretni" ? "lijevo" : "desno";

	if (gear === "krmom") {
		return {
			stern: asternSide,
			strength: "jako",
			angle: signed(asternSide, 8),
			note: "astern",
		};
	}

	const aheadSide = opposite(asternSide);

	return {
		stern: aheadSide,
		strength: "slabo",
		angle: signed(aheadSide, 2.5),
		note: "ahead",
	};
}

/** The rudder works only in the propeller wash, so ahead the stern goes against the rudder and astern almost nothing happens. */
export function rudderSwing(rudder: Rudder, gear: Gear): ISwing {
	if (gear === "krmom") {
		return {
			strength: "slabo",
			angle: 0,
			note: "rudderAstern",
		};
	}

	const stern = opposite(rudder);

	return {
		stern,
		strength: "jako",
		angle: signed(stern, 10),
		note: "rudderAhead",
	};
}
