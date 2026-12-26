import React, { useEffect, useMemo, useState } from 'react'
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ClockIcon,
  CopyIcon,
  ExternalIcon,
  EyeOffIcon,
  StarIcon,
} from './Icons.jsx'
import { formatFullTime, formatRelative, shortWorkspace, splitHighlight } from './utils.js'

export function HighlightedText({ text, terms }) {
  const parts = useMemo(() => splitHighlight(text, terms), [text, terms])
  return parts.map((part, index) =>
    part.hit
      ? <mark key={index} className="mp-mark">{part.text}</mark>
      : <React.Fragment key={index}>{part.text}</React.Fragment>)
}

/**
 * A prompt from session history. History is read-only: copying is exact and
 * saving creates an independent snapshot in the unified saved collection.
 * Tags, notes, categories and edits live on that saved copy, not here.
 */
export function PromptCard({
  item,
  t,
  terms,
  copied,
  copiedId,
  storageAvailable,
  onCopy,
  onFavorite,
  onShowSaved,
  onHide,
  onOpen,
}) {
  const [expanded, setExpanded] = useState(false)
  const [occurrencesOpen, setOccurrencesOpen] = useState(false)
  const hasText = item.text.length > 0
  const isLong = item.text.length > 320 || item.text.split('\n').length > 4
  const saved = item.saved === true
  const sessionTitle = item.sessionTitle || t('untitledSession')
  const occurrences = Array.isArray(item.occurrences) ? item.occurrences : []
  const hasDuplicates = occurrences.length > 1

  useEffect(() => {
    if (!hasDuplicates) setOccurrencesOpen(false)
  }, [hasDuplicates])

  return (
    <article className="mp-card">
      <div className="mp-card-head">
        <div className="mp-card-meta">
          <span className="mp-seq">#{item.promptIndex}</span>
          <span className="mp-meta-time" title={formatFullTime(item.time)}>
            <ClockIcon size={13} />
            {formatRelative(item.time, t)}
          </span>
          <span className="mp-meta-sep" aria-hidden="true">·</span>
          <span className="mp-session-tag" title={item.cwd ? `${sessionTitle} — ${item.cwd}` : sessionTitle}>
            {sessionTitle}
          </span>
          {item.cwd ? (
            <span className="mp-card-workspace" title={item.cwd}>
              {shortWorkspace(item.cwd, t)}
            </span>
          ) : null}
        </div>
        {hasDuplicates || item.attachments > 0 ? (
          <div className="mp-card-head-badges">
            {hasDuplicates ? (
              <span className="mp-dup-badge">{t('occurrencesBadge').replace('{n}', String(occurrences.length))}</span>
            ) : null}
            {item.attachments > 0 ? (
              <span className="mp-attach">{t('attachmentCount').replace('{n}', String(item.attachments))}</span>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={`mp-prompt-text ${expanded ? 'is-expanded' : isLong ? 'is-collapsed' : ''}`}>
        {hasText
          ? <HighlightedText text={item.text} terms={terms} />
          : <span className="mp-muted">{t('noText')}</span>}
      </div>

      {isLong ? (
        <button
          type="button"
          className="mp-expand"
          onClick={() => setExpanded(value => !value)}
          aria-expanded={expanded}
        >
          {expanded ? t('collapse') : t('expand')}
        </button>
      ) : null}

      {hasDuplicates ? (
        <div className="mp-duplicates">
          <button
            type="button"
            className="mp-expand mp-dup-toggle"
            aria-expanded={occurrencesOpen}
            onClick={() => setOccurrencesOpen(value => !value)}
          >
            {occurrencesOpen ? <ChevronUpIcon size={14} /> : <ChevronDownIcon size={14} />}
            <span>{occurrencesOpen ? t('collapseOccurrences') : t('expandOccurrences').replace('{n}', String(occurrences.length))}</span>
          </button>
          {occurrencesOpen ? (
            <div className="mp-occ-panel" role="group" aria-label={t('occurrencesListAria')}>
              {occurrences.map(occ => {
                const occSession = occ.sessionTitle || t('untitledSession')
                const primary = occ.id === item.id
                const occText = typeof occ.text === 'string' ? occ.text : ''
                const occCopied = copiedId === occ.id
                return (
                  <div key={occ.id} className={`mp-occ-item${primary ? ' is-primary' : ''}`}>
                    <div className="mp-occ-meta">
                      <span className="mp-seq">#{occ.promptIndex}</span>
                      <span className="mp-meta-time" title={formatFullTime(occ.time)}>
                        <ClockIcon size={12} />
                        <span>{formatRelative(occ.time, t)}</span>
                      </span>
                      <span className="mp-occ-session" title={occ.cwd ? `${occSession} — ${occ.cwd}` : occSession}>
                        {occSession}
                      </span>
                      {occ.cwd ? (
                        <span className="mp-card-workspace" title={occ.cwd}>{shortWorkspace(occ.cwd, t)}</span>
                      ) : null}
                      {primary ? <span className="mp-occ-primary">{t('primaryOccurrence')}</span> : null}
                      {occ.attachments > 0 ? (
                        <span className="mp-attach">{t('attachmentCount').replace('{n}', String(occ.attachments))}</span>
                      ) : null}
                      {occ.saved ? (
                        <span className="mp-occ-saved" title={t('savedToLibraryHint')}>
                          <StarIcon size={12} filled />
                          <span>{t('favorited')}</span>
                        </span>
                      ) : null}
                    </div>
                    <div className="mp-occ-actions">
                      <button
                        type="button"
                        className="mp-btn mp-btn-ghost"
                        disabled={occText.length === 0}
                        aria-label={t('copyOccurrenceAria').replace('{session}', occSession).replace('{seq}', String(occ.promptIndex))}
                        title={occText.length === 0 ? t('noTextToCopy') : t('copy')}
                        onClick={() => onCopy(occ)}
                      >
                        {occCopied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
                        <span>{occCopied ? t('copied') : t('copy')}</span>
                      </button>
                      <button
                        type="button"
                        className="mp-btn mp-btn-ghost"
                        aria-label={t('openOccurrenceAria').replace('{session}', occSession).replace('{seq}', String(occ.promptIndex))}
                        title={t('openSession')}
                        onClick={() => onOpen(occ)}
                      >
                        <ExternalIcon size={14} />
                        <span>{t('openSession')}</span>
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="mp-card-actions">
        <button
          type="button"
          className={`mp-btn mp-btn-primary${copied ? ' is-copied' : ''}`}
          onClick={() => onCopy(item)}
          disabled={!hasText}
          title={hasText ? t('copy') : t('noTextToCopy')}
        >
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          <span>{copied ? t('copied') : t('copy')}</span>
        </button>
        {saved ? (
          <button
            type="button"
            className="mp-btn is-favorite"
            onClick={() => onShowSaved?.(item)}
            title={t('savedToLibraryHint')}
          >
            <StarIcon size={16} filled />
            <span>{t('favorited')}</span>
          </button>
        ) : (
          <button
            type="button"
            className="mp-btn"
            disabled={!storageAvailable}
            title={storageAvailable ? t('saveToLibrary') : t('storageUnavailableTitle')}
            onClick={() => onFavorite(item)}
          >
            <StarIcon size={16} />
            <span>{t('favorite')}</span>
          </button>
        )}
        <button
          type="button"
          className="mp-btn mp-btn-ghost"
          disabled={!storageAvailable}
          title={storageAvailable ? t('hidePrompt') : t('storageUnavailableTitle')}
          onClick={() => onHide(item)}
        >
          <EyeOffIcon size={16} />
          <span>{t('hidePrompt')}</span>
        </button>
        <span className="mp-spacer" />
        <button type="button" className="mp-btn mp-btn-ghost" onClick={() => onOpen(item)}>
          <ExternalIcon size={16} />
          <span>{t('openSession')}</span>
        </button>
      </div>
    </article>
  )
}
