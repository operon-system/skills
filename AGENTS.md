# AGENTS.md

Rules for maintaining **`operon-system/skills`**.

## Authoring Standards

- Follow the open Agent Skills specification ([agentskills.io](https://agentskills.io/specification)) and OpenAI Codex metadata format (`agents/openai.yaml`).
- Every skill lives at `skills/<name>/` and MUST include `SKILL.md` and `agents/openai.yaml`.
- Use the `operon-` prefix for engineering standards and stack skills so they never collide with generic skills when installed globally. Product playbooks use canonical names (`operon`, `operon-browser`).
- Keep `SKILL.md` concise (`<= 500` lines; target `100–240` lines). Move detailed checklists, language-specific rules, and templates into `references/*.md` and tell agents *when* to read them.
- Write `description` in third person explaining *what* the skill does and *when* to use it (`<= 320` chars target, hard limit `1,024`).
- Never invent CLI flags, MCP tools, package versions, or endpoints. Verify every claim against the target repository (`operon`, `console`, `operon-store`, `storage`).
- Preserve the strict local-only runtime invariant (`Invariant M1` in `operon/CONSTRAINTS.md`): Supabase and Cloudflare skills apply strictly to non-core web/commerce/storage apps, never to `operon` core runtime.
- `skills/<name>/SKILL.md` frontmatter is the single source of truth; never hand-edit the generated block between `<!-- skills:start -->` and `<!-- skills:end -->` in `README.md`.

## Tooling, Git & Release

- Use **`pnpm`** strictly (`pnpm install`, `pnpm gen`, `pnpm check`). Never introduce `npm` or `yarn` lockfiles.
- Verify before committing: `pnpm gen && pnpm check`.
- Follow [Conventional Commits](https://www.conventionalcommits.org/).
- Commit and push directly to `origin/main` after checks pass; do not leave local-only commits.
- **Release gate:** Never create or push release tags (`v*`) or publish packages/releases unless the user explicitly requests a release.
