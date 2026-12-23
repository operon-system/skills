---
name: operon-medusa
description: >-
  Develop and review Medusa v2 commerce features in operon-system/operon-store
  (@medusajs/medusa 2.25.1, workflows, core-flows, file-based routes, custom
  modules, Next.js 16 storefront). Use when editing apps/backend or
  apps/storefront in operon-store.
license: MIT
metadata:
  category: stack-runtimes
  repos: operon-system/operon-store
  applies-to: operon-store
---

# Operon Medusa v2

First-party playbook for Medusa v2 commerce inside `operon-system/operon-store`.

## Before Editing

1. Check package manager (`pnpm@12.21.0`, Node `>=22.23.4`). Never introduce a second lockfile.
2. Read the installed package docs in `node_modules/@medusajs/<pkg>/AGENTS.md` — the installed version (`2.25.1`) is authoritative over memory.
3. Verify `apps/storefront/` exists before running storefront commands.

## Architecture & Directory Map

| Task | Location | Rule |
| :--- | :--- | :--- |
| Store/admin route | `apps/backend/src/api/{store,admin}/<path>/route.ts` | File-based routing only; export `GET`/`POST`/etc. |
| Auth / validation | `apps/backend/src/api/middlewares.ts` | Use `@medusajs/framework/http` & `/zod` |
| Business logic | `apps/backend/src/workflows/` | Routes resolve & run workflows; never put business logic in route handlers |
| Built-in mutations | `@medusajs/medusa/core-flows` | Reuse core-flows for cart/product/order/inventory instead of raw service mutations |
| Custom model | `apps/backend/src/modules/<name>/` | Generate migrations with `medusa db:generate <name>` |
| Module extension | `apps/backend/src/links/` | Extend commerce modules via `defineLink`, never fork core tables |
| Admin UI | `apps/backend/src/admin/` | `@medusajs/admin-sdk`, `@medusajs/ui`, `@medusajs/icons` |
| Storefront data | `apps/storefront/src/lib/data/` | Next.js `16.5.1`, `@medusajs/js-sdk` (always pass `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`) |

## Non-Negotiable Rules

- **Import subpaths:** Import from `@medusajs/framework/*` (`/utils`, `/types`, `/http`, `/workflows-sdk`, `/zod`), not `@medusajs/utils` directly.
- **No raw SQL / DB clients** inside Medusa backend modules or routes — use module services and workflows.
- **Never disable `@medusajs/*` ESLint rules.** Fix the underlying route/workflow/module pattern.
- **Migrations are append-only:** Never rewrite existing files under `src/modules/*/migrations/`.
- **Style:** No semicolons, double quotes, 2-space indent, kebab-case files, `snake_case` DB columns, no emojis.
- **Dependencies:** Install inside the target app (`pnpm --filter @dtc/backend add <pkg>`), not at root.
- **Turbo outputs:** Declare `outputs` when adding tasks to `turbo.json`.

## Verification

```bash
pnpm run lint                                        # all apps via turbo
pnpm --filter @dtc/backend run test:unit             # unit tests
pnpm --filter @dtc/backend run test:integration:modules
pnpm --filter @dtc/backend run test:integration:http # requires reachable PostgreSQL
```

## Reference

Read [`references/workflows-and-lint.md`](./references/workflows-and-lint.md) when building custom modules, links, migrations, or troubleshooting `@medusajs/eslint-plugin` errors.
