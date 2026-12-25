import React, { useEffect, useRef, useState } from 'react'
import {
  AlertIcon,
  LibraryIcon,
  RefreshIcon,
  SearchIcon,
  StarIcon,
  XIcon,
} from './Icons.jsx'
import { apiGetLibrary } from './api.js'
import { CSS } from './styles.js'

const PAGE_SIZE = 60

function excerpt(text, max = 180) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean
}

/**
 * Composer menu for inserting a saved prompt. It is a popover, not a modal:
 * it opens above the input, can be dismissed by clicking outside or Escape,
 * and lets the user replace or append to the current draft.
 */
export function PromptPicker({ useInput, inputActions, useDocumentPortal, t: translate }) {
  const t = typeof translate === 'function' ? translate : key => key
  const rawDraft = typeof useInput === 'function' ? useInput(input => input.draft) : ''
  const draft = typeof rawDraft === 'string' ? rawDraft : ''
  const DocumentPortal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null
  const buttonRef = useRef(null)
  const popoverRef = useRef(null)
  const requestSeq = useRef(0)

  const [open, setOpen] = useState(false)
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [tag, setTag] = useState('')
  const [scope, setScope] = useState('all')
  const [sort, setSort] = useState('newest')
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)
  const [categories, setCategories] = useState([])
  const [tagCounts, setTagCounts] = useState([])
  const [loading, setLoading] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [anchor, setAnchor] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 220)
    return () => clearTimeout(timer)
  }, [queryInput])

  useEffect(() => {
    if (!open) return undefined
    let active = true
    const controller = new AbortController()
    const seq = ++requestSeq.current
    setLoading(true)
    setError('')
    setLoadingMore(false)
    apiGetLibrary({ q: query, category, tag, scope, sort }, 1, PAGE_SIZE, controller.signal)
      .then(result => {
        if (!active || seq !== requestSeq.current) return
        setItems(result.items || [])
        setTotal(result.total || 0)
        setHasMore(result.hasMore === true)
        setPage(result.page || 1)
        setCategories(result.categories || [])
        setTagCounts(result.tagCounts || [])
      })
      .catch(failure => {
        if (!active || controller.signal.aborted || seq !== requestSeq.current) return
        setError(failure?.message || t('pickerError'))
      })
      .finally(() => {
        if (active && seq === requestSeq.current) setLoading(false)
      })
    return () => {
      active = false
      controller.abort()
    }
  }, [open, query, category, tag, scope, sort, reloadKey, t])

  useEffect(() => {
    if (!open) return undefined
    function place() {
      const rect = buttonRef.current?.getBoundingClientRect()
      if (!rect) return
      const width = popoverRef.current?.offsetWidth || Math.min(580, Math.max(0, window.innerWidth - 24))
      // Prefer aligning to the trigger, but never let the popover hang off
      // either side of a narrow viewport.
      const right = Math.min(Math.max(12, window.innerWidth - rect.right), Math.max(12, window.innerWidth - width - 12))
      setAnchor({
        right,
        bottom: Math.max(12, window.innerHeight - rect.top + 8),
        maxHeight: Math.max(240, Math.min(560, rect.top - 24)),
      })
    }
    place()
    window.addEventListener('resize', place)
    window.addEventListener('scroll', place, true)
    return () => {
      window.removeEventListener('resize', place)
      window.removeEventListener('scroll', place, true)
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    function onPointerDown(event) {
      if (popoverRef.current?.contains(event.target) || buttonRef.current?.contains(event.target)) return
      setOpen(false)
    }
    function onKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown, true)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown, true)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  function toggle() {
    if (open) {
      setOpen(false)
      return
    }
    setQueryInput('')
    setQuery('')
    setCategory('')
    setTag('')
    setScope('all')
    setSort('newest')
    setError('')
    setOpen(true)
  }

  async function loadMore() {
    if (loadingMore || !hasMore) return
    const seq = requestSeq.current
    setLoadingMore(true)
    try {
      const result = await apiGetLibrary({ q: query, category, tag, scope, sort }, page + 1, PAGE_SIZE)
      if (seq !== requestSeq.current) return
      setItems(current => [...current, ...(result.items || [])])
      setTotal(result.total || 0)
      setHasMore(result.hasMore === true)
      setPage(result.page || page + 1)
      setCategories(result.categories || [])
      setTagCounts(result.tagCounts || [])
    } catch (failure) {
      if (seq === requestSeq.current) setError(failure?.message || t('pickerError'))
    } finally {
      setLoadingMore(false)
    }
  }

  function insert(item, append) {
    const text = typeof item.text === 'string' ? item.text : ''
    if (text === '') return
    if (append) {
      const current = draft.replace(/\s+$/, '')
      inputActions?.setDraft?.(current === '' ? text : `${current}\n\n${text}`)
    } else {
      inputActions?.setDraft?.(text)
    }
    setOpen(false)
  }

  const placeholder = scope === 'text'
    ? t('searchScopeTextPlaceholder')
    : scope === 'note'
      ? t('searchScopeNotePlaceholder')
      : scope === 'tags'
        ? t('searchScopeTagsPlaceholder')
        : t('pickerSearch')

  return (
    <>
      <style>{CSS}</style>
      <span className="mp-pick-anchor">
        <button
          ref={buttonRef}
          type="button"
          className="mp-pick-trigger"
          onClick={toggle}
          aria-haspopup="dialog"
          aria-expanded={open}
          title={t('pickerButtonTitle')}
        >
          <LibraryIcon size={15} />
          <span>{t('pickerButton')}</span>
        </button>
      </span>

      {open ? (() => {
        const popover = (
          <div
            ref={popoverRef}
            className="mp-pick-popover"
            role="dialog"
            aria-label={t('pickerTitle')}
            style={anchor ? { right: anchor.right, bottom: anchor.bottom, maxHeight: anchor.maxHeight } : undefined}
          >
            <header className="mp-pick-head">
              <div className="mp-pick-heading">
                <div className="mp-pick-icon" aria-hidden="true"><LibraryIcon size={18} /></div>
                <div>
                  <h2 className="mp-pick-title">{t('pickerTitle')}</h2>
                  <p className="mp-pick-sub">{t('pickerSubtitle')}</p>
                </div>
              </div>
              <button type="button" className="mp-opt-close" onClick={() => setOpen(false)} aria-label={t('close')} title={t('close')}>
                <XIcon size={17} />
              </button>
            </header>

            <div className="mp-pick-search">
              <SearchIcon size={17} className="mp-search-icon" />
              <input
                className="mp-pick-search-input"
                type="search"
                value={queryInput}
                onChange={event => setQueryInput(event.target.value)}
                placeholder={placeholder}
                aria-label={placeholder}
                autoComplete="off"
                spellCheck="false"
              />
              {queryInput !== '' ? (
                <button
                  type="button"
                  className="mp-search-clear"
                  onClick={() => { setQueryInput(''); setQuery('') }}
                  aria-label={t('clearSearch')}
                  title={t('clearSearch')}
                >
                  <XIcon size={15} />
                </button>
              ) : null}
            </div>

            <div className="mp-pick-filters">
              <select
                className="mp-pick-select"
                value={category}
                onChange={event => setCategory(event.target.value)}
                aria-label={t('libraryCategory')}
              >
                <option value="">{t('pickerAllCategories')}</option>
                {categories.map(option => (
                  <option key={option.name} value={option.name}>{option.name} ({option.count})</option>
                ))}
              </select>
              <select
                className="mp-pick-select"
                value={tag}
                onChange={event => setTag(event.target.value)}
                aria-label={t('pickerTagFilter')}
              >
                <option value="">{t('pickerAllTags')}</option>
                {tagCounts.map(option => (
                  <option key={option.tag} value={option.tag}>{option.tag} ({option.count})</option>
                ))}
              </select>
              <select
                className="mp-pick-select mp-pick-sort"
                value={sort}
                onChange={event => setSort(event.target.value)}
                aria-label={t('pickerSort')}
              >
                <option value="newest">{t('pickerSortNewest')}</option>
                <option value="oldest">{t('pickerSortOldest')}</option>
                <option value="title">{t('pickerSortTitle')}</option>
              </select>
              <select
                className="mp-pick-select mp-pick-scope"
                value={scope}
                onChange={event => setScope(event.target.value)}
                aria-label={t('searchScope')}
                title={t('searchScopeHint')}
              >
                <option value="all">{t('scopeAll')}</option>
                <option value="text">{t('scopeText')}</option>
                <option value="note">{t('scopeNote')}</option>
                <option value="tags">{t('scopeTags')}</option>
              </select>
            </div>

            <div className="mp-pick-meta">
              <span>{t('pickerCount').replace('{n}', String(total))}</span>
              {items.length > 0 ? (
                <span>{t('pickerShown').replace('{shown}', String(items.length)).replace('{total}', String(total))}</span>
              ) : null}
              <button type="button" className="mp-link-btn mp-pick-refresh" onClick={() => setReloadKey(key => key + 1)} title={t('refresh')}>
                <RefreshIcon size={14} className={loading ? 'mp-spin' : ''} />
                <span>{t('refresh')}</span>
              </button>
            </div>

            {error !== '' ? (
              <div className="mp-pick-error" role="alert">
                <AlertIcon size={17} />
                <span>{error}</span>
                <button type="button" className="mp-btn" onClick={() => setReloadKey(key => key + 1)}>{t('retry')}</button>
              </div>
            ) : null}

            {loading && items.length === 0 && error === '' ? (
              <div className="mp-pick-state">{t('loading')}</div>
            ) : null}

            {!loading && error === '' && items.length === 0 ? (
              <div className="mp-pick-empty">
                <div className="mp-pick-empty-title">{t('pickerEmpty')}</div>
                <div className="mp-pick-empty-hint">{t('pickerEmptyHint')}</div>
              </div>
            ) : null}

            {items.length > 0 ? (
              <div className="mp-pick-list">
                {items.map(item => (
                  <article key={item.id} className="mp-pick-item">
                    <div className="mp-pick-item-head">
                      <h3 className="mp-pick-item-title">{item.title || t('pickerUntitled')}</h3>
                      {item.favorite === true ? <StarIcon filled size={14} className="mp-pick-star" /> : null}
                    </div>
                    {item.sourcePackName ? (
                      <div className="mp-pick-item-source">{t('packFromBadge')} · {item.sourcePackName}</div>
                    ) : null}
                    <p className="mp-pick-item-excerpt">{excerpt(item.text)}</p>
                    {(item.category || (Array.isArray(item.tags) && item.tags.length > 0)) ? (
                      <div className="mp-pick-item-tags">
                        {item.category ? <span className="mp-tag">{item.category}</span> : null}
                        {Array.isArray(item.tags) ? item.tags.slice(0, 4).map(name => <span className="mp-tag" key={name}>{name}</span>) : null}
                      </div>
                    ) : null}
                    {item.note ? <div className="mp-pick-item-note">{t('pickerNote')}: {excerpt(item.note, 120)}</div> : null}
                    <div className="mp-pick-item-actions">
                      <button type="button" className="mp-btn mp-btn-primary" onClick={() => insert(item, false)}>
                        {t('pickerReplace')}
                      </button>
                      <button type="button" className="mp-btn" onClick={() => insert(item, true)}>
                        {t('pickerAppend')}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : null}

            <div className="mp-pick-footer">
              <span className="mp-pick-hint">{t('pickerFooter')}</span>
              {hasMore ? (
                <button type="button" className="mp-btn" onClick={() => void loadMore()} disabled={loadingMore}>
                  {loadingMore ? t('loadingMore') : t('loadMore')}
                </button>
              ) : null}
            </div>
          </div>
        )
        return DocumentPortal ? React.createElement(DocumentPortal, null, popover) : popover
      })() : null}
    </>
  )
}
