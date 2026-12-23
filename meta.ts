export interface CategoryMeta {
  id: 'engineering-standards' | 'stack-runtimes' | 'product-playbooks'
  title: string
  summary: string
}

/**
 * Single source of truth for category ordering and display labels.
 * Individual skill names, descriptions, and metadata live strictly inside
 * each `skills/<name>/SKILL.md` frontmatter.
 */
export const categories: readonly CategoryMeta[] = [
  {
    id: 'engineering-standards',
    title: 'Engineering Standards',
    summary: 'Cross-repository conventions, tool-enforced code style, and SOLID architecture rules.',
  },
  {
    id: 'stack-runtimes',
    title: 'Core Stack & Runtimes',
    summary: 'Framework and runtime playbooks pinned to operon-system versions and invariants.',
  },
  {
    id: 'product-playbooks',
    title: 'Product Playbooks',
    summary: 'First-party operational guides for the Operon CLI, local gateway, MCP tools, and anti-detect browser.',
  },
] as const

export type CategoryId = CategoryMeta['id']
