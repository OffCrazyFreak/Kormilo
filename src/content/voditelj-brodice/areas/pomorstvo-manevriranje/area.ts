import type { IArea } from "@/content/types";

const area: Omit<IArea<"pomorstvo-manevriranje">, "order"> = {
	slug: "pomorstvo-manevriranje",
	title: "Pomorstvo i manevriranje",
	summary:
		"Tipovi brodica, stabilnost, konopi i uzlovi, sidrenje, pristajanje i spašavanje čovjeka iz mora.",
	subject: "manevriranje-sigurnost-prva-pomoc",
	icon: "Anchor",
};

export default area;
