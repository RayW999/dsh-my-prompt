import assert from 'node:assert/strict'
import test from 'node:test'
import { gzipSync } from 'node:zlib'
import {
  exitCodeFor,
  extractTarEntry,
  findCatalogPlugin,
  findPackageObject,
  githubNarrativeProblems,
} from '../scripts/release-status.mjs'

test('release status finds listed catalog entries and SkillPie package objects', () => {
  const catalog = {
    plugins: [
      { name: 'other', npm: 'other', version: '1.0.0' },
      { name: 'dsh-my-prompt', npm: 'dsh-my-prompt', version: '0.5.0', downloads: 12 },
    ],
  }
  assert.deepEqual(findCatalogPlugin(catalog), {
    name: 'dsh-my-prompt', npm: 'dsh-my-prompt', version: '0.5.0', downloads: 12,
  })
  assert.deepEqual(findCatalogPlugin({ plugins: [{ name: 'different', npm: 'dsh-my-prompt', version: '0.4.2' }] }), {
    name: 'different', npm: 'dsh-my-prompt', version: '0.4.2', downloads: null,
  })
  assert.equal(findCatalogPlugin({ plugins: [] }), null)
  assert.equal(findCatalogPlugin(null), null)

  const index = { entries: [{ metadata: { package: 'other', version: '1.0.0' } }, { metadata: { package: 'dsh-my-prompt', version: '0.5.0' } }] }
  assert.equal(findPackageObject(index).package, 'dsh-my-prompt')
  assert.equal(findPackageObject({ entries: [] }), null)
})

test('release status extracts a named file from an npm-style gzip tarball', () => {
  function entry(name, text) {
    const data = Buffer.from(text, 'utf8')
    const header = Buffer.alloc(512)
    header.write(name, 0, 100, 'utf8')
    header.write(`${data.length.toString(8).padStart(11, '0')}\0`, 124, 12, 'ascii')
    const padded = Buffer.alloc(Math.ceil(data.length / 512) * 512)
    data.copy(padded)
    return Buffer.concat([header, padded])
  }
  const archive = Buffer.concat([
    entry('package/package.json', '{"name":"dsh-plugin-catalog"}'),
    entry('package/plugins.json', '{"plugins":[{"name":"dsh-my-prompt","version":"0.5.0"}]}'),
    Buffer.alloc(1024),
  ])
  const extracted = extractTarEntry(gzipSync(archive), 'package/plugins.json')
  assert.equal(JSON.parse(extracted.toString('utf8')).plugins[0].version, '0.5.0')
  assert.equal(extractTarEntry(gzipSync(archive), 'package/missing.json'), null)
})

test('release status separates npm publish gate from strict downstream distribution gate', () => {
  assert.equal(exitCodeFor({ npmOk: false, downstreamOk: false }), 1)
  assert.equal(exitCodeFor({ npmOk: true, downstreamOk: false }), 0)
  assert.equal(exitCodeFor({ npmOk: true, downstreamOk: false, strict: true }), 1)
  assert.equal(exitCodeFor({ npmOk: true, downstreamOk: true, strict: true }), 0)
  assert.equal(exitCodeFor({ npmOk: true, downstreamOk: false, npmOnly: true, strict: true }), 0)
})

test('release status flags stale GitHub About feature narrative', () => {
  const old = 'A private prompt archive for DeepSeek Harness: search, browse, copy and organize every prompt.'
  assert.deepEqual(githubNarrativeProblems(old), ['duplicate', 'saved', 'pack', 'optimi'])
  const current = 'Local-first prompt workspace for DeepSeek Harness: query-syntax search with field scopes, duplicate-prompt merging, one saved collection, curated prompt packs, and composer prompt optimization.'
  assert.deepEqual(githubNarrativeProblems(current), [])
  assert.ok(githubNarrativeProblems('').length > 0)
  assert.ok(githubNarrativeProblems(null).length > 0)
})
