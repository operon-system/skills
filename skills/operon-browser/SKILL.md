---
name: operon-browser
description: >-
  Manage isolated anti-detect Chromium profiles, deterministic fingerprints,
  proxies, cookies, extensions, window tiling/sync, and CDP actions via `opn
  browser` or MCP `browser_*` tools. Use when automating browser sessions,
  live checks, screenshots, or profile archives.
license: MIT
metadata:
  category: product-playbooks
  repos: operon-system/operon
  applies-to: core-local-only
---

# Operon Browser Playbook

Fresh operational guide for `opn browser` and the 19 `browser_*` MCP tools. Ensure the local runtime is ready first using the `operon` skill (`opn gateway status`).

## CLI Command Map (`crates/cli/src/cli.rs`)

| Area | Commands |
| :--- | :--- |
| **Driver** | `opn browser install [version\|lts\|latest] [--force]`, `opn browser config [--show\|--edit]` |
| **Profiles** | `opn browser profile list`, `create <name> [--seed N] [--os windows\|macos\|linux] [--cores N] [--ram N] [--proxy URL] [--timezone TZ] [--locale LOC]`, `inspect <id>`, `test-proxy <id> [--timeout 5] [--json]`, `delete <id> [--force]` |
| **Archives** | `opn browser profile pack <id> [-o path] [--level 1..19] [--json]`, `unpack <archive.tar.zst> [--hash sha256] [--json]` |
| **Sessions** | `opn browser launch [profile\|url] [url] [--headless] [--proxy URL] [--mode extension\|driver] [--no-cdp] [--skip-proxy-check] [--json]`, `opn browser ps`, `opn browser stop [profile] [--all] [--force]` |
| **Windows & CDP** | `opn browser focus <profile>`, `tile [--ids a,b] [--minimize] [--columns C] [--rows R]`, `tabs <profile>`, `nav <profile> [url] [--new-tab\|--reload\|--back\|--forward] [--target-id ID]`, `screenshot <profile> [-o path] [--format jpeg\|png] [--full-page] [--target-id ID]` |
| **Cookies & Proxy** | `opn browser cookies export <id> [-f json\|netscape] [-o path]`, `import <id> <file> [-f json\|netscape]`, `opn browser proxy probe <url> [--timeout 5] [--json]` |
| **Stealth Verify** | `opn browser verify [url] [--headless] [--timeout 30]` |

## MCP Automation Flow

1. **Discover / create profile:** `browser_list` -> `browser_get` (or `browser_create` / `browser_update`).
2. **Launch:** `browser_launch` (check `browser_status` if driver is missing).
3. **Operate:** `browser_tabs` -> `browser_navigate` -> `browser_interact` (`click`, `type`, `scroll`, `press_key`) -> `browser_evaluate` -> `browser_screenshot`.
4. **Session checks & cookies:** `browser_check_live`, `browser_cookies` (`export` | `import`), `browser_clear_storage`.
5. **Multi-window control:** `browser_focus`, `browser_tile`, `browser_sync` (`status` | `start` | `stop`).
6. **Clean up:** `browser_stop` (use `browser_delete` / `browser_restore` carefully; confirm destructive deletes).

## Isolation & Safety Rules

- **Strict isolation (`Invariant M2`):** Never share user-data directories, debugging ports, or proxy overrides across unrelated profiles.
- **No cookie/token leaks:** Do not paste exported cookie files or proxy credentials into chat responses, git commits, or public logs.
- **Prefer MCP over shell scraping** when an agent already has `opn mcp` connected — MCP routes directly through the authenticated local gateway.
- **Do not bypass bot checks or CAPTCHAs.** `opn browser verify` is for inspecting and testing your own stealth presentation, not solving third-party anti-bot gates.
