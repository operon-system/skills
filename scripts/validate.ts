import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import process from 'node:process'
import { parse as parseYaml } from 'yaml'
import { categories } from '../meta.js'

const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
const RESERVED_PREFIXES = ['claude-', 'anthropic-']
const MAX_NAME_LEN = 64
const MAX_DESC_LEN = 1024
const WARN_DESC_LEN = 320
const MAX_BODY_LINES = 500
const WARN_BUDGET_CHARS = 6000

const validCategories = new Set<string>(categories.map(c => c.id))
const errors: string[] = []
const warnings: string[] = []

function fail(skill: string, message: string): void {
  errors.push(`[${skill}] ${message}`)
}

function warn(skill: string, message: string): void {
  warnings.push(`[${skill}] ${message}`)
}

const entries = (await readdir('skills', { withFileTypes: true }))
  .filter(e => e.isDirectory())
  .map(e => e.name)
  .sort()

if (!entries.length) {
  errors.push('No skill directories found under skills/')
}

let startupBudgetChars = 0

for (const dirName of entries) {
  const skillDir = join('skills', dirName)
  const skillFile = join(skillDir, 'SKILL.md')
  if (!existsSync(skillFile)) {
    fail(dirName, 'Missing SKILL.md')
    continue
  }

  const raw = (await readFile(skillFile, 'utf8')).replace(/\r\n/g, '\n')
  const fmMatch = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(raw)
  if (!fmMatch) {
    fail(dirName, 'Missing or malformed YAML frontmatter')
    continue
  }

  const fm = parseYaml(fmMatch[1]) as {
    name?: string
    description?: string
    license?: string
    metadata?: { category?: string, repos?: string, 'applies-to'?: string }
  } | null

  const body = fmMatch[2]
  const name = fm?.name?.trim() ?? ''
  const description = fm?.description?.replace(/\s+/g, ' ').trim() ?? ''

  // agentskills.io name rules
  if (!name) {
    fail(dirName, 'Frontmatter missing required `name`')
  }
  else {
    if (name !== dirName)
      fail(dirName, `Frontmatter name '${name}' must match directory '${dirName}'`)
    if (name.length > MAX_NAME_LEN)
      fail(dirName, `Name length ${name.length} exceeds ${MAX_NAME_LEN}`)
    if (!NAME_RE.test(name))
      fail(dirName, `Name '${name}' must match ${NAME_RE}`)
    if (RESERVED_PREFIXES.some(p => name.startsWith(p)))
      fail(dirName, `Name '${name}' uses a reserved prefix`)
  }

  // agentskills.io description rules
  if (!description) {
    fail(dirName, 'Frontmatter missing required `description`')
  }
  else {
    if (description.length > MAX_DESC_LEN)
      fail(dirName, `Description length ${description.length} exceeds ${MAX_DESC_LEN}`)
    else if (description.length > WARN_DESC_LEN)
      warn(dirName, `Description length ${description.length} exceeds recommended ${WARN_DESC_LEN}`)
  }

  startupBudgetChars += name.length + description.length

  // Category validation
  const category = fm?.metadata?.category
  if (!category || !validCategories.has(category))
    fail(dirName, `Invalid metadata.category '${category ?? ''}'`)

  // Progressive disclosure line budget
  const lineCount = body.split('\n').length
  if (lineCount > MAX_BODY_LINES)
    fail(dirName, `SKILL.md body has ${lineCount} lines (max ${MAX_BODY_LINES})`)

  // Relative markdown links inside SKILL.md must exist
  for (const linkMatch of body.matchAll(/\]\((\.\/[^)#]+)\)/g)) {
    const relTarget = linkMatch[1]
    if (!existsSync(resolve(skillDir, relTarget)))
      fail(dirName, `Broken relative link in SKILL.md: ${relTarget}`)
  }

  // OpenAI Codex descriptor validation
  const openaiPath = join(skillDir, 'agents', 'openai.yaml')
  if (!existsSync(openaiPath)) {
    fail(dirName, 'Missing agents/openai.yaml')
  }
  else {
    const oy = parseYaml(await readFile(openaiPath, 'utf8')) as {
      interface?: { display_name?: string, short_description?: string }
    } | null
    if (!oy?.interface?.display_name || !oy?.interface?.short_description)
      fail(dirName, 'agents/openai.yaml must define interface.display_name and interface.short_description')
  }
}

// Validate plugin.json
if (!existsSync('plugin.json')) {
  errors.push('[root] Missing plugin.json')
}
else {
  const plugin = JSON.parse(await readFile('plugin.json', 'utf8')) as Record<string, unknown>
  for (const key of ['name', 'version', 'description', 'license']) {
    if (typeof plugin[key] !== 'string' || !(plugin[key] as string).trim())
      errors.push(`[plugin.json] Missing required string field '${key}'`)
  }
}

if (startupBudgetChars > WARN_BUDGET_CHARS) {
  warn('budget', `Total name+description metadata is ${startupBudgetChars} chars (recommended <= ${WARN_BUDGET_CHARS} under Codex ~8,000 budget)`)
}

console.log(`Validated ${entries.length} skills. Startup metadata budget: ${startupBudgetChars} chars (~8,000 Codex ceiling).`)

for (const w of warnings)
  console.warn(`WARN: ${w}`)

if (errors.length) {
  for (const e of errors)
    console.error(`ERROR: ${e}`)
  process.exit(1)
}
