import assert from 'node:assert/strict'
import test from 'node:test'
import {
  CRITIQUE_SYSTEM_PROMPT,
  OPTIMIZE_SYSTEM_PROMPT,
  optimizeDraft,
  parseOptimizeResponse,
  resolveOptimizeRoute,
} from '../src/host/optimize.js'

const DEFAULT_REPLY = JSON.stringify({
  prompt: '目标：写一份周报。\n请根据以下信息完成周报：\n- 本周完成：搜索筛选\n- 下周计划：补充测试',
  rewrite_notes: ['明确目标', '补充分点结构'],
  review_notes: ['统一语气', '检查验收标准'],
  acceptance: [
    { text: '包含本周完成与下周计划' },
    { text: '检查清单', check: 'npm test' },
  ],
})

test('parses our JSON reply, code fences and review notes', () => {
  const parsed = parseOptimizeResponse(DEFAULT_REPLY)
  assert.match(parsed.optimizedText, /目标：写一份周报/)
  assert.deepEqual(parsed.changes, ['明确目标', '补充分点结构'])
  assert.deepEqual(parsed.acceptance, [
    { text: '包含本周完成与下周计划' },
    { text: '检查清单', check: 'npm test' },
  ])
  const review = parseOptimizeResponse(JSON.stringify({
    prompt: '只改写这一句。',
    review_notes: ['删掉重复表述'],
    acceptance: ['保留原意'],
  }))
  assert.equal(review.optimizedText, '只改写这一句。')
  assert.deepEqual(review.changes, ['删掉重复表述'])
  assert.deepEqual(review.acceptance, [{ text: '保留原意' }])
  const fenced = parseOptimizeResponse(`\`\`\`json\n${JSON.stringify({ prompt: '围栏里的结果', rewrite_notes: [] })}\n\`\`\``)
  assert.equal(fenced.optimizedText, '围栏里的结果')
  assert.throws(() => parseOptimizeResponse('not json'), /可解析的优化结果/)
  assert.throws(() => parseOptimizeResponse('{"rewrite_notes":["x"]}'), /没有返回优化结果/)
  assert.match(OPTIMIZE_SYSTEM_PROMPT, /提示词整理师/)
  assert.match(CRITIQUE_SYSTEM_PROMPT, /提示词审稿人/)
})

test('optimizer prompts require a substantive upgrade and cap explanatory notes', () => {
  assert.match(OPTIMIZE_SYSTEM_PROMPT, /提示词升级师/)
  assert.match(OPTIMIZE_SYSTEM_PROMPT, /默认不能只做同义改写、换词或调格式/)
  assert.match(OPTIMIZE_SYSTEM_PROMPT, /可执行/)
  assert.match(OPTIMIZE_SYSTEM_PROMPT, /最多 4 条/)
  assert.match(CRITIQUE_SYSTEM_PROMPT, /升级式审稿/)
  assert.match(CRITIQUE_SYSTEM_PROMPT, /明显强于原稿/)
  assert.match(CRITIQUE_SYSTEM_PROMPT, /最多 4 条/)
  const parsed = parseOptimizeResponse(JSON.stringify({
    prompt: '完整提示词',
    rewrite_notes: ['1', '2', '3', '4', '5', '6'],
    acceptance: ['a', 'b', 'c', 'd', 'e'],
  }))
  assert.deepEqual(parsed.changes, ['1', '2', '3', '4'])
  assert.equal(parsed.acceptance.length, 4)
})

test('resolves the composer model, session route and default route in order', () => {
  const session = { requestHeader: () => ({ config: { provider: 'session-p', model: 'session-m' } }) }
  const ctx = {
    get(name) {
      if (name === 'sessionProjections') {
        return { getProjections: () => ({ values: { modelSelection: { next: { provider: 'composer-p', model: 'composer-m' } } } }) }
      }
      if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'default-p', model: 'default-m' }) }
      return undefined
    },
  }
  assert.deepEqual(resolveOptimizeRoute(ctx, session), { provider: 'composer-p', model: 'composer-m' })
  assert.deepEqual(resolveOptimizeRoute({ get: name => name === 'agentDefaultModel' ? ctx.get(name) : undefined }, session), { provider: 'session-p', model: 'session-m' })
  assert.deepEqual(resolveOptimizeRoute({ get: name => name === 'agentDefaultModel' ? ctx.get(name) : undefined }, undefined), { provider: 'default-p', model: 'default-m' })
  assert.equal(resolveOptimizeRoute({ get: () => undefined }, undefined), undefined)
})

function mockCtx({ response = DEFAULT_REPLY, finish = { kind: 'stop' }, fail = false } = {}) {
  const calls = []
  const session = { requestHeader: () => ({ config: { provider: 'mock-provider', model: 'mock-model' } }) }
  const ctx = {
    get(name) {
      if (name === 'llm') {
        return {
          async prepareCall(options) {
            calls.push({ kind: 'prepare', options })
            return {
              config: { provider: options.provider, model: options.model, maxTokens: options.maxTokens },
              async *stream(options) {
                calls.push({ kind: 'stream', options })
                if (fail) throw new Error('boom')
                yield { type: 'block-start', index: 0, blockType: 'text' }
                yield { type: 'text-delta', index: 0, text: response }
                yield { type: 'block-end', index: 0, block: { type: 'text', text: response } }
                yield { type: 'finish', reason: finish }
              },
            }
          },
        }
      }
      if (name === 'sessions') return { get: id => id === 's1' ? session : undefined }
      return undefined
    },
  }
  return { ctx, calls }
}

test('runs rewrite then self-review through the host llm service', async () => {
  const { ctx, calls } = mockCtx()
  const result = await optimizeDraft({ ctx, sessionId: 's1', text: '帮我写周报' })
  assert.match(result.optimizedText, /目标：写一份周报/)
  assert.deepEqual(result.changes, ['明确目标', '补充分点结构'])
  assert.deepEqual(result.critique, ['明确目标', '补充分点结构'])
  assert.equal(result.acceptance[0].text, '包含本周完成与下周计划')
  assert.equal(result.acceptance[1].check, 'npm test')
  assert.equal(result.provider, 'mock-provider')
  assert.equal(result.model, 'mock-model')
  assert.equal(calls.length, 4)
  assert.equal(calls[0].options.provider, 'mock-provider')
  assert.equal(calls[0].options.maxTokens, 8192)
  assert.equal(calls[1].options.system, OPTIMIZE_SYSTEM_PROMPT)
  assert.equal(calls[1].options.messages[0].role, 'user')
  assert.match(calls[1].options.messages[0].content[0].text, /帮我写周报/)
  assert.equal(calls[3].options.system, CRITIQUE_SYSTEM_PROMPT)
  assert.match(calls[3].options.messages[0].content[0].text, /【原始草稿】/)
  assert.match(calls[3].options.messages[0].content[0].text, /目标：写一份周报/)
})

test('passes our three rerun directions and rejected attempts into both stages', async () => {
  const { ctx, calls } = mockCtx()
  const result = await optimizeDraft({
    ctx,
    sessionId: 's1',
    text: '帮我写周报',
    direction: 'tight',
    previousAttempts: ['上一轮太长了'],
  })
  assert.equal(result.direction, 'tight')
  assert.equal(result.previousAttempts, 1)
  assert.match(calls[1].options.system, /更精简/)
  assert.match(calls[3].options.system, /更精简/)
  assert.match(calls[1].options.messages[0].content[0].text, /已拒绝版本 1/)
  assert.match(calls[1].options.messages[0].content[0].text, /上一轮太长了/)
  assert.match(calls[3].options.messages[0].content[0].text, /上一轮太长了/)
  await assert.rejects(
    () => optimizeDraft({ ctx, sessionId: 's1', text: 'hello', direction: 'nope' }),
    /不支持的优化方向/,
  )
  await assert.rejects(
    () => optimizeDraft({ ctx, sessionId: 's1', text: 'hello', previousAttempts: 'nope' }),
    /previousAttempts 必须是数组/,
  )
})

test('rejects empty drafts, oversized drafts, missing routes and failed streams', async () => {
  const { ctx } = mockCtx()
  await assert.rejects(() => optimizeDraft({ ctx, text: '   ' }), /请先输入要优化的提示词/)
  await assert.rejects(() => optimizeDraft({ ctx, text: 'x'.repeat(60_001) }), /提示词太长/)
  const noLlm = { get: () => undefined }
  await assert.rejects(() => optimizeDraft({ ctx: noLlm, text: 'hello' }), /未提供模型服务/)
  const noRoute = { get: name => name === 'llm' ? ctx.get('llm') : undefined }
  await assert.rejects(() => optimizeDraft({ ctx: noRoute, text: 'hello' }), /没有可用的模型路由/)
  const failed = mockCtx({ fail: true })
  await assert.rejects(() => optimizeDraft({ ctx: failed.ctx, sessionId: 's1', text: 'hello' }), /模型调用失败：boom/)
  const maxTokensComplete = mockCtx({ finish: { kind: 'max-tokens' } })
  const complete = await optimizeDraft({ ctx: maxTokensComplete.ctx, sessionId: 's1', text: 'hello' })
  assert.match(complete.optimizedText, /目标：写一份周报/)
  const truncated = mockCtx({ response: '{"prompt":"输出了一半', finish: { kind: 'max-tokens' } })
  await assert.rejects(() => optimizeDraft({ ctx: truncated.ctx, sessionId: 's1', text: 'hello' }), /模型输出被截断/)
})
