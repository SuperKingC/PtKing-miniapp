import type { TestDefinition } from '../testEngine'

export function balanceRolePositions(def: TestDefinition): TestDefinition {
  if (def.scoring.type !== 'archetype') return def
  const roles = def.scoring.reports
  const size = roles.length
  const complete = def.questions.every(({ options }) =>
    options.length === size && roles.every(role => options.some(option => option.reportId === role)))
  if (!complete) return def
  const balanced = roles.every(role => {
    const counts = roles.map((_, index) => def.questions.filter(({ options }) => options[index].reportId === role).length)
    return Math.max(...counts) - Math.min(...counts) <= 1
  })
  if (balanced) return def
  return { ...def, questions: def.questions.map((question, index) => {
    const block = Math.floor(index / size)
    const shift = ((block % 2 ? size - index % size : index % size) + block) % size
    const ordered = roles.map(role => question.options.find(option => option.reportId === role)!)
    return { ...question, options: [...ordered.slice(shift), ...ordered.slice(0, shift)] }
  }) }
}
