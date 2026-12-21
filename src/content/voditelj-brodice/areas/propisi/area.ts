import type { IArea } from "@/content/types";

const area: Omit<IArea<"propisi">, "order"> = {
	slug: "propisi",
	title: "Propisi",
	summary:
		"Pojmovi, područja plovidbe, ovlasti A, B i C, isprave, pregledi i pravila uz obalu i u luci.",
	subject: "pomorstvo-propisi-meteorologija",
	icon: "Scale",
};

export default area;
