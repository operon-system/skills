# Capabilities & Desktop Lifecycle Reference

## Current `capabilities/default.json` Baseline

Window `"main"` currently grants only explicit permissions:

- **Core window/webview:** `core:default`, `allow-minimize`, `allow-maximize`, `allow-unmaximize`, `allow-toggle-maximize`, `allow-close`, `allow-start-dragging`, `allow-is-maximized`, `allow-show`, `allow-set-focus`, `core:webview:allow-set-webview-zoom`.
- **Plugins:** `opener:default`, `window-state:default`, `notification:default`, `dialog:default`, `updater:default`, `process:default`.

When adding a new permission:

1. Prefer the narrowest `allow-*` rule over plugin-wide wildcards.
2. Bind it to the smallest `windows` list needed (usually `["main"]`).
3. Confirm it does not expose arbitrary shell execution or unrestricted filesystem read/write.

## Gateway Shutdown & Tray Rules

- **Tray close / Quit:** Hide or exit only the Tauri shell process. Do **not** terminate a standalone `operon gateway` started via CLI or daemon mode.
- **Embedded gateway (if started by desktop):** Mark ownership explicitly so exit logic touches *only* the child PID spawned by this desktop session, after checking process identity (`Invariant P3`).
- **Single instance:** `tauri-plugin-single-instance` should restore/focus the existing main window instead of opening duplicate desktop shells.

## Log Path Resolution

Keep `get_desktop_log_path()` consistent with `operon` CLI:

1. `DATA_DIR` (if non-empty)
2. `OPERON_HOME` (if non-empty)
3. `~/.operon` (`USERPROFILE` on Windows, `HOME` on Unix)
4. Append `logs/desktop.log`
