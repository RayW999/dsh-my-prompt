import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertIcon,
  CheckIcon,
  ChevronDownIcon,
  EditIcon,
  FileTextIcon,
  FolderIcon,
  LayersIcon,
  PlusIcon,
  RefreshIcon,
  ShieldIcon,
  TrashIcon,
  XIcon,
} from './Icons.jsx'
import { apiDeleteInstruction, apiGetInstructions, apiSaveInstruction } from './api.js'

function findFile(data, key) {
  if (!data || typeof key !== 'string') return null
  for (const file of data.global?.files ?? []) {
    if (file.key === key) return file
  }
  for (const entry of data.selected?.chain ?? []) {
    for (const file of entry.files ?? []) {
      if (file.key === key) return file
    }
  }
  return null
}

function allFiles(data) {
  return [
    ...(data?.global?.files ?? []),
    ...((data?.selected?.chain ?? []).flatMap(entry => entry.files ?? [])),
  ]
}

function firstSelectableFile(data) {
  for (const item of data?.effectiveFiles ?? []) {
    const file = findFile(data, item.key)
    if (file?.editable) return file
  }
  return allFiles(data).find(file => file.exists && file.editable)
    ?? allFiles(data).find(file => file.editable)
    ?? allFiles(data)[0]
    ?? null
}

function bytesOf(text) {
  try {
    return new TextEncoder().encode(text).length
  } catch {
    return new Blob([text]).size
  }
}

function formatBytes(bytes) {
  const n = Number(bytes) || 0
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(n >= 10240 ? 0 : 1)} KB`
  return `${(n / (1024 * 1024)).toFixed(1)} MB`
}

function relativeCwd(cwd, root) {
  if (!cwd || !root) return ''
  if (cwd === root) return ''
  if (cwd.startsWith(root)) return cwd.slice(root.length).replace(/^[\\/]+/, '').replace(/\\/g, '/')
  return cwd
}

function fileReasonText(t, reason) {
  switch (reason) {
    case 'symlink': return t('systemEditorDisabledSymlink')
    case 'too_large': return t('systemEditorDisabledTooLarge')
    case 'not_file': return t('systemEditorDisabledNotFile')
    case 'binary': return t('systemEditorDisabledBinary')
    case 'read_error':
    case 'stat_error': return t('systemEditorDisabledReadError')
    default: return t('systemEditorReadonly')
  }
}

function BudgetBar({ label, used, limit, over, t }) {
  const percent = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0
  return (
    <div className={`mp-sys-budget${over ? ' is-over' : ''}`}>
      <div className="mp-sys-budget-head">
        <span>{label}</span>
        <span className="mp-sys-budget-value">{formatBytes(used)} / {formatBytes(limit)}</span>
      </div>
      <div className="mp-sys-budget-track" aria-hidden="true">
        <span style={{ width: `${percent}%` }} />
      </div>
      {over ? <div className="mp-sys-budget-warn">{t('systemBudgetOver')}</div> : null}
    </div>
  )
}

function MechanismCard({ t, data }) {
  const facts = [
    { key: 'systemMechanismInjection', label: t('systemMechanismInjectionLabel'), value: t('systemMechanismInjection') },
    { key: 'systemMechanismTiming', label: t('systemMechanismTimingLabel'), value: t('systemMechanismTiming') },
    { key: 'systemMechanismDedupe', label: t('systemMechanismDedupeLabel'), value: t('systemMechanismDedupe') },
    { key: 'systemMechanismBudget', label: t('systemMechanismBudgetLabel'), value: t('systemMechanismBudget') },
  ]
  return (
    <section className="mp-sys-mechanism" aria-labelledby="mp-sys-mechanism-title">
      <div className="mp-sys-mechanism-head">
        <div className="mp-sys-mechanism-title-wrap">
          <div className="mp-sys-mechanism-icon" aria-hidden="true"><LayersIcon size={20} /></div>
          <div>
            <h3 id="mp-sys-mechanism-title" className="mp-sys-section-title">{t('systemMechanismTitle')}</h3>
            <p className="mp-sys-section-sub">{t('systemMechanismSubtitle')}</p>
          </div>
        </div>
        <span className="mp-sys-rules-pill">{t('systemRulesSource')}</span>
      </div>
      <div className="mp-sys-layers">
        <article className="mp-sys-layer is-core">
          <div className="mp-sys-layer-top">
            <span className="mp-sys-layer-index">01</span>
            <span className="mp-sys-badge is-readonly">{t('systemLayerCoreBadge')}</span>
          </div>
          <h4>{t('systemLayerCore')}</h4>
          <p>{t('systemLayerCoreDesc')}</p>
        </article>
        <article className="mp-sys-layer is-global">
          <div className="mp-sys-layer-top">
            <span className="mp-sys-layer-index">02</span>
            <span className="mp-sys-badge is-editable">{t('systemLayerGlobalBadge')}</span>
          </div>
          <h4>{t('systemLayerGlobal')}</h4>
          <p>{t('systemLayerGlobalDesc')}</p>
          <div className="mp-sys-layer-paths">
            <code>{data?.homes?.dshHomeDisplay ?? '~/.dsh'}/AGENTS.md</code>
            <code>{data?.homes?.agentsHomeDisplay ?? '~/.agents'}/AGENTS.md</code>
          </div>
        </article>
        <article className="mp-sys-layer is-project">
          <div className="mp-sys-layer-top">
            <span className="mp-sys-layer-index">03</span>
            <span className="mp-sys-badge is-editable">{t('systemLayerProjectBadge')}</span>
          </div>
          <h4>{t('systemLayerProject')}</h4>
          <p>{t('systemLayerProjectDesc')}</p>
          <div className="mp-sys-layer-paths">
            <code>AGENTS.md</code>
            <code>CLAUDE.md</code>
            <code>AGENTS.local.md</code>
            <code>CLAUDE.local.md</code>
          </div>
        </article>
      </div>
      <div className="mp-sys-facts">
        {facts.map(fact => (
          <div className="mp-sys-fact" key={fact.key}>
            <span className="mp-sys-fact-label">{fact.label}</span>
            <span className="mp-sys-fact-value">{fact.value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function InstructionFileRow({ file, selected, onSelect, t }) {
  const status = !file.exists ? 'missing' : file.duplicate ? 'duplicate' : file.editable ? 'ready' : 'readonly'
  const meta = []
  if (!file.exists) meta.push(t('systemFileMissing'))
  else if (file.duplicate) meta.push(t('systemDuplicateBadge'))
  else if (file.effectiveOrder) meta.push(`${t('systemOrder')} #${file.effectiveOrder}`)
  else if (!file.editable) meta.push(t('systemFileReadonly'))
  if (file.exists) meta.push(formatBytes(file.bytes))
  return (
    <button
      type="button"
      className={`mp-sys-file is-${status}${selected ? ' is-selected' : ''}`}
      data-file-key={file.key}
      aria-pressed={selected}
      onClick={() => onSelect(file.key)}
      title={file.absolutePath || file.displayPath}
    >
      <span className="mp-sys-file-dot" aria-hidden="true" />
      <span className="mp-sys-file-copy">
        <span className="mp-sys-file-name">{file.scope === 'global' ? file.displayPath : file.fileName}</span>
        <span className="mp-sys-file-meta">
          {meta.join(' · ')}
          {file.duplicate && file.duplicateOf ? ` · = ${file.duplicateOf}` : ''}
        </span>
      </span>
      {file.exists ? null : <PlusIcon size={14} className="mp-sys-file-new" />}
    </button>
  )
}

function ConfirmDialog({ confirm, t, busy, onCancel, onConfirm, onAck, ack }) {
  if (!confirm) return null
  const isDelete = confirm.kind === 'delete'
  const isDiscard = confirm.kind === 'discard'
  const needsAck = !isDiscard
  const title = isDiscard
    ? t('systemConfirmDiscardTitle')
    : isDelete
      ? t('systemConfirmDeleteTitle')
      : confirm.created
        ? t('systemConfirmCreateTitle')
        : t('systemConfirmSaveTitle')
  const confirmLabel = isDiscard
    ? t('systemConfirmDiscardButton')
    : isDelete
      ? t('systemConfirmDeleteButton')
      : confirm.created
        ? t('systemConfirmCreateButton')
        : t('systemConfirmSaveButton')
  return (
    <div
      className="mp-modal-backdrop"
      onMouseDown={event => {
        if (!busy && event.target === event.currentTarget) onCancel()
      }}
    >
      <div className={`mp-modal mp-sys-confirm${isDelete ? ' is-danger' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="mp-modal-head">
          <div className="mp-modal-head-main">
            <div className="mp-modal-icon">{isDelete ? <TrashIcon size={21} /> : isDiscard ? <EditIcon size={21} /> : <ShieldIcon size={21} />}</div>
            <div>
              <h2 className="mp-modal-title">{title}</h2>
              <p className="mp-modal-subtitle">{isDiscard ? t('systemConfirmDiscardBody') : confirm.displayPath}</p>
            </div>
          </div>
          <button type="button" className="mp-opt-close" onClick={onCancel} disabled={busy} aria-label={t('close')} title={t('close')}>
            <XIcon size={17} />
          </button>
        </div>
        <div className="mp-modal-body">
          {isDiscard ? (
            <p className="mp-sys-confirm-copy">{t('systemConfirmDiscardHint')}</p>
          ) : (
            <>
              <div className="mp-sys-confirm-context">
                <span className={`mp-sys-badge ${isDelete ? 'is-danger' : 'is-editable'}`}>
                  {isDelete ? t('systemConfirmActionDelete') : confirm.created ? t('systemConfirmActionCreate') : t('systemConfirmActionOverwrite')}
                </span>
                <code>{confirm.displayPath}</code>
              </div>
              <p className="mp-sys-confirm-copy">
                {isDelete ? t('systemConfirmDeleteIntro') : confirm.created ? t('systemConfirmCreateIntro') : t('systemConfirmSaveIntro')}
              </p>
              <div className="mp-sys-impact">
                <div className="mp-sys-impact-title">{t('systemConfirmScope')}</div>
                <div className="mp-sys-impact-body">
                  {confirm.impact === 'global-dsh'
                    ? t('systemConfirmImpactGlobalDsh')
                    : confirm.impact === 'global-agents'
                      ? t('systemConfirmImpactGlobalAgents')
                      : t('systemConfirmImpactProject').replace('{dir}', confirm.scopeDirectory)}
                </div>
              </div>
              <ul className="mp-sys-risk-list">
                {isDelete ? (
                  <>
                    <li>{t('systemConfirmRiskDelete')}</li>
                    <li>{t('systemConfirmRiskDeleteFiles')}</li>
                  </>
                ) : (
                  <>
                    <li>{t('systemConfirmRiskInstruction')}</li>
                    <li>{t('systemConfirmRiskTiming')}</li>
                    <li>{t('systemConfirmRiskVcs')}</li>
                    {confirm.created && confirm.parentMissing ? <li>{t('systemConfirmRiskCreateDirectory')}</li> : null}
                    {!confirm.created && confirm.content.trim() === '' ? <li>{t('systemConfirmRiskEmpty')}</li> : null}
                    {confirm.duplicate ? <li>{t('systemConfirmRiskDuplicate')}</li> : null}
                  </>
                )}
              </ul>
              {confirm.bytes > confirm.limitBytes ? (
                <div className="mp-banner mp-banner-warn" role="status">
                  <AlertIcon size={17} />
                  <div><p>{t('systemConfirmRiskBudget')}</p></div>
                </div>
              ) : null}
              <label className="mp-sys-ack">
                <input type="checkbox" checked={ack} onChange={event => onAck(event.target.checked)} disabled={busy} />
                <span>{isDelete ? t('systemConfirmAckDelete') : t('systemConfirmAckSave')}</span>
              </label>
            </>
          )}
          <div className="mp-modal-actions">
            <button type="button" className="mp-btn" onClick={onCancel} disabled={busy}>{isDiscard ? t('systemConfirmKeepEditing') : t('cancel')}</button>
            <button
              type="button"
              className={`mp-btn ${isDelete ? 'mp-btn-danger-solid' : 'mp-btn-primary'}`}
              onClick={onConfirm}
              disabled={busy || (needsAck && !ack)}
            >
              {busy ? t('systemSaving') : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SystemPrompts({ t, onCountChange }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [projectChoice, setProjectChoice] = useState('')
  const [cwdChoice, setCwdChoice] = useState('')
  const [selectedKey, setSelectedKey] = useState(null)
  const [draft, setDraft] = useState('')
  const [editorError, setEditorError] = useState('')
  const [notice, setNotice] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [ack, setAck] = useState(false)
  const [busy, setBusy] = useState(false)
  const noticeTimer = useRef(null)
  const selectedKeyRef = useRef(null)
  const draftRef = useRef('')
  const dirtyRef = useRef(false)

  const selectedFile = useMemo(() => findFile(data, selectedKey), [data, selectedKey])
  const baseline = selectedFile?.content ?? ''
  const dirty = Boolean(selectedFile) && draft !== baseline
  const draftBytes = bytesOf(draft)
  const maxSourceBytes = data?.budget?.maxSourceBytes ?? 1_048_576
  const overSourceLimit = draftBytes > maxSourceBytes
  const selectedEditable = Boolean(selectedFile?.editable)
  const chainBytesBefore = selectedFile?.scope === 'project'
    ? (data?.budget?.projectBytes ?? 0)
    : (data?.budget?.globalBytes ?? 0)
  const currentFileContribution = selectedFile?.exists && !selectedFile.duplicate && selectedFile.editable
    ? (selectedFile.bytes ?? 0)
    : 0
  const projectedChainBytes = selectedFile
    ? Math.max(0, chainBytesBefore - currentFileContribution + draftBytes)
    : chainBytesBefore
  const chainBudgetExceeded = Boolean(selectedFile && data?.budget?.limitBytes) && projectedChainBytes > data.budget.limitBytes
  selectedKeyRef.current = selectedKey
  draftRef.current = draft
  dirtyRef.current = dirty

  const showNotice = useCallback((text, tone = 'success') => {
    setNotice({ text, tone })
    clearTimeout(noticeTimer.current)
    noticeTimer.current = setTimeout(() => setNotice(null), 3600)
  }, [])

  useEffect(() => () => clearTimeout(noticeTimer.current), [])

  useEffect(() => {
    let active = true
    const controller = new AbortController()
    setLoading(true)
    setLoadError('')
    apiGetInstructions({
      project: projectChoice || undefined,
      cwd: cwdChoice || undefined,
    }, controller.signal)
      .then(result => {
        if (!active) return
        setData(result)
        onCountChange?.(result.stats?.existingFiles ?? null)
        const current = findFile(result, selectedKeyRef.current)
        if (current && !dirtyRef.current) {
          setDraft(current.content ?? '')
        } else if (!current) {
          const next = firstSelectableFile(result)
          setSelectedKey(next?.key ?? null)
          setDraft(next?.content ?? '')
          setEditorError('')
          setNotice(null)
        }
      })
      .catch(failure => {
        if (!active || controller.signal.aborted) return
        setLoadError(failure?.message || t('systemLoadError'))
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
      controller.abort()
    }
  }, [projectChoice, cwdChoice, reloadKey, t, onCountChange])

  const applyFile = useCallback((key) => {
    const file = findFile(data, key)
    if (!file) return
    setSelectedKey(key)
    setDraft(file.content ?? '')
    setEditorError('')
    setNotice(null)
  }, [data])

  const askDiscardFor = useCallback((next) => {
    setAck(false)
    setConfirm({ kind: 'discard', next })
  }, [])

  function chooseFile(key) {
    if (key === selectedKey) return
    if (dirty) {
      askDiscardFor({ type: 'file', key })
      return
    }
    applyFile(key)
  }

  function changeProject(value) {
    if (!value || value === (data?.selected?.root ?? '')) return
    const run = () => {
      setSelectedKey(null)
      setDraft('')
      setEditorError('')
      setCwdChoice('')
      setProjectChoice(value)
    }
    if (dirty) askDiscardFor({ type: 'project', value })
    else run()
  }

  function changeCwd(value) {
    if (!value || value === (data?.selected?.cwd ?? '')) return
    const run = () => {
      setSelectedKey(null)
      setDraft('')
      setEditorError('')
      setCwdChoice(value)
    }
    if (dirty) askDiscardFor({ type: 'cwd', value })
    else run()
  }

  function refreshAll() {
    if (dirty) {
      askDiscardFor({ type: 'reload' })
      return
    }
    setEditorError('')
    setReloadKey(key => key + 1)
  }

  function impactFor(file) {
    if (file.scope === 'global') {
      return file.target.home === 'dsh' ? 'global-dsh' : 'global-agents'
    }
    return 'project'
  }

  function beginSave() {
    if (!selectedFile || !selectedFile.editable || busy) return
    if (!selectedFile.exists && draft.trim() === '') {
      setEditorError(t('systemEmptyNewError'))
      return
    }
    if (overSourceLimit) {
      setEditorError(t('systemEditorLimitExceeded').replace('{limit}', formatBytes(maxSourceBytes)))
      return
    }
    const directory = selectedFile.scope === 'project'
      ? selectedFile.displayPath.split('/').slice(0, -1).join('/')
      : ''
    const scopeDirectory = directory || t('systemProjectRootLabel')
    setEditorError('')
    setAck(false)
    setConfirm({
      kind: 'save',
      created: !selectedFile.exists,
      target: selectedFile.target,
      content: draft,
      baseHash: selectedFile.exists ? selectedFile.baseHash : null,
      key: selectedFile.key,
      displayPath: selectedFile.displayPath,
      impact: impactFor(selectedFile),
      scopeDirectory,
      duplicate: selectedFile.duplicate,
      parentMissing: selectedFile.parentMissing,
      bytes: projectedChainBytes,
      limitBytes: data?.budget?.limitBytes ?? 65_536,
    })
  }

  function beginDelete() {
    if (!selectedFile?.exists || !selectedFile.editable || busy) return
    setEditorError('')
    setAck(false)
    setConfirm({
      kind: 'delete',
      target: selectedFile.target,
      baseHash: selectedFile.baseHash,
      key: selectedFile.key,
      displayPath: selectedFile.displayPath,
      impact: impactFor(selectedFile),
      scopeDirectory: selectedFile.scope === 'project'
        ? (selectedFile.displayPath.split('/').slice(0, -1).join('/') || t('systemProjectRootLabel'))
        : '',
    })
  }

  async function refreshAfterMutation(preferredKey, preferredDraft) {
    const result = await apiGetInstructions({
      project: projectChoice || undefined,
      cwd: cwdChoice || undefined,
    })
    setData(result)
    onCountChange?.(result.stats?.existingFiles ?? null)
    const nextFile = findFile(result, preferredKey)
    if (nextFile) {
      setSelectedKey(preferredKey)
      setDraft(preferredDraft !== undefined ? preferredDraft : (nextFile.content ?? ''))
    } else {
      const next = firstSelectableFile(result)
      setSelectedKey(next?.key ?? null)
      setDraft(next?.content ?? '')
    }
    setEditorError('')
  }

  async function runConfirm() {
    if (!confirm || busy) return
    if (confirm.kind === 'discard') {
      const next = confirm.next
      setConfirm(null)
      setAck(false)
      setEditorError('')
      setNotice(null)
      if (next.type === 'file') {
        applyFile(next.key)
      } else if (next.type === 'project') {
        setSelectedKey(null)
        setDraft('')
        setCwdChoice('')
        setProjectChoice(next.value)
      } else if (next.type === 'cwd') {
        setSelectedKey(null)
        setDraft('')
        setCwdChoice(next.value)
      } else if (next.type === 'reload') {
        setSelectedKey(null)
        setDraft('')
        setReloadKey(key => key + 1)
      }
      return
    }
    setBusy(true)
    try {
      if (confirm.kind === 'delete') {
        await apiDeleteInstruction({ target: confirm.target, baseHash: confirm.baseHash })
        setConfirm(null)
        await refreshAfterMutation(confirm.key, '')
        showNotice(t('systemNoticeDeleted'))
      } else {
        const saved = await apiSaveInstruction({
          target: confirm.target,
          content: confirm.content,
          baseHash: confirm.baseHash,
        })
        setConfirm(null)
        await refreshAfterMutation(confirm.key, confirm.content)
        showNotice(saved.created ? t('systemNoticeCreated') : t('systemNoticeSaved'))
      }
    } catch (failure) {
      setConfirm(null)
      setEditorError(failure?.status === 409 ? t('systemEditorConflictHint') : (failure?.message || t('saveFailed')))
    } finally {
      setBusy(false)
    }
  }

  async function reloadSelected() {
    setEditorError('')
    try {
      const result = await apiGetInstructions({
        project: projectChoice || undefined,
        cwd: cwdChoice || undefined,
      })
      setData(result)
      onCountChange?.(result.stats?.existingFiles ?? null)
      const current = findFile(result, selectedKeyRef.current)
      if (current) {
        setSelectedKey(current.key)
        setDraft(current.content ?? '')
        setNotice(null)
      } else {
        const next = firstSelectableFile(result)
        setSelectedKey(next?.key ?? null)
        setDraft(next?.content ?? '')
      }
    } catch (failure) {
      setEditorError(failure?.message || t('systemLoadError'))
    }
  }

  const globalFiles = data?.global?.files ?? []
  const selectedProject = data?.selected ?? null
  const projectOptions = data?.projects ?? []
  const cwds = selectedProject?.cwds ?? []
  const effectiveCount = data?.effectiveFiles?.length ?? 0
  const existsCount = data?.stats?.existingFiles ?? 0
  const selectedName = selectedFile?.displayPath ?? ''
  const readOnly = selectedFile ? !selectedFile.editable : true
  const selectedIsProject = selectedFile?.scope === 'project'

  return (
    <div className="mp-system-view">
      <div className="mp-view-head">
        <div className="mp-view-title">
          <div className="mp-kicker">{t('systemKicker')}</div>
          <h2 className="mp-view-title-main">{t('systemTitle')}</h2>
          <p className="mp-view-sub">{t('systemSubtitle')}</p>
        </div>
        <div className="mp-library-actions">
          <button type="button" className="mp-btn mp-btn-ghost" onClick={refreshAll} disabled={loading}>
            <RefreshIcon size={16} className={loading ? 'mp-spin' : ''} />
            <span>{t('refresh')}</span>
          </button>
        </div>
      </div>

      {notice ? (
        <div className={`mp-sys-notice mp-toast-${notice.tone}`} role={notice.tone === 'error' ? 'alert' : 'status'} aria-live="polite">
          {notice.tone === 'success' ? <CheckIcon size={16} /> : <AlertIcon size={16} />}
          <span>{notice.text}</span>
        </div>
      ) : null}

      {loadError !== '' ? (
        <div className="mp-banner mp-banner-error" role="alert">
          <AlertIcon size={18} />
          <div>
            <strong>{t('systemLoadError')}</strong>
            <p>{loadError}</p>
          </div>
          <button type="button" className="mp-btn" onClick={() => setReloadKey(key => key + 1)}>{t('retry')}</button>
        </div>
      ) : null}

      {!data && loading ? (
        <div className="mp-empty mp-sys-loading">
          <div className="mp-empty-icon"><LayersIcon size={24} /></div>
          <h3 className="mp-empty-title">{t('loading')}</h3>
          <p className="mp-empty-body">{t('systemLoadingHint')}</p>
        </div>
      ) : null}

      {data ? (
        <>
          <MechanismCard t={t} data={data} />

          <section className="mp-sys-context" aria-label={t('systemScopeSection')}>
            <div className="mp-sys-context-field">
              <label htmlFor="mp-sys-project">{t('systemProjectLabel')}</label>
              <div className="mp-sys-select-wrap">
                <FolderIcon size={16} />
                <select
                  id="mp-sys-project"
                  className="mp-sys-select"
                  value={selectedProject?.root ?? ''}
                  onChange={event => changeProject(event.target.value)}
                  disabled={projectOptions.length === 0}
                  title={selectedProject?.root ?? ''}
                >
                  {projectOptions.length === 0 ? <option value="">{t('systemNoProjectOption')}</option> : null}
                  {projectOptions.map(project => (
                    <option key={project.root} value={project.root}>
                      {project.name} · {t('systemSessionsCount').replace('{n}', String(project.sessionCount))}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon size={15} className="mp-sys-select-caret" />
              </div>
              {selectedProject ? (
                <span className="mp-sys-context-path" title={selectedProject.root}>{selectedProject.root}</span>
              ) : null}
            </div>
            {selectedProject && cwds.length > 0 ? (
              <div className="mp-sys-context-field">
                <label htmlFor="mp-sys-cwd">{t('systemWorkingDirLabel')}</label>
                <div className="mp-sys-select-wrap">
                  <FileTextIcon size={16} />
                  <select
                    id="mp-sys-cwd"
                    className="mp-sys-select"
                    value={selectedProject.cwd}
                    onChange={event => changeCwd(event.target.value)}
                    disabled={cwds.length <= 1}
                  >
                    {cwds.map(item => (
                      <option key={item.cwd} value={item.cwd}>
                        {item.cwd === selectedProject.root
                          ? t('systemProjectRootLabel')
                          : relativeCwd(item.cwd, selectedProject.root) || item.cwd}
                      </option>
                    ))}
                  </select>
                  <ChevronDownIcon size={15} className="mp-sys-select-caret" />
                </div>
              </div>
            ) : null}
            <div className="mp-sys-context-stats">
              <span className="mp-sys-stat-pill"><strong>{effectiveCount}</strong>{t('systemEffectiveFiles')}</span>
              <span className="mp-sys-stat-pill"><strong>{existsCount}</strong>{t('systemExistingFiles')}</span>
              {data.stats.duplicateFiles > 0 ? (
                <span className="mp-sys-stat-pill is-warn"><strong>{data.stats.duplicateFiles}</strong>{t('systemDuplicateFiles')}</span>
              ) : null}
            </div>
          </section>

          <div className="mp-sys-workbench">
            <aside className="mp-sys-tree" aria-label={t('systemFileChain')}>
              <div className="mp-sys-tree-head">
                <div>
                  <div className="mp-kicker">{t('systemFileChainKicker')}</div>
                  <h3 className="mp-sys-section-title">{t('systemFileChain')}</h3>
                </div>
                <span className="mp-sys-order-pill">{t('systemOrderLabel')} 1 → {Math.max(1, effectiveCount)}</span>
              </div>

              <div className="mp-sys-budget-grid">
                <BudgetBar label={t('systemBudgetGlobal')} used={data.budget.globalBytes} limit={data.budget.limitBytes} over={data.budget.globalOverBudget} t={t} />
                {selectedProject ? (
                  <BudgetBar label={t('systemBudgetProject')} used={data.budget.projectBytes} limit={data.budget.limitBytes} over={data.budget.projectOverBudget} t={t} />
                ) : null}
              </div>
              <p className="mp-sys-budget-note">{t('systemBudgetNote')}</p>

              <div className="mp-sys-tree-section">
                <div className="mp-sys-tree-section-head">
                  <span className="mp-sys-tree-layer-dot is-global" aria-hidden="true" />
                  <span>{t('systemLayerGlobal')}</span>
                  <span className="mp-sys-tree-section-note">{t('systemGlobalHint')}</span>
                </div>
                <div className="mp-sys-file-list">
                  {globalFiles.map(file => (
                    <InstructionFileRow key={file.key} file={file} selected={selectedFile?.key === file.key} onSelect={chooseFile} t={t} />
                  ))}
                </div>
              </div>

              <div className="mp-sys-tree-section">
                <div className="mp-sys-tree-section-head">
                  <span className="mp-sys-tree-layer-dot is-project" aria-hidden="true" />
                  <span>{t('systemLayerProject')}</span>
                  <span className="mp-sys-tree-section-note">{t('systemProjectHint')}</span>
                </div>
                {!selectedProject ? (
                  <div className="mp-sys-tree-empty">
                    <p>{t('systemNoProject')}</p>
                    <span>{t('systemNoProjectHint')}</span>
                  </div>
                ) : (
                  <div className="mp-sys-dir-list">
                    {selectedProject.chain.map(entry => (
                      <div className="mp-sys-dir" key={entry.directory || '.'}>
                        <div className="mp-sys-dir-head">
                          <span className="mp-sys-dir-name" title={entry.absoluteDirectory}>
                            <FolderIcon size={13} />
                            {entry.directory || t('systemProjectRootLabel')}
                          </span>
                          <span className="mp-sys-dir-badges">
                            {entry.isRoot ? <span className="mp-sys-badge is-root">{t('systemRootBadge')}</span> : null}
                            {entry.isCwd ? <span className="mp-sys-badge is-current">{t('systemCwdBadge')}</span> : null}
                          </span>
                        </div>
                        <div className="mp-sys-file-list">
                          {entry.files.map(file => (
                            <InstructionFileRow key={file.key} file={file} selected={selectedFile?.key === file.key} onSelect={chooseFile} t={t} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>

            <section className="mp-sys-editor" aria-label={t('systemEditorTitle')}>
              {!selectedFile ? (
                <div className="mp-sys-editor-placeholder">
                  <div className="mp-empty-icon"><EditIcon size={24} /></div>
                  <h3>{t('systemSelectFileTitle')}</h3>
                  <p>{t('systemSelectFileHint')}</p>
                </div>
              ) : (
                <>
                  <header className="mp-sys-editor-head">
                    <div className="mp-sys-editor-heading">
                      <div className="mp-sys-editor-file-icon" aria-hidden="true"><FileTextIcon size={19} /></div>
                      <div className="mp-sys-editor-title-wrap">
                        <div className="mp-kicker">
                          {selectedFile.scope === 'global' ? t('systemScopeGlobal') : t('systemScopeProject')}
                          {selectedIsProject && selectedFile.group && selectedFile.group !== '.' ? ` · ${selectedFile.group}` : ''}
                        </div>
                        <h3 className="mp-sys-editor-title" title={selectedFile.absolutePath}>{selectedName}</h3>
                        <div className="mp-sys-editor-badges">
                          {selectedFile.exists
                            ? <span className="mp-sys-badge is-existing"><CheckIcon size={11} />{t('systemFileExists')}</span>
                            : <span className="mp-sys-badge is-missing"><PlusIcon size={11} />{t('systemFileMissing')}</span>}
                          {selectedFile.effectiveOrder ? <span className="mp-sys-badge is-order">{t('systemOrder')} #{selectedFile.effectiveOrder}</span> : null}
                          {selectedFile.duplicate ? <span className="mp-sys-badge is-warn">{t('systemDuplicateBadge')}</span> : null}
                          {selectedFile.exists && !selectedFile.editable ? <span className="mp-sys-badge is-readonly">{t('systemFileReadonly')}</span> : null}
                        </div>
                      </div>
                    </div>
                    <div className="mp-sys-editor-head-actions">
                      {selectedFile.absolutePath ? (
                        <span className="mp-sys-path-chip" title={selectedFile.absolutePath}>{selectedFile.absolutePath}</span>
                      ) : null}
                      {selectedFile.exists && selectedFile.editable ? (
                        <button type="button" className="mp-btn mp-btn-ghost mp-sys-delete-btn" onClick={beginDelete} disabled={busy} title={t('systemEditorDelete')}>
                          <TrashIcon size={15} />
                          <span>{t('systemEditorDelete')}</span>
                        </button>
                      ) : null}
                    </div>
                  </header>

                  <div className="mp-sys-editor-note">
                    <ShieldIcon size={15} />
                    <span>{t('systemEditorWarning')}</span>
                  </div>

                  {selectedFile.duplicate ? (
                    <div className="mp-banner mp-banner-warn mp-sys-inline-banner" role="status">
                      <AlertIcon size={17} />
                      <div><p>{t('systemEditorDuplicateWarning').replace('{path}', selectedFile.duplicateOf || '')}</p></div>
                    </div>
                  ) : null}

                  {!selectedFile.editable ? (
                    <div className="mp-sys-readonly" role="status">
                      <AlertIcon size={16} />
                      <span>{fileReasonText(t, selectedFile.reason)}</span>
                    </div>
                  ) : null}

                  {!selectedFile.exists ? (
                    <div className="mp-sys-missing-note">
                      <PlusIcon size={15} />
                      <span>{t('systemEditorMissingHint')}</span>
                    </div>
                  ) : null}

                  {editorError !== '' ? (
                    <div className="mp-banner mp-banner-error mp-sys-inline-banner" role="alert">
                      <AlertIcon size={18} />
                      <div>
                        <strong>{t('systemEditorErrorTitle')}</strong>
                        <p>{editorError}</p>
                      </div>
                      {/冲突|其他程序|conflict|modified|删除或移动/.test(editorError) ? (
                        <button type="button" className="mp-btn" onClick={reloadSelected}>{t('systemEditorReloadFile')}</button>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="mp-sys-editor-body">
                    <textarea
                      className="mp-sys-textarea"
                      value={draft}
                      onChange={event => { setDraft(event.target.value); if (editorError) setEditorError('') }}
                      spellCheck="false"
                      disabled={!selectedFile.editable || busy}
                      aria-label={t('systemEditorAria').replace('{path}', selectedFile.displayPath)}
                      placeholder={t('systemEditorPlaceholder')}
                    />
                  </div>

                  <footer className="mp-sys-editor-foot">
                    <div className="mp-sys-editor-status">
                      <span className={`mp-sys-dirty${dirty ? ' is-dirty' : ''}`}>
                        <span className="mp-sys-dirty-dot" aria-hidden="true" />
                        {dirty ? t('systemEditorUnsaved') : (selectedFile.exists ? t('systemEditorSaved') : t('systemEditorNew'))}
                      </span>
                      <span className={`mp-sys-byte-count${overSourceLimit ? ' is-over' : ''}`}>
                        {t('systemEditorByteCount')
                          .replace('{bytes}', formatBytes(draftBytes))
                          .replace('{limit}', formatBytes(maxSourceBytes))}
                      </span>
                      {overSourceLimit ? <span className="mp-sys-limit-warn">{t('systemEditorLimitExceeded').replace('{limit}', formatBytes(maxSourceBytes))}</span> : null}
                      {chainBudgetExceeded ? (
                        <span className="mp-sys-limit-warn">{t('systemEditorBudgetWarning')}</span>
                      ) : null}
                    </div>
                    <div className="mp-sys-editor-actions">
                      <button
                        type="button"
                        className="mp-btn"
                        onClick={() => { setDraft(baseline); setEditorError(''); }}
                        disabled={!dirty || busy || !selectedFile.editable}
                      >
                        {t('systemEditorReset')}
                      </button>
                      <button
                        type="button"
                        className="mp-btn mp-btn-primary"
                        onClick={beginSave}
                        disabled={!selectedFile.editable || busy || !dirty || overSourceLimit || (!selectedFile.exists && draft.trim() === '')}
                      >
                        {!selectedFile.exists ? <PlusIcon size={15} /> : <CheckIcon size={15} />}
                        <span>{!selectedFile.exists ? t('systemEditorCreate') : (busy ? t('systemSaving') : t('systemEditorSave'))}</span>
                      </button>
                    </div>
                  </footer>
                </>
              )}
            </section>
          </div>
        </>
      ) : null}

      <ConfirmDialog
        confirm={confirm}
        t={t}
        busy={busy}
        ack={ack}
        onAck={setAck}
        onCancel={() => { if (!busy) { setConfirm(null); setAck(false) } }}
        onConfirm={() => void runConfirm()}
      />
    </div>
  )
}
