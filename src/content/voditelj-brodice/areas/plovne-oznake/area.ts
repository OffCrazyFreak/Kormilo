import type { IArea } from "@/content/types";

const area: Omit<IArea<"plovne-oznake">, "order"> = {
	slug: "plovne-oznake",
	title: "Plovne oznake i svjetionici",
	summary:
		"IALA oznake na moru, lateralne i kardinalne plutače i čitanje karakteristike svjetla.",
	subject: "pomorska-plovidba",
	icon: "Signpost",
};

export default area;
