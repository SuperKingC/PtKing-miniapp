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
  const total = votes[0] + votes[1]
  const strength = votes[side] === total ? '这些场景里，你全部选择了这种反应' :
    votes[side] - votes[1 - side] === 1 ? '两种反应你都有，这次只是略偏这一边' : '多数场景里，你更倾向这种反应'
  const sceneIndex = answers.findIndex((answer, index) => def.questions[index].options[answer]?.styleVote === side)
  const scene = def.questions[sceneIndex]
  return {
    ...base, id: `${parentId}:${side}`, title: style.title, tagline: base.title,
    quote: style.quote, summary: style.summary,
    styleNote: `${strength}（${votes[side]}/${total}）。例如「${scene.text}」你选了「${scene.options[answers[sceneIndex]].text}」。`,
    shareQuestion: def.styleShareQuestion,
    actions: [style.action, ...(base.actions ?? [])],
  }
}
