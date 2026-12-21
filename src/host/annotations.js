/**
 * Prompt annotations: the small amount of user-owned metadata kept beside the
 * read-only session archive. Nothing here is ever written back to a Session.
 */

export const MAX_TAGS = 12
export const MAX_TAG_LENGTH = 30
export const MAX_NOTE_LENGTH = 4000

/** Validate and normalize a tag list. Throws on invalid input. */
export function normalizeTags(input) {
  if (!Array.isArray(input)) throw new Error('tags must be an array of strings')
  const result = []
  const seen = new Set()
  for (const raw of input) {
    if (typeof raw !== 'string') throw new Error('tags must be an array of strings')
    const tag = raw.trim().replace(/^#+/, '').replace(/\s+/g, ' ')
    if (tag === '') continue
    if (tag.length > MAX_TAG_LENGTH) throw new Error(`a tag can have at most ${MAX_TAG_LENGTH} characters`)
    const key = tag.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    result.push(tag)
  }
  if (result.length > MAX_TAGS) throw new Error(`at most ${MAX_TAGS} tags per prompt`)
  return result
}

export function normalizeNote(input) {
  if (typeof input !== 'string') throw new Error('note must be a string')
  const note = input.trim()
  if (note.length > MAX_NOTE_LENGTH) throw new Error(`a note can have at most ${MAX_NOTE_LENGTH} characters`)
  return note
}

/** Return the first schema problem of a stored annotation, or null when valid. */
export function annotationProblem(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return 'annotation must be an object'
  if (value.favorite !== undefined && typeof value.favorite !== 'boolean') return 'favorite must be a boolean'
  if (value.tags !== undefined) {
    if (!Array.isArray(value.tags) || value.tags.some(tag => typeof tag !== 'string')) return 'tags must be a string array'
  }
  if (value.note !== undefined && typeof value.note !== 'string') return 'note must be a string'
  if (value.hidden !== undefined && typeof value.hidden !== 'boolean') return 'hidden must be a boolean'
  if (value.updatedAt !== undefined && typeof value.updatedAt !== 'number') return 'updatedAt must be a number'
  return null
}

export function annotationHasContent(annotation) {
  return annotation?.favorite === true
    || annotation?.hidden === true
    || (Array.isArray(annotation?.tags) && annotation.tags.length > 0)
    || (typeof annotation?.note === 'string' && annotation.note.trim() !== '')
}

/**
 * Merge one partial update into an annotation.
 * @param existing - currently stored annotation, or undefined.
 * @param patch - only favorite, tags and note are accepted.
 * @returns the complete next record, or null when nothing remains to store.
 */
export function applyAnnotationPatch(existing, patch) {
  if (patch === null || typeof patch !== 'object' || Array.isArray(patch)) throw new Error('annotation payload must be an object')
  const allowed = new Set(['favorite', 'tags', 'note', 'hidden'])
  for (const key of Object.keys(patch)) {
    if (!allowed.has(key)) throw new Error(`unsupported annotation field: ${key}`)
  }
  const next = {
    favorite: existing?.favorite === true,
    tags: Array.isArray(existing?.tags) ? existing.tags : [],
    note: typeof existing?.note === 'string' ? existing.note : '',
    hidden: existing?.hidden === true,
  }
  if (Object.prototype.hasOwnProperty.call(patch, 'favorite')) {
    if (typeof patch.favorite !== 'boolean') throw new Error('favorite must be a boolean')
    next.favorite = patch.favorite
  }
  if (Object.prototype.hasOwnProperty.call(patch, 'tags')) next.tags = normalizeTags(patch.tags)
  if (Object.prototype.hasOwnProperty.call(patch, 'note')) next.note = normalizeNote(patch.note)
  if (Object.prototype.hasOwnProperty.call(patch, 'hidden')) {
    if (typeof patch.hidden !== 'boolean') throw new Error('hidden must be a boolean')
    next.hidden = patch.hidden
  }
  if (!annotationHasContent(next)) return null
  return { favorite: next.favorite, tags: next.tags, note: next.note, hidden: next.hidden, updatedAt: Date.now() }
}

/** Public shape sent to the page. Older stored rows receive safe defaults. */
export function annotationView(annotation) {
  if (!annotation) return null
  return {
    favorite: annotation.favorite === true,
    tags: Array.isArray(annotation.tags) ? annotation.tags : [],
    note: typeof annotation.note === 'string' ? annotation.note : '',
    hidden: annotation.hidden === true,
    updatedAt: typeof annotation.updatedAt === 'number' ? annotation.updatedAt : 0,
  }
}
