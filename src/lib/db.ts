import "server-only";

import postgres, { type Sql } from "postgres";

declare global {
  // Reuse the connection pool during Next.js development hot reloads.
  // eslint-disable-next-line no-var
  var abodiPostgres: Sql | undefined;
}

export function getDatabase(): Sql {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!globalThis.abodiPostgres) {
    globalThis.abodiPostgres = postgres(connectionString, {
      max: 5,
      idle_timeout: 20,
      connect_timeout: 10,
      ssl: "require",
      prepare: false,
    });
  }

  return globalThis.abodiPostgres;
}
