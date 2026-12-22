/**
 * Input-box prompt optimization for dsh-my-prompt.
 *
 * One model call rewrites the current composer draft. The response envelope
 * and the core rewrite rules are adapted from
 * @yimiliya/dsh-prompt-optimizer (Apache-2.0, https://github.com/ViewWay/dsh-prompt-optimizer).
 * We intentionally use the host's public `llm` service directly so this plugin
 * does not depend on the optimizer plugin being installed.
 */

export const OPTIMIZE_MAX_INPUT_CHARS = 60_000
const MAX_OUTPUT_TOKENS = 2048
const MAX_CHANGES = 6
const MAX_ACCEPTANCE = 4

const OPTIMIZED_MARKER = '<<<OPTIMIZED_PROMPT>>>'
const CHANGES_MARKER = '<<<CHANGES>>>'
const AC_MARKER = '<<<AC>>>'

export const OPTIMIZE_SYSTEM_PROMPT = [
  'You are a prompt optimization specialist. The user gives you a draft prompt they intend to send to an AI assistant. Rewrite the draft into a clear, well-structured prompt.',
  '',
  'Rules:',
  "1. Keep the draft's language. A Chinese draft stays Chinese; an English draft stays English.",
  '2. Never answer the prompt and never start performing the task. Only rewrite it.',
  '3. Never invent facts, file paths, versions, error text, or requirements the draft does not state or trivially imply.',
  '4. Preserve every concrete detail the user supplied.',
  '5. State the goal explicitly and early; separate context, task, constraints, and expected output when the draft benefits from structure.',
  '6. Add only clearly implied missing elements, such as verification steps for a change request or an explicit completion condition.',
  '7. Keep the rewrite as short as the task allows; no filler or boilerplate.',
  "8. List each meaningful change as one short bullet in the draft's language, at most 6 bullets.",
  "9. End with 4 or fewer acceptance criteria: one-line, verifiable conditions the finished task must satisfy, in the draft's language. Append a runnable check command in backticks when one exists; otherwise state the judgment point. Never invent success thresholds.",
  '',
  'Respond with exactly this format and nothing else:',
  OPTIMIZED_MARKER,
  '(the rewritten prompt)',
  CHANGES_MARKER,
  '- (change 1)',
  '- (change 2)',
  AC_MARKER,
  '- (acceptance criterion, with a `check command` in backticks when one exists)',
].join('\n')

export function buildOptimizeUserInput(text) {
  return `Optimize the following draft prompt:\n\n${text}`
}

function stripOuterCodeFence(text) {
  const trimmed = text.trim()
  const match = /^```[a-zA-Z0-9_-]*\n([\s\S]*?)\n```$/.exec(trimmed)
  return match ? match[1].trim() : trimmed
}

function parseAcceptanceLine(line) {
  const commandStart = line.indexOf('`')
  if (commandStart === -1) {
    const text = line.trim()
    return text === '' ? undefined : { text }
  }
  const commandEnd = line.indexOf('`', commandStart + 1)
  if (commandEnd === -1) {
    const text = line.trim()
    return text === '' ? undefined : { text }
  }
  const command = line.slice(commandStart + 1, commandEnd).trim()
  const text = `${line.slice(0, commandStart)}${line.slice(commandEnd + 1)}`.replace(/\s{2,}/g, ' ').trim()
  return { text, ...(command === '' ? {} : { command }) }
}

/**
 * Parse the model envelope. A response without the optimized marker is
 * treated entirely as optimized text; missing later sections carry no changes
 * and no criteria.
 */
export function parseOptimizeResponse(response) {
  const optimizedStart = response.indexOf(OPTIMIZED_MARKER)
  const body = optimizedStart === -1 ? response : response.slice(optimizedStart + OPTIMIZED_MARKER.length)
  const changesStart = body.indexOf(CHANGES_MARKER)
  const acceptanceStart = body.indexOf(AC_MARKER)
  const changesEnd = acceptanceStart === -1 ? body.length : acceptanceStart
  const optimizedText = stripOuterCodeFence(
    changesStart === -1 ? body.slice(0, changesEnd) : body.slice(0, changesStart),
  )
  const changesBlock = changesStart === -1 ? '' : body.slice(changesStart + CHANGES_MARKER.length, changesEnd)
  const changes = changesBlock
    .split('\n')
    .map(line => line.trim().replace(/^[-*]\s+/, ''))
    .filter(line => line.length > 0)
    .slice(0, MAX_CHANGES)
  const acceptanceBlock = acceptanceStart === -1 ? '' : body.slice(acceptanceStart + AC_MARKER.length)
  const acceptance = acceptanceBlock
    .split('\n')
    .map(line => line.trim().replace(/^[-*]\s+/, ''))
    .map(line => parseAcceptanceLine(line))
    .filter(criterion => criterion !== undefined)
    .slice(0, MAX_ACCEPTANCE)
  return { optimizedText, changes, acceptance }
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

/**
 * Rewrite one draft through the host LLM service.
 * @param {{ ctx: object, sessionId?: string, text: string, signal?: AbortSignal }} input
 * @returns {Promise<{ optimizedText: string, changes: string[], acceptance: Array<{text: string, command?: string}>, provider: string, model: string }>}
 */
export async function optimizeDraft({ ctx, sessionId, text, signal }) {
  if (typeof text !== 'string' || text.trim() === '') throw new Error('请先输入要优化的提示词。')
  if (text.length > OPTIMIZE_MAX_INPUT_CHARS) {
    throw new Error(`提示词太长（${text.length} 字符）；请控制在 ${OPTIMIZE_MAX_INPUT_CHARS} 字符以内。`)
  }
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
    content: [{ type: 'text', text: buildOptimizeUserInput(text) }],
  }]
  const assembler = new TextAssembler()
  try {
    for await (const chunk of call.stream({
      ...call.config,
      messages,
      system: OPTIMIZE_SYSTEM_PROMPT,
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
  if (assembler.finish?.kind === 'max-tokens') {
    throw new Error('模型输出被截断，请重试或缩短提示词。')
  }
  const raw = assembler.text()
  const parsed = parseOptimizeResponse(raw)
  if (parsed.optimizedText.trim() === '') {
    throw new Error('模型没有返回优化结果，请重试。')
  }
  return { ...parsed, provider: route.provider, model: route.model }
}
