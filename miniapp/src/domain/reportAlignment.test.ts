import { expect, it } from 'vitest'
import { listTestDefinitions } from '../services/testRegistry'
import { resolveAnsweredReport } from './answeredReport'
import { scoreTest } from './testEngine'

const catalog = listTestDefinitions()

it('does not attribute answers to brain activity or promise a recovery period', () => {
  for (const definition of catalog) {
    for (const report of Object.values(definition.reports)) {
      expect(JSON.stringify(report), report.id).not.toMatch(/默认模式网络|镜像系统|多巴胺|杏仁核|九成藏在|两到三周|亚健康睡眠/)
    }
  }
})

it('balances direct and indirect replies at all four positions', () => {
  const definition = catalog.find(item => item.id === 'sarcastic-test')!
  const high = definition.questions.length / 2
  for (const position of [0, 1, 2, 3]) {
    expect(definition.questions.filter(question => question.options[position].weight === 3)).toHaveLength(high)
  }
})

it('never echoes the user choices in the report body', () => {
  for (const definition of catalog) {
    const answers = definition.questions.map((question, index) => index % question.options.length)
    const result = scoreTest(definition, answers)
    const report = resolveAnsweredReport(definition, answers, result.reportId, result.archetypeVotes)
    const text = JSON.stringify(report)
    for (const question of definition.questions) {
      expect(text, definition.id).not.toContain(question.text)
      for (const option of question.options) {
        if (option.text.length > 8) expect(text, definition.id).not.toContain(option.text)
      }
    }
  }
})
