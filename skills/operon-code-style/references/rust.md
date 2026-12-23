# Rust Style (`operon` & `console/.../src-tauri`)

## Edition & Toolchain Differences

- **`operon-system/operon` (`crates/cli`, `crates/browser`):** `edition = "2024"`, toolchain pinned to `1.99.1` (`Cargo.toml` `[workspace.metadata.ci]`).
- **`console/apps/workbench/src-tauri`:** `edition = "2021"` (`desktop_lib`). Do not assume edition-2024 syntax (such as `let` chains) inside `src-tauri` unless the crate edition is bumped.

## Formatting & Linting

```bash
# Inside operon-system/operon
cargo fmt --all -- --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

- Run `cargo fmt` before committing; do not hand-wrap lines against `rustfmt` defaults.
- Treat every `clippy` warning as an error (`-D warnings`). Prefer structural fixes over `#[allow(...)]`. If an allow is genuinely required (e.g. `#[allow(clippy::module_inception)]`), scope it tightly to the single item.

## Naming & Error Handling

- **Modules/files:** `snake_case.rs`; avoid god-files — split commands, core logic, and infrastructure cleanly.
- **DTOs crossing HTTP/IPC:** `#[serde(rename_all = "camelCase")]` to match TypeScript consumers (`browserId`, `isRunning`, `debuggingPort`).
- **Errors:**
  - `crates/cli` (`operon_core`): typed errors via `thiserror = "2.0"` in domain/core modules (`core/error.rs`).
  - `crates/browser`: `anyhow = "1.0"` is already adopted for lower-level driver/CDP operations.
  - Tauri commands (`src-tauri`): return `Result<T, String>` with explicit error messages via `.map_err(|e| e.to_string())`.
- **No silent fallbacks:** Never replace missing config or invalid state with guessed defaults (`Invariant S2`).
- **Logging:** Use `tracing` (`info!`, `warn!`, `debug!`, `error!`) in `operon` crates; never dump raw secrets or tokens into logs.
