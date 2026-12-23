---
name: operon-vue
description: >-
  Build and maintain Vue 3 + Shadcn UI micro-apps, kernel packages, and web apps
  in operon-system/console (host shell, useKernel, pnpm catalog, oxlint/oxfmt,
  Vitest, Playwright). Use when editing console/apps/* or console/packages/*.
license: MIT
metadata:
  category: stack-runtimes
  repos: operon-system/console
  applies-to: console
---

# Operon Vue

Architecture and development guide for `operon-system/console` — host shell, kernel, shared packages, and modular micro-apps built with Vue 3, TypeScript, Tailwind CSS, and Shadcn UI.

## Stack & Structure

- **Package manager:** `pnpm@11.16.0` (enforced by `preinstall`). Every external dependency in workspace `package.json` files MUST use `"catalog:"` (`pnpm-workspace.yaml`).
- **Host shell:** `apps/workbench` (web `:5320` + Tauri v2 desktop).
- **Shared packages:** `packages/kernel` (`@operon/kernel`), `packages/sdk`, `packages/stores`, `packages/styles`, `packages/icons`, `packages/locales`, `packages/preferences`, `packages/types`, `packages/utils`, `packages/constants`, `packages/quiz-core`, `packages/@core/*`, `packages/effects/*`.
- **Micro-apps (`apps/*`):** `access-tokens`, `account`, `actions`, `browsers`, `chat`, `secrets`, `system`, `tasks`, `workflows`, `workspaces` (plus separate web/cloud apps `landing` and `quiz`).

## Hard Architectural Boundaries

Enforced automatically by `node scripts/check-architecture.mjs`:

- Micro-apps consume host capabilities **only** via `useKernel()` and shared `@operon/*` packages.
- A micro-app must **never** import from `apps/workbench` or from a sibling micro-app (`apps/<other>`).
- `packages/*` must **never** import from `apps/*`.
- Scaffold new micro-apps strictly with `pnpm gen:app <name>`.
- Keep local runtime auth/workspace behind `KernelAuthContext` and `WorkspaceBackend` (`local_operator` only in core console).

## Development Patterns

- Use `<script setup lang="ts">` with explicit props/emits and `@operon/locales` i18n keys (no hardcoded user-facing strings).
- Reuse UI primitives from shared Shadcn/ui-kit packages instead of duplicating components inside micro-apps.
- Treat `apps/quiz` and `apps/landing` as isolated web/cloud exceptions — never pull Supabase/remote SDKs into core console packages or workbench micro-apps.
- On SSR/SSG surfaces (like `apps/landing`), dynamically import DOM-dependent libraries inside `onMounted()` or behind `typeof window !== 'undefined'`.

## Full Verification Gate

Matches `.github/workflows/ci-console.yml` (never rename the `Frontend quality` job):

```bash
pnpm release:check && pnpm check:architecture && pnpm check:circular && pnpm check:type && pnpm lint && pnpm check:i18n && pnpm check:cspell && pnpm test:unit && pnpm check:dep
```

Fast per-edit checks: `pnpm check:type`, `pnpm lint`, `pnpm test:unit`.

> Remember submodule ordering: commit and push `console/` first before bumping the `console` gitlink in `operon/`.

## Reference

Read [`references/kernel-and-micro-apps.md`](./references/kernel-and-micro-apps.md) when adding a new micro-app, exposing a capability in `@operon/kernel`, or debugging boundary/i18n checks.
