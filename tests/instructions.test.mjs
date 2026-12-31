import assert from 'node:assert/strict'
import { mkdtemp, mkdir, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import test from 'node:test'
import {
  InstructionError,
  deleteInstructionFile,
  discoverInstructionProjects,
  findProjectRoot,
  getInstructionsState,
  saveInstructionFile,
} from '../src/host/instructions.js'

async function fixture() {
  const root = await mkdtemp(path.join(tmpdir(), 'dsh-my-prompt-instr-'))
  const home = path.join(root, 'home')
  const dshHome = path.join(home, '.dsh')
  const project = path.join(root, 'project')
  const app = path.join(project, 'packages', 'app')
  await mkdir(path.join(project, '.git'), { recursive: true })
  await mkdir(app, { recursive: true })
  await mkdir(dshHome, { recursive: true })
  await writeFile(path.join(dshHome, 'AGENTS.md'), '# DSH global\nBe careful.\n')
  await writeFile(path.join(project, 'AGENTS.md'), '# Root rules\nKeep tests green.\n')
  await writeFile(path.join(project, 'CLAUDE.md'), '# Root rules\nKeep tests green.\n')
  await writeFile(path.join(project, 'AGENTS.local.md'), '# Local root\n')
  await writeFile(path.join(app, 'AGENTS.md'), '# App rules\nUse the app conventions.\n')
  const archive = new Map([
    ['s1', { id: 's1', cwd: app, lastAt: 100, prompts: [] }],
    ['s2', { id: 's2', cwd: project, lastAt: 50, prompts: [] }],
  ])
  const options = { homeDir: home, env: {}, archive }
  return { root, home, dshHome, project, app, archive, options }
}

test('instruction roots resolve env overrides and home defaults', async () => {
  const { resolveInstructionHomes } = await import('../src/host/instructions.js')
  const defaults = resolveInstructionHomes({ homeDir: 'C:/Users/Example', env: {} })
  assert.equal(defaults.dshHome, path.resolve('C:/Users/Example/.dsh'))
  assert.equal(defaults.agentsHome, path.resolve('C:/Users/Example/.agents'))
  const custom = resolveInstructionHomes({
    homeDir: 'C:/Users/Example',
    env: { DSH_HOME: 'D:/dsh-home', DSH_AGENTS_HOME: 'D:/shared-agents' },
  })
  assert.equal(custom.dshHome, path.resolve('D:/dsh-home'))
  assert.equal(custom.agentsHome, path.resolve('D:/shared-agents'))
})

test('findProjectRoot uses .git and falls back to cwd when no marker exists', async () => {
  const { root, project, app } = await fixture()
  try {
    assert.equal(await findProjectRoot(app), project)
    const bare = path.join(root, 'bare', 'nested')
    await mkdir(bare, { recursive: true })
    assert.equal(await findProjectRoot(bare), bare)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('discovers projects and cwds from archive sessions', async () => {
  const { root, project, app, archive, options } = await fixture()
  try {
    const projects = await discoverInstructionProjects(archive, options)
    assert.equal(projects.length, 1)
    assert.equal(projects[0].root, project)
    assert.equal(projects[0].sessionCount, 2)
    assert.deepEqual(projects[0].cwds.map(item => item.cwd), [app, project])
    assert.equal(projects[0].cwds[0].sessionCount, 1)
    assert.equal(projects[0].cwds[0].lastAt, 100)
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('builds global and project chains with DSH ordering, dedupe and effective order', async () => {
  const { root, project, app, archive, options } = await fixture()
  try {
    const state = await getInstructionsState(archive, { ...options, project, cwd: app })
    assert.equal(state.global.files.length, 2)
    assert.equal(state.global.files[0].displayPath, '~/.dsh/AGENTS.md')
    assert.equal(state.global.files[0].exists, true)
    assert.match(state.global.files[0].content, /DSH global/)
    assert.equal(state.global.files[1].displayPath, '~/.agents/AGENTS.md')
    assert.equal(state.global.files[1].exists, false)
    assert.equal(state.global.files[1].editable, true)

    assert.equal(state.projects.length, 1)
    assert.equal(state.selected.root, project)
    assert.equal(state.selected.cwd, app)
    assert.deepEqual(state.selected.chain.map(entry => entry.directory), ['', 'packages', 'packages/app'])
    assert.equal(state.selected.chain[0].isRoot, true)
    assert.equal(state.selected.chain[2].isCwd, true)
    assert.equal(state.selected.chain[0].files.length, 4)

    const rootAgents = state.selected.chain[0].files.find(file => file.fileName === 'AGENTS.md')
    const rootClaude = state.selected.chain[0].files.find(file => file.fileName === 'CLAUDE.md')
    const rootLocal = state.selected.chain[0].files.find(file => file.fileName === 'AGENTS.local.md')
    const nestedAgents = state.selected.chain[2].files.find(file => file.fileName === 'AGENTS.md')
    assert.equal(rootAgents.effectiveOrder, 2)
    assert.equal(rootAgents.duplicate, false)
    assert.equal(rootClaude.duplicate, true)
    assert.equal(rootClaude.duplicateOf, 'AGENTS.md')
    assert.equal(rootClaude.effectiveOrder, null)
    assert.equal(rootLocal.effectiveOrder, 3)
    assert.equal(nestedAgents.effectiveOrder, 4)
    assert.deepEqual(state.effectiveFiles.map(file => file.order), [1, 2, 3, 4])
    assert.equal(state.effectiveFiles[0].displayPath, '~/.dsh/AGENTS.md')
    assert.equal(state.stats.duplicateFiles, 1)
    assert.equal(state.budget.limitBytes, 65536)
    assert.equal(state.budget.globalOverBudget, false)
    assert.equal(state.budget.projectOverBudget, false)

    // A second cwd in the same project selects a shorter chain.
    const rootState = await getInstructionsState(archive, { ...options, project, cwd: project })
    assert.equal(rootState.selected.cwd, project)
    assert.deepEqual(rootState.selected.chain.map(entry => entry.directory), [''])
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('creates and edits only validated instruction targets with hash concurrency checks', async () => {
  const { root, home, dshHome, project, app, archive, options } = await fixture()
  try {
    // Creating the shared-global file also creates its missing .agents root.
    const createdGlobal = await saveInstructionFile({
      target: { scope: 'global', home: 'agents' },
      content: '# Shared agents\nGlobal rule.\n',
      baseHash: null,
    }, options)
    assert.equal(createdGlobal.created, true)
    assert.equal(await readFile(path.join(home, '.agents', 'AGENTS.md'), 'utf8'), '# Shared agents\nGlobal rule.\n')

    const stateBefore = await getInstructionsState(archive, { ...options, project, cwd: app })
    const rootFile = stateBefore.selected.chain[0].files.find(file => file.fileName === 'AGENTS.md')
    assert.equal(rootFile.editable, true)
    const saved = await saveInstructionFile({
      target: rootFile.target,
      content: '# Root rules v2\nKeep tests green and reviewable.\n',
      baseHash: rootFile.baseHash,
    }, options)
    assert.equal(saved.created, false)
    assert.notEqual(saved.baseHash, rootFile.baseHash)
    assert.equal(await readFile(path.join(project, 'AGENTS.md'), 'utf8'), '# Root rules v2\nKeep tests green and reviewable.\n')

    // Stale hash and missing hash are both rejected as conflicts.
    await assert.rejects(
      () => saveInstructionFile({ target: rootFile.target, content: 'stale write', baseHash: rootFile.baseHash }, options),
      error => error instanceof InstructionError && error.code === 'conflict' && error.status === 409,
    )
    await assert.rejects(
      () => saveInstructionFile({ target: rootFile.target, content: 'no base', baseHash: null }, options),
      error => error.code === 'conflict',
    )
    assert.equal(await readFile(path.join(project, 'AGENTS.md'), 'utf8'), '# Root rules v2\nKeep tests green and reviewable.\n')

    // New local overlay in a nested directory is allowed.
    const createdLocal = await saveInstructionFile({
      target: { scope: 'project', root: project, cwd: app, directory: 'packages/app', fileName: 'CLAUDE.local.md' },
      content: '# Nested local\n',
      baseHash: null,
    }, options)
    assert.equal(createdLocal.created, true)
    assert.equal(await readFile(path.join(app, 'CLAUDE.local.md'), 'utf8'), '# Nested local\n')

    // Invalid names, directories outside the chain and unknown projects/cwds are rejected.
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'project', root: project, cwd: app, directory: '', fileName: 'README.md' },
        content: 'nope',
        baseHash: null,
      }, options),
      error => error.code === 'invalid_file',
    )
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'project', root: project, cwd: app, directory: 'packages/other', fileName: 'AGENTS.md' },
        content: 'nope',
        baseHash: null,
      }, options),
      error => error.code === 'invalid_target',
    )
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'project', root: project, cwd: app, directory: 'packages/app', fileName: 'AGENTS.local.md' },
        content: '   \r\n',
        baseHash: null,
      }, options),
      error => error.code === 'empty_content' && error.status === 400,
    )
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'project', root: path.join(root, 'unknown'), cwd: app, directory: '', fileName: 'AGENTS.md' },
        content: 'nope',
        baseHash: null,
      }, options),
      error => error.code === 'invalid_target',
    )
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'project', root: project, cwd: dshHome, directory: '', fileName: 'AGENTS.md' },
        content: 'nope',
        baseHash: null,
      }, options),
      error => error.code === 'invalid_target',
    )
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'global', home: 'dsh' },
        content: 'x'.repeat(21),
        baseHash: null,
      }, { ...options, maxSourceBytes: 20 }),
      error => error.code === 'too_large' && error.status === 413,
    )
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('rejects non-regular files and guards deletion with the current hash', async () => {
  const { root, project, app, archive, options } = await fixture()
  try {
    // A directory using a candidate name is visible but not editable.
    await mkdir(path.join(app, 'AGENTS.local.md'))
    const state = await getInstructionsState(archive, { ...options, project, cwd: app })
    const directoryCandidate = state.selected.chain[2].files.find(file => file.fileName === 'AGENTS.local.md')
    assert.equal(directoryCandidate.exists, true)
    assert.equal(directoryCandidate.editable, false)
    assert.equal(directoryCandidate.reason, 'not_file')
    await assert.rejects(
      () => saveInstructionFile({
        target: { scope: 'project', root: project, cwd: app, directory: 'packages/app', fileName: 'AGENTS.local.md' },
        content: 'cannot replace directory',
        baseHash: null,
      }, options),
      error => error.code === 'not_editable',
    )

    const filePath = path.join(app, 'CLAUDE.md')
    await writeFile(filePath, '# Delete me\n')
    const before = await getInstructionsState(archive, { ...options, project, cwd: app })
    const target = before.selected.chain[2].files.find(file => file.fileName === 'CLAUDE.md')
    await assert.rejects(
      () => deleteInstructionFile({ target: target.target, baseHash: '0'.repeat(64) }, options),
      error => error.code === 'conflict' && error.status === 409,
    )
    assert.equal((await stat(filePath)).isFile(), true)
    const deleted = await deleteInstructionFile({ target: target.target, baseHash: target.baseHash }, options)
    assert.equal(deleted.deleted, true)
    await assert.rejects(
      () => deleteInstructionFile({ target: target.target, baseHash: target.baseHash }, options),
      error => error.code === 'not_found' && error.status === 404,
    )
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})

test('collapses empty duplicates and exposes symlinked instructions read-only', async (t) => {
  const { root, project, app, archive, options } = await fixture()
  try {
    // Empty files still load a heading, so the first empty candidate wins and
    // later whitespace-only siblings dedupe behind it.
    await writeFile(path.join(app, 'CLAUDE.md'), '')
    await writeFile(path.join(app, 'AGENTS.local.md'), '  \r\n\t ')

    const shared = path.join(project, 'shared-guide.md')
    await writeFile(shared, '# Shared guide\nLoaded through a symlink.\n')
    const linkPath = path.join(app, 'CLAUDE.local.md')
    let symlinkAvailable = true
    try {
      await symlink(shared, linkPath, 'file')
    } catch {
      symlinkAvailable = false
    }

    const state = await getInstructionsState(archive, options)
    const appDir = state.selected.chain.find(entry => entry.isCwd)
    const emptyFirst = appDir.files.find(file => file.fileName === 'CLAUDE.md')
    const emptySecond = appDir.files.find(file => file.fileName === 'AGENTS.local.md')
    assert.equal(emptyFirst.exists, true)
    assert.equal(emptyFirst.duplicate, false)
    assert.equal(typeof emptyFirst.effectiveOrder, 'number')
    assert.equal(emptySecond.exists, true)
    assert.equal(emptySecond.duplicate, true)
    assert.equal(emptySecond.duplicateOf, emptyFirst.displayPath)
    assert.equal(emptySecond.effectiveOrder, null)

    if (!symlinkAvailable) {
      t.diagnostic('file symlinks are unavailable in this environment; skipped symlink display assertions')
      return
    }
    const link = appDir.files.find(file => file.fileName === 'CLAUDE.local.md')
    assert.equal(link.exists, true)
    assert.equal(link.readable, true)
    assert.equal(link.editable, false)
    assert.equal(link.reason, 'symlink')
    assert.match(link.content, /Shared guide/)
    assert.equal(typeof link.effectiveOrder, 'number')

    await assert.rejects(
      () => saveInstructionFile({
        target: link.target,
        content: 'overwrite through link',
        baseHash: null,
      }, options),
      error => error instanceof InstructionError && error.code === 'not_editable' && error.status === 409,
    )
    await assert.rejects(
      () => deleteInstructionFile({ target: link.target, baseHash: 'a'.repeat(64) }, options),
      error => error.code === 'not_editable' && error.status === 409,
    )
    assert.equal(await readFile(shared, 'utf8'), '# Shared guide\nLoaded through a symlink.\n')
  } finally {
    await rm(root, { recursive: true, force: true })
  }
})
