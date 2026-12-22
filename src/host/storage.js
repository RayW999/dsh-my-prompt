/**
 * Durable storage schema for plugin-owned data.
 *
 * `annotations` holds prompt metadata, `hidden_sessions` holds session-level
 * hiding and `library_items` is the personal prompt library. Additive tables
 * and fields keep the storage domain at version 1.
 */

import { annotationProblem } from './annotations.js'
import { libraryItemProblem } from './library.js'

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
