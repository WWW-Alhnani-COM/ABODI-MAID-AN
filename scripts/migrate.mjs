import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error("DATABASE_URL is required to run database migrations.");
  process.exit(1);
}

const migrationsDirectory = fileURLToPath(new URL("../db/migrations/", import.meta.url));
const migrationFiles = (await readdir(migrationsDirectory))
  .filter((file) => file.endsWith(".sql"))
  .sort();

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

    for (const file of migrationFiles) {
      const version = file.replace(/\.sql$/, "");
      const [existing] = await transaction`
        SELECT version FROM schema_migrations WHERE version = ${version}
      `;

      if (existing) continue;

      const migrationSql = await readFile(new URL(`../db/migrations/${file}`, import.meta.url), "utf8");
      await transaction.unsafe(migrationSql);
      await transaction`
        INSERT INTO schema_migrations (version) VALUES (${version})
      `;
      console.log(`Applied migration: ${version}`);
    }
  });

  console.log("Database migrations are up to date.");
} catch {
  console.error("Database migration failed. Check database availability and migration permissions.");
  process.exitCode = 1;
} finally {
  await sql.end({ timeout: 5 });
}
