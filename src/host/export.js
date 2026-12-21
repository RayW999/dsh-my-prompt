/** Markdown and JSON exports for a filtered prompt list. */

function formatIsoLocal(ms) {
  const date = new Date(ms)
  if (Number.isNaN(date.getTime())) return ''
  const pad = value => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function formatForFile(now = new Date()) {
  const pad = value => String(value).padStart(2, '0')
  return `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`
}

export function exportStamp(now = new Date()) {
  return formatForFile(now)
}

function markdownEscapeHeading(text) {
  return text.replace(/\r?\n/g, ' ').replace(/^#+\s*/, '').trim()
}

function quoteLines(text) {
  return text.split(/\r?\n/).map(line => `> ${line}`).join('\n')
}

export function renderMarkdown(items, meta = {}) {
  const lines = []
  lines.push('# 我的提示词档案导出')
  lines.push('')
  lines.push(`- 导出时间：${formatIsoLocal(meta.exportedAt ?? Date.now())}`)
  lines.push(`- 提示词数量：${items.length}`)
  if (meta.filterSummary) lines.push(`- 筛选条件：${meta.filterSummary}`)
  lines.push('')
  let currentSession = null
  for (const { prompt, session, annotation } of items) {
    if (currentSession !== session.id) {
      currentSession = session.id
      lines.push(`## ${markdownEscapeHeading(session.title || '未命名会话')}`)
      lines.push('')
      if (session.cwd) lines.push(`工作区：\`${session.cwd}\``)
      lines.push('')
    }
    lines.push(`### 提示词 #${prompt.promptIndex} · ${formatIsoLocal(prompt.time)}`)
    lines.push('')
    lines.push(prompt.text === '' ? '（这条消息没有文本，仅有附件）' : prompt.text)
    lines.push('')
    if (annotationsHaveTags(annotation)) lines.push(`标签：${annotation.tags.map(tag => `\`${tag}\``).join(' ')}`)
    if (annotation?.favorite === true) lines.push('已收藏：是')
    if (typeof annotation?.note === 'string' && annotation.note !== '') {
      lines.push('')
      lines.push('备注：')
      lines.push('')
      lines.push(quoteLines(annotation.note))
    }
    lines.push('')
    lines.push('---')
    lines.push('')
  }
  return `${lines.join('\n').trim()}\n`
}

function annotationsHaveTags(annotation) {
  return Array.isArray(annotation?.tags) && annotation.tags.length > 0
}

export function renderJson(items, meta = {}) {
  const prompts = items.map(({ prompt, session, annotation }) => ({
    id: prompt.id,
    sessionId: session.id,
    promptIndex: prompt.promptIndex,
    time: prompt.time,
    text: prompt.text,
    attachments: prompt.attachments,
    session: {
      title: session.title || '',
      cwd: session.cwd ?? null,
      createdAt: session.createdAt,
    },
    annotation: annotation
      ? {
          favorite: annotation.favorite === true,
          tags: Array.isArray(annotation.tags) ? annotation.tags : [],
          note: typeof annotation.note === 'string' ? annotation.note : '',
        }
      : null,
  }))
  return `${JSON.stringify({
    format: 'dsh-my-prompt-export',
    version: 1,
    exportedAt: meta.exportedAt ?? Date.now(),
    filters: meta.filters ?? null,
    prompts,
  }, null, 2)}\n`
}
