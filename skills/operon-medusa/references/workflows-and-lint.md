# Medusa v2 Workflows, DB & Common Mistakes

## Database & Seeding Commands

Run from `apps/backend` via `pnpm exec`:

```bash
pnpm exec medusa db:generate <module-name>
pnpm exec medusa db:migrate
pnpm exec medusa user -e admin@test.com -p <password>
pnpm exec medusa exec ./src/scripts/seed-demo-products.ts
```

- Always run `medusa db:generate <module-name>` after modifying a custom module model; otherwise the migration is missing and schema changes silently never apply.
- Integration suites (`test:integration:modules`, `test:integration:http`) require a reachable PostgreSQL 15+ instance.
- Never run destructive drops/resets without explicit user confirmation.

## Package `AGENTS.md` Lookup

Use the installed package docs instead of guessing API signatures:

```bash
find node_modules apps/*/node_modules -maxdepth 6 -path "*/@medusajs/*/AGENTS.md" 2>/dev/null
```

## Common Mistakes Checklist

- Calling `store` API routes from `apps/storefront` without `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY` (surfaces as a publishable-key error rather than an obvious `401`).
- Mutating carts/orders/inventory through raw module services instead of `@medusajs/medusa/core-flows` (skips links, events, and inventory consistency).
- Writing business logic inside `route.ts` instead of composing workflow steps in `src/workflows/`.
- Putting a single test command at root (`pnpm test` does not run backend unit tests — invoke `test:unit` / `test:integration:*` in `@dtc/backend`).
- Silencing `@medusajs/*` ESLint rules instead of correcting framework usage.
- Editing `.env` / `.env.local` or build artifacts (`apps/backend/.medusa/`, `.next/`, `.turbo/`).
