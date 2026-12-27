#!/usr/bin/env node
/**
 * Report where dsh-my-prompt is currently published.
 *
 * npm is the release source of truth. The DSH built-in market reads
 * awesome-dsh-plugin's catalog (the live plugins.json and the npm
 * dsh-plugin-catalog package), whose version comes from the upstream npm probe
 * cache. That cache is refreshed by the upstream daily workflow, not by our
 * publish or by upstream push builds. This command makes that distinction
 * visible so a release is never reported as "market updated" before the
 * catalog actually carries the new version.
 */

import { gunzipSync } from 'node:zlib'
import { readFile, readdir, stat } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

export const PACKAGE_NAME = 'dsh-my-prompt'
export const REGISTRY = 'https://registry.npmjs.org'
export const MIRROR = 'https://registry.npmmirror.com'
export const LIVE_CATALOG_URL = 'https://awesome-dsh-plugin.com/plugins.json'
export const CATALOG_PACKAGE = 'dsh-plugin-catalog'
export const AWESOME_LISTING_URL = 'https://raw.githubusercontent.com/awesome-dsh-plugin/awesome-dsh-plugin/main/data/plugins/RayW999__dsh-my-prompt.yml'
export const SKILLPIE_INDEX_URL = 'https://skillpie.cn/api/plugins/index.json'
export const GITHUB_REPO_API = 'https://api.github.com/repos/RayW999/dsh-my-prompt'
export const GITHUB_README_URL = 'https://raw.githubusercontent.com/RayW999/dsh-my-prompt/main/README.md'
export const GITHUB_README_ZH_URL = 'https://raw.githubusercontent.com/RayW999/dsh-my-prompt/main/README.zh-CN.md'

const GITHUB_NARRATIVE_TERMS = ['deepseek harness', 'search', 'duplicate', 'saved', 'pack', 'optimi']

const CLI_TIMEOUT_MS = 30_000
const CATALOG_TIMEOUT_MS = 120_000

/** Return the catalog record for a package from an awesome catalog payload. */
export function findCatalogPlugin(catalog, packageName = PACKAGE_NAME) {
  const list = Array.isArray(catalog?.plugins) ? catalog.plugins : Array.isArray(catalog) ? catalog : []
  const item = list.find(entry => entry && (entry.name === packageName || entry.npm === packageName))
  return item
    ? {
        name: item.name ?? null,
        npm: item.npm ?? null,
        version: typeof item.version === 'string' ? item.version : null,
        downloads: typeof item.downloads === 'number' ? item.downloads : null,
      }
    : null
}

/** Find a package object by name/package field in an arbitrary JSON payload. */
export function findPackageObject(value, packageName = PACKAGE_NAME, depth = 0) {
  if (!value || typeof value !== 'object' || depth > 10) return null
  if (!Array.isArray(value) && (value.package === packageName || value.name === packageName || value.id === packageName)) {
    return value
  }
  for (const child of Array.isArray(value) ? value : Object.values(value)) {
    const hit = findPackageObject(child, packageName, depth + 1)
    if (hit) return hit
  }
  return null
}

/** Read one file from a gzip-compressed tar archive (npm tarball layout). */
export function extractTarEntry(gzipBuffer, targetPath) {
  const buffer = gunzipSync(gzipBuffer)
  const target = targetPath.replace(/^\.\//, '')
  let offset = 0
  while (offset + 512 <= buffer.length) {
    const header = buffer.subarray(offset, offset + 512)
    if (header.every(byte => byte === 0)) break
    const name = header.subarray(0, 100).toString('utf8').split('\0')[0]
    const prefix = header.subarray(345, 500).toString('utf8').split('\0')[0]
    const fullName = (prefix ? `${prefix}/${name}` : name).replace(/^\.\//, '')
    const size = Number.parseInt(header.subarray(124, 136).toString('ascii').split('\0')[0].trim() || '0', 8)
    if (!Number.isFinite(size) || size < 0) throw new Error(`invalid tar entry size for ${fullName}`)
    const start = offset + 512
    if (fullName === target) return buffer.subarray(start, start + size)
    offset = start + Math.ceil(size / 512) * 512
  }
  return null
}

/** npm is blocking; downstream channels gate only with --strict. */
export function exitCodeFor({ npmOk, downstreamOk, strict = false, npmOnly = false }) {
  if (!npmOk) return 1
  if (npmOnly) return 0
  if (strict && !downstreamOk) return 1
  return 0
}

/** Feature-narrative sanity check for the GitHub About description. */
export function githubNarrativeProblems(description) {
  const text = String(description ?? '').toLowerCase()
  return GITHUB_NARRATIVE_TERMS.filter(term => !text.includes(term))
}

async function fetchBuffer(url, timeoutMs = CLI_TIMEOUT_MS) {
  let lastError = null
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(timeoutMs),
        headers: { accept: 'application/json, text/plain, */*', 'user-agent': 'dsh-my-prompt-release-status' },
      })
      if (!response.ok) {
        const error = new Error(`HTTP ${response.status} from ${url}`)
        error.status = response.status
        if (response.status < 500) throw error
        lastError = error
      } else {
        return {
          buffer: Buffer.from(await response.arrayBuffer()),
          lastModified: response.headers.get('last-modified'),
          etag: response.headers.get('etag'),
        }
      }
    } catch (error) {
      lastError = error
      if (error.status && error.status < 500) throw error
    }
    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, attempt * 600))
  }
  throw lastError
}

async function fetchJson(url, timeoutMs = CLI_TIMEOUT_MS) {
  const { buffer } = await fetchBuffer(url, timeoutMs)
  return JSON.parse(buffer.toString('utf8'))
}

async function checkNpmRegistry(expected) {
  const packument = await fetchJson(`${REGISTRY}/${PACKAGE_NAME}`)
  const version = typeof packument['dist-tags']?.latest === 'string' ? packument['dist-tags'].latest : null
  return {
    state: version === expected ? 'ok' : version === null ? 'missing' : 'stale',
    version,
    publishedAt: version ? packument.time?.[version] ?? null : null,
  }
}

async function checkNpmMirror(expected) {
  const latest = await fetchJson(`${MIRROR}/${PACKAGE_NAME}/latest`, 20_000)
  const version = typeof latest.version === 'string' ? latest.version : null
  return {
    state: version === expected ? 'ok' : version === null ? 'missing' : 'stale',
    version,
  }
}

async function checkAwesomeListing() {
  const { buffer } = await fetchBuffer(AWESOME_LISTING_URL)
  const text = buffer.toString('utf8')
  const present = text.includes('url: https://github.com/RayW999/dsh-my-prompt')
    && text.includes('name: RayW999/dsh-my-prompt')
  return { state: present ? 'ok' : 'missing', present }
}

async function checkAwesomeCatalog(expected) {
  const { buffer, lastModified, etag } = await fetchBuffer(LIVE_CATALOG_URL, CATALOG_TIMEOUT_MS)
  const catalog = JSON.parse(buffer.toString('utf8'))
  const entry = findCatalogPlugin(catalog)
  return {
    state: !entry ? 'missing' : entry.version === expected ? 'ok' : 'stale',
    entryVersion: entry?.version ?? null,
    catalogUpdated: typeof catalog?.updated === 'string' ? catalog.updated : null,
    catalogCount: Array.isArray(catalog?.plugins) ? catalog.plugins.length : null,
    lastModified,
    etag,
  }
}

async function checkNpmCatalog(expected) {
  const meta = await fetchJson(`${REGISTRY}/${CATALOG_PACKAGE}/latest`)
  const packageVersion = typeof meta.version === 'string' ? meta.version : null
  const tarball = typeof meta.dist?.tarball === 'string' ? meta.dist.tarball : null
  if (!tarball) return { state: 'error', packageVersion, entryVersion: null, error: 'catalog package has no tarball URL' }
  const { buffer } = await fetchBuffer(tarball, CATALOG_TIMEOUT_MS)
  const entryBuffer = extractTarEntry(buffer, 'package/plugins.json')
  if (!entryBuffer) return { state: 'error', packageVersion, entryVersion: null, error: 'package/plugins.json missing from tarball' }
  const catalog = JSON.parse(entryBuffer.toString('utf8'))
  const entry = findCatalogPlugin(catalog)
  return {
    state: !entry ? 'missing' : entry.version === expected ? 'ok' : 'stale',
    packageVersion,
    entryVersion: entry?.version ?? null,
    tarball,
  }
}

async function checkSkillPie(expected) {
  const index = await fetchJson(SKILLPIE_INDEX_URL, CLI_TIMEOUT_MS)
  const entry = findPackageObject(index)
  if (!entry) return { state: 'inactive', listed: false, version: null }
  const version = typeof entry.version === 'string' ? entry.version : null
  return {
    state: version === expected ? 'ok' : 'stale',
    listed: true,
    version,
  }
}

async function checkLocalMarketCache(expected) {
  const directory = join(homedir(), '.dsh', 'dsh-market', 'catalog-served', 'v1')
  let names = []
  try {
    names = (await readdir(directory)).filter(name => name.endsWith('.json'))
  } catch {
    return { state: 'skipped', version: null, checkedAt: null, file: null }
  }
  if (names.length === 0) return { state: 'skipped', version: null, checkedAt: null, file: null }
  const files = []
  for (const name of names) {
    const path = join(directory, name)
    try {
      const info = await stat(path)
      files.push({ path, name, mtimeMs: info.mtimeMs })
    } catch {
      // Ignore a cache file that disappeared during the scan.
    }
  }
  files.sort((a, b) => b.mtimeMs - a.mtimeMs)
  for (const file of files) {
    try {
      const catalog = JSON.parse(await readFile(file.path, 'utf8'))
      const entry = findCatalogPlugin(catalog?.data ?? catalog)
      if (entry) {
        return {
          state: entry.version === expected ? 'ok' : 'stale',
          version: entry.version,
          checkedAt: new Date(file.mtimeMs).toISOString(),
          file: file.path,
        }
      }
    } catch {
      // A corrupt or partially written cache is informational only.
    }
  }
  return { state: 'stale', version: null, checkedAt: null, file: files[0]?.path ?? null }
}

async function checkGithubRepository() {
  const repo = await fetchJson(GITHUB_REPO_API)
  const description = typeof repo.description === 'string' ? repo.description : ''
  const missing = githubNarrativeProblems(description)
  return {
    state: missing.length === 0 ? 'ok' : 'stale',
    description,
    missing,
  }
}

async function checkGithubReadmes(expected) {
  const [englishBuffer, chineseBuffer] = await Promise.all([
    fetchBuffer(GITHUB_README_URL).then(result => result.buffer),
    fetchBuffer(GITHUB_README_ZH_URL).then(result => result.buffer),
  ])
  const english = englishBuffer.toString('utf8')
  const chinese = chineseBuffer.toString('utf8')
  const englishOk = english.includes(`Status: ${expected}`)
    && english.includes(`dsh-my-prompt@${expected}`)
    && english.includes('Merge duplicates')
    && english.includes('Search scope')
  const chineseOk = chinese.includes(`当前版本 \`${expected}\``)
    && chinese.includes(`dsh-my-prompt@${expected}`)
    && chinese.includes('合并重复')
    && chinese.includes('搜索范围')
  return {
    state: englishOk && chineseOk ? 'ok' : 'stale',
    english: englishOk,
    chinese: chineseOk,
  }
}

async function checkGithubRelease(expected) {
  let release
  try {
    release = await fetchJson(`${GITHUB_REPO_API}/releases/latest`)
  } catch (error) {
    if (error?.status === 404) return { state: 'missing', tag: null, url: null, publishedAt: null }
    throw error
  }
  const tag = typeof release.tag_name === 'string'
    ? release.tag_name
    : typeof release.name === 'string' ? release.name : null
  const expectedTag = `v${expected}`
  return {
    state: tag === expectedTag || tag === expected ? 'ok' : tag === null ? 'missing' : 'stale',
    tag,
    expectedTag,
    url: typeof release.html_url === 'string' ? release.html_url : null,
    publishedAt: typeof release.published_at === 'string' ? release.published_at : null,
  }
}

function parseArgs(argv) {
  const options = { strict: false, npmOnly: false, json: false, help: false, version: null }
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index]
    if (arg === '--strict') options.strict = true
    else if (arg === '--npm-only') options.npmOnly = true
    else if (arg === '--json') options.json = true
    else if (arg === '--help' || arg === '-h') options.help = true
    else if (arg === '--version') {
      options.version = argv[index + 1] ?? null
      index += 1
    } else {
      throw new Error(`unknown argument: ${arg}`)
    }
  }
  return options
}

function printHelp() {
  process.stdout.write(`${[
    'Usage: node scripts/release-status.mjs [options]',
    '',
    'Reports npm, DSH market catalog and listing channels for dsh-my-prompt.',
    'Default exit code: 0 when npm latest equals the expected version, 1 otherwise.',
    '',
    'Options:',
    '  --version <x.y.z>  Expected version (default: package.json version)',
    '  --npm-only        Check only npm registry metadata (fast publish gate)',
    '  --strict          Exit 1 unless all active distribution channels match',
    '  --json            Print machine-readable JSON on stdout',
    '  --help            Show this help',
    '',
    'DSH market versions come from awesome-dsh-plugin daily npm probes; after a',
    'release that happens after the probe starts, --strict stays red until the',
    'upstream catalog catches up. See docs/RELEASE_RUNBOOK.md.',
  ].join('\n')}\n`)
}

function explain(key, check, expected) {
  switch (key) {
    case 'npmRegistry':
      return check.state === 'ok'
        ? `latest ${check.version}${check.publishedAt ? `, published ${check.publishedAt}` : ''}`
        : `latest is ${check.version ?? 'unknown'}, expected ${expected}`
    case 'npmMirror':
      return check.state === 'ok' ? check.version : `latest is ${check.version ?? 'unknown'}; mirror sync may lag`
    case 'awesomeListing':
      return check.present ? 'listed (versionless entry exists)' : 'listing entry not found'
    case 'awesomeCatalog':
      return check.state === 'ok'
        ? `entry ${check.entryVersion} (catalog updated ${check.catalogUpdated ?? 'unknown'})`
        : `entry is ${check.entryVersion ?? 'missing'}, expected ${expected} (catalog updated ${check.catalogUpdated ?? 'unknown'}). `
          + 'Upstream probes npm daily; push builds reuse the npm probe cache. Wait for the next probe or a maintainer targeted refresh.'
    case 'npmCatalog':
      return check.state === 'ok'
        ? `${CATALOG_PACKAGE}@${check.packageVersion} carries ${check.entryVersion}`
        : `${CATALOG_PACKAGE}@${check.packageVersion ?? 'unknown'} carries ${check.entryVersion ?? 'missing'}, expected ${expected}`
    case 'skillpie':
      return check.state === 'inactive'
        ? 'not listed (inactive channel; see docs/RELEASE_RUNBOOK.md)'
        : `listed version ${check.version ?? 'unknown'}${check.state === 'ok' ? '' : `, expected ${expected}`}`
    case 'localMarketCache':
      return check.state === 'skipped'
        ? 'no local catalog cache found'
        : `cached entry ${check.version ?? 'unknown'} (fetched ${check.checkedAt ?? 'unknown'}); informational only`
    case 'githubRepository':
      return check.state === 'ok'
        ? 'About description includes current feature narrative'
        : `About description is missing feature terms: ${(check.missing ?? []).join(', ') || 'unknown'}`
    case 'githubReadmes':
      return check.state === 'ok'
        ? `GitHub README.md and README.zh-CN.md show ${expected} and current feature sections`
        : `GitHub READMEs are stale (en=${check.english ? 'ok' : 'stale'}, zh=${check.chinese ? 'ok' : 'stale'})`
    case 'githubRelease':
      return check.state === 'ok'
        ? `${check.tag} published ${check.publishedAt ?? ''}`.trim()
        : check.state === 'missing'
          ? `no GitHub Release found; expected ${check.expectedTag}`
          : `latest Release is ${check.tag ?? 'unknown'}, expected ${check.expectedTag}`
    default:
      return JSON.stringify(check)
  }
}

async function runCheck(label, fn, expected, fail) {
  try {
    return { key: label, ...(await fn(expected)) }
  } catch (error) {
    return { key: label, state: 'error', error: String(error?.message || error), ...(fail ? { fail: true } : {}) }
  }
}

export async function collectReleaseStatus(expected) {
  const result = { expected, checkedAt: new Date().toISOString() }
  const checks = [
    ['npmRegistry', checkNpmRegistry],
    ['npmMirror', checkNpmMirror],
    ['awesomeListing', checkAwesomeListing],
    ['awesomeCatalog', checkAwesomeCatalog],
    ['npmCatalog', checkNpmCatalog],
    ['skillpie', checkSkillPie],
    ['localMarketCache', checkLocalMarketCache],
    ['githubRepository', checkGithubRepository],
    ['githubReadmes', checkGithubReadmes],
    ['githubRelease', checkGithubRelease],
  ]
  const entries = await Promise.all(checks.map(async ([key, fn]) => [key, await runCheck(key, fn, expected)]))
  for (const [key, value] of entries) result[key] = value
  return result
}

function stateLabel(state) {
  switch (state) {
    case 'ok': return '[OK]  '
    case 'stale': return '[WAIT]'
    case 'inactive': return '[N/A] '
    case 'skipped': return '[SKIP]'
    default: return '[FAIL]'
  }
}

async function main() {
  let options
  try {
    options = parseArgs(process.argv.slice(2))
  } catch (error) {
    process.stderr.write(`${error.message}\n`)
    process.exitCode = 2
    return
  }
  if (options.help) {
    printHelp()
    return
  }
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
  const expected = options.version ?? packageJson.version
  let status
  if (options.npmOnly) {
    status = { expected, checkedAt: new Date().toISOString(), npmRegistry: await runCheck('npmRegistry', checkNpmRegistry, expected) }
  } else {
    if (!options.json) process.stderr.write('Checking npm, awesome/DSH market catalogs and listings (downloads ~25 MB live catalog + ~8.5 MB npm catalog)...\n')
    status = await collectReleaseStatus(expected)
  }
  const npmOk = status.npmRegistry.state === 'ok'
  const downstream = options.npmOnly
    ? []
    : [
        status.awesomeListing,
        status.awesomeCatalog,
        status.npmCatalog,
        status.githubRepository,
        status.githubReadmes,
        status.githubRelease,
        ...(status.skillpie?.listed === true ? [status.skillpie] : []),
      ]
  const downstreamOk = downstream.every(check => check.state === 'ok')
  const exitCode = exitCodeFor({ npmOk, downstreamOk, strict: options.strict, npmOnly: options.npmOnly })
  if (options.json) {
    process.stdout.write(`${JSON.stringify({ ...status, npmOk, downstreamOk, exitCode }, null, 2)}\n`)
  } else {
    process.stdout.write(`dsh-my-prompt release status — expected ${expected}; checked ${status.checkedAt}\n`)
    for (const [key, check] of Object.entries(status)) {
      if (key === 'expected' || key === 'checkedAt' || check === null || typeof check !== 'object' || !('state' in check)) continue
      const error = check.error ? ` — ${check.error}` : ''
      process.stdout.write(`${stateLabel(check.state)} ${key}: ${explain(key, check, expected)}${error}\n`)
    }
    const pending = downstream.filter(check => check.state !== 'ok').map(check => check.key)
    if (options.npmOnly) {
      process.stdout.write(`Summary: npm ${npmOk ? 'PUBLISHED' : 'NOT PUBLISHED'}\n`)
    } else if (npmOk && downstreamOk) {
      process.stdout.write('Summary: npm PUBLISHED; all active distribution channels current.\n')
    } else if (npmOk) {
      process.stdout.write(`Summary: npm PUBLISHED; downstream pending: ${pending.join(', ') || 'unknown'}. `
        + 'Do not claim the market is updated yet.\n')
    } else {
      process.stdout.write('Summary: npm NOT at expected version; do not announce or verify market yet.\n')
    }
    if (options.strict && exitCode !== 0) process.stdout.write('Strict gate: NOT READY across all active channels.\n')
  }
  process.exitCode = exitCode
}

const invokedDirectly = process.argv[1] && pathToFileURL(fileURLToPath(import.meta.url)).href === pathToFileURL(process.argv[1]).href
if (invokedDirectly) await main()
