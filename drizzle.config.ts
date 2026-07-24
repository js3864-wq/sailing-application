import fs from "node:fs";
import { defineConfig } from "drizzle-kit";

if (fs.existsSync(".env")) process.loadEnvFile();

const shared = {
  schema: "./server/db/schema.ts",
  out: "./server/db/migrations",
  dialect: "postgresql",
} as const;

// PGlite only mkdirs the leaf, so the parent must exist first.
if (!process.env.DATABASE_URL) {
  fs.mkdirSync("./.pglite/data", { recursive: true });
}

export default defineConfig(
  process.env.DATABASE_URL
    ? {
        ...shared,
        dbCredentials: { url: process.env.DATABASE_URL },
      }
    : {
        ...shared,
        driver: "pglite",
        dbCredentials: { url: "./.pglite/data" },
      },
);
