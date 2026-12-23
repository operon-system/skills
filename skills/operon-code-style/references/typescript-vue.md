# TypeScript & Vue 3 Style (`operon-system/console`)

## Enforcing Toolchain

`console` layers fast Rust-based linters with Vue/CSS/repo-boundary checks:

- **Format:** `oxfmt` (`oxfmt.config.ts` / `@operon/oxfmt-config`) — run `pnpm format`
- **Lint:** `oxlint` (`@operon/oxlint-config`), `eslint` (`eslint.config.mjs`), `stylelint` (`stylelint.config.mjs`) — run `pnpm lint`
- **Types:** `vue-tsc` + coverage script — run `pnpm check:type`
- **Boundaries & hygiene:** `pnpm check:architecture`, `pnpm check:circular`, `pnpm check:i18n`, `pnpm check:cspell`, `pnpm check:dep` (`knip`)

## Conventions

- Use `<script setup lang="ts">` in Vue SFCs.
- Keep types explicit across `@operon/kernel`, `@operon/sdk`, and micro-app boundaries.
- Use shared workspace packages and `"catalog:"` versions for external deps — never pin floating versions inside an app's `package.json`.
- Follow `cspell.json` spelling checks across `**/*.ts` and `**/README.md`.
- Keep UI strings routed through `@operon/locales` so `pnpm check:i18n` passes.
- Do not introduce unused dependencies or exports; `knip` (`pnpm check:dep`) enforces cleanliness.
- In `console/apps/landing` or any SSR/SSG surface, guard DOM-only libraries inside `onMounted()` or `typeof window !== 'undefined'`.
