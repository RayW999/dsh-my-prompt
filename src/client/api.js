const API = '/dsh-my-prompt/api'

function queryParams(filters = {}, page = 1, pageSize = 40) {
  const params = new URLSearchParams()
  if (filters.q) params.set('q', filters.q)
  if (filters.sessionId) params.set('sessionId', filters.sessionId)
  if (filters.workspace) params.set('workspace', filters.workspace)
  if (filters.tag) params.set('tag', filters.tag)
  if (filters.days && Number(filters.days) > 0) params.set('days', String(filters.days))
  if (filters.favoriteOnly) params.set('favorite', '1')
  if (filters.dedupe) params.set('dedupe', '1')
  if (filters.sort) params.set('sort', filters.sort)
  params.set('page', String(page))
  params.set('pageSize', String(pageSize))
  return params
}

async function parseError(response) {
  let payload
  try {
    payload = await response.json()
  } catch {
    // fall through to the status line
  }
  const error = new Error(payload?.error?.message || `Request failed with HTTP ${response.status}`)
  error.status = response.status
  if (payload?.error?.code) error.code = payload.error.code
  return error
}

async function requestJson(url, init) {
  const response = await fetch(url, { credentials: 'same-origin', ...init })
  if (!response.ok) throw await parseError(response)
  const payload = await response.json()
  if (!payload || payload.ok !== true) {
    throw new Error(payload?.error?.message || 'Unexpected response from the prompt archive service.')
  }
  return payload.data
}

export async function apiGetState(filters, page, pageSize, signal) {
  const params = queryParams(filters, page, pageSize)
  return requestJson(`${API}/state?${params.toString()}`, { signal })
}

export async function apiUpdateAnnotation(id, patch) {
  return requestJson(`${API}/annotation`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id, ...patch }),
  })
}

export async function apiHiddenSession(sessionId, hidden) {
  return requestJson(`${API}/hidden-session`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sessionId, hidden }),
  })
}

export async function apiGetHidden() {
  return requestJson(`${API}/hidden`)
}

export async function apiRefresh() {
  return requestJson(`${API}/refresh`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{}',
  })
}

export async function apiExport(filters, format) {
  // Merging duplicates is a view-only presentation; exports keep every match.
  const params = queryParams({ ...filters, dedupe: false }, 1, 100)
  params.set('format', format)
  const response = await fetch(`${API}/export?${params.toString()}`, { credentials: 'same-origin' })
  if (!response.ok) throw await parseError(response)
  return await response.text()
}

function libraryQueryParams(filters = {}, page = 1, pageSize = 40) {
  const params = new URLSearchParams()
  if (filters.q) params.set('q', filters.q)
  if (filters.category) params.set('category', filters.category)
  if (filters.tag) params.set('tag', filters.tag)
  if (filters.favoriteOnly) params.set('favorite', '1')
  if (filters.scope) params.set('scope', filters.scope)
  if (filters.sort) params.set('sort', filters.sort)
  params.set('page', String(page))
  params.set('pageSize', String(pageSize))
  return params
}

export async function apiGetLibrary(filters, page, pageSize, signal) {
  const params = libraryQueryParams(filters, page, pageSize)
  return requestJson(`${API}/library?${params.toString()}`, { signal })
}

export async function apiCreateLibraryItem(input) {
  return requestJson(`${API}/library`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(input),
  })
}

export async function apiUpdateLibraryItem(id, patch) {
  return requestJson(`${API}/library/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(patch),
  })
}

export async function apiDeleteLibraryItem(id) {
  return requestJson(`${API}/library/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function apiLibraryFromPrompt(promptId) {
  return requestJson(`${API}/library/from-prompt`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ promptId }),
  })
}

export async function apiExportLibrary(filters, format) {
  const params = libraryQueryParams(filters, 1, 100)
  params.set('format', format)
  const response = await fetch(`${API}/library/export?${params.toString()}`, { credentials: 'same-origin' })
  if (!response.ok) throw await parseError(response)
  return await response.text()
}

export async function apiImportLibrary(payload, onConflict) {
  const suffix = onConflict ? `?onConflict=${encodeURIComponent(onConflict)}` : ''
  return requestJson(`${API}/library/import${suffix}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export async function apiGetPacks() {
  return requestJson(`${API}/packs`)
}

export async function apiSearchPacks(q, page = 1, pageSize = 30, signal) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  params.set('page', String(page))
  params.set('pageSize', String(pageSize))
  return requestJson(`${API}/packs/search?${params.toString()}`, { signal })
}

export async function apiGetInstructions(filters = {}, signal) {
  const params = new URLSearchParams()
  if (filters.project) params.set('project', filters.project)
  if (filters.cwd) params.set('cwd', filters.cwd)
  const query = params.toString()
  return requestJson(`${API}/instructions${query ? `?${query}` : ''}`, { signal })
}

export async function apiSaveInstruction(payload) {
  return requestJson(`${API}/instructions/file`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export async function apiDeleteInstruction(payload) {
  return requestJson(`${API}/instructions/file`, {
    method: 'DELETE',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export async function apiGetPack(id, filters = {}) {
  const params = new URLSearchParams()
  if (filters.q) params.set('q', filters.q)
  if (filters.category) params.set('category', filters.category)
  if (filters.page) params.set('page', String(filters.page))
  if (filters.pageSize) params.set('pageSize', String(filters.pageSize))
  const query = params.toString()
  return requestJson(`${API}/packs/${encodeURIComponent(id)}${query ? `?${query}` : ''}`)
}

export async function apiOptimizePrompt(sessionId, text, options = {}) {
  const body = { sessionId, text }
  if (Array.isArray(options.previousAttempts) && options.previousAttempts.length > 0) {
    body.previousAttempts = options.previousAttempts
  }
  if (typeof options.direction === 'string' && options.direction !== '') {
    body.direction = options.direction
  }
  return requestJson(`${API}/optimize`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
    signal: options.signal,
  })
}

export async function apiLibraryFromPack(packId, itemIds, update = false) {
  const body = { packId }
  if (itemIds !== undefined) body.itemIds = itemIds
  if (update === true) body.update = true
  return requestJson(`${API}/library/from-pack`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  })
}
