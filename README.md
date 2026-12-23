# Operon System Skills

Official first-party [Agent Skills](https://agentskills.io) for the **`operon-system`** ecosystem — covering **Engineering Standards**, **Core Stack & Runtimes**, and **Product Playbooks**.

Compatible with **Antigravity, Claude Code, OpenAI Codex, Cursor, Windsurf, Cline, and 70+ agents** supporting the open `SKILL.md` standard.

> **Why `operon-*` prefixes?** Stack and standards skills are prefixed with `operon-` so they install globally (`-g`) alongside generic community skill packs with zero name collisions.

---

## Quick Start

Install all skills or pick individual ones using the open [`skills` CLI](https://github.com/vercel-labs/skills):

```bash
npx skills add operon-system/skills                    # install all skills
npx skills add operon-system/skills --list             # browse available skills
npx skills add operon-system/skills --skill operon-rust
npx skills add operon-system/skills -g                 # install globally across projects
```

<details>
<summary><b>Claude Code Marketplace</b></summary>

```text
/plugin marketplace add operon-system/skills
/plugin install operon-skills@operon-system
```

Local development:

```bash
git clone https://github.com/operon-system/skills.git
claude --plugin-dir /path/to/operon-system/skills
```

</details>

<details>
<summary><b>OpenAI Codex</b></summary>

Each skill ships an `agents/openai.yaml` descriptor for Codex discovery and UI pickers.

- Install into `.agents/skills/` (project) or `~/.agents/skills/` (global).
- Invoke explicitly with `$operon-rust`, `$operon-tauri`, `$operon-vue`, `$operon-medusa`, `$operon-supabase`, or let Codex route automatically via `description`.

</details>

---

## Skill Catalog

<!-- skills:start -->

### Engineering Standards

Cross-repository conventions, tool-enforced code style, and SOLID architecture rules.

| Skill | Description | Target Repos | Scope |
| --- | --- | --- | --- |
| [`operon-code-style`](./skills/operon-code-style/SKILL.md) | Apply language- and framework-specific code style, formatting, linting, and naming rules across operon-system (Rust, TypeScript/Vue, Medusa v2, SQL, and Cloudflare Workers). | operon, console, operon-store, storage | `cross-repo` |
| [`operon-coding-conventions`](./skills/operon-coding-conventions/SKILL.md) | Apply cross-repository engineering conventions for operon-system (precedence rules, fail-fast invariants, pnpm SSOT, Conventional Commits, continuous main push, release gates, secret hygiene). | operon, console, operon-store, storage | `cross-repo` |
| [`operon-solid-architecture`](./skills/operon-solid-architecture/SKILL.md) | Apply SOLID principles and repository boundary architecture tailored to operon-system (Rust layering, Vue kernel/micro-app boundaries, Medusa workflows, Tauri ACLs, YAGNI). | operon, console, operon-store, storage | `cross-repo` |

### Core Stack & Runtimes

Framework and runtime playbooks pinned to operon-system versions and invariants.

| Skill | Description | Target Repos | Scope |
| --- | --- | --- | --- |
| [`operon-cloudflare`](./skills/operon-cloudflare/SKILL.md) | Build and configure Cloudflare Workers, Pages Functions, D1, R2, and KV for operon-system/storage and operon-store/workers. | operon-system/storage, operon-store (workers/) | `non-core-web` |
| [`operon-medusa`](./skills/operon-medusa/SKILL.md) | Develop and review Medusa v2 commerce features in operon-system/operon-store (@medusajs/medusa 2.25.1, workflows, core-flows, file-based routes, custom modules, Next.js 16 storefront). | operon-system/operon-store | `operon-store` |
| [`operon-rust`](./skills/operon-rust/SKILL.md) | Write and review Rust code for operon-system core crates (edition 2024, Axum 0.8, Tokio 1.53, Clap 4.5, rusqlite 0.44, thiserror 2, aes-gcm, utoipa 6). | operon-system/operon | `core-local-only` |
| [`operon-supabase`](./skills/operon-supabase/SKILL.md) | Author and review Supabase PostgreSQL migrations, RLS policies, indexes, and Deno Edge Functions for non-core operon-system web apps (operon-store/supabase and console/apps/quiz/supabase). | operon-store, console (apps/quiz only) | `non-core-web` |
| [`operon-tauri`](./skills/operon-tauri/SKILL.md) | Build and review the Operon Desktop Tauri v2 shell in console/apps/workbench/src-tauri (Rust edition 2021, plugins, capabilities ACL, tray, updater, decoupled gateway lifecycle). | operon-system/console | `console-desktop` |
| [`operon-vue`](./skills/operon-vue/SKILL.md) | Build and maintain Vue 3 + Shadcn UI micro-apps, kernel packages, and web apps in operon-system/console (host shell, useKernel, pnpm catalog, oxlint/oxfmt, Vitest, Playwright). | operon-system/console | `console` |

### Product Playbooks

First-party operational guides for the Operon CLI, local gateway, MCP tools, and anti-detect browser.

| Skill | Description | Target Repos | Scope |
| --- | --- | --- | --- |
| [`operon`](./skills/operon/SKILL.md) | Install and operate the Operon local runtime (`opn` CLI, local gateway on 127.0.0.1:8765, stdio MCP server, SQLite workspaces, AES-256-GCM secrets, memory, skills, and workflow runs). | operon-system/operon | `core-local-only` |
| [`operon-browser`](./skills/operon-browser/SKILL.md) | Manage isolated anti-detect Chromium profiles, deterministic fingerprints, proxies, cookies, extensions, window tiling/sync, and CDP actions via `opn browser` or MCP `browser_*` tools. | operon-system/operon | `core-local-only` |

<!-- skills:end -->

---

## Scope & Safety Boundary

Operon's core runtime (`operon-system/operon`: `crates/cli`, `crates/browser`, local `gateway`, `secret`, `workspace`) is strictly **100% local-first SQLite** (`Invariant M1` in `CONSTRAINTS.md`).

- **`core-local-only`**: applies to the local-first Rust core runtime.
- **`non-core-web`**: applies strictly to web, commerce, quiz, and cloud storage surfaces (`operon-store`, `storage`, `console/apps/quiz`, `console/apps/landing`). **Never** pull Supabase or Cloudflare dependencies into `operon` core runtime.
- **`cross-repo`**: applies across all `operon-system` repositories.

---

## Local Validation

```bash
pnpm install
pnpm gen      # regenerate README catalog from skills/*/SKILL.md
pnpm check    # typecheck + validate + gen --check + pack smoke test
```

## License

[MIT](./LICENSE)
