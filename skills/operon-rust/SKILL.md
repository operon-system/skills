---
name: operon-rust
description: >-
  Write and review Rust code for operon-system core crates (edition 2024,
  Axum 0.8, Tokio 1.53, Clap 4.5, rusqlite 0.44, thiserror 2, aes-gcm, utoipa 6).
  Use when editing crates/cli, crates/browser, local gateway routes, SQLite
  persistence, encrypted secrets, or CDP automation.
license: MIT
metadata:
  category: stack-runtimes
  repos: operon-system/operon
  applies-to: core-local-only
---

# Operon Rust

Core runtime engineering guide for `operon-system/operon` (`crates/cli` and `crates/browser`).

## Runtime Profile

- **Toolchain:** Rust `1.99.1`, `edition = "2024"` (`Cargo.toml` `[workspace.metadata.ci]`).
- **Workspace crates:** `crates/cli` (`operon_core` lib + `operon` bin) and `crates/browser` (`browser` lib). `console` is excluded from the Cargo workspace.
- **Release profile:** `opt-level = "z"`, `lto = "thin"`, `codegen-units = 1`, `strip = "symbols"`, `panic = "abort"`.

## Non-Negotiable Runtime Invariants

- **Local-only scope (`M1`, `D1`):** Bind HTTP/WS strictly to loopback (`127.0.0.1`). Allow CORS only for loopback, `tauri://`, and browser extensions. Never add Supabase, Postgres, remote sync, or outbound telemetry.
- **Single gateway (`P1`):** Check `GET /api/v1/health` on `127.0.0.1:8765` before launching another gateway. Never spawn a second instance when one responds.
- **PID integrity (`P3`):** Only standalone gateway processes own PID locks under `~/.operon/`. Verify executable identity via `sysinfo` (`is_valid_gateway_name` accepts `operon` / `opn`) before sending kill signals.
- **Single storage root (`S1`):** Store state only under `~/.operon/` (or `$DATA_DIR/`): `bin/`, `apps/desk/`, `apps/web/`, `browser/`, `data/operon.sqlite`, `logs/`, `system/`.
- **Encrypted secrets (`Z1`):** Encrypt payloads with `aes-gcm` (`~/.operon/system/secrets.json` + `.secret_key`), serialize writes behind an in-process mutex, and commit atomically via temp file + rename.
- **Profile isolation (`M2`):** Separate debugging ports, proxy settings, fingerprint seeds, and user-data directories per `browser profile`.

## Key Crates & Patterns

| Concern | Crate (`Cargo.toml`) | Pattern |
| :--- | :--- | :--- |
| HTTP & WS Gateway | `axum 0.8.9` (`ws`), `tower-http 0.7` | Thin Axum handlers returning JSON DTOs (`camelCase`); document endpoints with `utoipa 6` |
| CLI | `clap 4.5` (`derive`) | Keep `crates/cli/src/cli.rs` declarative; keep `test_cli_debug_assert` passing |
| Async & IPC | `tokio 1.53.1`, `tokio-util`, `tokio-tungstenite 0.26` | Non-blocking I/O; use `command-group` for child Chromium cleanup |
| SQLite | `rusqlite 0.44.0` (`bundled`) | Parameterized queries; fixtures in `infrastructure/db/seed.rs` |
| Errors | `thiserror 2.0` (`cli`), `anyhow 1.0` (`browser`) | Typed errors in `core/error.rs`; fail fast with actionable messages (`Invariant S2`) |
| HTTP Client | `reqwest 0.12` (`rustls-tls-native-roots`, `socks`) | TLS via rustls (avoid OpenSSL native build friction) |
| Schema & JSON | `serde`, `serde_json`, `schemars 1.2` | Derive schemas directly from Rust structs instead of duplicating JSON |

## Verification

```bash
cargo check --workspace --all-targets          # fast per-edit check
cargo fmt --all -- --check && cargo clippy --workspace --all-targets -- -D warnings && cargo test --workspace
just ci-core                                   # equivalent local CI target
```

> On memory-constrained VPS hosts only, apply the repo's `low-ram-vps` guard (never run `cargo build --release` on small VPS hosts).

## Reference

Read [`references/crate-boundaries.md`](./references/crate-boundaries.md) when adding new modules or deciding whether code belongs in `crates/cli` vs `crates/browser`.
