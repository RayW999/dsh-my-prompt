import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertIcon,
  CheckIcon,
  DownloadIcon,
  InboxIcon,
  LibraryIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  StarIcon,
  UploadIcon,
  XIcon,
} from './Icons.jsx'
import { LibraryCard } from './LibraryCard.jsx'
import { LibraryEditor } from './LibraryEditor.jsx'
import { PackBrowser } from './PackBrowser.jsx'
import {
  apiDeleteLibraryItem,
  apiExportLibrary,
  apiGetLibrary,
  apiImportLibrary,
  apiLibraryFromPack,
  apiUpdateLibraryItem,
} from './api.js'
import { copyText, downloadText, fileTimestamp, isEditableTarget, shortcutLabel } from './utils.js'
import { parseTerms } from '../host/query.js'

const PAGE_SIZE = 40
const EMPTY_STATS = { total: 0, favorites: 0, categories: 0, tags: 0 }

export function LibraryApp({ t, view = 'library', onNavigate, onOpenSession, onCountChange, onPackCountChange }) {
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [tag, setTag] = useState('')
  const [favoriteOnly, setFavoriteOnly] = useState(false)
  const [scope, setScope] = useState('all')
  const [sort, setSort] = useState('newest')
  const [data, setData] = useState(null)
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [toast, setToast] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [editor, setEditor] = useState(null)
  const [importState, setImportState] = useState(null)
  const [importBusy, setImportBusy] = useState(false)

  const searchRef = useRef(null)
  const fileInputRef = useRef(null)
  const toastTimer = useRef(null)
  const copiedTimer = useRef(null)
  const sseTimer = useRef(null)
  const requestSeq = useRef(0)

  useEffect(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => clearTimeout(timer)
  }, [queryInput])

  const filters = useMemo(() => ({
    q: query,
    category,
    tag,
    favoriteOnly,
    scope,
    sort,
  }), [query, category, tag, favoriteOnly, scope, sort])

  const hasActiveFilters = query !== ''
    || category !== ''
    || tag !== ''
    || favoriteOnly
    || scope !== 'all'

  const showToast = useCallback((message, tone = 'success') => {
    setToast({ message, tone })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    const seq = ++requestSeq.current
    setLoading(true)
    setLoadingMore(false)
    setError('')
    apiGetLibrary(filters, 1, PAGE_SIZE, controller.signal)
      .then(state => {
        if (!active || seq !== requestSeq.current) return
        setData(state)
        setItems(state.items)
        setPage(1)
      })
      .catch(fetchError => {
        if (!active || seq !== requestSeq.current || fetchError?.name === 'AbortError') return
        setError(fetchError?.message || t('libraryErrorTitle'))
      })
      .finally(() => {
        if (active && seq === requestSeq.current) setLoading(false)
      })
    return () => {
      active = false
      controller.abort()
    }
  }, [filters, reloadKey, t])

  useEffect(() => {
    let source = null
    let closed = false
    try {
      source = new EventSource('/dsh-my-prompt/api/events')
      source.addEventListener('changed', () => {
        if (closed) return
        clearTimeout(sseTimer.current)
        sseTimer.current = setTimeout(() => setReloadKey(key => key + 1), 300)
      })
    } catch {
      source = null
    }
    return () => {
      closed = true
      clearTimeout(sseTimer.current)
      if (source !== null) source.close()
    }
  }, [])

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        return
      }
      if (event.key === '/' && !isEditableTarget(event.target)) {
        event.preventDefault()
        searchRef.current?.focus()
        return
      }
      if (event.key === 'Escape' && document.activeElement === searchRef.current) {
        setQueryInput('')
        setQuery('')
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || loading || !data?.hasMore) return
    const seq = requestSeq.current
    setLoadingMore(true)
    try {
      const nextPage = page + 1
      const next = await apiGetLibrary(filters, nextPage, PAGE_SIZE)
      if (seq !== requestSeq.current) return
      setData(previous => previous ? { ...previous, ...next, items: previous.items } : next)
      setItems(previous => [...previous, ...next.items])
      setPage(nextPage)
    } catch (loadError) {
      if (seq !== requestSeq.current) return
      showToast(loadError?.message || t('libraryErrorTitle'), 'error')
    } finally {
      if (seq === requestSeq.current) setLoadingMore(false)
    }
  }, [data, filters, loading, loadingMore, page, showToast, t])

  const handleCopy = useCallback(async (item) => {
    if (!item.text) {
      showToast(t('copyFailed'), 'error')
      return
    }
    try {
      await copyText(item.text)
      setCopiedId(item.id)
      clearTimeout(copiedTimer.current)
      copiedTimer.current = setTimeout(() => setCopiedId(current => current === item.id ? null : current), 1700)
      showToast(t('copySuccess'), 'success')
    } catch {
      showToast(t('copyFailed'), 'error')
    }
  }, [showToast, t])

  const handleToggleFavorite = useCallback(async (item) => {
    try {
      const result = await apiUpdateLibraryItem(item.id, { favorite: !item.favorite })
      setItems(previous => previous.map(entry => entry.id === item.id ? result.item : entry))
      setData(previous => previous ? {
        ...previous,
        items: previous.items.map(entry => entry.id === item.id ? result.item : entry),
        stats: {
          ...previous.stats,
          favorites: Math.max(0, previous.stats.favorites + (result.item.favorite ? 1 : -1)),
        },
      } : previous)
      if (favoriteOnly) setReloadKey(key => key + 1)
    } catch (favoriteError) {
      showToast(favoriteError?.message || t('saveFailed'), 'error')
    }
  }, [favoriteOnly, showToast, t])

  const handleDelete = useCallback(async (item) => {
    try {
      await apiDeleteLibraryItem(item.id)
      setReloadKey(key => key + 1)
      showToast(t('libraryDeletedToast'), 'success')
    } catch (deleteError) {
      showToast(deleteError?.message || t('libraryDeleteFailed'), 'error')
    }
  }, [showToast, t])

  const handleUpdateFromPack = useCallback(async (item) => {
    try {
      const result = await apiLibraryFromPack(item.sourcePack.id, [item.sourcePack.itemId], true)
      setReloadKey(key => key + 1)
      if (result.updated > 0) showToast(t('packUpdateDone'), 'success')
      else if (result.edited > 0) showToast(t('packUpdateEdited'), 'error')
      else showToast(t('packAlreadyCurrent'), 'success')
    } catch (updateError) {
      showToast(updateError?.message || t('packUpdateFailed'), 'error')
    }
  }, [showToast, t])

  const handleEditorSaved = useCallback((item, mode) => {
    setEditor(null)
    setReloadKey(key => key + 1)
    showToast(mode === 'created' ? t('libraryCreatedToast') : t('libraryUpdatedToast'), 'success')
  }, [showToast, t])

  const handleExport = useCallback(async (format) => {
    try {
      const content = await apiExportLibrary(filters, format)
      downloadText(
        `dsh-my-prompt-library-${fileTimestamp()}.${format === 'json' ? 'json' : 'md'}`,
        content,
        format === 'json' ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8',
      )
      showToast(t('exportDone'), 'success')
    } catch (exportError) {
      showToast(exportError?.message || t('exportFailed'), 'error')
    }
  }, [filters, showToast, t])

  const importDoneMessage = useCallback((result) => t('libraryImportDone')
    .replace('{imported}', String(result.imported))
    .replace('{skipped}', String(result.skipped)), [t])

  const finishImport = useCallback(async (payload, onConflict) => {
    setImportBusy(true)
    try {
      const result = await apiImportLibrary(payload, onConflict)
      if (result.needsConflictChoice) {
        setImportState({ payload, conflicts: result.conflicts, total: result.total })
        return
      }
      setImportState(null)
      setReloadKey(key => key + 1)
      showToast(importDoneMessage(result), 'success')
    } catch (importError) {
      showToast(importError?.message || t('libraryImportFailed'), 'error')
    } finally {
      setImportBusy(false)
    }
  }, [importDoneMessage, showToast, t])

  async function handleImportFile(event) {
    const file = event.target.files && event.target.files[0]
    event.target.value = ''
    if (!file) return
    let payload
    try {
      payload = JSON.parse(await file.text())
    } catch {
      showToast(t('libraryImportInvalid'), 'error')
      return
    }
    await finishImport(payload, null)
  }

  async function resolveImport(choice) {
    if (!importState || importBusy) return
    await finishImport(importState.payload, choice)
  }

  const clearFilters = useCallback(() => {
    setQueryInput('')
    setQuery('')
    setCategory('')
    setTag('')
    setFavoriteOnly(false)
    setScope('all')
  }, [])

  function clearSearch() {
    setQueryInput('')
    setQuery('')
    searchRef.current?.focus()
  }

  const stats = data?.stats || EMPTY_STATS
  const categories = data?.categories || []
  const tagCounts = data?.tagCounts || []
  const categoryOptions = category && !categories.some(option => option.name === category)
    ? [{ name: category, count: 0 }, ...categories]
    : categories
  const tagOptions = tag && !tagCounts.some(option => option.tag === tag)
    ? [{ tag, count: 0 }, ...tagCounts]
    : tagCounts
  const terms = useMemo(() => parseTerms(query), [query])
  const placeholder = scope === 'text'
    ? t('searchScopeTextPlaceholder')
    : scope === 'note'
      ? t('searchScopeNotePlaceholder')
      : scope === 'tags'
        ? t('searchScopeTagsPlaceholder')
        : t('librarySearchPlaceholder')
  const hasItems = items.length > 0
  const showInitialLoading = loading && !data
  const showErrorState = error !== '' && !hasItems
  const showEmptyState = !loading && !error && !hasItems && data !== null
  const libraryEmpty = showEmptyState && data.total === 0 && !hasActiveFilters
  const storageAvailable = data?.storageAvailable !== false

  useEffect(() => {
    if (data) onCountChange?.(data.total)
  }, [data, onCountChange])

  return (
    <div className="mp-library-view">
      {view === 'library' ? (
        <>
          <div className="mp-view-head mp-library-head">
            <div className="mp-view-title">
              <div className="mp-kicker">{t('libraryKicker')}</div>
              <h2 className="mp-view-title-main">{t('libraryTabMine')}</h2>
              <p className="mp-view-sub">{t('libraryViewSubtitle')}</p>
            </div>
            <div className="mp-library-actions">
            <button
              type="button"
              className="mp-btn mp-btn-ghost"
              onClick={() => setReloadKey(key => key + 1)}
              title={t('refresh')}
            >
              <RefreshIcon size={17} className={loading && data ? 'mp-spin' : ''} />
              <span>{t('refresh')}</span>
            </button>
            <button
              type="button"
              className="mp-btn mp-btn-primary"
              onClick={() => setEditor({ item: null })}
              disabled={!storageAvailable}
              title={storageAvailable ? t('libraryNew') : t('storageUnavailableTitle')}
            >
              <PlusIcon size={17} />
              <span>{t('libraryNew')}</span>
            </button>
            <button
              type="button"
              className="mp-btn mp-btn-ghost"
              onClick={() => fileInputRef.current?.click()}
              disabled={!storageAvailable}
              title={storageAvailable ? t('libraryImport') : t('storageUnavailableTitle')}
            >
              <UploadIcon size={17} />
              <span>{t('libraryImport')}</span>
            </button>
            <details className="mp-export">
              <summary className="mp-btn mp-btn-ghost">
                <DownloadIcon size={17} />
                <span>{t('export')}</span>
              </summary>
              <div className="mp-export-menu">
                <button
                  type="button"
                  className="mp-export-item"
                  onClick={event => {
                    const details = event.currentTarget.closest('details')
                    if (details) details.open = false
                    void handleExport('md')
                  }}
                >
                  {t('exportMd')}
                </button>
                <button
                  type="button"
                  className="mp-export-item"
                  onClick={event => {
                    const details = event.currentTarget.closest('details')
                    if (details) details.open = false
                    void handleExport('json')
                  }}
                >
                  {t('exportJson')}
                </button>
              </div>
            </details>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              hidden
              aria-label={t('libraryImport')}
              onChange={handleImportFile}
            />
            </div>
          </div>
        <section className="mp-stats mp-stats-4" aria-label={t('libraryTitle')}>
          <div className="mp-stat">
            <span className="mp-stat-label">{t('libraryStatsTotal')}</span>
            <strong className="mp-stat-value">{stats.total}</strong>
          </div>
          <div className="mp-stat">
            <span className="mp-stat-label">{t('statsStarred')}</span>
            <strong className="mp-stat-value">{stats.favorites}</strong>
          </div>
          <div className="mp-stat">
            <span className="mp-stat-label">{t('libraryStatsCategories')}</span>
            <strong className="mp-stat-value">{stats.categories}</strong>
          </div>
          <div className="mp-stat">
            <span className="mp-stat-label">{t('statsTags')}</span>
            <strong className="mp-stat-value">{stats.tags}</strong>
          </div>
        </section>

        <section className="mp-toolbar" aria-label={t('librarySearchAria')}>
          <div className="mp-search-row">
            <div className="mp-search-wrap">
              <SearchIcon size={18} className="mp-search-icon" />
              <input
                ref={searchRef}
                className="mp-search-input"
                type="search"
                value={queryInput}
                onChange={event => setQueryInput(event.target.value)}
                placeholder={placeholder}
                aria-label={t('librarySearchAria')}
                autoComplete="off"
                spellCheck="false"
              />
              {queryInput !== '' ? (
                <button type="button" className="mp-search-clear" onClick={clearSearch} aria-label={t('clearSearch')} title={t('clearSearch')}>
                  <XIcon size={15} />
                </button>
              ) : null}
              <kbd className="mp-kbd" aria-hidden="true">{shortcutLabel()}</kbd>
            </div>
            <label className="mp-sort">
              <span className="mp-sr-only">{t('sort')}</span>
              <select className="mp-select" value={sort} onChange={event => setSort(event.target.value)} aria-label={t('sort')}>
                <option value="newest">{t('sortNewest')}</option>
                <option value="oldest">{t('sortOldest')}</option>
                <option value="title">{t('librarySortTitle')}</option>
              </select>
            </label>
          </div>
          <div className="mp-filter-row">
            <select
              className="mp-select mp-select-wide"
              value={category}
              onChange={event => setCategory(event.target.value)}
              aria-label={t('libraryCategory')}
            >
              <option value="">{t('libraryAllCategories')}</option>
              {categoryOptions.map(option => (
                <option key={option.name} value={option.name}>{option.name} ({option.count})</option>
              ))}
            </select>
            <select
              className="mp-select"
              value={tag}
              onChange={event => setTag(event.target.value)}
              aria-label={t('tagsFilter')}
            >
              <option value="">{t('allTags')}</option>
              {tagOptions.map(option => (
                <option key={option.tag} value={option.tag}>{option.tag} ({option.count})</option>
              ))}
            </select>
            <button
              type="button"
              className={`mp-chip${favoriteOnly ? ' is-active' : ''}`}
              aria-pressed={favoriteOnly}
              onClick={() => setFavoriteOnly(value => !value)}
            >
              <StarIcon size={15} filled={favoriteOnly} />
              <span>{t('onlyStarred')}</span>
            </button>
            <label className="mp-scope-filter">
              <span className="mp-scope-label">{t('searchScope')}</span>
              <select
                className="mp-select mp-scope-select"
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
            </label>
            {hasActiveFilters ? (
              <button type="button" className="mp-link-btn" onClick={clearFilters}>{t('clearFilters')}</button>
            ) : null}
          </div>
          <p className="mp-query-help">{t('queryHintLibrary')}</p>
        </section>

        {data && data.storageAvailable === false ? (
          <div className="mp-banner mp-banner-warn" role="status">
            <AlertIcon size={18} />
            <div>
              <strong>{t('storageUnavailableTitle')}</strong>
              <p>{t('libraryStorageUnavailableBody').replace('{detail}', data.storageError || '')}</p>
            </div>
          </div>
        ) : null}

        {error !== '' && hasItems ? (
          <div className="mp-banner mp-banner-error" role="status">
            <AlertIcon size={18} />
            <div>
              <strong>{t('libraryErrorTitle')}</strong>
              <p>{error}</p>
            </div>
            <button type="button" className="mp-btn" onClick={() => setReloadKey(key => key + 1)}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        <div className="mp-main-head">
          <div className="mp-main-heading">
            <div className="mp-kicker">{t('libraryKicker')}</div>
            <h2 className="mp-main-title">{hasActiveFilters ? t('libraryFilteredTitle') : t('libraryAllTitle')}</h2>
          </div>
          <div className="mp-result-meta" aria-live="polite">
            {loading && data ? <span className="mp-loading-dot" aria-hidden="true" /> : null}
            <span>
              {!data
                ? t('loading')
                : hasActiveFilters
                  ? t('matchedCount').replace('{n}', String(data.total))
                  : t('promptsCount').replace('{n}', String(data.total))}
            </span>
          </div>
        </div>

        {showInitialLoading ? <div className="mp-muted mp-library-loading">{t('loading')}</div> : null}

        {showErrorState ? (
          <div className="mp-empty" role="alert">
            <div className="mp-empty-icon"><AlertIcon size={24} /></div>
            <h3 className="mp-empty-title">{t('libraryErrorTitle')}</h3>
            <p className="mp-empty-body">{error || t('libraryErrorBody')}</p>
            <button type="button" className="mp-btn mp-btn-primary" onClick={() => setReloadKey(key => key + 1)}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        {showEmptyState ? (
          <div className="mp-empty">
            <div className="mp-empty-icon">{libraryEmpty ? <InboxIcon size={26} /> : <LibraryIcon size={26} />}</div>
            <h3 className="mp-empty-title">{libraryEmpty ? t('libraryEmptyTitle') : t('libraryEmptyFilteredTitle')}</h3>
            <p className="mp-empty-body">{libraryEmpty ? t('libraryEmptyBody') : t('libraryEmptyFilteredBody')}</p>
            {libraryEmpty ? (
              <div className="mp-empty-actions">
                <button
                  type="button"
                  className="mp-btn mp-btn-primary"
                  onClick={() => setEditor({ item: null })}
                  disabled={!storageAvailable}
                >
                  <PlusIcon size={16} />
                  <span>{t('libraryNew')}</span>
                </button>
                <button type="button" className="mp-btn" onClick={() => onNavigate?.('archive')}>
                  <span>{t('libraryEmptyGoHistory')}</span>
                </button>
                <button type="button" className="mp-btn" onClick={() => onNavigate?.('packs')}>
                  <span>{t('libraryEmptyBrowsePacks')}</span>
                </button>
              </div>
            ) : (
              <button type="button" className="mp-btn mp-btn-primary" onClick={clearFilters}>
                {t('clearFilters')}
              </button>
            )}
          </div>
        ) : null}

        {hasItems ? (
          <div className={`mp-card-list mp-card-grid-saved${loading ? ' is-refreshing' : ''}`}>
            {items.map(item => (
              <LibraryCard
                key={item.id}
                item={item}
                t={t}
                terms={terms}
                scope={scope}
                copied={copiedId === item.id}
                storageAvailable={storageAvailable}
                onCopy={handleCopy}
                onToggleFavorite={handleToggleFavorite}
                onEdit={entry => setEditor({ item: entry })}
                onDelete={handleDelete}
                onUpdateFromPack={handleUpdateFromPack}
                onOpenSession={onOpenSession}
                onTagClick={nextTag => setTag(current => current === nextTag ? '' : nextTag)}
                onCategoryClick={nextCategory => setCategory(current => current === nextCategory ? '' : nextCategory)}
              />
            ))}
          </div>
        ) : null}

        {hasItems && data?.hasMore ? (
          <div className="mp-load-more-wrap">
            <button type="button" className="mp-btn mp-load-more" onClick={() => void handleLoadMore()} disabled={loadingMore || loading}>
              {loadingMore ? t('loadingMore') : t('loadMore')}
            </button>
          </div>
        ) : null}
        {hasItems && data && !data.hasMore && !loading ? (
          <div className="mp-end">{t('endOfList')}</div>
        ) : null}
          </>
        ) : (
          <PackBrowser
            t={t}
            showToast={showToast}
            onLibraryChanged={() => setReloadKey(key => key + 1)}
            onCountChange={onPackCountChange}
          />
        )}

      {editor ? (
        <LibraryEditor
          key={editor.item?.id || 'new'}
          t={t}
          item={editor.item}
          categories={categories}
          tagCounts={tagCounts}
          onClose={() => setEditor(null)}
          onSaved={handleEditorSaved}
        />
      ) : null}

      {importState ? (
        <div
          className="mp-modal-backdrop"
          onMouseDown={event => {
            if (!importBusy && event.target === event.currentTarget) setImportState(null)
          }}
        >
          <div className="mp-modal mp-import-conflict" role="dialog" aria-modal="true" aria-label={t('libraryImportConflictTitle')}>
            <div className="mp-modal-head">
              <div className="mp-modal-head-main">
                <div className="mp-modal-icon" aria-hidden="true"><UploadIcon size={22} /></div>
                <div>
                  <h2 className="mp-modal-title">{t('libraryImportConflictTitle')}</h2>
                  <p className="mp-modal-subtitle">{t('libraryImportConflictHint')}</p>
                </div>
              </div>
              <button
                type="button"
                className="mp-btn mp-btn-ghost"
                onClick={() => setImportState(null)}
                disabled={importBusy}
                aria-label={t('close')}
                title={t('close')}
              >
                <XIcon size={17} />
              </button>
            </div>
            <div className="mp-modal-body">
              <p className="mp-library-conflict-copy">
                {t('libraryImportConflictBody').replace('{n}', String(importState.conflicts.length))}
              </p>
              <ul className="mp-library-conflict-list">
                {importState.conflicts.map(conflict => (
                  <li key={conflict.id}><span>{conflict.title}</span></li>
                ))}
              </ul>
              <div className="mp-editor-actions">
                <button type="button" className="mp-btn" disabled={importBusy} onClick={() => void resolveImport('skip')}>
                  {t('libraryImportSkip')}
                </button>
                <button type="button" className="mp-btn mp-btn-primary" disabled={importBusy} onClick={() => void resolveImport('overwrite')}>
                  {t('libraryImportOverwrite')}
                </button>
                <button type="button" className="mp-btn mp-btn-ghost" disabled={importBusy} onClick={() => setImportState(null)}>
                  {t('cancel')}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div className={`mp-toast mp-toast-${toast.tone}`} role={toast.tone === 'error' ? 'alert' : 'status'} aria-live="polite">
          {toast.tone === 'success' ? <CheckIcon size={17} /> : <AlertIcon size={17} />}
          <span>{toast.message}</span>
        </div>
      ) : null}
    </div>
  )
}
