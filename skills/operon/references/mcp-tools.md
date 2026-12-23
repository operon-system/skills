# Operon MCP Tools Index

All 36 tools registered in `crates/cli/src/commands/mcp/registry.rs` (`opn mcp`, JSON-RPC 2.0 stdio):

| Group | Tools |
| :--- | :--- |
| **System & Diagnostics (4)** | `status`, `browser_status`, `tree`, `logs_read` |
| **Profiles (6)** | `browser_list`, `browser_get`, `browser_create`, `browser_update`, `browser_delete`, `browser_restore` |
| **Sessions & Windows (5)** | `browser_launch`, `browser_stop`, `browser_focus`, `browser_tile`, `browser_sync` |
| **Tabs, DOM & Data (8)** | `browser_tabs`, `browser_navigate`, `browser_screenshot`, `browser_evaluate`, `browser_clear_storage`, `browser_cookies`, `browser_check_live`, `browser_interact` |
| **Skills & Memory (7)** | `skill_list`, `skill_get`, `skill_save`, `chat_recall`, `memory_list`, `memory_save`, `memory_delete` |
| **Workflows (6)** | `workflow_block_list`, `workflow_block_draft`, `workflow_list`, `workflow_run`, `workflow_run_status`, `workflow_run_approve` |

## Troubleshooting Checklist

- **Gateway unreachable:** run `opn gateway status`, then `opn gateway logs -n 100`.
- **Auth header missing:** local gateway bearer token is read automatically from local storage by CLI commands via `read_local_gateway_token()`.
- **Custom data root:** verify `DATA_DIR` / `OPERON_HOME` matches between CLI, Desktop app, and MCP server (`Invariant Z2`).
