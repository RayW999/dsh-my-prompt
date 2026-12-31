/** Lightweight release checks that do not need a running DSH. */

import { access, readFile, readdir } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'
import { en, zh } from '../src/client/locales.js'
import { duplicatePromptGroups, loadPacksFromDirectory } from '../src/host/packs.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const required = [
  'package.json',
  'cordis.patch.yml',
  'index.js',
  'client.js',
  'src/host/archive.js',
  'src/host/annotations.js',
  'src/host/library.js',
  'src/host/packs.js',
  'src/host/storage.js',
  'src/host/export.js',
  'src/client/App.jsx',
  'src/client/HiddenManager.jsx',
  'src/client/LibraryApp.jsx',
  'src/client/LibraryCard.jsx',
  'src/client/LibraryEditor.jsx',
  'src/client/PackBrowser.jsx',
  'src/client/index.jsx',
  'src/client/styles.js',
  'locale/zh.json',
  'locale/en.json',
  'assets/icon.png',
  'README.md',
  'README.zh-CN.md',
  'ROADMAP.md',
  'docs/DETAIL.md',
  'LICENSE',
]
for (const file of required) await access(join(root, file))

const pkg = JSON.parse(await readFile(join(root, 'package.json'), 'utf8'))
if (pkg.name !== 'dsh-my-prompt') throw new Error('package name must be dsh-my-prompt')
if (pkg.type !== 'module') throw new Error('package must be ESM')
if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') throw new Error('missing dsh.bundle.patch')
if (pkg.dsh?.client?.platform !== 'web') throw new Error('missing web client manifest')
for (const entry of ['.', './client', './locale/*.json', './icon', './package.json']) {
  if (!pkg.exports?.[entry]) throw new Error(`missing export ${entry}`)
}
if (!Array.isArray(pkg.files) || !pkg.files.includes('content')) throw new Error('package files must include content')

const zhKeys = Object.keys(zh).sort()
const enKeys = Object.keys(en).sort()
const missingZh = enKeys.filter(key => !(key in zh))
const missingEn = zhKeys.filter(key => !(key in en))
if (missingZh.length > 0 || missingEn.length > 0) {
  throw new Error(`locale mismatch: missing in zh [${missingZh.join(', ')}], missing in en [${missingEn.join(', ')}]`)
}

// Collect literal t('key') calls from client source and ensure both locales know them.
const sourceDir = join(root, 'src', 'client')
const used = new Set()
for (const name of await readdir(sourceDir)) {
  if (!/\.(jsx|js)$/.test(name)) continue
  const source = await readFile(join(sourceDir, name), 'utf8')
  for (const match of source.matchAll(/\bt\('([^']+)'\)/g)) used.add(match[1])
}
const unknownKeys = [...used].filter(key => !(key in zh) || !(key in en))
if (unknownKeys.length > 0) throw new Error(`unknown locale keys: ${unknownKeys.join(', ')}`)

// Ensure the generated browser bundle is a loadable module-loader factory.
const bundle = await readFile(join(root, 'client.js'), 'utf8')
if (!bundle.includes("window.__ModuleLoader__.load(") || !bundle.includes("id: 'dsh-my-prompt'")) {
  throw new Error('client.js is not a DSH module loader bundle')
}
let loaded = null
const sandbox = {
  window: { __ModuleLoader__: { load(spec) { loaded = spec } } },
  console,
  setTimeout,
  clearTimeout,
}
vm.runInNewContext(bundle, sandbox, { filename: 'client.js' })
if (!loaded || loaded.id !== 'dsh-my-prompt') throw new Error('client bundle did not register its module id')
const reactStub = {
  createElement() {},
  useState() {},
  useEffect() {},
  useMemo() {},
  useRef() {},
  useCallback() {},
  useSyncExternalStore(_subscribe, getSnapshot) { return getSnapshot() },
  Fragment: 'react.fragment',
}
const plugin = loaded.factory(name => {
  if (name === 'react') return reactStub
  throw new Error(`unexpected browser dependency: ${name}`)
})
if (!plugin?.apply || !Array.isArray(plugin.inject)) throw new Error('client plugin factory returned an invalid plugin')
const registered = []
plugin.apply({
  effect(fn) { fn() },
  locale: { register() {}, bind() { return key => key } },
  uiSession: { registerPendingInteraction() { return () => {} } },
  slots: {
    inject(_name, fn) { return fn() },
    register(options, component) { registered.push({ ...options, component: typeof component }) },
  },
  get() { return undefined },
})
if (!registered.some(item => item.name === 'main' && item.key === 'my-prompt')) throw new Error('main slot was not registered')
if (!registered.some(item => item.name === 'sidebar.panellist' && item.id === 'my-prompt')) throw new Error('sidebar entry was not registered')
if (registered.filter(item => item.name === 'main').length !== 1) throw new Error('only one main slot should be registered')
if (registered.filter(item => item.name === 'sidebar.panellist').length !== 1) throw new Error('only one sidebar entry should be registered')
if (!registered.some(item => item.name === 'conversation.input.right' && item.id === 'my-prompt-optimize')) {
  throw new Error('composer optimizer trigger was not registered')
}
if (!registered.some(item => item.name === 'conversation.input.right' && item.id === 'my-prompt-picker')) {
  throw new Error('composer saved-prompt picker was not registered')
}
if (!registered.some(item => item.name === 'conversation.composer' && typeof item.select === 'function')) {
  throw new Error('composer optimizer panel was not registered')
}

const loadedPacks = await loadPacksFromDirectory()
if (loadedPacks.warnings.length > 0) throw new Error(`curated pack validation failed: ${loadedPacks.warnings.join('; ')}`)
if (loadedPacks.packs.size === 0) throw new Error('no curated packs found')
for (const pack of loadedPacks.packs.values()) {
  if (pack.language !== 'zh') throw new Error(`pack ${pack.id} must be Chinese-only`)
  if (!pack.source || !pack.source.repository || !pack.source.license) {
    throw new Error(`pack ${pack.id} must include source attribution`)
  }
}
const duplicateGroups = duplicatePromptGroups(loadedPacks.packs)
if (duplicateGroups.length > 0) {
  throw new Error(`duplicate prompt texts across packs: ${duplicateGroups
    .slice(0, 5)
    .map(group => group.map(entry => `${entry.packId}/${entry.itemId}`).join(' | '))
    .join('; ')}`)
}

process.stdout.write(`Checks passed: ${required.length} required files, ${zhKeys.length} locale keys, ${used.size} referenced strings, client bundle ${Buffer.byteLength(bundle, 'utf8')} bytes.\n`)
