import React from 'react'
import { App } from './App.jsx'
import { OptimizeComposerPanel, OptimizeInput } from './OptimizeInput.jsx'
import { PromptPicker } from './PromptPicker.jsx'
import { PanelIcon } from './Icons.jsx'
import { en, zh } from './locales.js'
import { PromptOptimizeInteraction, resetAllOptimizeStates, resetOptimize } from './optimizeStore.js'

const NS = 'myPrompt'
const PANEL_ID = 'my-prompt'

const plugin = {
  inject: ['slots', 'locale', 'uiSession'],
  apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-my-prompt: locale')
    const translate = ctx.locale.bind(NS)
    const optimizePreviews = new Map()
    const registerOptimizeInteraction = ctx.uiSession.registerPendingInteraction(() => 0)

    function t(key, vars) {
      let text = translate(key)
      if (typeof text !== 'string' || text === '') text = en[key] ?? zh[key] ?? key
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.split(`{${name}}`).join(String(value))
        }
      }
      return text
    }

    function openSession(sessionId) {
      try {
        const service = ctx.get('uiWorkspace')
        if (!service || typeof service.openSession !== 'function') return false
        service.openSession(sessionId)
        return true
      } catch {
        return false
      }
    }

    const pageFace = { t, openSession }

    function closeOptimizePanel(sessionId) {
      optimizePreviews.get(sessionId)?.()
      optimizePreviews.delete(sessionId)
      resetOptimize(sessionId)
    }

    function openOptimizePanel(sessionId) {
      if (typeof sessionId !== 'string' || sessionId === '') return
      optimizePreviews.get(sessionId)?.()
      const preview = new PromptOptimizeInteraction(sessionId)
      optimizePreviews.set(sessionId, registerOptimizeInteraction(preview, () => {
        optimizePreviews.delete(sessionId)
        resetOptimize(sessionId)
        return Promise.resolve()
      }))
    }

    ctx.effect(() => () => {
      for (const unpublish of optimizePreviews.values()) unpublish()
      optimizePreviews.clear()
      resetAllOptimizeStates()
    }, 'dsh-my-prompt: optimizer cleanup')

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: () => pageFace,
    }, App))

    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 24,
      label: () => t('panel'),
      locale: NS,
    }, PanelIcon))

    ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
      name: 'conversation.input.right',
      id: 'my-prompt-optimize',
      locale: NS,
      inject: () => ({ t, openPanel: openOptimizePanel }),
    }, OptimizeInput))

    ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
      name: 'conversation.input.right',
      id: 'my-prompt-picker',
      order: -5,
      locale: NS,
      inject: () => ({ t }),
    }, PromptPicker))

    ctx.slots.inject('conversation.composer', () => ctx.slots.register({
      name: 'conversation.composer',
      select: ({ pendingInteraction }) => pendingInteraction instanceof PromptOptimizeInteraction ? pendingInteraction : null,
      locale: NS,
      inject: () => ({ t, closePanel: closeOptimizePanel }),
    }, OptimizeComposerPanel))
  },
}

export default plugin
