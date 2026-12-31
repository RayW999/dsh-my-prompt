/**
 * Built-in curated prompt packs (Chinese only).
 *
 * Packs are static JSON files under content/packs. They are read once at
 * startup, validated with the same field limits as the library, and never
 * fetched from the network. Importing a pack creates ordinary library items
 * with a sourcePack reference and a content hash for update detection.
 */

import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { normalizeTags } from './annotations.js'
import { parseLiteralTerms } from './query.js'
import {
  LIBRARY_CATEGORY_MAX,
  createLibraryItem,
  libraryItemView,
} from './library.js'

export const DEFAULT_PACKS_DIR = fileURLToPath(new URL('../../content/packs/', import.meta.url))

const PACK_KEYS = new Set([
  'id', 'version', 'name', 'description', 'language', 'category', 'tags', 'order', 'items', 'source',
])
const SOURCE_KEYS = new Set(['repository', 'url', 'upstream', 'license', 'author', 'note', 'commit'])
const ITEM_KEYS = new Set(['id', 'title', 'text', 'category', 'tags', 'note'])
const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/
const VERSION_PATTERN = /^\d+\.\d+\.\d+$/

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function cleanId(value, label) {
  if (typeof value !== 'string' || !ID_PATTERN.test(value) || value.length > 80) {
    throw new Error(`${label} must be a lowercase id (a-z, 0-9, -)`)
  }
  return value
}

function cleanString(value, label, max) {
  if (typeof value !== 'string') throw new Error(`${label} must be a string`)
  const text = value.trim()
  if (text === '') throw new Error(`${label} is required`)
  if (text.length > max) throw new Error(`${label} can have at most ${max} characters`)
  return text
}

function normalizePackSource(raw) {
  if (!isObject(raw)) throw new Error('pack source must be an object')
  for (const key of Object.keys(raw)) {
    if (!SOURCE_KEYS.has(key)) throw new Error(`unsupported pack source field: ${key}`)
  }
  const source = {
    repository: cleanString(raw.repository, 'pack source repository', 160),
    license: cleanString(raw.license, 'pack source license', 80),
  }
  for (const [key, max] of [['url', 500], ['upstream', 500], ['author', 200], ['note', 500], ['commit', 80]]) {
    if (raw[key] === undefined) continue
    source[key] = cleanString(raw[key], `pack source ${key}`, max)
  }
  for (const key of ['url', 'upstream']) {
    if (source[key] !== undefined && !/^https?:\/\//.test(source[key])) {
      throw new Error(`pack source ${key} must be an http(s) URL`)
    }
  }
  return source
}

function normalizePackItem(raw, index) {
  if (!isObject(raw)) throw new Error(`pack item ${index + 1} must be an object`)
  for (const key of Object.keys(raw)) {
    if (!ITEM_KEYS.has(key)) throw new Error(`unsupported pack item field: ${key}`)
  }
  const id = cleanId(raw.id, 'pack item id')
  const normalized = createLibraryItem({
    title: raw.title,
    text: raw.text,
    category: raw.category,
    tags: raw.tags,
    note: raw.note,
  }, { id, now: 0 })
  return {
    id,
    title: normalized.title,
    text: normalized.text,
    category: normalized.category,
    tags: normalized.tags,
    note: normalized.note,
  }
}

/** Validate and normalize one pack. Throws on the first problem. */
export function normalizePack(raw) {
  if (!isObject(raw)) throw new Error('pack must be an object')
  for (const key of Object.keys(raw)) {
    if (!PACK_KEYS.has(key)) throw new Error(`unsupported pack field: ${key}`)
  }
  const id = cleanId(raw.id, 'pack id')
  if (typeof raw.version !== 'string' || !VERSION_PATTERN.test(raw.version)) {
    throw new Error('pack version must look like 1.0.0')
  }
  if (raw.language !== 'zh') throw new Error('pack language must be zh')
  if (!Array.isArray(raw.items) || raw.items.length === 0) throw new Error('pack items must be a non-empty array')
  const tags = normalizeTags(raw.tags === undefined ? [] : raw.tags)
  const items = raw.items.map(normalizePackItem)
  const seen = new Set()
  for (const item of items) {
    if (seen.has(item.id)) throw new Error(`duplicate pack item id: ${item.id}`)
    seen.add(item.id)
  }
  const order = raw.order === undefined ? 999 : raw.order
  if (typeof order !== 'number' || !Number.isFinite(order)) throw new Error('pack order must be a number')
  const pack = {
    id,
    version: raw.version,
    name: cleanString(raw.name, 'pack name', 80),
    description: cleanString(raw.description, 'pack description', 300),
    language: 'zh',
    category: cleanString(raw.category, 'pack category', LIBRARY_CATEGORY_MAX),
    tags,
    order,
    items,
  }
  if (raw.source !== undefined) pack.source = normalizePackSource(raw.source)
  return pack
}

/** Return the first pack problem, or null. Used by tests and release checks. */
export function packProblem(raw) {
  try {
    normalizePack(raw)
    return null
  } catch (error) {
    return String(error?.message || error)
  }
}

/** Read every JSON file in a directory; bad packs become warnings and are skipped. */
export async function loadPacksFromDirectory(directory = DEFAULT_PACKS_DIR) {
  const packs = new Map()
  const warnings = []
  let names
  try {
    names = (await readdir(directory)).filter(name => name.endsWith('.json')).sort()
  } catch (error) {
    return { packs, warnings: [`cannot read packs directory: ${String(error?.message || error)}`] }
  }
  for (const name of names) {
    try {
      const raw = JSON.parse(await readFile(join(directory, name), 'utf8'))
      const pack = normalizePack(raw)
      if (packs.has(pack.id)) throw new Error(`duplicate pack id: ${pack.id}`)
      packs.set(pack.id, pack)
    } catch (error) {
      warnings.push(`${name}: ${String(error?.message || error)}`)
    }
  }
  return { packs, warnings }
}

/** Canonical hash of the user-editable content of a pack or library item. */
export function contentHash(item) {
  const payload = [
    typeof item?.title === 'string' ? item.title : '',
    typeof item?.text === 'string' ? item.text : '',
    typeof item?.category === 'string' ? item.category : '',
    Array.isArray(item?.tags) ? item.tags : [],
    typeof item?.note === 'string' ? item.note : '',
  ]
  return createHash('sha256').update(JSON.stringify(payload)).digest('hex')
}

/** Canonical prompt text for duplicate detection: Unicode, case, spacing and punctuation insensitive. */
export function promptFingerprint(text) {
  return String(text ?? '').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '')
}

/**
 * Exact duplicate prompt texts across a set of packs. Returns every group with
 * more than one entry; callers decide whether duplicates are a release failure.
 */
export function duplicatePromptGroups(packs) {
  const list = packs instanceof Map ? [...packs.values()] : [...(packs ?? [])]
  const groups = new Map()
  for (const pack of list) {
    for (const item of pack.items) {
      const fingerprint = promptFingerprint(item.text)
      if (fingerprint === '') continue
      if (!groups.has(fingerprint)) groups.set(fingerprint, [])
      groups.get(fingerprint).push({ packId: pack.id, packName: pack.name, itemId: item.id, title: item.title })
    }
  }
  return [...groups.values()].filter(group => group.length > 1)
}

export function sourcePackRef(pack, item) {
  return {
    id: pack.id,
    version: pack.version,
    itemId: item.id,
    hash: contentHash(item),
  }
}

export function packSummary(pack) {
  return {
    id: pack.id,
    version: pack.version,
    name: pack.name,
    description: pack.description,
    language: pack.language,
    category: pack.category,
    tags: pack.tags,
    order: pack.order,
    itemCount: pack.items.length,
    ...(pack.source === undefined ? {} : { source: pack.source }),
  }
}

export function packSummaries(packs) {
  return [...packs.values()]
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
    .map(packSummary)
}

function packFacets(pack) {
  const categoryCounts = new Map()
  const tagCounts = new Map()
  for (const item of pack.items) {
    if (item.category) categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1)
    for (const tag of item.tags) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)
  }
  return {
    categories: [...categoryCounts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    tagCounts: [...tagCounts.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag)),
  }
}

function packItemView(item) {
  return {
    id: item.id,
    title: item.title,
    text: item.text,
    category: item.category,
    tags: item.tags,
    note: item.note,
  }
}

function matchesPackItem(item, filters, lowerTerms) {
  if (typeof filters.category === 'string' && filters.category !== '' && item.category !== filters.category) return false
  if (lowerTerms.length > 0) {
    const haystack = [item.title, item.text, item.note, item.category, ...item.tags].join('\n').toLowerCase()
    for (const term of lowerTerms) {
      if (!haystack.includes(term)) return false
    }
  }
  return true
}

/** Pack detail with search/category filtering and the pack's full category facets. */
export function packDetail(pack, filters = {}) {
  const terms = parseLiteralTerms(typeof filters.q === 'string' ? filters.q : '')
  const lowerTerms = terms.map(term => term.toLowerCase())
  const matched = pack.items.filter(item => matchesPackItem(item, filters, lowerTerms))
  const requestedSize = Number(filters.pageSize)
  const pageSize = Number.isFinite(requestedSize) && requestedSize > 0
    ? Math.min(100, Math.floor(requestedSize))
    : 40
  const requestedPage = Number(filters.page)
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.floor(requestedPage) : 1
  const start = (page - 1) * pageSize
  const items = matched.slice(start, start + pageSize).map(packItemView)
  return {
    ...packSummary(pack),
    items,
    total: matched.length,
    matchedItemIds: matched.map(item => item.id),
    page,
    pageSize,
    hasMore: start + items.length < matched.length,
    ...packFacets(pack),
  }
}

function packMatchScore(pack, item, lowerTerms) {
  const title = item.title.toLowerCase()
  const tags = item.tags.map(tag => tag.toLowerCase())
  const category = item.category.toLowerCase()
  const note = item.note.toLowerCase()
  const text = item.text.toLowerCase()
  const packTerms = [pack.name, pack.category, ...pack.tags].join('\n').toLowerCase()
  let score = 0
  for (const term of lowerTerms) {
    let termScore = 0
    // A query that names a scenario pack should surface that scene first,
    // ahead of unrelated archive entries that merely mention the phrase.
    if (packTerms.includes(term)) termScore += 20
    if (title.includes(term)) termScore += 12
    if (category.includes(term) || tags.some(tag => tag.includes(term))) termScore += 6
    if (note.includes(term)) termScore += 2
    if (text.includes(term)) termScore += 1
    if (termScore === 0) return 0
    score += termScore
  }
  return score
}

/**
 * Search every bundled pack at once for the composer picker. Results prefer
 * better field matches, then earlier (scene) packs, and collapse identical
 * prompt texts across packs.
 */
export function packSearch(packs, filters = {}) {
  const terms = parseLiteralTerms(typeof filters.q === 'string' ? filters.q : '')
  const lowerTerms = terms.map(term => term.toLowerCase())
  const requestedSize = Number(filters.pageSize)
  const pageSize = Number.isFinite(requestedSize) && requestedSize > 0
    ? Math.min(60, Math.floor(requestedSize))
    : 30
  const requestedPage = Number(filters.page)
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.floor(requestedPage) : 1
  if (lowerTerms.length === 0) {
    return { query: '', items: [], total: 0, page, pageSize, hasMore: false }
  }
  const sortedPacks = [...packs.values()]
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
  const matched = []
  const seen = new Set()
  let order = 0
  for (const pack of sortedPacks) {
    for (const item of pack.items) {
      const score = packMatchScore(pack, item, lowerTerms)
      if (score === 0) continue
      const fingerprint = promptFingerprint(item.text)
      if (seen.has(fingerprint)) continue
      seen.add(fingerprint)
      matched.push({ score, packOrder: pack.order, order: order++, pack, item })
    }
  }
  matched.sort((a, b) => b.score - a.score || a.packOrder - b.packOrder || a.order - b.order)
  const start = (page - 1) * pageSize
  const items = matched.slice(start, start + pageSize).map(({ pack, item }) => ({
    ...packItemView(item),
    packId: pack.id,
    packName: pack.name,
  }))
  return {
    query: terms.join(' '),
    items,
    total: matched.length,
    page,
    pageSize,
    hasMore: start + items.length < matched.length,
  }
}

/**
 * Add ephemeral pack metadata to a library item for display. Never persisted:
 * sourcePackName / updateAvailable / edited are computed from current packs.
 */
export function decorateLibraryItem(item, packs) {
  const ref = item?.sourcePack
  if (!ref || !packs || typeof packs.get !== 'function') return item
  const pack = packs.get(ref.id)
  if (!pack) return item
  const packItem = pack.items.find(entry => entry.id === ref.itemId)
  if (!packItem) return item
  const decorated = { ...item, sourcePackName: pack.name, sourcePackVersion: pack.version }
  if (pack.source !== undefined) decorated.sourcePackSource = pack.source
  const currentHash = contentHash(packItem)
  if (currentHash === ref.hash) return decorated
  if (contentHash(item) === ref.hash) decorated.updateAvailable = true
  else decorated.edited = true
  return decorated
}

/** Return normalized pack items for the requested ids (all items when omitted). */
export function pickPackItems(pack, itemIds) {
  if (itemIds === undefined || itemIds === null) return [...pack.items]
  if (!Array.isArray(itemIds)) throw new Error('itemIds must be an array')
  if (itemIds.length === 0) throw new Error('itemIds must not be empty')
  const unique = [...new Set(itemIds)]
  const items = []
  for (const id of unique) {
    if (typeof id !== 'string') throw new Error('itemIds must be strings')
    const item = pack.items.find(entry => entry.id === id)
    if (!item) throw new Error(`unknown pack item: ${id}`)
    items.push(item)
  }
  return items
}
