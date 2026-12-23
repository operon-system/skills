import { execFileSync } from 'node:child_process'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import process from 'node:process'

const tempDir = await mkdtemp(join(tmpdir(), 'operon-skills-pack-'))

try {
  execFileSync('pnpm', ['pack', '--pack-destination', tempDir], {
    cwd: process.cwd(),
    stdio: 'pipe',
  })

  const [tarball] = (await readdir(tempDir)).filter(f => f.endsWith('.tgz'))
  if (!tarball)
    throw new Error('pnpm pack did not produce a .tgz archive')

  const tarList = execFileSync('tar', ['-tzf', join(tempDir, tarball)], {
    encoding: 'utf8',
  })
  const packedFiles = new Set(tarList.trim().split('\n').filter(Boolean))

  if (!packedFiles.has('package/plugin.json'))
    throw new Error('Archive missing package/plugin.json')

  const skillDirs = (await readdir('skills', { withFileTypes: true }))
    .filter(e => e.isDirectory())
    .map(e => e.name)
    .sort()

  for (const skill of skillDirs) {
    const required = [
      `package/skills/${skill}/SKILL.md`,
      `package/skills/${skill}/agents/openai.yaml`,
    ]
    for (const req of required) {
      if (!packedFiles.has(req))
        throw new Error(`Archive missing ${req}`)
    }
  }

  console.log(`OK: ${tarball} packs plugin.json and all ${skillDirs.length} skills cleanly.`)
}
finally {
  await rm(tempDir, { recursive: true, force: true })
}
