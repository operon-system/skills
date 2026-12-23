# SQL & Cloudflare Style (`supabase/` & `storage/` & `workers/`)

## PostgreSQL / Supabase Migrations

- **Filename format:** timestamp or sequence prefix + `snake_case` description:
  - `operon-store/supabase/migrations/YYYYMMDDHHMMSS_<description>.sql`
  - `console/apps/quiz/supabase/migrations/NNNN_<description>.sql`
- **Idempotency:** Write migrations safe to re-run:
  - `CREATE TABLE IF NOT EXISTS ...`
  - `ALTER TABLE ... ADD COLUMN IF NOT EXISTS ...`
  - Guard `CREATE TYPE ... AS ENUM` inside `DO $$ BEGIN ... EXCEPTION WHEN duplicate_object THEN null; END $$;`
- **Naming:** `snake_case` tables/columns; `idx_<table>_<purpose>` for indexes; explicit `CHECK` constraints for enums/bounds/non-empty text.
- **Timestamps:** `TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())` (or `now()`).
- **Schema immutability:** Never rewrite a migration file that may already have run in production; append a new additive migration.

## Cloudflare Workers / Pages (`storage/` & `operon-store/workers/`)

- Prefer `wrangler.jsonc` for new Workers (matches `operon-store/workers/hooks/wrangler.jsonc` with `$schema` reference and `observability` enabled). Keep `storage/wrangler.toml` intact unless migrating intentionally.
- Pin explicit `compatibility_date` values.
- Use `camelCase` JS/TS variables and clear route-based filenames under `functions/api/` (e.g. `upload-url.ts`, `[id].ts`).
- Keep non-secret config in `vars`; put all API keys, tokens, and encryption keys in Wrangler secrets (`wrangler secret put`), never in committed TOML/JSONC files.
