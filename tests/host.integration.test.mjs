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
  const maps = { annotations: new Map(), library_items: new Map() }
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
})
