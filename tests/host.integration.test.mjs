import assert from 'node:assert/strict'
import http from 'node:http'
import test from 'node:test'
import { apply, inject, name } from '../index.js'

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

test('host API end to end: state, annotation, export, live update, refresh', async (t) => {
  assert.equal(name, 'dsh-my-prompt')
  assert.deepEqual(inject, ['webServer', 'sessionQuery'])
  const { sessionQuery, header } = makeSessionQuery()
  const storage = makeStorageDomain()
  const cleanups = []
  const listeners = new Map()
  let routeHandler = null
  const ctx = {
    logger: { warn() {}, error() {} },
    sessionQuery,
    get(service) {
      return service === 'storageDomain' ? storage.service : undefined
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
})
