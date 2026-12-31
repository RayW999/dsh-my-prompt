/**
 * dsh-my-prompt — Host half.
 *
 * Keeps a derived, in-memory archive of human prompts and the small amount of
 * plugin-owned metadata needed to organize them. Session logs stay untouched:
 * reading uses the public sessionQuery service, while favorites, tags and
 * notes live in the plugin's own storage domain.
 */

import { Buffer } from 'node:buffer'
import {
  buildFacets,
  buildSessionArchive,
  extractUserPrompt,
  promptKey,
  queryState,
  selectPrompts,
  serializePrompt,
} from './src/host/archive.js'
import { annotationHasContent, annotationView, applyAnnotationPatch } from './src/host/annotations.js'
import { renderJson, renderMarkdown } from './src/host/export.js'
import { normalizeSearchScope } from './src/host/query.js'
import {
  applyLibraryPatch,
  createLibraryItem,
  findLibraryItemByPromptId,
  findLibraryItemsBySourcePack,
  fromPrompt as libraryFromPrompt,
  libraryItemProblem,
  libraryItemView,
  parseLibraryImport,
  queryLibrary,
  renderLibraryJson,
  renderLibraryMarkdown,
  selectLibraryItems,
} from './src/host/library.js'
import { DOMAIN_SPEC } from './src/host/storage.js'
import {
  contentHash,
  CURATED_SEARCH_VERSION,
  decorateLibraryItem,
  loadPacksFromDirectory,
  packDetail,
  packSearch,
  packSummaries,
  pickPackItems,
  sourcePackRef,
} from './src/host/packs.js'
import {
  InstructionError,
  deleteInstructionFile,
  getInstructionsState,
  saveInstructionFile,
} from './src/host/instructions.js'
import { OPTIMIZE_MAX_INPUT_CHARS, optimizeDraft } from './src/host/optimize.js'

/** Bundle row id. */
export const name = 'dsh-my-prompt'

/** sessionQuery is the archive source; webServer exposes the owner-only API. */
export const inject = ['webServer', 'sessionQuery']

const ROUTE_PREFIX = '/dsh-my-prompt'
const API_PREFIX = '/api'
const MAX_BODY_BYTES = 64 * 1024
const LIBRARY_MAX_BODY_BYTES = 256 * 1024
const OPTIMIZE_MAX_BODY_BYTES = 160 * 1024
const INSTRUCTIONS_MAX_BODY_BYTES = 2 * 1024 * 1024
const PAGE_SIZE_DEFAULT = 40
const PAGE_SIZE_MAX = 100

class ApiError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

function errorMessage(error) {
  return String(error?.message ?? error)
}

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

function sendData(res, data) {
  sendJson(res, 200, { ok: true, data })
}

function sendFailure(res, error) {
  if (error instanceof ApiError) {
    sendJson(res, error.status, { ok: false, error: { code: error.code, message: error.message } })
    return
  }
  sendJson(res, 500, { ok: false, error: { code: 'internal_error', message: '服务器内部错误，请稍后重试。' } })
}

async function readJson(req, maxBytes = MAX_BODY_BYTES) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > maxBytes) throw new ApiError('body_too_large', '请求内容太大。', 413)
    chunks.push(chunk)
  }
  if (size === 0) return {}
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch {
    throw new ApiError('invalid_json', '请求内容不是有效的 JSON。', 400)
  }
}

function optionalNumber(value) {
  if (value === null || value === '') return undefined
  const number = Number(value)
  return Number.isFinite(number) ? number : undefined
}

function parseFilters(url) {
  const sortParam = url.searchParams.get('sort')
  const sort = sortParam === 'oldest' || sortParam === 'relevance' ? sortParam : 'newest'
  const days = optionalNumber(url.searchParams.get('days'))
  let from = optionalNumber(url.searchParams.get('from'))
  let to = optionalNumber(url.searchParams.get('to'))
  if (days !== undefined && days > 0) {
    from = Date.now() - days * 24 * 60 * 60 * 1000
    to = undefined
  }
  return {
    q: (url.searchParams.get('q') ?? '').slice(0, 1000),
    sessionId: (url.searchParams.get('sessionId') ?? '').trim() || null,
    workspace: (url.searchParams.get('workspace') ?? '').trim() || null,
    tag: (url.searchParams.get('tag') ?? '').trim() || null,
    sort,
    favoriteOnly: url.searchParams.get('favorite') === '1',
    dedupe: url.searchParams.get('dedupe') === '1',
    from,
    to,
  }
}

/**
 * Mount the archive service, its live update stream and the owner-only API.
 * @param ctx - the Host plugin context.
 */
export function apply(ctx) {
  let archive = new Map()
  const annotations = new Map()
  const hiddenSessions = new Map()
  const library = new Map()
  let packs = new Map()
  let annotationsTable = null
  let hiddenSessionsTable = null
  let libraryTable = null
  let domain = null
  let storageError = null
  let disposed = false
  let ready = false
  let syncPromise = null
  let queuedResync = false
  let lastSyncAt = 0
  let syncError = null
  const sseClients = new Set()
  const refreshingSessions = new Set()
  let heartbeat = null

  // ------------------------------------------------------------- storage

  async function openStorage() {
    const storage = ctx.get('storageDomain')
    if (!storage || typeof storage.open !== 'function') {
      storageError = '当前 DSH 未提供本地存储服务'
      return
    }
    try {
      const opened = await storage.open(DOMAIN_SPEC)
      if (disposed) {
        await opened.close?.().catch(() => {})
        return
      }
      domain = opened
      annotationsTable = domain.table('annotations')
      hiddenSessionsTable = domain.table('hidden_sessions')
      libraryTable = domain.table('library_items')
      for (const [id, record] of annotationsTable.entries()) {
        const view = annotationView(record)
        if (view && annotationHasContent(view)) annotations.set(id, view)
      }
      for (const [id, record] of hiddenSessionsTable.entries()) {
        if (record && typeof record === 'object' && typeof record.hiddenAt === 'number') {
          hiddenSessions.set(id, record)
        }
      }
      for (const [id, record] of libraryTable.entries()) {
        if (libraryItemProblem(record) === null) library.set(id, libraryItemView(record))
      }
    } catch (error) {
      storageError = errorMessage(error)
      ctx.logger.warn(`dsh-my-prompt: 本地整理数据不可用：${storageError}`)
    }
  }

  ctx.effect(() => () => {
    disposed = true
    if (heartbeat !== null) clearInterval(heartbeat)
    for (const client of sseClients) {
      try { client.end() } catch { /* already closed */ }
    }
    sseClients.clear()
    if (domain !== null) void domain.close().catch(() => {})
  }, 'dsh-my-prompt: cleanup')

  // ------------------------------------------------------------- SSE

  function broadcast() {
    if (sseClients.size === 0) return
    const message = `event: changed\ndata: ${JSON.stringify({ at: Date.now() })}\n\n`
    for (const client of [...sseClients]) {
      try {
        client.write(message)
      } catch {
        sseClients.delete(client)
      }
    }
  }

  heartbeat = setInterval(() => {
    for (const client of [...sseClients]) {
      try { client.write(': ping\n\n') } catch { sseClients.delete(client) }
    }
  }, 20_000)
  heartbeat.unref?.()

  function openEventStream(req, res) {
    res.statusCode = 200
    res.setHeader('content-type', 'text/event-stream; charset=utf-8')
    res.setHeader('cache-control', 'no-store, no-transform')
    res.setHeader('connection', 'keep-alive')
    res.setHeader('x-accel-buffering', 'no')
    res.write(`event: connected\ndata: ${JSON.stringify({ at: Date.now() })}\n\n`)
    sseClients.add(res)
    const close = () => { sseClients.delete(res) }
    req.on('close', close)
    req.on('aborted', close)
  }

  // ------------------------------------------------------------- archive sync

  async function readArchive() {
    const records = await ctx.sessionQuery.listSessions()
    const candidates = records.filter(record =>
      record?.header && typeof record.header.id === 'string' && record.header.origin !== 'subagent')
    const next = new Map()
    let cursor = 0
    let errors = 0
    const workers = Math.min(4, Math.max(1, candidates.length))
    async function worker() {
      while (cursor < candidates.length) {
        const index = cursor
        cursor += 1
        const record = candidates[index]
        try {
          const snapshot = await ctx.sessionQuery.readSession(record.header.id)
          const built = buildSessionArchive(record, snapshot)
          if (built !== null) next.set(built.id, built)
        } catch (error) {
          errors += 1
          ctx.logger.warn(`dsh-my-prompt: 读取会话 ${record.header.id} 失败：${errorMessage(error)}`)
        }
      }
    }
    await Promise.all(Array.from({ length: workers }, () => worker()))
    return { next, errors, scanned: candidates.length }
  }

  async function syncOnce() {
    try {
      const { next, errors } = await readArchive()
      archive = next
      lastSyncAt = Date.now()
      syncError = errors > 0 ? `${errors} 个会话读取失败，部分历史提示词可能没有显示。` : null
      broadcast()
    } catch (error) {
      syncError = errorMessage(error)
      ctx.logger.warn(`dsh-my-prompt: 同步提示词档案失败：${syncError}`)
    }
  }

  function syncAll() {
    if (syncPromise !== null) {
      queuedResync = true
      return syncPromise
    }
    syncPromise = (async () => {
      try {
        do {
          queuedResync = false
          await syncOnce()
        } while (queuedResync)
      } finally {
        syncPromise = null
        if (queuedResync) {
          queuedResync = false
          void syncAll()
        }
      }
    })()
    return syncPromise
  }

  async function refreshSession(sessionId) {
    if (syncPromise !== null) {
      queuedResync = true
      return
    }
    if (refreshingSessions.has(sessionId)) return
    refreshingSessions.add(sessionId)
    try {
      const records = await ctx.sessionQuery.listSessions()
      const record = records.find(item => item?.header?.id === sessionId)
      if (!record || record.header.origin === 'subagent') {
        if (archive.delete(sessionId)) broadcast()
        return
      }
      const snapshot = await ctx.sessionQuery.readSession(sessionId)
      const built = buildSessionArchive(record, snapshot)
      if (built !== null) archive.set(sessionId, built)
      else archive.delete(sessionId)
      broadcast()
    } catch (error) {
      ctx.logger.warn(`dsh-my-prompt: 刷新会话 ${sessionId} 失败：${errorMessage(error)}`)
    } finally {
      refreshingSessions.delete(sessionId)
    }
  }

  const initPromise = (async () => {
    try {
      const loaded = await loadPacksFromDirectory()
      packs = loaded.packs
      for (const warning of loaded.warnings) ctx.logger.warn(`dsh-my-prompt: 跳过精选提示词包：${warning}`)
    } catch (error) {
      ctx.logger.warn(`dsh-my-prompt: 读取精选提示词包失败：${errorMessage(error)}`)
    }
    await openStorage()
    await syncAll()
    await migrateLegacyAnnotations()
    ready = true
    broadcast()
  })().catch((error) => {
    syncError = errorMessage(error)
    ready = true
    ctx.logger.warn(`dsh-my-prompt: 初始化失败：${syncError}`)
    broadcast()
  })

  // ------------------------------------------------------------- live events

  ctx.on('session/event', (session, event) => {
    if (disposed || !session?.header || session.header.origin === 'subagent') return
    if (!ready || syncPromise !== null) {
      if (syncPromise !== null) queuedResync = true
      return
    }
    const sessionId = session.id ?? session.header.id
    if (typeof sessionId !== 'string') return
    const existing = archive.get(sessionId)
    if (!existing) {
      // A new session, or a seeded fork whose inherited prefix was not indexed yet.
      if (event?.type === 'user/message' || event?.type === 'session/title') void refreshSession(sessionId)
      return
    }
    if (event?.type === 'user/message') {
      const extracted = extractUserPrompt(event)
      if (extracted === null) return
      const id = promptKey(sessionId, event.seq)
      let prompt = existing.prompts.find(item => item.id === id)
      const time = Number.isFinite(Number(event.time)) ? Number(event.time) : Date.now()
      if (prompt === undefined) {
        prompt = {
          id,
          sessionId,
          seq: event.seq,
          promptIndex: existing.prompts.length + 1,
          text: extracted.text,
          textLower: extracted.text.toLowerCase(),
          attachments: extracted.attachments,
          time,
        }
        existing.prompts.push(prompt)
      } else {
        prompt.text = extracted.text
        prompt.textLower = extracted.text.toLowerCase()
        prompt.attachments = extracted.attachments
        prompt.time = time
      }
      existing.prompts.sort((a, b) => a.seq - b.seq)
      existing.prompts.forEach((item, index) => { item.promptIndex = index + 1 })
      existing.lastAt = existing.prompts.reduce((latest, item) => Math.max(latest, item.time), 0)
      broadcast()
      return
    }
    if (event?.type === 'session/title') {
      const title = typeof event.data?.title === 'string' ? event.data.title : ''
      if (existing.title !== title) {
        existing.title = title
        broadcast()
      }
    }
  })

  // ------------------------------------------------------------- queries

  function findPrompt(id) {
    for (const session of archive.values()) {
      const prompt = session.prompts.find(item => item.id === id)
      if (prompt !== undefined) return { prompt, session }
    }
    return null
  }

  /**
   * One-time legacy merge: favorites, tags and notes used to live on archive
   * annotations while library items were a second collection. Move that
   * organization data into library_items so there is a single saved collection.
   * Hidden flags stay on the annotation.
   */
  async function migrateLegacyAnnotations() {
    if (libraryTable === null || annotationsTable === null) return
    let changed = false
    for (const [promptId, annotation] of [...annotations.entries()]) {
      const hasLegacy = annotation.favorite === true
        || (Array.isArray(annotation.tags) && annotation.tags.length > 0)
        || (typeof annotation.note === 'string' && annotation.note.trim() !== '')
      if (!hasLegacy) continue
      const found = findPrompt(promptId)
      if (found === null) continue
      try {
        const existing = findLibraryItemByPromptId(library, promptId)
        if (existing === null) {
          const result = libraryFromPrompt({ prompt: found.prompt, session: found.session, existing: null })
          const item = result.item
          if (Array.isArray(annotation.tags) && annotation.tags.length > 0) item.tags = [...annotation.tags]
          if (typeof annotation.note === 'string' && annotation.note.trim() !== '') item.note = annotation.note.trim()
          await libraryTable.put(item.id, item)
          library.set(item.id, libraryItemView(item))
        } else {
          const patch = {}
          const existingTags = Array.isArray(existing.tags) ? existing.tags : []
          const mergedTags = [...existingTags]
          for (const tag of Array.isArray(annotation.tags) ? annotation.tags : []) {
            if (!mergedTags.some(value => value.toLowerCase() === tag.toLowerCase())) mergedTags.push(tag)
          }
          if (mergedTags.length !== existingTags.length) patch.tags = mergedTags
          const existingNote = typeof existing.note === 'string' ? existing.note : ''
          const annotationNote = typeof annotation.note === 'string' ? annotation.note.trim() : ''
          if (annotationNote !== '' && existingNote === '') patch.note = annotationNote
          else if (annotationNote !== '' && !existingNote.includes(annotationNote)) {
            const combined = `${existingNote}\n${annotationNote}`
            if (combined.length <= 4000) patch.note = combined
          }
          if (Object.keys(patch).length > 0) {
            const next = applyLibraryPatch(existing, patch)
            await libraryTable.put(existing.id, next)
            library.set(existing.id, libraryItemView(next))
          }
        }
        const nextAnnotation = applyAnnotationPatch(annotation, { favorite: false, tags: [], note: '' })
        if (nextAnnotation === null) {
          await annotationsTable.delete(promptId)
          annotations.delete(promptId)
        } else {
          await annotationsTable.put(promptId, nextAnnotation)
          annotations.set(promptId, nextAnnotation)
        }
        changed = true
      } catch (error) {
        ctx.logger.warn(`dsh-my-prompt: 迁移提示词 ${promptId} 的收藏信息失败：${errorMessage(error)}`)
      }
    }
    if (changed) broadcast()
  }

  async function stateFor(filters, page, pageSize) {
    const state = queryState(archive, annotations, filters, page, pageSize, hiddenSessions)
    const savedByPrompt = new Map()
    for (const item of library.values()) {
      if (typeof item.source?.promptId === 'string' && !savedByPrompt.has(item.source.promptId)) {
        savedByPrompt.set(item.source.promptId, item.id)
      }
    }
    return {
      ...state,
      items: state.items.map(item => {
        const withSaved = entry => ({
          ...entry,
          saved: savedByPrompt.has(entry.id),
          savedItemId: savedByPrompt.get(entry.id) || null,
        })
        return {
          ...withSaved(item),
          ...(Array.isArray(item.occurrences) ? { occurrences: item.occurrences.map(withSaved) } : {}),
        }
      }),
      storageAvailable: annotationsTable !== null,
      storageError,
      syncing: syncPromise !== null,
      lastSyncAt,
      syncError,
    }
  }

  async function updateAnnotation(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ApiError('invalid_annotation', '请求内容格式不正确。', 400)
    }
    if (typeof body.id !== 'string' || body.id === '') {
      throw new ApiError('invalid_annotation', '缺少提示词 ID。', 400)
    }
    if (findPrompt(body.id) === null) throw new ApiError('not_found', '找不到这条提示词，档案可能已刷新。', 404)
    if (annotationsTable === null) {
      throw new ApiError('storage_unavailable', storageError ?? '本地整理数据不可用，无法保存收藏、标签或备注。', 503)
    }
    const patch = {}
    for (const key of ['favorite', 'tags', 'note', 'hidden']) {
      if (Object.prototype.hasOwnProperty.call(body, key)) patch[key] = body[key]
    }
    if (Object.keys(patch).length === 0) {
      throw new ApiError('invalid_annotation', '没有要保存的更改。', 400)
    }
    let next
    try {
      next = applyAnnotationPatch(annotations.get(body.id), patch)
    } catch (error) {
      throw new ApiError('invalid_annotation', errorMessage(error), 400)
    }
    if (next === null) {
      await annotationsTable.delete(body.id)
      annotations.delete(body.id)
    } else {
      await annotationsTable.put(body.id, next)
      annotations.set(body.id, next)
    }
    const facets = buildFacets(archive, annotations, hiddenSessions)
    broadcast()
    return { annotation: annotationView(next), stats: facets.stats, tagCounts: facets.tagCounts }
  }

  function hiddenSessionList() {
    const list = []
    for (const [sessionId, record] of hiddenSessions.entries()) {
      const session = archive.get(sessionId)
      list.push({
        id: sessionId,
        title: session?.title || (typeof record?.title === 'string' ? record.title : ''),
        cwd: session?.cwd ?? (typeof record?.cwd === 'string' ? record.cwd : null),
        hiddenAt: typeof record?.hiddenAt === 'number' ? record.hiddenAt : 0,
        promptCount: Array.isArray(session?.prompts) ? session.prompts.length : 0,
      })
    }
    list.sort((a, b) => b.hiddenAt - a.hiddenAt || a.id.localeCompare(b.id))
    return list
  }

  function hiddenOverview() {
    const prompts = []
    for (const session of archive.values()) {
      const sessionHidden = hiddenSessions.has(session.id)
      for (const prompt of session.prompts) {
        const annotation = annotations.get(prompt.id) ?? null
        const promptHidden = annotation?.hidden === true
        if (!sessionHidden && !promptHidden) continue
        prompts.push({
          ...serializePrompt({ prompt, session, annotation }),
          hiddenBy: { prompt: promptHidden, session: sessionHidden },
        })
      }
    }
    prompts.sort((a, b) => b.time - a.time || a.id.localeCompare(b.id))
    const facets = buildFacets(archive, annotations, hiddenSessions)
    return { sessions: hiddenSessionList(), prompts, stats: facets.stats }
  }

  async function updateHiddenSession(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ApiError('invalid_hidden_session', '请求内容格式不正确。', 400)
    }
    if (typeof body.sessionId !== 'string' || body.sessionId === '') {
      throw new ApiError('invalid_hidden_session', '缺少会话 ID。', 400)
    }
    if (typeof body.hidden !== 'boolean') {
      throw new ApiError('invalid_hidden_session', 'hidden 必须是布尔值。', 400)
    }
    if (hiddenSessionsTable === null) {
      throw new ApiError('storage_unavailable', storageError ?? '本地整理数据不可用，无法保存屏蔽状态。', 503)
    }
    if (body.hidden) {
      const session = archive.get(body.sessionId)
      if (!session) throw new ApiError('not_found', '找不到这个会话，档案可能已刷新。', 404)
      const record = { hiddenAt: Date.now(), title: session.title || '', cwd: session.cwd ?? null }
      await hiddenSessionsTable.put(body.sessionId, record)
      hiddenSessions.set(body.sessionId, record)
    } else {
      await hiddenSessionsTable.delete(body.sessionId)
      hiddenSessions.delete(body.sessionId)
    }
    const facets = buildFacets(archive, annotations, hiddenSessions)
    broadcast()
    return { stats: facets.stats, tagCounts: facets.tagCounts, hiddenSessions: hiddenSessionList() }
  }

  // ------------------------------------------------------------- library

  function parseLibraryFilters(url) {
    const sortParam = url.searchParams.get('sort')
    const sort = sortParam === 'oldest' || sortParam === 'title' ? sortParam : 'newest'
    return {
      q: (url.searchParams.get('q') ?? '').slice(0, 1000),
      category: (url.searchParams.get('category') ?? '').trim() || null,
      tag: (url.searchParams.get('tag') ?? '').trim() || null,
      scope: normalizeSearchScope(url.searchParams.get('scope')),
      sort,
      favoriteOnly: url.searchParams.get('favorite') === '1',
    }
  }

  function libraryState(filters, page, pageSize) {
    const state = queryLibrary(library, filters, page, pageSize)
    return {
      ...state,
      items: state.items.map(item => decorateLibraryItem(item, packs)),
      storageAvailable: libraryTable !== null,
      storageError,
    }
  }

  function ensureLibraryStorage() {
    if (libraryTable === null) {
      throw new ApiError('storage_unavailable', storageError ?? '本地整理数据不可用，无法保存提示词库。', 503)
    }
  }

  async function createLibraryEntry(body) {
    ensureLibraryStorage()
    let item
    try {
      item = createLibraryItem(body)
    } catch (error) {
      throw new ApiError('invalid_library_item', errorMessage(error), 400)
    }
    await libraryTable.put(item.id, item)
    library.set(item.id, libraryItemView(item))
    broadcast()
    return { item: decorateLibraryItem(libraryItemView(item), packs) }
  }

  async function updateLibraryEntry(id, body) {
    ensureLibraryStorage()
    const existing = library.get(id)
    if (!existing) throw new ApiError('not_found', '找不到这条词库提示词。', 404)
    let next
    try {
      next = applyLibraryPatch(existing, body)
    } catch (error) {
      throw new ApiError('invalid_library_item', errorMessage(error), 400)
    }
    await libraryTable.put(id, next)
    library.set(id, libraryItemView(next))
    broadcast()
    return { item: decorateLibraryItem(libraryItemView(next), packs) }
  }

  async function deleteLibraryEntry(id) {
    ensureLibraryStorage()
    if (!library.has(id)) throw new ApiError('not_found', '找不到这条词库提示词。', 404)
    await libraryTable.delete(id)
    library.delete(id)
    broadcast()
    return { id, deleted: true }
  }

  async function libraryEntryFromPrompt(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ApiError('invalid_prompt', '请求内容格式不正确。', 400)
    }
    if (typeof body.promptId !== 'string' || body.promptId === '') {
      throw new ApiError('invalid_prompt', '缺少提示词 ID。', 400)
    }
    const found = findPrompt(body.promptId)
    if (found === null) throw new ApiError('not_found', '找不到这条提示词，档案可能已刷新。', 404)
    ensureLibraryStorage()
    const existing = findLibraryItemByPromptId(library, body.promptId)
    let result
    try {
      result = libraryFromPrompt({ prompt: found.prompt, session: found.session, existing })
    } catch (error) {
      throw new ApiError('invalid_prompt', errorMessage(error), 400)
    }
    if (!result.created) return { item: libraryItemView(result.item), created: false }
    await libraryTable.put(result.item.id, result.item)
    library.set(result.item.id, libraryItemView(result.item))
    broadcast()
    return { item: libraryItemView(result.item), created: true }
  }

  async function importLibraryEntries(payload, onConflict) {
    ensureLibraryStorage()
    if (onConflict !== null && onConflict !== 'ask' && onConflict !== 'skip' && onConflict !== 'overwrite') {
      throw new ApiError('invalid_library_import', 'onConflict 必须是 skip 或 overwrite。', 400)
    }
    let items
    try {
      items = parseLibraryImport(payload)
    } catch (error) {
      throw new ApiError('invalid_library_import', errorMessage(error), 400)
    }
    const conflicts = items.filter(item => library.has(item.id))
    if (conflicts.length > 0 && (onConflict === null || onConflict === 'ask')) {
      return {
        needsConflictChoice: true,
        conflicts: conflicts.map(item => ({ id: item.id, title: item.title })),
        total: items.length,
        imported: 0,
        skipped: 0,
      }
    }
    let imported = 0
    let skipped = 0
    for (const item of items) {
      if (library.has(item.id) && onConflict === 'skip') {
        skipped += 1
        continue
      }
      await libraryTable.put(item.id, item)
      library.set(item.id, libraryItemView(item))
      imported += 1
    }
    if (imported > 0) broadcast()
    return { imported, skipped, needsConflictChoice: false, conflicts: [], total: items.length }
  }

  async function importLibraryFromPack(body) {
    ensureLibraryStorage()
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new ApiError('invalid_pack_import', '请求内容格式不正确。', 400)
    }
    if (typeof body.packId !== 'string' || body.packId === '') {
      throw new ApiError('invalid_pack_import', '缺少提示词包 ID。', 400)
    }
    if (body.update !== undefined && typeof body.update !== 'boolean') {
      throw new ApiError('invalid_pack_import', 'update 必须是布尔值。', 400)
    }
    const pack = packs.get(body.packId)
    if (!pack) throw new ApiError('not_found', '找不到这个精选提示词包。', 404)
    let items
    try {
      items = pickPackItems(pack, body.itemIds)
    } catch (error) {
      throw new ApiError('invalid_pack_import', errorMessage(error), 400)
    }
    let created = 0
    let updated = 0
    let skipped = 0
    let edited = 0
    for (const packItem of items) {
      const existingItems = findLibraryItemsBySourcePack(library, pack.id, packItem.id)
      if (existingItems.length > 0) {
        for (const existing of existingItems) {
          if (body.update === true) {
            if (contentHash(existing) === existing.sourcePack?.hash) {
              const next = {
                ...existing,
                title: packItem.title,
                text: packItem.text,
                category: packItem.category,
                tags: [...packItem.tags],
                note: packItem.note,
                updatedAt: Date.now(),
                sourcePack: sourcePackRef(pack, packItem),
              }
              await libraryTable.put(existing.id, next)
              library.set(existing.id, libraryItemView(next))
              updated += 1
            } else {
              edited += 1
              skipped += 1
            }
          } else {
            skipped += 1
          }
        }
        continue
      }
      const item = createLibraryItem({
        title: packItem.title,
        text: packItem.text,
        category: packItem.category,
        tags: packItem.tags,
        note: packItem.note,
      }, { now: Date.now() })
      item.sourcePack = sourcePackRef(pack, packItem)
      await libraryTable.put(item.id, item)
      library.set(item.id, libraryItemView(item))
      created += 1
    }
    if (created > 0 || updated > 0) broadcast()
    return { created, updated, skipped, edited, total: items.length, packId: pack.id, packVersion: pack.version }
  }

  // ------------------------------------------------------------- HTTP

  async function dispatch(method, sub, url, req, res) {
    if (sub === '/events') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      openEventStream(req, res)
      return
    }
    if (sub === '/state') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      const page = Number(url.searchParams.get('page')) || 1
      const pageSize = Math.min(PAGE_SIZE_MAX, Math.max(1, Number(url.searchParams.get('pageSize')) || PAGE_SIZE_DEFAULT))
      const data = await stateFor(parseFilters(url), page, pageSize)
      sendData(res, data)
      return
    }
    if (sub === '/annotation') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, await updateAnnotation(await readJson(req)))
      return
    }
    if (sub === '/hidden') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, hiddenOverview())
      return
    }
    if (sub === '/hidden-session') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, await updateHiddenSession(await readJson(req)))
      return
    }
    if (sub === '/library') {
      if (method === 'GET') {
        await initPromise
        const page = Number(url.searchParams.get('page')) || 1
        const pageSize = Math.min(PAGE_SIZE_MAX, Math.max(1, Number(url.searchParams.get('pageSize')) || PAGE_SIZE_DEFAULT))
        sendData(res, libraryState(parseLibraryFilters(url), page, pageSize))
        return
      }
      if (method === 'POST') {
        await initPromise
        sendData(res, await createLibraryEntry(await readJson(req, LIBRARY_MAX_BODY_BYTES)))
        return
      }
      throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
    }
    if (sub === '/library/from-prompt') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, await libraryEntryFromPrompt(await readJson(req)))
      return
    }
    if (sub === '/library/from-pack') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, await importLibraryFromPack(await readJson(req)))
      return
    }
    if (sub === '/library/export') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      const format = url.searchParams.get('format') === 'json' ? 'json' : 'md'
      const filters = parseLibraryFilters(url)
      const selected = selectLibraryItems(library, filters).map(libraryItemView)
      const exportedAt = Date.now()
      const text = format === 'json'
        ? renderLibraryJson(selected, { exportedAt })
        : renderLibraryMarkdown(selected, { exportedAt })
      res.statusCode = 200
      res.setHeader('content-type', format === 'json' ? 'application/json; charset=utf-8' : 'text/markdown; charset=utf-8')
      res.setHeader('cache-control', 'no-store')
      res.end(text)
      return
    }
    if (sub === '/library/import') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, await importLibraryEntries(await readJson(req, LIBRARY_MAX_BODY_BYTES), url.searchParams.get('onConflict')))
      return
    }
    if (sub === '/optimize') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      const body = await readJson(req, OPTIMIZE_MAX_BODY_BYTES)
      const sessionId = typeof body.sessionId === 'string' ? body.sessionId : ''
      const text = typeof body.text === 'string' ? body.text : ''
      if (text.trim() === '') throw new ApiError('optimize_empty', '请先输入要优化的提示词。', 400)
      if (text.length > OPTIMIZE_MAX_INPUT_CHARS) {
        throw new ApiError('optimize_too_large', `提示词太长（${text.length} 字符）；请控制在 ${OPTIMIZE_MAX_INPUT_CHARS} 字符以内。`, 400)
      }
      const controller = new AbortController()
      const onClose = () => {
        if (!res.writableEnded) controller.abort(new Error('client closed'))
      }
      res.on('close', onClose)
      const timeout = setTimeout(() => controller.abort(new Error('timeout')), 180_000)
      timeout.unref?.()
      try {
        const result = await optimizeDraft({
          ctx,
          sessionId,
          text,
          signal: controller.signal,
          direction: body.direction,
          previousAttempts: body.previousAttempts,
        })
        sendData(res, result)
      } catch (error) {
        if (controller.signal.aborted) {
          const reason = errorMessage(controller.signal.reason)
          throw new ApiError('optimize_aborted', reason === 'timeout' ? '优化超时，请重试。' : '优化已取消。', 499)
        }
        throw new ApiError('optimize_failed', errorMessage(error), 502)
      } finally {
        clearTimeout(timeout)
        res.off('close', onClose)
      }
      return
    }
    if (sub.startsWith('/library/')) {
      let id
      try {
        id = decodeURIComponent(sub.slice('/library/'.length))
      } catch {
        throw new ApiError('invalid_library_id', '提示词 ID 格式不正确。', 400)
      }
      if (id === '') throw new ApiError('not_found', `没有这个接口：${sub}`, 404)
      if (method === 'PATCH') {
        await initPromise
        sendData(res, await updateLibraryEntry(id, await readJson(req, LIBRARY_MAX_BODY_BYTES)))
        return
      }
      if (method === 'DELETE') {
        await initPromise
        sendData(res, await deleteLibraryEntry(id))
        return
      }
      throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
    }
    if (sub === '/packs') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      sendData(res, { packs: packSummaries(packs), searchVersion: CURATED_SEARCH_VERSION })
      return
    }
    if (sub === '/packs/search') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      const q = (url.searchParams.get('q') ?? '').slice(0, 1000)
      sendData(res, packSearch(packs, {
        q,
        page: url.searchParams.get('page') ?? undefined,
        pageSize: url.searchParams.get('pageSize') ?? undefined,
      }))
      return
    }
    if (sub === '/instructions') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      const project = (url.searchParams.get('project') ?? '').trim()
      const cwd = (url.searchParams.get('cwd') ?? '').trim()
      sendData(res, await getInstructionsState(archive, { project, cwd }))
      return
    }
    if (sub === '/instructions/file') {
      if (method !== 'PUT' && method !== 'DELETE') {
        throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      }
      await initPromise
      const body = await readJson(req, INSTRUCTIONS_MAX_BODY_BYTES)
      try {
        const result = method === 'PUT'
          ? await saveInstructionFile(body, { archive })
          : await deleteInstructionFile(body, { archive })
        sendData(res, result)
      } catch (error) {
        if (error instanceof InstructionError) {
          throw new ApiError(error.code, error.message, error.status)
        }
        throw error
      }
      return
    }
    if (sub.startsWith('/packs/')) {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      let id
      try {
        id = decodeURIComponent(sub.slice('/packs/'.length))
      } catch {
        throw new ApiError('invalid_pack_id', '提示词包 ID 格式不正确。', 400)
      }
      const pack = packs.get(id)
      if (!pack) throw new ApiError('not_found', '找不到这个精选提示词包。', 404)
      const q = (url.searchParams.get('q') ?? '').slice(0, 1000)
      const category = (url.searchParams.get('category') ?? '').trim()
      const page = url.searchParams.get('page') ?? undefined
      const pageSize = url.searchParams.get('pageSize') ?? undefined
      sendData(res, packDetail(pack, { q, category, page, pageSize }))
      return
    }
    if (sub === '/refresh') {
      if (method !== 'POST') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      await syncAll()
      sendData(res, { lastSyncAt, syncError, syncing: syncPromise !== null })
      return
    }
    if (sub === '/export') {
      if (method !== 'GET') throw new ApiError('method_not_allowed', '不支持的请求方法。', 405)
      await initPromise
      const format = url.searchParams.get('format') === 'json' ? 'json' : 'md'
      // Merging is a view-only presentation: exports always include every
      // matching prompt occurrence, even if the caller passed dedupe=1.
      const filters = { ...parseFilters(url), dedupe: false }
      const selected = selectPrompts(archive, annotations, filters, hiddenSessions)
      const exportedAt = Date.now()
      const text = format === 'json'
        ? renderJson(selected.items, { exportedAt, filters })
        : renderMarkdown(selected.items, { exportedAt })
      res.statusCode = 200
      res.setHeader('content-type', format === 'json' ? 'application/json; charset=utf-8' : 'text/markdown; charset=utf-8')
      res.setHeader('cache-control', 'no-store')
      res.end(text)
      return
    }
    throw new ApiError('not_found', `没有这个接口：${sub}`, 404)
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    auth: 'required',
    path: ROUTE_PREFIX,
    handler: async (req, res, peer) => {
      if (peer?.principal.kind !== 'owner') {
        sendJson(res, 403, { ok: false, error: { code: 'forbidden', message: 'owner access required' } })
        return
      }
      const url = new URL(String(req.url), 'http://localhost')
      const prefix = `${ROUTE_PREFIX}${API_PREFIX}`
      if (!url.pathname.startsWith(prefix)) {
        sendJson(res, 404, { ok: false, error: { code: 'not_found', message: 'unknown route' } })
        return
      }
      const sub = url.pathname.slice(prefix.length) || '/'
      try {
        await dispatch(String(req.method ?? 'GET').toUpperCase(), sub, url, req, res)
      } catch (error) {
        if (!(error instanceof ApiError)) ctx.logger.error(error)
        if (!res.headersSent) sendFailure(res, error)
        else res.end()
      }
    },
  }), `dsh-my-prompt: ${ROUTE_PREFIX}${API_PREFIX}`)
}
