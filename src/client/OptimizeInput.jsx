import React, { useEffect, useRef, useState } from 'react'
import {
  AlertIcon,
  CheckIcon,
  CopyIcon,
  RefreshIcon,
  SparkIcon,
  XIcon,
} from './Icons.jsx'
import { apiCreateLibraryItem, apiOptimizePrompt } from './api.js'
import { CSS } from './styles.js'
import { copyText } from './utils.js'

function deriveTitle(text) {
  const first = text
    .split(/\r?\n/)
    .map(line => line.replace(/^#+\s*/, '').replace(/[*`>#]/g, '').trim())
    .find(line => line !== '')
  const title = (first || '优化后的提示词').replace(/\s+/g, ' ').slice(0, 60)
  return title || '优化后的提示词'
}

/**
 * Composer trigger + preview modal for one-shot prompt optimization.
 * Registered on `conversation.input.right`; the host `/optimize` endpoint
 * resolves the session model through the public DSH llm service.
 */
export function OptimizeInput({ sessionId, useInput, inputActions, useDocumentPortal, t: translate }) {
  const t = typeof translate === 'function' ? translate : key => key
  const rawDraft = typeof useInput === 'function' ? useInput(input => input.draft) : ''
  const draft = typeof rawDraft === 'string' ? rawDraft : ''
  const DocumentPortal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null
  const [open, setOpen] = useState(false)
  const [phase, setPhase] = useState('idle')
  const [source, setSource] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')
  const requestRef = useRef(null)
  const noticeTimer = useRef(null)

  useEffect(() => () => {
    requestRef.current?.abort()
    clearTimeout(noticeTimer.current)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = event => {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  function showNotice(text) {
    setNotice(text)
    clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setNotice(''), 2400)
  }

  async function runOptimize(text) {
    if (text.trim() === '') {
      showNotice(t('optimizeEmpty'))
      return
    }
    requestRef.current?.abort()
    const controller = new AbortController()
    requestRef.current = controller
    setSource(text)
    setOpen(true)
    setPhase('loading')
    setResult(null)
    setError('')
    setSaved(false)
    setCopied(false)
    setSaving(false)
    try {
      const data = await apiOptimizePrompt(sessionId, text, controller.signal)
      if (requestRef.current !== controller) return
      setResult(data)
      setPhase('ready')
    } catch (failure) {
      if (controller.signal.aborted) return
      setError(failure?.message || t('optimizeErrorTitle'))
      setPhase('error')
    } finally {
      if (requestRef.current === controller) requestRef.current = null
    }
  }

  function close() {
    requestRef.current?.abort()
    requestRef.current = null
    setOpen(false)
    setPhase('idle')
    setError('')
    setResult(null)
    setSaving(false)
  }

  function applyResult() {
    if (!result || phase !== 'ready') return
    inputActions?.setDraft?.(result.optimizedText)
    close()
    showNotice(t('optimizeApplied'))
  }

  async function copyResult() {
    if (!result) return
    try {
      await copyText(result.optimizedText)
      setCopied(true)
      showNotice(t('optimizeCopyNotice'))
    } catch {
      showNotice(t('optimizeCopyFailed'))
    }
  }

  async function saveResult() {
    if (!result || saving || saved) return
    setSaving(true)
    try {
      await apiCreateLibraryItem({
        title: deriveTitle(result.optimizedText),
        text: result.optimizedText,
        category: '优化',
        tags: ['优化'],
        note: '',
      })
      setSaved(true)
      showNotice(t('optimizeSavedNotice'))
    } catch (failure) {
      showNotice(failure?.message || t('optimizeSavingFailed'))
    } finally {
      setSaving(false)
    }
  }

  const ready = phase === 'ready' && result !== null
  const busy = phase === 'loading'
  const changes = Array.isArray(result?.changes) ? result.changes : []
  const acceptance = Array.isArray(result?.acceptance) ? result.acceptance : []

  return (
    <>
      <style>{CSS}</style>
      <span className="mp-opt-anchor">
        <button
          type="button"
          className="mp-opt-trigger"
          disabled={draft.trim() === '' || busy}
          onClick={() => void runOptimize(draft)}
          title={draft.trim() === '' ? t('optimizeEmpty') : t('optimizeTitle')}
          aria-label={t('optimizeTitle')}
        >
          {busy ? <RefreshIcon size={15} className="mp-spin" /> : <SparkIcon size={15} />}
          <span>{busy ? t('optimizeRunning') : t('optimizeButton')}</span>
        </button>
      </span>

      {open ? (() => {
        const modal = (
          <div className="mp-opt-overlay" onMouseDown={event => { if (event.target === event.currentTarget) close() }}>
          <div className="mp-opt-panel" role="dialog" aria-modal="true" aria-labelledby="mp-opt-title">
            <header className="mp-opt-head">
              <div className="mp-opt-heading">
                <div className="mp-opt-icon" aria-hidden="true"><SparkIcon size={19} /></div>
                <div>
                  <h2 id="mp-opt-title" className="mp-opt-title">{t('optimizeTitle')}</h2>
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
                <pre className="mp-opt-text">{source}</pre>
              </div>
            ) : null}

            {phase === 'error' ? (
              <div className="mp-opt-error" role="alert">
                <AlertIcon size={18} />
                <div>
                  <strong>{t('optimizeErrorTitle')}</strong>
                  <p>{error}</p>
                </div>
              </div>
            ) : null}

            {ready ? (
              <>
                <div className="mp-opt-meta">
                  <span>{t('optimizeModel')}: {result.provider}/{result.model}</span>
                </div>
                <div className="mp-opt-columns">
                  <section className="mp-opt-section">
                    <h3 className="mp-opt-label">{t('optimizeOriginal')}</h3>
                    <pre className="mp-opt-text">{source}</pre>
                  </section>
                  <section className="mp-opt-section mp-opt-section-result">
                    <h3 className="mp-opt-label">{t('optimizeResult')}</h3>
                    <pre className="mp-opt-text">{result.optimizedText}</pre>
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
              <button type="button" className="mp-btn" onClick={close}>{t('cancel')}</button>
              {ready ? (
                <>
                  <button type="button" className="mp-btn" onClick={() => void runOptimize(source)}>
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
              {phase === 'error' ? (
                <button type="button" className="mp-btn mp-btn-primary" onClick={() => void runOptimize(source)}>
                  <RefreshIcon size={15} />
                  <span>{t('retry')}</span>
                </button>
              ) : null}
            </footer>
          </div>
          </div>
        )
        return DocumentPortal ? React.createElement(DocumentPortal, null, modal) : modal
      })() : null}

      {notice !== '' ? <div className="mp-opt-notice" role="status">{notice}</div> : null}
    </>
  )
}
