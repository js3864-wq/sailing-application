# SailMPLS — house rules

## Stack (pinned — do not substitute)
- Express + Vite React + TypeScript
- Drizzle ORM + Postgres
- Better Auth for ALL authentication — never hand-rolled auth, sessions, or password handling
- No Next.js or any meta-framework. No component libraries. No state-management libraries.

## Quality
- ESLint: minimal, issues-only config. Prettier: `{}` config.
- Vitest: tests written as features are built, not after.
- E2E (Playwright) for core flows only — sign up, review CRUD, ownership 403 — and never flaky.
- Every milestone ends with linter, type checker, and full test suite green. No exceptions, no "next milestone."
- Keep the suite pruned; delete tests that no longer earn their run time.

## Working rules
- Work one milestone at a time. Do not change code outside the current milestone.
- Ask before adding anything not in the approved plan.
- Maintain TASKS.md: break the current milestone into tasks, check them off as completed.
- Ownership checks live on the server. The UI hiding a button is not authorization.
- Weather calls go through one server-side module with a ~10-minute cache. The frontend never calls Open-Meteo directly.
- Never invent real-world facts (prices, rules) in seed data without flagging them for human verification.
