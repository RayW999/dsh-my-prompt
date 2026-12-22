import React from 'react'
import { App } from './App.jsx'
import { LibraryApp } from './LibraryApp.jsx'
import { LibraryIcon, PanelIcon } from './Icons.jsx'
import { en, zh } from './locales.js'

const NS = 'myPrompt'
const PANEL_ID = 'my-prompt'
const LIBRARY_PANEL_ID = 'my-prompt-library'

const plugin = {
  inject: ['slots', 'locale'],
  apply(ctx) {
    ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-my-prompt: locale')
    const translate = ctx.locale.bind(NS)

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

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
      inject: () => pageFace,
    }, App))

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: LIBRARY_PANEL_ID,
      locale: NS,
      inject: () => pageFace,
    }, LibraryApp))

    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 24,
      label: () => t('panel'),
      locale: NS,
    }, PanelIcon))

    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: LIBRARY_PANEL_ID,
      order: 25,
      label: () => t('libraryPanel'),
      locale: NS,
    }, LibraryIcon))
  },
}

export default plugin
