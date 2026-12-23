---
name: operon-code-style
description: >-
  Apply language- and framework-specific code style, formatting, linting, and
  naming rules across operon-system (Rust, TypeScript/Vue, Medusa v2, SQL, and
  Cloudflare Workers). Use when writing, formatting, linting, or reviewing code
  in any operon-system repository.
license: MIT
metadata:
  category: engineering-standards
  repos: operon, console, operon-store, storage
  applies-to: cross-repo
---

# Operon Code Style

Follow the exact formatter, linter, and naming contract configured in each repository instead of imposing personal style preferences.

## Dispatch by Language / Surface

Load the matching reference file **only** for the file types you are editing:

| File type / Repo | Reference to load | Enforcing tools |
| :--- | :--- | :--- |
| Rust (`operon/crates/**`, `console/.../src-tauri/**`) | [`references/rust.md`](./references/rust.md) | `rustfmt`, `clippy -D warnings` |
| TypeScript, Vue 3, CSS (`console/**`) | [`references/typescript-vue.md`](./references/typescript-vue.md) | `oxfmt`, `oxlint`, `eslint`, `stylelint`, `cspell`, `knip`, `vue-tsc` |
| Medusa backend & storefront (`operon-store/**`) | [`references/medusa.md`](./references/medusa.md) | `@medusajs/eslint-plugin`, `eslint`, `medusa lint` |
| SQL migrations & Cloudflare (`supabase/**`, `storage/**`, `workers/**`) | [`references/sql-cloudflare.md`](./references/sql-cloudflare.md) | Idempotent DDL review, `wrangler` schema |

## Universal Cross-Stack Naming

| Artifact | Convention | Example |
| :--- | :--- | :--- |
| Documentation & skill folders | kebab-case | `operon-code-style/` |
| SQL tables, columns, indexes | `snake_case` (`idx_*` for indexes) | `customer_subscriptions`, `idx_commerce_subs_buyer_user` |
| JSON HTTP payloads (console/gateway) | `camelCase` (`#[serde(rename_all = "camelCase")]` in Rust DTOs) | `isRunning`, `debuggingPort`, `wsUrl` |
| Environment variables | `UPPER_SNAKE_CASE` | `DATA_DIR`, `SUPABASE_SERVICE_ROLE_KEY` |
| Domain terminology | Match `operon/GLOSSARY.json` | `browser profile`, `browser session`, `gateway` |

## Golden Rule

If a repository linter rejects your code (especially `clippy -D warnings`, `check:architecture`, or `@medusajs/*` ESLint rules), **fix the underlying code pattern**. Never silence the rule with broad `#[allow(...)]` or `eslint-disable` comments to force CI green.
