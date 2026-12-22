import { useSyncExternalStore } from 'react'
import { apiOptimizePrompt } from './api.js'

const IDLE = Object.freeze({
  phase: 'idle',
  source: '',
  result: null,
  error: '',
})

const states = new Map()
const controllers = new Map()
const listeners = new Set()

/** Pending interaction carrier that elects the composer panel in this Session. */
export class PromptOptimizeInteraction {
  constructor(sessionId) {
    this.kind = 'my-prompt-optimize'
    this.key = `my-prompt-optimize:${sessionId}`
    this.sessionId = sessionId
  }

  static keyOf(sessionId) {
    return `my-prompt-optimize:${sessionId}`
  }
}

function emit() {
  for (const listener of [...listeners]) listener()
}

function setState(sessionId, patch) {
  states.set(sessionId, { ...(states.get(sessionId) ?? IDLE), ...patch })
  emit()
}

export function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function getOptimizeState(sessionId) {
  if (typeof sessionId !== 'string' || sessionId === '') return IDLE
  return states.get(sessionId) ?? IDLE
}

export function useOptimizeState(sessionId) {
  return useSyncExternalStore(
    subscribe,
    () => getOptimizeState(sessionId),
    () => getOptimizeState(sessionId),
  )
}

export function resetOptimize(sessionId) {
  if (typeof sessionId !== 'string' || sessionId === '') return
  controllers.get(sessionId)?.abort()
  controllers.delete(sessionId)
  if (states.delete(sessionId)) emit()
}

/** Start one rewrite; the composer panel reads the state this updates. */
export async function runOptimize(sessionId, text) {
  if (typeof sessionId !== 'string' || sessionId === '') return
  controllers.get(sessionId)?.abort()
  const controller = new AbortController()
  controllers.set(sessionId, controller)
  setState(sessionId, { phase: 'loading', source: text, result: null, error: '' })
  try {
    const result = await apiOptimizePrompt(sessionId, text, controller.signal)
    if (controllers.get(sessionId) !== controller) return
    setState(sessionId, { phase: 'ready', result })
  } catch (failure) {
    if (controller.signal.aborted) return
    setState(sessionId, { phase: 'error', error: failure?.message || '' })
  } finally {
    if (controllers.get(sessionId) === controller) controllers.delete(sessionId)
  }
}

export function resetAllOptimizeStates() {
  for (const controller of controllers.values()) controller.abort()
  controllers.clear()
  if (states.size > 0) {
    states.clear()
    emit()
  }
}
