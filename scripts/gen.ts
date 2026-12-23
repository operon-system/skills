import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import process from 'node:process'
import { parse as parseYaml } from 'yaml'
import { categories } from '../meta.js'

const check = process.argv.includes('--check')
const START = '<!-- skills:start -->'
const END = '<!-- skills:end -->'

interface SkillMeta {
  name: string
  description: string
  metadata: {
    category: string
    repos?: string
    'applies-to'?: string
  }
}

function escapeCell(text: string): string {
  return text.replaceAll('|', '\\|').replaceAll(/\s+/g, ' ').trim()
}

function oneSentence(text: string): string {
  const flat = text.replaceAll(/\s+/g, ' ').trim()
  const idx = flat.indexOf('. ')
  return idx > 0 ? flat.slice(0, idx + 1) : flat
}

async function loadSkills(): Promise<SkillMeta[]> {
  const entries = await readdir('skills', { withFileTypes: true })
  const out: SkillMeta[] = []
  for (const entry of entries) {
    if (!entry.isDirectory())
      continue
    const raw = (await readFile(join('skills', entry.name, 'SKILL.md'), 'utf8')).replace(/\r\n/g, '\n')
    const match = /^---\n([\s\S]*?)\n---/.exec(raw)
    if (!match)
      throw new Error(`Missing YAML frontmatter in skills/${entry.name}/SKILL.md`)
    const fm = parseYaml(match[1]) as SkillMeta
    out.push(fm)
  }
  return out.sort((a, b) => a.name.localeCompare(b.name))
}

function renderCatalog(skills: SkillMeta[]): string {
  const sections: string[] = []
  for (const cat of categories) {
    const group = skills.filter(s => s.metadata?.category === cat.id)
    if (!group.length)
      continue
    const lines = [
      `### ${cat.title}`,
      '',
      cat.summary,
      '',
      '| Skill | Description | Target Repos | Scope |',
      '| --- | --- | --- | --- |',
      ...group.map(s =>
        `| [\`${s.name}\`](./skills/${s.name}/SKILL.md) | ${escapeCell(oneSentence(s.description))} | ${escapeCell(s.metadata.repos ?? '-')} | \`${escapeCell(s.metadata['applies-to'] ?? 'cross-repo')}\` |`,
      ),
    ]
    sections.push(lines.join('\n'))
  }
  return sections.join('\n\n')
}

const skills = await loadSkills()
const readme = await readFile('README.md', 'utf8')
const startIdx = readme.indexOf(START)
const endIdx = readme.indexOf(END)

if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx)
  throw new Error(`README.md must contain ${START} and ${END} markers`)

const generated = `${readme.slice(0, startIdx + START.length)}\n\n${renderCatalog(skills)}\n\n${readme.slice(endIdx)}`

if (check) {
  if (generated !== readme) {
    console.error('README.md catalog is out of sync. Run: pnpm gen')
    process.exit(1)
  }
  console.log(`OK: README.md catalog matches ${skills.length} skills.`)
}
else {
  await writeFile('README.md', generated, 'utf8')
  console.log(`Updated README.md with ${skills.length} skills across ${categories.length} categories.`)
}
