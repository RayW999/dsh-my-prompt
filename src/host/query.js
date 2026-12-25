/**
 * Query syntax shared by the history archive and the saved-prompt library.
 *
 * Plain whitespace-separated tokens are ANDed literal terms; double quotes
 * keep a phrase together. `-term` excludes, `tag:value` / `-tag:value` filter
 * tags, `session:value` / `-session:value` filter the source session, and
 * `after:YYYY-MM-DD` / `before:YYYY-MM-DD` bound dates inclusively in the
 * Host's local timezone. Unknown prefixes stay ordinary literal terms.
 */

export const QUERY_MAX_TERMS = 12
export const QUERY_MAX_FILTERS = 12

/** Field scopes accepted by saved-prompt search. */
export const SEARCH_SCOPES = Object.freeze(['text', 'note', 'tags', 'all'])

/** Missing, malformed or unknown scopes fall back to all fields. */
export function normalizeSearchScope(value) {
  const scope = typeof value === 'string' ? value.trim().toLowerCase() : ''
  return SEARCH_SCOPES.includes(scope) ? scope : 'all'
}

function emptyQuery() {
  return {
    include: [],
    exclude: [],
    tags: [],
    excludeTags: [],
    sessions: [],
    excludeSessions: [],
    after: undefined,
    before: undefined,
  }
}

/**
 * Split on whitespace outside quotes. Quote characters are syntax, including
 * when they follow a filter prefix such as `tag:"code review"`.
 */
function tokenize(input) {
  const tokens = []
  let current = []
  let quote = null
  for (const char of input.trim()) {
    if (quote !== null) {
      if (char === quote) quote = null
      else current.push({ char, quoted: true })
      continue
    }
    if (char === '"' || char === '“' || char === '”') {
      quote = char === '“' || char === '”' ? '”' : '"'
      continue
    }
    if (/\s/.test(char)) {
      if (current.length > 0) tokens.push(current)
      current = []
      continue
    }
    current.push({ char, quoted: false })
  }
  if (current.length > 0) tokens.push(current)
  return tokens
}

function addUnique(list, value, max) {
  const key = value.toLowerCase()
  if (list.some(item => item.toLowerCase() === key)) return
  if (list.length < max) list.push(value)
}

/** Parse YYYY-MM-DD as a real local calendar date; return its inclusive bounds. */
function localDay(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
  if (match === null) return null
  const year = Number(match[1])
  const month = Number(match[2])
  const day = Number(match[3])
  const start = new Date(year, month - 1, day)
  if (start.getFullYear() !== year || start.getMonth() !== month - 1 || start.getDate() !== day) return null
  const end = new Date(year, month - 1, day + 1).getTime() - 1
  return { start: start.getTime(), end }
}

export function parseQuery(input) {
  const query = emptyQuery()
  if (typeof input !== 'string') return query
  for (const token of tokenize(input)) {
    // Quoted tokens may contain inner whitespace; trim only the edges, like
    // the original phrase parser did, so `" "` is not a match-all term.
    let begin = 0
    let finish = token.length
    while (begin < finish && /\s/.test(token[begin].char)) begin += 1
    while (finish > begin && /\s/.test(token[finish - 1].char)) finish -= 1
    const parts = token.slice(begin, finish)
    const text = parts.map(part => part.char).join('')
    if (text === '') continue
    let negated = false
    let bodyStart = 0
    if (text.length > 1 && text.startsWith('-') && parts[0].quoted === false) {
      negated = true
      bodyStart = 1
    }
    if (negated) {
      while (bodyStart < parts.length && /\s/.test(parts[bodyStart].char)) bodyStart += 1
    }
    const body = text.slice(bodyStart)
    if (body === '') continue
    const colon = body.indexOf(':')
    const prefix = colon > 0 ? body.slice(0, colon).toLowerCase() : ''
    const value = colon > 0 ? body.slice(colon + 1).trim() : ''
    // Quoted text is always a literal phrase, even when it looks like syntax:
    // `"tag:work"` and `-"after:2026-01-01"` remain plain terms. A prefix
    // such as `tag:` in `tag:"code review"` is outside the quotes and stays
    // an operator.
    const quotedPrefix = colon > 0 && parts.slice(bodyStart, bodyStart + colon).some(part => part.quoted)
    const operator = colon > 0 && !quotedPrefix

    if (operator && prefix === 'tag' && value !== '') {
      addUnique(negated ? query.excludeTags : query.tags, value, QUERY_MAX_FILTERS)
      continue
    }
    if (operator && prefix === 'session' && value !== '') {
      addUnique(negated ? query.excludeSessions : query.sessions, value, QUERY_MAX_FILTERS)
      continue
    }
    if (operator && !negated && (prefix === 'after' || prefix === 'before') && value !== '') {
      const range = localDay(value)
      if (range !== null) {
        if (prefix === 'after') {
          query.after = query.after === undefined ? range.start : Math.max(query.after, range.start)
        } else {
          query.before = query.before === undefined ? range.end : Math.min(query.before, range.end)
        }
        continue
      }
    }

    if (negated) addUnique(query.exclude, body, QUERY_MAX_TERMS)
    else addUnique(query.include, body, QUERY_MAX_TERMS)
  }
  return query
}

/** Positive literal terms for backwards-compatible callers and highlighting. */
export function parseTerms(query) {
  return parseQuery(query).include
}

/**
 * Literal-only terms for curated pack search (the pre-0.5.1 behavior): spaces
 * are AND, double/curly quotes group phrases, and `-word`, `tag:`, `after:`
 * remain ordinary text instead of becoming query operators.
 */
export function parseLiteralTerms(query) {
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
      quote = char === '“' || char === '”' ? '”' : '"'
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
  return unique.slice(0, QUERY_MAX_TERMS)
}

/** True when every included term is present and no excluded term is present. */
export function matchesTextQuery(haystack, query) {
  const text = String(haystack ?? '').toLowerCase()
  for (const term of query.include) {
    if (!text.includes(term.toLowerCase())) return false
  }
  for (const term of query.exclude) {
    if (text.includes(term.toLowerCase())) return false
  }
  return true
}

/** Tag comparison is case-insensitive and exact per tag. */
export function matchesTagQuery(tags, query) {
  const list = (Array.isArray(tags) ? tags : []).map(tag => String(tag).toLowerCase())
  for (const tag of query.tags) {
    if (!list.includes(tag.toLowerCase())) return false
  }
  for (const tag of query.excludeTags) {
    if (list.includes(tag.toLowerCase())) return false
  }
  return true
}

/** Match the session id or a literal part of its title, case-insensitively. */
export function matchesSessionQuery(sessionId, sessionTitle, query) {
  const id = String(sessionId ?? '').toLowerCase()
  const title = String(sessionTitle ?? '').toLowerCase()
  const matches = value => {
    const needle = value.toLowerCase()
    return (id !== '' && id === needle) || (title !== '' && title.includes(needle))
  }
  for (const session of query.sessions) {
    if (!matches(session)) return false
  }
  for (const session of query.excludeSessions) {
    if (matches(session)) return false
  }
  return true
}

/** Date bounds are inclusive; missing time fails only when bounds exist. */
export function matchesTimeQuery(time, query) {
  if (query.after === undefined && query.before === undefined) return true
  if (!Number.isFinite(time)) return false
  if (query.after !== undefined && time < query.after) return false
  if (query.before !== undefined && time > query.before) return false
  return true
}
