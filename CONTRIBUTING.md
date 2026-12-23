# Contributing to `@operon-system/skills`

This repository is the first-party source of AI agent skills for the `operon-system` ecosystem.

## Adding or Updating a Skill

1. Create `skills/<skill-name>/SKILL.md` with valid frontmatter (`name`, `description`, `license`, `metadata.category`, `metadata.repos`, `metadata.applies-to`).
2. Add `skills/<skill-name>/agents/openai.yaml` for OpenAI Codex compatibility.
3. Put deep cheat sheets, examples, and checklists under `skills/<skill-name>/references/` so `SKILL.md` stays under 500 lines.
4. Keep every command, version, flag, and invariant verified against the actual target repository.
5. Regenerate the README catalog and run all checks:

```bash
pnpm gen
pnpm check
```

## Category IDs

Declared in [`meta.ts`](./meta.ts):

- `engineering-standards` — cross-repo conventions, code style, and SOLID architecture.
- `stack-runtimes` — framework and runtime playbooks pinned to `operon-system` versions.
- `product-playbooks` — operational guides for Operon CLI, local gateway, MCP, and browser runtime.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/), e.g. `feat(operon-rust): document Axum 0.8 error mapping` or `fix(validate): catch broken relative links`.
