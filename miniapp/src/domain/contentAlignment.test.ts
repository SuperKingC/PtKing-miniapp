import { expect, it } from 'vitest'
import { listTestDefinitions } from '../services/testRegistry'

const definitions = listTestDefinitions()

it('role scenarios and spoken-response scenarios have their own answers', () => {
  for (const def of definitions.filter(def => def.scoring.type === 'archetype' || def.id === 'sarcastic-test')) {
    const sets = def.questions.map(question => question.options.map(option => option.text).sort().join('|'))
    expect(new Set(sets).size, def.id).toBe(sets.length)
  }
})

it('keeps every question prompt unique after the budget trim', () => {
  for (const def of definitions) {
    const prompts = def.questions.map(question => question.text)
    expect(new Set(prompts).size, def.id).toBe(prompts.length)
    expect(def.questions.length, def.id).toBeGreaterThanOrEqual(12)
  }
})
