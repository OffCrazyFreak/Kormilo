const JUST_FINISHED_MS = 90_000;

/** A pass handed in moments ago; the result page celebrates and asks for a rating only then, never for a result opened later. */
export default function passedJustNow(session: {
	passed?: boolean | null;
	finishedAt: number | null;
}): boolean {
	if (session.passed !== true || session.finishedAt === null) return false;

	const age = Date.now() - session.finishedAt;

	// A clock behind the device that wrote finishedAt gives a negative age, which is not "just now".
	return age >= 0 && age < JUST_FINISHED_MS;
}
