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
	spoken?: undefined;
	english?: undefined;
}

interface IDigitWord {
	symbol: string;
	itu: string;
	/** How the Croatian scripts write the pronunciation. */
	spoken: string;
	/** Plain English digit, said after the code word ("Nove Najn"). */
	english: string;
}

export type ICodeWord = ILetterWord | IDigitWord;

const DIGIT_ROWS = [
	["0", "Nadazero", "Nada", "Ziro"],
	["1", "Unaone", "Una", "Uan"],
	["2", "Bissotwo", "Biso", "Tu"],
	["3", "Terrathree", "Tera", "Tri"],
	["4", "Kartefour", "Karte", "For"],
	["5", "Pantafive", "Panta", "Fajv"],
	["6", "Soxisix", "Soksi", "Siks"],
	["7", "Setteseven", "Sete", "Seven"],
	["8", "Oktoeight", "Okto", "Eit"],
	["9", "Novenine", "Nove", "Najn"],
] as const;

export const LETTERS: ILetterWord[] = LETTER_ROWS.map(([symbol, itu]) => ({
	symbol,
	itu,
}));

export const DIGITS: ICodeWord[] = DIGIT_ROWS.map(
	([symbol, itu, spoken, english]) => ({ symbol, itu, spoken, english }),
);

/** Letters are shown with the official ITU spelling (Charlie, not Čarli); digits keep the spoken form the lessons teach. */
export function say(word: ICodeWord): string {
	return word.english ? [word.spoken, word.english].join(" ") : word.itu;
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

/** "9A2817" becomes "Nove Najn, Alfa, Biso Tu, Okto Eit, Una Uan, Sete Seven", as in the lessons. */
export function spellAloud(text: string): string {
	return spell(text)
		.map(({ symbol, word }) => (word ? say(word) : symbol))
		.join(", ");
}
