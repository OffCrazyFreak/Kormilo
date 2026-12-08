import type { LibSQLDatabase } from "drizzle-orm/libsql";
import type * as schema from "@/db/schema";

/** The app database type, importable without opening a connection, so services can take the database as a parameter. */
export type AppDatabase = LibSQLDatabase<typeof schema>;
