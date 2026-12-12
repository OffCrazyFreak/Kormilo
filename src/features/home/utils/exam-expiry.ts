import type { IExamSession } from "@/lib/progress/progress-schema";

/** True when the clock of a running exam has run out; an exam without a limit never expires. */
export function isExpired(session: IExamSession, now: number): boolean {
	return session.endsAt != null && session.endsAt <= now;
}
