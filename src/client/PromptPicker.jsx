import React, { useEffect, useRef, useState } from 'react'
import {
  AlertIcon,
  LibraryIcon,
  RefreshIcon,
  SearchIcon,
  SparkIcon,
  StarIcon,
  XIcon,
} from './Icons.jsx'
import { apiGetLibrary, apiGetPack, apiGetPacks, apiSearchPacks } from './api.js'
import { CSS } from './styles.js'

const PAGE_SIZE = 60
const CURATED_PAGE_SIZE = 30
const CURATED_SEARCH_VERSION = 2

function excerpt(text, max = 180) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean
}

function promptKey(item) {
  return `${item.packId ?? 'saved'}:${item.id}`
}

function sceneShortName(name) {
  return String(name ?? '').split(' · ')[0]
}

const SEARCH_SUGGESTION_KEYS = [
  'pickerSuggestWrite',
  'pickerSuggestDesign',
  'pickerSuggestPlan',
  'pickerSuggestBrainstorm',
  'pickerSuggestAnalyze',
  'pickerSuggestCode',
]

function CuratedPromptCard({ item, t, expanded, showSource, onToggle, onInsert }) {
  const text = typeof item.text === 'string' ? item.text : ''
  const isLong = text.length > 280 || text.split('\n').length > 5
  const tags = Array.isArray(item.tags) ? item.tags : []
  return (
    <article className="mp-pick-item mp-pick-item-curated">
      <div className="mp-pick-item-head">
        <h3 className="mp-pick-item-title">{item.title || t('pickerUntitled')}</h3>
      </div>
      {showSource && item.packName ? (
        <div className="mp-pick-item-source">{t('packFromBadge')} · {item.packName}</div>
      ) : null}
      {expanded
        ? <pre className="mp-pick-item-full">{text}</pre>
        : <p className="mp-pick-item-excerpt is-curated">{excerpt(text, 250)}</p>}
      {(item.category || tags.length > 0) ? (
        <div className="mp-pick-item-tags">
          {item.category ? <span className="mp-tag">{item.category}</span> : null}
          {tags.slice(0, 4).map(name => <span className="mp-tag" key={name}>{name}</span>)}
        </div>
      ) : null}
      {item.note ? <div className="mp-pick-item-note">{t('pickerNote')}: {excerpt(item.note, 140)}</div> : null}
      <div className="mp-pick-item-actions">
        {isLong ? (
          <button
            type="button"
            className="mp-link-btn mp-pick-preview-toggle"
            onClick={onToggle}
            aria-expanded={expanded}
          >
            {expanded ? t('collapse') : t('expand')}
          </button>
        ) : null}
        <button type="button" className="mp-btn" onClick={() => onInsert(item, true)}>
          {t('pickerAppend')}
        </button>
        <button type="button" className="mp-btn mp-btn-primary" onClick={() => onInsert(item, false)}>
          {t('pickerReplace')}
        </button>
      </div>
    </article>
  )
}

/**
 * Composer menu for inserting a saved prompt or a curated scenario prompt.
 * It is a popover, not a modal: it opens above the input, can be dismissed by
 * clicking outside or Escape, and lets the user replace or append to the draft.
 */
export function PromptPicker({ useInput, inputActions, useDocumentPortal, t: translate }) {
  const t = typeof translate === 'function' ? translate : key => key
  const rawDraft = typeof useInput === 'function' ? useInput(input => input.draft) : ''
  const draft = typeof rawDraft === 'string' ? rawDraft : ''
  const DocumentPortal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null
  const buttonRef = useRef(null)
  const popoverRef = useRef(null)
  const scrollRef = useRef(null)
  const savedSeq = useRef(0)
  const searchSeq = useRef(0)
  const packSeq = useRef(0)

  const [open, setOpen] = useState(false)
  const [branch, setBranch] = useState('curated')
  const [anchor, setAnchor] = useState(null)
  const [expandedKeys, setExpandedKeys] = useState(() => new Set())

  // Saved prompts branch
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

  // Curated branch
  const [packs, setPacks] = useState([])
  const [packsLoading, setPacksLoading] = useState(false)
  const [packsError, setPacksError] = useState('')
  const [packsReloadKey, setPacksReloadKey] = useState(0)
  const [hostOutdated, setHostOutdated] = useState(false)
  const [activePackId, setActivePackId] = useState(null)
  const [packDetail, setPackDetail] = useState(null)
  const [packCategory, setPackCategory] = useState('')
  const [packLoading, setPackLoading] = useState(false)
  const [packLoadingMore, setPackLoadingMore] = useState(false)
  const [packError, setPackError] = useState('')
  const [packReloadKey, setPackReloadKey] = useState(0)
  const [curatedQueryInput, setCuratedQueryInput] = useState('')
  const [curatedQuery, setCuratedQuery] = useState('')
  const [searchItems, setSearchItems] = useState([])
  const [searchScenes, setSearchScenes] = useState([])
  const [searchTotal, setSearchTotal] = useState(0)
  const [searchPage, setSearchPage] = useState(1)
  const [searchHasMore, setSearchHasMore] = useState(false)
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchLoadingMore, setSearchLoadingMore] = useState(false)
  const [searchError, setSearchError] = useState('')
  const [searchReloadKey, setSearchReloadKey] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => setQuery(queryInput.trim()), 220)
    return () => clearTimeout(timer)
  }, [queryInput])

  useEffect(() => {
    const timer = setTimeout(() => setCuratedQuery(curatedQueryInput.trim()), 220)
    return () => clearTimeout(timer)
  }, [curatedQueryInput])

  useEffect(() => {
    if (!open || branch !== 'saved') return undefined
    let active = true
    const controller = new AbortController()
    const seq = ++savedSeq.current
    setLoading(true)
    setError('')
    setLoadingMore(false)
    apiGetLibrary({ q: query, category, tag, scope, sort }, 1, PAGE_SIZE, controller.signal)
      .then(result => {
        if (!active || seq !== savedSeq.current) return
        setItems(result.items || [])
        setTotal(result.total || 0)
        setHasMore(result.hasMore === true)
        setPage(result.page || 1)
        setCategories(result.categories || [])
        setTagCounts(result.tagCounts || [])
      })
      .catch(failure => {
        if (!active || controller.signal.aborted || seq !== savedSeq.current) return
        setError(failure?.message || t('pickerError'))
      })
      .finally(() => {
        if (active && seq === savedSeq.current) setLoading(false)
      })
    return () => {
      active = false
      controller.abort()
    }
  }, [open, branch, query, category, tag, scope, sort, reloadKey, t])

  useEffect(() => {
    if (!open || branch !== 'curated') return undefined
    let active = true
    setPacksLoading(true)
    setPacksError('')
    apiGetPacks()
      .then(result => {
        if (!active) return
        setPacks(result.packs || [])
        setHostOutdated(result.searchVersion !== CURATED_SEARCH_VERSION)
      })
      .catch(failure => {
        if (active) setPacksError(failure?.message || t('pickerCuratedError'))
      })
      .finally(() => {
        if (active) setPacksLoading(false)
      })
    return () => { active = false }
  }, [open, branch, packsReloadKey, t])

  useEffect(() => {
    if (!open || branch !== 'curated' || curatedQuery === '' || hostOutdated) {
      setSearchItems([])
      setSearchScenes([])
      setSearchTotal(0)
      setSearchPage(1)
      setSearchHasMore(false)
      setSearchLoading(false)
      setSearchLoadingMore(false)
      setSearchError('')
      return undefined
    }
    let active = true
    const controller = new AbortController()
    const seq = ++searchSeq.current
    setSearchLoading(true)
    setSearchError('')
    setSearchLoadingMore(false)
    apiSearchPacks(curatedQuery, 1, CURATED_PAGE_SIZE, controller.signal)
      .then(result => {
        if (!active || seq !== searchSeq.current) return
        setSearchItems(result.items || [])
        setSearchScenes(result.scenes || [])
        setSearchTotal(result.total || 0)
        setSearchPage(result.page || 1)
        setSearchHasMore(result.hasMore === true)
      })
      .catch(failure => {
        if (!active || controller.signal.aborted || seq !== searchSeq.current) return
        if (failure?.status === 404 && failure?.code === 'not_found') {
          setHostOutdated(true)
          setSearchError('')
          return
        }
        setSearchError(failure?.message || t('pickerCuratedError'))
      })
      .finally(() => {
        if (active && seq === searchSeq.current) setSearchLoading(false)
      })
    return () => {
      active = false
      controller.abort()
    }
  }, [open, branch, curatedQuery, searchReloadKey, hostOutdated, t])

  useEffect(() => {
    if (!open || branch !== 'curated' || activePackId === null || curatedQuery !== '') return undefined
    let active = true
    const seq = ++packSeq.current
    setPackLoading(true)
    setPackLoadingMore(false)
    setPackError('')
    apiGetPack(activePackId, { category: packCategory, page: 1, pageSize: CURATED_PAGE_SIZE })
      .then(result => {
        if (active && seq === packSeq.current) setPackDetail(result)
      })
      .catch(failure => {
        if (active && seq === packSeq.current) setPackError(failure?.message || t('pickerCuratedError'))
      })
      .finally(() => {
        if (active && seq === packSeq.current) setPackLoading(false)
      })
    return () => { active = false }
  }, [open, branch, activePackId, packCategory, curatedQuery, packReloadKey, t])

  useEffect(() => {
    if (!open) return undefined
    function place(event) {
      // Scrolling inside the popover must not recompute (or animate) its anchor.
      if (event?.type === 'scroll' && event.target?.nodeType && popoverRef.current?.contains(event.target)) return
      const rect = buttonRef.current?.getBoundingClientRect()
      if (!rect) return
      const width = popoverRef.current?.offsetWidth || Math.min(640, Math.max(0, window.innerWidth - 24))
      // Prefer aligning to the trigger, but never let the popover hang off
      // either side of a narrow viewport.
      const right = Math.min(Math.max(12, window.innerWidth - rect.right), Math.max(12, window.innerWidth - width - 12))
      // A stable height keeps branch switches from resizing or moving the
      // popover underneath the pointer. Content scrolls inside .mp-pick-scroll.
      const height = Math.max(220, Math.min(640, rect.top - 24, window.innerHeight - 32))
      setAnchor(current => (
        current && current.right === right && current.bottom === Math.max(12, window.innerHeight - rect.top + 8) && current.height === height
          ? current
          : { right, bottom: Math.max(12, window.innerHeight - rect.top + 8), height }
      ))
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
    if (!open) return
    scrollRef.current?.scrollTo({ top: 0 })
  }, [open, branch, activePackId, curatedQuery, query, category, tag, scope, sort])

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

  function resetCuratedView() {
    setExpandedKeys(new Set())
    setHostOutdated(false)
    setActivePackId(null)
    setPackDetail(null)
    setPackCategory('')
    setPackError('')
    setPackLoadingMore(false)
    setCuratedQueryInput('')
    setCuratedQuery('')
    setSearchItems([])
    setSearchScenes([])
    setSearchTotal(0)
    setSearchPage(1)
    setSearchHasMore(false)
    setSearchError('')
    setSearchLoadingMore(false)
  }

  function toggle() {
    if (open) {
      setOpen(false)
      return
    }
    setBranch('curated')
    setExpandedKeys(new Set())
    setPacksError('')
    resetCuratedView()
    setQueryInput('')
    setQuery('')
    setCategory('')
    setTag('')
    setScope('all')
    setSort('newest')
    setError('')
    setItems([])
    setTotal(0)
    setHasMore(false)
    setPage(1)
    setOpen(true)
  }

  function switchBranch(next) {
    if (next === branch) return
    setBranch(next)
    setExpandedKeys(new Set())
    setError('')
    setQueryInput('')
    setQuery('')
    setCategory('')
    setTag('')
    setScope('all')
    setSort('newest')
    resetCuratedView()
  }

  function openPack(packId) {
    setExpandedKeys(new Set())
    setActivePackId(packId)
    setPackDetail(null)
    setPackCategory('')
    setPackError('')
    setPackLoadingMore(false)
  }

  function backToScenes() {
    setExpandedKeys(new Set())
    setActivePackId(null)
    setPackDetail(null)
    setPackCategory('')
    setPackError('')
    setPackLoadingMore(false)
  }

  function openRelatedScene(packId) {
    setExpandedKeys(new Set())
    setCuratedQueryInput('')
    setCuratedQuery('')
    setSearchItems([])
    setSearchScenes([])
    setSearchTotal(0)
    setSearchPage(1)
    setSearchHasMore(false)
    setSearchError('')
    setSearchLoadingMore(false)
    setActivePackId(packId)
    setPackDetail(null)
    setPackCategory('')
    setPackError('')
    setPackLoadingMore(false)
  }

  function applyCuratedSuggestion(value) {
    setCuratedQueryInput(value)
    setCuratedQuery(value)
  }

  function toggleExpanded(key) {
    setExpandedKeys(current => {
      const next = new Set(current)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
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

  async function loadMoreSaved() {
    if (loadingMore || !hasMore) return
    const seq = savedSeq.current
    setLoadingMore(true)
    try {
      const result = await apiGetLibrary({ q: query, category, tag, scope, sort }, page + 1, PAGE_SIZE)
      if (seq !== savedSeq.current) return
      setItems(current => [...current, ...(result.items || [])])
      setTotal(result.total || 0)
      setHasMore(result.hasMore === true)
      setPage(result.page || page + 1)
      setCategories(result.categories || [])
      setTagCounts(result.tagCounts || [])
    } catch (failure) {
      if (seq === savedSeq.current) setError(failure?.message || t('pickerError'))
    } finally {
      setLoadingMore(false)
    }
  }

  async function loadMoreSearch() {
    if (searchLoadingMore || !searchHasMore) return
    const seq = searchSeq.current
    setSearchLoadingMore(true)
    try {
      const result = await apiSearchPacks(curatedQuery, searchPage + 1, CURATED_PAGE_SIZE)
      if (seq !== searchSeq.current) return
      setSearchItems(current => [...current, ...(result.items || [])])
      setSearchTotal(result.total || 0)
      setSearchPage(result.page || searchPage + 1)
      setSearchHasMore(result.hasMore === true)
    } catch (failure) {
      if (seq === searchSeq.current) setSearchError(failure?.message || t('pickerCuratedError'))
    } finally {
      setSearchLoadingMore(false)
    }
  }

  async function loadMorePack() {
    if (!activePackId || packLoadingMore || !packDetail?.hasMore) return
    const seq = packSeq.current
    const currentDetail = packDetail
    setPackLoadingMore(true)
    try {
      const next = await apiGetPack(activePackId, {
        category: packCategory,
        page: currentDetail.page + 1,
        pageSize: CURATED_PAGE_SIZE,
      })
      if (seq !== packSeq.current) return
      setPackDetail(current => (
        current && current.page === currentDetail.page
          ? { ...next, items: [...current.items, ...(next.items || [])] }
          : current
      ))
    } catch (failure) {
      if (seq === packSeq.current) setPackError(failure?.message || t('pickerCuratedError'))
    } finally {
      setPackLoadingMore(false)
    }
  }

  const placeholder = scope === 'text'
    ? t('searchScopeTextPlaceholder')
    : scope === 'note'
      ? t('searchScopeNotePlaceholder')
      : scope === 'tags'
        ? t('searchScopeTagsPlaceholder')
        : t('pickerSearch')

  const scenePacks = packs.filter(pack => pack.order < 100)
  const morePacks = packs.filter(pack => pack.order >= 100)
  const activePackSummary = packs.find(pack => pack.id === activePackId) || null
  const curatedSearchActive = curatedQuery !== ''
  const packCategoryOptions = packDetail?.categories || []
  const packTotal = packDetail?.total || 0

  function renderCuratedItems(list, showSource, footer) {
    return (
      <>
        {list.map(item => {
          const key = promptKey(item)
          return (
            <CuratedPromptCard
              key={key}
              item={item}
              t={t}
              expanded={expandedKeys.has(key)}
              showSource={showSource}
              onToggle={() => toggleExpanded(key)}
              onInsert={insert}
            />
          )
        })}
        {footer}
      </>
    )
  }

  function renderCuratedBranch() {
    if (hostOutdated) return null
    if (curatedSearchActive) {
      return (
        <>
          <div className="mp-pick-meta">
            <span>{t('pickerCount').replace('{n}', String(searchTotal))}</span>
            {searchItems.length > 0 ? (
              <span>{t('pickerShown').replace('{shown}', String(searchItems.length)).replace('{total}', String(searchTotal))}</span>
            ) : null}
            <button
              type="button"
              className="mp-link-btn mp-pick-refresh"
              onClick={() => setSearchReloadKey(key => key + 1)}
              title={t('refresh')}
            >
              <RefreshIcon size={14} className={searchLoading ? 'mp-spin' : ''} />
              <span>{t('refresh')}</span>
            </button>
          </div>

          {searchError !== '' ? (
            <div className="mp-pick-error" role="alert">
              <AlertIcon size={17} />
              <span>{searchError}</span>
              <button type="button" className="mp-btn" onClick={() => setSearchReloadKey(key => key + 1)}>{t('retry')}</button>
            </div>
          ) : null}

          {searchScenes.length > 0 ? (
            <div className="mp-pick-related" aria-label={t('pickerRelatedScenes')}>
              <span className="mp-pick-related-label">{t('pickerRelatedScenes')}</span>
              <div className="mp-pick-related-list">
                {searchScenes.map(scene => (
                  <button
                    type="button"
                    key={scene.id}
                    className="mp-pick-related-chip"
                    data-scene-id={scene.id}
                    onClick={() => openRelatedScene(scene.id)}
                  >
                    <span className="mp-pick-related-name">{sceneShortName(scene.name)}</span>
                    <span className="mp-pick-related-count">
                      {t('pickerSceneCount').replace('{n}', String(scene.itemCount))}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {searchLoading && searchItems.length === 0 && searchError === '' ? (
            <div className="mp-pick-state">{t('loading')}</div>
          ) : null}

          {!searchLoading && searchError === '' && searchItems.length === 0 ? (
            <div className="mp-pick-empty">
              <div className="mp-pick-empty-title">{t('pickerCuratedEmpty')}</div>
              <div className="mp-pick-empty-hint">{t('pickerCuratedEmptyHint')}</div>
              <div className="mp-pick-suggest">
                <span>{t('pickerSuggestPrefix')}</span>
                {SEARCH_SUGGESTION_KEYS.map(key => (
                  <button
                    type="button"
                    key={key}
                    className="mp-pick-suggest-chip"
                    onClick={() => applyCuratedSuggestion(t(key))}
                  >
                    {t(key)}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {searchItems.length > 0 ? (
            <div className="mp-pick-list">
              {renderCuratedItems(searchItems, true, null)}
            </div>
          ) : null}

          <div className="mp-pick-footer">
            <span className="mp-pick-hint">{t('pickerCuratedFooter')}</span>
            {searchHasMore ? (
              <button type="button" className="mp-btn" onClick={() => void loadMoreSearch()} disabled={searchLoadingMore}>
                {searchLoadingMore ? t('loadingMore') : t('loadMore')}
              </button>
            ) : null}
          </div>
        </>
      )
    }

    if (activePackId !== null) {
      return (
        <>
          <div className="mp-pick-detail-head">
            <button type="button" className="mp-link-btn mp-pick-back" onClick={backToScenes}>
              ← {t('pickerBackScenes')}
            </button>
            <div className="mp-pick-detail-title-row">
              <h3 className="mp-pick-detail-title">
                {packDetail?.name || activePackSummary?.name || t('loading')}
              </h3>
              {packDetail ? (
                <span className="mp-pick-detail-count">
                  {t('pickerCount').replace('{n}', String(packTotal))}
                </span>
              ) : null}
            </div>
            {activePackSummary?.description || packDetail?.description ? (
              <p className="mp-pick-detail-desc">{packDetail?.description || activePackSummary.description}</p>
            ) : null}
            {packDetail && packCategoryOptions.length > 0 ? (
              <div className="mp-pick-cats" aria-label={t('packAllCategories')}>
                <button
                  type="button"
                  className={`mp-pick-cat${packCategory === '' ? ' is-active' : ''}`}
                  onClick={() => setPackCategory('')}
                >
                  {t('packAllCategories')}
                </button>
                {packCategoryOptions.map(option => (
                  <button
                    type="button"
                    key={option.name}
                    className={`mp-pick-cat${packCategory === option.name ? ' is-active' : ''}`}
                    onClick={() => setPackCategory(current => current === option.name ? '' : option.name)}
                  >
                    {option.name} ({option.count})
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {packError !== '' ? (
            <div className="mp-pick-error" role="alert">
              <AlertIcon size={17} />
              <span>{packError}</span>
              <button type="button" className="mp-btn" onClick={() => setPackReloadKey(key => key + 1)}>{t('retry')}</button>
            </div>
          ) : null}

          {packLoading && packDetail === null && packError === '' ? (
            <div className="mp-pick-state">{t('loading')}</div>
          ) : null}

          {!packLoading && packError === '' && packDetail !== null && packDetail.total === 0 ? (
            <div className="mp-pick-empty">
              <div className="mp-pick-empty-title">{t('pickerCuratedEmpty')}</div>
              <div className="mp-pick-empty-hint">{t('pickerCuratedEmptyHint')}</div>
            </div>
          ) : null}

          {packDetail && packDetail.items.length > 0 ? (
            <div className={`mp-pick-list${packLoading ? ' is-refreshing' : ''}`}>
              {renderCuratedItems(packDetail.items, false, null)}
            </div>
          ) : null}

          <div className="mp-pick-footer">
            <span className="mp-pick-hint">{t('pickerCuratedFooter')}</span>
            {packDetail?.hasMore ? (
              <button type="button" className="mp-btn" onClick={() => void loadMorePack()} disabled={packLoadingMore}>
                {packLoadingMore ? t('loadingMore') : t('loadMore')}
              </button>
            ) : null}
          </div>
        </>
      )
    }

    return (
      <>
        {packsError !== '' ? (
          <div className="mp-pick-error" role="alert">
            <AlertIcon size={17} />
            <span>{packsError}</span>
            <button type="button" className="mp-btn" onClick={() => setPacksReloadKey(key => key + 1)}>{t('retry')}</button>
          </div>
        ) : null}

        {packsLoading && packs.length === 0 && packsError === '' ? (
          <div className="mp-pick-state">{t('loading')}</div>
        ) : null}

        {!packsLoading && packsError === '' && packs.length === 0 ? (
          <div className="mp-pick-empty">
            <div className="mp-pick-empty-title">{t('pickerCuratedEmpty')}</div>
            <div className="mp-pick-empty-hint">{t('pickerCuratedEmptyHint')}</div>
          </div>
        ) : null}

        {packs.length > 0 ? (
          <>
            <div className="mp-pick-section-head">
              <span className="mp-pick-section-title">{t('pickerScenesTitle')}</span>
              <span className="mp-pick-section-hint">{t('pickerScenesHint')}</span>
            </div>
            <div className="mp-pick-scenes">
              {scenePacks.map(pack => (
                <button
                  type="button"
                  key={pack.id}
                  className="mp-pick-scene"
                  data-pack-id={pack.id}
                  onClick={() => openPack(pack.id)}
                >
                  <span className="mp-pick-scene-top">
                    <span className="mp-pick-scene-name">{pack.name}</span>
                    <span className="mp-pick-scene-count">{t('pickerSceneCount').replace('{n}', String(pack.itemCount))}</span>
                  </span>
                  <span className="mp-pick-scene-desc">{pack.description}</span>
                </button>
              ))}
            </div>
            {morePacks.length > 0 ? (
              <div className="mp-pick-more">
                <div className="mp-pick-section-title">{t('pickerMoreCollections')}</div>
                {morePacks.map(pack => (
                  <button
                    type="button"
                    key={pack.id}
                    className="mp-pick-collection"
                    data-pack-id={pack.id}
                    onClick={() => openPack(pack.id)}
                  >
                    <span className="mp-pick-collection-name">{pack.name}</span>
                    <span className="mp-pick-collection-count">{t('pickerSceneCount').replace('{n}', String(pack.itemCount))} ›</span>
                  </button>
                ))}
              </div>
            ) : null}
          </>
        ) : null}

        <div className="mp-pick-footer">
          <span className="mp-pick-hint">{t('pickerCuratedFooter')}</span>
        </div>
      </>
    )
  }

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
            style={anchor ? { right: anchor.right, bottom: anchor.bottom, height: anchor.height } : undefined}
          >
            <header className="mp-pick-head">
              <div className="mp-pick-heading">
                <div className="mp-pick-icon" aria-hidden="true"><LibraryIcon size={18} /></div>
                <div>
                  <h2 className="mp-pick-title">{t('pickerTitle')}</h2>
                  <p className="mp-pick-sub">
                    {branch === 'curated' ? t('pickerCuratedSubtitle') : t('pickerSubtitle')}
                  </p>
                </div>
              </div>
              <button type="button" className="mp-opt-close" onClick={() => setOpen(false)} aria-label={t('close')} title={t('close')}>
                <XIcon size={17} />
              </button>
            </header>

            <div className="mp-pick-branches" role="tablist" aria-label={t('pickerBranchAria')}>
              <button
                type="button"
                role="tab"
                aria-selected={branch === 'curated'}
                className={`mp-pick-branch${branch === 'curated' ? ' is-active' : ''}`}
                data-branch="curated"
                onClick={() => switchBranch('curated')}
              >
                <SparkIcon size={15} />
                <span>{t('pickerBranchCurated')}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={branch === 'saved'}
                className={`mp-pick-branch${branch === 'saved' ? ' is-active' : ''}`}
                data-branch="saved"
                onClick={() => switchBranch('saved')}
              >
                <StarIcon size={15} />
                <span>{t('pickerBranchSaved')}</span>
              </button>
            </div>

            {branch === 'saved' ? (
              <>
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

                <div className="mp-pick-scroll" ref={scrollRef}>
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
                </div>

                <div className="mp-pick-footer">
                  <span className="mp-pick-hint">{t('pickerFooter')}</span>
                  {hasMore ? (
                    <button type="button" className="mp-btn" onClick={() => void loadMoreSaved()} disabled={loadingMore}>
                      {loadingMore ? t('loadingMore') : t('loadMore')}
                    </button>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <div className="mp-pick-search">
                  <SearchIcon size={17} className="mp-search-icon" />
                  <input
                    className="mp-pick-search-input"
                    type="search"
                    value={curatedQueryInput}
                    onChange={event => setCuratedQueryInput(event.target.value)}
                    placeholder={t('pickerCuratedSearch')}
                    aria-label={t('pickerCuratedSearch')}
                    autoComplete="off"
                    spellCheck="false"
                  />
                  {curatedQueryInput !== '' ? (
                    <button
                      type="button"
                      className="mp-search-clear"
                      onClick={() => { setCuratedQueryInput(''); setCuratedQuery('') }}
                      aria-label={t('clearSearch')}
                      title={t('clearSearch')}
                    >
                      <XIcon size={15} />
                    </button>
                  ) : null}
                </div>

                {hostOutdated ? (
                  <div className="mp-pick-outdated" role="alert">
                    <AlertIcon size={18} />
                    <div>
                      <strong>{t('pickerHostOutdatedTitle')}</strong>
                      <span>{t('pickerHostOutdatedHint')}</span>
                    </div>
                  </div>
                ) : null}

                <div className="mp-pick-scroll" ref={scrollRef}>
                  {renderCuratedBranch()}
                </div>
              </>
            )}
          </div>
        )
        return DocumentPortal ? React.createElement(DocumentPortal, null, popover) : popover
      })() : null}
    </>
  )
}
