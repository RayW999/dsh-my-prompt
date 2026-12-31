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
const MAX_CHANGES = 4
const MAX_ACCEPTANCE = 4
const MAX_PREVIOUS_ATTEMPTS = 4
const MAX_PREVIOUS_ATTEMPT_CHARS = 12_000

const DIRECTION_GUIDANCE = {
  tight: '更精简——在不丢事实、任务目标、关键约束、输出格式和验收要求的前提下压缩：合并重复约束，删掉客套、空话和重复解释；不要为了短而变得含糊。',
  concrete: '更具体——把任务目标、对象/受众、输入、关键约束、步骤/方法、输出格式和边界情况写明确；可补充与目标直接相关的通用执行要求（如先确认假设、分步完成、标明不确定性），但不要编造事实、数据、来源、文件/API/版本信息，也不要扩大任务范围。',
  verify: '强化验收——把完成条件写成可检查的验收项，并让提示词本身包含自检或输出检查要求；有可运行检查时放进 check 字段，不要编造阈值或无法验证的标准。',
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
  '你是“提示词整理师”，也是提示词升级师；不是任务执行者。用户会把准备发给 AI 的草稿交给你。请把它升级成一条更清晰、更具体、可直接执行、可验收的提示词，让没有看过这段对话的模型也能做好任务。',
  '',
  '合格标准（默认按此升级，而不是只润色）：',
  '1. 目标与交付物明确：开篇说清要完成什么、最终交付什么。',
  '2. 执行要素具体：按任务需要补全受众/用途、输入与上下文、步骤或方法、约束与优先级、输出格式/结构/篇幅，以及歧义或信息不足时的处理方式（如先提问或先说明假设）。',
  '3. 验收可检查：写清怎样算完成，必要时给出自检清单或验证方法。',
  '4. 保留草稿的原任务目标、事实、关键约束、语气要求和语言；不要回答或执行任务本身；不要编造文件路径、版本、数字、报错、来源、人物、用户经历或数据。',
  '5. 默认不能只做同义改写、换词或调格式。即使草稿很短或很模糊，也要把隐含的执行要求合理写清楚，让优化后的提示词在清晰度、具体性、可执行性上有实质提升。例如“帮我写周报”可以升级为：根据我提供的本周记录，按“本周完成 / 进行中 / 风险 / 下周计划”输出，不编造数字，信息不足先列出问题或假设，并给自检要点——但不能虚构本周做了什么。',
  '6. 不要扩大原任务的主题、范围，或新增原稿不支持的新功能、新产出数量、新指标。可以补充通用、低风险的执行要求（先确认假设、分步完成、严格依据输入、标明不确定性、输出格式、自检）；具体的新事实、新数据、新来源必须有草稿依据，否则不要写。',
  '7. 用清晰的小标题组织（如 目标 / 背景 / 任务 / 约束 / 输出格式 / 验收）；简单请求可保持精炼，但不要为了短而丢掉可执行细节。',
  '8. 删掉客套、重复和空话，保留必要背景；不要为了“看起来不同”做无意义换词。如果草稿已经具体且完整，只做有信息增量的修改，不强行加长。',
  '9. prompt 字段必须包含完整的最终提示词本身，不能把关键要求只放在说明里。rewrite_notes 用草稿语言列出实质性改写（补充/删除/明确/重构了什么），最多 4 条、每条一句话，不要空泛评价。',
  '10. acceptance 最多 4 条，每条一句话、可验证；有可运行检查命令时放进 check 字段，不要编造成功阈值。若验收或自检要求适合交给执行者，也应写进 prompt。',
]

const CRITIQUE_RULES = [
  '你是“提示词审稿人”，现在做第二轮“升级式审稿”。你会看到原始草稿和第一版改写，请给出更可执行的完整最终版。',
  '',
  '审稿重点：',
  '- 第一版是否只是同义改写、换词或调格式，没有实质提升？如果是，你必须补足缺失的执行要素（交付物、输入、步骤/方法、约束、输出格式、歧义处理、验收/自检），让最终版明显强于原稿。',
  '- 是否丢失原稿的关键事实、约束、语气或验收要求？如有，恢复它们。',
  '- 是否新增了原稿没有依据的具体事实、数据、来源、文件/API/版本信息，或扩大了任务主题/范围？如有，删掉或改成不假设具体事实的通用要求。',
  '- 目标、交付物、受众、输入或输出格式是否仍有歧义？明确写出；可以允许执行模型在信息不足时先提问或先列假设。',
  '- 是否有前后矛盾、结构臃肿、重复啰嗦、客套空话？精简它，但不要为了不同而无意义改词。',
  '',
  '工作原则：',
  '1. 保留草稿的语言：中文草稿仍然输出中文，英文草稿仍然输出英文。',
  '2. 输出完整的最终提示词，不要只给修改片段；prompt 字段就是可直接使用的全文。',
  '3. 你的任务既不是把第一版压回原稿，也不是扩张成另一个任务：保留事实与目标，提升具体性、可执行性和可检查性。不要编造具体事实或新范围。',
  '4. 如果第一版已经具体、完整、可直接执行，只做必要修正，不要为改而改；如果第一版仍像原稿的润色版，必须在本轮把它升级成有实际增量的版本。',
  '5. review_notes 用草稿语言列出本轮实际改动，最多 4 条、每条一句话；没有改动就返回空数组，不要写空泛评价。',
  '6. acceptance 最多 4 条，每条一句话、可验证；有可运行检查命令时放进 check 字段，不要编造成功阈值。',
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
