/**
 * Personal prompt library: user-owned prompt snapshots kept apart from the
 * read-only session archive. Nothing here writes to session logs.
 */

import { randomUUID } from 'node:crypto'
import {
  MAX_NOTE_LENGTH,
  MAX_TAG_LENGTH,
  MAX_TAGS,
  normalizeNote,
  normalizeTags,
} from './annotations.js'
import {
  matchesSessionQuery,
  matchesTagQuery,
  matchesTextQuery,
  matchesTimeQuery,
  normalizeSearchScope,
  parseQuery,
} from './query.js'

export const LIBRARY_TITLE_MAX = 200
export const LIBRARY_TEXT_MAX = 100_000
export const LIBRARY_CATEGORY_MAX = 40

const ITEM_KEYS = new Set([
  'id', 'title', 'text', 'createdAt', 'updatedAt', 'category', 'tags', 'favorite', 'note', 'source', 'sourcePack',
])
const INPUT_KEYS = new Set(['title', 'text', 'category', 'tags', 'favorite', 'note'])
const SOURCE_KEYS = new Set(['promptId', 'sessionId', 'sessionTitle', 'cwd', 'time', 'promptIndex', 'seq'])
const SOURCE_PACK_KEYS = new Set(['id', 'version', 'itemId', 'hash'])
const EXPORT_KEYS = new Set(['format', 'version', 'exportedAt', 'items'])

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function has(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key)
}

function finiteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value)
}

function normalizeId(value) {
  if (typeof value !== 'string') throw new Error('library item id must be a string')
  const id = value.trim()
  if (id === '') throw new Error('library item id must be a non-empty string')
  if (id.length > 200) throw new Error('library item id is too long')
  return id
}

function normalizeTitle(value) {
  if (typeof value !== 'string') throw new Error('title must be a string')
  const title = value.trim()
  if (title === '') throw new Error('title is required')
  if (title.length > LIBRARY_TITLE_MAX) throw new Error(`title can have at most ${LIBRARY_TITLE_MAX} characters`)
  return title
}

function normalizePromptText(value) {
  if (typeof value !== 'string') throw new Error('text must be a string')
  if (value.trim() === '') throw new Error('text is required')
  if (value.length > LIBRARY_TEXT_MAX) throw new Error(`text can have at most ${LIBRARY_TEXT_MAX} characters`)
  return value
}

function normalizeCategory(value) {
  if (value === undefined || value === null) return ''
  if (typeof value !== 'string') throw new Error('category must be a string')
  const category = value.trim()
  if (category.length > LIBRARY_CATEGORY_MAX) throw new Error(`category can have at most ${LIBRARY_CATEGORY_MAX} characters`)
  return category
}

function normalizeFavorite(value) {
  if (value === undefined) return false
  if (typeof value !== 'boolean') throw new Error('favorite must be a boolean')
  return value
}

function normalizeTagsInput(value) {
  if (value === undefined) return []
  return normalizeTags(value)
}

function normalizeNoteInput(value) {
  if (value === undefined) return ''
  return normalizeNote(value)
}

function sourceProblem(source) {
  if (!isObject(source)) return 'library item source must be an object'
  for (const key of Object.keys(source)) {
    if (!SOURCE_KEYS.has(key)) return `unsupported library source field: ${key}`
  }
  for (const key of ['promptId', 'sessionId', 'sessionTitle']) {
    if (typeof source[key] !== 'string') return `library item source ${key} must be a string`
  }
  if (source.promptId === '' || source.sessionId === '') return 'library item source promptId and sessionId must not be empty'
  if (source.cwd !== undefined && source.cwd !== null && typeof source.cwd !== 'string') {
    return 'library item source cwd must be a string or null'
  }
  if (!finiteNumber(source.time)) return 'library item source time must be a number'
  if (source.promptIndex !== undefined && !finiteNumber(source.promptIndex)) {
    return 'library item source promptIndex must be a number'
  }
  if (source.seq !== undefined && !finiteNumber(source.seq)) {
    return 'library item source seq must be a number'
  }
  return null
}

function sourcePackProblem(sourcePack) {
  if (!isObject(sourcePack)) return 'library item sourcePack must be an object'
  for (const key of Object.keys(sourcePack)) {
    if (!SOURCE_PACK_KEYS.has(key)) return `unsupported library sourcePack field: ${key}`
  }
  for (const key of ['id', 'version', 'itemId']) {
    if (typeof sourcePack[key] !== 'string' || sourcePack[key] === '') {
      return `library item sourcePack ${key} must be a non-empty string`
    }
  }
  if (sourcePack.hash !== undefined && typeof sourcePack.hash !== 'string') {
    return 'library item sourcePack hash must be a string'
  }
  return null
}

/** Return the first schema problem of a stored/imported library item, or null. */
export function libraryItemProblem(value) {
  if (!isObject(value)) return 'library item must be an object'
  for (const key of Object.keys(value)) {
    if (!ITEM_KEYS.has(key)) return `unsupported library item field: ${key}`
  }
  if (typeof value.id !== 'string' || value.id.trim() === '') return 'library item id must be a non-empty string'
  if (value.id.length > 200) return 'library item id is too long'
  if (typeof value.title !== 'string' || value.title.trim() === '') return 'library item title must be a non-empty string'
  if (value.title.trim().length > LIBRARY_TITLE_MAX) return `library item title can have at most ${LIBRARY_TITLE_MAX} characters`
  if (typeof value.text !== 'string' || value.text.trim() === '') return 'library item text must be a non-empty string'
  if (value.text.length > LIBRARY_TEXT_MAX) return `library item text can have at most ${LIBRARY_TEXT_MAX} characters`
  if (!finiteNumber(value.createdAt)) return 'library item createdAt must be a number'
  if (value.updatedAt !== undefined && !finiteNumber(value.updatedAt)) return 'library item updatedAt must be a number'
  if (value.category !== undefined) {
    if (typeof value.category !== 'string') return 'library item category must be a string'
    if (value.category.trim().length > LIBRARY_CATEGORY_MAX) return `library item category can have at most ${LIBRARY_CATEGORY_MAX} characters`
  }
  if (value.tags !== undefined) {
    if (!Array.isArray(value.tags) || value.tags.some(tag => typeof tag !== 'string')) return 'library item tags must be a string array'
    if (value.tags.length > MAX_TAGS) return `library item can have at most ${MAX_TAGS} tags`
    if (value.tags.some(tag => tag.trim() === '' || tag.length > MAX_TAG_LENGTH)) {
      return `a library tag must be 1-${MAX_TAG_LENGTH} characters`
    }
  }
  if (value.favorite !== undefined && typeof value.favorite !== 'boolean') return 'library item favorite must be a boolean'
  if (value.note !== undefined) {
    if (typeof value.note !== 'string') return 'library item note must be a string'
    if (value.note.length > MAX_NOTE_LENGTH) return `library item note can have at most ${MAX_NOTE_LENGTH} characters`
  }
  if (value.source !== undefined) {
    const problem = sourceProblem(value.source)
    if (problem !== null) return problem
  }
  if (value.sourcePack !== undefined) {
    const problem = sourcePackProblem(value.sourcePack)
    if (problem !== null) return problem
  }
  return null
}

/** Create a normalized library item. Server-side ids and timestamps are defaults. */
export function createLibraryItem(input, options = {}) {
  if (!isObject(input)) throw new Error('library item payload must be an object')
  for (const key of Object.keys(input)) {
    if (!INPUT_KEYS.has(key)) throw new Error(`unsupported library item field: ${key}`)
  }
  const now = finiteNumber(options.now) ? options.now : Date.now()
  const id = options.id === undefined ? randomUUID() : normalizeId(options.id)
  return {
    id,
    title: normalizeTitle(input.title),
    text: normalizePromptText(input.text),
    createdAt: now,
    updatedAt: now,
    category: normalizeCategory(input.category),
    tags: normalizeTagsInput(input.tags),
    favorite: normalizeFavorite(input.favorite),
    note: normalizeNoteInput(input.note),
  }
}

/** Apply a partial edit to an existing item; identity and source stay fixed. */
export function applyLibraryPatch(existing, patch, now = Date.now()) {
  if (!isObject(patch)) throw new Error('library item patch must be an object')
  const keys = Object.keys(patch)
  for (const key of keys) {
    if (!INPUT_KEYS.has(key)) throw new Error(`unsupported library item field: ${key}`)
  }
  if (keys.length === 0) throw new Error('no library item fields to update')
  const next = createLibraryItem({
    title: has(patch, 'title') ? patch.title : existing.title,
    text: has(patch, 'text') ? patch.text : existing.text,
    category: has(patch, 'category') ? patch.category : existing.category,
    tags: has(patch, 'tags') ? patch.tags : existing.tags,
    favorite: has(patch, 'favorite') ? patch.favorite : existing.favorite,
    note: has(patch, 'note') ? patch.note : existing.note,
  }, { now, id: existing.id })
  return {
    ...existing,
    ...next,
    createdAt: existing.createdAt,
    updatedAt: finiteNumber(now) ? now : Date.now(),
  }
}

/** Safe public shape; older rows receive defaults for optional fields. */
export function libraryItemView(item) {
  const view = {
    id: item.id,
    title: item.title,
    text: item.text,
    createdAt: item.createdAt,
    updatedAt: finiteNumber(item.updatedAt) ? item.updatedAt : item.createdAt,
    category: typeof item.category === 'string' ? item.category : '',
    tags: Array.isArray(item.tags) ? item.tags : [],
    favorite: item.favorite === true,
    note: typeof item.note === 'string' ? item.note : '',
  }
  if (item.source !== undefined) view.source = item.source
  if (item.sourcePack !== undefined) view.sourcePack = item.sourcePack
  return view
}

export function findLibraryItemsBySourcePack(items, packId, itemId) {
  const list = items instanceof Map ? items.values() : items
  const found = []
  for (const item of list) {
    if (item.sourcePack?.id === packId && item.sourcePack?.itemId === itemId) found.push(item)
  }
  return found
}

export function findLibraryItemBySourcePack(items, packId, itemId) {
  return findLibraryItemsBySourcePack(items, packId, itemId)[0] ?? null
}

export function findLibraryItemByPromptId(items, promptId) {
  const list = items instanceof Map ? items.values() : items
  for (const item of list) {
    if (item.source?.promptId === promptId) return item
  }
  return null
}

/** Snapshot a human prompt into an independent library item (idempotent). */
export function fromPrompt({ prompt, session, existing = null, now = Date.now(), id = randomUUID() } = {}) {
  if (existing !== null && existing !== undefined) return { item: existing, created: false }
  if (!prompt || typeof prompt.text !== 'string' || prompt.text.trim() === '') {
    throw new Error('prompt has no text')
  }
  const firstLine = prompt.text
    .split(/\r?\n/)
    .map(line => line.trim())
    .find(line => line !== '') || '未命名提示词'
  const item = createLibraryItem({
    title: firstLine.slice(0, 80),
    text: prompt.text,
    category: '',
    tags: [],
    favorite: false,
    note: '',
  }, { now, id })
  item.source = {
    promptId: prompt.id,
    sessionId: session.id,
    sessionTitle: typeof session.title === 'string' ? session.title : '',
    cwd: session.cwd ?? null,
    time: prompt.time,
    promptIndex: prompt.promptIndex,
    ...(finiteNumber(prompt.seq) ? { seq: prompt.seq } : {}),
  }
  return { item, created: true }
}

function libraryItemTime(item) {
  return finiteNumber(item.source?.time) ? item.source.time : item.createdAt
}

/**
 * Lowercased haystack for the selected search scope. `all` keeps the original
 * title + text + note + category + tags behavior; `text` is the prompt body
 * only, `note` is the note only and `tags` joins only tag values.
 */
export function librarySearchHaystack(item, scope) {
  const normalized = normalizeSearchScope(scope)
  const tags = Array.isArray(item?.tags) ? item.tags : []
  const lower = value => String(value ?? '').toLowerCase()
  if (normalized === 'text') return lower(item?.text)
  if (normalized === 'note') return lower(item?.note)
  if (normalized === 'tags') return tags.map(tag => lower(tag)).join('\n')
  return [item?.title, item?.text, item?.note, item?.category, ...tags].map(lower).join('\n')
}

function matchesLibraryItem(item, filters, query) {
  if (typeof filters.category === 'string' && filters.category !== '' && (item.category ?? '') !== filters.category) return false
  if (typeof filters.tag === 'string' && filters.tag !== '') {
    if (!Array.isArray(item.tags) || !item.tags.includes(filters.tag)) return false
  }
  if (filters.favoriteOnly === true && item.favorite !== true) return false
  if (!matchesTextQuery(librarySearchHaystack(item, filters.scope), query)) return false
  if (!matchesTagQuery(item.tags, query)) return false
  if (!matchesSessionQuery(item.source?.sessionId, item.source?.sessionTitle, query)) return false
  if (!matchesTimeQuery(libraryItemTime(item), query)) return false
  return true
}

/** Filter and sort the whole library. `filters.scope` selects free-text fields. */
export function selectLibraryItems(items, filters = {}) {
  const list = items instanceof Map ? [...items.values()] : [...items]
  const query = parseQuery(typeof filters.q === 'string' ? filters.q : '')
  const matched = list.filter(item => matchesLibraryItem(item, filters, query))
  const sort = filters.sort === 'oldest' || filters.sort === 'title' ? filters.sort : 'newest'
  const updated = item => finiteNumber(item.updatedAt) ? item.updatedAt : item.createdAt
  const byNewest = (a, b) => updated(b) - updated(a) || b.createdAt - a.createdAt || a.id.localeCompare(b.id)
  const byOldest = (a, b) => a.createdAt - b.createdAt || a.id.localeCompare(b.id)
  const byTitle = (a, b) => a.title.localeCompare(b.title, 'zh-Hans-CN', { sensitivity: 'base' }) || byNewest(a, b)
  if (sort === 'oldest') return [...matched].sort(byOldest)
  if (sort === 'title') return [...matched].sort(byTitle)
  return [...matched].sort(byNewest)
}

export function buildLibraryFacets(items) {
  const list = items instanceof Map ? [...items.values()] : [...items]
  let favorites = 0
  const categoryCounts = new Map()
  const tagCounts = new Map()
  for (const item of list) {
    if (item.favorite === true) favorites += 1
    const category = typeof item.category === 'string' ? item.category.trim() : ''
    if (category !== '') categoryCounts.set(category, (categoryCounts.get(category) ?? 0) + 1)
    for (const tag of Array.isArray(item.tags) ? item.tags : []) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)
    }
  }
  const categories = [...categoryCounts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
  const tags = [...tagCounts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
  return {
    stats: { total: list.length, favorites, categories: categories.length, tags: tags.length },
    categories,
    tagCounts: tags,
  }
}

export function queryLibrary(items, filters = {}, page = 1, pageSize = 40) {
  const matched = selectLibraryItems(items, filters)
  const safePageSize = Math.min(100, Math.max(1, Number(pageSize) || 40))
  const safePage = Math.min(1_000_000, Math.max(1, Number(page) || 1))
  const start = (safePage - 1) * safePageSize
  const pageItems = matched.slice(start, start + safePageSize).map(libraryItemView)
  return {
    items: pageItems,
    total: matched.length,
    page: safePage,
    pageSize: safePageSize,
    hasMore: start + pageItems.length < matched.length,
    ...buildLibraryFacets(items),
  }
}

function normalizeImportedItem(raw, index, now) {
  if (!isObject(raw)) throw new Error(`import item ${index + 1} must be an object`)
  for (const key of Object.keys(raw)) {
    if (!ITEM_KEYS.has(key)) throw new Error(`unsupported library item field: ${key}`)
  }
  const id = normalizeId(raw.id)
  if (raw.createdAt !== undefined && !finiteNumber(raw.createdAt)) throw new Error('library item createdAt must be a number')
  if (raw.updatedAt !== undefined && !finiteNumber(raw.updatedAt)) throw new Error('library item updatedAt must be a number')
  const createdAt = raw.createdAt ?? now
  const base = createLibraryItem({
    title: raw.title,
    text: raw.text,
    category: raw.category,
    tags: raw.tags,
    favorite: raw.favorite,
    note: raw.note,
  }, { now: createdAt, id })
  const item = { ...base, createdAt, updatedAt: raw.updatedAt ?? createdAt }
  if (raw.source !== undefined) {
    const problem = sourceProblem(raw.source)
    if (problem !== null) throw new Error(problem)
    item.source = { ...raw.source }
  }
  if (raw.sourcePack !== undefined) {
    const problem = sourcePackProblem(raw.sourcePack)
    if (problem !== null) throw new Error(problem)
    item.sourcePack = { ...raw.sourcePack }
  }
  const problem = libraryItemProblem(item)
  if (problem !== null) throw new Error(problem)
  return item
}

/** Parse a library export object or a bare array; validate every field first. */
export function parseLibraryImport(input) {
  let payload = input
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload)
    } catch {
      throw new Error('import is not valid JSON')
    }
  }
  let rawItems
  if (Array.isArray(payload)) {
    rawItems = payload
  } else if (isObject(payload)) {
    for (const key of Object.keys(payload)) {
      if (!EXPORT_KEYS.has(key)) throw new Error(`unsupported library export field: ${key}`)
    }
    if (payload.format !== 'dsh-my-prompt-library') throw new Error('unrecognized library export format')
    if (payload.version !== 1) throw new Error('unsupported library export version')
    if (!Array.isArray(payload.items)) throw new Error('library export items must be an array')
    rawItems = payload.items
  } else {
    throw new Error('library import must be an object or array')
  }
  const now = Date.now()
  const items = rawItems.map((raw, index) => normalizeImportedItem(raw, index, now))
  const seen = new Set()
  for (const item of items) {
    if (seen.has(item.id)) throw new Error(`duplicate library item id: ${item.id}`)
    seen.add(item.id)
  }
  return items
}

function formatIsoLocal(ms) {
  const date = new Date(ms)
  if (Number.isNaN(date.getTime())) return ''
  const pad = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function markdownHeading(text) {
  return text.replace(/\r?\n/g, ' ').replace(/^#+\s*/, '').trim()
}

function quoteLines(text) {
  return text.split(/\r?\n/).map(line => `> ${line}`).join('\n')
}

export function renderLibraryJson(items, meta = {}) {
  return `${JSON.stringify({
    format: 'dsh-my-prompt-library',
    version: 1,
    exportedAt: meta.exportedAt ?? Date.now(),
    items: [...items].map(libraryItemView),
  }, null, 2)}\n`
}

export function renderLibraryMarkdown(items, meta = {}) {
  const lines = []
  lines.push('# 我的提示词库导出')
  lines.push('')
  lines.push(`- 导出时间：${formatIsoLocal(meta.exportedAt ?? Date.now())}`)
  lines.push(`- 条目数量：${items.length}`)
  lines.push('')
  for (const raw of items) {
    const item = libraryItemView(raw)
    lines.push(`## ${markdownHeading(item.title)}`)
    lines.push('')
    if (item.category !== '') lines.push(`分类：${item.category}`)
    if (item.tags.length > 0) lines.push(`标签：${item.tags.map(tag => `\`${tag}\``).join(' ')}`)
    if (item.favorite) lines.push('已收藏：是')
    if (item.source) {
      const sessionTitle = markdownHeading(item.source.sessionTitle || '未命名会话')
      lines.push(`来源：${sessionTitle} · ${formatIsoLocal(item.source.time)}`)
    }
    lines.push(`更新时间：${formatIsoLocal(item.updatedAt)}`)
    lines.push('')
    lines.push(item.text)
    lines.push('')
    if (item.note !== '') {
      lines.push('备注：')
      lines.push('')
      lines.push(quoteLines(item.note))
      lines.push('')
    }
    lines.push('---')
    lines.push('')
  }
  return `${lines.join('\n').trim()}\n`
}
