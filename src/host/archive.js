/**
 * Pure projection, search and pagination helpers for the prompt archive.
 *
 * The Session log is always the source of truth. These helpers only build a
 * derived in-memory view and are safe to re-run at any time.
 */

import { annotationView } from './annotations.js'

/** Stable id for one human prompt event. */
export function promptKey(sessionId, seq) {
  return `${sessionId}:${seq}`
}

/** Extract the human-visible text and attachment count from a content array. */
export function textOfPromptContent(content) {
  if (!Array.isArray(content)) return { text: '', attachments: 0 }
  const parts = []
  let attachments = 0
  for (const block of content) {
    if (!block || typeof block !== 'object') continue
    if (block.type === 'text' && typeof block.text === 'string') parts.push(block.text)
    else if (block.type === 'image' || block.type === 'file') attachments += 1
  }
  return { text: parts.join('\n'), attachments }
}

/**
 * Return the prompt carried by one human-authored `user/message`, or null for
 * assistant/tool events and for synthetic user-role messages (source != user).
 */
export function extractUserPrompt(event) {
  if (!event || event.type !== 'user/message' || event.data?.source?.kind !== 'user') return null
  const { text, attachments } = textOfPromptContent(event.data.content)
  if (text.length === 0 && attachments === 0) return null
  return { text, attachments }
}

/** Latest folded title in a raw event list, or an empty string when untitled. */
export function titleFromEvents(events) {
  if (!Array.isArray(events)) return ''
  for (let index = events.length - 1; index >= 0; index -= 1) {
    const event = events[index]
    if (event?.type === 'session/title' && typeof event.data?.title === 'string' && event.data.title.trim() !== '') {
      return event.data.title
    }
  }
  return ''
}

/**
 * Build one session archive from a SessionLogSnapshot. Fork-inherited events
 * are skipped so rewind/child copies do not duplicate prompts owned by the
 * source session.
 */
export function buildSessionArchive(record, snapshot) {
  const header = snapshot?.session ?? record?.header
  if (!header || typeof header.id !== 'string') return null
  const events = Array.isArray(snapshot?.events) ? snapshot.events : []
  const inherited = Number(snapshot?.inheritedEventCount)
  const start = Number.isFinite(inherited) ? Math.max(0, inherited) : 0
  const title = titleFromEvents(events)
  const prompts = []
  let promptIndex = 0
  for (let index = start; index < events.length; index += 1) {
    const event = events[index]
    const extracted = extractUserPrompt(event)
    if (!extracted) continue
    promptIndex += 1
    prompts.push({
      id: promptKey(header.id, event.seq),
      sessionId: header.id,
      seq: event.seq,
      promptIndex,
      text: extracted.text,
      textLower: extracted.text.toLowerCase(),
      attachments: extracted.attachments,
      time: Number.isFinite(Number(event.time)) ? Number(event.time) : Number(header.createdAt) || 0,
    })
  }
  if (prompts.length === 0) return null
  return {
    id: header.id,
    title,
    cwd: typeof header.cwd === 'string' && header.cwd !== '' ? header.cwd : null,
    createdAt: Number(header.createdAt) || 0,
    origin: header.origin ?? null,
    lastAt: prompts.reduce((latest, prompt) => Math.max(latest, prompt.time), 0),
    prompts,
  }
}

/**
 * Split a search query into literal terms. Whitespace separates terms; double
 * quotes (ASCII or curly) keep a phrase together. All terms are ANDed.
 */
export function parseTerms(query) {
  if (typeof query !== 'string') return []
  const terms = []
  let current = ''
  let quote = null
  for (const char of query.trim()) {
    if (quote !== null) {
      if (char === quote) {
        if (current.trim() !== '') terms.push(current.trim())
        current = ''
        quote = null
      } else {
        current += char
      }
      continue
    }
    if (char === '"' || char === '“' || char === '”') {
      if (current.trim() !== '') terms.push(current.trim())
      current = ''
      quote = char === '“' ? '”' : char === '”' ? '”' : '"'
      continue
    }
    if (/\s/.test(char)) {
      if (current.trim() !== '') terms.push(current.trim())
      current = ''
      continue
    }
    current += char
  }
  if (current.trim() !== '') terms.push(current.trim())
  const seen = new Set()
  const unique = []
  for (const term of terms) {
    const key = term.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    unique.push(term)
  }
  return unique.slice(0, 12)
}

export function isSessionHidden(sessionId, hiddenSessions) {
  return hiddenSessions != null && typeof hiddenSessions.has === 'function' && hiddenSessions.has(sessionId) === true
}

/** True when either the prompt itself or its whole session is hidden. */
export function isPromptHidden(prompt, annotation, hiddenSessions) {
  return annotation?.hidden === true || isSessionHidden(prompt.sessionId, hiddenSessions)
}

function matchesPrompt(prompt, session, annotation, filters, lowerTerms) {
  const workspace = filters.workspace
  if (typeof workspace === 'string' && workspace !== '' && (session.cwd ?? '') !== workspace) return false
  if (typeof filters.from === 'number' && prompt.time < filters.from) return false
  if (typeof filters.to === 'number' && prompt.time > filters.to) return false
  if (filters.favoriteOnly === true && annotation?.favorite !== true) return false
  if (typeof filters.tag === 'string' && filters.tag !== '') {
    if (!Array.isArray(annotation?.tags) || !annotation.tags.includes(filters.tag)) return false
  }
  if (lowerTerms.length > 0) {
    const haystack = prompt.textLower ?? prompt.text.toLowerCase()
    for (const term of lowerTerms) {
      if (!haystack.includes(term)) return false
    }
  }
  return true
}

function relevanceScore(prompt, lowerTerms) {
  if (lowerTerms.length === 0) return 0
  const haystack = prompt.textLower ?? prompt.text.toLowerCase()
  let score = 0
  for (const term of lowerTerms) {
    let from = 0
    while (from < haystack.length) {
      const at = haystack.indexOf(term, from)
      if (at === -1) break
      score += 1
      from = at + Math.max(1, term.length)
    }
  }
  return score
}

function sortMatched(matched, sort, terms) {
  const byNewest = (a, b) => b.prompt.time - a.prompt.time || b.prompt.seq - a.prompt.seq || a.prompt.id.localeCompare(b.prompt.id)
  const byOldest = (a, b) => a.prompt.time - b.prompt.time || a.prompt.seq - b.prompt.seq || a.prompt.id.localeCompare(b.prompt.id)
  if (sort === 'oldest') return [...matched].sort(byOldest).map(item => ({ ...item, score: 0 }))
  if (sort === 'relevance' && terms.length > 0) {
    const lowerTerms = terms.map(term => term.toLowerCase())
    return matched
      .map(item => ({ ...item, score: relevanceScore(item.prompt, lowerTerms) }))
      .sort((a, b) => b.score - a.score || byNewest(a, b))
  }
  return [...matched].sort(byNewest).map(item => ({ ...item, score: 0 }))
}

/**
 * Apply search and filters. Session summaries are computed under all filters
 * except the selected session, so the left rail can show match counts while
 * one session is open.
 */
export function selectPrompts(sessions, annotations, filters = {}, hiddenSessions = null) {
  const terms = Array.isArray(filters.terms) ? filters.terms : parseTerms(filters.q)
  const lowerTerms = terms.map(term => term.toLowerCase())
  const selectedSession = typeof filters.sessionId === 'string' && filters.sessionId !== '' ? filters.sessionId : null
  const matched = []
  const sessionSummaries = []
  let allMatchedTotal = 0
  for (const session of sessions.values()) {
    if (!session.prompts || session.prompts.length === 0) continue
    if (isSessionHidden(session.id, hiddenSessions)) continue
    const visiblePrompts = session.prompts.filter(prompt => annotations.get(prompt.id)?.hidden !== true)
    if (visiblePrompts.length === 0) continue
    let count = 0
    for (const prompt of visiblePrompts) {
      const annotation = annotations.get(prompt.id) ?? null
      if (!matchesPrompt(prompt, session, annotation, filters, lowerTerms)) continue
      count += 1
      allMatchedTotal += 1
      if (selectedSession === null || selectedSession === session.id) {
        matched.push({ prompt, session, annotation })
      }
    }
    sessionSummaries.push({
      id: session.id,
      title: session.title || '',
      cwd: session.cwd ?? null,
      createdAt: session.createdAt,
      lastAt: session.lastAt,
      promptCount: visiblePrompts.length,
      matchedCount: count,
    })
  }
  sessionSummaries.sort((a, b) => b.lastAt - a.lastAt || a.id.localeCompare(b.id))
  const sorted = sortMatched(matched, filters.sort, terms)
  return { items: sorted, sessions: sessionSummaries, terms, allMatchedTotal, total: sorted.length }
}

export function serializePrompt(item) {
  const { prompt, session, annotation } = item
  return {
    id: prompt.id,
    sessionId: prompt.sessionId,
    seq: prompt.seq,
    promptIndex: prompt.promptIndex,
    text: prompt.text,
    time: prompt.time,
    attachments: prompt.attachments,
    sessionTitle: session.title || '',
    cwd: session.cwd ?? null,
    annotation: annotationView(annotation),
  }
}

/** Global counts and filter options for the page chrome. */
export function buildFacets(sessions, annotations, hiddenSessions = null) {
  let totalPrompts = 0
  let totalSessions = 0
  let favorites = 0
  let hiddenPrompts = 0
  let hiddenSessionCount = 0
  const tagCounts = new Map()
  const workspaceCounts = new Map()
  for (const session of sessions.values()) {
    const prompts = Array.isArray(session.prompts) ? session.prompts : []
    if (prompts.length === 0) continue
    if (isSessionHidden(session.id, hiddenSessions)) {
      hiddenSessionCount += 1
      hiddenPrompts += prompts.length
      continue
    }
    let visiblePrompts = 0
    for (const prompt of prompts) {
      const annotation = annotations.get(prompt.id)
      if (annotation?.hidden === true) {
        hiddenPrompts += 1
        continue
      }
      visiblePrompts += 1
      if (annotation?.favorite === true) favorites += 1
      for (const tag of annotation?.tags ?? []) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)
    }
    if (visiblePrompts === 0) continue
    totalSessions += 1
    totalPrompts += visiblePrompts
    if (session.cwd) workspaceCounts.set(session.cwd, (workspaceCounts.get(session.cwd) ?? 0) + visiblePrompts)
  }
  const tags = [...tagCounts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
  const workspaces = [...workspaceCounts.entries()]
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => a.path.localeCompare(b.path))
  return {
    stats: { totalPrompts, totalSessions, favorites, tags: tags.length, hiddenPrompts, hiddenSessions: hiddenSessionCount },
    tagCounts: tags,
    workspaces,
  }
}

export function queryState(sessions, annotations, filters, page = 1, pageSize = 40, hiddenSessions = null) {
  const result = selectPrompts(sessions, annotations, filters, hiddenSessions)
  const safePageSize = Math.min(100, Math.max(1, Number(pageSize) || 40))
  const safePage = Math.min(1_000_000, Math.max(1, Number(page) || 1))
  const start = (safePage - 1) * safePageSize
  const items = result.items.slice(start, start + safePageSize).map(serializePrompt)
  const facets = buildFacets(sessions, annotations, hiddenSessions)
  return {
    items,
    total: result.total,
    allMatchedTotal: result.allMatchedTotal,
    page: safePage,
    pageSize: safePageSize,
    hasMore: start + items.length < result.total,
    sessions: result.sessions,
    terms: result.terms,
    ...facets,
  }
}
