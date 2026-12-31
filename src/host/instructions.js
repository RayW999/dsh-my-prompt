/**
 * Editable workspace-instruction files for DSH.
 *
 * DSH's first-party loader (@deepseek-ai/dsh-agent-instructions) reads:
 *   - user global: $DSH_HOME/AGENTS.md, then $DSH_AGENTS_HOME/AGENTS.md
 *   - project: for each directory from the .git project root (or cwd fallback)
 *     down to the session cwd: AGENTS.md, CLAUDE.md, AGENTS.local.md,
 *     CLAUDE.local.md.
 *
 * This module reproduces the discovery/ordering rules for display and only
 * writes to those validated targets. Core system-prompt sections are owned by
 * DSH and are intentionally not editable here.
 */

import { createHash } from 'node:crypto'
import { lstat, mkdir, readFile, stat as statOf, unlink, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import path from 'node:path'

export const INSTRUCTION_USER_FILES = ['AGENTS.md']
export const INSTRUCTION_BASE_FILES = ['AGENTS.md', 'CLAUDE.md']
export const INSTRUCTION_LOCAL_FILES = ['AGENTS.local.md', 'CLAUDE.local.md']
export const INSTRUCTION_FILES = [...INSTRUCTION_BASE_FILES, ...INSTRUCTION_LOCAL_FILES]
export const PROJECT_ROOT_MARKERS = ['.git']
export const DEFAULT_INSTRUCTION_BUDGET_BYTES = 65_536
export const DEFAULT_INSTRUCTION_SOURCE_LIMIT = 1_048_576

export class InstructionError extends Error {
  constructor(code, message, status = 400) {
    super(message)
    this.name = 'InstructionError'
    this.code = code
    this.status = status
  }
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex')
}

function normalizeCompare(value) {
  const resolved = path.resolve(value)
  return process.platform === 'win32' ? resolved.toLowerCase() : resolved
}

function toPosix(value) {
  return value.split(path.sep).join('/')
}

function displayHomePath(absolute, homeDir) {
  if (normalizeCompare(absolute) === normalizeCompare(homeDir)) return '~'
  const relative = path.relative(homeDir, absolute)
  if (relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative)) {
    return `~/${toPosix(relative)}`
  }
  return absolute
}

/** Resolve the two process-policy home roots exactly like DSH's loader. */
export function resolveInstructionHomes(options = {}) {
  const env = options.env ?? process.env
  const homeDir = path.resolve(options.homeDir ?? homedir())
  const dshHomeRaw = typeof env.DSH_HOME === 'string' ? env.DSH_HOME.trim() : ''
  const agentsHomeRaw = typeof env.DSH_AGENTS_HOME === 'string' ? env.DSH_AGENTS_HOME.trim() : ''
  const dshHome = path.resolve(dshHomeRaw || path.join(homeDir, '.dsh'))
  const agentsHome = path.resolve(agentsHomeRaw || path.join(homeDir, '.agents'))
  return {
    homeDir,
    dshHome,
    agentsHome,
    dshHomeDisplay: displayHomePath(dshHome, homeDir),
    agentsHomeDisplay: displayHomePath(agentsHome, homeDir),
  }
}

/** Find the nearest ancestor containing a project marker; fall back to cwd. */
export async function findProjectRoot(cwd, markers = PROJECT_ROOT_MARKERS) {
  let current = path.resolve(cwd)
  for (;;) {
    for (const marker of markers) {
      try {
        await lstat(path.join(current, marker))
        return current
      } catch (error) {
        const code = error?.code
        if (code === 'ENOENT' || code === 'ENOTDIR') continue
        throw error
      }
    }
    const parent = path.dirname(current)
    if (parent === current) return path.resolve(cwd)
    current = parent
  }
}

/** Inclusive root-to-cwd directory chain, broadest first. */
export function instructionAncestorChain(root, cwd) {
  const chain = []
  let current = path.resolve(cwd)
  const resolvedRoot = path.resolve(root)
  while (current !== resolvedRoot) {
    chain.push(current)
    const parent = path.dirname(current)
    if (parent === current) break
    current = parent
  }
  chain.push(resolvedRoot)
  return chain.reverse()
}

function archiveSessions(archive) {
  if (archive instanceof Map) return [...archive.values()]
  if (Array.isArray(archive)) return archive
  if (archive && typeof archive === 'object' && typeof archive.values === 'function') return [...archive.values()]
  return []
}

/**
 * Derive distinct project roots from the session cwds seen in the local
 * archive. Each project keeps every known cwd so a monorepo can select the
 * exact instruction chain it wants to inspect.
 */
export async function discoverInstructionProjects(archive, options = {}) {
  const markers = Array.isArray(options.markers) && options.markers.length > 0
    ? options.markers
    : PROJECT_ROOT_MARKERS
  const cwdStats = new Map()
  for (const session of archiveSessions(archive)) {
    const cwd = typeof session?.cwd === 'string' ? session.cwd.trim() : ''
    if (cwd === '') continue
    const key = normalizeCompare(cwd)
    const current = cwdStats.get(key) ?? { cwd: path.resolve(cwd), count: 0, lastAt: 0 }
    current.count += 1
    current.lastAt = Math.max(current.lastAt, Number(session.lastAt) || 0)
    cwdStats.set(key, current)
  }
  const projects = new Map()
  for (const entry of cwdStats.values()) {
    let stat
    try {
      stat = await lstat(entry.cwd)
    } catch {
      continue
    }
    if (!stat.isDirectory()) continue
    let root
    try {
      root = await findProjectRoot(entry.cwd, markers)
    } catch {
      continue
    }
    const key = normalizeCompare(root)
    const project = projects.get(key) ?? { root, cwds: new Map() }
    const cwdKey = normalizeCompare(entry.cwd)
    const previous = project.cwds.get(cwdKey)
    project.cwds.set(cwdKey, {
      cwd: entry.cwd,
      sessionCount: (previous?.sessionCount ?? 0) + entry.count,
      lastAt: Math.max(previous?.lastAt ?? 0, entry.lastAt),
    })
    projects.set(key, project)
  }
  return [...projects.values()]
    .map(project => {
      const cwds = [...project.cwds.values()].sort((a, b) => b.lastAt - a.lastAt || a.cwd.localeCompare(b.cwd))
      return {
        root: project.root,
        name: path.basename(project.root) || project.root,
        sessionCount: cwds.reduce((sum, item) => sum + item.sessionCount, 0),
        lastAt: cwds.reduce((latest, item) => Math.max(latest, item.lastAt), 0),
        cwds,
      }
    })
    .sort((a, b) => b.lastAt - a.lastAt || a.name.localeCompare(b.name) || a.root.localeCompare(b.root))
}

function visibleFileTarget(target, homes) {
  if (target.scope === 'global') {
    const dir = target.home === 'dsh' ? homes.dshHome : homes.agentsHome
    const dirDisplay = target.home === 'dsh' ? homes.dshHomeDisplay : homes.agentsHomeDisplay
    return {
      scope: target.scope,
      absolutePath: path.join(dir, 'AGENTS.md'),
      parentDir: dir,
      displayPath: `${dirDisplay}/AGENTS.md`,
      key: `global:${target.home}`,
      group: 'user-global',
      target: { scope: 'global', home: target.home },
    }
  }
  const projectDir = path.resolve(target.root, target.directory)
  const relDirectory = toPosix(path.relative(path.resolve(target.root), projectDir))
  return {
    scope: target.scope,
    absolutePath: path.join(projectDir, target.fileName),
    parentDir: projectDir,
    displayPath: [relDirectory, target.fileName].filter(Boolean).join('/'),
    key: `project:${relDirectory || '.'}/${target.fileName}`,
    group: relDirectory || '.',
    target: {
      scope: 'project',
      root: target.root,
      cwd: target.cwd,
      directory: relDirectory,
      fileName: target.fileName,
    },
  }
}

async function existsDirectory(directory) {
  try {
    return (await lstat(directory)).isDirectory()
  } catch {
    return false
  }
}

async function readInstructionFile(target, homes, options = {}) {
  const maxSourceBytes = options.maxSourceBytes ?? DEFAULT_INSTRUCTION_SOURCE_LIMIT
  const resolved = visibleFileTarget(target, homes)
  const base = {
    ...resolved,
    fileName: target.scope === 'global' ? 'AGENTS.md' : target.fileName,
    exists: false,
    editable: true,
    readable: true,
    reason: null,
    content: '',
    bytes: 0,
    baseHash: null,
    modifiedAt: null,
    duplicate: false,
    duplicateOf: null,
    effectiveOrder: null,
    parentMissing: false,
  }
  let stat
  try {
    stat = await lstat(base.absolutePath)
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') {
      base.parentMissing = !(await existsDirectory(base.parentDir))
      base.editable = true
      return base
    }
    return { ...base, editable: false, readable: false, reason: 'stat_error', error: String(error?.message || error) }
  }
  base.exists = true
  base.modifiedAt = stat.mtime.toISOString()
  base.bytes = stat.size
  if (stat.isSymbolicLink()) {
    // DSH itself follows symlinked instruction files, so show the loaded
    // target read-only; the plugin still refuses to edit or delete symlinks.
    let targetStat
    try {
      targetStat = await statOf(base.absolutePath)
    } catch {
      return { ...base, editable: false, readable: false, reason: 'symlink' }
    }
    if (!targetStat.isFile()) {
      return { ...base, editable: false, readable: false, reason: 'symlink' }
    }
    base.bytes = targetStat.size
    if (targetStat.size > maxSourceBytes) {
      return { ...base, editable: false, readable: false, reason: 'symlink' }
    }
    let linkBuffer
    try {
      linkBuffer = await readFile(base.absolutePath)
    } catch {
      return { ...base, editable: false, readable: false, reason: 'symlink' }
    }
    if (linkBuffer.includes(0)) {
      return { ...base, editable: false, readable: false, reason: 'symlink' }
    }
    return {
      ...base,
      editable: false,
      readable: true,
      reason: 'symlink',
      bytes: linkBuffer.length,
      content: linkBuffer.toString('utf8'),
    }
  }
  if (!stat.isFile()) {
    return { ...base, editable: false, readable: false, reason: 'not_file' }
  }
  if (stat.size > maxSourceBytes) {
    return { ...base, editable: false, readable: false, reason: 'too_large' }
  }
  let buffer
  try {
    buffer = await readFile(base.absolutePath)
  } catch (error) {
    return { ...base, editable: false, readable: false, reason: 'read_error', error: String(error?.message || error) }
  }
  if (buffer.includes(0)) {
    return { ...base, editable: false, readable: false, reason: 'binary' }
  }
  return {
    ...base,
    editable: true,
    readable: true,
    content: buffer.toString('utf8'),
    bytes: buffer.length,
    baseHash: sha256(buffer),
  }
}

function assignEffectiveOrder(groups, startOrder = 0) {
  let order = startOrder
  let bytes = 0
  const effective = []
  let duplicates = 0
  for (const group of groups) {
    const firstByContent = new Map()
    for (const file of group) {
      file.duplicate = false
      file.duplicateOf = null
      file.effectiveOrder = null
      if (!file.exists || !file.readable) continue
      const fingerprint = file.content.trim()
      if (firstByContent.has(fingerprint)) {
        file.duplicate = true
        file.duplicateOf = firstByContent.get(fingerprint).displayPath
        duplicates += 1
        continue
      }
      firstByContent.set(fingerprint, file)
      order += 1
      file.effectiveOrder = order
      bytes += file.bytes
      effective.push(file)
    }
  }
  return { order, bytes, effective, duplicates }
}

function mechanismDescription(options = {}) {
  return {
    core: {
      editable: false,
      owner: '@deepseek-ai/dsh-system-prompt',
      noteKey: 'coreReadOnlyNote',
    },
    userGlobal: {
      editable: true,
      files: INSTRUCTION_USER_FILES,
      order: ['$DSH_HOME/AGENTS.md', '$DSH_AGENTS_HOME/AGENTS.md'],
      injection: 'user-role system-reminder baseline message',
    },
    project: {
      editable: true,
      markers: options.markers ?? PROJECT_ROOT_MARKERS,
      baseFiles: INSTRUCTION_BASE_FILES,
      localFiles: INSTRUCTION_LOCAL_FILES,
      fallback: 'cwd',
      injection: 'user-role system-reminder baseline message, project root → session cwd',
    },
    budget: {
      defaultLimitBytes: DEFAULT_INSTRUCTION_BUDGET_BYTES,
      maxSourceBytes: DEFAULT_INSTRUCTION_SOURCE_LIMIT,
      noteKey: 'budgetNote',
    },
    timing: {
      initial: 'first request',
      refresh: 'successful read/write/edit touches or resume; no watcher',
      noteKey: 'timingNote',
    },
  }
}

/**
 * Build the complete instruction-management view for the selected project/cwd.
 */
export async function getInstructionsState(archive, options = {}) {
  const homes = resolveInstructionHomes(options)
  const projects = await discoverInstructionProjects(archive, {
    markers: options.markers ?? PROJECT_ROOT_MARKERS,
  })
  const findProject = root => projects.find(project => normalizeCompare(project.root) === normalizeCompare(root))
  let selectedProject = typeof options.project === 'string' && options.project !== ''
    ? findProject(options.project)
    : null
  if (!selectedProject) selectedProject = projects[0] ?? null
  let selectedCwd = null
  if (selectedProject) {
    const wantedCwd = typeof options.cwd === 'string' ? options.cwd : ''
    const foundCwd = selectedProject.cwds.find(item => normalizeCompare(item.cwd) === normalizeCompare(wantedCwd))
    selectedCwd = foundCwd?.cwd ?? selectedProject.cwds[0]?.cwd ?? selectedProject.root
  }

  const globalFiles = []
  for (const home of ['dsh', 'agents']) {
    globalFiles.push(await readInstructionFile({ scope: 'global', home }, homes, options))
  }
  const globalOrder = assignEffectiveOrder([globalFiles], 0)

  let selected = null
  const projectEffective = []
  let projectDuplicates = 0
  let projectBytes = 0
  let chain = []
  if (selectedProject && selectedCwd) {
    const dirs = instructionAncestorChain(selectedProject.root, selectedCwd)
    const groups = []
    for (const directory of dirs) {
      const relDir = toPosix(path.relative(path.resolve(selectedProject.root), directory))
      const files = []
      for (const fileName of INSTRUCTION_FILES) {
        files.push(await readInstructionFile({
          scope: 'project',
          root: selectedProject.root,
          cwd: selectedCwd,
          directory: relDir,
          fileName,
        }, homes, options))
      }
      groups.push(files)
      chain.push({
        directory: relDir,
        absoluteDirectory: directory,
        isRoot: normalizeCompare(directory) === normalizeCompare(selectedProject.root),
        isCwd: normalizeCompare(directory) === normalizeCompare(selectedCwd),
        files,
      })
    }
    const effective = assignEffectiveOrder(groups, globalOrder.order)
    projectBytes = effective.bytes
    projectDuplicates = effective.duplicates
    projectEffective.push(...effective.effective)
    selected = {
      root: selectedProject.root,
      name: selectedProject.name,
      cwd: selectedCwd,
      cwds: selectedProject.cwds,
      chain,
      bytes: projectBytes,
      overBudget: projectBytes > (options.budgetBytes ?? DEFAULT_INSTRUCTION_BUDGET_BYTES),
    }
  }

  const effectiveFiles = [...globalOrder.effective, ...projectEffective].map(file => ({
    key: file.key,
    order: file.effectiveOrder,
    scope: file.scope,
    displayPath: file.displayPath,
    fileName: file.fileName,
    bytes: file.bytes,
  }))
  const existingFiles = [
    ...globalFiles,
    ...chain.flatMap(entry => entry.files),
  ].filter(file => file.exists)

  return {
    homes: {
      homeDir: homes.homeDir,
      dshHome: homes.dshHome,
      agentsHome: homes.agentsHome,
      dshHomeDisplay: homes.dshHomeDisplay,
      agentsHomeDisplay: homes.agentsHomeDisplay,
    },
    mechanism: mechanismDescription(options),
    global: {
      files: globalFiles,
      bytes: globalOrder.bytes,
      overBudget: globalOrder.bytes > (options.budgetBytes ?? DEFAULT_INSTRUCTION_BUDGET_BYTES),
    },
    projects: projects.map(project => ({
      root: project.root,
      name: project.name,
      sessionCount: project.sessionCount,
      lastAt: project.lastAt,
      cwds: project.cwds,
    })),
    selected,
    effectiveFiles,
    budget: {
      limitBytes: options.budgetBytes ?? DEFAULT_INSTRUCTION_BUDGET_BYTES,
      maxSourceBytes: options.maxSourceBytes ?? DEFAULT_INSTRUCTION_SOURCE_LIMIT,
      globalBytes: globalOrder.bytes,
      projectBytes,
      globalOverBudget: globalOrder.bytes > (options.budgetBytes ?? DEFAULT_INSTRUCTION_BUDGET_BYTES),
      projectOverBudget: projectBytes > (options.budgetBytes ?? DEFAULT_INSTRUCTION_BUDGET_BYTES),
      configurable: true,
    },
    stats: {
      existingFiles: existingFiles.length,
      effectiveFiles: effectiveFiles.length,
      duplicateFiles: globalOrder.duplicates + projectDuplicates,
      globalFiles: globalFiles.filter(file => file.exists).length,
      projectFiles: chain.flatMap(entry => entry.files).filter(file => file.exists).length,
    },
  }
}

async function resolveWritableTarget(input, options = {}) {
  if (!isObject(input)) throw new InstructionError('invalid_target', '缺少要编辑的文件。', 400)
  const homes = resolveInstructionHomes(options)
  if (input.scope === 'global') {
    if (input.home !== 'dsh' && input.home !== 'agents') {
      throw new InstructionError('invalid_target', '未知的用户全局指令根目录。', 400)
    }
    const dir = input.home === 'dsh' ? homes.dshHome : homes.agentsHome
    return {
      target: { scope: 'global', home: input.home },
      absolutePath: path.join(dir, 'AGENTS.md'),
      parentDir: dir,
      displayPath: `${input.home === 'dsh' ? homes.dshHomeDisplay : homes.agentsHomeDisplay}/AGENTS.md`,
    }
  }
  if (input.scope === 'project') {
    const root = typeof input.root === 'string' ? input.root.trim() : ''
    const cwd = typeof input.cwd === 'string' ? input.cwd.trim() : ''
    const directory = typeof input.directory === 'string' ? input.directory : ''
    const fileName = typeof input.fileName === 'string' ? input.fileName : ''
    if (root === '' || cwd === '') throw new InstructionError('invalid_target', '缺少项目或工作目录。', 400)
    if (!INSTRUCTION_FILES.includes(fileName)) {
      throw new InstructionError('invalid_file', '只能编辑 DSH 支持的 AGENTS 指令文件名。', 400)
    }
    const projects = await discoverInstructionProjects(options.archive ?? [], {
      markers: options.markers ?? PROJECT_ROOT_MARKERS,
    })
    const project = projects.find(item => normalizeCompare(item.root) === normalizeCompare(root))
    if (!project) throw new InstructionError('invalid_target', '这个项目不在当前已知的项目列表中。', 400)
    const cwdEntry = project.cwds.find(item => normalizeCompare(item.cwd) === normalizeCompare(cwd))
    if (!cwdEntry) throw new InstructionError('invalid_target', '工作目录不属于这个项目。', 400)
    const chain = instructionAncestorChain(project.root, cwdEntry.cwd)
    const resolvedDir = path.resolve(project.root, directory)
    const matchedDir = chain.find(dir => normalizeCompare(dir) === normalizeCompare(resolvedDir))
    if (!matchedDir) {
      throw new InstructionError('invalid_target', '目录不在项目根到当前工作目录的指令链中。', 400)
    }
    const relDirectory = toPosix(path.relative(path.resolve(project.root), matchedDir))
    return {
      target: {
        scope: 'project',
        root: project.root,
        cwd: cwdEntry.cwd,
        directory: relDirectory,
        fileName,
      },
      absolutePath: path.join(matchedDir, fileName),
      parentDir: matchedDir,
      displayPath: [relDirectory, fileName].filter(Boolean).join('/'),
    }
  }
  throw new InstructionError('invalid_target', '只支持编辑用户全局或项目级 AGENTS 指令文件。', 400)
}

async function statTarget(target) {
  try {
    return await lstat(target.absolutePath)
  } catch (error) {
    if (error?.code === 'ENOENT' || error?.code === 'ENOTDIR') return null
    throw new InstructionError('stat_failed', `无法读取文件状态：${String(error?.message || error)}`, 500)
  }
}

/** Save (create or overwrite) one validated instruction file. */
export async function saveInstructionFile(input, options = {}) {
  if (!isObject(input)) throw new InstructionError('invalid_request', '请求内容不正确。', 400)
  if (typeof input.content !== 'string') throw new InstructionError('invalid_content', '文件内容必须是文本。', 400)
  const maxSourceBytes = options.maxSourceBytes ?? DEFAULT_INSTRUCTION_SOURCE_LIMIT
  const contentBuffer = Buffer.from(input.content, 'utf8')
  if (contentBuffer.length > maxSourceBytes) {
    throw new InstructionError('too_large', `文件超过 ${maxSourceBytes} 字节上限，DSH 不会加载它。`, 413)
  }
  if (contentBuffer.includes(0)) {
    throw new InstructionError('binary_content', '文件内容不能包含空字节。', 400)
  }
  const target = await resolveWritableTarget(input.target, options)
  const stat = await statTarget(target)
  const baseHash = input.baseHash === undefined ? null : input.baseHash
  if (baseHash !== null && (typeof baseHash !== 'string' || !/^[a-f0-9]{64}$/i.test(baseHash))) {
    throw new InstructionError('invalid_base_hash', '文件版本校验值格式不正确。', 400)
  }
  const exists = stat !== null
  if (!exists && input.content.trim() === '') {
    throw new InstructionError('empty_content', '新建指令文件的内容不能为空。', 400)
  }
  if (exists) {
    if (stat.isSymbolicLink()) {
      throw new InstructionError('not_editable', '该文件是符号链接，不能在插件内直接改写。', 409)
    }
    if (!stat.isFile()) {
      throw new InstructionError('not_editable', '目标不是普通文本文件，不能编辑。', 409)
    }
    if (stat.size > maxSourceBytes) {
      throw new InstructionError('too_large', `现有文件超过 ${maxSourceBytes} 字节上限，不能在这里编辑。`, 413)
    }
    let currentBuffer
    try {
      currentBuffer = await readFile(target.absolutePath)
    } catch (error) {
      throw new InstructionError('read_failed', `无法读取当前文件：${String(error?.message || error)}`, 500)
    }
    if (baseHash === null) {
      throw new InstructionError('conflict', '文件已存在，需要先载入最新版本再保存。', 409)
    }
    if (baseHash.toLowerCase() !== sha256(currentBuffer).toLowerCase()) {
      throw new InstructionError('conflict', '文件已被其他程序修改，请刷新后重新编辑。', 409)
    }
  } else if (baseHash !== null) {
    throw new InstructionError('conflict', '文件已被其他程序删除或移动，请刷新后重试。', 409)
  }
  if (!exists) {
    try {
      await mkdir(target.parentDir, { recursive: true })
    } catch (error) {
      throw new InstructionError('write_failed', `无法创建目录：${String(error?.message || error)}`, 500)
    }
  }
  try {
    await writeFile(target.absolutePath, contentBuffer)
  } catch (error) {
    throw new InstructionError('write_failed', `保存失败：${String(error?.message || error)}`, 500)
  }
  const after = await statTarget(target)
  return {
    saved: true,
    created: !exists,
    target: target.target,
    displayPath: target.displayPath,
    bytes: contentBuffer.length,
    baseHash: sha256(contentBuffer),
    modifiedAt: after?.mtime?.toISOString() ?? null,
  }
}

/** Delete one validated instruction file, guarded by its current hash. */
export async function deleteInstructionFile(input, options = {}) {
  if (!isObject(input)) throw new InstructionError('invalid_request', '请求内容不正确。', 400)
  const baseHash = input.baseHash
  if (typeof baseHash !== 'string' || !/^[a-f0-9]{64}$/i.test(baseHash)) {
    throw new InstructionError('invalid_base_hash', '删除前需要提供当前文件版本校验值。', 400)
  }
  const target = await resolveWritableTarget(input.target, options)
  const stat = await statTarget(target)
  if (stat === null) throw new InstructionError('not_found', '文件不存在，可能已被其他程序删除。', 404)
  if (stat.isSymbolicLink()) throw new InstructionError('not_editable', '该文件是符号链接，不能在插件内删除。', 409)
  if (!stat.isFile()) throw new InstructionError('not_editable', '目标不是普通文件，不能删除。', 409)
  let currentBuffer
  try {
    currentBuffer = await readFile(target.absolutePath)
  } catch (error) {
    throw new InstructionError('read_failed', `无法读取当前文件：${String(error?.message || error)}`, 500)
  }
  if (baseHash.toLowerCase() !== sha256(currentBuffer).toLowerCase()) {
    throw new InstructionError('conflict', '文件已被其他程序修改，请刷新后再删除。', 409)
  }
  try {
    await unlink(target.absolutePath)
  } catch (error) {
    throw new InstructionError('delete_failed', `删除失败：${String(error?.message || error)}`, 500)
  }
  return { deleted: true, target: target.target, displayPath: target.displayPath }
}
