import fs from "node:fs";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.js";

if (fs.existsSync(".env")) process.loadEnvFile();

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set — see .env.example");
}

export const pool = new pg.Pool({ connectionString: databaseUrl });
export const db = drizzle(pool, { schema });
