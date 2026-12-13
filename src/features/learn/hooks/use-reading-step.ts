import { useState } from "react";
import useScrollPercent from "@/features/learn/hooks/use-scroll-percent";

// Steps of 5 percent are enough for "Nastavi", and the reader renders only when the step changes.
const PERCENT_STEP = 0.05;

/** How far the lesson is read in steps of 5 percent, 0 to 1; 0 on the server. */
export default function useReadingStep(): number {
	const [step, setStep] = useState(0);

	useScrollPercent((percent) =>
		setStep(Math.floor(percent / PERCENT_STEP) * PERCENT_STEP),
	);

	return step;
}
