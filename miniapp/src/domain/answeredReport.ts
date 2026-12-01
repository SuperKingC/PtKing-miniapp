import type { TestDefinition, TestReport, TestResult } from './testEngine'

export function resolveAnsweredReport(def: TestDefinition, answers: number[], parentId: string, parentVotes?: TestResult['archetypeVotes']): TestReport {
  const picks = def.questions.map((question, index) => ({ question, option: question.options[answers[index]] }))
  let examples = [picks[0], picks[picks.length - 1]]
  if (def.scoring.type === 'band') {
    const ordered = [...picks].sort((first, second) => (first.option.weight ?? 0) - (second.option.weight ?? 0))
    examples = [ordered[0], ordered[ordered.length - 1]]
  } else if (def.scoring.type === 'archetype') {
    const match = picks.find(pick => pick.option.reportId === parentId) ?? picks[0]
    examples = [match, picks.find(pick => pick.option.reportId !== parentId) ?? [...picks].reverse().find(pick => pick !== match) ?? match]
  }
  const base = { ...def.reports[parentId], answerExamples: [...new Set(examples)].map(({ question, option }) => ({ prompt: question.text, answer: option.text })) }
  const variants = def.reportStyles?.[parentId]
  const highest = Math.max(...(parentVotes ?? []).map(vote => vote.count))
  const tied = parentVotes?.filter(vote => vote.count === highest) ?? []
  const tieNote = tied.length > 1 ? `${tied.map(vote => def.reports[vote.reportId].title).join('、')}各获 ${highest} 票，并列第一。下面以其中一种主型为例解读，并非唯一结论。` : ''
  const tieQuote = `${tied.length} 种主型并列，这次不必给自己定型。`
  if (!variants) return tieNote ? { ...base, quote: tieQuote, summary: `${tieNote}${base.summary}` } : base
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
    quote: tieNote ? tieQuote : style.quote,
    summary: tieNote ? `${tieNote}${style.summary}` : style.summary,
    styleNote: `${strength}（${votes[side]}/${total}）。例如「${scene.text}」你选了「${scene.options[answers[sceneIndex]].text}」。`,
    shareQuestion: def.styleShareQuestion,
    actions: [style.action, ...(base.actions ?? [])],
  }
}
