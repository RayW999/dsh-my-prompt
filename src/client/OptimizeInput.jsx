import React, { useEffect, useMemo, useState } from 'react'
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
import { diffLines } from './diff.js'
import { runNextRound, runOptimize, useOptimizeState } from './optimizeStore.js'

const DIRECTIONS = [
  { id: 'tight', key: 'optimizeDirectionTight' },
  { id: 'concrete', key: 'optimizeDirectionConcrete' },
  { id: 'verify', key: 'optimizeDirectionVerify' },
]
const DIRECTION_KEYS = Object.fromEntries(DIRECTIONS.map(item => [item.id, item.key]))

function directionLabel(t, id) {
  return DIRECTION_KEYS[id] ? t(DIRECTION_KEYS[id]) : id
}

function deriveTitle(text) {
  const first = text
    .split(/\r?\n/)
    .map(line => line.replace(/^#+\s*/, '').replace(/[*`>#]/g, '').trim())
    .find(line => line !== '')
  const title = (first || '优化后的提示词').replace(/\s+/g, ' ').slice(0, 60)
  return title || '优化后的提示词'
}

/**
 * Composer trigger for multi-round prompt optimization. It opens the pending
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
 * Inline multi-round preview rendered in the `conversation.composer` chain.
 * Each round is rewrite → self-review. Previous rounds become rejected
 * attempts for the next round; the five direction buttons rerun with a steer.
 */
export function OptimizeComposerPanel({ matched, inputActions, closePanel, t: translate }) {
  const t = typeof translate === 'function' ? translate : key => key
  const sessionId = matched?.sessionId
  const state = useOptimizeState(sessionId)
  const rounds = state.rounds
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)
  const [saving, setSaving] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (rounds.length > 0) setSelectedIndex(rounds.length - 1)
  }, [rounds.length])

  useEffect(() => {
    setCopied(false)
    setSaved(false)
    setSaving(false)
    setNotice('')
  }, [selectedIndex, rounds.length])

  const activeIndex = Math.min(selectedIndex, Math.max(0, rounds.length - 1))
  const active = rounds[activeIndex]
  const previousText = activeIndex === 0 ? state.source : rounds[activeIndex - 1]?.optimizedText ?? ''
  const diff = useMemo(
    () => active ? diffLines(previousText, active.optimizedText) : [],
    [active, previousText],
  )
  const added = diff.filter(line => line.type === 'add').length
  const removed = diff.filter(line => line.type === 'del').length
  const hasDiff = added > 0 || removed > 0

  if (state.phase === 'idle') return null

  const busy = state.phase === 'loading'
  const initialLoading = busy && rounds.length === 0
  const ready = active !== undefined

  function close() {
    closePanel?.(sessionId)
  }

  function retry() {
    if (busy) return
    if (rounds.length === 0) {
      void runOptimize(sessionId, state.source)
      return
    }
    void runNextRound(sessionId, null)
  }

  function applyResult() {
    if (!ready) return
    inputActions?.setDraft?.(active.optimizedText)
    close()
  }

  async function copyResult() {
    if (!ready) return
    try {
      await copyText(active.optimizedText)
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
        title: deriveTitle(active.optimizedText),
        text: active.optimizedText,
        category: '优化',
        tags: ['优化', ...(active.direction ? [directionLabel(t, active.direction)] : [])],
        note: `输入框优化 · 第 ${active.round ?? activeIndex + 1} 轮${active.direction ? ` · ${directionLabel(t, active.direction)}` : ''}`,
      })
      setSaved(true)
      setNotice(t('optimizeSavedNotice'))
    } catch (failure) {
      setNotice(failure?.message || t('optimizeSavingFailed'))
    } finally {
      setSaving(false)
    }
  }

  function runDirection(direction) {
    if (busy) return
    void runNextRound(sessionId, direction)
  }

  const activeChanges = Array.isArray(active?.changes) ? active.changes : []
  const activeCritique = Array.isArray(active?.critique) ? active.critique : []
  const activeAcceptance = Array.isArray(active?.acceptance) ? active.acceptance : []
  const totalNotes = activeChanges.length + activeCritique.length + activeAcceptance.length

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

      {initialLoading ? (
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

      {rounds.length > 0 ? (
        <>
          <div className="mp-opt-rounds" role="tablist" aria-label={t('optimizeRounds')}>
            {rounds.map((round, index) => (
              <button
                key={round.round ?? index}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={`mp-opt-round-chip${index === activeIndex ? ' is-active' : ''}`}
                onClick={() => setSelectedIndex(index)}
              >
                <span>{t('optimizeRound').replace('{n}', String(index + 1))}</span>
                {round.direction ? <span className="mp-opt-round-dir">{directionLabel(t, round.direction)}</span> : null}
              </button>
            ))}
            {busy ? (
              <span className="mp-opt-round-loading" role="status">
                <RefreshIcon size={14} className="mp-spin" />
                <span>{t('optimizeRunningNext')}</span>
              </span>
            ) : null}
          </div>

          <div className="mp-opt-directions">
            <span className="mp-opt-label">{t('optimizeDirections')}</span>
            <div className="mp-opt-direction-chips">
              {DIRECTIONS.map(direction => (
                <button
                  key={direction.id}
                  type="button"
                  className={`mp-opt-direction${state.pendingDirection === direction.id && busy ? ' is-pending' : ''}`}
                  disabled={busy}
                  onClick={() => runDirection(direction.id)}
                >
                  {t(direction.key)}
                </button>
              ))}
            </div>
          </div>

          {active ? (
            <>
              <section className="mp-opt-result-panel" aria-label={t('optimizeResult')}>
                <div className="mp-opt-result-head">
                  <h3 className="mp-opt-label">{t('optimizeResult')}</h3>
                  <span className="mp-opt-diff-stats">+{added} −{removed}</span>
                </div>
                <pre className="mp-opt-text mp-opt-result-text">{active.optimizedText}</pre>
              </section>

              <details className="mp-opt-more mp-opt-diff-details">
                <summary>
                  {t('optimizeShowDiff').replace('{added}', String(added)).replace('{removed}', String(removed))}
                </summary>
                <section className="mp-opt-diff" aria-label={t('optimizeDiffAria')}>
                  <div className="mp-opt-diff-head">
                    <h3 className="mp-opt-label">
                      {activeIndex === 0 ? t('optimizeDiffOriginal') : t('optimizeDiffPrevious')}
                    </h3>
                    <span className="mp-opt-diff-stats">+{added} −{removed}</span>
                  </div>
                  {hasDiff ? (
                    <div className="mp-opt-diff-body">
                      {diff.map((line, index) => (
                        <div key={`${index}-${line.type}`} className={`mp-opt-diff-line is-${line.type}`}>
                          <span className="mp-opt-diff-sign" aria-hidden="true">{line.type === 'add' ? '+' : line.type === 'del' ? '−' : ' '}</span>
                          <span>{line.text === '' ? ' ' : line.text}</span>
                        </div>
                      ))}
                    </div>
                  ) : <div className="mp-opt-no-diff">{t('optimizeNoDiff')}</div>}
                </section>
              </details>

              {totalNotes > 0 ? (
                <details className="mp-opt-more mp-opt-notes-details">
                  <summary>{t('optimizeNotesDetails').replace('{n}', String(totalNotes))}</summary>
                  <div className="mp-opt-notes-grid">
                    {activeChanges.length > 0 ? (
                      <section className="mp-opt-notes">
                        <h3 className="mp-opt-label">{t('optimizeRewriteChanges')}</h3>
                        <ul className="mp-opt-list">
                          {activeChanges.map((change, index) => <li key={`${index}-${change}`}>{change}</li>)}
                        </ul>
                      </section>
                    ) : null}
                    {activeCritique.length > 0 ? (
                      <section className="mp-opt-notes">
                        <h3 className="mp-opt-label">{t('optimizeSelfReview')}</h3>
                        <ul className="mp-opt-list">
                          {activeCritique.map((change, index) => <li key={`${index}-${change}`}>{change}</li>)}
                        </ul>
                      </section>
                    ) : null}
                  </div>
                  {activeAcceptance.length > 0 ? (
                    <section className="mp-opt-notes">
                      <h3 className="mp-opt-label">{t('optimizeAcceptance')}</h3>
                      <ul className="mp-opt-list">
                        {activeAcceptance.map((criterion, index) => (
                          <li key={`${index}-${criterion.text}`}>
                            {criterion.text}
                            {criterion.command ? <code className="mp-opt-command">{criterion.command}</code> : null}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ) : null}
                </details>
              ) : null}

              <details className="mp-opt-more mp-opt-original">
                <summary>{t('optimizeOriginal')}</summary>
                <pre className="mp-opt-text">{state.source}</pre>
              </details>

              <div className="mp-opt-meta">
                <span>{t('optimizeModel')}: {active.provider}/{active.model}</span>
              </div>

            </>
          ) : null}
        </>
      ) : null}

      <footer className="mp-opt-actions">
        {notice !== '' ? <span className="mp-opt-inline-notice" role="status">{notice}</span> : null}
        <button type="button" className="mp-btn" onClick={close}>{t('cancel')}</button>
        {ready ? (
          <>
            <button type="button" className="mp-btn" onClick={retry} disabled={busy}>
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
            <button type="button" className="mp-btn mp-btn-primary" onClick={applyResult} disabled={busy}>
              <CheckIcon size={15} />
              <span>{t('optimizeApply')}</span>
            </button>
          </>
        ) : null}
        {state.phase === 'error' ? (
          <button type="button" className="mp-btn mp-btn-primary" onClick={retry} disabled={busy}>
            <RefreshIcon size={15} />
            <span>{t('retry')}</span>
          </button>
        ) : null}
      </footer>
    </div>
  )
}
