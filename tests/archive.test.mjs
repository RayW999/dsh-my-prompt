import assert from 'node:assert/strict'
import test from 'node:test'
import {
  buildFacets,
  buildSessionArchive,
  extractUserPrompt,
  parseTerms,
  queryState,
  selectPrompts,
} from '../src/host/archive.js'

function event(seq, time, type, data) {
  return { seq, time, type, data }
}

function user(seq, time, text, extra = []) {
  return event(seq, time, 'user/message', {
    id: `m${seq}`,
    role: 'user',
    source: { kind: 'user' },
    content: [{ type: 'text', text }, ...extra],
  })
}

function snapshot(id, events, extra = {}) {
  const header = { id, createdAt: 100, cwd: 'C:\\work\\alpha', ...extra.header }
  return {
    record: { header, live: false, persisted: true },
    snapshot: { session: header, inheritedEventCount: 0, events },
  }
}

test('only human-authored user messages become prompts', () => {
  assert.equal(extractUserPrompt(event(1, 1, 'user/message', { source: { kind: 'system' }, content: [{ type: 'text', text: 'injected' }] })), null)
  assert.equal(extractUserPrompt(event(2, 1, 'assistant/message', { message: { content: [{ type: 'text', text: 'reply' }] } })), null)
  assert.deepEqual(extractUserPrompt(user(3, 1, 'hello')), { text: 'hello', attachments: 0 })
  const source = { kind: 'user' }
  const prompt = { type: 'user/message', data: { source, content: [{ type: 'text', text: 'hello' }] } }
  assert.deepEqual(extractUserPrompt(prompt), { text: 'hello', attachments: 0 })
})

test('extracts text blocks and attachment counts', () => {
  const prompt = event(7, 10, 'user/message', {
    source: { kind: 'user' },
    content: [
      { type: 'text', text: 'line one' },
      { type: 'image', attachment: { attachmentId: 'sha256:x' } },
      { type: 'text', text: 'line two' },
      { type: 'file', attachment: { name: 'spec.md' } },
    ],
  })
  assert.deepEqual(extractUserPrompt(prompt), { text: 'line one\nline two', attachments: 2 })
})

test('builds a session archive, picks the latest title and skips inherited prompts', () => {
  const { record, snapshot: snap } = snapshot('s1', [
    event(1, 100, 'user/message', { source: { kind: 'user' }, content: [{ type: 'text', text: 'inherited prompt' }] }),
    event(2, 200, 'session/title', { title: 'Old title' }),
    user(3, 300, '第一行\n第二行'),
    event(4, 310, 'user/message', { source: { kind: 'system' }, content: [{ type: 'text', text: 'system injected' }] }),
    user(5, 400, 'another prompt', [{ type: 'image', attachment: { attachmentId: 'sha256:y' } }]),
    event(6, 500, 'assistant/message', { message: { content: [{ type: 'text', text: 'reply' }] } }),
    event(7, 600, 'session/title', { title: 'New title' }),
  ])
  // Mark the first event as inherited by replaying only the owned suffix.
  snap.inheritedEventCount = 1
  const archive = buildSessionArchive(record, snap)
  assert.equal(archive.title, 'New title')
  assert.equal(archive.prompts.length, 2)
  assert.deepEqual(archive.prompts.map(prompt => prompt.id), ['s1:3', 's1:5'])
  assert.deepEqual(archive.prompts.map(prompt => prompt.promptIndex), [1, 2])
  assert.equal(archive.prompts[0].text, '第一行\n第二行')
  assert.equal(archive.prompts[1].attachments, 1)
  assert.equal(archive.lastAt, 400)
})

test('sessions without human prompts produce no archive', () => {
  const { record, snapshot: snap } = snapshot('empty', [event(1, 1, 'turn/start', { turn: 1 })])
  assert.equal(buildSessionArchive(record, snap), null)
})

test('parses quoted phrases, deduplicates terms and caps the term count', () => {
  assert.deepEqual(parseTerms('  hello   world hello '), ['hello', 'world'])
  assert.deepEqual(parseTerms('"hello world" 你好 “测试 查询”'), ['hello world', '你好', '测试 查询'])
  const many = parseTerms(Array.from({ length: 20 }, (_, index) => `t${index}`).join(' '))
  assert.equal(many.length, 12)
})

function makeArchive() {
  const first = snapshot('s1', [
    event(1, 1000, 'session/title', { title: 'Alpha session' }),
    user(2, 1000, 'hello world, 你好世界'),
    user(3, 3000, 'prompt about code review and tests'),
  ])
  const second = snapshot('s2', [
    event(1, 4000, 'session/title', { title: 'Beta session' }),
    user(2, 4000, 'hello again from beta'),
  ], { header: { cwd: 'C:\\work\\beta' } })
  const a1 = buildSessionArchive(first.record, first.snapshot)
  const a2 = buildSessionArchive(second.record, second.snapshot)
  const sessions = new Map([[a1.id, a1], [a2.id, a2]])
  const annotations = new Map([
    ['s1:3', { favorite: true, tags: ['code', 'review'], note: 'use this one' }],
    ['s2:2', { favorite: false, tags: ['code'], note: '' }],
  ])
  return { sessions, annotations }
}

test('searches with AND terms and reports per-session matches', () => {
  const { sessions, annotations } = makeArchive()
  const result = selectPrompts(sessions, annotations, { q: 'hello', sort: 'newest' })
  assert.equal(result.total, 2)
  assert.equal(result.allMatchedTotal, 2)
  assert.deepEqual(result.sessions.map(session => [session.id, session.matchedCount, session.promptCount]), [
    ['s2', 1, 1], ['s1', 1, 2],
  ])
  const andResult = selectPrompts(sessions, annotations, { q: 'hello 你好', sort: 'newest' })
  assert.equal(andResult.total, 1)
  assert.equal(andResult.items[0].prompt.id, 's1:2')
  const none = selectPrompts(sessions, annotations, { q: 'hello nonexistent' })
  assert.equal(none.total, 0)
  assert.equal(none.items.length, 0)
})

test('workspace, session, favorites, tags and time filters compose', () => {
  const { sessions, annotations } = makeArchive()
  assert.equal(selectPrompts(sessions, annotations, { workspace: 'C:\\work\\beta' }).total, 1)
  assert.equal(selectPrompts(sessions, annotations, { sessionId: 's1' }).total, 2)
  assert.equal(selectPrompts(sessions, annotations, { sessionId: 's1' }).sessions.find(session => session.id === 's1').matchedCount, 2)
  assert.equal(selectPrompts(sessions, annotations, { favoriteOnly: true }).total, 1)
  assert.equal(selectPrompts(sessions, annotations, { tag: 'code' }).total, 2)
  assert.equal(selectPrompts(sessions, annotations, { from: 2000, to: 3500 }).total, 1)
  // The selected session narrows items but not the other sessions' match counters.
  const scoped = selectPrompts(sessions, annotations, { q: 'hello', sessionId: 's1' })
  assert.equal(scoped.total, 1)
  assert.equal(scoped.allMatchedTotal, 2)
  assert.equal(scoped.sessions.find(session => session.id === 's2').matchedCount, 1)
})

test('sorts newest, oldest and relevance', () => {
  const { sessions, annotations } = makeArchive()
  assert.deepEqual(selectPrompts(sessions, annotations, { sort: 'newest' }).items.map(item => item.prompt.id), ['s2:2', 's1:3', 's1:2'])
  assert.deepEqual(selectPrompts(sessions, annotations, { sort: 'oldest' }).items.map(item => item.prompt.id), ['s1:2', 's1:3', 's2:2'])
  const relevant = selectPrompts(sessions, annotations, { q: 'code', sort: 'relevance' })
  assert.equal(relevant.items[0].prompt.id, 's1:3')
})

test('pagination carries hasMore and facets', () => {
  const { sessions, annotations } = makeArchive()
  const page1 = queryState(sessions, annotations, { sort: 'newest' }, 1, 2)
  assert.equal(page1.items.length, 2)
  assert.equal(page1.hasMore, true)
  assert.equal(page1.total, 3)
  const page2 = queryState(sessions, annotations, { sort: 'newest' }, 2, 2)
  assert.equal(page2.items.length, 1)
  assert.equal(page2.hasMore, false)
  assert.deepEqual(page1.stats, { totalPrompts: 3, totalSessions: 2, favorites: 1, tags: 2, hiddenPrompts: 0, hiddenSessions: 0 })
  assert.deepEqual(page1.tagCounts, [{ tag: 'code', count: 2 }, { tag: 'review', count: 1 }])
  assert.deepEqual(page1.workspaces.map(workspace => workspace.path).sort(), ['C:\\work\\alpha', 'C:\\work\\beta'].sort())
  const facets = buildFacets(sessions, annotations)
  assert.equal(facets.stats.tags, 2)
})

test('hidden prompts are excluded from lists, stats, tag counts and workspaces', () => {
  const { sessions, annotations } = makeArchive()
  annotations.set('s1:2', { hidden: true })
  const result = selectPrompts(sessions, annotations, { sort: 'newest' })
  assert.deepEqual(result.items.map(item => item.prompt.id), ['s2:2', 's1:3'])
  assert.equal(result.sessions.find(session => session.id === 's1').promptCount, 1)
  const facets = buildFacets(sessions, annotations)
  assert.deepEqual(facets.stats, { totalPrompts: 2, totalSessions: 2, favorites: 1, tags: 2, hiddenPrompts: 1, hiddenSessions: 0 })
  assert.deepEqual(facets.tagCounts, [{ tag: 'code', count: 2 }, { tag: 'review', count: 1 }])
  assert.deepEqual(facets.workspaces, [{ path: 'C:\\work\\alpha', count: 1 }, { path: 'C:\\work\\beta', count: 1 }])
})

test('a hidden session disappears entirely and can be restored', () => {
  const { sessions, annotations } = makeArchive()
  const hiddenSessions = new Map([['s2', { hiddenAt: 1 }]])
  const result = selectPrompts(sessions, annotations, { sort: 'newest' }, hiddenSessions)
  assert.deepEqual(result.items.map(item => item.prompt.id), ['s1:3', 's1:2'])
  assert.deepEqual(result.sessions.map(session => session.id), ['s1'])
  const facets = buildFacets(sessions, annotations, hiddenSessions)
  assert.deepEqual(facets.stats, { totalPrompts: 2, totalSessions: 1, favorites: 1, tags: 2, hiddenPrompts: 1, hiddenSessions: 1 })
  assert.deepEqual(facets.workspaces, [{ path: 'C:\\work\\alpha', count: 2 }])
  assert.equal(buildFacets(sessions, annotations, new Map()).stats.hiddenPrompts, 0)
})

test('prompt-level and session-level hiding are independent layers', () => {
  const { sessions, annotations } = makeArchive()
  annotations.set('s1:2', { hidden: true })
  const hiddenSessions = new Map([['s2', { hiddenAt: 1 }]])
  const both = buildFacets(sessions, annotations, hiddenSessions)
  assert.equal(both.stats.hiddenPrompts, 2)
  assert.equal(both.stats.hiddenSessions, 1)
  assert.equal(both.stats.totalPrompts, 1)
  // Removing the session layer keeps the prompt-level hidden item hidden and restores s2.
  const afterSessionUnhide = selectPrompts(sessions, annotations, { sort: 'newest' })
  assert.deepEqual(afterSessionUnhide.items.map(item => item.prompt.id), ['s2:2', 's1:3'])
  // Removing the prompt layer while the session stays hidden restores nothing.
  const sessionOnly = new Map([['s2', { hiddenAt: 1 }]])
  const promptUnhidden = new Map(annotations)
  promptUnhidden.delete('s1:2')
  assert.equal(selectPrompts(sessions, promptUnhidden, { sort: 'newest' }, sessionOnly).total, 2)
  assert.equal(buildFacets(sessions, promptUnhidden, sessionOnly).stats.hiddenPrompts, 1)
})

test('a session with every prompt hidden is omitted from the session rail', () => {
  const { sessions, annotations } = makeArchive()
  annotations.set('s1:2', { hidden: true })
  annotations.set('s1:3', { hidden: true })
  const result = selectPrompts(sessions, annotations, { sort: 'newest' })
  assert.deepEqual(result.sessions.map(session => session.id), ['s2'])
  const facets = buildFacets(sessions, annotations)
  assert.equal(facets.stats.totalSessions, 1)
  assert.equal(facets.stats.totalPrompts, 1)
  assert.equal(facets.stats.hiddenPrompts, 2)
  assert.deepEqual(facets.workspaces, [{ path: 'C:\\work\\beta', count: 1 }])
})

test('queryState threads hiddenSessions through pagination and facets', () => {
  const { sessions, annotations } = makeArchive()
  const hiddenSessions = new Map([['s2', { hiddenAt: 1 }]])
  const state = queryState(sessions, annotations, { sort: 'newest' }, 1, 10, hiddenSessions)
  assert.equal(state.total, 2)
  assert.equal(state.stats.hiddenPrompts, 1)
  assert.equal(state.stats.hiddenSessions, 1)
  assert.deepEqual(state.sessions.map(session => session.id), ['s1'])
})

test('query syntax excludes terms and filters history by tag or session', () => {
  const { sessions, annotations } = makeArchive()
  const withoutBeta = selectPrompts(sessions, annotations, { q: '-beta' })
  assert.deepEqual(withoutBeta.items.map(item => item.prompt.id).sort(), ['s1:2', 's1:3'])
  const helloWithoutBeta = selectPrompts(sessions, annotations, { q: 'hello -beta' })
  assert.deepEqual(helloWithoutBeta.items.map(item => item.prompt.id), ['s1:2'])
  assert.deepEqual(helloWithoutBeta.terms, ['hello'])

  const byTag = selectPrompts(sessions, annotations, { q: 'tag:code -tag:review' })
  assert.deepEqual(byTag.items.map(item => item.prompt.id), ['s2:2'])
  const bySessionTitle = selectPrompts(sessions, annotations, { q: 'session:alpha' })
  assert.deepEqual(bySessionTitle.items.map(item => item.prompt.id).sort(), ['s1:2', 's1:3'])
  const excludedSession = selectPrompts(sessions, annotations, { q: '-session:beta' })
  assert.deepEqual(excludedSession.items.map(item => item.prompt.id).sort(), ['s1:2', 's1:3'])
  const byId = selectPrompts(sessions, annotations, { q: 'session:s1 "code review"' })
  assert.deepEqual(byId.items.map(item => item.prompt.id), ['s1:3'])
  // A query-level tag filter composes with the explicit dropdown filter.
  assert.equal(selectPrompts(sessions, annotations, { q: 'tag:review', tag: 'code' }).total, 1)
})

test('query syntax applies inclusive local date bounds to history prompt times', () => {
  const day = (date, hour = 12) => new Date(2026, 11, date, hour).getTime()
  const a = snapshot('s1', [
    event(1, 1000, 'session/title', { title: 'Timed alpha' }),
    user(2, day(10), 'old prompt'),
    user(3, day(15), 'target prompt'),
  ])
  const b = snapshot('s2', [
    event(1, 1000, 'session/title', { title: 'Timed beta' }),
    user(2, day(20), 'later prompt'),
  ])
  const sessions = new Map([
    ['s1', buildSessionArchive(a.record, a.snapshot)],
    ['s2', buildSessionArchive(b.record, b.snapshot)],
  ])
  const oneDay = selectPrompts(sessions, new Map(), { q: 'after:2026-12-15 before:2026-12-15' })
  assert.deepEqual(oneDay.items.map(item => item.prompt.id), ['s1:3'])
  const beforeOnly = selectPrompts(sessions, new Map(), { q: 'before:2026-12-15' })
  assert.deepEqual(beforeOnly.items.map(item => item.prompt.id), ['s1:3', 's1:2'])
  const range = selectPrompts(sessions, new Map(), { q: 'after:2026-12-11 before:2026-12-31' })
  assert.deepEqual(range.items.map(item => item.prompt.id), ['s2:2', 's1:3'])
})
