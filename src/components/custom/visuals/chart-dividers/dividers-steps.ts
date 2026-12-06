export const DIVIDERS_STEPS = [
	{
		title: "Dvije točke na karti",
		text: "Želiš znati koliko je daleko od točke A do točke B. Udaljenost se mjeri šestarom, a ne ravnalom.",
	},
	{
		title: "Rastvori šestar",
		text: "Jedan vrh stavi na A, a drugi na B. Od sada ne mijenjaj razmak među vrhovima.",
	},
	{
		title: "Prenesi ga na skalu širine",
		text: "Podigni šestar, ne mijenjajući razmak, i prenesi ga na skalu širine uz lijevi rub karte, otprilike u visini rute.",
	},
	{
		title: "Pročitaj milje",
		text: "Razmak vrhova na skali širine je 10 minuta. Jedna minuta širine je jedna nautička milja, pa je A do B udaljeno 10 NM.",
	},
] as const;

export type DividersStep = 0 | 1 | 2 | 3;
