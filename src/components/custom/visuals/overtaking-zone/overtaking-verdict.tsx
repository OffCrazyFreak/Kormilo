import { useTranslations } from "use-intl";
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

export default function OvertakingVerdict({
	verdict,
	ownKind,
}: IOvertakingVerdictProps) {
	const t = useTranslations("visuals.overtaking-zone.verdicts");

	return (
		<StatusBox aria-live="polite" className="text-[0.92rem] leading-relaxed">
			<p className="font-serif text-lg">{t(`${verdict}.title`)}</p>
			<p>{t(`${verdict}.body`, { kind: ownKind })}</p>
		</StatusBox>
	);
}
