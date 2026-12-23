---
name: operon-supabase
description: >-
  Author and review Supabase PostgreSQL migrations, RLS policies, indexes, and
  Deno Edge Functions for non-core operon-system web apps (operon-store/supabase
  and console/apps/quiz/supabase). NEVER use in operon core runtime.
license: MIT
metadata:
  category: stack-runtimes
  repos: operon-store, console (apps/quiz only)
  applies-to: non-core-web
---

# Operon Supabase

> **CRITICAL SCOPE BOUNDARY (`Invariant M1`):** Never add Supabase, Postgres RLS, remote auth, or Edge Function calls to `operon-system/operon` core runtime (`crates/cli`, `crates/browser`, local `gateway`, `secret`, `workspace`) or core `console` workbench micro-apps.

## Valid Targets

- **`operon-store/supabase/`** — additive extensions on the existing `commerce` schema (`customer_subscriptions`, `subscription_logs`, `webhook_events`, RBAC, coupons/cron) plus Deno Edge Function `supabase/functions/store-api/index.ts`.
- **`operon-store/apps/web/`** — `@supabase/supabase-js` `^2.49.4` client.
- **`console/apps/quiz/supabase/`** — `public.quiz_packs` baseline schema, RLS, and Quiz Hub publishing (`scripts/quiz-hub-mcp/server.mjs`).

## Migration Rules

- **Additive & non-destructive:** Do not alter/drop existing `commerce` tables or console-linked products unless explicitly approved. Never rewrite migrations that may already have run.
- **Idempotent DDL:** Use `CREATE TABLE IF NOT EXISTS`, `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`, and guard `CREATE TYPE ... AS ENUM` inside `DO $$ BEGIN ... EXCEPTION WHEN duplicate_object THEN null; END $$;`.
- **Integrity & indexing:** Use explicit `CHECK` constraints (`duration_months > 0`, `char_length(trim(title)) > 0`, enum allow-lists), UTC `TIMESTAMPTZ`, and targeted indexes (`idx_<table>_<purpose>`).
- **Avoid heavy JSONB scans:** Use stored generated columns (like `has_learning` on `quiz_packs`) so catalog list queries avoid loading large JSONB blobs.
- **RLS & RBAC:** Enable Row Level Security on every exposed table; keep admin/provisioning mutations strictly behind server-side service role checks or verified RBAC roles.

## Edge Function Rules (Deno)

Grounded in `operon-store/supabase/functions/store-api/index.ts`:

- Use `postgres` (`npm:postgres@3.4.5`) with `{ max: 3, idle_timeout: 20, connect_timeout: 10, prepare: false }` so connections remain safe behind transaction poolers.
- Initialize server-side Supabase admin client with `{ auth: { persistSession: false, autoRefreshToken: false } }`.
- Read secrets from `Deno.env.get(...)` (`SUPABASE_SERVICE_ROLE_KEY`, `VAULT_ENCRYPTION_KEY`, `SEPAY_WEBHOOK_KEY`, `CRON_SECRET`, `RESEND_API_KEY`, `TELEGRAM_BOT_TOKEN`). Never expose service-role keys to browsers or log secret values.
- Verify webhook signatures/keys (`SEPAY_WEBHOOK_KEY`) and cron secrets (`CRON_SECRET`) before mutating state.

## Reference

Read [`references/migrations-and-edge.md`](./references/migrations-and-edge.md) for idempotent migration templates and Edge Function security checks.
