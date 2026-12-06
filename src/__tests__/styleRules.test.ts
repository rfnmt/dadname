// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, it } from 'vitest'

// Components may only use design-token utilities: no arbitrary values and no physical (left/right) utilities.
const DIRS = ['src/components', 'src/app/(frontend)']
const files = DIRS.flatMap((d) =>
  readdirSync(d, { recursive: true, encoding: 'utf8' })
    .filter((f) => f.endsWith('.tsx'))
    .map((f) => join(d, f)),
)

it.each(files)('%s uses only token utilities', (file) => {
  const src = readFileSync(file, 'utf8')
  expect(src).not.toMatch(/\b[\w:-]+-\[[^\]]*\]/)
  expect(src).not.toMatch(/(?<![\w-])-?(ml|mr|pl|pr|left|right|text-left|text-right|rounded-[lr]|border-[lr]|bg-linear-to-[lr])-[\w/]+/)
})
