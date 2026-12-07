import type { TestDefinition, TestQuestion } from '../testEngine'

/**
 * 单次答题时长预算：每题选项都不同的测验（要逐题读四个不同选项）把题量压到 12，
 * 统一量表的测验保持原题量；风格场景题（styleVote）必定保留，其余按等距抽样。
 * 统一在注册表装载时执行，保证页面、导出题库、测试看到的是同一份「上架题量」。
 */
const QUESTION_BUDGETS: Record<string, number> = {
  'xp-test': 12,
  'love-persona': 12,
  'loser-talent': 12,
  'attachment-style': 12,
  'social-style': 12,
  gift: 12,
  'work-role': 12,
  'mind-age': 12,
  'love-brain': 12,
  'love-talk': 12,
  'breakup-style': 12,
  'crush-signal': 12,
  'soft-heart': 12,
  'office-role': 12,
  'boss-style': 12,
  'pet-persona': 12,
  'chiikawa-bond': 16,
  'sarcastic-test': 12,
  mbti: 28,
}

function spreadIndexes(indexes: number[], need: number): number[] {
  if (need <= 0) return []
  if (need >= indexes.length) return indexes
  const picked = Array.from({ length: need }, (_, position) =>
    indexes[Math.round((position * (indexes.length - 1)) / (need - 1))])
  return [...new Set(picked)]
}

/** 保留全部风格场景题，其余等距补齐（4 型/6 型角色题每题都含全部角色，任意子集都均衡）。 */
function pickEven(questions: TestQuestion[], count: number): TestQuestion[] {
  const styled = questions.flatMap((question, index) => (question.options[0]?.styleVote !== undefined ? [index] : []))
  const styledSet = new Set(styled)
  const rest = questions.map((_, index) => index).filter(index => !styledSet.has(index))
  const keep = new Set([...styled, ...spreadIndexes(rest, count - styled.length)])
  return questions.filter((_, index) => keep.has(index))
}

/** Chiikawa：每题只出现 8 个角色中的 4 个，用贪心 + 局部交换把「角色总次数 / 选项位置」拉平。 */
function pickBalanced(questions: TestQuestion[], count: number): TestQuestion[] {
  const roles = [...new Set(questions.flatMap(question => question.options.map(option => option.reportId ?? '')))]
  const positions = questions[0].options.length
  const roleTarget = (count * positions) / Math.max(1, roles.length)
  const positionTarget = count / positions
  const roleIndex = new Map(roles.map((role, index) => [role, index]))
  const cells = questions.map(question => question.options.map(option => roleIndex.get(option.reportId ?? '') ?? -1))

  const score = (picked: Set<number>): number => {
    const roleCount = roles.map(() => 0)
    const positionCount = questions[0].options.map(() => 0)
    const rolePosition = roles.map(() => questions[0].options.map(() => 0))
    for (const index of picked) {
      cells[index].forEach((role, position) => {
        roleCount[role] += 1
        positionCount[position] += 1
        rolePosition[role][position] += 1
      })
    }
    let total = 0
    roleCount.forEach((value) => { total += Math.abs(value - roleTarget) * 4 })
    positionCount.forEach((value) => { total += Math.abs(value - positionTarget) * 2 })
    rolePosition.forEach(row => row.forEach((value) => { total += Math.abs(value - roleTarget / positions) }))
    return total
  }

  // 贪心起步
  const picked = new Set<number>()
  while (picked.size < count) {
    let best = -1
    let bestScore = Number.POSITIVE_INFINITY
    for (let index = 0; index < questions.length; index += 1) {
      if (picked.has(index)) continue
      picked.add(index)
      const next = score(picked)
      picked.delete(index)
      if (next < bestScore) {
        bestScore = next
        best = index
      }
    }
    picked.add(best)
  }

  // 局部交换：把已选题换成未选题，直到没有改进
  let current = score(picked)
  for (let round = 0; round < 400; round += 1) {
    let improved = false
    for (const inside of [...picked]) {
      for (let outside = 0; outside < questions.length; outside += 1) {
        if (picked.has(outside)) continue
        picked.delete(inside)
        picked.add(outside)
        const next = score(picked)
        if (next < current) {
          current = next
          improved = true
        } else {
          picked.delete(outside)
          picked.add(inside)
        }
      }
    }
    if (!improved || current === 0) break
  }

  return [...picked].sort((left, right) => left - right).map(index => questions[index])
}

/** MBTI 型维度题：每个维度等距取同样多题，保证维度覆盖不被截断。 */
function pickByDimension(def: TestDefinition, count: number): TestQuestion[] {
  if (def.scoring.type !== 'dimension') return def.questions
  const dims = def.scoring.dims.map(dim => dim.id)
  const perDim = Math.floor(count / dims.length)
  const keep = new Set<number>()
  dims.forEach((dim) => {
    const indexes = def.questions.flatMap((question, index) => (question.dim === dim ? [index] : []))
    spreadIndexes(indexes, perDim).forEach(index => keep.add(index))
  })
  return def.questions.filter((_, index) => keep.has(index))
}

export function applyQuestionBudget(def: TestDefinition): TestDefinition {
  const target = QUESTION_BUDGETS[def.id]
  if (!target || def.questions.length <= target) return def
  const questions = def.scoring.type === 'dimension'
    ? pickByDimension(def, target)
    : def.id === 'chiikawa-bond'
      ? pickBalanced(def.questions, target)
      : pickEven(def.questions, target)
  return { ...def, questions, meta: { ...def.meta, minutes: Math.max(2, Math.ceil(questions.length / 5)) } }
}
