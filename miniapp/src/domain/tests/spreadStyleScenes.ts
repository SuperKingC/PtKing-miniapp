import type { TestQuestion } from '../testEngine'

export function spreadStyleScenes(questions: TestQuestion[]): TestQuestion[] {
  const scenes = questions.filter(question => question.options[0].styleVote !== undefined)
  const rest = questions.filter(question => question.options[0].styleVote === undefined)
  return [...scenes.flatMap((scene, index) => [scene, ...rest.slice(index * 3, index * 3 + 3)]), ...rest.slice(scenes.length * 3)]
}
