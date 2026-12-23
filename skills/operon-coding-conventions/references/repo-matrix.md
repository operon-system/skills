# Repository Matrix

Pinned toolchains and pre-push checks across the `operon-system` repositories. Verify against the live repository before modifying CI or toolchain pins.

| Repository | Primary Stack | Package / Toolchain | Local Verification Command | Critical Guardrails |
| :--- | :--- | :--- | :--- | :--- |
| `operon-system/operon` | Rust (`edition = "2024"`), Axum `0.8`, Tokio `1.53`, Clap `4.5`, SQLite (`rusqlite 0.44`) | Rust `1.99.1`, Node `24.16.0`, `pnpm@11.16.0`, `just 1.60.0`, `gitleaks 8.30.1` (`mise.toml`) | `cargo check --workspace --all-targets` (fast); `just ci-core`, `just ci-secrets`, `just ci-all` | Local-only runtime (`Invariant M1`); Windows x64 CLI releases (`cli-v*`); commit `console/` before root gitlink |
| `operon-system/console` | Vue 3, Shadcn UI, Tailwind, Tauri v2 (`edition = "2021"`), `apps/quiz` (Supabase) | Node `>=20.18.0`, `pnpm@11.16.0`, `"catalog:"` deps | `pnpm release:check && pnpm check:architecture && pnpm check:circular && pnpm check:type && pnpm lint && pnpm check:i18n && pnpm check:cspell && pnpm test:unit && pnpm check:dep` | Keep `Frontend quality` CI job name; scaffold micro-apps with `pnpm gen:app <name>` |
| `operon-system/operon-store` | Medusa v2 (`2.25.1`), Next.js `16.5.1`, React `19.3.1`, Supabase (`commerce` schema + Deno Edge Fn), Cloudflare Worker (`workers/hooks`) | Node `>=22.23.4`, `pnpm@12.21.0`, Turborepo | `pnpm run lint`, `pnpm --filter @dtc/backend run test:unit`, `test:integration:modules`, `test:integration:http` (needs live PostgreSQL) | Never disable `@medusajs/*` ESLint rules; never rewrite existing migrations; no emojis in code/commits |
| `operon-system/storage` | Cloudflare Pages/Workers, D1 (`img_d1`), R2 (`img_r2`), KV (`img_url`) | `pnpm`, `wrangler ^4.24.0`, `vitest ^2.1.8`, `miniflare` | `pnpm test`, `pnpm d1:init:local` | Never commit secrets into `wrangler.toml` `[vars]`; keep D1/R2/KV bindings aligned |
| `operon-system/skills` | Agent Skills (`SKILL.md`, `agents/openai.yaml`, `tsx` scripts) | Node `>=22.0.0`, `pnpm@11.16.0` | `pnpm gen && pnpm check` | `SKILL.md <= 500` lines; `operon-*` prefix for standards/stack skills |

## Branch Protection & Required Checks

- In `console/.github/workflows/ci-console.yml`, never rename the `Frontend quality` job (required branch-protection check configured in `scripts/release/configure-github.mjs`).
- In `operon`, check `just --list` for available CI targets instead of memorizing legacy scripts.
