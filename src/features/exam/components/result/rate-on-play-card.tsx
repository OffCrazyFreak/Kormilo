import { Star } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "use-intl";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics/track";
import {
	canRateOnPlay,
	markPlayRatingAsked,
	PLAY_LISTING_URL,
	playRatingAsked,
} from "@/lib/pwa/play-rating";

interface IRateOnPlayCardProps {
	/** Whether this result is a pass handed in moments ago; an old result from the history never asks. */
	justPassed: boolean;
}

/** Asks once per device, right after a passed mock exam and only in the Play app, with no question and no reward (Play's own guidance). */
export default function RateOnPlayCard({ justPassed }: IRateOnPlayCardProps) {
	const t = useTranslations("pwa.rate");
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		if (justPassed && canRateOnPlay() && !playRatingAsked()) {
			setVisible(true);
		}
	}, [justPassed]);

	// Counted as asked only once the learner answers, so a card scrolled past or hidden by a sheet comes back.
	function answer() {
		markPlayRatingAsked();
		setVisible(false);
	}

	if (!visible) {
		return null;
	}

	return (
		<div className="flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground">
			<p className="flex items-start gap-3 text-[0.95rem] leading-snug">
				<Star
					aria-hidden="true"
					className="mt-1 size-5 shrink-0 text-emphasis"
				/>
				{t("description")}
			</p>
			<div className="flex gap-2">
				<Button asChild className="flex-1">
					<a
						href={PLAY_LISTING_URL}
						onClick={() => {
							track("play_rating_opened", { from: "exam_result" });
							markPlayRatingAsked();
						}}
					>
						{t("action")}
					</a>
				</Button>
				<Button
					type="button"
					variant="ghost"
					className="flex-1"
					onClick={answer}
				>
					{t("later")}
				</Button>
			</div>
		</div>
	);
}
