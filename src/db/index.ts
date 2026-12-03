import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { resolveDbConfig } from "@/db/config";
import * as schema from "@/db/schema";
import type { AppDatabase } from "@/db/types";

let database: AppDatabase | undefined;

// Opened on first use, never at import, so a server without database settings still serves the anonymous pages.
export function getDb(): AppDatabase {
	database ??= drizzle({ client: createClient(resolveDbConfig()), schema });

	return database;
}
