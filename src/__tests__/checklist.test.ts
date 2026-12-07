import { describe, expect, it } from 'vitest'

import { scoreChecklist, type Answer } from '@/lib/checklist'

// Good answers as in the design: mostly yes, some inverted (no is the safe answer).
const GOOD: ('yes' | 'no')[] = ['yes', 'yes', 'no', 'yes', 'yes', 'no', 'yes', 'yes', 'no', 'yes']
const allGood = (): Answer[] => [...GOOD]

describe('scoreChecklist', () => {
  it('is neutral with nothing answered', () => {
    expect(scoreChecklist(GOOD, [])).toEqual({ answered: 0, flagged: [], tone: 'neutral', suggest: 'quick' })
  })

  it('gives success with 0 flags', () => {
    expect(scoreChecklist(GOOD, allGood())).toEqual({ answered: 10, flagged: [], tone: 'success', suggest: 'quick' })
  })

  it('treats inverted good answers correctly', () => {
    const a = allGood()
    a[2] = 'yes' // power of attorney: yes is the risky answer
    expect(scoreChecklist(GOOD, a)).toMatchObject({ flagged: [2], tone: 'warning', suggest: 'quick' })
    a[2] = 'no'
    expect(scoreChecklist(GOOD, a).flagged).toEqual([])
  })

  it('flags "unknown" whatever the good answer', () => {
    const a = allGood()
    a[0] = 'unknown'
    a[5] = 'unknown'
    expect(scoreChecklist(GOOD, a)).toMatchObject({ flagged: [0, 5], tone: 'warning' })
  })

  it('warns at 3 flags and suggests the full report', () => {
    const a = allGood()
    a[0] = 'no'
    a[2] = 'yes'
    a[4] = 'unknown'
    expect(scoreChecklist(GOOD, a)).toMatchObject({ flagged: [0, 2, 4], tone: 'warning', suggest: 'full' })
  })

  it('is danger at 4 flags', () => {
    const a = allGood()
    for (const i of [0, 1, 2, 3]) a[i] = 'unknown'
    expect(scoreChecklist(GOOD, a)).toMatchObject({ tone: 'danger', suggest: 'full' })
  })

  it('does not flag unanswered questions', () => {
    expect(scoreChecklist(GOOD, ['no', null, undefined])).toEqual({ answered: 1, flagged: [0], tone: 'warning', suggest: 'quick' })
  })
})
