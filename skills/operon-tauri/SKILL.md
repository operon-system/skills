---
name: operon-tauri
description: >-
  Build and review the Operon Desktop Tauri v2 shell in
  console/apps/workbench/src-tauri (Rust edition 2021, plugins, capabilities ACL,
  tray, updater, decoupled gateway lifecycle). Use when editing src-tauri,
  tauri.conf.json, desktop capabilities, or desktop packaging.
license: MIT
metadata:
  category: stack-runtimes
  repos: operon-system/console
  applies-to: console-desktop
---

# Operon Tauri v2

Guide for the native desktop wrapper at `console/apps/workbench/src-tauri/` (`desktop_lib`).

## Stack Snapshot

- **Tauri:** v2 (`tauri` with `tray-icon` feature).
- **Rust edition:** `edition = "2021"` — keep code compatible with 2021 (do not use edition-2024 features inside `src-tauri` without upgrading `Cargo.toml`).
- **Installed plugins:** `opener`, `window-state`, `single-instance`, `notification`, `dialog`, `updater`, `process`.
- **Utility crates:** `serde`, `serde_json`, `chrono`.
- **Structure:** `src/main.rs`, `src/lib.rs`, `src/tray.rs`, `capabilities/default.json`, `tauri.conf.json`.

## Non-Negotiable Desktop Invariants

- **Independent lifecycle (`Invariant P2`):** The Desktop app is a decoupled UI view over the local `gateway` (`127.0.0.1:8765`). Closing, minimizing, crashing, or reloading the window must **never** send `SIGTERM` or kill a standalone `gateway`. Clean up only client-owned resources.
- **Single-gateway check (`Invariant P1`):** Probe `GET /api/v1/health` before spawning any embedded gateway. If a healthy gateway already responds, attach to it.
- **Unified state root (`Invariant S1`, `Z2`):** Resolve logs (`desktop.log`) and state through `DATA_DIR` -> `OPERON_HOME` -> `~/.operon/` (`USERPROFILE` / `HOME`). Never scatter files outside that root.
- **Least-privilege capabilities:** Add only explicit permissions required by the main window in `capabilities/default.json`. Avoid broad wildcards.
- **Debug-only devtools:** Gate `open_devtools` / `toggle_devtools` commands behind `#[cfg(debug_assertions)]`.
- **Navigation guard:** Classify URL navigation cleanly (internal vs external browser via `opener` vs blocked).

## Command Pattern

- Keep `#[tauri::command]` handlers async, thin, and explicit, returning `Result<T, String>` via `.map_err(|e| e.to_string())`.
- Log lifecycle and error transitions with `log_to_file(level, message)` to `logs/desktop.log`. Never log secrets or tokens.

## Verification

Run from `operon-system/console/`:

```bash
pnpm tauri:check        # cd apps/workbench/src-tauri && cargo check
pnpm desktop:check      # scripts/check-desktop.mjs
pnpm updater:simulate   # simulate updater flow when changing updater logic
pnpm build:desktop      # production build (only when needed; heavy)
```

> Do not create/push `console-v*` tags or trigger manual desktop releases unless explicitly requested.

## Reference

Read [`references/capabilities-and-lifecycle.md`](./references/capabilities-and-lifecycle.md) before modifying `capabilities/default.json`, tray actions, updater settings, or gateway startup/shutdown hooks.
