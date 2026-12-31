import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertIcon,
  CheckIcon,
  DownloadIcon,
  EyeOffIcon,
  FolderIcon,
  InboxIcon,
  LayersIcon,
  LibraryIcon,
  MergeIcon,
  RefreshIcon,
  SearchIcon,
  ShieldIcon,
  SparkIcon,
  XIcon,
} from './Icons.jsx'
import { HiddenManager } from './HiddenManager.jsx'
import { LibraryApp } from './LibraryApp.jsx'
import { PromptCard } from './PromptCard.jsx'
import { SystemPrompts } from './SystemPrompts.jsx'
import { apiExport, apiGetState, apiHiddenSession, apiLibraryFromPrompt, apiRefresh, apiUpdateAnnotation } from './api.js'
import { CSS } from './styles.js'
import {
  copyText,
  downloadText,
  fileTimestamp,
  formatRelative,
  isEditableTarget,
  shortcutLabel,
  shortWorkspace,
} from './utils.js'

const PAGE_SIZE = 40
const EMPTY_STATS = { totalPrompts: 0, totalSessions: 0, favorites: 0, tags: 0, hiddenPrompts: 0, hiddenSessions: 0 }

function markSaved(entry, promptId, savedItemId) {
  const next = entry.id === promptId ? { ...entry, saved: true, savedItemId } : entry
  if (!Array.isArray(entry.occurrences)) return next
  return {
    ...next,
    occurrences: entry.occurrences.map(occurrence =>
      occurrence.id === promptId ? { ...occurrence, saved: true, savedItemId } : occurrence),
  }
}

function StatCard({ label, value }) {
  return (
    <div className="mp-stat">
      <span className="mp-stat-label">{label}</span>
      <strong className="mp-stat-value">{value}</strong>
    </div>
  )
}

function SkeletonCards({ t }) {
  return (
    <div className="mp-skeletons" aria-label={t('loadingHistory')} aria-busy="true">
      {[0, 1, 2].map(index => (
        <div className="mp-skeleton-card" key={index}>
          <div className="mp-skeleton-line mp-skeleton-meta" />
          <div className="mp-skeleton-line mp-skeleton-wide" />
          <div className="mp-skeleton-line mp-skeleton-mid" />
          <div className="mp-skeleton-line mp-skeleton-short" />
        </div>
      ))}
    </div>
  )
}

export function App({ t, openSession, initialView = 'library' }) {
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [sessionId, setSessionId] = useState(null)
  const [workspace, setWorkspace] = useState('')
  const [days, setDays] = useState('0')
  const [dedupe, setDedupe] = useState(false)
  const [sort, setSort] = useState('newest')
  const [data, setData] = useState(null)
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [toast, setToast] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [hiddenOpen, setHiddenOpen] = useState(false)
  const [view, setView] = useState(initialView)
  const [libraryCount, setLibraryCount] = useState(null)
  const [packCount, setPackCount] = useState(null)
  const [systemCount, setSystemCount] = useState(null)

  const searchRef = useRef(null)
  const requestSeq = useRef(0)
  const copiedTimer = useRef(null)
  const toastTimer = useRef(null)
  const sseTimer = useRef(null)

  useEffect(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 220)
    return () => clearTimeout(timer)
  }, [queryInput])

  useEffect(() => () => {
    clearTimeout(copiedTimer.current)
    clearTimeout(toastTimer.current)
    clearTimeout(sseTimer.current)
  }, [])

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && String(event.key).toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
        searchRef.current?.select?.()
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

  const showToast = useCallback((message, tone = 'success', action = null) => {
    setToast({ message, tone, action })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), action ? 6500 : 2600)
  }, [])

  const filters = useMemo(() => ({
    q: query,
    sessionId,
    workspace,
    days,
    dedupe,
    sort,
  }), [query, sessionId, workspace, days, dedupe, sort])

  const hasActiveFilters = query !== ''
    || sessionId !== null
    || workspace !== ''
    || days !== '0'

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    const seq = ++requestSeq.current
    setLoading(true)
    setLoadingMore(false)
    setError('')
    apiGetState(filters, 1, PAGE_SIZE, controller.signal)
      .then(state => {
        if (!active || seq !== requestSeq.current) return
        setData(state)
        setItems(state.items)
        setPage(1)
      })
      .catch(fetchError => {
        if (!active || seq !== requestSeq.current || fetchError?.name === 'AbortError') return
        setError(fetchError?.message || t('errorTitle'))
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
    if (!data || sessionId === null) return
    if (!data.sessions.some(session => session.id === sessionId)) setSessionId(null)
  }, [data, sessionId])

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

  const handleLoadMore = useCallback(async () => {
    if (loadingMore || loading || !data?.hasMore) return
    const seq = requestSeq.current
    setLoadingMore(true)
    try {
      const nextPage = page + 1
      const next = await apiGetState(filters, nextPage, PAGE_SIZE)
      if (seq !== requestSeq.current) return
      setData(previous => previous ? { ...previous, ...next, items: previous.items } : next)
      setItems(previous => [...previous, ...next.items])
      setPage(nextPage)
    } catch (loadError) {
      if (seq !== requestSeq.current) return
      showToast(loadError?.message || t('errorTitle'), 'error')
    } finally {
      if (seq === requestSeq.current) setLoadingMore(false)
    }
  }, [data, filters, loading, loadingMore, page, showToast, t])

  const handleRefresh = useCallback(async () => {
    if (refreshing) return
    setRefreshing(true)
    try {
      await apiRefresh()
      setReloadKey(key => key + 1)
      showToast(t('refreshDone'), 'success')
    } catch (refreshError) {
      showToast(refreshError?.message || t('refreshFailed'), 'error')
    } finally {
      setRefreshing(false)
    }
  }, [refreshing, showToast, t])

  const handleUnhidePrompt = useCallback(async (id) => {
    try {
      await apiUpdateAnnotation(id, { hidden: false })
      setReloadKey(key => key + 1)
      showToast(t('unhideLayerDone'), 'success')
    } catch (unhideError) {
      showToast(unhideError?.message || t('saveFailed'), 'error')
    }
  }, [showToast, t])

  const handleHidePrompt = useCallback(async (item) => {
    try {
      await apiUpdateAnnotation(item.id, { hidden: true })
      setReloadKey(key => key + 1)
      showToast(t('hiddenPromptToast'), 'success', {
        label: t('undo'),
        onClick: () => { void handleUnhidePrompt(item.id) },
      })
    } catch (hideError) {
      showToast(hideError?.message || t('saveFailed'), 'error')
    }
  }, [handleUnhidePrompt, showToast, t])

  const handleUnhideSession = useCallback(async (id) => {
    try {
      await apiHiddenSession(id, false)
      setReloadKey(key => key + 1)
      showToast(t('unhideSessionDone'), 'success')
    } catch (unhideError) {
      showToast(unhideError?.message || t('saveFailed'), 'error')
    }
  }, [showToast, t])

  const handleHideSession = useCallback(async (id) => {
    try {
      await apiHiddenSession(id, true)
      setSessionId(current => current === id ? null : current)
      setReloadKey(key => key + 1)
      showToast(t('hiddenSessionToast'), 'success', {
        label: t('undo'),
        onClick: () => { void handleUnhideSession(id) },
      })
    } catch (hideError) {
      showToast(hideError?.message || t('saveFailed'), 'error')
    }
  }, [handleUnhideSession, showToast, t])

  const handleSaveToLibrary = useCallback(async (item) => {
    try {
      const result = await apiLibraryFromPrompt(item.id)
      const savedItemId = result.item?.id ?? item.savedItemId ?? null
      setItems(previous => previous.map(entry => markSaved(entry, item.id, savedItemId)))
      setData(previous => previous ? {
        ...previous,
        items: previous.items.map(entry => markSaved(entry, item.id, savedItemId)),
      } : previous)
      showToast(result.created ? t('savedToLibrary') : t('alreadyInLibrary'), 'success')
    } catch (libraryError) {
      showToast(libraryError?.message || t('saveToLibraryFailed'), 'error')
    }
  }, [showToast, t])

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

  const handleOpen = useCallback((item) => {
    try {
      const opened = typeof openSession === 'function' ? openSession(item.sessionId) : false
      if (!opened) showToast(t('openSessionFailed'), 'error')
    } catch {
      showToast(t('openSessionFailed'), 'error')
    }
  }, [openSession, showToast, t])

  const handleExport = useCallback(async (format) => {
    try {
      const content = await apiExport(filters, format)
      downloadText(
        `dsh-my-prompt-${fileTimestamp()}.${format === 'json' ? 'json' : 'md'}`,
        content,
        format === 'json' ? 'application/json;charset=utf-8' : 'text/markdown;charset=utf-8',
      )
      showToast(t('exportDone'), 'success')
    } catch (exportError) {
      showToast(exportError?.message || t('exportFailed'), 'error')
    }
  }, [filters, showToast, t])

  const clearFilters = useCallback(() => {
    setQueryInput('')
    setQuery('')
    setSessionId(null)
    setWorkspace('')
    setDays('0')
  }, [])

  function clearSearch() {
    setQueryInput('')
    setQuery('')
    searchRef.current?.focus()
  }

  const stats = data?.stats || EMPTY_STATS
  const sessions = data?.sessions || []
  const workspaces = data?.workspaces || []
  const visibleSessions = sessions.filter(session =>
    !hasActiveFilters || session.matchedCount > 0 || session.id === sessionId)
  const selectedSession = sessionId ? sessions.find(session => session.id === sessionId) || null : null
  const selectedTitle = sessionId
    ? (selectedSession?.title || t('untitledSession'))
    : t('allSessions')
  const workspaceOptions = workspace && !workspaces.some(option => option.path === workspace)
    ? [{ path: workspace, count: 0 }, ...workspaces]
    : workspaces
  const hasItems = items.length > 0
  const showInitialLoading = loading && !data
  const showErrorState = error !== '' && !hasItems
  const showEmptyState = !loading && !error && !hasItems && data !== null
  const allHidden = showEmptyState && !hasActiveFilters && data.stats.totalPrompts === 0 && (data.stats.hiddenPrompts || 0) > 0
  const archiveEmpty = showEmptyState && data.stats.totalPrompts === 0 && !hasActiveFilters && !allHidden

  return (
    <div className="mp-page">
      <style>{CSS}</style>
      <div className="mp-shell">
        <div className="mp-app">
          <aside className="mp-rail">
            <div className="mp-brand">
              <div className="mp-brand-mark" aria-hidden="true"><SparkIcon size={25} /></div>
              <div className="mp-brand-copy">
                <div className="mp-brand-name">{t('title')}</div>
                <div className="mp-brand-tag">{t('brandTagline')}</div>
              </div>
            </div>

            <nav className="mp-tabs" role="tablist" aria-label={t('workspaceTabsAria')}>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'library'}
                className={`mp-tab${view === 'library' ? ' is-active' : ''}`}
                onClick={() => setView('library')}
              >
                <span className="mp-tab-icon" aria-hidden="true"><LibraryIcon size={19} /></span>
                <span className="mp-tab-copy">
                  <span className="mp-tab-label">{t('libraryTabMine')}</span>
                  <span className="mp-tab-desc">{t('libraryTabMineHint')}</span>
                </span>
                {libraryCount !== null ? <span className="mp-tab-count">{libraryCount}</span> : null}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'archive'}
                className={`mp-tab${view === 'archive' ? ' is-active' : ''}`}
                onClick={() => setView('archive')}
              >
                <span className="mp-tab-icon" aria-hidden="true"><InboxIcon size={19} /></span>
                <span className="mp-tab-copy">
                  <span className="mp-tab-label">{t('archiveTab')}</span>
                  <span className="mp-tab-desc">{t('archiveTabHint')}</span>
                </span>
                {data ? <span className="mp-tab-count">{data.stats.totalPrompts}</span> : null}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'packs'}
                className={`mp-tab${view === 'packs' ? ' is-active' : ''}`}
                onClick={() => setView('packs')}
              >
                <span className="mp-tab-icon" aria-hidden="true"><SparkIcon size={19} /></span>
                <span className="mp-tab-copy">
                  <span className="mp-tab-label">{t('libraryTabPacks')}</span>
                  <span className="mp-tab-desc">{t('libraryTabPacksHint')}</span>
                </span>
                {packCount !== null ? <span className="mp-tab-count">{packCount}</span> : null}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'system'}
                className={`mp-tab mp-tab-system${view === 'system' ? ' is-active' : ''}`}
                onClick={() => setView('system')}
              >
                <span className="mp-tab-icon" aria-hidden="true"><LayersIcon size={19} /></span>
                <span className="mp-tab-copy">
                  <span className="mp-tab-label">{t('systemTab')}</span>
                  <span className="mp-tab-desc">{t('systemTabHint')}</span>
                </span>
                {systemCount !== null ? <span className="mp-tab-count">{systemCount}</span> : null}
              </button>
            </nav>

            <div className="mp-rail-foot">
              <div className="mp-rail-foot-icon" aria-hidden="true"><ShieldIcon size={17} /></div>
              <div>
                <strong>{t('railLocalTitle')}</strong>
                <span>{t('railLocalHint')}</span>
              </div>
            </div>
          </aside>

          <div className="mp-stage">
            {view === 'archive' ? (
              <div className="mp-view-head">
                <div className="mp-view-title">
                  <div className="mp-kicker">{t('archiveKicker')}</div>
                  <h2 className="mp-view-title-main">{t('archiveTab')}</h2>
                  <p className="mp-view-sub">{t('archiveTabHint')}</p>
                </div>
                <div className="mp-hero-actions">
                  <button
                    type="button"
                    className="mp-btn mp-btn-ghost"
                    onClick={handleRefresh}
                    disabled={refreshing}
                    title={t('refresh')}
                  >
                    <RefreshIcon size={17} className={refreshing ? 'mp-spin' : ''} />
                    <span>{refreshing ? t('refreshing') : t('refresh')}</span>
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
                </div>
              </div>
            ) : null}

        {view === 'archive' ? (
          <>
        <section className="mp-stats mp-stats-3" aria-label={t('title')}>
          <StatCard label={t('statsPrompts')} value={stats.totalPrompts} />
          <StatCard label={t('statsSessions')} value={stats.totalSessions} />
          <button
            type="button"
            className="mp-stat mp-stat-button"
            onClick={() => setHiddenOpen(true)}
            title={t('hiddenStatsHint')}
          >
            <span className="mp-stat-label">{t('statsHidden')}</span>
            <strong className="mp-stat-value">{stats.hiddenPrompts || 0}</strong>
          </button>
        </section>

        <section className="mp-toolbar" aria-label={t('searchAria')}>
          <div className="mp-search-row">
            <div className="mp-search-wrap">
              <SearchIcon size={18} className="mp-search-icon" />
              <input
                ref={searchRef}
                className="mp-search-input"
                type="search"
                value={queryInput}
                onChange={event => setQueryInput(event.target.value)}
                placeholder={t('searchPlaceholder')}
                aria-label={t('searchAria')}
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
                <option value="relevance">{t('sortRelevance')}</option>
              </select>
            </label>
          </div>
          <div className="mp-filter-row">
            <select
              className="mp-select mp-select-wide"
              value={workspace}
              onChange={event => setWorkspace(event.target.value)}
              aria-label={t('workspace')}
            >
              <option value="">{t('allWorkspaces')}</option>
              {workspaceOptions.map(option => (
                <option key={option.path} value={option.path}>
                  {shortWorkspace(option.path, t)} ({option.count})
                </option>
              ))}
            </select>
            <select className="mp-select" value={days} onChange={event => setDays(event.target.value)} aria-label={t('time')}>
              <option value="0">{t('allTime')}</option>
              <option value="7">{t('last7')}</option>
              <option value="30">{t('last30')}</option>
              <option value="90">{t('last90')}</option>
            </select>
            <button
              type="button"
              className={`mp-chip mp-merge-toggle${dedupe ? ' is-active' : ''}`}
              aria-pressed={dedupe}
              onClick={() => setDedupe(value => !value)}
              title={t('mergeDuplicatesHint')}
            >
              <MergeIcon size={15} />
              <span>{t('mergeDuplicates')}</span>
            </button>
            {hasActiveFilters ? (
              <button type="button" className="mp-link-btn" onClick={clearFilters}>{t('clearFilters')}</button>
            ) : null}
          </div>
          <p className="mp-query-help">{t('queryHintHistory')}</p>
        </section>

        {data && data.storageAvailable === false ? (
          <div className="mp-banner mp-banner-warn" role="status">
            <AlertIcon size={18} />
            <div>
              <strong>{t('storageUnavailableTitle')}</strong>
              <p>{t('storageUnavailableBody').replace('{detail}', data.storageError || '')}</p>
            </div>
          </div>
        ) : null}
        {data?.syncError ? (
          <div className="mp-banner mp-banner-error" role="status">
            <AlertIcon size={18} />
            <div>
              <strong>{t('syncErrorTitle')}</strong>
              <p>{t('syncErrorBody').replace('{detail}', data.syncError)}</p>
            </div>
            <button type="button" className="mp-btn" onClick={handleRefresh} disabled={refreshing}>
              {t('retry')}
            </button>
          </div>
        ) : null}
        {error !== '' && hasItems ? (
          <div className="mp-banner mp-banner-error" role="status">
            <AlertIcon size={18} />
            <div>
              <strong>{t('errorTitle')}</strong>
              <p>{error}</p>
            </div>
            <button type="button" className="mp-btn" onClick={() => setReloadKey(key => key + 1)}>
              {t('retry')}
            </button>
          </div>
        ) : null}

        <div className="mp-layout">
          <aside className="mp-sessions" aria-label={t('sessions')}>
            <div className="mp-panel-head">
              <span>{t('sessions')}</span>
              {hasActiveFilters ? <span className="mp-panel-hint">{t('matchedSessionsHint')}</span> : null}
            </div>
            <div className="mp-session-list">
              <button
                type="button"
                className={`mp-session-item mp-session-all${sessionId === null ? ' is-active' : ''}`}
                onClick={() => setSessionId(null)}
                aria-pressed={sessionId === null}
              >
                <span className="mp-session-main">
                  <span className="mp-session-title">{t('allSessions')}</span>
                </span>
                <span className="mp-count-badge">{data ? data.allMatchedTotal : '—'}</span>
              </button>
              {visibleSessions.map(session => (
                <button
                  type="button"
                  key={session.id}
                  className={`mp-session-item${sessionId === session.id ? ' is-active' : ''}`}
                  onClick={() => setSessionId(session.id)}
                  aria-pressed={sessionId === session.id}
                  title={session.cwd ? `${session.title || t('untitledSession')} — ${session.cwd}` : (session.title || t('untitledSession'))}
                >
                  <span className="mp-session-main">
                    <span className="mp-session-title">{session.title || t('untitledSession')}</span>
                    <span className="mp-session-meta">
                      {shortWorkspace(session.cwd, t)} · {formatRelative(session.lastAt, t)}
                    </span>
                  </span>
                  <span className="mp-count-badge">{session.matchedCount}</span>
                </button>
              ))}
              {data && sessions.length === 0 ? <div className="mp-side-empty">{allHidden ? t('allHiddenSide') : t('emptyTitle')}</div> : null}
              {data && sessions.length > 0 && visibleSessions.length === 0 ? (
                <div className="mp-side-empty">{t('noSessionMatches')}</div>
              ) : null}
            </div>
          </aside>

          <main className="mp-main">
            <div className="mp-main-head">
              <div className="mp-main-heading">
                <div className="mp-kicker">{sessionId ? t('sessionLabel') : t('archiveKicker')}</div>
                <h2 className="mp-main-title" title={selectedTitle}>{selectedTitle}</h2>
                {selectedSession?.cwd ? (
                  <div className="mp-workspace" title={selectedSession.cwd}>
                    <FolderIcon size={14} />
                    <span>{selectedSession.cwd}</span>
                  </div>
                ) : null}
              </div>
              <div className="mp-main-head-side">
                {selectedSession ? (
                  <button
                    type="button"
                    className="mp-btn mp-btn-ghost"
                    onClick={() => void handleHideSession(selectedSession.id)}
                    disabled={data?.storageAvailable === false}
                    title={data?.storageAvailable === false ? t('storageUnavailableTitle') : t('hideSession')}
                  >
                    <EyeOffIcon size={16} />
                    <span>{t('hideSession')}</span>
                  </button>
                ) : null}
                <div className="mp-result-meta" aria-live="polite">
                  {loading && data ? <span className="mp-loading-dot" aria-hidden="true" /> : null}
                  <span>
                    {!data
                      ? t('loadingHistory')
                      : data.merged === true
                        ? (hasActiveFilters
                            ? t('matchedCountMerged').replace('{groups}', String(data.total)).replace('{n}', String(data.occurrenceTotal))
                            : t('promptsCountMerged').replace('{groups}', String(data.total)).replace('{n}', String(data.occurrenceTotal)))
                        : hasActiveFilters
                          ? t('matchedCount').replace('{n}', String(data.total))
                          : t('promptsCount').replace('{n}', String(data.total))}
                  </span>
                </div>
              </div>
            </div>

            {showInitialLoading ? <SkeletonCards t={t} /> : null}

            {showErrorState ? (
              <div className="mp-empty" role="alert">
                <div className="mp-empty-icon"><AlertIcon size={24} /></div>
                <h3 className="mp-empty-title">{t('errorTitle')}</h3>
                <p className="mp-empty-body">{error || t('errorBody')}</p>
                <button type="button" className="mp-btn mp-btn-primary" onClick={() => setReloadKey(key => key + 1)}>
                  {t('retry')}
                </button>
              </div>
            ) : null}

            {showEmptyState ? (
              <div className="mp-empty">
                <div className="mp-empty-icon">{allHidden ? <EyeOffIcon size={26} /> : <InboxIcon size={26} />}</div>
                <h3 className="mp-empty-title">{allHidden ? t('allHiddenTitle') : archiveEmpty ? t('emptyTitle') : t('emptyFilteredTitle')}</h3>
                <p className="mp-empty-body">{allHidden ? t('allHiddenBody').replace('{n}', String(stats.hiddenPrompts || 0)) : archiveEmpty ? t('emptyBody') : t('emptyFilteredBody')}</p>
                {allHidden ? (
                  <button type="button" className="mp-btn mp-btn-primary" onClick={() => setHiddenOpen(true)}>
                    {t('openHiddenManager')}
                  </button>
                ) : !archiveEmpty ? (
                  <button type="button" className="mp-btn mp-btn-primary" onClick={clearFilters}>{t('clearFilters')}</button>
                ) : (
                  <button type="button" className="mp-btn mp-btn-primary" onClick={handleRefresh} disabled={refreshing}>
                    {refreshing ? t('refreshing') : t('refresh')}
                  </button>
                )}
              </div>
            ) : null}

            {hasItems ? (
              <div className={`mp-card-list mp-card-grid-history${loading ? ' is-refreshing' : ''}`}>
                {items.map(item => (
                  <PromptCard
                    key={item.id}
                    item={item}
                    t={t}
                    terms={data?.terms || []}
                    copied={copiedId === item.id}
                    copiedId={copiedId}
                    storageAvailable={data?.storageAvailable !== false}
                    onCopy={handleCopy}
                    onFavorite={handleSaveToLibrary}
                    onShowSaved={() => setView('library')}
                    onHide={handleHidePrompt}
                    onOpen={handleOpen}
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
          </main>
        </div>
          </>
        ) : view === 'system' ? (
          <SystemPrompts t={t} onCountChange={setSystemCount} />
        ) : (
          <LibraryApp
            t={t}
            view={view}
            onNavigate={setView}
            onOpenSession={openSession}
            onCountChange={setLibraryCount}
            onPackCountChange={setPackCount}
          />
        )}

        <footer className="mp-footer">
          {view === 'archive'
            ? t('archiveFooter')
            : view === 'packs'
              ? t('packsFooter')
              : view === 'system'
                ? t('systemFooter')
                : t('libraryFooter')}
        </footer>
          </div>
        </div>
      </div>

      {toast ? (
        <div className={`mp-toast mp-toast-${toast.tone}`} role={toast.tone === 'error' ? 'alert' : 'status'} aria-live="polite">
          {toast.tone === 'success' ? <CheckIcon size={17} /> : <AlertIcon size={17} />}
          <span>{toast.message}</span>
          {toast.action ? (
            <button
              type="button"
              className="mp-toast-action"
              onClick={() => {
                const action = toast.action
                clearTimeout(toastTimer.current)
                setToast(null)
                action.onClick()
              }}
            >
              {toast.action.label}
            </button>
          ) : null}
        </div>
      ) : null}

      <HiddenManager
        t={t}
        open={hiddenOpen}
        onClose={() => setHiddenOpen(false)}
        reloadKey={reloadKey}
        storageAvailable={data?.storageAvailable !== false}
        onUnhidePrompt={handleUnhidePrompt}
        onUnhideSession={handleUnhideSession}
      />
    </div>
  )
}
