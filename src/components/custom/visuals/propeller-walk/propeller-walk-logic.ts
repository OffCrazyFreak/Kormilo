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
	text: string;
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

function sideWord(side: Side): string {
	return side === "lijevo" ? "ulijevo" : "udesno";
}

/** Prop walk: astern from the lesson (desnokretni pulls the stern to the left), ahead from standard seamanship (weak, the other way). */
export function propellerSwing(propeller: Propeller, gear: Gear): ISwing {
	const asternSide: Side = propeller === "desnokretni" ? "lijevo" : "desno";

	if (gear === "krmom") {
		const bok = asternSide === "lijevo" ? "lijevim" : "desnim";

		return {
			stern: asternSide,
			strength: "jako",
			angle: signed(asternSide, 8),
			text: `U vožnji krmom vijak se vrti obrnuto i krma se zanosi ${sideWord(asternSide)}. Zato lakše pristaješ ${bok} bokom.`,
		};
	}

	const aheadSide = opposite(asternSide);

	return {
		stern: aheadSide,
		strength: "slabo",
		angle: signed(aheadSide, 2.5),
		text: `U vožnji naprijed izboj je slab: krma se tek malo zanosi ${sideWord(aheadSide)}, a kormilo to lako ispravi.`,
	};
}

/** The rudder works only in the propeller wash, so ahead the stern goes against the rudder and astern almost nothing happens. */
export function rudderSwing(rudder: Rudder, gear: Gear): ISwing {
	if (gear === "krmom") {
		return {
			strength: "slabo",
			angle: 0,
			text: "U vožnji krmom mlaz vijka ne struji preko kormila, pa kormilo gotovo ne djeluje.",
		};
	}

	const stern = opposite(rudder);

	return {
		stern,
		strength: "jako",
		angle: signed(stern, 10),
		text: `Mlaz vijka udara u list kormila i skreće ${sideWord(rudder)}. Krmu gura ${sideWord(stern)}, pa pramac ide ${sideWord(rudder)}.`,
	};
}
