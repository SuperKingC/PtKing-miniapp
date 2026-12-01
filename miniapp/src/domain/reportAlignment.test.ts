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
  for (const position of [0, 1, 2, 3]) {
    expect(definition.questions.filter(question => question.options[position].weight === 3)).toHaveLength(10)
  }
})
it('selects factor evidence only from questions contributing to the winning factor', () => {
  for (const definition of catalog) {
    if (definition.scoring.type !== 'factor') continue
    for (const factor of definition.scoring.factors) {
      const answers = definition.questions.map(question => {
        const weights = question.options.map(option => option.factorWeights?.[factor.id] ?? -1)
        return weights.indexOf(Math.max(...weights))
      })
      const result = scoreTest(definition, answers)
      expect(result.reportId).toBe(definition.scoring.reportByFactor[factor.id])
      const examples = resolveAnsweredReport(definition, answers, result.reportId).answerExamples!
      expect(examples).toHaveLength(2)
      for (const example of examples) {
        const index = definition.questions.findIndex(question => question.text === example.prompt)
        expect(definition.questions[index].options[answers[index]].factorWeights).toHaveProperty(factor.id)
      }
    }
  }
})
it('illustrates two distinct dimensions on the scored side for each type', () => {
  for (const definition of catalog) {
    const scoring = definition.scoring
    if (scoring.type !== 'dimension') continue
    for (const type of Object.keys(definition.reports)) {
      const answers = definition.questions.map(question => {
        const index = scoring.dims.findIndex(dim => dim.id === question.dim)
        return question.options.findIndex((option, position) => scoring.dims[index].letters[option.side ?? position] === type[index])
      })
      answers[0] = 1 - answers[0]
      expect(scoreTest(definition, answers).reportId).toBe(type)
      const examples = resolveAnsweredReport(definition, answers, type).answerExamples!
      const axes = examples.map(example => {
        const question = definition.questions.find(item => item.text === example.prompt)!
        const index = scoring.dims.findIndex(dim => dim.id === question.dim)
        const position = question.options.findIndex(option => option.text === example.answer)
        expect(scoring.dims[index].letters[question.options[position].side ?? position]).toBe(type[index])
        return question.dim
      })
      expect(new Set(axes).size).toBe(2)
    }
  }
})
