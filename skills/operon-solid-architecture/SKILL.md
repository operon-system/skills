---
name: operon-solid-architecture
description: >-
  Apply SOLID principles and repository boundary architecture tailored to
  operon-system (Rust layering, Vue kernel/micro-app boundaries, Medusa
  workflows, Tauri ACLs, YAGNI). Use when designing modules, refactoring, or
  reviewing PRs across operon-system repositories.
license: MIT
metadata:
  category: engineering-standards
  repos: operon, console, operon-store, storage
  applies-to: cross-repo
---

# Operon SOLID & Architecture

Practical SOLID rules mapped to real `operon-system` module boundaries — no abstract textbook hierarchies, no speculative layers.

## SOLID Mapped to Operon

| Principle | How it applies in `operon-system` | Concrete anti-pattern to reject |
| :--- | :--- | :--- |
| **S — Single Responsibility** | Keep transport layers thin: CLI (`crates/cli/src/commands/`), HTTP/Medusa routes (`src/api/`), and Vue views only parse, validate, and delegate. Business logic lives in `core/` (Rust), `workflows/` (Medusa), or composables/stores (Vue). | Putting SQL queries, retry loops, or crypto inside a route handler, CLI arg parser, or `.vue` template script. |
| **O — Open/Closed** | Extend `console` by scaffolding micro-apps (`pnpm gen:app <name>`) wired through `useKernel()` without editing `apps/workbench`. Extend Medusa via `src/links/` and workflow hooks instead of patching core modules. | Hardcoding micro-app switch statements in `apps/workbench` or modifying `node_modules/@medusajs/*`. |
| **L — Liskov Substitution** | Any implementation of `KernelAuthContext` or `WorkspaceBackend` in `console` must honor the device-local `local_operator` contract cleanly (`Invariant D1`). | Adding a fake cloud/remote adapter that returns empty arrays or no-op promises to satisfy an interface. |
| **I — Interface Segregation** | Expose narrow exports from `packages/kernel`, small Rust traits/structs, and least-privilege permissions in Tauri `capabilities/default.json`. | Passing whole app state blobs into micro-apps or granting broad wildcard capabilities in Tauri. |
| **D — Dependency Inversion** | Depend inward: `commands/` -> `core/` -> `infrastructure/` in `crates/cli`; `apps/<micro-app>` -> `@operon/kernel` / `@operon/sdk` (never sibling apps or `apps/workbench`); `packages/` never imports `apps/`. | Circular imports (`pnpm check:circular`), cross-micro-app imports (`check-architecture.mjs`), or `core/` importing CLI UI helpers. |

## YAGNI & Minimal-Abstraction Guard

Before introducing a new trait, interface, factory, or wrapper:

1. **Second caller rule:** Do not create an abstraction layer for a single concrete implementation unless it defines an explicit architectural boundary (`WorkspaceBackend`, `KernelAuthContext`, storage/transport seam).
2. **No shims (`Invariant S2`):** Never wrap old broken signatures with fallback adapters to postpone a clean rename.
3. **Respect crate/repo seams:**
   - `operon/crates/browser` stays independent of `operon/crates/cli` (optional `utoipa` feature gate keeps schema deps out of standalone browser consumers).
   - `console/packages/*` stays independent of `console/apps/*`.
   - `operon-store/apps/backend` mutates commerce state via `core-flows` workflows, never bypassing into raw module services from routes.

## Two-Axis Review

When reviewing changes or PRs, load [`references/review-checklist.md`](./references/review-checklist.md) and evaluate on two separate axes: **Spec & Invariants** (correctness against `CONSTRAINTS.md` / task scope) and **SOLID & Maintainability** (boundaries, testability, simplicity).
