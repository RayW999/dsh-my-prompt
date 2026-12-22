import assert from 'node:assert/strict'
import test from 'node:test'
import {
  CRITIQUE_SYSTEM_PROMPT,
  OPTIMIZE_SYSTEM_PROMPT,
  optimizeDraft,
  parseOptimizeResponse,
  resolveOptimizeRoute,
} from '../src/host/optimize.js'

const ENVELOPE = [
  '<<<OPTIMIZED_PROMPT>>>',
  '目标：写一份周报。',
  '请根据以下信息完成周报：',
  '- 本周完成：搜索筛选',
  '- 下周计划：补充测试',
  '',
  '<<<CHANGES>>>',
  '- 明确目标',
  '- 补充分点结构',
  '',
  '<<<AC>>>',
  '- 包含本周完成与下周计划',
  '- 检查清单 `npm test`',
].join('\n')

test('parses the optimizer envelope and strips code fences', () => {
  const parsed = parseOptimizeResponse(ENVELOPE)
  assert.match(parsed.optimizedText, /目标：写一份周报/)
  assert.match(parsed.optimizedText, /下周计划/)
  assert.deepEqual(parsed.changes, ['明确目标', '补充分点结构'])
  assert.deepEqual(parsed.acceptance, [
    { text: '包含本周完成与下周计划' },
    { text: '检查清单', command: 'npm test' },
  ])
  const fenced = parseOptimizeResponse('```markdown\n只改写这一句。\n```')
  assert.equal(fenced.optimizedText, '只改写这一句。')
  assert.deepEqual(fenced.changes, [])
  assert.deepEqual(fenced.acceptance, [])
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

function mockCtx({ response = ENVELOPE, finish = { kind: 'stop' }, fail = false } = {}) {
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

test('optimizes a draft through the host llm service', async () => {
  const { ctx, calls } = mockCtx()
  const result = await optimizeDraft({ ctx, sessionId: 's1', text: '帮我写周报' })
  assert.match(result.optimizedText, /目标：写一份周报/)
  assert.deepEqual(result.changes, ['明确目标', '补充分点结构'])
  assert.deepEqual(result.critique, ['明确目标', '补充分点结构'])
  assert.equal(result.acceptance[0].text, '包含本周完成与下周计划')
  assert.equal(result.provider, 'mock-provider')
  assert.equal(result.model, 'mock-model')
  assert.equal(calls.length, 4)
  assert.equal(calls[0].options.provider, 'mock-provider')
  assert.equal(calls[1].options.system, OPTIMIZE_SYSTEM_PROMPT)
  assert.equal(calls[1].options.messages[0].role, 'user')
  assert.match(calls[1].options.messages[0].content[0].text, /帮我写周报/)
  assert.equal(calls[3].options.system, CRITIQUE_SYSTEM_PROMPT)
  assert.match(calls[3].options.messages[0].content[0].text, /--- original draft ---/)
  assert.match(calls[3].options.messages[0].content[0].text, /目标：写一份周报/)
})

test('passes rerun directions and rejected attempts into both stages', async () => {
  const { ctx, calls } = mockCtx()
  const result = await optimizeDraft({
    ctx,
    sessionId: 's1',
    text: '帮我写周报',
    direction: 'concise',
    previousAttempts: ['上一轮太长了'],
  })
  assert.equal(result.direction, 'concise')
  assert.equal(result.previousAttempts, 1)
  assert.match(calls[1].options.system, /concise — cut boilerplate/)
  assert.match(calls[3].options.system, /concise — cut boilerplate/)
  assert.match(calls[1].options.messages[0].content[0].text, /rejected result 1/)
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
  const truncated = mockCtx({ finish: { kind: 'max-tokens' } })
  await assert.rejects(() => optimizeDraft({ ctx: truncated.ctx, sessionId: 's1', text: 'hello' }), /模型输出被截断/)
})
