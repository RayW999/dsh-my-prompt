import React, { useEffect, useState } from 'react'
import { AlertIcon, EyeIcon, EyeOffIcon, XIcon } from './Icons.jsx'
import { apiGetHidden } from './api.js'
import { formatRelative, shortWorkspace } from './utils.js'

export function HiddenManager({
  t,
  open,
  onClose,
  reloadKey,
  storageAvailable,
  onUnhidePrompt,
  onUnhideSession,
}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    if (!open) return undefined
    let active = true
    setLoading(true)
    setError('')
    apiGetHidden()
      .then(result => {
        if (active) setData(result)
      })
      .catch(loadError => {
        if (active) setError(loadError?.message || t('hiddenLoadFailed'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => { active = false }
  }, [open, reloadKey, retryKey, t])

  useEffect(() => {
    if (!open) return undefined
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const sessions = data?.sessions || []
  const prompts = data?.prompts || []
  const empty = data !== null && sessions.length === 0 && prompts.length === 0

  return (
    <div
      className="mp-modal-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="mp-modal" role="dialog" aria-modal="true" aria-label={t('hiddenManagerTitle')}>
        <div className="mp-modal-head">
          <div className="mp-modal-head-main">
            <div className="mp-modal-icon" aria-hidden="true"><EyeOffIcon size={22} /></div>
            <div>
              <h2 className="mp-modal-title">{t('hiddenManagerTitle')}</h2>
              <p className="mp-modal-subtitle">{t('hiddenManagerSubtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            className="mp-btn mp-btn-ghost"
            onClick={onClose}
            aria-label={t('close')}
            title={t('close')}
          >
            <XIcon size={17} />
          </button>
        </div>

        <div className="mp-modal-body">
          {loading && data === null ? <div className="mp-muted">{t('loading')}</div> : null}
          {error !== '' ? (
            <div className="mp-banner mp-banner-error" role="alert">
              <AlertIcon size={18} />
              <div>
                <strong>{t('hiddenLoadFailed')}</strong>
                <p>{error}</p>
              </div>
              <button type="button" className="mp-btn" onClick={() => setRetryKey(key => key + 1)}>
                {t('retry')}
              </button>
            </div>
          ) : null}
          {empty ? (
            <div className="mp-hidden-empty">
              <EyeIcon size={22} />
              <span>{t('hiddenEmpty')}</span>
            </div>
          ) : null}

          {sessions.length > 0 ? (
            <section className="mp-hidden-section">
              <h3 className="mp-hidden-section-title">
                <span>{t('hiddenSessionsTitle')}</span>
                <span className="mp-count-badge">{sessions.length}</span>
              </h3>
              <ul className="mp-hidden-list">
                {sessions.map(session => (
                  <li className="mp-hidden-row" key={session.id}>
                    <div className="mp-hidden-row-main">
                      <div className="mp-hidden-title">{session.title || t('untitledSession')}</div>
                      <div className="mp-hidden-meta">
                        <span>{shortWorkspace(session.cwd, t)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{t('hiddenSessionPromptCount').replace('{n}', String(session.promptCount))}</span>
                        {session.hiddenAt ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{formatRelative(session.hiddenAt, t)}</span>
                          </>
                        ) : null}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="mp-btn"
                      disabled={!storageAvailable}
                      onClick={() => void onUnhideSession(session.id)}
                    >
                      <EyeIcon size={15} />
                      <span>{t('unhideSession')}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {prompts.length > 0 ? (
            <section className="mp-hidden-section">
              <h3 className="mp-hidden-section-title">
                <span>{t('hiddenPromptsTitle')}</span>
                <span className="mp-count-badge">{prompts.length}</span>
              </h3>
              <ul className="mp-hidden-list">
                {prompts.map(prompt => (
                  <li className="mp-hidden-row" key={prompt.id}>
                    <div className="mp-hidden-row-main">
                      <div className="mp-hidden-prompt-text">{prompt.text || t('noText')}</div>
                      <div className="mp-hidden-meta">
                        <span>{prompt.sessionTitle || t('untitledSession')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatRelative(prompt.time, t)}</span>
                      </div>
                      <div className="mp-hidden-badges">
                        {prompt.hiddenBy?.prompt ? <span className="mp-hidden-badge">{t('hiddenByPrompt')}</span> : null}
                        {prompt.hiddenBy?.session ? <span className="mp-hidden-badge">{t('hiddenBySession')}</span> : null}
                      </div>
                    </div>
                    <div className="mp-hidden-row-actions">
                      {prompt.hiddenBy?.prompt ? (
                        <button
                          type="button"
                          className="mp-btn"
                          disabled={!storageAvailable}
                          onClick={() => void onUnhidePrompt(prompt.id)}
                        >
                          <EyeIcon size={15} />
                          <span>{t('unhidePrompt')}</span>
                        </button>
                      ) : null}
                      {prompt.hiddenBy?.session ? (
                        <span className="mp-hidden-hint">{t('hiddenBySessionHint')}</span>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  )
}
