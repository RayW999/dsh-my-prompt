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
/** API contract version returned by GET /packs so a newer client can detect an unreloaded host. */
export const CURATED_SEARCH_VERSION = 2

const PACK_KEYS = new Set([
  'id', 'version', 'name', 'description', 'language', 'category', 'tags', 'aliases', 'order', 'items', 'source',
])
const SOURCE_KEYS = new Set(['repository', 'url', 'upstream', 'license', 'author', 'note', 'commit'])
const ITEM_KEYS = new Set(['id', 'title', 'text', 'category', 'tags', 'note'])
const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/
const VERSION_PATTERN = /^\d+\.\d+\.\d+$/
const MAX_PACK_ALIASES = 40
const MAX_PACK_ALIAS_LENGTH = 40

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

function normalizeAliases(raw) {
  if (!Array.isArray(raw)) throw new Error('pack aliases must be an array of strings')
  const result = []
  const seen = new Set()
  for (const value of raw) {
    if (typeof value !== 'string') throw new Error('pack aliases must be strings')
    const alias = value.trim().replace(/\s+/g, ' ')
    if (alias === '') continue
    if (alias.length > MAX_PACK_ALIAS_LENGTH) {
      throw new Error(`a pack alias can have at most ${MAX_PACK_ALIAS_LENGTH} characters`)
    }
    const key = alias.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    result.push(alias)
  }
  if (result.length > MAX_PACK_ALIASES) throw new Error(`a pack can have at most ${MAX_PACK_ALIASES} aliases`)
  return result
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
  const aliases = raw.aliases === undefined ? [] : normalizeAliases(raw.aliases)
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
    aliases,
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
    ...(Array.isArray(pack.aliases) && pack.aliases.length > 0 ? { aliases: pack.aliases } : {}),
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

const QUERY_SEPARATORS = /[、,，;；\/|｜\n]+|或者|还是|或/gu
const EDGE_PUNCTUATION = /^[\s\p{P}\p{S}]+|[\s\p{P}\p{S}]+$/gu
const QUERY_INTERNAL_FILLERS = /(?:帮我|帮忙|请问|我想|想要|想做|需要|怎么样|怎么|如何|怎样|一个|一份|一些|一下|关于|有关)/gu
const QUERY_LEADING_FILLERS = /^(?:请问|请帮我|帮我|帮忙|我想|想要|想做|需要|怎么|如何|怎样|怎么样|能不能|可以|麻烦|给我|找一下|找找|找|来|做个|做|搞|写(?!作)|制定|列出|推荐|生成|进行|一个|一份|一些|关于|有关|我有个|我有|有个)+/u
const QUERY_TRAILING_FILLERS = /(?:吗|呢|吧|啊|呀|嘛|的|一下|一些|看看|怎么做|怎么办|如何做|怎么搞|怎么用|怎么弄|的方法|的方案|的计划|的东西)+$/u
const SEARCH_META_BONUS = 24
const SEARCH_ALIAS_BONUS = 16
const MAX_SEARCH_TERMS = 12

function normalizeSearchText(value) {
  return String(value ?? '').normalize('NFKC').toLowerCase()
}

function cleanQueryText(value) {
  let text = normalizeSearchText(value)
    .replace(EDGE_PUNCTUATION, '')
    .replace(/\s+/g, ' ')
    .trim()
  text = text.replace(QUERY_INTERNAL_FILLERS, '').replace(/\s+/g, ' ').trim()
  let previous
  do {
    previous = text
    text = text
      .replace(QUERY_LEADING_FILLERS, '')
      .replace(QUERY_TRAILING_FILLERS, '')
      .replace(/\s+/g, ' ')
      .trim()
  } while (text !== previous && text !== '')
  return text.replace(EDGE_PUNCTUATION, '').trim()
}

function buildPackSearchEntry(pack) {
  const shortName = pack.name.split(' · ')[0]
  return {
    pack,
    metaTerms: [shortName, pack.category].map(normalizeSearchText),
    aliases: (pack.aliases ?? []).map(normalizeSearchText),
  }
}

function metaMatchesTerm(term, text) {
  if (text.includes(term)) return true
  return term.length >= 3 && text.length >= 2 && term.includes(text)
}

function aliasMatchesTerm(term, alias) {
  if (alias === term) return true
  if (alias.length >= 2 && term.includes(alias)) return true
  return term.length >= 3 && alias.includes(term)
}

function buildSearchTerms(query, packIndex) {
  const raw = normalizeSearchText(query)
  const segments = raw.split(QUERY_SEPARATORS).map(segment => segment.trim()).filter(Boolean)
  const knownPhrase = text => packIndex.some(entry => entry.aliases.includes(text) || entry.metaTerms.includes(text))
  const terms = []
  const seen = new Set()
  for (const segment of segments) {
    const cleaned = cleanQueryText(segment)
    if (cleaned === '') continue
    const pieces = knownPhrase(cleaned) ? [cleaned] : cleaned.split(/\s+/).map(cleanQueryText).filter(Boolean)
    for (const piece of pieces) {
      if (piece === '' || seen.has(piece)) continue
      seen.add(piece)
      terms.push(piece)
      if (terms.length >= MAX_SEARCH_TERMS) return terms
    }
  }
  return terms
}

function conceptForTerm(term, sceneEntries) {
  const meta = new Set()
  const alias = new Set()
  const exactAlias = new Set()
  for (const entry of sceneEntries) {
    if (entry.metaTerms.some(text => metaMatchesTerm(term, text))) meta.add(entry.pack.id)
    else if (entry.aliases.some(text => aliasMatchesTerm(term, text))) {
      alias.add(entry.pack.id)
      if (entry.aliases.includes(term)) exactAlias.add(entry.pack.id)
    }
  }
  return { meta, alias, exactAlias }
}

function itemFieldScore(item, term) {
  const title = item.title.toLowerCase()
  const tags = item.tags.map(tag => tag.toLowerCase())
  const category = item.category.toLowerCase()
  const note = item.note.toLowerCase()
  const text = item.text.toLowerCase()
  let score = 0
  let titleHit = false
  let strongHit = false
  if (title.includes(term)) {
    score += 12
    titleHit = true
    strongHit = true
  }
  if (category.includes(term) || tags.some(tag => tag.includes(term))) {
    score += 6
    strongHit = true
  }
  if (note.includes(term)) {
    score += 2
    strongHit = true
  }
  if (text.includes(term)) score += 1
  return { score, titleHit, strongHit }
}

function matchTerm(pack, item, term, concept) {
  let score = 0
  let viaConcept = false
  if (concept.meta.has(pack.id) || concept.exactAlias.has(pack.id)) {
    score += SEARCH_META_BONUS
    viaConcept = true
  } else if (concept.alias.has(pack.id)) {
    score += SEARCH_ALIAS_BONUS
    viaConcept = true
  }
  const field = itemFieldScore(item, term)
  score += field.score
  // A specific multi-character query that appears in a scene prompt's title is
  // a strong signal (e.g. "设计评审" → the design-review prompt in code/role),
  // so keep it visible alongside the whole related scene.
  if (pack.order < 100 && field.titleHit && term.length >= 3) score += 10
  if (score === 0) return null
  return { score, viaConcept, titleHit: field.titleHit, strongHit: field.strongHit }
}

/**
 * Search every bundled pack at once for the composer picker.
 *
 * Curated search is intentionally exploratory: list punctuation (、 , ; / or
 * "或") and spaces separate alternative keywords, and every keyword is OR-ed
 * with relevance scoring (items matching more or stronger fields rank first).
 * Filler words such as "做…", "怎么…" are stripped, and a keyword can match a
 * scene through its name/tags/aliases (e.g. "设计" or "做设计" → design pack;
 * "计划"/"规划" → planning pack; "grill-me" → brainstorming). Items belonging
 * to several matched scenes are interleaved so the first page represents all
 * requested directions, and archive hits never outrank curated scene matches.
 */
export function packSearch(packs, filters = {}) {
  const requestedSize = Number(filters.pageSize)
  const pageSize = Number.isFinite(requestedSize) && requestedSize > 0
    ? Math.min(60, Math.floor(requestedSize))
    : 30
  const requestedPage = Number(filters.page)
  const page = Number.isFinite(requestedPage) && requestedPage > 0 ? Math.floor(requestedPage) : 1
  const sortedPacks = [...packs.values()]
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name))
  const packIndex = sortedPacks.map(buildPackSearchEntry)
  const terms = buildSearchTerms(typeof filters.q === 'string' ? filters.q : '', packIndex)
  if (terms.length === 0) {
    return { query: '', terms: [], scenes: [], items: [], total: 0, page, pageSize, hasMore: false }
  }
  const sceneEntries = packIndex.filter(entry => entry.pack.order < 100)
  const concepts = new Map(terms.map(term => [term, conceptForTerm(term, sceneEntries)]))
  const allConceptPackIds = new Set()
  const packFirstTerm = new Map()
  const packConceptRank = new Map()
  terms.forEach((term, termIndex) => {
    const concept = concepts.get(term)
    for (const id of [...concept.meta, ...concept.alias]) {
      allConceptPackIds.add(id)
      if (!packFirstTerm.has(id)) packFirstTerm.set(id, termIndex)
      const rank = concept.meta.has(id) || concept.exactAlias.has(id) ? 0 : 1
      const previous = packConceptRank.get(id)
      if (previous === undefined || rank < previous) packConceptRank.set(id, rank)
    }
  })

  const matched = []
  let ordinal = 0
  for (const entry of packIndex) {
    for (const item of entry.pack.items) {
      let score = 0
      let matchedTerms = 0
      let firstTerm = -1
      let viaConcept = false
      let titleHit = false
      let strongHit = false
      for (let termIndex = 0; termIndex < terms.length; termIndex += 1) {
        const term = terms[termIndex]
        const hit = matchTerm(entry.pack, item, term, concepts.get(term))
        if (!hit) continue
        score += hit.score
        matchedTerms += 1
        if (firstTerm < 0) firstTerm = termIndex
        viaConcept = viaConcept || hit.viaConcept
        titleHit = titleHit || hit.titleHit
        strongHit = strongHit || hit.strongHit
      }
      if (matchedTerms === 0) continue
      // Once a keyword names a real scene, generic body mentions in unrelated
      // scene/archive entries are noise. Keep only concept-scene entries and
      // strong direct hits (title, category/tags or usage note).
      if (allConceptPackIds.size > 0 && !viaConcept && !strongHit) continue
      matched.push({
        score, matchedTerms, firstTerm, viaConcept, titleHit,
        packOrder: entry.pack.order, order: ordinal++, pack: entry.pack, item,
      })
    }
  }
  matched.sort((a, b) => (
    b.score - a.score ||
    b.matchedTerms - a.matchedTerms ||
    a.packOrder - b.packOrder ||
    a.order - b.order
  ))
  const seen = new Set()
  const deduped = []
  for (const entry of matched) {
    const fingerprint = promptFingerprint(entry.item.text)
    if (seen.has(fingerprint)) continue
    seen.add(fingerprint)
    deduped.push(entry)
  }

  let ordered = deduped
  if (terms.length > 1 && allConceptPackIds.size > 1) {
    const groups = [...allConceptPackIds]
      .map(id => deduped.filter(entry => entry.pack.id === id))
      .filter(group => group.length > 0)
      .sort((a, b) => (
        (packFirstTerm.get(a[0].pack.id) ?? 99) - (packFirstTerm.get(b[0].pack.id) ?? 99) ||
        a[0].packOrder - b[0].packOrder
      ))
    const interleaved = []
    const primary = new Set()
    const longest = groups.reduce((max, group) => Math.max(max, group.length), 0)
    for (let round = 0; round < longest; round += 1) {
      for (const group of groups) {
        const entry = group[round]
        if (!entry) continue
        interleaved.push(entry)
        primary.add(entry)
      }
    }
    ordered = [...interleaved, ...deduped.filter(entry => !primary.has(entry))]
  }

  let scenes
  if (allConceptPackIds.size > 0) {
    const conceptScenes = sceneEntries
      .filter(entry => allConceptPackIds.has(entry.pack.id))
      .sort((a, b) => (
        (packConceptRank.get(a.pack.id) ?? 1) - (packConceptRank.get(b.pack.id) ?? 1) ||
        (packFirstTerm.get(a.pack.id) ?? 99) - (packFirstTerm.get(b.pack.id) ?? 99) ||
        a.pack.order - b.pack.order
      ))
      .slice(0, 4)
      .map(entry => ({ id: entry.pack.id, name: entry.pack.name, itemCount: entry.pack.items.length }))
    const directScenes = []
    if (terms.length === 1 && terms[0].length >= 3) {
      const seenSceneIds = new Set(allConceptPackIds)
      for (const entry of deduped) {
        if (entry.pack.order >= 100 || !entry.titleHit || seenSceneIds.has(entry.pack.id)) continue
        seenSceneIds.add(entry.pack.id)
        directScenes.push({ id: entry.pack.id, name: entry.pack.name, itemCount: entry.pack.items.length })
      }
    }
    scenes = [...conceptScenes, ...directScenes].slice(0, 4)
  } else {
    const directScenes = new Map()
    for (const entry of deduped) {
      if (entry.pack.order >= 100 || directScenes.has(entry.pack.id)) continue
      directScenes.set(entry.pack.id, entry)
    }
    scenes = [...directScenes.values()].slice(0, 4)
      .map(entry => ({ id: entry.pack.id, name: entry.pack.name, itemCount: entry.pack.items.length }))
  }

  const start = (page - 1) * pageSize
  const items = ordered.slice(start, start + pageSize).map(({ pack, item }) => ({
    ...packItemView(item),
    packId: pack.id,
    packName: pack.name,
  }))
  return {
    query: terms.join(' '),
    terms,
    scenes,
    items,
    total: ordered.length,
    page,
    pageSize,
    hasMore: start + items.length < ordered.length,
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
