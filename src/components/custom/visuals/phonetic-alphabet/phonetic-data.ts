const LETTER_ROWS = [
	["A", "Alfa"],
	["B", "Bravo"],
	["C", "Charlie"],
	["D", "Delta"],
	["E", "Echo"],
	["F", "Foxtrot"],
	["G", "Golf"],
	["H", "Hotel"],
	["I", "India"],
	["J", "Juliett"],
	["K", "Kilo"],
	["L", "Lima"],
	["M", "Mike"],
	["N", "November"],
	["O", "Oscar"],
	["P", "Papa"],
	["Q", "Quebec"],
	["R", "Romeo"],
	["S", "Sierra"],
	["T", "Tango"],
	["U", "Uniform"],
	["V", "Victor"],
	["W", "Whiskey"],
	["X", "X-ray"],
	["Y", "Yankee"],
	["Z", "Zulu"],
] as const;

interface ILetterWord {
	/** Also the key of the letter's pronunciation in the messages. */
	symbol: (typeof LETTER_ROWS)[number][0];
	/** Official ITU spelling. */
	itu: string;
	short?: undefined;
}

interface IDigitWord {
	symbol: string;
	/** Official ITU code word, spoken whole ("Novenine"). */
	itu: string;
	/** First half of the code word, which is how exam questions write it ("Nove"). */
	short: string;
}

export type ICodeWord = ILetterWord | IDigitWord;

const DIGIT_ROWS = [
	["0", "Nadazero", "Nada"],
	["1", "Unaone", "Una"],
	["2", "Bissotwo", "Biso"],
	["3", "Terrathree", "Tera"],
	["4", "Kartefour", "Karte"],
	["5", "Pantafive", "Panta"],
	["6", "Soxisix", "Soksi"],
	["7", "Setteseven", "Sete"],
	["8", "Oktoeight", "Okto"],
	["9", "Novenine", "Nove"],
] as const;

export const LETTERS: ILetterWord[] = LETTER_ROWS.map(([symbol, itu]) => ({
	symbol,
	itu,
}));

export const DIGITS: ICodeWord[] = DIGIT_ROWS.map(([symbol, itu, short]) => ({
	symbol,
	itu,
	short,
}));

/** Letters and digits are both shown with the official ITU spelling (Charlie, Novenine), never a respelling. */
export function say(word: ICodeWord): string {
	return word.itu;
}

const BY_SYMBOL = new Map<string, ICodeWord>(
	[...LETTERS, ...DIGITS].map((word) => [word.symbol, word]),
);

/** Č, Ć, Đ, Š and Ž are spelled with their base letter; say separately that the letter has a mark. */
const BASE_LETTER: Record<string, string> = {
	Č: "C",
	Ć: "C",
	Đ: "D",
	Š: "S",
	Ž: "Z",
};

interface ISpelledSymbol {
	symbol: string;
	word: ICodeWord | null;
	hasMark: boolean;
}

export function spell(text: string): ISpelledSymbol[] {
	return [...text.toUpperCase()]
		.filter((symbol) => symbol.trim() !== "")
		.map((symbol) => {
			const base = BASE_LETTER[symbol] ?? symbol;

			return {
				symbol,
				word: BY_SYMBOL.get(base) ?? null,
				hasMark: base !== symbol,
			};
		});
}

/** "9A2817" becomes "Novenine, Alfa, Bissotwo, Oktoeight, Unaone, Setteseven", as in the lessons. */
export function spellAloud(text: string): string {
	return spell(text)
		.map(({ symbol, word }) => (word ? say(word) : symbol))
		.join(", ");
}
