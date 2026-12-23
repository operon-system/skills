---
name: operon-cloudflare
description: >-
  Build and configure Cloudflare Workers, Pages Functions, D1, R2, and KV for
  operon-system/storage and operon-store/workers. NEVER use inside operon core
  runtime. Use when editing wrangler configs, functions/api/*, or webhook workers.
license: MIT
metadata:
  category: stack-runtimes
  repos: operon-system/storage, operon-store (workers/)
  applies-to: non-core-web
---

# Operon Cloudflare

> **SCOPE BOUNDARY (`Invariant M1`):** Applies strictly to `operon-system/storage` and `operon-store/workers/`. Never add Cloudflare runtime bindings or outbound worker dependencies to `operon` core runtime.

## Active Workloads

- **`operon-system/storage`** — Cloudflare Pages Functions (`functions/api/**`) + Worker deploy (`deploy/worker/`), `wrangler ^4.24.0`, `compatibility_flags = ["nodejs_compat"]`:
  - D1 binding: `img_d1` (`database/schema.sql`)
  - R2 binding: `img_r2` (object storage, tenant-prefixed via `STORAGE_PREFIX = "tenants"`)
  - KV binding: `img_url`
- **`operon-store/workers/hooks`** — `tuquet-hooks` (`wrangler.jsonc`, `workers_dev: false`, custom domain `hooks.tuquet.com`, observability + traces enabled), forwarding webhooks (e.g. SePay -> `SEPAY_UPSTREAM_URL`).

## Engineering Rules

- **Secret hygiene:** Put API keys, tokens, and signing secrets in Wrangler secrets (`wrangler secret put`), never in `wrangler.toml`/`wrangler.jsonc` `[vars]`.
- **Tenant isolation:** Scope every R2 key and D1 query in `storage` by tenant prefix/ID so multi-workspace WebDAV/profile storage never leaks across tenants.
- **Explicit bindings:** Keep `compatibility_date` pinned and avoid hardcoding resource IDs outside Wrangler config.
- **Observability:** Enable `observability.enabled` and `traces.enabled` in `wrangler.jsonc` for production Workers (`hooks.tuquet.com` pattern).
- **Local persistence:** Use `--persist-to ./data` for reproducible local D1/R2/KV emulation.
- **Deploy gate:** Do not run `wrangler deploy` / `pnpm deploy:worker` unless the user explicitly asks to deploy.

## Local Development & Verification

```bash
# In operon-system/storage
pnpm d1:init:local
pnpm dev      # wrangler pages dev on 127.0.0.1:8080 with D1 + R2 + KV
pnpm test     # vitest / miniflare
```

## Reference

Read [`references/bindings-and-workers.md`](./references/bindings-and-workers.md) when adding Pages API routes, changing D1/R2/KV bindings, or configuring Worker custom domains.
