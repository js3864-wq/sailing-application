# TASKS

## Standing rulings

- Multiple reviews per user per spot are allowed; category differentiates them. No unique constraint.
- Milestone 4: the review PATCH route must explicitly set `updated_at` — Postgres will not.
- The seed script is idempotent: truncate and reinsert, never duplicate.
- Dev database: when DATABASE_URL is unset, the app and drizzle-kit use embedded PGlite (./.pglite, gitignored). Setting DATABASE_URL switches to hosted Postgres with no code changes. Approved as a temporary dev convenience.

## Milestone 1 — Skeleton

- [x] package.json with scripts: dev, build, lint, typecheck, test
- [x] TypeScript configs for server/ and client/
- [x] Express app with /api/health, serving client build in production
- [x] Vite React client with hello page, dev proxy for /api
- [x] ESLint minimal issues-only config
- [x] Prettier `{}` config
- [x] Vitest wired with a passing test against the Express app
- [x] .gitignore (node_modules, dist, .env)
- [x] lint, typecheck, and full test suite green
- [x] Verified: `npm run dev` serves hello page; production build served by Express

## Milestone 2 — Database & seed

- [x] Install drizzle-orm, pg, drizzle-kit
- [x] .env.example documenting DATABASE_URL (hosted Render Postgres)
- [x] Drizzle schema: spots, schools, reviews — shown for approval before generating migrations
- [x] drizzle.config.ts and db client module
- [x] Generate migrations
- [x] Run migrations against the dev database (verified on a throwaway local Postgres 16; Render run is the owner's check)
- [x] Seed script: real MPLS-area spots and schools, VERIFY flags on school existence/names and every cost/rule value
- [x] db:seed and db:query scripts; query lists seeded spots with schools
- [x] lint, typecheck, and full test suite green
