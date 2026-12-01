import type { TestDefinition, TestReport } from './testEngine'

export function resolveAnsweredReport(def: TestDefinition, answers: number[], parentId: string): TestReport {
  const base = def.reports[parentId]
  const variants = def.reportStyles?.[parentId]
  if (!variants) return base
  const votes = [0, 0]
  answers.forEach((answer, index) => {
    const vote = def.questions[index].options[answer]?.styleVote
    if (vote === 0 || vote === 1) votes[vote]++
  })
  if (votes[0] === votes[1]) return base
  const side = votes[0] > votes[1] ? 0 : 1
  const style = variants[side]
  if (!style?.title || !style.summary || !style.quote || !style.action) return base
  return {
    ...base, id: `${parentId}:${side}`, title: style.title, tagline: base.title,
    quote: style.quote, summary: style.summary,
    detail: [`在 ${votes[0] + votes[1]} 个风格场景中，你有 ${votes[side]} 次选择了这一类反应。`, ...base.detail],
    actions: [style.action, ...(base.actions ?? [])],
  }
}
