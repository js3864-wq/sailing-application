import fs from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { drizzle as drizzleNodePg } from "drizzle-orm/node-postgres";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import pg from "pg";
import * as schema from "./schema.js";

if (fs.existsSync(".env")) process.loadEnvFile();

// When DATABASE_URL is absent, dev falls back to PGlite — embedded Postgres
// persisted in ./.pglite (gitignored). Setting DATABASE_URL switches back to
// hosted Postgres with no code changes.
const databaseUrl = process.env.DATABASE_URL;

export const PGLITE_DATA_DIR = "./.pglite/data";

let db: NodePgDatabase<typeof schema>;
let closeDb: () => Promise<void>;

if (databaseUrl) {
  const pool = new pg.Pool({ connectionString: databaseUrl });
  db = drizzleNodePg(pool, { schema });
  closeDb = () => pool.end();
} else {
  // PGlite only mkdirs the leaf, so the parent must exist first.
  fs.mkdirSync(PGLITE_DATA_DIR, { recursive: true });
  const pglite = new PGlite(PGLITE_DATA_DIR);
  // PGlite's drizzle instance exposes the same PgDatabase query interface;
  // the cast keeps one usable type for callers across both drivers.
  db = drizzlePglite(pglite, {
    schema,
  }) as unknown as NodePgDatabase<typeof schema>;
  closeDb = () => pglite.close();
}

export { db, closeDb };
