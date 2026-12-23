---
name: operon-coding-conventions
description: >-
  Apply cross-repository engineering conventions for operon-system (precedence
  rules, fail-fast invariants, pnpm SSOT, Conventional Commits, continuous main
  push, release gates, secret hygiene). Use when contributing across operon,
  console, operon-store, or storage repositories.
license: MIT
metadata:
  category: engineering-standards
  repos: operon, console, operon-store, storage
  applies-to: cross-repo
---

# Operon Coding Conventions

Standing rules for writing, committing, and shipping code across the `operon-system` ecosystem.

## When to Use / Not Use

- **Use** before editing files, installing dependencies, committing, or reviewing pull requests in `operon`, `console`, `operon-store`, or `storage`.
- **Pair with** `operon-code-style` for language/formatter specifics and `operon-solid-architecture` for boundary and SOLID decisions.
- **Do not** override stricter invariants defined inside a target repository's `CONSTRAINTS.md` or `AGENTS.md`.

## 1. Instruction Precedence

When rules conflict, resolve in this exact order:

1. `CONSTRAINTS.md` (system invariants — never weaken or bypass assertions)
2. Database DDL / SQL migrations and schemas
3. `docs/specs/` (design specs)
4. Target repository `AGENTS.md` (and nested app `AGENTS.md`)
5. `GLOSSARY.json` (canonical terminology reference)
6. General conventions in this skill

## 2. Non-Negotiable Core Rules

- **Fail-fast, zero shims (`Invariant S2`):** Do not add compatibility wrappers, fallback chains, or speculative defaults to hide schema drift, missing env vars, or API mismatches. Fail with an explicit, actionable error.
- **Local-only core boundary (`Invariant M1`):** Never introduce remote auth, Supabase, Postgres RLS, cloud sync, crash trackers, or outbound startup calls into `operon` core runtime (`crates/cli`, `crates/browser`, local `gateway`, `secret`, `workspace`). Cloud/web backends live only in `operon-store`, `storage`, `console/apps/quiz`, and `console/apps/landing`.
- **Anti-hallucination:** Verify CLI flags, DB columns, HTTP routes, and package APIs against source files (`cli.rs`, `registry.rs`, migrations, `node_modules/@medusajs/*/AGENTS.md`) before referencing them.
- **Minimal diff:** Change only what the task requires. Preserve unrelated comments and docstrings.

## 3. Package Manager & Dependencies

- **`pnpm` is the sole package manager** across Node/TS repos (`console`, `operon-store`, `storage`, `skills`). Never run `npm install` or `yarn`, and never commit a second lockfile.
- **Workspace catalog (`console`):** External dependencies in `console` workspace `package.json` files MUST use `"catalog:"` (versions live in `pnpm-workspace.yaml`).
- **App-scoped installs (`operon-store`):** Install packages inside the target app (e.g. `pnpm --filter @dtc/backend add <pkg>`), not at the Turborepo root.
- **Never hand-edit lockfiles** or build output directories (`target/`, `dist/`, `.next/`, `.medusa/`, `.turbo/`).

## 4. Secret & Data Hygiene

- Never commit, print, echo, or copy values from `.env`, `.env.local`, or credential files. Edit `.env.example` / `.env.template` when documenting new variables.
- Never store plaintext passwords, proxy credentials, or OTP seeds on disk or in Git.
- Never run destructive database commands (drops, resets) against user databases without explicit confirmation.
- In `operon-store`, avoid emojis in code, comments, and commit messages.

## 5. Git, Commits & Release Gate

- **Conventional Commits:** `feat(scope): ...`, `fix(scope): ...`, `refactor(scope): ...`, `docs(scope): ...`, `chore(scope): ...`. Use canonical terms from `GLOSSARY.json`.
- **Submodule ordering:** Under the umbrella `operon` workspace, commit and push `console/` first, then bump and push the `console` gitlink in `operon/`.
- **Continuous `main` flow:** After passing local checks, commit with git hooks enabled (`git commit`) and push directly to `origin/main` (do not leave unpushed local commits). Use `--no-verify` only for broken environment hooks and explain why. Report exact permission blocks (`HTTP 403` / branch protection).
- **Release & deploy gate:** Never create or push release tags (`v*`, `cli-v*`, `console-v*`), publish GitHub releases, run `scripts/releases.mjs ... --push`, or trigger manual deployments unless the user explicitly asks to release in the latest prompt.

## Reference

Read [`references/repo-matrix.md`](./references/repo-matrix.md) when you need exact toolchain versions, package manager pins, or pre-push verification commands for a specific `operon-system` repository.
