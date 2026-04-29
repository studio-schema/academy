import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

declare global {
  // eslint-disable-next-line no-var
  var __academyDb: ReturnType<typeof drizzle> | undefined;
}

function buildDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local before calling the database."
    );
  }
  const client = postgres(url, { prepare: false, max: 1 });
  return drizzle(client, { schema });
}

export const db = global.__academyDb ?? buildDb();
if (process.env.NODE_ENV !== "production") {
  global.__academyDb = db;
}

export { schema };
