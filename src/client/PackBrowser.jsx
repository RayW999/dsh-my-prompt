import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  InboxIcon,
  LibraryIcon,
  RefreshIcon,
  SearchIcon,
  SparkIcon,
  XIcon,
} from './Icons.jsx'
import { HighlightedText } from './PromptCard.jsx'
import { apiGetPack, apiGetPacks, apiLibraryFromPack } from './api.js'
import { copyText } from './utils.js'

function PackSource({ source, t }) {
  if (!source) return null
  return (
    <div className="mp-pack-source">
      <span>{t('packSourceLabel')}:</span>
      <a href={source.url || source.upstream} target="_blank" rel="noreferrer">{source.repository}</a>
      <span>· {source.license}</span>
      {source.upstream ? (
        <>
          <span>·</span>
          <a href={source.upstream} target="_blank" rel="noreferrer">{t('packSourceUpstream')}</a>
        </>
      ) : null}
    </div>
  )
}

function PackItemCard({
  item,
  t,
  terms,
  copied,
  importing,
  onCopy,
  onImport,
  onTagClick,
  onCategoryClick,
}) {
  const [expanded, setExpanded] = useState(false)
  const text = typeof item.text === 'string' ? item.text : ''
  const isLong = text.length > 360 || text.split('\n').length > 6

  return (
    <article className="mp-card mp-pack-item">
      <div className="mp-library-top">
        <div className="mp-library-badges">
          {item.category ? (
            <button
              type="button"
              className="mp-library-badge mp-library-category"
              title={t('libraryFilterCategory').replace('{category}', item.category)}
              onClick={() => onCategoryClick(item.category)}
            >
              {item.category}
            </button>
          ) : null}
        </div>
      </div>

      <h3 className="mp-library-title">{item.title}</h3>

      <div className={`mp-prompt-text ${expanded ? 'is-expanded' : isLong ? 'is-collapsed' : ''}`}>
        {text !== '' ? <HighlightedText text={text} terms={terms} /> : <span className="mp-muted">{t('noText')}</span>}
      </div>

      {isLong ? (
        <button type="button" className="mp-expand" onClick={() => setExpanded(value => !value)} aria-expanded={expanded}>
          {expanded ? t('collapse') : t('expand')}
        </button>
      ) : null}

      {Array.isArray(item.tags) && item.tags.length > 0 ? (
        <div className="mp-card-tags">
          {item.tags.map(tag => (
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

      {item.note ? (
        <div className="mp-note">
          <LibraryIcon size={15} />
          <div>
            <div className="mp-note-label">{t('noteLabel')}</div>
            <div className="mp-note-text">{item.note}</div>
          </div>
        </div>
      ) : null}

      <div className="mp-card-actions">
        <button
          type="button"
          className={`mp-btn mp-btn-primary${copied ? ' is-copied' : ''}`}
          onClick={() => onCopy(item)}
          disabled={text === ''}
          title={text !== '' ? t('copy') : t('noTextToCopy')}
        >
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
          <span>{copied ? t('copied') : t('copy')}</span>
        </button>
        <button
          type="button"
          className="mp-btn"
          disabled={importing !== null}
          title={t('packImportOne')}
          onClick={() => onImport(item)}
        >
          <DownloadIcon size={16} />
          <span>{importing === item.id ? t('packImporting') : t('packImportOne')}</span>
        </button>
      </div>
    </article>
  )
}

function importSummary(t, result) {
  const parts = []
  if (result.created > 0) parts.push(t('packImportedCreated').replace('{n}', String(result.created)))
  if (result.updated > 0) parts.push(t('packImportedUpdated').replace('{n}', String(result.updated)))
  if (result.edited > 0) parts.push(t('packImportedEdited').replace('{n}', String(result.edited)))
  if (result.skipped > 0 && result.edited === 0) parts.push(t('packImportedSkipped').replace('{n}', String(result.skipped)))
  return parts.length > 0 ? parts.join(' · ') : t('packImportedNothing')
}

export function PackBrowser({ t, showToast, onLibraryChanged, onCountChange }) {
  const [packs, setPacks] = useState([])
  const [listLoading, setListLoading] = useState(true)
  const [listError, setListError] = useState('')
  const [listReloadKey, setListReloadKey] = useState(0)
  const [selectedId, setSelectedId] = useState(null)
  const [detail, setDetail] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [detailLoadingMore, setDetailLoadingMore] = useState(false)
  const [detailError, setDetailError] = useState('')
  const [detailReloadKey, setDetailReloadKey] = useState(0)
  const [queryInput, setQueryInput] = useState('')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [importingKey, setImportingKey] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const copiedTimer = useRef(null)
  const requestSeq = useRef(0)

  useEffect(() => {
    let active = true
    setListLoading(true)
    setListError('')
    apiGetPacks()
      .then(result => {
        if (!active) return
        const nextPacks = result.packs || []
        setPacks(nextPacks)
        onCountChange?.(nextPacks.length)
      })
      .catch(loadError => {
        if (active) setListError(loadError?.message || t('packErrorTitle'))
      })
      .finally(() => {
        if (active) setListLoading(false)
      })
    return () => { active = false }
  }, [listReloadKey, t, onCountChange])

  useEffect(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 250)
    return () => clearTimeout(timer)
  }, [queryInput])

  useEffect(() => {
    if (selectedId === null) {
      setDetail(null)
      setDetailError('')
      setDetailLoading(false)
      setDetailLoadingMore(false)
      return undefined
    }
    let active = true
    const seq = ++requestSeq.current
    setDetailLoading(true)
    setDetailLoadingMore(false)
    setDetailError('')
    apiGetPack(selectedId, { q: query, category })
      .then(result => {
        if (active && seq === requestSeq.current) setDetail(result)
      })
      .catch(loadError => {
        if (active && seq === requestSeq.current) setDetailError(loadError?.message || t('packErrorTitle'))
      })
      .finally(() => {
        if (active && seq === requestSeq.current) setDetailLoading(false)
      })
    return () => { active = false }
  }, [selectedId, query, category, detailReloadKey, t])

  const terms = useMemo(() => query.trim() === '' ? [] : query.trim().split(/\s+/), [query])

  function openPack(packId) {
    setSelectedId(packId)
    setDetail(null)
    setDetailError('')
    setDetailLoadingMore(false)
    setQueryInput('')
    setQuery('')
    setCategory('')
  }

  function closePack() {
    setSelectedId(null)
    setDetail(null)
    setDetailError('')
    setDetailLoadingMore(false)
    setQueryInput('')
    setQuery('')
    setCategory('')
  }

  async function handleCopy(item) {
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
  }

  async function handleImport(itemIds, key) {
    if (selectedId === null || importingKey !== null) return
    setImportingKey(key)
    try {
      const result = await apiLibraryFromPack(selectedId, itemIds)
      showToast(importSummary(t, result), 'success')
      onLibraryChanged?.()
    } catch (importError) {
      showToast(importError?.message || t('packImportFailed'), 'error')
    } finally {
      setImportingKey(null)
    }
  }

  async function loadMoreDetail() {
    if (!detail || detailLoadingMore || !detail.hasMore || selectedId === null) return
    const seq = requestSeq.current
    setDetailLoadingMore(true)
    try {
      const next = await apiGetPack(selectedId, { q: query, category, page: detail.page + 1 })
      if (seq !== requestSeq.current) return
      setDetail(current => (
        current && current.page === detail.page
          ? { ...next, items: [...current.items, ...next.items] }
          : current
      ))
    } catch (loadError) {
      if (seq === requestSeq.current) showToast(loadError?.message || t('packErrorTitle'), 'error')
    } finally {
      if (seq === requestSeq.current) setDetailLoadingMore(false)
    }
  }

  if (selectedId === null) {
    return (
      <div className="mp-pack-browser">
        <div className="mp-main-head">
          <div className="mp-main-heading">
            <div className="mp-kicker">{t('libraryTabPacks')}</div>
            <h2 className="mp-main-title">{t('packsListTitle')}</h2>
          </div>
          <div className="mp-result-meta">
            {packs.length > 0 ? <span>{t('packCount').replace('{n}', String(packs.length))}</span> : null}
            <button type="button" className="mp-btn mp-btn-ghost" onClick={() => setListReloadKey(key => key + 1)} title={t('refresh')}>
              <RefreshIcon size={16} className={listLoading ? 'mp-spin' : ''} />
              <span>{t('refresh')}</span>
            </button>
          </div>
        </div>

        {listLoading && packs.length === 0 ? <div className="mp-muted mp-library-loading">{t('loading')}</div> : null}
        {listError !== '' ? (
          <div className="mp-banner mp-banner-error" role="alert">
            <AlertIcon size={18} />
            <div>
              <strong>{t('packErrorTitle')}</strong>
              <p>{listError}</p>
            </div>
            <button type="button" className="mp-btn" onClick={() => setListReloadKey(key => key + 1)}>{t('retry')}</button>
          </div>
        ) : null}
        {!listLoading && listError === '' && packs.length === 0 ? (
          <div className="mp-empty">
            <div className="mp-empty-icon"><InboxIcon size={26} /></div>
            <h3 className="mp-empty-title">{t('packEmptyTitle')}</h3>
            <p className="mp-empty-body">{t('packEmptyBody')}</p>
          </div>
        ) : null}

        {packs.length > 0 ? (
          <div className="mp-pack-grid">
            {packs.map(pack => (
              <article className="mp-pack-card" key={pack.id}>
                <div className="mp-pack-card-head">
                  <div className="mp-pack-icon" aria-hidden="true"><SparkIcon size={21} /></div>
                  <div className="mp-pack-card-main">
                    <div className="mp-kicker">
                      {pack.category} · {t('packItemCount').replace('{n}', String(pack.itemCount))} · {t('packVersion').replace('{version}', pack.version)}
                    </div>
                    <h3 className="mp-pack-title">{pack.name}</h3>
                    <p className="mp-pack-desc">{pack.description}</p>
                  </div>
                </div>
                {pack.tags.length > 0 ? (
                  <div className="mp-card-tags">
                    {pack.tags.map(tag => <span className="mp-tag" key={tag}>{tag}</span>)}
                  </div>
                ) : null}
                <PackSource source={pack.source} t={t} />
                <div className="mp-card-actions">
                  <button type="button" className="mp-btn mp-btn-primary" onClick={() => openPack(pack.id)}>
                    <LibraryIcon size={16} />
                    <span>{t('packOpen')}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    )
  }

  const categories = detail?.categories || []
  const categoryOptions = category && !categories.some(option => option.name === category)
    ? [{ name: category, count: 0 }, ...categories]
    : categories
  const hasFilters = query !== '' || category !== ''
  const filteredIds = detail ? (detail.matchedItemIds || detail.items.map(item => item.id)) : []

  return (
    <div className="mp-pack-browser">
      <div className="mp-main-head">
        <div className="mp-main-heading">
          <button type="button" className="mp-link-btn mp-pack-back" onClick={closePack}>
            ← {t('packBack')}
          </button>
          {detail ? (
            <>
              <div className="mp-kicker">
                {detail.category} · {t('packVersion').replace('{version}', detail.version)}
              </div>
              <h2 className="mp-main-title">{detail.name}</h2>
            </>
          ) : <div className="mp-kicker">{t('libraryTabPacks')}</div>}
        </div>
        {detail ? (
          <div className="mp-result-meta">
            <button
              type="button"
              className="mp-btn mp-btn-primary"
              disabled={importingKey !== null || detail.total === 0}
              onClick={() => void handleImport(hasFilters ? filteredIds : undefined, 'all')}
            >
              <DownloadIcon size={16} />
              <span>{importingKey === 'all' ? t('packImporting') : hasFilters ? t('packImportFiltered') : t('packImportAll')}</span>
            </button>
          </div>
        ) : null}
      </div>

      {detail ? (
        <>
          <p className="mp-pack-desc mp-pack-detail-desc">{detail.description}</p>
          {detail.tags.length > 0 ? (
            <div className="mp-card-tags mp-pack-detail-tags">
              {detail.tags.map(tag => <span className="mp-tag" key={tag}>{tag}</span>)}
            </div>
          ) : null}
          <PackSource source={detail.source} t={t} />
        </>
      ) : null}

      {detailLoading && detail === null ? <div className="mp-muted mp-library-loading">{t('loading')}</div> : null}
      {detailError !== '' ? (
        <div className="mp-banner mp-banner-error" role="alert">
          <AlertIcon size={18} />
          <div>
            <strong>{t('packErrorTitle')}</strong>
            <p>{detailError}</p>
          </div>
          <button type="button" className="mp-btn" onClick={() => setDetailReloadKey(key => key + 1)}>{t('retry')}</button>
        </div>
      ) : null}

      {detail ? (
        <>
          <section className="mp-toolbar" aria-label={t('packSearchAria')}>
            <div className="mp-search-row">
              <div className="mp-search-wrap">
                <SearchIcon size={18} className="mp-search-icon" />
                <input
                  className="mp-search-input"
                  type="search"
                  value={queryInput}
                  onChange={event => setQueryInput(event.target.value)}
                  placeholder={t('packSearchPlaceholder')}
                  aria-label={t('packSearchAria')}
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
            </div>
            <div className="mp-filter-row">
              <select
                className="mp-select mp-select-wide"
                value={category}
                onChange={event => setCategory(event.target.value)}
                aria-label={t('libraryCategory')}
              >
                <option value="">{t('packAllCategories')}</option>
                {categoryOptions.map(option => (
                  <option key={option.name} value={option.name}>{option.name} ({option.count})</option>
                ))}
              </select>
              <span className="mp-pack-count">
                {hasFilters ? t('matchedCount').replace('{n}', String(detail.total)) : t('packItemCount').replace('{n}', String(detail.total))}
              </span>
              {hasFilters ? (
                <button
                  type="button"
                  className="mp-link-btn"
                  onClick={() => { setQueryInput(''); setQuery(''); setCategory('') }}
                >
                  {t('clearFilters')}
                </button>
              ) : null}
            </div>
          </section>

          {detailLoading ? <div className="mp-muted mp-library-loading">{t('loading')}</div> : null}

          {detail.total === 0 ? (
            <div className="mp-empty">
              <div className="mp-empty-icon"><InboxIcon size={26} /></div>
              <h3 className="mp-empty-title">{t('packNoMatchesTitle')}</h3>
              <p className="mp-empty-body">{t('packNoMatchesBody')}</p>
              {hasFilters ? (
                <button
                  type="button"
                  className="mp-btn mp-btn-primary"
                  onClick={() => { setQueryInput(''); setQuery(''); setCategory('') }}
                >
                  {t('clearFilters')}
                </button>
              ) : null}
            </div>
          ) : (
            <div className={`mp-card-list mp-card-grid-pack${detailLoading ? ' is-refreshing' : ''}`}>
              {detail.items.map(item => (
                <PackItemCard
                  key={item.id}
                  item={item}
                  t={t}
                  terms={terms}
                  copied={copiedId === item.id}
                  importing={importingKey}
                  onCopy={handleCopy}
                  onImport={entry => void handleImport([entry.id], entry.id)}
                  onTagClick={nextTag => { setQueryInput(nextTag); setQuery(nextTag); setCategory('') }}
                  onCategoryClick={nextCategory => setCategory(current => current === nextCategory ? '' : nextCategory)}
                />
              ))}
            </div>
          )}
          {detail.hasMore ? (
            <div className="mp-pack-more">
              <button
                type="button"
                className="mp-btn"
                disabled={detailLoadingMore}
                onClick={() => void loadMoreDetail()}
              >
                {detailLoadingMore ? t('loadingMore') : t('loadMore')}
              </button>
              <span className="mp-muted">{t('packShownCount').replace('{shown}', String(detail.items.length)).replace('{total}', String(detail.total))}</span>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}
