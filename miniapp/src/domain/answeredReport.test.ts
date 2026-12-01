import { describe, expect, it } from 'vitest'
import { scoreTest } from './testEngine'
import { resolveAnsweredReport } from './answeredReport'
import { SOFT_HEART_TEST } from './tests/softHeartTest'
import { UNHINGED_TEST } from './tests/unhingedTest'

describe.each([SOFT_HEART_TEST, UNHINGED_TEST])('$id report styles', def => {
  it('reaches both distinct reports for every parent with five independently answered scenes', () => {
    const names = new Set<string>()
    const summaries = new Set<string>()
    for (const base of Object.values(def.reports)) {
      for (const style of [0, 1]) {
        const answers = def.questions.map(question => {
          const marked = question.options.findIndex(option => option.styleVote === style)
          if (marked >= 0) return marked
          if (def.scoring.type === 'archetype') return question.options.findIndex(option => option.reportId === base.id)
          if (def.scoring.type !== 'band') throw new Error('unexpected scoring')
          return [0, 2, 3][def.scoring.bands.findIndex(band => band.reportId === base.id)]
        })
        expect(def.questions.filter(question => question.options[0].styleVote !== undefined)).toHaveLength(5)
        const result = scoreTest(def, answers)
        expect(result.reportId).toBe(base.id)
        const report = resolveAnsweredReport(def, answers, result.reportId)
        expect(resolveAnsweredReport(def, answers, result.reportId)).toEqual(report)
        names.add(report.title)
        summaries.add(report.summary)
      }
    }
    expect(names.size).toBe(def === SOFT_HEART_TEST ? 8 : 6)
    expect(summaries.size).toBe(names.size)
  })
})
