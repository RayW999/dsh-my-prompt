import React, { useEffect, useState } from 'react'
import {
  AlertIcon,
  CheckIcon,
  CopyIcon,
  RefreshIcon,
  SparkIcon,
  XIcon,
} from './Icons.jsx'
import { apiCreateLibraryItem } from './api.js'
import { CSS } from './styles.js'
import { copyText } from './utils.js'
import { runOptimize, useOptimizeState } from './optimizeStore.js'

function deriveTitle(text) {
  const first = text
    .split(/\r?\n/)
    .map(line => line.replace(/^#+\s*/, '').replace(/[*`>#]/g, '').trim())
    .find(line => line !== '')
  const title = (first || '优化后的提示词').replace(/\s+/g, ' ').slice(0, 60)
  return title || '优化后的提示词'
}

/**
 * Composer trigger for one-shot prompt optimization. It opens the pending
 * interaction that renders OptimizeComposerPanel in the conversation's
 * composer seat; no full-screen overlay is involved.
 */
export function OptimizeInput({ sessionId, useInput, openPanel, t: translate }) {
  const t = typeof translate === 'function' ? translate : key => key
  const rawDraft = typeof useInput === 'function' ? useInput(input => input.draft) : ''
  const draft = typeof rawDraft === 'string' ? rawDraft : ''
  const state = useOptimizeState(sessionId)
  const busy = state.phase === 'loading'
  const disabled = draft.trim() === '' || busy

  function start() {
    if (disabled) return
    openPanel?.(sessionId)
    void runOptimize(sessionId, draft)
  }

  return (
    <>
      <style>{CSS}</style>
      <span className="mp-opt-anchor">
        <button
          type="button"
          className="mp-opt-trigger"
          disabled={disabled}
          onClick={start}
          title={draft.trim() === '' ? t('optimizeEmpty') : t('optimizeTitle')}
          aria-label={t('optimizeTitle')}
        >
          {busy ? <RefreshIcon size={15} className="mp-spin" /> : <SparkIcon size={15} />}
          <span>{busy ? t('optimizeRunning') : t('optimizeButton')}</span>
        </button>
      </span>
    </>
  )
}

/**
 * Inline preview rendered in the `conversation.composer` chain. It replaces
 * the composer only while this Session has a pending optimization.
 */
export function OptimizeComposerPanel({ matched, inputActions, closePanel, t: translate }) {
  const t = typeof translate === 'function' ? translate : key => key
  const sessionId = matched?.sessionId
  const state = useOptimizeState(sessionId)
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    setCopied(false)
    setSaved(false)
    setSaving(false)
    setNotice('')
  }, [state.result, state.source, state.phase])

  if (state.phase === 'idle') return null

  const ready = state.phase === 'ready' && state.result !== null
  const busy = state.phase === 'loading'
  const changes = Array.isArray(state.result?.changes) ? state.result.changes : []
  const acceptance = Array.isArray(state.result?.acceptance) ? state.result.acceptance : []

  function close() {
    closePanel?.(sessionId)
  }

  function applyResult() {
    if (!ready) return
    inputActions?.setDraft?.(state.result.optimizedText)
    close()
  }

  async function copyResult() {
    if (!ready) return
    try {
      await copyText(state.result.optimizedText)
      setCopied(true)
      setNotice(t('optimizeCopyNotice'))
    } catch {
      setNotice(t('optimizeCopyFailed'))
    }
  }

  async function saveResult() {
    if (!ready || saving || saved) return
    setSaving(true)
    try {
      await apiCreateLibraryItem({
        title: deriveTitle(state.result.optimizedText),
        text: state.result.optimizedText,
        category: '优化',
        tags: ['优化'],
        note: '',
      })
      setSaved(true)
      setNotice(t('optimizeSavedNotice'))
    } catch (failure) {
      setNotice(failure?.message || t('optimizeSavingFailed'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mp-opt-inline" role="region" aria-label={t('optimizeTitle')}>
      <style>{CSS}</style>
      <header className="mp-opt-head">
        <div className="mp-opt-heading">
          <div className="mp-opt-icon" aria-hidden="true"><SparkIcon size={19} /></div>
          <div>
            <h2 className="mp-opt-title">{t('optimizeTitle')}</h2>
            <p className="mp-opt-sub">{t('optimizeSubtitle')}</p>
          </div>
        </div>
        <button type="button" className="mp-opt-close" onClick={close} aria-label={t('close')} title={t('close')}>
          <XIcon size={17} />
        </button>
      </header>

      {busy ? (
        <div className="mp-opt-loading" role="status">
          <div className="mp-opt-loading-head">
            <RefreshIcon size={16} className="mp-spin" />
            <span>{t('optimizeRunning')}</span>
          </div>
          <div className="mp-opt-label">{t('optimizeOriginal')}</div>
          <pre className="mp-opt-text">{state.source}</pre>
        </div>
      ) : null}

      {state.phase === 'error' ? (
        <div className="mp-opt-error" role="alert">
          <AlertIcon size={18} />
          <div>
            <strong>{t('optimizeErrorTitle')}</strong>
            <p>{state.error || t('optimizeErrorTitle')}</p>
          </div>
        </div>
      ) : null}

      {ready ? (
        <>
          <div className="mp-opt-meta">
            <span>{t('optimizeModel')}: {state.result.provider}/{state.result.model}</span>
          </div>
          <div className="mp-opt-columns">
            <section className="mp-opt-section">
              <h3 className="mp-opt-label">{t('optimizeOriginal')}</h3>
              <pre className="mp-opt-text">{state.source}</pre>
            </section>
            <section className="mp-opt-section mp-opt-section-result">
              <h3 className="mp-opt-label">{t('optimizeResult')}</h3>
              <pre className="mp-opt-text">{state.result.optimizedText}</pre>
            </section>
          </div>

          {changes.length > 0 ? (
            <section className="mp-opt-notes">
              <h3 className="mp-opt-label">{t('optimizeChanges')}</h3>
              <ul className="mp-opt-list">
                {changes.map((change, index) => <li key={`${index}-${change}`}>{change}</li>)}
              </ul>
            </section>
          ) : null}

          {acceptance.length > 0 ? (
            <section className="mp-opt-notes">
              <h3 className="mp-opt-label">{t('optimizeAcceptance')}</h3>
              <ul className="mp-opt-list">
                {acceptance.map((criterion, index) => (
                  <li key={`${index}-${criterion.text}`}>
                    {criterion.text}
                    {criterion.command ? <code className="mp-opt-command">{criterion.command}</code> : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      ) : null}

      <footer className="mp-opt-actions">
        {notice !== '' ? <span className="mp-opt-inline-notice" role="status">{notice}</span> : null}
        <button type="button" className="mp-btn" onClick={close}>{t('cancel')}</button>
        {ready ? (
          <>
            <button type="button" className="mp-btn" onClick={() => void runOptimize(sessionId, state.source)}>
              <RefreshIcon size={15} />
              <span>{t('optimizeRetry')}</span>
            </button>
            <button type="button" className="mp-btn" onClick={() => void copyResult()}>
              {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              <span>{copied ? t('copied') : t('optimizeCopy')}</span>
            </button>
            <button type="button" className="mp-btn" onClick={() => void saveResult()} disabled={saving || saved}>
              {saved ? <CheckIcon size={15} /> : null}
              <span>{saved ? t('optimizeSaved') : saving ? t('optimizeSaving') : t('optimizeSaveLibrary')}</span>
            </button>
            <button type="button" className="mp-btn mp-btn-primary" onClick={applyResult}>
              <CheckIcon size={15} />
              <span>{t('optimizeApply')}</span>
            </button>
          </>
        ) : null}
        {state.phase === 'error' ? (
          <button type="button" className="mp-btn mp-btn-primary" onClick={() => void runOptimize(sessionId, state.source)}>
            <RefreshIcon size={15} />
            <span>{t('retry')}</span>
          </button>
        ) : null}
      </footer>
    </div>
  )
}
