export interface IBilgeStep {
	label: string;
	text: string;
	blowerOn: boolean;
	vapour: boolean;
	engineMayStart: boolean;
}

export const BILGE_STEPS: readonly IBilgeStep[] = [
	{
		label: "Pare dolje",
		text: "Benzinske pare su teže od zraka i skupljaju se na dnu. Iskra pri paljenju može ih zapaliti.",
		blowerOn: false,
		vapour: true,
		engineMayStart: false,
	},
	{
		label: "Ventilator radi",
		text: "Provjetri prostor ventilatorom (puhalom). Pare s dna odlaze van.",
		blowerOn: true,
		vapour: false,
		engineMayStart: false,
	},
	{
		label: "Pali motor",
		text: "Tek kad je prostor provjetren, upali motor. Ugradnja mora biti takva da se motor ne može pokrenuti prije provjetravanja.",
		blowerOn: true,
		vapour: false,
		engineMayStart: true,
	},
];

export const BILGE_NOTE = "Vrijedi za benzinski motor u zatvorenom prostoru.";
