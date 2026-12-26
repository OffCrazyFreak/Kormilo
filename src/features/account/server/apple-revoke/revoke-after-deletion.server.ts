import type { AppDatabase } from "@/db/types";
import { getAppleRevokeKey } from "@/features/account/server/apple-revoke/apple-revoke-key.server";
import type { IRevocation } from "@/features/account/server/apple-revoke/pending-revocations.server";
import {
	dropExpiredRevocations,
	settleRevocations,
} from "@/features/account/server/apple-revoke/settle-revocations.server";

/** The one try inside the deletion request. It cannot fail the finished deletion, and a token Apple did not settle stays in its row for the scheduled retry. */
export async function revokeAfterDeletion(
	db: AppDatabase,
	revocations: IRevocation[],
): Promise<void> {
	try {
		// Every account deletion also clears expired rows, so the promised limit does not rest on the scheduled job alone.
		await dropExpiredRevocations(db, new Date());

		if (revocations.length === 0) return;

		const key = getAppleRevokeKey();

		if (!key) return;

		const { kept } = await settleRevocations(db, revocations, key);

		if (kept > 0) {
			console.error(`Apple token revoke is left for the retry job (${kept})`);
		}
	} catch (error) {
		console.error(
			`Apple token revoke failed (${error instanceof Error ? error.name : "unknown error"})`,
		);
	}
}
