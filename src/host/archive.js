/**
 * Pure projection, search and pagination helpers for the prompt archive.
 *
 * The Session log is always the source of truth. These helpers only build a
 * derived in-memory view and are safe to re-run at any time.
 */

import { annotationView } from './annotations.js'
import {
  matchesSessionQuery,
  matchesTagQuery,
  matchesTextQuery,
  matchesTimeQuery,
  parseQuery,
} from './query.js'

export { parseTerms } from './query.js'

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

export function isSessionHidden(sessionId, hiddenSessions) {
  return hiddenSessions != null && typeof hiddenSessions.has === 'function' && hiddenSessions.has(sessionId) === true
}

/** True when either the prompt itself or its whole session is hidden. */
export function isPromptHidden(prompt, annotation, hiddenSessions) {
  return annotation?.hidden === true || isSessionHidden(prompt.sessionId, hiddenSessions)
}

/**
 * Normalize prompt text for duplicate grouping only: line endings become LF
 * and leading/trailing whitespace is trimmed. Case and internal whitespace
 * stay significant, and displayed/copied prompt text is never modified.
 */
export function normalizePromptForMerge(text) {
  return String(text ?? '').replace(/\r\n?/g, '\n').trim()
}

function mergeKeyForPrompt(prompt) {
  const normalized = normalizePromptForMerge(prompt.text)
  // Attachment-only prompts have no visible text to compare, so never group them.
  return normalized === '' ? `attachment:${prompt.id}` : `text:${normalized}`
}

function matchesPrompt(prompt, session, annotation, filters, query) {
  const workspace = filters.workspace
  if (typeof workspace === 'string' && workspace !== '' && (session.cwd ?? '') !== workspace) return false
  if (typeof filters.from === 'number' && prompt.time < filters.from) return false
  if (typeof filters.to === 'number' && prompt.time > filters.to) return false
  if (filters.favoriteOnly === true && annotation?.favorite !== true) return false
  if (typeof filters.tag === 'string' && filters.tag !== '') {
    if (!Array.isArray(annotation?.tags) || !annotation.tags.includes(filters.tag)) return false
  }
  if (!matchesTimeQuery(prompt.time, query)) return false
  if (!matchesTagQuery(annotation?.tags, query)) return false
  if (!matchesSessionQuery(session.id, session.title, query)) return false
  if (!matchesTextQuery(prompt.textLower ?? prompt.text.toLowerCase(), query)) return false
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

function byNewestPrompt(a, b) {
  return b.prompt.time - a.prompt.time || b.prompt.seq - a.prompt.seq || a.prompt.id.localeCompare(b.prompt.id)
}

function byOldestPrompt(a, b) {
  return a.prompt.time - b.prompt.time || a.prompt.seq - b.prompt.seq || a.prompt.id.localeCompare(b.prompt.id)
}

function sortMatched(matched, sort, terms) {
  if (sort === 'oldest') return [...matched].sort(byOldestPrompt).map(item => ({ ...item, score: 0 }))
  if (sort === 'relevance' && terms.length > 0) {
    const lowerTerms = terms.map(term => term.toLowerCase())
    return matched
      .map(item => ({ ...item, score: relevanceScore(item.prompt, lowerTerms) }))
      .sort((a, b) => b.score - a.score || byNewestPrompt(a, b))
  }
  return [...matched].sort(byNewestPrompt).map(item => ({ ...item, score: 0 }))
}

/**
 * Apply search and filters. Session summaries are computed under all filters
 * except the selected session, so the left rail can show match counts while
 * one session is open.
 */
export function selectPrompts(sessions, annotations, filters = {}, hiddenSessions = null) {
  const query = Array.isArray(filters.terms)
    ? {
        include: filters.terms,
        exclude: [],
        tags: [],
        excludeTags: [],
        sessions: [],
        excludeSessions: [],
        after: undefined,
        before: undefined,
      }
    : parseQuery(filters.q)
  const terms = query.include
  const selectedSession = typeof filters.sessionId === 'string' && filters.sessionId !== '' ? filters.sessionId : null
  const dedupe = filters.dedupe === true
  const matchedAll = []
  const sessionSummaries = []
  for (const session of sessions.values()) {
    if (!session.prompts || session.prompts.length === 0) continue
    if (isSessionHidden(session.id, hiddenSessions)) continue
    const visiblePrompts = session.prompts.filter(prompt => annotations.get(prompt.id)?.hidden !== true)
    if (visiblePrompts.length === 0) continue
    let count = 0
    for (const prompt of visiblePrompts) {
      const annotation = annotations.get(prompt.id) ?? null
      if (!matchesPrompt(prompt, session, annotation, filters, query)) continue
      count += 1
      matchedAll.push({ prompt, session, annotation })
    }
    sessionSummaries.push({
      id: session.id,
      title: session.title || '',
      cwd: session.cwd ?? null,
      createdAt: session.createdAt,
      lastAt: session.lastAt,
      promptCount: visiblePrompts.length,
      matchedCount: dedupe ? 0 : count,
    })
  }

  let items
  let allMatchedTotal
  let occurrenceTotal
  let allOccurrenceTotal = matchedAll.length
  if (!dedupe) {
    const selected = selectedSession === null
      ? matchedAll
      : matchedAll.filter(item => item.session.id === selectedSession)
    items = sortMatched(selected, filters.sort, terms)
    allMatchedTotal = matchedAll.length
    occurrenceTotal = items.length
  } else {
    const groups = new Map()
    for (const item of matchedAll) {
      const key = mergeKeyForPrompt(item.prompt)
      let group = groups.get(key)
      if (!group) {
        group = { items: [] }
        groups.set(key, group)
      }
      group.items.push(item)
    }
    const summaryById = new Map(sessionSummaries.map(summary => [summary.id, summary]))
    for (const group of groups.values()) {
      const seenSessions = new Set()
      for (const item of group.items) {
        if (seenSessions.has(item.session.id)) continue
        seenSessions.add(item.session.id)
        const summary = summaryById.get(item.session.id)
        if (summary) summary.matchedCount += 1
      }
    }
    allMatchedTotal = groups.size
    const lowerTerms = filters.sort === 'relevance' && terms.length > 0
      ? terms.map(term => term.toLowerCase())
      : []
    const scoreOf = item => lowerTerms.length > 0 ? relevanceScore(item.prompt, lowerTerms) : 0
    const selectedGroups = []
    for (const group of groups.values()) {
      const occurrences = selectedSession === null
        ? [...group.items]
        : group.items.filter(item => item.session.id === selectedSession)
      if (occurrences.length === 0) continue
      // The representative follows the active sort (earliest for oldest,
      // newest for newest/relevance); every occurrence stays in the group.
      occurrences.sort(filters.sort === 'oldest' ? byOldestPrompt : byNewestPrompt)
      selectedGroups.push({ occurrences })
    }
    if (filters.sort === 'oldest') {
      selectedGroups.sort((a, b) => byOldestPrompt(a.occurrences[0], b.occurrences[0]))
    } else if (lowerTerms.length > 0) {
      selectedGroups.sort((a, b) => {
        const left = a.occurrences[0]
        const right = b.occurrences[0]
        return scoreOf(right) - scoreOf(left) || byNewestPrompt(left, right)
      })
    } else {
      selectedGroups.sort((a, b) => byNewestPrompt(a.occurrences[0], b.occurrences[0]))
    }
    occurrenceTotal = 0
    items = selectedGroups.map(({ occurrences }) => {
      occurrenceTotal += occurrences.length
      const primary = occurrences[0]
      return { ...primary, occurrences, score: scoreOf(primary) }
    })
  }

  sessionSummaries.sort((a, b) => b.lastAt - a.lastAt || a.id.localeCompare(b.id))
  return {
    items,
    sessions: sessionSummaries,
    terms,
    allMatchedTotal,
    total: items.length,
    occurrenceTotal,
    allOccurrenceTotal,
    merged: dedupe,
  }
}

export function serializePrompt(item) {
  const { prompt, session, annotation } = item
  const view = {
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
  if (Array.isArray(item.occurrences)) {
    view.occurrences = item.occurrences.map(occurrence => serializePrompt(occurrence))
  }
  return view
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
    occurrenceTotal: result.occurrenceTotal,
    allOccurrenceTotal: result.allOccurrenceTotal,
    merged: result.merged,
    page: safePage,
    pageSize: safePageSize,
    hasMore: start + items.length < result.total,
    sessions: result.sessions,
    terms: result.terms,
    ...facets,
  }
}
