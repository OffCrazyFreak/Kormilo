import { Anchor } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";

const FACTS = ["f1", "f2", "f3", "f4", "f5"] as const;

/** A different piece of nautical trivia on each visit; picked after mount so the server and browser agree. */
export default function NauticalFact() {
	const t = useTranslations("surprises.fact");
	const [fact, setFact] = useState<(typeof FACTS)[number] | null>(null);

	useEffect(() => {
		setFact(FACTS[Math.floor(Math.random() * FACTS.length)] ?? FACTS[0]);
	}, []);

	if (!fact) {
		return null;
	}

	return (
		<aside className="motion-fade-in mt-8 flex items-start gap-3 rounded-xl border bg-card p-4 text-left text-card-foreground">
			<Anchor
				aria-hidden="true"
				className="mt-1 size-5 shrink-0 text-emphasis"
			/>
			<p className="text-[0.95rem] leading-relaxed">
				<span className="block font-semibold">{t("heading")}</span>
				{t(fact)}
			</p>
		</aside>
	);
}
