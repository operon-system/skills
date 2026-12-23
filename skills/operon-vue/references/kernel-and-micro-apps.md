# Kernel & Micro-App Reference (`operon-system/console`)

## `@operon/kernel` Exports

Core surface exported from `packages/kernel/src/index.ts`:

- `background-tasks` — background task tracking across views
- `client` — local gateway API client wiring
- `errors` — shared typed error normalization
- `gateway-events` — live event subscription from local gateway
- `heartbeat` — gateway health monitoring (`GET /api/v1/health`)
- `mock` — test/preview mock adapters
- `process-stream` — streamed logs/process output
- `remote-loader` — micro-app module loader
- `secondary-sidebar` — layout slot coordination
- `tokens` — DI injection tokens (`useKernel()`)
- `types` — shared kernel contracts

## Scaffolding & Testing a Micro-App

```bash
pnpm gen:app <name>          # generates apps/<name> wired to workspace conventions
pnpm dev:<app>               # run single micro-app dev server
pnpm build:<app>             # build single micro-app
pnpm test:unit               # Vitest (happy-dom + fake-indexeddb)
pnpm test:e2e                # Playwright
```

## Common Check Failures

| Check | Cause | Fix |
| :--- | :--- | :--- |
| `check:architecture` | Micro-app imported `apps/workbench` or another app, or `packages/` imported `apps/` | Move shared code to `packages/*` or access via `useKernel()` |
| `check:circular` | Import cycle between packages/modules | Break cycle by extracting shared types/contracts downward |
| `check:dep` (`knip`) | Unused dep or dead export | Remove unused entry or wire properly |
| `check:i18n` | Missing translation key across locales | Add key to all locale files in `@operon/locales` |
| `check:cspell` | Unknown identifier/word in `.ts` or `README.md` | Fix typo or add genuine domain term to `cspell.json` |
| `"catalog:"` violation | Hardcoded external version in workspace `package.json` | Add version in `pnpm-workspace.yaml` catalog and reference `"catalog:"` |
