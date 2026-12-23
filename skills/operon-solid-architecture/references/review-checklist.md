# Two-Axis Architecture & PR Review Checklist

Evaluate every significant change independently on both axes. A clean diff that violates an invariant fails; a working hack that breaks module boundaries also fails.

## Axis 1 — Spec & Invariants

- [ ] Meets the stated requirement with the smallest coherent diff (no unrelated refactors).
- [ ] Respects `Invariant M1` (zero remote/Supabase/Cloudflare code in `operon` core runtime).
- [ ] Respects `Invariant P1–P3` (single local gateway, UI close never kills standalone gateway, PID identity checked before kill).
- [ ] Respects `Invariant S1–S2` (all local state under `~/.operon/` or `$DATA_DIR/`; fail fast with no shims or silent defaults).
- [ ] Respects `Invariant Z1` (AES-256-GCM encrypted secrets, mutex + atomic temp-file rename; zero secrets in git/logs).
- [ ] CLI flags, API paths, DB columns, and types match the source of truth (no guessed APIs).

## Axis 2 — SOLID, Boundaries & Maintainability

- [ ] **SRP:** Route handlers, CLI commands, and Vue SFCs delegate domain logic to `core/`, `workflows/`, or composables.
- [ ] **OCP:** Extends via micro-apps (`useKernel()`), Medusa links/hooks, or additive SQL migrations rather than patching shared cores.
- [ ] **LSP:** Implementations honor contracts honestly (no no-op stubs pretending to succeed).
- [ ] **ISP:** Minimal exports, narrow types, minimal Tauri capability permissions.
- [ ] **DIP:** Dependencies flow inward; `check-architecture.mjs` and `check:circular` pass in `console`; `crates/browser` has no dependency on `crates/cli`.
- [ ] **YAGNI:** No single-use abstractions, dead code (`knip`), or speculative configuration flags.
- [ ] **Tests & Checks:** Relevant fast checks, linters, and unit/integration tests executed and reported honestly.
