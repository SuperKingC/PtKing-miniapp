import { expect, it } from 'vitest'
import { listTestDefinitions } from '../services/testRegistry'
import { scoreTest } from '../domain/testEngine'
import { resolveAnsweredReport } from '../domain/answeredReport'

it.each(listTestDefinitions().filter(def => def.scoring.type === 'archetype').map(def => [def.id, def] as const))(
  '%s balances each role across positions and keeps votes attached to choices',
  (_, def) => {
    if (def.scoring.type !== 'archetype') throw new Error('expected role voting')
    const reversed = { ...def, questions: def.questions.map(question => ({ ...question, options: [...question.options].reverse() })) }
    for (const role of def.scoring.reports) {
      const counts = def.questions[0].options.map((_, position) => def.questions.filter(question => question.options[position].reportId === role).length)
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(1)
      const answers = def.questions.map(question => Math.max(0, question.options.findIndex(option => option.reportId === role)))
      const moved = def.questions.map((question, index) => reversed.questions[index].options.findIndex(option => option.text === question.options[answers[index]].text))
      expect(scoreTest(reversed, moved)).toEqual(scoreTest(def, answers))
    }
    const answers = def.questions.map(() => 0)
    const result = scoreTest(def, answers)
    const votes = result.archetypeVotes!
    if (votes.filter(vote => vote.count === Math.max(...votes.map(item => item.count))).length > 1) {
      expect(resolveAnsweredReport(def, answers, result.reportId, votes).summary).toContain('并列')
    }
  },
)
