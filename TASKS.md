# TASKS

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

- [ ] Install drizzle-orm, pg, drizzle-kit
- [ ] .env.example documenting DATABASE_URL (hosted Render Postgres)
- [ ] Drizzle schema: spots, schools, reviews — shown for approval before generating migrations
- [ ] drizzle.config.ts and db client module
- [ ] Generate migrations
- [ ] Run migrations against the dev database
- [ ] Seed script: real MPLS-area spots and schools, VERIFY flags on school existence/names and every cost/rule value
- [ ] db:seed and db:query scripts; query lists seeded spots with schools
- [ ] lint, typecheck, and full test suite green
