# Medusa v2 Style (`operon-system/operon-store`)

Directly derived from `operon-store/AGENTS.md` and `eslint.config.ts`.

## Formatting & Naming

- **No semicolons.**
- **Double quotes**, **2-space indentation**.
- **Files:** `kebab-case` (e.g. `seed-demo-products.ts`, `customer-subscription.ts`).
- **Types & classes:** `PascalCase`.
- **Functions & variables:** `camelCase`.
- **Database columns:** `snake_case`.
- **No emojis** in code, comments, or commit messages.

## ESLint Discipline

- `apps/backend` must satisfy `@medusajs/eslint-plugin` (`2.25.1`) recommended rules (`pnpm run lint`).
- These rules encode Medusa framework contracts (route exports, workflow shapes, module service patterns), not just cosmetics.
- **Never disable a `@medusajs/*` ESLint rule** to make lint pass. Fix the underlying pattern (typically moving route logic into a workflow or using `@medusajs/framework/*` subpaths).
- Always import from `@medusajs/framework/*` subpaths (`/utils`, `/types`, `/http`, `/workflows-sdk`, `/zod`), not `@medusajs/utils` directly.
