import React, { useEffect, useState } from 'react'
import { AlertIcon, LibraryIcon, StarIcon, XIcon } from './Icons.jsx'
import { apiCreateLibraryItem, apiUpdateLibraryItem } from './api.js'

export function LibraryEditor({
  t,
  item,
  categories,
  tagCounts,
  onClose,
  onSaved,
}) {
  const editing = item !== null && item !== undefined
  const [title, setTitle] = useState(item?.title || '')
  const [text, setText] = useState(item?.text || '')
  const [category, setCategory] = useState(item?.category || '')
  const [tags, setTags] = useState(Array.isArray(item?.tags) ? item.tags : [])
  const [tagInput, setTagInput] = useState('')
  const [tagError, setTagError] = useState('')
  const [favorite, setFavorite] = useState(item?.favorite === true)
  const [note, setNote] = useState(item?.note || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !busy) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [busy, onClose])

  function addTag(raw = tagInput) {
    const tag = String(raw).trim().replace(/^#+/, '').replace(/\s+/g, ' ')
    if (tag === '') return
    if (tag.length > 30) {
      setTagError(t('tagTooLong'))
      return
    }
    if (tags.length >= 12) {
      setTagError(t('tagLimit'))
      return
    }
    if (tags.some(existing => existing.toLowerCase() === tag.toLowerCase())) {
      setTagInput('')
      setTagError('')
      return
    }
    setTags(current => [...current, tag])
    setTagInput('')
    setTagError('')
  }

  function removeTag(tag) {
    setTags(current => current.filter(existing => existing !== tag))
  }

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const nextTitle = title.trim()
    if (nextTitle === '') {
      setError(t('libraryTitleRequired'))
      return
    }
    if (text.trim() === '') {
      setError(t('libraryTextRequired'))
      return
    }
    setError('')
    setBusy(true)
    try {
      const payload = {
        title: nextTitle,
        text,
        category: category.trim(),
        tags,
        favorite,
        note,
      }
      const result = editing
        ? await apiUpdateLibraryItem(item.id, payload)
        : await apiCreateLibraryItem(payload)
      onSaved(result.item, editing ? 'updated' : 'created')
    } catch (saveError) {
      setError(saveError?.message || t('saveFailed'))
      setBusy(false)
    }
  }

  const suggestions = (Array.isArray(tagCounts) ? tagCounts : [])
    .filter(option => !tags.some(tag => tag.toLowerCase() === String(option.tag).toLowerCase()))
    .slice(0, 24)

  return (
    <div
      className="mp-modal-backdrop"
      onMouseDown={event => {
        if (!busy && event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="mp-modal mp-library-editor-modal"
        role="dialog"
        aria-modal="true"
        aria-label={editing ? t('libraryEditTitle') : t('libraryCreateTitle')}
      >
        <div className="mp-modal-head">
          <div className="mp-modal-head-main">
            <div className="mp-modal-icon" aria-hidden="true"><LibraryIcon size={22} /></div>
            <div>
              <h2 className="mp-modal-title">{editing ? t('libraryEditTitle') : t('libraryCreateTitle')}</h2>
              <p className="mp-modal-subtitle">{editing ? t('libraryEditSubtitle') : t('libraryCreateSubtitle')}</p>
            </div>
          </div>
          <button
            type="button"
            className="mp-btn mp-btn-ghost"
            onClick={onClose}
            disabled={busy}
            aria-label={t('close')}
            title={t('close')}
          >
            <XIcon size={17} />
          </button>
        </div>

        <form className="mp-modal-body mp-library-form" onSubmit={submit}>
          <label className="mp-field" htmlFor="mp-library-title">
            <span className="mp-field-label">{t('libraryTitleLabel')}</span>
            <input
              id="mp-library-title"
              className="mp-input mp-input-block"
              value={title}
              onChange={event => setTitle(event.target.value)}
              placeholder={t('libraryTitlePlaceholder')}
              maxLength={200}
              disabled={busy}
              autoFocus
            />
          </label>

          <label className="mp-field" htmlFor="mp-library-text">
            <span className="mp-field-label">{t('libraryTextLabel')}</span>
            <textarea
              id="mp-library-text"
              className="mp-textarea mp-library-textarea"
              value={text}
              onChange={event => setText(event.target.value)}
              placeholder={t('libraryTextPlaceholder')}
              rows={9}
              maxLength={50000}
              disabled={busy}
            />
          </label>

          <div className="mp-form-row">
            <label className="mp-field" htmlFor="mp-library-category">
              <span className="mp-field-label">{t('libraryCategoryLabel')}</span>
              <input
                id="mp-library-category"
                className="mp-input mp-input-block"
                value={category}
                onChange={event => setCategory(event.target.value)}
                placeholder={t('libraryCategoryPlaceholder')}
                maxLength={40}
                list="mp-library-category-options"
                disabled={busy}
              />
              <datalist id="mp-library-category-options">
                {(Array.isArray(categories) ? categories : []).map(option => (
                  <option key={option.name} value={option.name} />
                ))}
              </datalist>
            </label>
            <div className="mp-field">
              <span className="mp-field-label">{t('libraryFavoriteLabel')}</span>
              <div>
                <button
                  type="button"
                  className={`mp-chip${favorite ? ' is-active' : ''}`}
                  aria-pressed={favorite}
                  disabled={busy}
                  onClick={() => setFavorite(value => !value)}
                >
                  <StarIcon size={15} filled={favorite} />
                  <span>{favorite ? t('favorited') : t('favorite')}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="mp-field">
            <span className="mp-field-label">{t('libraryTagsLabel')}</span>
            <div className="mp-tag-list">
              {tags.map(tag => (
                <span className="mp-tag mp-tag-editable" key={tag}>
                  {tag}
                  <button
                    type="button"
                    className="mp-tag-remove"
                    aria-label={`${t('removeTag')}: ${tag}`}
                    title={t('removeTag')}
                    disabled={busy}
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
                    addTag()
                  }
                }}
                placeholder={t('libraryTagInputPlaceholder')}
                maxLength={30}
                disabled={busy}
                aria-label={t('libraryTagsLabel')}
              />
              <button
                type="button"
                className="mp-btn"
                onClick={() => addTag()}
                disabled={busy || tagInput.trim() === ''}
              >
                {t('addTag')}
              </button>
            </div>
            {tagError ? <div className="mp-error-text" role="alert">{tagError}</div> : null}
            <div className="mp-hint">{t('libraryTagEditorHint')}</div>
            {suggestions.length > 0 ? (
              <div className="mp-library-suggestions">
                <span className="mp-hint">{t('libraryTagSuggestions')}</span>
                <div className="mp-tag-list">
                  {suggestions.map(option => (
                    <button
                      key={option.tag}
                      type="button"
                      className="mp-tag mp-library-suggestion"
                      disabled={busy}
                      onClick={() => addTag(option.tag)}
                    >
                      + {option.tag}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <label className="mp-field" htmlFor="mp-library-note">
            <span className="mp-field-label">{t('libraryNoteLabel')}</span>
            <textarea
              id="mp-library-note"
              className="mp-textarea"
              value={note}
              onChange={event => setNote(event.target.value)}
              placeholder={t('libraryNotePlaceholder')}
              rows={3}
              maxLength={4000}
              disabled={busy}
            />
          </label>

          {error !== '' ? (
            <div className="mp-banner mp-banner-error" role="alert">
              <AlertIcon size={18} />
              <div><p>{error}</p></div>
            </div>
          ) : null}

          <div className="mp-editor-actions mp-library-editor-actions">
            <button type="button" className="mp-btn mp-btn-ghost" onClick={onClose} disabled={busy}>
              {t('cancel')}
            </button>
            <button type="submit" className="mp-btn mp-btn-primary" disabled={busy}>
              {busy ? t('saving') : t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
