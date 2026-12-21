import type { IArea } from "@/content/types";

const area: Omit<IArea<"sigurnost-prva-pomoc">, "order"> = {
	slug: "sigurnost-prva-pomoc",
	title: "Sigurnost i prva pomoć",
	summary:
		"Oprema, signali pogibelji, služba traganja i spašavanja, požar i prodor vode, preživljavanje i prva pomoć.",
	subject: "manevriranje-sigurnost-prva-pomoc",
	icon: "LifeBuoy",
};

export default area;
