import type { appleRevocation } from "@/db/schema";
import type { IAppleToken } from "@/features/account/server/apple-revoke/read-apple-tokens.server";
import { encryptToken } from "@/features/account/server/apple-revoke/token-cipher.server";
import randomId from "@/lib/random-id";

// The privacy page promises at most 7 days; half a day less leaves room for the hourly cleanup to run late or fail a few times.
const REVOCATION_LIFETIME_MS = 6.5 * 24 * 60 * 60 * 1000;

export interface IRevocation extends IAppleToken {
	id: string;
}

export type RevocationRow = typeof appleRevocation.$inferInsert;

interface IPreparedRevocations {
	/** Every token to ask Apple about, whether or not it could be stored. */
	revocations: IRevocation[];
	/** Rows for the deletion batch; empty where the token could not be encrypted. */
	inserts: RevocationRow[];
}

/** Gives each token an id and, where encryption works, the row that keeps it for a retry. */
export async function prepareRevocations(
	tokens: IAppleToken[],
	now: Date = new Date(),
): Promise<IPreparedRevocations> {
	const prepared: IPreparedRevocations = { revocations: [], inserts: [] };

	for (const { token, hint } of tokens) {
		const id = randomId();
		const encrypted = await encryptToken(token);

		prepared.revocations.push({ id, token, hint });

		if (encrypted) {
			prepared.inserts.push({
				id,
				token: encrypted,
				tokenTypeHint: hint,
				createdAt: now,
				expiresAt: new Date(now.getTime() + REVOCATION_LIFETIME_MS),
			});
		}
	}

	return prepared;
}
