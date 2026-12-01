import { describe, expect, it } from 'vitest'
import { buildRecordInsight, recordCategoryTone, shortenLabel } from './recordInsights'
import type { TestRecord } from '../services/testRecords'
const r = (score: number, signature?: string): TestRecord => ({ testId: 'x', finishedAt: String(score), contentSignature: signature, result: { reportId: 'a', dimensionScores: [], bandScore: score, factorScores: [] } })
describe('record insights', () => {
  it('describes style changes only for comparable snapshots', () => {
    const styled = (title: string): TestRecord => ({
      ...r(30, 'same'), reportSnapshot: { id: title, title, tagline: '主型', summary: '', detail: [], styleNote: '3/5' },
    })
    const records = [styled('过后惦记派'), styled('顺手帮你派')]
    expect(buildRecordInsight(records)?.message).toContain('主型没变')
    expect(buildRecordInsight(records)?.message).toContain('过后惦记派')
    expect(buildRecordInsight(records, false)?.message).not.toContain('主型没变')
  })
  it('summarizes neutral delta', () => expect(buildRecordInsight([r(12), r(10)])?.message).toBe('与上次相差 +2'))
  it('does not compare mismatched versions', () => expect(buildRecordInsight([r(12, 'new'), r(10, 'old')], false)?.delta).toBeNull())
  it('shortens long result labels and maps category tone', () => {
    expect(shortenLabel('建筑师型人格观察')).toBe('建筑师型人格…')
    expect(shortenLabel('ENFP')).toBe('ENFP')
    expect(shortenLabel('')).toBe('—')
    expect(recordCategoryTone('情感')).toBe('rose')
    expect(recordCategoryTone('未知')).toBe('violet')
  })
})
