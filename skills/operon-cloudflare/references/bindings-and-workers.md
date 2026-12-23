# Cloudflare Bindings & Route Conventions

## `operon-system/storage` Bindings (`wrangler.toml`)

| Binding | Service | Purpose |
| :--- | :--- | :--- |
| `img_d1` | D1 Database | Metadata & schema (`database/schema.sql`) |
| `img_r2` | R2 Bucket | Encrypted browser profile & file blobs (under `STORAGE_PREFIX`) |
| `img_url` | KV Namespace | URL / lookup cache |

## Pages Function Route Layout (`functions/api/`)

- `_middleware.js` / `manage/_middleware.js` — auth and request guards (keep auth middleware minimal and fail-closed).
- `files/` — `index.ts`, `upload.ts`, `[id].ts`.
- `profiles/` — `index.ts`, `upload-url.ts`, `complete.ts`, `[id]/`.
- `auth/` — session/login endpoints.
- Prefer TypeScript (`.ts`) for new API endpoints; keep error responses explicit without leaking internal stack traces or secrets.

## Webhook Worker Pattern (`operon-store/workers/hooks/wrangler.jsonc`)

- Disable `workers_dev: false` when serving exclusively via custom domain (`custom_domain: true`).
- Validate incoming request headers/signatures before forwarding upstream (`SEPAY_UPSTREAM_URL`).
- Never log raw Authorization headers, payment payloads containing secrets, or webhook signing keys.
