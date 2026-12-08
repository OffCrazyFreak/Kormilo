export const TOW_LENGTHS = ["short", "long"] as const;

/** COLREG rule 24: 200 m itself still counts as the short tow. */
export type TowLength = (typeof TOW_LENGTHS)[number];
