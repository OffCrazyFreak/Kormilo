import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Apple tokens of deleted accounts whose revoke did not go through. A row holds no user id, email or name, only the encrypted token, so it names nobody.
export const appleRevocation = sqliteTable(
	"apple_revocation",
	{
		id: text("id").primaryKey(),

		// Encrypted with the auth secret (better-auth/crypto), never plain text.
		token: text("token").notNull(),

		tokenTypeHint: text("token_type_hint", {
			enum: ["refresh_token", "access_token"],
		}).notNull(),

		// How many times Apple was already asked without finishing, the try at the deletion included; fewer attempts go first.
		attempts: integer("attempts").notNull().default(0),

		createdAt: integer("created_at", { mode: "timestamp" })
			.notNull()
			.$defaultFn(() => new Date()),

		// The row is deleted at this time even if Apple never answered.
		expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
	},
	(table) => [index("apple_revocation_expires_idx").on(table.expiresAt)],
);
