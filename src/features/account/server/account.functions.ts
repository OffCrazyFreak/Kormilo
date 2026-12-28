import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { z } from "zod";
import { getDb } from "@/db";
import { prepareRevocations } from "@/features/account/server/apple-revoke/pending-revocations.server";
import { readAppleTokens } from "@/features/account/server/apple-revoke/read-apple-tokens.server";
import { revokeAfterDeletion } from "@/features/account/server/apple-revoke/revoke-after-deletion.server";
import { deleteAccountData } from "@/features/account/server/delete-account.server";
import { lookupRequestSession } from "@/features/account/server/request-session.server";
import { requireUser } from "@/features/account/server/require-user";
import { trackServerEvent } from "@/lib/analytics/server-events.server";
import { getAuth } from "@/lib/auth/auth";

// The client must say so explicitly, so a stray or replayed empty call can never delete an account.
const deleteAccountSchema = z.object({ confirm: z.literal(true) });

export const deleteAccount = createServerFn({ method: "POST" })
	.validator(deleteAccountSchema)
	.handler(async () => {
		const user = await requireUser(lookupRequestSession);

		// The tokens live in the account rows the batch deletes, so they are read first. The deletion batch stores them encrypted for a retry, and Apple is asked once the deletion went through.
		const revocations = await prepareRevocations(
			await readAppleTokens(getDb(), user.id),
		);

		// Data goes first: if the batch fails the session still works and the learner can retry; the batch also removes every session.
		try {
			await deleteAccountData(getDb(), user.id, revocations.inserts);
		} catch (error) {
			console.error("deleteAccount failed", error);

			throw new Error("Brisanje nije uspjelo");
		}

		await revokeAfterDeletion(getDb(), revocations.revocations);

		// The session row is already gone, so this only clears the cookie and must not turn a finished deletion into an error.
		try {
			await getAuth()?.api.signOut({ headers: getRequestHeaders() });
		} catch {
			// The cookie then expires on its own and no longer matches a session.
		}

		await trackServerEvent("account_deleted", {});

		return { deleted: true };
	});
