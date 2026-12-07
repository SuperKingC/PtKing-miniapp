import { describe, expect, it } from 'vitest'
import { listTestDefinitions } from '../services/testRegistry'
import { scoreTest } from './testEngine'
import { resolveAnsweredReport } from './answeredReport'

const catalog = listTestDefinitions()
const softHeart = catalog.find(def => def.id === 'soft-heart')!
const unhinged = catalog.find(def => def.id === 'unhinged-test')!

describe.each([softHeart, unhinged])('$id report styles', def => {
  const scenePositions = def.questions.flatMap((question, index) =>
    (question.options[0].styleVote !== undefined ? [index] : []))

  it('keeps five style scenes spread through the paper', () => {
    expect(scenePositions).toHaveLength(5)
    expect(scenePositions[0]).toBe(0)
    for (let index = 1; index < scenePositions.length; index += 1) {
      expect(scenePositions[index] - scenePositions[index - 1]).toBeGreaterThanOrEqual(2)
    }
  })

  it('describes vote strength without quoting the chosen answer', () => {
    for (const count of [3, 4, 5]) {
      const answers = def.questions.map((question, index) => {
        const scene = scenePositions.indexOf(index)
        return scene < 0 ? 1 : question.options.findIndex(option => option.styleVote === (scene < count ? 0 : 1))
      })
      const report = resolveAnsweredReport(def, answers, scoreTest(def, answers).reportId)
      expect(report.styleNote).toContain(`${count}/5`)
      expect(report.styleNote).toMatch(/场景/)
      expect(report.shareQuestion).toBe(def.styleShareQuestion)
      const text = JSON.stringify(report)
      for (const question of def.questions) {
        expect(text, def.id).not.toContain(question.text)
        for (const option of question.options) {
          if (option.text.length > 8) expect(text, def.id).not.toContain(option.text)
        }
      }
    }
  })

  it('reaches both distinct reports for every parent', () => {
    const names = new Set<string>()
    for (const base of Object.values(def.reports)) {
      for (const style of [0, 1]) {
        const answers = def.questions.map((question) => {
          const marked = question.options.findIndex(option => option.styleVote === style)
          if (marked >= 0) return marked
          if (def.scoring.type === 'archetype') return question.options.findIndex(option => option.reportId === base.id)
          if (def.scoring.type !== 'band') throw new Error('unexpected scoring')
          return [0, 2, 3][def.scoring.bands.findIndex(band => band.reportId === base.id)]
        })
        const result = scoreTest(def, answers)
        expect(result.reportId).toBe(base.id)
        const report = resolveAnsweredReport(def, answers, result.reportId)
        expect(resolveAnsweredReport(def, answers, result.reportId)).toEqual(report)
        names.add(report.title)
      }
    }
    expect(names.size).toBe(def === softHeart ? 8 : 6)
  })
})

it('does not charge a different intensity for public and private versions of the same reaction', () => {
  for (const question of unhinged.questions.filter(question => question.options[0].styleVote !== undefined)) {
    for (const start of [0, 2]) {
      expect(question.options[start].weight).toBe(question.options[start + 1].weight)
      expect(question.options[start].styleVote).not.toBe(question.options[start + 1].styleVote)
    }
  }
})
