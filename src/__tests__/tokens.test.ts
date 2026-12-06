// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

import { generate, SOURCE, TARGET } from '../../scripts/tokens.mjs'

describe('tokens.css', () => {
  it('matches a fresh generation from tokens.json (run npm run tokens)', () => {
    expect(readFileSync(TARGET, 'utf8')).toBe(generate(JSON.parse(readFileSync(SOURCE, 'utf8'))))
  })
})
