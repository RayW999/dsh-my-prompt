import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import http from 'node:http'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { apply, inject, name } from '../index.js'
import { contentHash } from '../src/host/packs.js'

function makeSessionQuery() {
  const header = { id: 's1', createdAt: 100, cwd: 'C:\\work\\demo' }
  const record = { header, live: false, persisted: true }
  const events = [
    { seq: 1, time: 1000, type: 'session/title', data: { title: 'Demo session' } },
    { seq: 2, time: 1000, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'hello alpha' }] } },
    { seq: 3, time: 2000, type: 'user/message', data: { source: { kind: 'system' }, content: [{ type: 'text', text: 'hello injected' }] } },
    { seq: 4, time: 3000, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'hello beta' }] } },
  ]
  const snapshot = { session: header, inheritedEventCount: 0, events }
  return {
    header,
    sessionQuery: {
      listSessions: async () => [record],
      readSession: async (id) => {
        if (id !== header.id) throw new Error('missing session')
        return snapshot
      },
    },
  }
}

function makeStorageDomain() {
  const maps = { annotations: new Map(), library_items: new Map(), hidden_sessions: new Map() }
  const table = name => ({
    entries: () => maps[name].entries(),
    get: key => maps[name].get(key),
    put: async (key, value) => { maps[name].set(key, value) },
    delete: async key => maps[name].delete(key),
  })
  return {
    maps,
    service: {
      open: async () => ({
        table,
        close: async () => {},
      }),
    },
  }
}

function makeDuplicateSessionQuery() {
  const records = []
  const snapshots = new Map()
  const message = (seq, time, text) => ({
    seq, time, type: 'user/message',
    data: { id: `m${seq}`, role: 'user', source: { kind: 'user' }, content: [{ type: 'text', text }] },
  })
  function add(id, title, cwd, events) {
    const header = { id, createdAt: 100, cwd, title }
    records.push({ header, live: false, persisted: true })
    snapshots.set(id, { session: header, inheritedEventCount: 0, events })
  }
  add('s1', 'Alpha session', 'C:\\work\\alpha', [
    { seq: 1, time: 900, type: 'session/title', data: { title: 'Alpha session' } },
    message(2, 1000, 'Repeat prompt\nline two'),
    message(3, 1500, '  Repeat prompt\r\nline two  '),
    message(4, 3000, 'Unique prompt'),
  ])
  add('s2', 'Beta session', 'C:\\work\\beta', [
    { seq: 1, time: 1900, type: 'session/title', data: { title: 'Beta session' } },
    message(2, 2000, 'Repeat prompt\rline two'),
    message(3, 2500, 'Unique Prompt'),
  ])
  return {
    sessionQuery: {
      listSessions: async () => records,
      readSession: async (id) => {
        if (!snapshots.has(id)) throw new Error('missing session')
        return snapshots.get(id)
      },
    },
  }
}

test('host API end to end: state, annotation, export, live update, refresh', async (t) => {
  assert.equal(name, 'dsh-my-prompt')
  assert.deepEqual(inject, ['webServer', 'sessionQuery'])
  const { sessionQuery, header } = makeSessionQuery()
  const storage = makeStorageDomain()
  const cleanups = []
  const listeners = new Map()
  let routeHandler = null
  let optimizeStage = 0
  const ctx = {
    logger: { warn() {}, error() {} },
    sessionQuery,
    get(service) {
      if (service === 'storageDomain') return storage.service
      if (service === 'llm') {
        return {
          async prepareCall(options) {
            return {
              config: { provider: options.provider, model: options.model, maxTokens: options.maxTokens },
              async *stream() {
                const reply = optimizeStage % 2 === 0
                  ? {
                      prompt: '优化后的周报',
                      rewrite_notes: ['更清晰'],
                      acceptance: [{ text: '包含下周计划' }],
                    }
                  : {
                      prompt: '自审后的周报',
                      review_notes: ['统一语气'],
                      acceptance: [{ text: '包含下周计划' }],
                    }
                optimizeStage += 1
                yield { type: 'text-delta', index: 0, text: JSON.stringify(reply) }
                yield { type: 'finish', reason: { kind: 'stop' } }
              },
            }
          },
        }
      }
      if (service === 'sessions') {
        return { get: () => ({ requestHeader: () => ({ config: { provider: 'mock-provider', model: 'mock-model' } }) }) }
      }
      return undefined
    },
    effect(fn) {
      const value = fn()
      if (typeof value === 'function') cleanups.push(value)
    },
    on(event, fn) {
      listeners.set(event, fn)
    },
    webServer: {
      register(route) {
        routeHandler = route.handler
        return () => { routeHandler = null }
      },
    },
  }
  apply(ctx)
  assert.ok(routeHandler)
  const server = http.createServer((req, res) => routeHandler(req, res, { principal: { kind: 'owner' } }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    for (const cleanup of cleanups.reverse()) await cleanup()
  })
  const base = `http://127.0.0.1:${server.address().port}/dsh-my-prompt/api`
  async function get(path) {
    const response = await fetch(`${base}${path}`)
    return { status: response.status, body: await response.json() }
  }
  async function post(path, body) {
    const response = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    return { status: response.status, body: await response.json() }
  }
  async function patch(path, body) {
    const response = await fetch(`${base}${path}`, {
      method: 'PATCH',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    return { status: response.status, body: await response.json() }
  }
  async function del(path) {
    const response = await fetch(`${base}${path}`, { method: 'DELETE' })
    return { status: response.status, body: await response.json() }
  }

  const initial = await get('/state?page=1&pageSize=10')
  assert.equal(initial.status, 200)
  assert.equal(initial.body.ok, true)
  assert.equal(initial.body.data.total, 2, 'system-injected user message must not be counted')
  assert.equal(initial.body.data.stats.totalPrompts, 2)
  assert.equal(initial.body.data.stats.totalSessions, 1)
  assert.equal(initial.body.data.storageAvailable, true)
  assert.deepEqual(initial.body.data.items.map(item => item.text), ['hello beta', 'hello alpha'])
  assert.equal(initial.body.data.sessions[0].title, 'Demo session')

  const firstId = initial.body.data.items.find(item => item.text === 'hello alpha').id
  const annotated = await post('/annotation', { id: firstId, favorite: true, tags: ['code', 'review'], note: 'keep this' })
  assert.equal(annotated.status, 200)
  assert.equal(annotated.body.data.annotation.favorite, true)
  assert.deepEqual(annotated.body.data.annotation.tags, ['code', 'review'])
  assert.equal(annotated.body.data.stats.favorites, 1)
  assert.deepEqual(annotated.body.data.tagCounts, [{ tag: 'code', count: 1 }, { tag: 'review', count: 1 }])
  assert.equal(storage.maps.annotations.size, 1)

  const filtered = await get('/state?q=hello&favorite=1&tag=code')
  assert.equal(filtered.body.data.total, 1)
  assert.equal(filtered.body.data.items[0].text, 'hello alpha')
  assert.equal(filtered.body.data.items[0].annotation.note, 'keep this')
  const excludedTerm = await get('/state?q=hello%20-beta')
  assert.equal(excludedTerm.body.data.total, 1)
  assert.equal(excludedTerm.body.data.items[0].text, 'hello alpha')
  const excludedSession = await get(`/state?q=${encodeURIComponent('-session:demo')}`)
  assert.equal(excludedSession.body.data.total, 0)
  const sessionScoped = await get(`/state?q=${encodeURIComponent('session:"demo session" hello')}`)
  assert.equal(sessionScoped.body.data.total, 2)
  const tagQuery = await get('/state?q=tag:review')
  assert.equal(tagQuery.body.data.total, 1)
  assert.equal(tagQuery.body.data.items[0].text, 'hello alpha')
  const excludedTag = await get('/state?q=-tag:review')
  assert.equal(excludedTag.body.data.total, 1)
  assert.equal(excludedTag.body.data.items[0].text, 'hello beta')

  const exported = await fetch(`${base}/export?format=md&favorite=1`)
  assert.equal(exported.status, 200)
  const markdown = await exported.text()
  assert.match(markdown, /hello alpha/)
  assert.doesNotMatch(markdown, /hello beta/)
  assert.match(markdown, /标签：`code` `review`/)
  assert.match(markdown, /> keep this/)

  // A new human message arrives live; the archive updates without a rescan.
  const live = listeners.get('session/event')
  assert.equal(typeof live, 'function')
  live({ id: 's1', header }, {
    type: 'user/message', seq: 5, time: 5000,
    data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'hello live prompt' }] },
  })
  const afterLive = await get('/state?q=hello')
  assert.equal(afterLive.body.data.total, 3)
  assert.equal(afterLive.body.data.items[0].text, 'hello live prompt')

  const refreshed = await post('/refresh', {})
  assert.equal(refreshed.status, 200)
  assert.equal(refreshed.body.data.syncing, false)
  // The scan is authoritative again: the live-only prompt is not in the fake log.
  const afterRefresh = await get('/state?q=hello')
  assert.equal(afterRefresh.body.data.total, 2)

  const bad = await post('/annotation', { id: 'missing-id', favorite: true })
  assert.equal(bad.status, 404)
  const invalid = await post('/annotation', { id: firstId, tags: 'nope' })
  assert.equal(invalid.status, 400)

  // ---- hidden prompts and sessions --------------------------------------
  const betaId = initial.body.data.items.find(item => item.text === 'hello beta').id
  const hiddenPrompt = await post('/annotation', { id: betaId, hidden: true })
  assert.equal(hiddenPrompt.status, 200)
  assert.equal(hiddenPrompt.body.data.stats.hiddenPrompts, 1)
  assert.equal(hiddenPrompt.body.data.stats.totalPrompts, 1)
  const hiddenState = await get('/state?sort=newest')
  assert.deepEqual(hiddenState.body.data.items.map(item => item.text), ['hello alpha'])
  assert.equal(hiddenState.body.data.stats.hiddenPrompts, 1)
  const hiddenExport = await fetch(`${base}/export?format=md`)
  const hiddenMarkdown = await hiddenExport.text()
  assert.doesNotMatch(hiddenMarkdown, /hello beta/)
  const hiddenList = await get('/hidden')
  assert.equal(hiddenList.body.data.prompts.length, 1)
  assert.deepEqual(hiddenList.body.data.prompts[0].hiddenBy, { prompt: true, session: false })
  assert.equal(hiddenList.body.data.sessions.length, 0)
  const unhidden = await post('/annotation', { id: betaId, hidden: false })
  assert.equal(unhidden.status, 200)
  assert.equal(unhidden.body.data.stats.totalPrompts, 2)
  assert.equal(unhidden.body.data.stats.hiddenPrompts, 0)

  const hiddenSession = await post('/hidden-session', { sessionId: 's1', hidden: true })
  assert.equal(hiddenSession.status, 200)
  assert.equal(hiddenSession.body.data.stats.hiddenSessions, 1)
  assert.equal(hiddenSession.body.data.stats.hiddenPrompts, 2)
  const emptyState = await get('/state')
  assert.equal(emptyState.body.data.total, 0)
  assert.equal(emptyState.body.data.stats.totalPrompts, 0)
  assert.equal(emptyState.body.data.sessions.length, 0)
  const hiddenSessionsList = await get('/hidden')
  assert.equal(hiddenSessionsList.body.data.sessions[0].id, 's1')
  assert.equal(hiddenSessionsList.body.data.sessions[0].promptCount, 2)

  // A prompt that arrives after the session was hidden stays hidden until unhide.
  live({ id: 's1', header }, {
    type: 'user/message', seq: 6, time: 6000,
    data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'hello while hidden' }] },
  })
  const hiddenLive = await get('/state')
  assert.equal(hiddenLive.body.data.total, 0)
  assert.equal(hiddenLive.body.data.stats.hiddenPrompts, 3)

  // Both layers on the same prompt: clearing one leaves it hidden.
  await post('/annotation', { id: 's1:2', hidden: true })
  const layered = await get('/hidden')
  const layeredPrompt = layered.body.data.prompts.find(prompt => prompt.id === 's1:2')
  assert.deepEqual(layeredPrompt.hiddenBy, { prompt: true, session: true })
  await post('/annotation', { id: 's1:2', hidden: false })
  assert.equal((await get('/state')).body.data.total, 0)
  assert.equal((await get('/state')).body.data.stats.hiddenPrompts, 3)

  await post('/hidden-session', { sessionId: 's1', hidden: false })
  const restored = await get('/state')
  assert.equal(restored.body.data.total, 3)
  assert.deepEqual(restored.body.data.items.map(item => item.text).sort(), ['hello alpha', 'hello beta', 'hello while hidden'].sort())
  const afterRestoreHidden = await get('/hidden')
  assert.equal(afterRestoreHidden.body.data.prompts.length, 0)
  assert.equal(afterRestoreHidden.body.data.sessions.length, 0)

  const missingSession = await post('/hidden-session', { sessionId: 'missing', hidden: true })
  assert.equal(missingSession.status, 404)
  const invalidHiddenSession = await post('/hidden-session', { sessionId: 's1', hidden: 'yes' })
  assert.equal(invalidHiddenSession.status, 400)

  // ---- personal prompt library -----------------------------------------
  const emptyLibrary = await get('/library?page=1&pageSize=10')
  assert.equal(emptyLibrary.status, 200)
  assert.equal(emptyLibrary.body.data.storageAvailable, true)
  assert.equal(emptyLibrary.body.data.total, 0)
  assert.deepEqual(emptyLibrary.body.data.items, [])
  assert.deepEqual(emptyLibrary.body.data.stats, { total: 0, favorites: 0, categories: 0, tags: 0 })

  const created = await post('/library', {
    title: 'My template',
    text: 'First line\nBody of the template',
    category: 'Writing',
    tags: ['weekly', '#Plan'],
    favorite: true,
    note: 'use it on Fridays',
  })
  assert.equal(created.status, 200)
  const createdItem = created.body.data.item
  assert.equal(createdItem.title, 'My template')
  assert.equal(createdItem.text, 'First line\nBody of the template')
  assert.equal(createdItem.category, 'Writing')
  assert.deepEqual(createdItem.tags, ['weekly', 'Plan'])
  assert.equal(createdItem.favorite, true)
  assert.equal(createdItem.note, 'use it on Fridays')
  assert.equal(createdItem.source, undefined)
  assert.equal(typeof createdItem.createdAt, 'number')
  assert.equal(storage.maps.library_items.size, 1)
  const libId = createdItem.id

  const searchedLibrary = await get('/library?q=weekly')
  assert.equal(searchedLibrary.body.data.total, 1)
  assert.equal(searchedLibrary.body.data.items[0].id, libId)
  assert.equal((await get('/library?q=use%20it')).body.data.total, 1)
  assert.equal((await get('/library?q=Body%20template')).body.data.total, 1)
  assert.equal((await get('/library?category=Writing&favorite=1')).body.data.total, 1)
  assert.equal((await get('/library?q=tag:PLAN')).body.data.total, 1)
  assert.equal((await get(`/library?q=${encodeURIComponent('tag:plan -Fridays')}`)).body.data.total, 0)
  assert.equal((await get(`/library?q=${encodeURIComponent('-tag:Plan template')}`)).body.data.total, 0)
  assert.equal((await get('/library?q=foo:bar')).body.data.total, 0)
  const scopedTotal = async (scope, q) => (await get(`/library?scope=${encodeURIComponent(scope)}&q=${encodeURIComponent(q)}`)).body.data.total
  assert.equal(await scopedTotal('all', 'My template'), 1)
  assert.equal(await scopedTotal('text', 'Body of the template'), 1)
  assert.equal(await scopedTotal('text', 'Fridays'), 0)
  assert.equal(await scopedTotal('note', 'Fridays'), 1)
  assert.equal(await scopedTotal('note', 'First line'), 0)
  assert.equal(await scopedTotal('tags', 'weekly'), 1)
  assert.equal(await scopedTotal('tags', 'First line'), 0)
  assert.equal(await scopedTotal('note', 'weekly'), 0)
  assert.equal(await scopedTotal('all', 'Writing'), 1)
  assert.equal(await scopedTotal('tags', 'Writing'), 0)
  assert.equal(await scopedTotal('bogus', 'weekly'), 1, 'unknown scope falls back to all')
  assert.equal(await scopedTotal(' NOTE ', 'Fridays'), 1, 'scope is trimmed and case-insensitive')
  assert.equal((await get('/library?scope=note&q=tag:plan%20Fridays')).body.data.total, 1)
  assert.equal((await get('/library?scope=note&q=tag:plan%20First')).body.data.total, 0, 'free terms stay scoped with tag filters')
  assert.equal((await get('/library?scope=tags&q=weekly&category=Writing&favorite=1')).body.data.total, 1)
  const libraryFacets = searchedLibrary.body.data
  assert.deepEqual(libraryFacets.stats, { total: 1, favorites: 1, categories: 1, tags: 2 })
  assert.deepEqual(libraryFacets.categories, [{ name: 'Writing', count: 1 }])
  assert.equal(libraryFacets.tagCounts.length, 2)

  const updated = await patch(`/library/${encodeURIComponent(libId)}`, {
    title: 'My template v2',
    favorite: false,
    tags: ['weekly'],
  })
  assert.equal(updated.status, 200)
  assert.equal(updated.body.data.item.title, 'My template v2')
  assert.equal(updated.body.data.item.favorite, false)
  assert.equal(updated.body.data.item.text, 'First line\nBody of the template')
  assert.deepEqual(updated.body.data.item.tags, ['weekly'])
  assert.ok(updated.body.data.item.updatedAt >= createdItem.createdAt)
  assert.equal((await get('/library?favorite=1')).body.data.total, 0)

  const fromPrompt = await post('/library/from-prompt', { promptId: firstId })
  assert.equal(fromPrompt.status, 200)
  assert.equal(fromPrompt.body.data.created, true)
  const fromPromptItem = fromPrompt.body.data.item
  assert.equal(fromPromptItem.text, 'hello alpha')
  assert.equal(fromPromptItem.title, 'hello alpha')
  assert.equal(fromPromptItem.category, '')
  assert.deepEqual(fromPromptItem.tags, [])
  assert.equal(fromPromptItem.favorite, false)
  assert.equal(fromPromptItem.note, '')
  assert.deepEqual(fromPromptItem.source, {
    promptId: firstId,
    sessionId: 's1',
    sessionTitle: 'Demo session',
    cwd: 'C:\\work\\demo',
    time: 1000,
    promptIndex: 1,
    seq: 2,
  })
  assert.equal(storage.maps.library_items.size, 2)
  const fromPromptAgain = await post('/library/from-prompt', { promptId: firstId })
  assert.equal(fromPromptAgain.status, 200)
  assert.equal(fromPromptAgain.body.data.created, false)
  assert.equal(fromPromptAgain.body.data.item.id, fromPromptItem.id)
  assert.equal(storage.maps.library_items.size, 2)
  // The archive annotation is not copied into the library snapshot.
  assert.equal((await get('/library?q=keep%20this')).body.data.total, 0)
  assert.equal((await get('/library?q=hello%20alpha')).body.data.total, 1)
  assert.equal((await get('/library/from-prompt')).status, 405)
  assert.equal((await post('/library/from-prompt', { promptId: 'missing' })).status, 404)

  // Library entries never appear in the archive state or export.
  const archiveAfterLibrary = await get('/state')
  assert.equal(archiveAfterLibrary.body.data.total, 3)
  assert.equal(archiveAfterLibrary.body.data.stats.favorites, 1)
  assert.ok(!archiveAfterLibrary.body.data.items.some(item => item.text === 'First line\nBody of the template'))
  const savedAlpha = archiveAfterLibrary.body.data.items.find(item => item.id === firstId)
  assert.equal(savedAlpha.saved, true)
  assert.equal(savedAlpha.savedItemId, fromPromptItem.id)
  const savedBeta = archiveAfterLibrary.body.data.items.find(item => item.text === 'hello beta')
  assert.equal(savedBeta.saved, false)
  assert.equal(savedBeta.savedItemId, null)
  const archiveMarkdown = await (await fetch(`${base}/export?format=md`)).text()
  assert.doesNotMatch(archiveMarkdown, /My template v2/)

  const libraryJsonResponse = await fetch(`${base}/library/export?format=json`)
  assert.equal(libraryJsonResponse.status, 200)
  const libraryJson = await libraryJsonResponse.json()
  assert.equal(libraryJson.format, 'dsh-my-prompt-library')
  assert.equal(libraryJson.version, 1)
  assert.equal(libraryJson.items.length, 2)
  assert.equal(libraryJson.items.find(item => item.id === fromPromptItem.id).source.sessionTitle, 'Demo session')
  const libraryMd = await (await fetch(`${base}/library/export?format=md&q=hello%20alpha`)).text()
  assert.match(libraryMd, /hello alpha/)
  assert.match(libraryMd, /来源：Demo session/)
  assert.doesNotMatch(libraryMd, /My template v2/)
  const noteExport = await (await fetch(`${base}/library/export?format=md&q=Fridays&scope=note`)).text()
  assert.match(noteExport, /My template v2/)
  assert.doesNotMatch(noteExport, /hello alpha/)
  const textOnlyExport = JSON.parse(await (await fetch(`${base}/library/export?format=json&q=Fridays&scope=text`)).text())
  assert.equal(textOnlyExport.items.length, 0)

  // Import conflict: ask first, then skip or overwrite. A new id is added either way.
  const importPayload = JSON.parse(JSON.stringify(libraryJson))
  importPayload.items[0].title = 'Overwritten title'
  importPayload.items.push({
    id: 'imported-new',
    title: 'Imported new',
    text: 'Imported body',
    createdAt: 7777,
    updatedAt: 7777,
    category: 'Imported',
    tags: ['imported'],
    favorite: false,
    note: '',
  })
  const askImport = await post('/library/import', importPayload)
  assert.equal(askImport.status, 200)
  assert.equal(askImport.body.data.needsConflictChoice, true)
  assert.equal(askImport.body.data.conflicts.length, 2)
  assert.equal(askImport.body.data.imported, 0)
  assert.equal(askImport.body.data.total, 3)
  assert.equal((await get('/library')).body.data.total, 2)
  const skipImport = await post('/library/import?onConflict=skip', importPayload)
  assert.equal(skipImport.status, 200)
  assert.equal(skipImport.body.data.needsConflictChoice, false)
  assert.equal(skipImport.body.data.imported, 1)
  assert.equal(skipImport.body.data.skipped, 2)
  assert.equal((await get('/library')).body.data.total, 3)
  assert.equal((await get('/library?q=Overwritten')).body.data.total, 0)
  assert.equal((await get('/library?q=Imported%20new')).body.data.total, 1)
  const overwriteImport = await post('/library/import?onConflict=overwrite', importPayload)
  assert.equal(overwriteImport.status, 200)
  assert.equal(overwriteImport.body.data.imported, 3)
  assert.equal(overwriteImport.body.data.skipped, 0)
  assert.equal((await get('/library?q=Overwritten')).body.data.total, 1)
  assert.equal((await get('/library')).body.data.total, 3)

  const pageLibrary = await get('/library?page=1&pageSize=1&sort=title')
  assert.equal(pageLibrary.body.data.items.length, 1)
  assert.equal(pageLibrary.body.data.total, 3)
  assert.equal(pageLibrary.body.data.hasMore, true)
  const pageTwoLibrary = await get('/library?page=2&pageSize=1&sort=title')
  assert.equal(pageTwoLibrary.body.data.items.length, 1)
  assert.equal(pageTwoLibrary.body.data.hasMore, true)

  const deleted = await del('/library/imported-new')
  assert.equal(deleted.status, 200)
  assert.equal(deleted.body.data.deleted, true)
  assert.equal((await get('/library')).body.data.total, 2)
  assert.equal((await del('/library/imported-new')).status, 404)

  const invalidCreate = await post('/library', { title: 'x', text: 'y', extra: true })
  assert.equal(invalidCreate.status, 400)
  const invalidPatch = await patch(`/library/${encodeURIComponent(libId)}`, { id: 'other' })
  assert.equal(invalidPatch.status, 400)
  const invalidImport = await post('/library/import', { format: 'nope' })
  assert.equal(invalidImport.status, 400)
  const missingPatch = await patch('/library/missing', { favorite: true })
  assert.equal(missingPatch.status, 404)

  // Library edits do not touch archive annotations or session data.
  const finalState = await get('/state')
  assert.equal(finalState.body.data.total, 3)
  assert.equal(finalState.body.data.stats.favorites, 1)
  assert.equal(finalState.body.data.items.find(item => item.id === firstId).annotation.note, 'keep this')
  assert.equal(storage.maps.library_items.size, 2)

  // ---- built-in curated prompt packs -----------------------------------
  const packList = await get('/packs')
  assert.equal(packList.status, 200)
  assert.equal(packList.body.data.searchVersion, 2)
  assert.equal(packList.body.data.packs.length, 15)
  assert.equal(packList.body.data.packs[0].id, 'requirements-zh')
  assert.equal(packList.body.data.packs[0].language, 'zh')
  assert.equal(packList.body.data.packs[0].itemCount, 30)
  assert.equal(packList.body.data.packs[0].source.repository, 'RayW999/dsh-my-prompt')
  assert.equal(packList.body.data.packs[0].source.license, 'MIT')
  assert.equal(packList.body.data.packs[0].items, undefined)
  assert.equal(packList.body.data.packs[4].id, 'design-zh')
  assert.equal(packList.body.data.packs[4].itemCount, 30)
  assert.equal(packList.body.data.packs[5].id, 'planning-zh')
  assert.equal(packList.body.data.packs[5].itemCount, 30)
  assert.ok(packList.body.data.packs[5].aliases.includes('规划'))
  assert.equal(packList.body.data.packs[11].id, 'template-zh')
  assert.equal(packList.body.data.packs[12].id, 'writing-frameworks-zh')
  assert.equal(packList.body.data.packs[12].itemCount, 22)
  assert.ok(packList.body.data.packs[12].aliases.includes('SCQA'))
  assert.equal(packList.body.data.packs[13].id, 'open-zh')
  assert.equal(packList.body.data.packs[13].itemCount, 2171)
  assert.equal(packList.body.data.packs[14].id, 'langgpt-zh')
  assert.equal(packList.body.data.packs[14].itemCount, 11)
  assert.equal(packList.body.data.packs[14].source.license, 'Apache-2.0')

  const openFirst = await get('/packs/open-zh?pageSize=40')
  assert.equal(openFirst.status, 200)
  assert.equal(openFirst.body.data.total, 2171)
  assert.equal(openFirst.body.data.items.length, 40)
  assert.equal(openFirst.body.data.hasMore, true)
  assert.equal(openFirst.body.data.matchedItemIds.length, 2171)
  const openSecond = await get('/packs/open-zh?page=2&pageSize=40')
  assert.equal(openSecond.body.data.page, 2)
  assert.notEqual(openSecond.body.data.items[0].id, openFirst.body.data.items[0].id)

  const packFull = await get('/packs/writing-zh')
  assert.equal(packFull.status, 200)
  assert.equal(packFull.body.data.total, 28)
  assert.equal(packFull.body.data.items.length, 28)
  assert.equal(packFull.body.data.name, '写作表达 · 改写、结构与文档')
  const packFiltered = await get(`/packs/writing-zh?q=README&category=${encodeURIComponent('技术文档')}`)
  assert.equal(packFiltered.body.data.total, 1)
  assert.equal(packFiltered.body.data.items[0].id, 'writing-readme')
  const frameworksPack = await get('/packs/writing-frameworks-zh')
  assert.equal(frameworksPack.status, 200)
  assert.equal(frameworksPack.body.data.total, 22)
  assert.equal(frameworksPack.body.data.name, '写作框架 · 20 套经典写法与改稿主编')
  assert.equal(frameworksPack.body.data.categories.length, 5)
  const frameworkSearch = await get(`/packs/search?q=${encodeURIComponent('SCQA')}`)
  assert.equal(frameworkSearch.status, 200)
  assert.equal(frameworkSearch.body.data.items[0].packId, 'writing-frameworks-zh')
  assert.equal(frameworkSearch.body.data.items[0].id, 'wf-scqa')
  assert.equal((await get('/packs/missing')).status, 404)

  const grillSearch = await get('/packs/search?q=grill-me')
  assert.equal(grillSearch.status, 200)
  assert.ok(grillSearch.body.data.total >= 2)
  assert.ok(grillSearch.body.data.items.some(item => item.id === 'brain-grill-me' && item.packId === 'brainstorm-zh'))
  assert.ok(grillSearch.body.data.items.some(item => item.id === 'req-grill-me' && item.packId === 'requirements-zh'))
  assert.equal(grillSearch.body.data.items[0].packName.includes('头脑风暴') || grillSearch.body.data.items[0].packName.includes('写需求'), true)
  const reviewSearch = await get(`/packs/search?q=${encodeURIComponent('代码审查')}`)
  assert.equal(reviewSearch.status, 200)
  assert.ok(reviewSearch.body.data.total > 0)
  assert.equal(reviewSearch.body.data.items[0].packId, 'code-zh')
  assert.equal(reviewSearch.body.data.items[0].packName, '代码审查 · 工程质检与排障')
  const emptyPackSearch = await get('/packs/search?q=')
  assert.equal(emptyPackSearch.status, 200)
  assert.equal(emptyPackSearch.body.data.total, 0)
  assert.deepEqual(emptyPackSearch.body.data.items, [])
  const multiSearch = await get(`/packs/search?q=${encodeURIComponent('设计、计划、头脑风暴、规划')}`)
  assert.equal(multiSearch.status, 200)
  assert.deepEqual(multiSearch.body.data.terms, ['设计', '计划', '头脑风暴', '规划'])
  assert.deepEqual(multiSearch.body.data.scenes.map(scene => scene.id), ['design-zh', 'planning-zh', 'brainstorm-zh'])
  assert.ok(multiSearch.body.data.total > 0)
  assert.equal(new Set(multiSearch.body.data.items.slice(0, 12).map(item => item.packId)).size, 3)
  for (const q of ['做设计', '设计一个系统', '怎么规划', '做计划']) {
    const natural = await get(`/packs/search?q=${encodeURIComponent(q)}`)
    assert.equal(natural.status, 200)
    assert.ok(natural.body.data.total > 0, q)
    assert.equal(natural.body.data.scenes[0].id, q.includes('设计') ? 'design-zh' : 'planning-zh', q)
    assert.equal(natural.body.data.items[0].packId, q.includes('设计') ? 'design-zh' : 'planning-zh', q)
  }

  const packImport = await post('/library/from-pack', {
    packId: 'writing-zh',
    itemIds: ['writing-title-options', 'writing-proofreader'],
  })
  assert.equal(packImport.status, 200)
  assert.equal(packImport.body.data.created, 2)
  assert.equal(packImport.body.data.updated, 0)
  assert.equal(packImport.body.data.skipped, 0)
  assert.equal(packImport.body.data.total, 2)
  assert.equal(storage.maps.library_items.size, 4)
  const packImportAgain = await post('/library/from-pack', {
    packId: 'writing-zh',
    itemIds: ['writing-title-options', 'writing-proofreader'],
  })
  assert.equal(packImportAgain.body.data.created, 0)
  assert.equal(packImportAgain.body.data.skipped, 2)
  assert.equal(storage.maps.library_items.size, 4)
  const importedPackSearch = await get(`/library?q=${encodeURIComponent('标题候选')}`)
  assert.equal(importedPackSearch.body.data.total, 1)
  assert.equal(importedPackSearch.body.data.items[0].sourcePack.id, 'writing-zh')
  assert.equal(importedPackSearch.body.data.items[0].sourcePack.version, '1.0.0')
  assert.equal(importedPackSearch.body.data.items[0].sourcePack.itemId, 'writing-title-options')
  assert.equal(importedPackSearch.body.data.items[0].sourcePack.hash, contentHash(packFull.body.data.items.find(item => item.id === 'writing-title-options')))
  assert.equal(importedPackSearch.body.data.items[0].sourcePackName, '写作表达 · 改写、结构与文档')
  assert.equal(importedPackSearch.body.data.items[0].updateAvailable, undefined)
  assert.equal(importedPackSearch.body.data.items[0].edited, undefined)

  // Simulate a pack update: old copies point at an old hash. One is untouched,
  // the other has been edited by the user.
  const packItem = packFull.body.data.items.find(item => item.id === 'writing-copy-edit')
  const packFields = {
    title: packItem.title, text: packItem.text, category: packItem.category, tags: packItem.tags, note: packItem.note,
  }
  const oldFields = { ...packFields, title: '旧版标题' }
  const oldHash = contentHash(oldFields)
  const oldRef = { id: 'writing-zh', version: '1.0.0', itemId: 'writing-copy-edit', hash: oldHash }
  const oldImport = await post('/library/import', [
    { id: 'old-unmodified', ...oldFields, createdAt: 10, updatedAt: 10, favorite: false, sourcePack: oldRef },
    { id: 'old-edited', ...oldFields, title: '用户改过的标题', createdAt: 10, updatedAt: 10, favorite: false, sourcePack: oldRef },
  ])
  assert.equal(oldImport.status, 200)
  assert.equal(oldImport.body.data.imported, 2)
  assert.equal(storage.maps.library_items.size, 6)
  const oldUnmodifiedView = await get('/library?q=%E6%97%A7%E7%89%88%E6%A0%87%E9%A2%98')
  assert.equal(oldUnmodifiedView.body.data.total, 1)
  assert.equal(oldUnmodifiedView.body.data.items[0].id, 'old-unmodified')
  assert.equal(oldUnmodifiedView.body.data.items[0].updateAvailable, true)
  assert.equal(oldUnmodifiedView.body.data.items[0].edited, undefined)
  const oldEditedView = await get('/library?q=%E7%94%A8%E6%88%B7%E6%94%B9%E8%BF%87')
  assert.equal(oldEditedView.body.data.total, 1)
  assert.equal(oldEditedView.body.data.items[0].id, 'old-edited')
  assert.equal(oldEditedView.body.data.items[0].edited, true)
  assert.equal(oldEditedView.body.data.items[0].updateAvailable, undefined)

  const packUpdate = await post('/library/from-pack', {
    packId: 'writing-zh',
    itemIds: ['writing-copy-edit'],
    update: true,
  })
  assert.equal(packUpdate.status, 200)
  assert.equal(packUpdate.body.data.created, 0)
  assert.equal(packUpdate.body.data.updated, 1)
  assert.equal(packUpdate.body.data.edited, 1)
  assert.equal(packUpdate.body.data.skipped, 1)
  const updatedCopy = await get(`/library?q=${encodeURIComponent('精修改写')}`)
  const updatedItem = updatedCopy.body.data.items.find(item => item.id === 'old-unmodified')
  assert.ok(updatedItem)
  assert.equal(updatedItem.title, packItem.title)
  assert.equal(updatedItem.sourcePack.version, '1.0.0')
  assert.equal(updatedItem.sourcePack.hash, contentHash(packItem))
  assert.equal(updatedItem.updateAvailable, undefined)
  const editedStill = await get('/library?q=%E7%94%A8%E6%88%B7%E6%94%B9%E8%BF%87')
  assert.equal(editedStill.body.data.items[0].title, '用户改过的标题')
  assert.equal(editedStill.body.data.items[0].edited, true)
  assert.equal(storage.maps.library_items.size, 6)

  const invalidPackImport = await post('/library/from-pack', { packId: 'missing' })
  assert.equal(invalidPackImport.status, 404)
  const invalidPackItems = await post('/library/from-pack', { packId: 'writing-zh', itemIds: ['missing'] })
  assert.equal(invalidPackItems.status, 400)
  const emptyPackItems = await post('/library/from-pack', { packId: 'writing-zh', itemIds: [] })
  assert.equal(emptyPackItems.status, 400)
  const invalidUpdateFlag = await post('/library/from-pack', { packId: 'writing-zh', update: 'yes' })
  assert.equal(invalidUpdateFlag.status, 400)

  // ---- input-box prompt optimization ------------------------------------
  const optimized = await post('/optimize', { sessionId: 's1', text: '帮我写周报' })
  assert.equal(optimized.status, 200)
  assert.equal(optimized.body.data.optimizedText, '自审后的周报')
  assert.deepEqual(optimized.body.data.changes, ['更清晰'])
  assert.deepEqual(optimized.body.data.critique, ['统一语气'])
  assert.deepEqual(optimized.body.data.acceptance, [{ text: '包含下周计划' }])
  assert.equal(optimized.body.data.provider, 'mock-provider')
  assert.equal(optimized.body.data.model, 'mock-model')
  const emptyOptimize = await post('/optimize', { sessionId: 's1', text: '   ' })
  assert.equal(emptyOptimize.status, 400)
  assert.equal(emptyOptimize.body.error.code, 'optimize_empty')
})

test('merged history groups duplicates over HTTP, overlays saved state and exports every occurrence', async (t) => {
  const { sessionQuery } = makeDuplicateSessionQuery()
  const storage = makeStorageDomain()
  const cleanups = []
  const listeners = new Map()
  let routeHandler = null
  const ctx = {
    logger: { warn() {}, error() {} },
    sessionQuery,
    get(service) { return service === 'storageDomain' ? storage.service : undefined },
    effect(fn) {
      const value = fn()
      if (typeof value === 'function') cleanups.push(value)
    },
    on(event, fn) { listeners.set(event, fn) },
    webServer: {
      register(route) {
        routeHandler = route.handler
        return () => { routeHandler = null }
      },
    },
  }
  apply(ctx)
  const server = http.createServer((req, res) => routeHandler(req, res, { principal: { kind: 'owner' } }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    for (const cleanup of cleanups.reverse()) await cleanup()
  })
  const base = `http://127.0.0.1:${server.address().port}/dsh-my-prompt/api`
  async function getJson(path) {
    const response = await fetch(`${base}${path}`)
    return { status: response.status, body: await response.json() }
  }
  async function postJson(path, body) {
    const response = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    return { status: response.status, body: await response.json() }
  }

  const raw = await getJson('/state')
  assert.equal(raw.status, 200)
  assert.equal(raw.body.data.merged, false)
  assert.equal(raw.body.data.total, 5)
  assert.equal(raw.body.data.occurrenceTotal, 5)
  assert.equal(raw.body.data.items.some(item => item.occurrences !== undefined), false)
  const truthyDedupe = await getJson('/state?dedupe=true')
  assert.equal(truthyDedupe.body.data.merged, false)
  assert.equal(truthyDedupe.body.data.total, 5)

  const merged = await getJson('/state?dedupe=1')
  assert.equal(merged.status, 200)
  assert.equal(merged.body.data.merged, true)
  assert.equal(merged.body.data.total, 3)
  assert.equal(merged.body.data.allMatchedTotal, 3)
  assert.equal(merged.body.data.occurrenceTotal, 5)
  assert.equal(merged.body.data.allOccurrenceTotal, 5)
  assert.equal(merged.body.data.stats.totalPrompts, 5)
  assert.deepEqual(merged.body.data.items.map(item => item.id), ['s1:4', 's2:3', 's2:2'])
  const repeated = merged.body.data.items[2]
  assert.deepEqual(repeated.occurrences.map(item => item.id), ['s2:2', 's1:3', 's1:2'])
  assert.deepEqual(repeated.occurrences.map(item => item.text), [
    'Repeat prompt\rline two', '  Repeat prompt\r\nline two  ', 'Repeat prompt\nline two',
  ])
  assert.deepEqual(merged.body.data.sessions.map(session => [session.id, session.matchedCount]), [
    ['s1', 2], ['s2', 2],
  ])

  const page2 = await getJson('/state?dedupe=1&page=2&pageSize=2')
  assert.equal(page2.body.data.total, 3)
  assert.equal(page2.body.data.items.length, 1)
  assert.equal(page2.body.data.items[0].id, 's2:2')
  assert.equal(page2.body.data.items[0].occurrences.length, 3)
  assert.equal(page2.body.data.hasMore, false)

  const alphaOnly = await getJson('/state?dedupe=1&sessionId=s1&sort=oldest')
  assert.equal(alphaOnly.body.data.total, 2)
  assert.equal(alphaOnly.body.data.allMatchedTotal, 3)
  assert.equal(alphaOnly.body.data.occurrenceTotal, 3)
  assert.equal(alphaOnly.body.data.allOccurrenceTotal, 5)
  assert.deepEqual(alphaOnly.body.data.items.map(item => item.id), ['s1:2', 's1:4'])
  assert.deepEqual(alphaOnly.body.data.items[0].occurrences.map(item => item.id), ['s1:2', 's1:3'])

  const exportResponse = await fetch(`${base}/export?format=json&dedupe=1&sort=oldest`)
  assert.equal(exportResponse.status, 200)
  const exported = await exportResponse.json()
  assert.equal(exported.prompts.length, 5, 'export ignores view-only merge')
  assert.deepEqual(exported.prompts.map(item => item.id), ['s1:2', 's1:3', 's2:2', 's2:3', 's1:4'])
  assert.equal(exported.prompts.some(item => item.occurrences !== undefined), false)
  assert.equal(exported.filters.dedupe, false)
  const exportMarkdownResponse = await fetch(`${base}/export?format=md&dedupe=1`)
  assert.equal(exportMarkdownResponse.status, 200)
  const exportedMarkdown = await exportMarkdownResponse.text()
  assert.equal((exportedMarkdown.match(/Repeat prompt/g) || []).length, 3)

  const savedResponse = await postJson('/library/from-prompt', { promptId: 's1:2' })
  assert.equal(savedResponse.status, 200)
  const savedItemId = savedResponse.body.data.item.id
  const afterSave = await getJson('/state?dedupe=1')
  const savedGroup = afterSave.body.data.items.find(item => item.id === 's2:2')
  assert.equal(savedGroup.saved, false)
  assert.equal(savedGroup.savedItemId, null)
  assert.equal(savedGroup.occurrences.find(item => item.id === 's1:2').saved, true)
  assert.equal(savedGroup.occurrences.find(item => item.id === 's1:2').savedItemId, savedItemId)
  assert.equal(savedGroup.occurrences.find(item => item.id === 's1:3').saved, false)
  const oldestSaved = await getJson('/state?dedupe=1&sort=oldest')
  const primarySaved = oldestSaved.body.data.items[0]
  assert.equal(primarySaved.id, 's1:2')
  assert.equal(primarySaved.saved, true)
  assert.equal(primarySaved.savedItemId, savedItemId)

  const hidden = await postJson('/annotation', { id: 's2:2', hidden: true })
  assert.equal(hidden.status, 200)
  const afterHide = await getJson('/state?dedupe=1')
  assert.equal(afterHide.body.data.total, 3)
  assert.equal(afterHide.body.data.occurrenceTotal, 4)
  assert.equal(afterHide.body.data.allOccurrenceTotal, 4)
  const hiddenGroup = afterHide.body.data.items.find(item => item.id === 's1:3')
  assert.deepEqual(hiddenGroup.occurrences.map(item => item.id), ['s1:3', 's1:2'])
  assert.equal(hiddenGroup.saved, false)
  assert.equal(hiddenGroup.occurrences.find(item => item.id === 's1:2').saved, true)
  assert.equal(afterHide.body.data.sessions.find(session => session.id === 's2').matchedCount, 1)
  const repeatAfterHide = await getJson('/state?dedupe=1&q=repeat')
  assert.equal(repeatAfterHide.body.data.total, 1)
  assert.equal(repeatAfterHide.body.data.occurrenceTotal, 2)
  assert.equal(repeatAfterHide.body.data.allOccurrenceTotal, 2)
  assert.deepEqual(repeatAfterHide.body.data.sessions.map(session => [session.id, session.matchedCount]), [
    ['s1', 1], ['s2', 0],
  ])

  const off = await getJson('/state?dedupe=0')
  assert.equal(off.body.data.merged, false)
  assert.equal(off.body.data.total, 4)
  assert.equal(off.body.data.items.some(item => item.occurrences !== undefined), false)
})

test('legacy archive favorites, tags and notes migrate into the unified saved collection', async (t) => {
  const { sessionQuery } = makeSessionQuery()
  const storage = makeStorageDomain()
  storage.maps.annotations.set('s1:2', {
    favorite: true, tags: ['alpha', 'beta'], note: 'legacy note', hidden: false, updatedAt: 1,
  })
  storage.maps.annotations.set('s1:4', {
    favorite: false, tags: ['gamma'], note: '', hidden: true, updatedAt: 1,
  })
  storage.maps.library_items.set('existing', {
    id: 'existing',
    title: 'Existing copy',
    text: 'hello alpha',
    createdAt: 1,
    updatedAt: 1,
    category: '',
    tags: ['beta'],
    favorite: true,
    note: '',
    source: {
      promptId: 's1:2', sessionId: 's1', sessionTitle: 'Demo session', cwd: 'C:\\work\\demo',
      time: 1000, promptIndex: 1, seq: 2,
    },
  })
  const cleanups = []
  const listeners = new Map()
  let routeHandler = null
  const ctx = {
    logger: { warn() {}, error() {} },
    sessionQuery,
    get(service) { return service === 'storageDomain' ? storage.service : undefined },
    effect(fn) { const value = fn(); if (typeof value === 'function') cleanups.push(value) },
    on(event, fn) { listeners.set(event, fn) },
    webServer: { register(route) { routeHandler = route.handler; return () => { routeHandler = null } } },
  }
  apply(ctx)
  const server = http.createServer((req, res) => routeHandler(req, res, { principal: { kind: 'owner' } }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    for (const cleanup of cleanups.reverse()) await cleanup()
  })
  const base = `http://127.0.0.1:${server.address().port}/dsh-my-prompt/api`
  const state = await (await fetch(`${base}/state`)).json()
  assert.equal(state.ok, true)

  assert.equal(storage.maps.library_items.size, 2)
  const existing = storage.maps.library_items.get('existing')
  assert.deepEqual(existing.tags, ['beta', 'alpha'])
  assert.equal(existing.note, 'legacy note')
  assert.equal(existing.favorite, true)
  const migrated = [...storage.maps.library_items.values()].find(item => item.id !== 'existing')
  assert.equal(migrated.source.promptId, 's1:4')
  assert.equal(migrated.source.seq, 4)
  assert.deepEqual(migrated.tags, ['gamma'])
  assert.equal(migrated.note, '')
  assert.equal(migrated.favorite, false)

  assert.equal(storage.maps.annotations.has('s1:2'), false)
  const hiddenAnnotation = storage.maps.annotations.get('s1:4')
  assert.equal(hiddenAnnotation.hidden, true)
  assert.equal(hiddenAnnotation.favorite, false)
  assert.deepEqual(hiddenAnnotation.tags, [])
  assert.equal(hiddenAnnotation.note, '')

  const savedAlpha = state.data.items.find(item => item.id === 's1:2')
  assert.equal(savedAlpha.saved, true)
  assert.equal(savedAlpha.savedItemId, 'existing')
  const library = await (await fetch(`${base}/library?pageSize=100`)).json()
  assert.equal(library.data.total, 2)
})

test('host instruction API: validate targets, persist edits, reject stale hashes and delete safely', async (t) => {
  const root = await mkdtemp(path.join(tmpdir(), 'dsh-my-prompt-http-instr-'))
  const home = path.join(root, 'home')
  const dshHome = path.join(home, '.dsh')
  const agentsHome = path.join(home, '.agents')
  const project = path.join(root, 'project')
  const app = path.join(project, 'packages', 'app')
  await mkdir(path.join(project, '.git'), { recursive: true })
  await mkdir(app, { recursive: true })
  await mkdir(dshHome, { recursive: true })
  await mkdir(agentsHome, { recursive: true })
  await writeFile(path.join(dshHome, 'AGENTS.md'), '# Global\n')
  await writeFile(path.join(project, 'AGENTS.md'), '# Root\n')
  await writeFile(path.join(app, 'AGENTS.md'), '# App\n')

  const previousDshHome = process.env.DSH_HOME
  const previousAgentsHome = process.env.DSH_AGENTS_HOME
  process.env.DSH_HOME = dshHome
  process.env.DSH_AGENTS_HOME = agentsHome

  const header = { id: 'instr-s1', createdAt: 100, cwd: app }
  const record = { header, live: false, persisted: true }
  const snapshot = {
    session: header,
    inheritedEventCount: 0,
    events: [{ seq: 1, time: 1000, type: 'user/message', data: { source: { kind: 'user' }, content: [{ type: 'text', text: 'hello instructions' }] } }],
  }
  const sessionQuery = {
    listSessions: async () => [record],
    readSession: async () => snapshot,
  }
  const storage = makeStorageDomain()
  const cleanups = []
  let routeHandler = null
  const ctx = {
    logger: { warn() {}, error() {} },
    sessionQuery,
    get(service) {
      if (service === 'storageDomain') return storage.service
      return undefined
    },
    effect(fn) {
      const value = fn()
      if (typeof value === 'function') cleanups.push(value)
    },
    on() {},
    webServer: {
      register(route) {
        routeHandler = route.handler
        return () => { routeHandler = null }
      },
    },
  }
  apply(ctx)
  assert.ok(routeHandler)
  const server = http.createServer((req, res) => routeHandler(req, res, { principal: { kind: 'owner' } }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(async () => {
    await new Promise(resolve => server.close(resolve))
    for (const cleanup of cleanups.reverse()) await cleanup()
    if (previousDshHome === undefined) delete process.env.DSH_HOME
    else process.env.DSH_HOME = previousDshHome
    if (previousAgentsHome === undefined) delete process.env.DSH_AGENTS_HOME
    else process.env.DSH_AGENTS_HOME = previousAgentsHome
    await rm(root, { recursive: true, force: true })
  })
  const base = `http://127.0.0.1:${server.address().port}/dsh-my-prompt/api`
  async function request(method, pathname, body) {
    const response = await fetch(`${base}${pathname}`, {
      method,
      headers: body === undefined ? undefined : { 'content-type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    return { status: response.status, body: await response.json() }
  }

  const state = await request('GET', '/instructions')
  assert.equal(state.status, 200)
  assert.equal(state.body.ok, true)
  assert.equal(state.body.data.selected.root, project)
  assert.equal(state.body.data.selected.cwd, app)
  assert.equal(state.body.data.global.files.find(file => file.target.home === 'dsh').content, '# Global\n')
  assert.equal(state.body.data.global.files.find(file => file.target.home === 'dsh').scope, 'global')
  assert.equal(state.body.data.global.files.find(file => file.target.home === 'agents').exists, false)

  const target = { scope: 'project', root: project, cwd: app, directory: 'packages/app', fileName: 'AGENTS.local.md' }
  const created = await request('PUT', '/instructions/file', {
    target,
    content: '# App local\nLocal HTTP edit.\n',
    baseHash: null,
  })
  assert.equal(created.status, 200)
  assert.equal(created.body.data.created, true)
  assert.equal(created.body.data.displayPath, 'packages/app/AGENTS.local.md')
  assert.equal(await readFile(path.join(app, 'AGENTS.local.md'), 'utf8'), '# App local\nLocal HTTP edit.\n')

  // The target now exists: creating with a null base hash and saving with a
  // stale hash are both conflicts and must leave disk untouched.
  const nullHashConflict = await request('PUT', '/instructions/file', {
    target,
    content: 'must not overwrite',
    baseHash: null,
  })
  assert.equal(nullHashConflict.status, 409)
  assert.equal(nullHashConflict.body.error.code, 'conflict')
  const staleConflict = await request('PUT', '/instructions/file', {
    target,
    content: 'must not overwrite',
    baseHash: '0'.repeat(64),
  })
  assert.equal(staleConflict.status, 409)
  assert.equal(await readFile(path.join(app, 'AGENTS.local.md'), 'utf8'), '# App local\nLocal HTTP edit.\n')

  const afterCreate = await request('GET', `/instructions?project=${encodeURIComponent(project)}&cwd=${encodeURIComponent(app)}`)
  const appDir = afterCreate.body.data.selected.chain.find(entry => entry.isCwd)
  const savedFile = appDir.files.find(file => file.fileName === 'AGENTS.local.md')
  assert.equal(savedFile.exists, true)
  assert.equal(savedFile.scope, 'project')
  assert.equal(savedFile.editable, true)
  assert.ok(savedFile.effectiveOrder > 0)

  const saved = await request('PUT', '/instructions/file', {
    target,
    content: '# App local\nUpdated through the API.\n',
    baseHash: savedFile.baseHash,
  })
  assert.equal(saved.status, 200)
  assert.equal(saved.body.data.created, false)
  assert.notEqual(saved.body.data.baseHash, savedFile.baseHash)
  assert.equal(await readFile(path.join(app, 'AGENTS.local.md'), 'utf8'), '# App local\nUpdated through the API.\n')

  // Only validated files and directories are writable.
  const invalidFile = await request('PUT', '/instructions/file', {
    target: { ...target, fileName: 'README.md' },
    content: 'nope',
    baseHash: null,
  })
  assert.equal(invalidFile.status, 400)
  assert.equal(invalidFile.body.error.code, 'invalid_file')
  const invalidDirectory = await request('PUT', '/instructions/file', {
    target: { ...target, directory: 'packages/elsewhere', fileName: 'AGENTS.md' },
    content: 'nope',
    baseHash: null,
  })
  assert.equal(invalidDirectory.status, 400)
  assert.equal(invalidDirectory.body.error.code, 'invalid_target')
  const wrongMethod = await request('POST', '/instructions/file', { target, content: 'x', baseHash: null })
  assert.equal(wrongMethod.status, 405)

  const badDelete = await request('DELETE', '/instructions/file', { target, baseHash: '0'.repeat(64) })
  assert.equal(badDelete.status, 409)
  assert.equal(await readFile(path.join(app, 'AGENTS.local.md'), 'utf8'), '# App local\nUpdated through the API.\n')
  const deleted = await request('DELETE', '/instructions/file', { target, baseHash: saved.body.data.baseHash })
  assert.equal(deleted.status, 200)
  assert.equal(deleted.body.data.deleted, true)
  await assert.rejects(() => readFile(path.join(app, 'AGENTS.local.md'), 'utf8'))
  const missingDelete = await request('DELETE', '/instructions/file', { target, baseHash: saved.body.data.baseHash })
  assert.equal(missingDelete.status, 404)
  assert.equal(missingDelete.body.error.code, 'not_found')
})
