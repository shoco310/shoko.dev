import { describe, expect, it } from 'vitest'
import { foldCorrections, type PolicyChange } from '../src/shared/changes'

const entry = (change: Partial<PolicyChange> & { id: string; date: string }, slugs = ['civic']) => ({
  slugs,
  change: { summary: 's', ...change } as PolicyChange,
})

describe('foldCorrections', () => {
  const original = entry({ id: 'orig', date: '2026-11-27', summary: 'A', reason: '明性', commits: ['78a51e5'] })
  const fix = entry({ id: 'fix', date: '2026-12-17', summary: 'A', reason: '透明性', corrects: 'orig' })
  const other = entry({ id: 'other', date: '2026-12-01', summary: 'B' })

  it('shows the correction inside the original, keeping its date and place', () => {
    const out = foldCorrections([fix, other, original])
    expect(out.map(e => e.change.id)).toEqual(['other', 'orig'])
    const o = out[1].change
    expect(o.date).toBe('2026-11-27')
    expect(o.reason).toBe('透明性')
    expect(o.corrects).toBeUndefined()
    expect(o.commits).toEqual(['78a51e5'])
    expect(o.corrections).toEqual([
      { date: '2026-12-17', fields: ['変えた理由'], before: { summary: 'A', reason: '明性', evidence: undefined, commits: ['78a51e5'], scope: ['civic'] } },
    ])
  })

  it('follows a chain of corrections to the first record', () => {
    const fix2 = entry({ id: 'fix2', date: '2026-12-20', summary: 'A2', reason: '透明性', corrects: 'fix' })
    const out = foldCorrections([fix2, fix, original])
    expect(out).toHaveLength(1)
    expect(out[0].change.summary).toBe('A2')
    expect(out[0].change.corrections?.map(c => c.fields)).toEqual([['変えた理由'], ['変更内容']])
  })

  it('keeps a correction separate when its original is not listed', () => {
    const out = foldCorrections([fix, other])
    expect(out.map(e => e.change.id)).toEqual(['fix', 'other'])
    expect(out[0].change.corrects).toBe('orig')
  })
})
