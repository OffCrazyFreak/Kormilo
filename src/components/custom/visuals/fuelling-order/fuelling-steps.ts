export interface IFuellingStep {
	/** The lesson's wording, word for word, without the bold markers. */
	text: string;
	/** Shown when the learner taps another step first; taken from the lesson and from Q031's explanation. */
	why: string;
}

/** The ten steps of "Redoslijed na postaji" in the lesson's order. */
export const FUELLING_STEPS: readonly IFuellingStep[] = [
	{
		text: "Pristani i čvrsto veži brodicu.",
		why: "Prvo se veže, tek onda slijedi sve ostalo.",
	},
	{
		text: "Ugasi motor i sve uređaje koji mogu iskriti.",
		why: "Pare goriva i jedna iskra mogu izazvati požar ili eksploziju.",
	},
	{
		text: "Iskrcaj putnike, na brodici ostaje samo posada.",
		why: "Ako dođe do požara ili eksplozije, na brodici treba biti što manje ljudi.",
	},
	{
		text: "Zabrana pušenja i otvorenog plamena.",
		why: "Pare goriva i otvoreni plamen ne idu zajedno.",
	},
	{
		text: "Aparat za gašenje stavi u pripravu.",
		why: "Aparat je spreman prije točenja, ne tek kad zatreba.",
	},
	{
		text: "Zatvori otvore na palubi da pare ne uđu u unutrašnjost.",
		why: "Otvori se zatvaraju prije točenja da pare ne uđu u unutrašnjost.",
	},
	{
		text: "Odvedi statički elektricitet (kliješta za uzemljenje ili pištolj stalno u dodiru s grlom spremnika).",
		why: "Statički elektricitet odvodi se prije i tijekom točenja.",
	},
	{
		text: "Toči. Voditelj je cijelo vrijeme uz mjesto točenja.",
		why: "Točiš tek kad je sve prije toga gotovo, a voditelj ne odlazi od mjesta točenja.",
	},
	{
		text: "Nakon točenja provjetri prostor motora i spremnika ventilatorom.",
		why: "Pare se moraju ukloniti prije prve iskre pri paljenju.",
	},
	{
		text: "Tek onda upali motor i ukrcaj putnike.",
		why: "Motor se pali tek nakon provjetravanja, a putnici ulaze zadnji.",
	},
];

/** A fixed shuffle (indexes into FUELLING_STEPS), so server and browser render the same order. */
export const SHUFFLED_ORDER: readonly number[] = [6, 2, 9, 0, 4, 8, 1, 5, 3, 7];

export interface IBoardState {
	motor: string;
	passengers: string;
}

/** What is true on the boat once `placed` steps are done; step 2 stops the motor, 3 lands the passengers, 10 restores both. */
export function boardAfter(placed: number): IBoardState {
	const motor = placed >= 10 ? "upaljen" : placed >= 2 ? "ugašen" : "radi";
	const passengers =
		placed >= 10 ? "na brodici" : placed >= 3 ? "na obali" : "na brodici";

	return { motor, passengers };
}
