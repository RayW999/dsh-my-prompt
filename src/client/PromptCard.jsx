import React, { useEffect, useMemo, useState } from 'react'
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  ExternalIcon,
  EyeOffIcon,
  LibraryIcon,
  NoteIcon,
  StarIcon,
  TagIcon,
  XIcon,
} from './Icons.jsx'
import { formatFullTime, formatRelative, shortWorkspace, splitHighlight } from './utils.js'

const EMPTY_ANNOTATION = { favorite: false, tags: [], note: '' }

export function HighlightedText({ text, terms }) {
  const parts = useMemo(() => splitHighlight(text, terms), [text, terms])
  return parts.map((part, index) =>
    part.hit
      ? <mark key={index} className="mp-mark">{part.text}</mark>
      : <React.Fragment key={index}>{part.text}</React.Fragment>)
}

export function PromptCard({
  item,
  t,
  terms,
  copied,
  storageAvailable,
  onCopy,
  onPatch,
  onHide,
  onSaveToLibrary,
  onOpen,
  onTagClick,
}) {
  const annotation = item.annotation || EMPTY_ANNOTATION
  const tags = Array.isArray(annotation.tags) ? annotation.tags : []
  const [expanded, setExpanded] = useState(false)
  const [tagsOpen, setTagsOpen] = useState(false)
  const [tagInput, setTagInput] = useState('')
  const [tagError, setTagError] = useState('')
  const [noteOpen, setNoteOpen] = useState(false)
  const [noteDraft, setNoteDraft] = useState(annotation.note || '')
  const [busy, setBusy] = useState('')

  useEffect(() => {
    if (!noteOpen) setNoteDraft(annotation.note || '')
  }, [annotation.note, noteOpen])

  const hasText = item.text.length > 0
  const isLong = item.text.length > 320 || item.text.split('\n').length > 4
  const favorite = annotation.favorite === true

  async function addTag() {
    if (busy === 'tag') return
    const raw = tagInput.trim().replace(/^#+/, '').replace(/\s+/g, ' ')
    if (!raw) return
    if (raw.length > 30) {
      setTagError(t('tagTooLong'))
      return
    }
    if (tags.length >= 12) {
      setTagError(t('tagLimit'))
      return
    }
    if (tags.some(tag => tag.toLowerCase() === raw.toLowerCase())) {
      setTagInput('')
      setTagError('')
      return
    }
    setTagError('')
    setBusy('tag')
    const ok = await onPatch(item, { tags: [...tags, raw] })
    setBusy('')
    if (ok) setTagInput('')
  }

  async function removeTag(tag) {
    if (busy === 'tag') return
    setBusy('tag')
    await onPatch(item, { tags: tags.filter(value => value !== tag) })
    setBusy('')
  }

  async function saveNote() {
    if (busy === 'note') return
    setBusy('note')
    const ok = await onPatch(item, { note: noteDraft })
    setBusy('')
    if (ok) setNoteOpen(false)
  }

  function toggleTags() {
    setTagsOpen(open => !open)
    setTagError('')
  }

  function toggleNote() {
    if (!noteOpen) setNoteDraft(annotation.note || '')
    setNoteOpen(open => !open)
  }

  function cancelNote() {
    setNoteDraft(annotation.note || '')
    setNoteOpen(false)
  }

  const sessionTitle = item.sessionTitle || t('untitledSession')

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
        {item.attachments > 0 ? (
          <span className="mp-attach">{t('attachmentCount').replace('{n}', String(item.attachments))}</span>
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
          aria-label={favorite ? t('removeFavorite') : t('addFavorite')}
          title={storageAvailable ? (favorite ? t('removeFavorite') : t('addFavorite')) : t('storageUnavailableTitle')}
          onClick={() => onPatch(item, { favorite: !favorite })}
        >
          <StarIcon size={16} filled={favorite} />
          <span>{favorite ? t('favorited') : t('favorite')}</span>
        </button>
        <button
          type="button"
          className={`mp-btn${tagsOpen ? ' is-active' : ''}`}
          disabled={!storageAvailable}
          aria-expanded={tagsOpen}
          title={storageAvailable ? t('tags') : t('storageUnavailableTitle')}
          onClick={toggleTags}
        >
          <TagIcon size={16} />
          <span>{t('tags')}</span>
          {tags.length > 0 ? <span className="mp-btn-count">{tags.length}</span> : null}
        </button>
        <button
          type="button"
          className={`mp-btn${noteOpen ? ' is-active' : ''}`}
          disabled={!storageAvailable}
          aria-expanded={noteOpen}
          title={storageAvailable ? t('note') : t('storageUnavailableTitle')}
          onClick={toggleNote}
        >
          <NoteIcon size={16} />
          <span>{t('note')}</span>
        </button>
        <button
          type="button"
          className="mp-btn"
          disabled={!storageAvailable}
          title={storageAvailable ? t('saveToLibrary') : t('storageUnavailableTitle')}
          onClick={() => onSaveToLibrary(item)}
        >
          <LibraryIcon size={16} />
          <span>{t('saveToLibrary')}</span>
        </button>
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

      {tags.length > 0 && !tagsOpen ? (
        <div className="mp-card-tags">
          {tags.map(tag => (
            <button
              key={tag}
              type="button"
              className="mp-tag"
              title={t('filterByTag').replace('{tag}', tag)}
              onClick={() => onTagClick(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      ) : null}

      {tagsOpen ? (
        <div className="mp-editor mp-tag-editor">
          <div className="mp-editor-label">{t('tags')}</div>
          <div className="mp-tag-list">
            {tags.length === 0 ? <span className="mp-muted">{t('tagsEmpty')}</span> : tags.map(tag => (
              <span className="mp-tag mp-tag-editable" key={tag}>
                {tag}
                <button
                  type="button"
                  className="mp-tag-remove"
                  aria-label={`${t('removeTag')}: ${tag}`}
                  title={t('removeTag')}
                  disabled={busy === 'tag'}
                  onClick={() => removeTag(tag)}
                >
                  <XIcon size={12} />
                </button>
              </span>
            ))}
          </div>
          <div className="mp-tag-add-row">
            <input
              className="mp-input"
              value={tagInput}
              onChange={event => { setTagInput(event.target.value); setTagError('') }}
              onKeyDown={event => {
                if (event.key === 'Enter') {
                  event.preventDefault()
                  void addTag()
                }
              }}
              placeholder={t('tagInputPlaceholder')}
              maxLength={30}
              disabled={busy === 'tag'}
              aria-label={t('tagInputPlaceholder')}
            />
            <button
              type="button"
              className="mp-btn"
              onClick={() => void addTag()}
              disabled={busy === 'tag' || tagInput.trim() === ''}
            >
              {t('addTag')}
            </button>
          </div>
          {tagError ? <div className="mp-error-text" role="alert">{tagError}</div> : null}
          <div className="mp-hint">{t('tagEditorHint')}</div>
        </div>
      ) : null}

      {noteOpen ? (
        <div className="mp-editor mp-note-editor">
          <label className="mp-editor-label" htmlFor={`mp-note-${item.id}`}>{t('noteLabel')}</label>
          <textarea
            id={`mp-note-${item.id}`}
            className="mp-textarea"
            value={noteDraft}
            onChange={event => setNoteDraft(event.target.value)}
            placeholder={t('notePlaceholder')}
            rows={3}
            maxLength={4000}
            disabled={busy === 'note'}
          />
          <div className="mp-editor-actions">
            <button
              type="button"
              className="mp-btn mp-btn-primary"
              onClick={() => void saveNote()}
              disabled={busy === 'note'}
            >
              {busy === 'note' ? t('saving') : t('save')}
            </button>
            <button type="button" className="mp-btn" onClick={cancelNote} disabled={busy === 'note'}>
              {t('cancel')}
            </button>
            <span className="mp-char-count">{noteDraft.length}/4000</span>
          </div>
        </div>
      ) : null}

      {annotation.note && !noteOpen ? (
        <div className="mp-note">
          <NoteIcon size={15} />
          <div>
            <div className="mp-note-label">{t('noteLabel')}</div>
            <div className="mp-note-text">{annotation.note}</div>
          </div>
        </div>
      ) : null}
    </article>
  )
}
