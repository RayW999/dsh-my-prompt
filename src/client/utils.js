export function formatFullTime(ms) {
  const date = new Date(ms)
  if (Number.isNaN(date.getTime())) return ''
  try {
    return new Intl.DateTimeFormat(undefined, {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date)
  } catch {
    return date.toLocaleString()
  }
}

export function formatRelative(ms, t, now = Date.now()) {
  const time = Number(ms)
  if (!Number.isFinite(time) || time <= 0) return ''
  const diff = Math.max(0, now - time)
  if (diff < 60_000) return t('justNow')
  const minutes = Math.floor(diff / 60_000)
  if (minutes < 60) return t('minutesAgo').replace('{n}', String(minutes))
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return t('hoursAgo').replace('{n}', String(hours))
  const days = Math.floor(hours / 24)
  if (days < 30) return t('daysAgo').replace('{n}', String(days))
  const date = new Date(time)
  const pad = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function shortWorkspace(path, t) {
  if (typeof path !== 'string' || path.trim() === '') return t('noWorkspace')
  const parts = path.replace(/[\\/]+$/, '').split(/[\\/]/).filter(Boolean)
  return parts[parts.length - 1] || path
}

export function shortcutLabel() {
  try {
    return /Mac|iPhone|iPad/i.test(navigator.platform || '') ? '⌘ K' : 'Ctrl K'
  } catch {
    return 'Ctrl K'
  }
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/** Split text into exact substrings for search highlighting (never HTML). */
export function splitHighlight(text, terms) {
  const source = typeof text === 'string' ? text : ''
  const clean = Array.isArray(terms)
    ? terms.filter(term => typeof term === 'string' && term.length > 0)
    : []
  if (clean.length === 0 || source.length === 0) return [{ text: source, hit: false }]
  const sorted = [...new Set(clean)].sort((a, b) => b.length - a.length)
  const matcher = new RegExp(`(${sorted.map(escapeRegExp).join('|')})`, 'gi')
  const parts = []
  let last = 0
  source.replace(matcher, (match, _group, offset) => {
    if (offset > last) parts.push({ text: source.slice(last, offset), hit: false })
    parts.push({ text: match, hit: true })
    last = offset + match.length
    return match
  })
  if (last < source.length) parts.push({ text: source.slice(last), hit: false })
  return parts.length > 0 ? parts : [{ text: source, hit: false }]
}

/** Copy the exact plain text. Uses the Clipboard API, then a selection fallback. */
export async function copyText(text) {
  if (typeof text !== 'string' || text.length === 0) throw new Error('empty')
  let clipboardError = null
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text)
      return
    } catch (error) {
      clipboardError = error
    }
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.left = '-9999px'
    area.style.top = '0'
    area.style.opacity = '0'
    document.body.appendChild(area)
    const selection = document.getSelection()
    const previous = selection && selection.rangeCount > 0 ? selection.getRangeAt(0) : null
    area.focus({ preventScroll: true })
    area.select()
    area.setSelectionRange(0, text.length)
    const ok = document.execCommand('copy')
    area.remove()
    if (previous && selection) {
      selection.removeAllRanges()
      selection.addRange(previous)
    }
    if (!ok) throw new Error('execCommand copy returned false')
  } catch (fallbackError) {
    throw clipboardError ?? fallbackError
  }
}

export function downloadText(filename, content, mime) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.rel = 'noopener'
  link.style.display = 'none'
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
}

export function fileTimestamp(date = new Date()) {
  const pad = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`
}

export function isEditableTarget(target) {
  if (!target || typeof target !== 'object') return false
  const tag = String(target.tagName || '').toUpperCase()
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable === true
}
