import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";

type Season = "christmas" | "newYear";

// Month is 0-based: Christmas Eve to St Stephen's Day, and New Year's Eve to New Year's Day.
function seasonOf(date: Date): Season | null {
	const month = date.getMonth();
	const day = date.getDate();

	if (month === 11 && day >= 24 && day <= 26) return "christmas";
	if ((month === 11 && day === 31) || (month === 0 && day === 1))
		return "newYear";

	return null;
}

/** A holiday greeting under the home title on the few days it fits; listed in Postavke, Za znatiželjne. */
export default function SeasonalGreeting() {
	const t = useTranslations("surprises.seasonal");
	const [season, setSeason] = useState<Season | null>(null);

	// Read in the browser, because the learner's local date decides, not the server's.
	useEffect(() => {
		setSeason(seasonOf(new Date()));
	}, []);

	if (!season) {
		return null;
	}

	return (
		<p className="motion-fade-in mt-1 text-[1rem] text-muted-foreground">
			{t(season)}
		</p>
	);
}
