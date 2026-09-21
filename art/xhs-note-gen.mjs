#!/usr/bin/env node
/**
 * 小红书笔记生成器：标题、正文、回评、封面文字按同一角色结果对齐生成。
 * 两人设：--voice owner（主理人档案猫腔，默认）/ --voice fan（素人自来水腔）。
 * 数据源：包内测试定义 —— 每次运行先执行 miniapp/content/export-registry.mjs
 * 重新导出 art/generated-art/tests/registry-v1.json（guarantee fresh，不读陈旧缓存）。
 *
 * 用法（仓库根执行）：
 *   npm run xhs:notes -- --list                       # 列出全部测试 id / 角色 id
 *   npm run xhs:notes -- --test chiikawa-bond         # 主理人版（owner）全部角色
 *   npm run xhs:notes -- --test chiikawa-bond --voice fan   # 素人版全部角色
 *   npm run xhs:notes -- --test chiikawa-bond --role usagi --sub 飞鼠   # 单角色+副线倾向
 *   追加 --out <路径> 可自定义输出；默认 art/xhs-notes/<testId>-晒结果型.md（owner）/ <testId>-素人型.md（fan）
 */
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const registryPath = resolve(root, 'art/generated-art/tests/registry-v1.json')

/** 主理人账号级固定内容：档案猫人设（2026-09-18 账号定稿） */
const PINNED_COMMENT =
  '档案猫值班中📋 报暗号格式：角色+你干过最像TA的一件事。\n例：乌萨奇，上班摸鱼被抓包还笑出声。'

/** 按测试 id 的运营定制：中文专场名 + 话题标签；未配置的测试走通用推导/兜底标签 */
const NAME = { 'chiikawa-bond': '吉伊咔哇' }
const TAGS = {
  'chiikawa-bond':
    '#吉伊咔哇 #chiikawa #测试 #测测子 #乌萨奇 #人格测试 #小八吉伊 #今日份可爱',
}

function parseArgs(argv) {
  const out = {}
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (!arg.startsWith('--')) continue
    const key = arg.slice(2)
    const next = argv[i + 1]
    if (next === undefined || next.startsWith('--')) out[key] = true
    else {
      out[key] = next
      i++
    }
  }
  return out
}

function loadRegistry() {
  execFileSync(process.execPath, [resolve(root, 'miniapp/content/export-registry.mjs')], {
    stdio: 'pipe',
  })
  return JSON.parse(readFileSync(registryPath, 'utf8'))
}

/** 测试标题拆两段：「Chiikawa中谁和你最有缘」→ Chiikawa + 谁和你最有缘；无「中」则整段复用 */
function splitTestTitle(title) {
  const match = title.match(/^(.+?)中(.+)$/)
  if (!match) return [title, title]
  const [, left, right] = match
  return [left.trim(), right.trim()]
}

/* ---------------- owner（主理人档案猫腔） ---------------- */

function ownerTitles(testTitle, roleName, labels) {
  const hook = splitTestTitle(testTitle)[1]
  const l2 = labels[1] ?? labels[0] ?? ''
  return [
    `「${hook}」测出${roleName}的举手🙋`,
    `恭喜本人测出${roleName}！${l2}认证✅`,
    `我测出了${roleName}：${l2}`,
  ]
}

function buildOwnerBody(displayName, questionCount, qword, report, sub) {
  const lines = [
    `摸了摸档案室的卷子，今天轮到${displayName}专场🧾`,
    `${questionCount}道${qword}题，测完档案猫直接给我盖章：`,
    '',
    `🧾 ${report.title}`,
  ]
  if (report.tagline) lines.push(`「${report.tagline}」`)
  lines.push((report.labels ?? []).map((label) => `#${label}`).join(' '))
  lines.push(`——${report.quote}`)
  if (sub) lines.push(`（副线还飘着一点${sub}的倾向，意外的搭）`)
  lines.push('', '测完把结果甩在评论区，档案猫挨个盖章👀')
  return lines.join('\n')
}

/* ---------------- fan（素人自来水腔） ---------------- */

function fanTitles(displayName, roleName) {
  return [
    `被${displayName}测试整破防了，测出${roleName}的进`,
    `测出${roleName}的我，被报告里这句看破防了`,
    `测出${roleName}的人不许走，评论区抱团`,
  ]
}

function buildFanBody(questionCount, qword, report, sub, nextRole) {
  const lines = [
    `本来随手点开的，${questionCount}道${qword}题很快做完`,
    '结果报告页一出来我就沉默了',
    '',
    `🧾 我测出了${report.title}`,
  ]
  if (report.tagline) lines.push(`「${report.tagline}」`)
  lines.push((report.labels ?? []).map((label) => `#${label}`).join(' '))
  lines.push('', '这句真的被戳到：', report.quote)
  if (sub) lines.push(`副线还有点${sub}，谁知道是什么搭配😂`)
  lines.push('', `评论区交出你的结果，蹲一个测出${nextRole}的`)
  return lines.join('\n')
}

function listAll(registry) {
  for (const test of registry.tests) {
    const roles = Object.keys(test.reports ?? {})
      .map((id) => `${id}(${test.reports[id].title})`)
      .join(' ')
    console.log(`${test.id}  ${test.title}`)
    console.log(`    ${roles || '(无结果)'}`)
  }
}

function generate(registry, args) {
  const { test: testId, role, out, qword } = args
  const fan = args.voice === 'fan' || args.voice === '素人'
  const test = registry.tests.find((t) => t.id === testId)
  if (!test) {
    console.error(`找不到测试 ${testId}。可用 id：`)
    registry.tests.forEach((t) => console.error(`  ${t.id}  ${t.title}`))
    process.exit(1)
  }
  const reports = Object.entries(test.reports ?? {}).filter(([id]) => !role || id === role)
  if (reports.length === 0) {
    console.error(`测试 ${testId} 没有角色 ${role}。可用角色：${Object.keys(test.reports ?? {}).join(', ')}`)
    process.exit(1)
  }
  const [titleLeft, titleHook] = splitTestTitle(test.title)
  const displayName = NAME[testId] ?? titleLeft
  const hook = titleHook
  const altHook = titleLeft === titleHook ? `${titleHook}？` : `${titleLeft}里${titleHook}？`
  const pollRoles = Object.values(test.reports ?? {})
    .map((r) => r.title)
    .filter(Boolean)
  const questionCount = test.questions.length
  const tags = TAGS[testId] ?? '#测试 #人格测试 #测测子'

  const lines = [
    `# ${test.title} · ${fan ? '素人分享型' : '晒结果型'}笔记包`,
    '',
    `> 生成：2026 由 npm run xhs:notes 产出 ｜ 数据源：包内测试定义（${testId}，${questionCount}题，${reports.length}个结果）`,
    fan
      ? '> 规矩：素人视角（非主理人）。要像顺手分享、不像宣传——标题带情绪词、正文带真实细节（副线/朋友/不服），禁档案猫品牌腔。'
      : '> 规矩：每个角色的标题、正文、回评、封面文字都出自同一个角色结果，投票模板每篇一条（选项=全部角色）；发帖前只挑不改，保证「标题说的=测出来的」。',
    '',
    '## 全局（每篇通用）',
    `- 话题标签：${tags}`,
  ]
  if (fan) {
    lines.push(
      '- 配图：首图=报告卡真实截图（随手截、别精修），大字贴压字即可；禁精修背景大字图（那是主理人号玩法）。',
      `- 导流红线：有人问在哪测，只回「搜${displayName}」；全文不出现微信/小程序字样。`,
      '- 防矩阵：与主理人号不同时发、不同图、不每条互动。',
      '- 投票玩法：照挂「投票前你以为你是谁」，评论区对答案。',
      '',
    )
  } else {
    lines.push(
      '- 置顶评论：',
      '',
      '```text',
      PINNED_COMMENT,
      '```',
      '',
      '**封面版式（每篇通用）**：3:4 竖版，图无字生成、后期贴真字体（中文入图必崩）。上 1/3 留奶油净空放主标题，中部主视觉，金句压中下，底部小字压边；深棕粗圆体压奶油底，主标题加奶油白描边。',
      '- 投票玩法：每篇挂「投票前你以为你是谁」，粉丝投完票再测，评论区对答案——投的和测出的差得越远，评论越热。',
      '',
    )
  }

  for (const [reportId, report] of reports) {
    const labels = report.labels ?? []
    if (!report.title || labels.length === 0 || !report.quote) {
      console.error(`跳过 ${reportId}：缺 title/labels/quote`)
      continue
    }
    const idx = pollRoles.indexOf(report.title)
    const nextRole = idx >= 0 ? pollRoles[(idx + 1) % pollRoles.length] : report.title
    lines.push(
      `## ${report.title}（${labels.join('｜')}） · ${reportId}`,
      '',
      '**标题三选一**',
      '',
      ...(fan
        ? fanTitles(displayName, report.title)
        : ownerTitles(test.title, report.title, labels)
      ).map((v, i) => `${i + 1}. ${v}`),
      '',
      '**正文（直接复制）**',
      '',
      '```text',
      fan
        ? buildFanBody(questionCount, qword ?? '小', report, args.sub, nextRole)
        : buildOwnerBody(displayName, questionCount, qword ?? '小场景', report, args.sub),
      '```',
      '',
      fan
        ? `**置顶评论（本篇）**：我先来：测出${report.title}，真的被说中了。你们呢？`
        : `**回评一句话**：${labels[1] ?? labels[0]}，盖章👍`,
      '',
    )
    if (fan) {
      lines.push(
        '**配图（素人帖用真截图，别精修）**',
        '',
        '| 位置 | 内容 |',
        '| --- | --- |',
        '| 首图 | app 报告卡真实截图，随手截 |',
        '| 大字贴·超大（压图） | 救命 太准了 |',
        '| 备选大字 | 被这句拿捏了 |',
        '| 角标（可选） | 副线也对上了 |',
        '| 不要 | 品牌底字/精修背景图（主理人号玩法） |',
        '',
      )
    } else {
      lines.push(
        '**封面文字模板（贴字用，图无字生成）**',
        '',
        '| 位置 | 文案 |',
        '| --- | --- |',
        `| 主标题·行1（超大） | ${displayName} |`,
        `| 主标题·行2（超大） | 我和${report.title}锁死了！ |`,
        `| 主标题备选（悬念型） | ${altHook} |`,
        `| 副标胶囊（大号） | ${labels.join('｜')} |`,
        `| 金句（一行小字） | ${report.quote} |`,
        `| 角标贴纸（右上） | ${displayName}专场 |`,
        `| 底部小字 | 测测子 · 档案室出品 |`,
        '',
      )
    }
    lines.push(
      '**投票模板（发笔记时挂「投票」组件）**',
      '',
      '```text',
      `投票题目：测出${report.title}的人，投票前你以为你是谁？`,
      ...(pollRoles.length > 8
        ? [...pollRoles.slice(0, 8), '（选项超过 8 个，按组件上限删减）']
        : pollRoles),
      '```',
      '',
    )
  }
  const outPath = resolve(root, out ?? `art/xhs-notes/${testId}-${fan ? '素人型' : '晒结果型'}.md`)
  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, `${lines.join('\n')}\n`)
  console.log(`wrote ${reports.length} 个角色到 ${outPath}`)
}

const args = parseArgs(process.argv.slice(2))
const registry = loadRegistry()
if (args.list) {
  listAll(registry)
} else {
  generate(registry, args)
}
