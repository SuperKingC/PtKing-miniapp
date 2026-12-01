import { expect, it } from 'vitest'
import { listTestDefinitions } from '../services/testRegistry'
import { pickNextTest } from './nextTest'

const catalog = listTestDefinitions()
const soft = catalog.find(test => test.id === 'soft-heart')!
it('offers an editorial follow-up with a reason, then skips completed targets', () => {
  const first = pickNextTest(soft, catalog, [])
  expect(first?.id).toBe('love-talk')
  expect(first?.reason).toContain('递台阶')
  expect(pickNextTest(soft, catalog, ['love-talk'])?.id).toBe('attachment-style')
})
it('ignores missing targets and hides the link if no eligible test remains', () => {
  expect(pickNextTest(soft, catalog.filter(test => test.id !== 'love-talk'), [])?.id).toBe('attachment-style')
  expect(pickNextTest(soft, catalog, catalog.map(test => test.id))).toBeNull()
  expect(pickNextTest(soft, [soft], [])).toBeNull()
})
