/**
 * Durable storage schema for plugin-owned data.
 *
 * `annotations` is the v0.1 data. `library_items` is reserved for the personal
 * prompt library planned in ROADMAP.md; opening the domain with the table now
 * avoids a storage migration when that module is wired up.
 */

import { annotationProblem } from './annotations.js'

function tableValidator(problemOf) {
  return {
    parse(value) {
      const problem = problemOf(value)
      if (problem !== null) throw new Error(problem)
      return value
    },
    safeParse(value) {
      try {
        return { success: true, data: this.parse(value) }
      } catch (error) {
        return { success: false, error }
      }
    },
  }
}

function libraryItemProblem(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return 'library item must be an object'
  for (const key of ['id', 'title', 'text']) {
    if (typeof value[key] !== 'string') return `library item ${key} must be a string`
  }
  if (typeof value.createdAt !== 'number') return 'library item createdAt must be a number'
  if (value.updatedAt !== undefined && typeof value.updatedAt !== 'number') return 'library item updatedAt must be a number'
  if (value.category !== undefined && typeof value.category !== 'string') return 'library item category must be a string'
  if (value.tags !== undefined && (!Array.isArray(value.tags) || value.tags.some(tag => typeof tag !== 'string'))) {
    return 'library item tags must be a string array'
  }
  if (value.favorite !== undefined && typeof value.favorite !== 'boolean') return 'library item favorite must be a boolean'
  if (value.note !== undefined && typeof value.note !== 'string') return 'library item note must be a string'
  return null
}

function hiddenSessionProblem(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return 'hidden session must be an object'
  if (typeof value.hiddenAt !== 'number' || !Number.isFinite(value.hiddenAt)) return 'hidden session hiddenAt must be a number'
  if (value.title !== undefined && typeof value.title !== 'string') return 'hidden session title must be a string'
  if (value.cwd !== undefined && value.cwd !== null && typeof value.cwd !== 'string') return 'hidden session cwd must be a string or null'
  return null
}

export const DOMAIN_SPEC = {
  name: 'dsh_my_prompt',
  version: 1,
  tables: {
    annotations: { valueSchema: tableValidator(annotationProblem) },
    library_items: { valueSchema: tableValidator(libraryItemProblem) },
    hidden_sessions: { valueSchema: tableValidator(hiddenSessionProblem) },
  },
}
