---
name: operon
description: >-
  Install and operate the Operon local runtime (`opn` CLI, local gateway on
  127.0.0.1:8765, stdio MCP server, SQLite workspaces, AES-256-GCM secrets,
  memory, skills, and workflow runs). Use when operating Operon or configuring
  `operon mcp` for agents. Pair with `operon-browser` for browser profiles and CDP.
license: MIT
metadata:
  category: product-playbooks
  repos: operon-system/operon
  applies-to: core-local-only
---

# Operon Runtime Playbook

Fresh operational guide grounded directly in `crates/cli/src/cli.rs` and the MCP registry (`crates/cli/src/commands/mcp/registry.rs`).

## Install & Entrypoints

- **CLI release (Windows x64 only):**
  ```powershell
  irm https://github.com/operon-system/operon/releases/latest/download/install.ps1 | iex
  ```
- **Binary alias:** `operon` (alias `opn`).
- **State root:** `~/.operon/` (override with `DATA_DIR` or `OPERON_HOME`). Local SQLite DB lives at `data/operon.sqlite`.
- **Self-update:** `opn update` (`--desk`, `--web`, `--all`, `--channel stable|beta|nightly`, `-y`).

## Core CLI Commands

| Domain | Commands |
| :--- | :--- |
| **Gateway** | `opn gateway start [-H 127.0.0.1] [-p 8765] [-d] [--data-dir <path>] [--log-level <lvl>]`, `status`, `logs [-f] [-n <lines>]`, `restart [-d]`, `stop [--force]`, `probe`, `config [--show\|--edit]` |
| **Workspaces** | `opn workspace list`, `current`, `create <name> [--slug <slug>]`, `switch <target>`, `delete <target> -y` |
| **Secrets** | `opn secret init`, `set <name> <value\|@file\|->`, `list [-f table\|json]`, `rm <name>` (referenced as `{{secrets@name}}`; encrypted via AES-256-GCM) |
| **Apps** | `opn desk` (Tauri desktop app), `opn web` (standalone local Web Console on `:5320` + local gateway) |
| **MCP & Schema** | `opn mcp` (JSON-RPC 2.0 over stdio), `opn schema` (export command, config, and MCP JSON schemas), `opn version` |

## Safe Startup Flow

1. Check `opn gateway status` (or probe `GET http://127.0.0.1:8765/api/v1/health`) **before** starting a gateway (`Invariant P1`).
2. If unhealthy, start detached: `opn gateway start -H 127.0.0.1 -p 8765 -d`.
3. Never kill a standalone gateway from UI/client exit hooks (`Invariant P2`).

## MCP Server (`opn mcp`)

Configure your agent client to launch `opn mcp` over stdio. It exposes **36 tools** across four groups:

- **Status & Logs (4):** `status`, `browser_status`, `tree`, `logs_read` (`gateway` | `ci`)
- **Browser Control (19):** see `operon-browser` (`browser_*`)
- **Skills & Memory (7):** `skill_list`, `skill_get`, `skill_save`, `chat_recall`, `memory_list`, `memory_save`, `memory_delete`
- **Workflows (6):** `workflow_block_list`, `workflow_block_draft`, `workflow_list`, `workflow_run`, `workflow_run_status`, `workflow_run_approve`

## Security Guardrails

- Keep gateway bound to loopback (`127.0.0.1:8765`).
- Read secret **names** with `opn secret list`, never print secret values in chat/logs.
- Use `workflow_run_approve` only after verifying the requested workflow action with the user when side effects are irreversible.

## Reference

Read [`references/mcp-tools.md`](./references/mcp-tools.md) for the complete grouped MCP tool index and quick troubleshooting checks.
