import assert from 'node:assert/strict'
import test from 'node:test'
import { buildSessionArchive } from '../src/host/archive.js'
import { renderJson, renderMarkdown } from '../src/host/export.js'

const record = { header: { id: 's1', createdAt: 100, cwd: 'C:\\work\\demo' } }
const archive = buildSessionArchive(record, {
  session: record.header,
  inheritedEventCount: 0,
  events: [
    { seq: 1, time: 1_700_000_000_000, type: 'session/title', data: { title: 'Demo title' } },
    { seq: 2, time: 1_700_000_100_000, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: '第一行\n第二行' }] } },
  ],
})
const items = [{ prompt: archive.prompts[0], session: archive, annotation: { favorite: true, tags: ['模板', 'copy'], note: '备注一\n备注二' } }]

test('markdown export contains text, metadata and notes', () => {
  const markdown = renderMarkdown(items, { exportedAt: 1_700_000_000_000 })
  assert.match(markdown, /# 我的提示词档案导出/)
  assert.match(markdown, /## Demo title/)
  assert.match(markdown, /第一行\n第二行/)
  assert.match(markdown, /标签：`模板` `copy`/)
  assert.match(markdown, /> 备注一\n> 备注二/)
})

test('json export round-trips prompt and annotation fields', () => {
  const parsed = JSON.parse(renderJson(items, { exportedAt: 1_700_000_000_000, filters: { q: '第一' } }))
  assert.equal(parsed.format, 'dsh-my-prompt-export')
  assert.equal(parsed.version, 1)
  assert.equal(parsed.prompts.length, 1)
  assert.equal(parsed.prompts[0].text, '第一行\n第二行')
  assert.equal(parsed.prompts[0].session.title, 'Demo title')
  assert.deepEqual(parsed.prompts[0].annotation.tags, ['模板', 'copy'])
  assert.equal(parsed.prompts[0].annotation.favorite, true)
})
