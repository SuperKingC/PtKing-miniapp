import type { TestDefinition } from './testEngine'

export function pickNextTest(current: TestDefinition, catalog: TestDefinition[], completed: string[]) {
  const excluded = new Set([current.id, ...completed])
  const eligible = catalog.filter(test => !excluded.has(test.id))
  if (Array.isArray(current.followUps)) {
    for (const entry of current.followUps) {
      const test = eligible.find(candidate => candidate.id === entry?.id)
      if (test && typeof entry.reason === 'string' && entry.reason.trim()) {
        return { id: test.id, title: test.title, reason: entry.reason }
      }
    }
  }
  const next = eligible.find(test => test.category === current.category)
  return next ? { id: next.id, title: next.title, reason: '' } : null
}
