import assert from 'node:assert/strict'
import test from 'node:test'
import { createLibraryItem } from '../src/host/library.js'
import {
  contentHash,
  decorateLibraryItem,
  loadPacksFromDirectory,
  normalizePack,
  packDetail,
  packProblem,
  packSummaries,
  pickPackItems,
  sourcePackRef,
} from '../src/host/packs.js'

const loaded = await loadPacksFromDirectory()
const { packs } = loaded

test('loads the bundled Chinese packs in the expected order', () => {
  assert.deepEqual(loaded.warnings, [])
  assert.equal(packs.size, 6)
  assert.deepEqual(packSummaries(packs).map(pack => pack.id), [
    'writing-zh', 'work-zh', 'learning-zh', 'code-zh', 'role-zh', 'template-zh',
  ])
  for (const pack of packs.values()) {
    assert.equal(pack.language, 'zh')
    assert.equal(pack.items.length, 10)
    assert.equal(pack.source.repository, 'CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN')
    assert.equal(pack.source.license, 'CC0-1.0')
    assert.match(pack.source.url, /^https:\/\/github\.com\//)
    assert.equal(packProblem(pack), null)
    for (const item of pack.items) {
      assert.match(item.id, /^[a-z0-9-]+$/)
      assert.ok(item.text.length > 0)
      assert.ok(item.tags.length > 0)
    }
  }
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
  assert.equal(ref.id, pack.id)
  assert.equal(ref.version, pack.version)
  assert.equal(ref.itemId, 'ai-writing-tutor')
  assert.equal(ref.hash, contentHash(pack.items[0]))
})

test('pack detail filters title, text, note, tags and category', () => {
  const pack = packs.get('writing-zh')
  const full = packDetail(pack)
  assert.equal(full.total, 10)
  assert.equal(full.items.length, 10)
  assert.equal(full.itemCount, 10)
  assert.ok(full.categories.some(option => option.name === '学术' && option.count === 2))
  const academic = packDetail(pack, { category: '学术' })
  assert.equal(academic.total, 2)
  assert.deepEqual(academic.items.map(item => item.id).sort(), ['academic-polish', 'academic-writing-guide'])
  const byText = packDetail(pack, { q: '硕士学位论文' })
  assert.equal(byText.total, 1)
  assert.equal(byText.items[0].id, 'ai-writing-tutor')
  const byTag = packDetail(packs.get('template-zh'), { q: 'C.R.A.F.T.' })
  assert.equal(byTag.total, 1)
  assert.equal(byTag.items[0].id, 'prompt-generator')
  const none = packDetail(pack, { q: '不存在的关键词' })
  assert.equal(none.total, 0)
  assert.equal(none.categories.length, full.categories.length)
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
  assert.equal(decorateLibraryItem(current, packs).sourcePackName, '写作与表达')
  assert.equal(decorateLibraryItem(current, packs).sourcePackSource.repository, 'CHENJIAMIAN/awesome-chatgpt-prompts-zh-CN')

  const oldFields = { ...packFields, title: '旧版标题' }
  const oldHash = contentHash(oldFields)
  const unmodified = createLibraryItem(oldFields, { id: 'old', now: 1 })
  unmodified.sourcePack = { id: pack.id, version: '0.9.0', itemId: packItem.id, hash: oldHash }
  const available = decorateLibraryItem(unmodified, packs)
  assert.equal(available.updateAvailable, true)
  assert.equal(available.edited, undefined)
  assert.equal(available.sourcePackName, '写作与表达')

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
  assert.equal(pickPackItems(pack).length, 10)
  assert.deepEqual(pickPackItems(pack, ['ai-writing-tutor', 'ai-writing-tutor', 'technical-writer']).map(item => item.id), ['ai-writing-tutor', 'technical-writer'])
  assert.throws(() => pickPackItems(pack, ['missing']), /unknown pack item/)
  assert.throws(() => pickPackItems(pack, []), /must not be empty/)
  assert.throws(() => pickPackItems(pack, 'title-options'), /must be an array/)
})
