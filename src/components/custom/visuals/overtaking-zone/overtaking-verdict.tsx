import type {
	OwnKind,
	ZoneId,
} from "@/components/custom/visuals/overtaking-zone/overtaking-geometry";
import StatusBox from "@/components/custom/visuals/shared/status-box";

export type VerdictId = ZoneId | "still-overtaking" | "clear";

interface IOvertakingVerdictProps {
	verdict: VerdictId;
	ownKind: OwnKind;
}

function giveWayLine(ownKind: OwnKind): string {
	return ownKind === "sail"
		? "Uklanjaš se, iako si jedrilica."
		: "Uklanjaš se ti.";
}

function copyFor(verdict: VerdictId, ownKind: OwnKind) {
	switch (verdict) {
		case "overtaking":
			return {
				title: "Pretječeš",
				body: `Dolaziš više od 22,5° iza njegove poprečnice. ${giveWayLine(ownKind)} Noću odavde vidiš samo njegovo krmeno svjetlo, a jedno bijelo svjetlo ima i usidreno plovilo, zato prati udaljenost.`,
			};
		case "edge":
			return {
				title: "Na granici",
				body: `Kut se s broda ne vidi točno, zato u dvojbi smatraj da pretječeš. ${giveWayLine(ownKind)}`,
			};
		case "ahead":
			return {
				title: "Izvan zone pretjecanja",
				body: "Ako mu ovamo prilaziš izravno, to je susret ili križanje. Noću odavde vidiš barem jedno njegovo bočno svjetlo, ne krmeno. Ako ovamo dolaziš pretječući, i dalje pretječeš (vidi Pretjecanje do kraja).",
			};
		case "still-overtaking":
			return {
				title: "I dalje pretječeš",
				body: `Kut je sad ispred granice, ali to ne mijenja ulogu. ${giveWayLine(ownKind)} Ne presijecaj mu kurs ispred pramca dok ga potpuno ne prestigneš i ne udaljiš se.`,
			};
		case "clear":
			return {
				title: "Pretjecanje je gotovo",
				body: "Sad si potpuno ispred i plovila su dovoljno razmaknuta.",
			};
	}
}

export default function OvertakingVerdict({
	verdict,
	ownKind,
}: IOvertakingVerdictProps) {
	const copy = copyFor(verdict, ownKind);

	return (
		<StatusBox aria-live="polite" className="text-[0.92rem] leading-relaxed">
			<p className="font-serif text-lg">{copy.title}</p>
			<p>{copy.body}</p>
		</StatusBox>
	);
}
