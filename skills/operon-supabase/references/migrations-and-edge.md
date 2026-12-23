# Supabase Migrations & Edge Function Checklist

## Idempotent Enum + Table Template

```sql
DO $$ BEGIN
    CREATE TYPE commerce.example_status AS ENUM ('pending', 'active', 'canceled');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS commerce.example_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    status commerce.example_status NOT NULL DEFAULT 'pending',
    title TEXT NOT NULL CHECK (char_length(trim(title)) > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_commerce_example_owner
    ON commerce.example_items (owner_user_id, created_at DESC);
```

## Pooler-Safe Deno Edge Clients

```ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import postgres from "npm:postgres@3.4.5"
import { createClient } from "npm:@supabase/supabase-js@2.49.4"

const sql = postgres((Deno.env.get("SUPABASE_DB_URL") ?? "").trim(), {
  max: 3,
  idle_timeout: 20,
  connect_timeout: 10,
  prepare: false,
})

const supabaseAdmin = createClient(
  (Deno.env.get("SUPABASE_URL") ?? "").trim(),
  (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "").trim(),
  { auth: { persistSession: false, autoRefreshToken: false } },
)
```

## Pre-Apply Security Checklist

- [ ] Target is `operon-store/supabase/` or `console/apps/quiz/supabase/` — NOT `operon` core runtime.
- [ ] RLS enabled on every new public/exposed table with explicit policies (no accidental open writes).
- [ ] `SUPABASE_SERVICE_ROLE_KEY`, `VAULT_ENCRYPTION_KEY`, and webhook secrets never leave server-side code.
- [ ] Webhook/cron handlers validate shared secrets before writing to DB or sending Telegram/email alerts.
- [ ] Indexes cover foreign keys and hot filter/sort columns (`LOWER(buyer_email)`, `(status, expires_at)`).
