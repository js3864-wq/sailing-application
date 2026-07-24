import fs from "node:fs";
import { defineConfig } from "drizzle-kit";

if (fs.existsSync(".env")) process.loadEnvFile();

export default defineConfig({
  schema: "./server/db/schema.ts",
  out: "./server/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
