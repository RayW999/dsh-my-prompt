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
  'design-zh': 30,
  'planning-zh': 30,
  'writing-zh': 28,
  'work-zh': 26,
  'learning-zh': 24,
  'research-zh': 24,
  'role-zh': 20,
  'template-zh': 24,
  'writing-frameworks-zh': 22,
}

test('loads the bundled scenario and archive packs in the expected order', () => {
  assert.deepEqual(loaded.warnings, [])
  assert.equal(packs.size, 15)
  assert.deepEqual(packSummaries(packs).map(pack => pack.id), [
    'requirements-zh', 'brainstorm-zh', 'analysis-zh', 'code-zh', 'design-zh', 'planning-zh',
    'writing-zh', 'work-zh', 'learning-zh', 'research-zh', 'role-zh', 'template-zh', 'writing-frameworks-zh',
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
  assert.ok(packs.get('design-zh').aliases.includes('设计'))
  assert.ok(packs.get('planning-zh').aliases.includes('规划'))
  assert.ok(packs.get('brainstorm-zh').aliases.includes('grill-me'))
  assert.ok(packs.get('writing-frameworks-zh').aliases.includes('SCQA'))
  assert.ok(packs.get('writing-frameworks-zh').aliases.includes('金字塔原理'))
  assert.ok(packSummaries(packs).find(pack => pack.id === 'design-zh').aliases.includes('体验设计'))
  assert.ok(packs.get('open-zh').order >= 100)
  assert.ok(packs.get('langgpt-zh').order >= 100)
  assert.equal(packs.get('requirements-zh').items.find(item => item.id === 'req-grill-me')?.title.includes('grill-me'), true)
  assert.equal(packs.get('brainstorm-zh').items.find(item => item.id === 'brain-grill-me')?.tags.includes('grill-me'), true)
  assert.equal(packs.get('writing-frameworks-zh').items.find(item => item.id === 'wf-editor')?.category, '选择与总控')
  assert.equal(packs.get('writing-frameworks-zh').items.find(item => item.id === 'wf-pastor')?.tags.includes('PASTOR'), true)
  assert.match(packs.get('writing-frameworks-zh').source.note, /公开写作方法|原创/)
})

test('ships the writing-frameworks scene pack with 20 frameworks plus editor and selector', () => {
  const pack = packs.get('writing-frameworks-zh')
  assert.equal(pack.order, 13)
  assert.equal(pack.category, '写作方法')
  assert.equal(pack.items.length, 22)
  const categoryCounts = {}
  for (const item of pack.items) categoryCounts[item.category] = (categoryCounts[item.category] ?? 0) + 1
  assert.deepEqual(categoryCounts, {
    选择与总控: 2,
    开头与标题: 4,
    结构骨架: 6,
    句子手术: 6,
    载体与协作: 4,
  })
  for (const id of ['wf-editor', 'wf-selector', 'wf-bluf', 'wf-4u', 'wf-sugarman', 'wf-pyramid', 'wf-scqa', 'wf-aida', 'wf-pas', 'wf-pastor', 'wf-pixar', 'wf-ogilvy', 'wf-orwell', 'wf-hemingway', 'wf-zinsser', 'wf-paul-graham', 'wf-busy-readers', 'wf-stripe', 'wf-six-page', 'wf-basecamp', 'wf-google-tech-writing']) {
    const item = pack.items.find(entry => entry.id === id)
    assert.ok(item, `missing ${id}`)
    assert.ok(item.text.length >= 300, `${id} text too short`)
    assert.ok(item.note.length > 0, `${id} note missing`)
    assert.ok(item.tags.length > 0, `${id} tags missing`)
  }
  assert.match(pack.items.find(entry => entry.id === 'wf-editor').text, /保留原意、事实/)
  assert.match(pack.items.find(entry => entry.id === 'wf-pastor').text, /不冒充真实客户证言/)
  assert.match(pack.items.find(entry => entry.id === 'wf-4u').text, /虚构倒计时/)
  assert.match(pack.items.find(entry => entry.id === 'wf-zinsser').text, /删前 \/ 删后字数/)
  const detail = packDetail(pack, { category: '结构骨架' })
  assert.equal(detail.total, 6)
  assert.deepEqual(detail.items.map(item => item.id).sort(), ['wf-aida', 'wf-pas', 'wf-pastor', 'wf-pixar', 'wf-pyramid', 'wf-scqa'])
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
  assert.match(packProblem({ ...pack, aliases: '设计' }), /pack aliases must be an array/)
  assert.match(packProblem({ ...pack, aliases: ['设'.repeat(41)] }), /pack alias can have at most/)
  assert.match(packProblem({ ...pack, aliases: Array.from({ length: 41 }, (_, i) => `alias-${i}`) }), /at most 40 aliases/)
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

  for (const q of ['设计、计划、头脑风暴、规划', '设计 计划 头脑风暴 规划']) {
    const multi = packSearch(packs, { q, pageSize: 30 })
    assert.deepEqual(multi.terms, ['设计', '计划', '头脑风暴', '规划'])
    assert.deepEqual(multi.scenes.map(scene => scene.id), ['design-zh', 'planning-zh', 'brainstorm-zh'])
    assert.ok(multi.total > 0)
    assert.equal(multi.items.length, 30)
    const firstPagePacks = new Set(multi.items.map(item => item.packId))
    assert.ok(firstPagePacks.has('design-zh'))
    assert.ok(firstPagePacks.has('planning-zh'))
    assert.ok(firstPagePacks.has('brainstorm-zh'))
  }
  for (const q of ['设计', '做设计', '设计一个系统']) {
    const design = packSearch(packs, { q, pageSize: 10 })
    assert.ok(design.total > 0)
    assert.ok(design.scenes.some(scene => scene.id === 'design-zh'), q)
    assert.equal(design.items[0].packId, 'design-zh', q)
    assert.equal(design.scenes[0].id, 'design-zh', q)
  }
  for (const q of ['计划', '规划', '做计划', '怎么规划', '制定年度计划']) {
    const planning = packSearch(packs, { q, pageSize: 10 })
    assert.ok(planning.total > 0)
    assert.ok(planning.scenes.some(scene => scene.id === 'planning-zh'), q)
    assert.equal(planning.items[0].packId, 'planning-zh', q)
    assert.equal(planning.scenes[0].id, 'planning-zh', q)
  }
  const specific = packSearch(packs, { q: '设计评审', pageSize: 60 })
  assert.ok(specific.scenes.some(scene => scene.id === 'design-zh'))
  assert.ok(specific.scenes.some(scene => scene.id === 'code-zh'))
  assert.ok(specific.scenes.some(scene => scene.id === 'role-zh'))
  assert.ok(specific.items.some(item => item.id === 'code-design-review'))
  assert.ok(specific.items.some(item => item.id === 'role-design-critic'))
  const grillMe = packSearch(packs, { q: 'grill-me', pageSize: 10 })
  assert.ok(grillMe.scenes.some(scene => scene.id === 'brainstorm-zh'))
  assert.ok(grillMe.items.some(item => item.id === 'brain-grill-me'))
  assert.ok(grillMe.items.some(item => item.id === 'req-grill-me'))
  const english = packSearch(packs, { q: 'design review', pageSize: 10 })
  assert.ok(english.scenes.some(scene => scene.id === 'design-zh'))
  assert.ok(english.items.every(item => item.packId !== 'open-zh'))
  for (const [q, sceneId, topId] of [
    ['写作', 'writing-zh', 'wf-editor'],
    ['写周报', 'work-zh', 'work-weekly-report'],
    ['帮我写一份需求文档', 'requirements-zh', 'req-prd-draft'],
    ['帮我做个设计', 'design-zh', 'design-reliability-security'],
    ['怎么制定年度计划', 'planning-zh', 'plan-annual-personal'],
    ['有没有设计类的提示词', 'design-zh', 'design-journey-blueprint'],
  ]) {
    const result = packSearch(packs, { q, pageSize: 10 })
    assert.ok(result.total > 0, q)
    assert.equal(result.scenes[0].id, sceneId, q)
    assert.equal(result.items[0].id, topId, q)
  }
  for (const [q, packId, topId] of [
    ['写作框架', 'writing-frameworks-zh', 'wf-selector'],
    ['写作主编', 'writing-frameworks-zh', 'wf-editor'],
    ['改稿', 'writing-frameworks-zh', 'wf-editor'],
    ['BLUF', 'writing-frameworks-zh', 'wf-bluf'],
    ['金字塔原理', 'writing-frameworks-zh', 'wf-pyramid'],
    ['SCQA', 'writing-frameworks-zh', 'wf-scqa'],
    ['AIDA', 'writing-frameworks-zh', 'wf-aida'],
    ['PAS', 'writing-frameworks-zh', 'wf-pas'],
    ['PASTOR', 'writing-frameworks-zh', 'wf-pastor'],
    ['皮克斯故事法则', 'writing-frameworks-zh', 'wf-pixar'],
    ['4U', 'writing-frameworks-zh', 'wf-4u'],
    ['奥格威', 'writing-frameworks-zh', 'wf-ogilvy'],
    ['奥威尔', 'writing-frameworks-zh', 'wf-orwell'],
    ['海明威', 'writing-frameworks-zh', 'wf-hemingway'],
    ['津瑟', 'writing-frameworks-zh', 'wf-zinsser'],
    ['保罗·格雷厄姆', 'writing-frameworks-zh', 'wf-paul-graham'],
    ['六页备忘录', 'writing-frameworks-zh', 'wf-six-page'],
    ['滑梯式写作', 'writing-frameworks-zh', 'wf-sugarman'],
    ['关键词主题', 'writing-frameworks-zh', 'wf-subject-keywords'],
    ['Basecamp', 'writing-frameworks-zh', 'wf-basecamp'],
    ['Stripe 写作文化', 'writing-frameworks-zh', 'wf-stripe'],
    ['Google 技术写作', 'writing-frameworks-zh', 'wf-google-tech-writing'],
    ['忙碌的读者', 'writing-frameworks-zh', 'wf-busy-readers'],
  ]) {
    const result = packSearch(packs, { q, pageSize: 10 })
    assert.ok(result.total > 0, q)
    assert.equal(result.scenes[0].id, packId, q)
    assert.equal(result.items[0].id, topId, q)
  }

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

  const duplicateA = { ...packs.get('writing-zh'), id: 'dup-a', name: 'Dup A', version: '1.0.0', items: [packs.get('writing-zh').items[0]] }
  const duplicateB = { ...packs.get('writing-zh'), id: 'dup-b', name: 'Dup B', version: '1.0.0', order: 999, items: [packs.get('writing-zh').items[0]] }
  const deduped = packSearch(new Map([['dup-a', duplicateA], ['dup-b', duplicateB]]), { q: '事实' })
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
