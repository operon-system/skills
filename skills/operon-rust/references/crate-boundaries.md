# Crate Boundaries (`crates/cli` vs `crates/browser`)

## `crates/browser` (`browser`)

Self-contained anti-detect Chromium & CDP runtime library. **Must never depend on `crates/cli`.**

- `cdp/` — CDP WebSocket connection, element lookup, humanized interaction, recorder, stealth probe/audit (`stealth_probe.js`), window ops, synchronizer.
- `extension/` — extension models, registry, remote catalog fetch, resolver.
- `profile/` — profile CLI args, presets, store, deterministic fingerprint generation.
- `resolver/` — driver config, detector, downloader, extractor, paths, types.
- `coordinator.rs`, `cookies.rs`, `launcher.rs`, `manifest.rs`, `packer.rs` (`.tar.zst`), `proxy.rs`, `proxy_forwarder.rs`.
- Optional Cargo feature: `utoipa = ["dep:utoipa"]` keeps OpenAPI derivation opt-in.

## `crates/cli` (`operon_core` + `operon`)

User-facing CLI (`opn` alias), local Axum gateway, MCP stdio server, and SQLite orchestration:

- `commands/` — thin Clap & MCP dispatchers (`browser/`, `gateway/`, `mcp/`, `env_cmd/`, `desk.rs`, `schema.rs`, `secret.rs`, `workspace.rs`).
- `config/` — system/browser/gateway config loading, expander, inspector, registry, runner.
- `core/` — domain logic (`automation/`, `browser/`, `models/`, `process/`, `system/`, `workflows/`, `error.rs`, `gateway_auth.rs`, `secrets.rs`, `skills.rs`).
- `infrastructure/` — SQLite database & seed fixtures (`db/`), manifest, self-updater (`updater/`).
- `ui/` — terminal badges, banner, cards, formatting, prompts, tables (`core/` must NOT depend on `ui/`).

## Placement Rule

- Low-level browser launch, CDP, cookies, proxy forwarding, or `.tar.zst` packing -> `crates/browser`.
- SQLite state, secret encryption, Axum routes, MCP JSON-RPC tools, CLI UX -> `crates/cli`.
- New CLI flag or subcommand -> update `cli.rs`, verify `cargo test --lib cli::tests::test_cli_debug_assert`.
