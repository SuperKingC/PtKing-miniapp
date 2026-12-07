import { expect, it } from 'vitest'
import { scoreTest } from '../testEngine'
import { resolveAnsweredReport } from '../answeredReport'
import { listTestDefinitions } from '../../services/testRegistry'

const def = listTestDefinitions().find(item => item.id === 'soft-heart')!

it('balances parent types at every position and explains a four-way tie', () => {
  expect(def.questions).toHaveLength(12)
  for (const position of [0, 1, 2, 3]) {
    const answers = def.questions.map(() => position)
    const result = scoreTest(def, answers)
    expect(result.archetypeVotes?.map(vote => vote.count)).toEqual([3, 3, 3, 3])
    expect(resolveAnsweredReport(def, answers, result.reportId, result.archetypeVotes).summary).toContain('并列')
    const marked = def.questions.map(question => question.options[position].styleVote).filter(vote => vote === 0)
    expect(marked.length).toBeGreaterThanOrEqual(2)
    expect(marked.length).toBeLessThanOrEqual(3)
  }
})

it('moving the same answer text leaves main type, style and report unchanged', () => {
  const reversed = { ...def, questions: def.questions.map(question => ({ ...question, options: [...question.options].reverse() })) }
  for (const parent of Object.keys(def.reports)) {
    const answers = def.questions.map(question => question.options.findIndex(option => option.reportId === parent))
    const moved = reversed.questions.map((question, index) => question.options.findIndex(option => option.text === def.questions[index].options[answers[index]].text))
    const result = scoreTest(def, answers)
    expect(result.reportId).toBe(parent)
    expect(scoreTest(reversed, moved)).toEqual(result)
    expect(resolveAnsweredReport(reversed, moved, parent)).toEqual(resolveAnsweredReport(def, answers, parent))
  }
})
