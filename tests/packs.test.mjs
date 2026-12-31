import assert from 'node:assert/strict'
import test from 'node:test'
import { createLibraryItem } from '../src/host/library.js'
import {
  contentHash,
  decorateLibraryItem,
  duplicatePromptGroups,
  loadPacksFromDirectory,
  normalizePack,
  packDetail,
  packProblem,
  packSearch,
  packSummaries,
  pickPackItems,
  promptFingerprint,
  sourcePackRef,
} from '../src/host/packs.js'

const loaded = await loadPacksFromDirectory()
const { packs } = loaded

const SCENE_COUNTS = {
  'requirements-zh': 30,
  'brainstorm-zh': 30,
  'analysis-zh': 30,
  'code-zh': 32,
  'writing-zh': 28,
  'work-zh': 26,
  'learning-zh': 24,
  'research-zh': 24,
  'role-zh': 20,
  'template-zh': 24,
}

test('loads the bundled scenario and archive packs in the expected order', () => {
  assert.deepEqual(loaded.warnings, [])
  assert.equal(packs.size, 12)
  assert.deepEqual(packSummaries(packs).map(pack => pack.id), [
    'requirements-zh', 'brainstorm-zh', 'analysis-zh', 'code-zh', 'writing-zh',
    'work-zh', 'learning-zh', 'research-zh', 'role-zh', 'template-zh',
    'open-zh', 'langgpt-zh',
  ])
  const expectedCounts = { ...SCENE_COUNTS, 'open-zh': 2171, 'langgpt-zh': 11 }
  for (const pack of packs.values()) {
    assert.equal(pack.language, 'zh')
    assert.equal(pack.items.length, expectedCounts[pack.id])
    assert.ok(pack.source.repository.length > 0)
    assert.ok(pack.source.license.length > 0)
    assert.match(pack.source.url, /^https:\/\/github\.com\//)
    assert.equal(packProblem(pack), null)
    for (const item of pack.items) {
      assert.match(item.id, /^[a-z0-9-]+$/)
      assert.ok(item.text.length > 0)
      assert.ok(item.tags.length > 0)
      assert.ok(item.category.length > 0)
    }
  }
  for (const id of Object.keys(SCENE_COUNTS)) {
    assert.equal(packs.get(id).source.repository, 'RayW999/dsh-my-prompt')
    assert.equal(packs.get(id).source.license, 'MIT')
    assert.match(packs.get(id).source.note, /公开|原创/)
  }
  assert.equal(packs.get('open-zh').source.repository, 'CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN')
  assert.equal(packs.get('open-zh').source.license, 'CC0-1.0')
  assert.equal(packs.get('langgpt-zh').source.repository, 'langgptai/LangGPT')
  assert.equal(packs.get('langgpt-zh').source.license, 'Apache-2.0')
  assert.ok(packs.get('open-zh').order >= 100)
  assert.ok(packs.get('langgpt-zh').order >= 100)
  assert.equal(packs.get('requirements-zh').items.find(item => item.id === 'req-grill-me')?.title.includes('grill-me'), true)
  assert.equal(packs.get('brainstorm-zh').items.find(item => item.id === 'brain-grill-me')?.tags.includes('grill-me'), true)
})

test('has no duplicate prompt text across all bundled packs', () => {
  assert.deepEqual(duplicatePromptGroups(packs), [])
  assert.equal(promptFingerprint('  Hello，世界！\n'), promptFingerprint('hello 世界'))
  const synthetic = new Map([
    ['a', { ...packs.get('writing-zh'), id: 'a', name: 'A' }],
    ['b', {
      ...packs.get('code-zh'),
      id: 'b',
      name: 'B',
      items: [packs.get('code-zh').items[0], packs.get('writing-zh').items[0]],
    }],
  ])
  const groups = duplicatePromptGroups(new Map([
    ['a', { ...packs.get('writing-zh'), id: 'a', name: 'A', items: [packs.get('writing-zh').items[0]] }],
    ['b', { ...packs.get('writing-zh'), id: 'b', name: 'B', items: [packs.get('writing-zh').items[0]] }],
  ]))
  assert.equal(groups.length, 1)
  assert.equal(groups[0].length, 2)
  assert.equal(synthetic.size, 2)
})

test('rejects malformed packs', () => {
  const pack = packs.get('writing-zh')
  assert.match(packProblem({ ...pack, language: 'en' }), /language must be zh/)
  assert.match(packProblem({ ...pack, version: 'v1' }), /version must look like/)
  assert.match(packProblem({ ...pack, extra: true }), /unsupported pack field/)
  assert.match(packProblem({ ...pack, items: [] }), /non-empty array/)
  assert.match(packProblem({ ...pack, items: [pack.items[0], pack.items[0]] }), /duplicate pack item id/)
  assert.match(packProblem({ ...pack, items: [{ ...pack.items[0], extra: true }] }), /unsupported pack item field/)
  assert.match(packProblem({ ...pack, source: { ...pack.source, extra: true } }), /unsupported pack source field/)
  assert.match(packProblem({ ...pack, source: { repository: 'x' } }), /pack source license/)
  assert.throws(() => normalizePack({ ...pack, id: 'Bad ID' }), /lowercase id/)
})

test('hashes content fields and builds source pack references', () => {
  const item = { title: 'T', text: 'Body', category: 'C', tags: ['a', 'b'], note: 'N' }
  assert.equal(contentHash(item), contentHash({ ...item, favorite: true }))
  assert.notEqual(contentHash(item), contentHash({ ...item, text: 'Changed' }))
  assert.notEqual(contentHash(item), contentHash({ ...item, tags: ['a', 'b', 'c'] }))
  const pack = packs.get('writing-zh')
  const ref = sourcePackRef(pack, pack.items[0])
  assert.equal(ref.id, 'writing-zh')
  assert.equal(ref.version, '1.0.0')
  assert.equal(ref.itemId, 'writing-copy-edit')
  assert.equal(ref.hash, contentHash(pack.items[0]))
})

test('pack detail filters title, text, note, tags and category', () => {
  const pack = packs.get('writing-zh')
  const full = packDetail(pack)
  assert.equal(full.total, 28)
  assert.equal(full.items.length, 28)
  assert.equal(full.itemCount, 28)
  assert.ok(full.categories.some(option => option.name === '改写润色' && option.count === 6))
  assert.ok(full.categories.some(option => option.name === '技术文档' && option.count === 5))
  const docs = packDetail(pack, { category: '技术文档' })
  assert.equal(docs.total, 5)
  assert.ok(docs.items.every(item => item.category === '技术文档'))
  assert.ok(docs.items.some(item => item.id === 'writing-readme'))
  const byText = packDetail(pack, { q: 'README' })
  assert.ok(byText.total >= 1)
  assert.ok(byText.items.some(item => item.id === 'writing-readme'))
  const byTag = packDetail(packs.get('template-zh'), { q: '提示词改写' })
  assert.equal(byTag.total, 1)
  assert.equal(byTag.items[0].id, 'prompt-from-draft')
  const none = packDetail(pack, { q: '不存在的关键词' })
  assert.equal(none.total, 0)
  assert.equal(none.categories.length, full.categories.length)
})

test('pack search keeps literal terms instead of applying archive query operators', () => {
  const open = packs.get('open-zh')
  const literalHits = packDetail(open, { q: '苏格拉底' }).total
  assert.ok(literalHits > 0)
  assert.equal(packDetail(open, { q: '"苏格拉底"' }).total, literalHits)
  for (const q of ['-苏格拉底', 'tag:xyz', 'session:abc', 'after:2026-01-01']) {
    assert.equal(packDetail(open, { q }).total, 0, `pack search must treat "${q}" literally`)
  }
})

test('paginates large packs and returns all matched ids for import', () => {
  const open = packs.get('open-zh')
  const first = packDetail(open, { pageSize: 40 })
  assert.equal(first.total, 2171)
  assert.equal(first.items.length, 40)
  assert.equal(first.page, 1)
  assert.equal(first.pageSize, 40)
  assert.equal(first.hasMore, true)
  assert.equal(first.matchedItemIds.length, 2171)
  const last = packDetail(open, { pageSize: 100, page: 22 })
  assert.equal(last.items.length, 71)
  assert.equal(last.hasMore, false)
  const filtered = packDetail(open, { q: '苏格拉底', pageSize: 5 })
  assert.ok(filtered.total > 0)
  assert.equal(filtered.matchedItemIds.length, filtered.total)
  assert.ok(filtered.items.length <= 5)
  const byCategory = packDetail(open, { category: '写作与表达', pageSize: 100 })
  assert.ok(byCategory.total > 0)
  assert.ok(byCategory.items.every(item => item.category === '写作与表达'))
  assert.equal(byCategory.matchedItemIds.length, byCategory.total)
})

test('cross-pack search finds scenarios, prioritizes curated scenes, and paginates', () => {
  const grill = packSearch(packs, { q: 'grill-me', pageSize: 10 })
  assert.ok(grill.total >= 2)
  assert.ok(grill.items.some(item => item.id === 'brain-grill-me' && item.packId === 'brainstorm-zh'))
  assert.ok(grill.items.some(item => item.id === 'req-grill-me' && item.packId === 'requirements-zh'))
  assert.ok(grill.items.every(item => ['brainstorm-zh', 'requirements-zh'].includes(item.packId)))

  const review = packSearch(packs, { q: '代码审查', pageSize: 10 })
  assert.ok(review.total > 0)
  assert.equal(review.items[0].packId, 'code-zh')
  assert.ok(review.items[0].packName.includes('代码审查'))

  const first = packSearch(packs, { q: '提示词', page: 1, pageSize: 3 })
  assert.equal(first.items.length, 3)
  assert.equal(first.hasMore, true)
  const second = packSearch(packs, { q: '提示词', page: 2, pageSize: 3 })
  assert.equal(second.items.length, 3)
  assert.notEqual(second.items[0].packId + second.items[0].id, first.items[0].packId + first.items[0].id)
  assert.equal(packSearch(packs, { q: '   ' }).total, 0)
  assert.equal(packSearch(packs, { q: '不存在的关键词xyz' }).total, 0)

  const empty = packSearch(packs, { q: '   ', pageSize: 99 })
  assert.deepEqual(empty.items, [])
  assert.equal(empty.total, 0)
  assert.equal(empty.pageSize, 60)

  const duplicateA = { ...packs.get('writing-zh'), id: 'dup-a', name: 'Dup A', version: '1.0.0' }
  const duplicateB = { ...packs.get('writing-zh'), id: 'dup-b', name: 'Dup B', version: '1.0.0', order: 999 }
  const deduped = packSearch(new Map([['dup-a', duplicateA], ['dup-b', duplicateB]]), { q: '精修改写' })
  assert.equal(deduped.total, 1)
  assert.equal(deduped.items[0].packId, 'dup-a')
})

test('decorates library items with up-to-date, updateAvailable and edited states', () => {
  const pack = packs.get('writing-zh')
  const packItem = pack.items[0]
  const packFields = {
    title: packItem.title, text: packItem.text, category: packItem.category, tags: packItem.tags, note: packItem.note,
  }
  const current = createLibraryItem(packFields, { id: 'current', now: 1 })
  current.sourcePack = sourcePackRef(pack, packItem)
  assert.equal(decorateLibraryItem(current, packs).updateAvailable, undefined)
  assert.equal(decorateLibraryItem(current, packs).edited, undefined)
  assert.equal(decorateLibraryItem(current, packs).sourcePackName, '写作表达 · 改写、结构与文档')
  assert.equal(decorateLibraryItem(current, packs).sourcePackSource.repository, 'RayW999/dsh-my-prompt')
  assert.equal(decorateLibraryItem(current, packs).sourcePackSource.license, 'MIT')

  const oldFields = { ...packFields, title: '旧版标题' }
  const oldHash = contentHash(oldFields)
  const unmodified = createLibraryItem(oldFields, { id: 'old', now: 1 })
  unmodified.sourcePack = { id: pack.id, version: '0.9.0', itemId: packItem.id, hash: oldHash }
  const available = decorateLibraryItem(unmodified, packs)
  assert.equal(available.updateAvailable, true)
  assert.equal(available.edited, undefined)
  assert.equal(available.sourcePackName, '写作表达 · 改写、结构与文档')

  const edited = createLibraryItem({ ...oldFields, title: '用户改过' }, { id: 'edited', now: 1 })
  edited.sourcePack = { id: pack.id, version: '0.9.0', itemId: packItem.id, hash: oldHash }
  const marked = decorateLibraryItem(edited, packs)
  assert.equal(marked.updateAvailable, undefined)
  assert.equal(marked.edited, true)

  const plain = createLibraryItem({ title: 'T', text: 'B' }, { id: 'plain', now: 1 })
  assert.equal(decorateLibraryItem(plain, packs), plain)
  assert.equal(decorateLibraryItem(plain, new Map()), plain)
})

test('picks all, a subset, or rejects bad item selections', () => {
  const pack = packs.get('writing-zh')
  assert.equal(pickPackItems(pack).length, 28)
  assert.deepEqual(
    pickPackItems(pack, ['writing-title-options', 'writing-title-options', 'writing-proofreader']).map(item => item.id),
    ['writing-title-options', 'writing-proofreader'],
  )
  assert.throws(() => pickPackItems(pack, ['missing']), /unknown pack item/)
  assert.throws(() => pickPackItems(pack, []), /must not be empty/)
  assert.throws(() => pickPackItems(pack, 'title-options'), /must be an array/)
})
