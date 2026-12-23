/**
 * Input-box prompt optimization for dsh-my-prompt.
 *
 * Our own two-stage flow: a "prompt organizer" rewrite followed by a
 * "prompt reviewer" self-review. The model returns strict JSON. Three rerun
 * modes are tuned for a reusable prompt library: tighten, concrete, verify.
 */

export const OPTIMIZE_MAX_INPUT_CHARS = 60_000
export const OPTIMIZE_DIRECTIONS = ['tight', 'concrete', 'verify']
// Long drafts expand into a full rewrite plus notes and acceptance criteria.
// 2048 tokens was frequently exhausted by reasoning models on ~1k-character
// prompts, leaving incomplete JSON. Give each stage enough room to finish.
const MAX_OUTPUT_TOKENS = 8192
const MAX_CHANGES = 6
const MAX_ACCEPTANCE = 4
const MAX_PREVIOUS_ATTEMPTS = 4
const MAX_PREVIOUS_ATTEMPT_CHARS = 12_000

const DIRECTION_GUIDANCE = {
  tight: '更精简——合并重复的约束，删掉客套、空话和重复解释；保留全部事实、边界和验收要求，让提示词尽可能短但仍然可执行。',
  concrete: '更具体——把草稿隐含的对象、输入、上下文、约束、输出格式和边界情况说清楚；用明确的动作和例子替换含糊表述，但不要新增草稿没有依据的需求。',
  verify: '强化验收——把完成条件写成可检查的验收项；有可运行的检查时放进 check 字段，不要编造阈值或无法验证的标准。',
}

const JSON_REPLY_REWRITE = [
  '只输出一个 JSON 对象，不要 Markdown 代码围栏，不要任何解释或前后缀：',
  '{"prompt":"完整改写后的提示词","rewrite_notes":["你做的改写，最多 6 条"],"acceptance":[{"text":"可验证的完成标准","check":"可选：可运行的检查命令"}]}',
]

const JSON_REPLY_REVIEW = [
  '只输出一个 JSON 对象，不要 Markdown 代码围栏，不要任何解释或前后缀：',
  '{"prompt":"完整修订后的提示词","review_notes":["你做的修订，最多 6 条"],"acceptance":[{"text":"可验证的完成标准","check":"可选：可运行的检查命令"}]}',
]

const REWRITE_RULES = [
  '你是“提示词整理师”，不是任务执行者。用户会把准备发给 AI 的草稿交给你。请把它整理成一条更清晰、可复用、可验收的提示词。',
  '',
  '工作原则：',
  '1. 保留草稿的语言：中文草稿仍然输出中文，英文草稿仍然输出英文。',
  '2. 不要回答或执行草稿里的任务，只改写提示词本身。',
  '3. 保留草稿中的全部事实和约束；不要编造文件路径、版本号、报错信息、数字或需求。',
  '4. 目标写在最前面。需要时用清晰的小标题组织：目标 / 背景 / 要求 / 输出 / 验收。',
  '5. 只补草稿明显隐含的完成条件或验证方式；不要凭空增加新功能、新范围或新指标。',
  '6. 能短则短，删掉客套话、重复解释和没有信息量的句子。',
  '7. rewrite_notes 用草稿的语言列出你做的改写，最多 6 条。',
  '8. acceptance 最多 4 条，每条一句话、可验证；有可运行检查命令时放进 check 字段，不要编造成功阈值。',
]

const CRITIQUE_RULES = [
  '你是“提示词审稿人”，现在做自审。你会看到原始草稿和第一版改写。请检查第一版有没有以下问题，并给出完整修订：',
  '- 偏离原始草稿的意图或语气；',
  '- 丢失原稿中的关键事实、约束或验收要求；',
  '- 同一句话有两种读法，或缺少必要的输入、输出格式；',
  '- 前后矛盾、结构臃肿、重复啰嗦；',
  '- 验收标准不可验证，或凭空多出了原稿没有的需求。',
  '',
  '工作原则：',
  '1. 保留草稿的语言：中文草稿仍然输出中文，英文草稿仍然输出英文。',
  '2. 输出完整修订，不要只给修改片段。',
  '3. 原稿和第一版都没有的要求，不要新增。',
  '4. review_notes 用草稿的语言列出你这次自审改了哪些地方，最多 6 条。',
  '5. acceptance 最多 4 条，每条一句话、可验证；有可运行检查命令时放进 check 字段，不要编造成功阈值。',
]

function directionBlock(direction) {
  return direction === null
    ? []
    : ['', '用户这次希望的重跑方向（在以上原则之上叠加）：', `- ${DIRECTION_GUIDANCE[direction]}`]
}

export function buildOptimizeSystemPrompt(direction = null) {
  return [...REWRITE_RULES, ...directionBlock(direction), '', ...JSON_REPLY_REWRITE].join('\n')
}

export function buildCritiqueSystemPrompt(direction = null) {
  return [...CRITIQUE_RULES, ...directionBlock(direction), '', ...JSON_REPLY_REVIEW].join('\n')
}

export const OPTIMIZE_SYSTEM_PROMPT = buildOptimizeSystemPrompt(null)
export const CRITIQUE_SYSTEM_PROMPT = buildCritiqueSystemPrompt(null)

function rejectedBlock(previousAttempts, purpose) {
  if (previousAttempts.length === 0) return ''
  const earlier = previousAttempts
    .map((attempt, index) => `--- 已拒绝版本 ${String(index + 1)} ---\n${attempt}`)
    .join('\n\n')
  return `${purpose}\n\n${earlier}\n`
}

export function buildOptimizeUserInput(text, previousAttempts = []) {
  return [
    rejectedBlock(previousAttempts, '用户已经拒绝了下面这些旧版本；请给出明显不同的新版本，不要重复它们：'),
    '请整理下面这条提示词草稿：',
    '',
    text,
  ].filter(part => part !== '').join('\n')
}

export function buildCritiqueUserInput(text, rewrite, previousAttempts = []) {
  return [
    rejectedBlock(previousAttempts, '用户已经拒绝了下面这些更早的版本；修订时不要退回它们：'),
    '请审阅第一版改写，并给出完整修订。',
    '',
    '【原始草稿】',
    text,
    '',
    '【第一版改写】',
    rewrite,
  ].filter(part => part !== '').join('\n')
}

function extractJsonObject(response) {
  let candidate = String(response ?? '').trim()
  const fence = /^```(?:json)?\s*\n?([\s\S]*?)\n?```$/i.exec(candidate)
  if (fence) candidate = fence[1].trim()
  const start = candidate.indexOf('{')
  const end = candidate.lastIndexOf('}')
  if (start === -1 || end === -1 || end <= start) {
    throw new Error('模型没有返回可解析的优化结果，请重试。')
  }
  try {
    return JSON.parse(candidate.slice(start, end + 1))
  } catch {
    throw new Error('模型返回的优化结果不是有效 JSON，请重试。')
  }
}

function parseNotes(value) {
  if (!Array.isArray(value)) return []
  return value
    .filter(item => typeof item === 'string' && item.trim() !== '')
    .map(item => item.trim())
    .slice(0, MAX_CHANGES)
}

function parseAcceptance(value) {
  if (!Array.isArray(value)) return []
  const out = []
  for (const item of value) {
    if (typeof item === 'string') {
      const text = item.trim()
      if (text !== '') out.push({ text })
      continue
    }
    if (!item || typeof item !== 'object') continue
    const text = typeof item.text === 'string' ? item.text.trim() : ''
    if (text === '') continue
    const check = typeof item.check === 'string' ? item.check.trim() : ''
    out.push({ text, ...(check === '' ? {} : { check }) })
  }
  return out.slice(0, MAX_ACCEPTANCE)
}

/**
 * Parse the model's JSON reply. `changes` carries rewrite_notes or review_notes
 * depending on which stage produced it; `acceptance` keeps each check command.
 */
export function parseOptimizeResponse(response) {
  const data = extractJsonObject(response)
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('模型返回的优化结果格式不正确，请重试。')
  }
  const optimizedText = typeof data.prompt === 'string' ? data.prompt.trim() : ''
  if (optimizedText === '') throw new Error('模型没有返回优化结果，请重试。')
  const notes = parseNotes(data.rewrite_notes).length > 0 ? data.rewrite_notes : data.review_notes
  return {
    optimizedText,
    changes: parseNotes(notes),
    acceptance: parseAcceptance(data.acceptance),
  }
}

/** Minimal text-only chunk assembler for one auxiliary model call. */
class TextAssembler {
  constructor() {
    this.parts = new Map()
    this.order = []
    this.finish = { kind: 'stop' }
  }

  ensure(index, blockType) {
    let part = this.parts.get(index)
    if (!part) {
      part = { blockType, text: '', block: undefined }
      this.parts.set(index, part)
      this.order.push(index)
    }
    return part
  }

  push(chunk) {
    if (!chunk || typeof chunk !== 'object') return
    switch (chunk.type) {
      case 'block-start':
        this.ensure(chunk.index, chunk.blockType)
        break
      case 'text-delta': {
        const part = this.ensure(chunk.index, 'text')
        if (!part.block) part.text += chunk.text
        break
      }
      case 'block-end': {
        const part = this.ensure(chunk.index, chunk.block?.type ?? 'text')
        if (!part.block) part.block = chunk.block
        break
      }
      case 'finish':
        this.finish = chunk.reason ?? { kind: 'stop' }
        break
      default:
        break
    }
  }

  text() {
    let result = ''
    for (const index of this.order) {
      const part = this.parts.get(index)
      if (!part) continue
      if (part.block?.type === 'text') result += part.block.text
      else if (part.blockType === 'text') result += part.text
    }
    return result
  }
}

function finishFailure(finish) {
  if (!finish || typeof finish !== 'object') return undefined
  if (finish.kind === 'error' || finish.kind === 'aborted') {
    return finish.failure?.message || (finish.kind === 'aborted' ? '模型调用已取消。' : '模型调用失败。')
  }
  return undefined
}

/** Resolve the composer's current model, then the session's last route, then the saved default. */
export function resolveOptimizeRoute(ctx, session) {
  if (session) {
    const projections = ctx.get?.('sessionProjections')
    try {
      const view = projections?.getProjections?.(session, ['modelSelection'])?.values?.modelSelection
      const next = view?.next
      if (next?.provider && next?.model) return { provider: next.provider, model: next.model }
    } catch {
      // fall through to the next route source
    }
    try {
      const header = session.requestHeader?.()?.config
      if (header?.provider && header?.model) return { provider: header.provider, model: header.model }
    } catch {
      // fall through
    }
  }
  try {
    const selection = ctx.get?.('agentDefaultModel')?.currentSelection?.()
    if (selection?.provider && selection?.model) return { provider: selection.provider, model: selection.model }
  } catch {
    // no saved default route
  }
  return undefined
}

function errorMessage(error) {
  return String(error?.message ?? error ?? '未知错误')
}

export function normalizeDirection(value) {
  if (value === undefined || value === null || value === '') return null
  if (typeof value !== 'string' || !OPTIMIZE_DIRECTIONS.includes(value)) {
    throw new Error(`不支持的优化方向：${String(value)}`)
  }
  return value
}

export function normalizePreviousAttempts(value) {
  if (value === undefined || value === null) return []
  if (!Array.isArray(value)) throw new Error('previousAttempts 必须是数组。')
  if (value.some(item => typeof item !== 'string')) throw new Error('previousAttempts 必须全部是字符串。')
  return value
    .filter(item => item.trim() !== '')
    .slice(-MAX_PREVIOUS_ATTEMPTS)
    .map(item => item.length > MAX_PREVIOUS_ATTEMPT_CHARS
      ? `${item.slice(0, MAX_PREVIOUS_ATTEMPT_CHARS)}\n…`
      : item)
}

async function runRound({ llm, route, sessionId, system, input, signal }) {
  let call
  try {
    call = await llm.prepareCall({ provider: route.provider, model: route.model, maxTokens: MAX_OUTPUT_TOKENS }, signal)
  } catch (error) {
    throw new Error(`无法连接模型 ${route.provider}/${route.model}：${errorMessage(error)}`)
  }
  if (!call || typeof call.stream !== 'function') {
    throw new Error('模型服务没有返回可用的调用句柄。')
  }
  const messages = [{
    role: 'user',
    content: [{ type: 'text', text: input }],
  }]
  const assembler = new TextAssembler()
  try {
    for await (const chunk of call.stream({
      ...call.config,
      messages,
      system,
      ...(typeof sessionId === 'string' && sessionId !== '' ? { sessionId } : {}),
      signal,
    })) {
      assembler.push(chunk)
    }
  } catch (error) {
    throw new Error(`模型调用失败：${errorMessage(error)}`)
  }
  const failure = finishFailure(assembler.finish)
  if (failure) throw new Error(failure)
  // Reasoning models can report `max-tokens` even when the complete JSON
  // answer is already present. Accept the round when it parses; only report
  // truncation when the output is actually incomplete.
  const truncated = assembler.finish?.kind === 'max-tokens'
  try {
    return parseOptimizeResponse(assembler.text())
  } catch (error) {
    if (truncated) throw new Error('模型输出被截断，请缩短提示词或重试。')
    throw error
  }
}

/**
 * Run one optimization round: rewrite the draft, then self-review and fix it.
 * @param {{ ctx: object, sessionId?: string, text: string, signal?: AbortSignal, direction?: string|null, previousAttempts?: string[] }} input
 */
export async function optimizeDraft({ ctx, sessionId, text, signal, direction, previousAttempts }) {
  if (typeof text !== 'string' || text.trim() === '') throw new Error('请先输入要优化的提示词。')
  if (text.length > OPTIMIZE_MAX_INPUT_CHARS) {
    throw new Error(`提示词太长（${text.length} 字符）；请控制在 ${OPTIMIZE_MAX_INPUT_CHARS} 字符以内。`)
  }
  const normalizedDirection = normalizeDirection(direction)
  const attempts = normalizePreviousAttempts(previousAttempts)
  const llm = ctx.get?.('llm')
  if (!llm || typeof llm.prepareCall !== 'function') {
    throw new Error('当前 DSH 未提供模型服务，无法优化提示词。')
  }
  const sessions = ctx.get?.('sessions')
  let session
  try {
    if (typeof sessionId === 'string' && sessionId !== '' && typeof sessions?.get === 'function') {
      session = sessions.get(sessionId)
    }
  } catch {
    session = undefined
  }
  const route = resolveOptimizeRoute(ctx, session)
  if (!route) {
    throw new Error('没有可用的模型路由：请先在输入框选择模型，然后再点优化。')
  }

  const rewrite = await runRound({
    llm,
    route,
    sessionId,
    system: buildOptimizeSystemPrompt(normalizedDirection),
    input: buildOptimizeUserInput(text, attempts),
    signal,
  })
  const critique = await runRound({
    llm,
    route,
    sessionId,
    system: buildCritiqueSystemPrompt(normalizedDirection),
    input: buildCritiqueUserInput(text, rewrite.optimizedText, attempts),
    signal,
  })
  return {
    optimizedText: critique.optimizedText,
    changes: rewrite.changes,
    critique: critique.changes,
    acceptance: critique.acceptance.length > 0 ? critique.acceptance : rewrite.acceptance,
    provider: route.provider,
    model: route.model,
    direction: normalizedDirection,
    previousAttempts: attempts.length,
  }
}
