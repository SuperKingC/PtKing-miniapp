import { expect, it } from 'vitest'
import { listTestDefinitions } from '../services/testRegistry'
import { scoreTest } from './testEngine'
import { resolveAnsweredReport } from './answeredReport'

const definitions = listTestDefinitions()
it.each(definitions.map(def => [def.id, def] as const))('%s gives private evidence from the actual answers', (_, def) => {
  const answers = def.questions.map((question, index) => index % question.options.length)
  const result = scoreTest(def, answers)
  const report = resolveAnsweredReport(def, answers, result.reportId, result.archetypeVotes)
  expect(report.answerExamples).toHaveLength(2)
  for (const item of report.answerExamples!) {
    expect(def.questions.some((question, index) => question.text === item.prompt && question.options[answers[index]].text === item.answer)).toBe(true)
  }
})

it('role scenarios and spoken-response scenarios have their own answers', () => {
  for (const def of definitions.filter(def => def.scoring.type === 'archetype' || def.id === 'sarcastic-test')) {
    const sets = def.questions.map(question => question.options.map(option => option.text).sort().join('|'))
    expect(new Set(sets).size, def.id).toBe(sets.length)
  }
})
