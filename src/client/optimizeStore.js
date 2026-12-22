import { useSyncExternalStore } from 'react'
import { apiOptimizePrompt } from './api.js'

const IDLE = Object.freeze({
  phase: 'idle',
  source: '',
  rounds: [],
  error: '',
  pendingDirection: null,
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

async function requestRound(sessionId, text, previousAttempts, direction, rounds) {
  controllers.get(sessionId)?.abort()
  const controller = new AbortController()
  controllers.set(sessionId, controller)
  setState(sessionId, {
    phase: 'loading',
    source: text,
    rounds,
    error: '',
    pendingDirection: direction,
  })
  try {
    const result = await apiOptimizePrompt(sessionId, text, {
      previousAttempts,
      direction,
      signal: controller.signal,
    })
    if (controllers.get(sessionId) !== controller) return
    const round = {
      ...result,
      round: rounds.length + 1,
      direction: result.direction ?? direction ?? null,
    }
    setState(sessionId, {
      phase: 'ready',
      rounds: [...rounds, round],
      error: '',
      pendingDirection: null,
    })
  } catch (failure) {
    if (controller.signal.aborted) return
    setState(sessionId, {
      phase: 'error',
      error: failure?.message || '',
      pendingDirection: null,
    })
  } finally {
    if (controllers.get(sessionId) === controller) controllers.delete(sessionId)
  }
}

/** Start round 1 for a draft. */
export async function runOptimize(sessionId, text) {
  if (typeof sessionId !== 'string' || sessionId === '') return
  await requestRound(sessionId, text, [], null, [])
}

/** Reject the current round(s) and run another rewrite → self-review round. */
export async function runNextRound(sessionId, direction = null) {
  if (typeof sessionId !== 'string' || sessionId === '') return
  const state = getOptimizeState(sessionId)
  if (state.phase === 'loading' || state.source === '') return
  const previousAttempts = state.rounds.map(round => round.optimizedText).filter(Boolean)
  await requestRound(sessionId, state.source, previousAttempts, direction, state.rounds)
}

export function resetAllOptimizeStates() {
  for (const controller of controllers.values()) controller.abort()
  controllers.clear()
  if (states.size > 0) {
    states.clear()
    emit()
  }
}
