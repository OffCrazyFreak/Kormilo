import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { user } from "./auth";

export const syncUsage = sqliteTable("sync_usage", {
	userId: text("user_id")
		.primaryKey()
		.references(() => user.id, { onDelete: "cascade" }),

	// The UTC date the two counters below belong to.
	day: text("day").notNull(),

	syncs: integer("syncs").notNull(),

	items: integer("items").notNull(),

	// Counting the answers reads every one of them, so the total is kept here; null until the first new answer counts them once.
	attemptRows: integer("attempt_rows"),
});
