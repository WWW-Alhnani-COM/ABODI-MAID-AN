import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is required to run database migrations.");
  process.exit(1);
}

const migrationVersion = "0001_create_users_and_sessions";
const migrationPath = fileURLToPath(
  new URL("../db/migrations/0001_create_users_and_sessions.sql", import.meta.url),
);
const migrationSql = await readFile(migrationPath, "utf8");
const sql = postgres(connectionString, {
  max: 1,
  connect_timeout: 10,
  ssl: "require",
  prepare: false,
});

try {
  await sql.begin(async (transaction) => {
    await transaction`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version varchar(255) PRIMARY KEY,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `;

    const [existing] = await transaction`
      SELECT version
      FROM schema_migrations
      WHERE version = ${migrationVersion}
    `;

    if (!existing) {
      await transaction.unsafe(migrationSql);
      await transaction`
        INSERT INTO schema_migrations (version)
        VALUES (${migrationVersion})
      `;
    }
  });

  console.log("Database migrations are up to date.");
} catch {
  console.error("Database migration failed. Check database availability and migration permissions.");
  process.exitCode = 1;
} finally {
  await sql.end({ timeout: 5 });
}
