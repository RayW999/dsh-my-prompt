import React, { useState } from 'react'
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  EditIcon,
  ExternalIcon,
  FolderIcon,
  NoteIcon,
  RefreshIcon,
  StarIcon,
  TrashIcon,
} from './Icons.jsx'
import { HighlightedText } from './PromptCard.jsx'
import { formatRelative } from './utils.js'

export function LibraryCard({
  item,
  t,
  terms,
  scope = 'all',
  copied,
  storageAvailable,
  onCopy,
  onToggleFavorite,
  onEdit,
  onDelete,
  onUpdateFromPack,
  onOpenSession,
  onTagClick,
  onCategoryClick,
}) {
  const [expanded, setExpanded] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const text = typeof item.text === 'string' ? item.text : ''
  const hasText = text.length > 0
  const isLong = text.length > 360 || text.split('\n').length > 6
  const updatedAt = item.updatedAt || item.createdAt
  const tags = Array.isArray(item.tags) ? item.tags : []
  const favorite = item.favorite === true
  const allTerms = scope === 'all' ? terms : []
  const textTerms = scope === 'all' || scope === 'text' ? terms : []
  const noteTerms = scope === 'all' || scope === 'note' ? terms : []
  const tagTerms = scope === 'all' || scope === 'tags' ? terms : []

  return (
    <article className="mp-card mp-library-card">
      <div className="mp-library-top">
        <div className="mp-card-meta">
          <span className="mp-meta-time">
            <ClockIcon size={13} />
            <span>{formatRelative(updatedAt, t)}</span>
          </span>
          {item.source ? (
            <span className="mp-library-source">
              <FolderIcon size={13} />
              <span>{t('libraryFromSession')}</span>
              <span className="mp-library-source-title">{item.source.sessionTitle || t('untitledSession')}</span>
            </span>
          ) : null}
        </div>
        <div className="mp-library-badges">
          {item.category ? (
            <button
              type="button"
              className="mp-library-badge mp-library-category"
              title={t('libraryFilterCategory').replace('{category}', item.category)}
              onClick={() => onCategoryClick(item.category)}
            >
              <HighlightedText text={item.category} terms={allTerms} />
            </button>
          ) : null}
          {favorite ? (
            <span className="mp-library-badge mp-library-favorite" aria-label={t('starred')}>
              <StarIcon size={12} filled />
              <span>{t('starred')}</span>
            </span>
          ) : null}
          {item.sourcePack ? (
            <span className="mp-library-badge mp-library-pack-badge">
              {t('packFromBadge')}{item.sourcePackName ? ` · ${item.sourcePackName}` : ''}
            </span>
          ) : null}
        </div>
      </div>

      <h3 className="mp-library-title"><HighlightedText text={item.title} terms={allTerms} /></h3>

      <div className={`mp-prompt-text ${expanded ? 'is-expanded' : isLong ? 'is-collapsed' : ''}`}>
        {hasText ? <HighlightedText text={text} terms={textTerms} /> : <span className="mp-muted">{t('noText')}</span>}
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

      {tags.length > 0 ? (
        <div className="mp-card-tags">
          {tags.map(tag => (
            <button
              key={tag}
              type="button"
              className="mp-tag"
              title={t('filterByTag').replace('{tag}', tag)}
              onClick={() => onTagClick(tag)}
            >
              <HighlightedText text={tag} terms={tagTerms} />
            </button>
          ))}
        </div>
      ) : null}

      {item.note ? (
        <div className="mp-note">
          <NoteIcon size={15} />
          <div>
            <div className="mp-note-label">{t('noteLabel')}</div>
            <div className="mp-note-text"><HighlightedText text={item.note} terms={noteTerms} /></div>
          </div>
        </div>
      ) : null}

      {item.sourcePackSource ? (
        <div className="mp-library-pack-source">
          <span>{t('packSourceLabel')}:</span>
          <a href={item.sourcePackSource.url || item.sourcePackSource.upstream} target="_blank" rel="noreferrer">
            {item.sourcePackSource.repository}
          </a>
          <span>· {item.sourcePackSource.license}</span>
        </div>
      ) : null}

      {item.updateAvailable ? (
        <div className="mp-library-pack-update" role="status">
          <span>{t('packUpdateAvailable')}</span>
          <button
            type="button"
            className="mp-btn"
            disabled={!storageAvailable}
            onClick={() => onUpdateFromPack(item)}
          >
            <RefreshIcon size={15} />
            <span>{t('packUpdateAction')}</span>
          </button>
        </div>
      ) : null}
      {item.edited ? (
        <div className="mp-library-pack-edited" role="status">{t('packEditedNotice')}</div>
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
        <button
          type="button"
          className={`mp-btn${favorite ? ' is-favorite' : ''}`}
          disabled={!storageAvailable}
          aria-pressed={favorite}
          aria-label={favorite ? t('removeStar') : t('addStar')}
          title={favorite ? t('removeStar') : t('addStar')}
          onClick={() => onToggleFavorite(item)}
        >
          <StarIcon size={16} filled={favorite} />
          <span>{favorite ? t('starred') : t('star')}</span>
        </button>
        <button
          type="button"
          className="mp-btn"
          disabled={!storageAvailable}
          title={t('libraryEdit')}
          onClick={() => onEdit(item)}
        >
          <EditIcon size={16} />
          <span>{t('libraryEdit')}</span>
        </button>
        {item.source && onOpenSession ? (
          <button
            type="button"
            className="mp-btn mp-btn-ghost"
            onClick={() => onOpenSession(item)}
            title={t('openSourceSession')}
          >
            <ExternalIcon size={16} />
            <span>{t('openSourceSession')}</span>
          </button>
        ) : null}
        <button
          type="button"
          className="mp-btn mp-btn-ghost"
          disabled={!storageAvailable}
          title={t('libraryDelete')}
          onClick={() => setConfirmDelete(true)}
        >
          <TrashIcon size={16} />
          <span>{t('libraryDelete')}</span>
        </button>
      </div>

      {confirmDelete ? (
        <div className="mp-library-confirm" role="alert">
          <span>{t('libraryDeleteConfirm')}</span>
          <button
            type="button"
            className="mp-btn mp-btn-danger"
            disabled={!storageAvailable}
            onClick={() => onDelete(item)}
          >
            {t('libraryDelete')}
          </button>
          <button type="button" className="mp-btn mp-btn-ghost" onClick={() => setConfirmDelete(false)}>
            {t('cancel')}
          </button>
        </div>
      ) : null}
    </article>
  )
}
