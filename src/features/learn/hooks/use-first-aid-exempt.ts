import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

/** True for a B learner with a driving licence, who is not examined on first aid. */
export default function useFirstAidExempt(): boolean {
	const { progress, ready, level } = useProgress();

	return ready && isFirstAidExempt(progress, level);
}
