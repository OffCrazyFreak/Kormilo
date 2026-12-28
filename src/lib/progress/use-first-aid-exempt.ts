import { isFirstAidExempt } from "@/lib/progress/progress-actions";
import useProgress from "@/lib/progress/use-progress";

/** True when the learner has excluded first aid from B mock exams. */
export default function useFirstAidExempt(): boolean {
	const { progress, ready, level } = useProgress();

	return ready && isFirstAidExempt(progress, level);
}
