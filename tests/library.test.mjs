import assert from 'node:assert/strict'
import test from 'node:test'
import {
  applyLibraryPatch,
  buildLibraryFacets,
  createLibraryItem,
  findLibraryItemByPromptId,
  fromPrompt,
  libraryItemProblem,
  libraryItemView,
  librarySearchHaystack,
  parseLibraryImport,
  queryLibrary,
  renderLibraryJson,
  renderLibraryMarkdown,
  selectLibraryItems,
} from '../src/host/library.js'

function makeItem(id, overrides = {}) {
  const { now = 1000, ...fields } = overrides
  return createLibraryItem({
    title: 'Untitled',
    text: 'Prompt text',
    category: '',
    tags: [],
    favorite: false,
    note: '',
    ...fields,
  }, { id, now })
}

test('creates normalized library items with safe defaults', () => {
  const item = createLibraryItem({
    title: '  Weekly report  ',
    text: '  Hello\nworld  ',
    category: '  Work  ',
    tags: ['#Plan', 'plan', ' Q1 '],
    favorite: true,
    note: '  use on Fridays  ',
  }, { id: 'lib-1', now: 1234 })
  assert.equal(item.id, 'lib-1')
  assert.equal(item.title, 'Weekly report')
  assert.equal(item.text, '  Hello\nworld  ')
  assert.equal(item.category, 'Work')
  assert.deepEqual(item.tags, ['Plan', 'Q1'])
  assert.equal(item.favorite, true)
  assert.equal(item.note, 'use on Fridays')
  assert.equal(item.createdAt, 1234)
  assert.equal(item.updatedAt, 1234)
  assert.equal(libraryItemProblem(item), null)

  const plain = createLibraryItem({ title: 'Plain', text: 'Body' }, { id: 'lib-2', now: 2 })
  assert.equal(plain.category, '')
  assert.deepEqual(plain.tags, [])
  assert.equal(plain.favorite, false)
  assert.equal(plain.note, '')
})

test('rejects missing fields, overlong fields and unknown keys', () => {
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y', extra: true }), /unsupported library item field: extra/)
  assert.throws(() => createLibraryItem({ text: 'y' }), /title must be a string/)
  assert.throws(() => createLibraryItem({ title: 'x' }), /text must be a string/)
  assert.throws(() => createLibraryItem({ title: '   ', text: 'y' }), /title is required/)
  assert.throws(() => createLibraryItem({ title: 'x', text: '   ' }), /text is required/)
  assert.throws(() => createLibraryItem({ title: 'x'.repeat(201), text: 'y' }), /at most 200/)
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y'.repeat(100_001) }), /at most 100000/)
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y', category: 'c'.repeat(41) }), /at most 40/)
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y', note: 'n'.repeat(4001) }), /at most 4000/)
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y', tags: Array.from({ length: 13 }, (_, i) => `t${i}`) }), /at most 12 tags/)
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y', tags: ['t'.repeat(31)] }), /at most 30/)
  assert.throws(() => createLibraryItem({ title: 'x', text: 'y', favorite: 'yes' }), /boolean/)
  assert.match(libraryItemProblem({ ...makeItem('bad'), extra: 1 }), /unsupported library item field/)
  assert.match(libraryItemProblem({ ...makeItem('bad'), title: '' }), /title/)
  assert.match(libraryItemProblem({ ...makeItem('bad'), tags: 'x' }), /tags/)
})

test('patches editable fields while preserving identity, creation time and source', () => {
  const original = makeItem('lib-1', { title: 'Old', text: 'Body', now: 1000 })
  original.source = {
    promptId: 's1:2', sessionId: 's1', sessionTitle: 'Session', cwd: 'C:\\work', time: 900, promptIndex: 1,
  }
  const patched = applyLibraryPatch(original, { title: ' New ', favorite: true, tags: ['#Plan', 'plan'] }, 2000)
  assert.equal(patched.id, 'lib-1')
  assert.equal(patched.createdAt, 1000)
  assert.equal(patched.updatedAt, 2000)
  assert.equal(patched.title, 'New')
  assert.equal(patched.text, 'Body')
  assert.equal(patched.favorite, true)
  assert.deepEqual(patched.tags, ['Plan'])
  assert.deepEqual(patched.source, original.source)
  assert.throws(() => applyLibraryPatch(original, { id: 'other' }), /unsupported library item field: id/)
  assert.throws(() => applyLibraryPatch(original, { source: null }), /unsupported library item field: source/)
  assert.throws(() => applyLibraryPatch(original, {}), /no library item fields/)
})

test('fromPrompt takes an independent snapshot and is idempotent with an existing item', () => {
  const prompt = { id: 's1:2', text: '第一行标题\n第二行正文', time: 900, promptIndex: 1 }
  const session = { id: 's1', title: 'Session title', cwd: 'C:\\work' }
  const { item, created } = fromPrompt({ prompt, session, now: 1000, id: 'lib-1' })
  assert.equal(created, true)
  assert.equal(item.id, 'lib-1')
  assert.equal(item.title, '第一行标题')
  assert.equal(item.text, prompt.text)
  assert.equal(item.category, '')
  assert.deepEqual(item.tags, [])
  assert.equal(item.favorite, false)
  assert.equal(item.note, '')
  assert.deepEqual(item.source, {
    promptId: 's1:2', sessionId: 's1', sessionTitle: 'Session title', cwd: 'C:\\work', time: 900, promptIndex: 1,
  })
  const again = fromPrompt({ prompt, session, existing: item, now: 2000, id: 'lib-2' })
  assert.equal(again.created, false)
  assert.equal(again.item.id, 'lib-1')
  const long = fromPrompt({
    prompt: { ...prompt, text: `${'长'.repeat(100)}\nsecond line` },
    session, now: 1000, id: 'lib-3',
  })
  assert.equal(long.item.title.length, 80)
  assert.equal(long.item.title, '长'.repeat(80))
  assert.throws(() => fromPrompt({ prompt: { ...prompt, text: '   ' }, session }), /prompt has no text/)
  assert.equal(findLibraryItemByPromptId([item], 's1:2')?.id, 'lib-1')
  assert.equal(findLibraryItemByPromptId([item], 'missing'), null)
})

function makeLibrary() {
  const first = makeItem('a', {
    title: '周报模板', text: '本周进展和下周计划', category: '写作', tags: ['周报', '模板'], favorite: true, note: '每周五用', now: 1000,
  })
  const second = makeItem('b', {
    title: 'Review checklist', text: 'Check code and tests', category: '工程', tags: ['review'], note: 'before merge', now: 2000,
  })
  const third = makeItem('c', {
    title: '周报提醒', text: '给周报加一句话', category: '写作', tags: ['周报'], now: 3000,
  })
  const fourth = makeItem('d', {
    title: 'Alpha', text: 'Another prompt', category: '', tags: ['review'], favorite: true, now: 4000,
  })
  return new Map([first, second, third, fourth].map(item => [item.id, item]))
}

test('searches title, text, note, tags and category with AND terms', () => {
  const library = makeLibrary()
  assert.deepEqual(selectLibraryItems(library, { q: '周报' }).map(item => item.id).sort(), ['a', 'c'])
  assert.deepEqual(selectLibraryItems(library, { q: 'review' }).map(item => item.id).sort(), ['b', 'd'])
  assert.deepEqual(selectLibraryItems(library, { q: 'merge' }).map(item => item.id), ['b'])
  assert.deepEqual(selectLibraryItems(library, { q: '工程' }).map(item => item.id), ['b'])
  assert.deepEqual(selectLibraryItems(library, { q: '周报 模板' }).map(item => item.id), ['a'])
  assert.deepEqual(selectLibraryItems(library, { q: '周报 不存在' }), [])
})

test('filters, sorts and builds library facets', () => {
  const library = makeLibrary()
  assert.deepEqual(selectLibraryItems(library, { category: '写作' }).map(item => item.id).sort(), ['a', 'c'])
  assert.deepEqual(selectLibraryItems(library, { tag: '周报' }).map(item => item.id).sort(), ['a', 'c'])
  assert.deepEqual(selectLibraryItems(library, { favoriteOnly: true }).map(item => item.id).sort(), ['a', 'd'])
  assert.deepEqual(selectLibraryItems(library, { sort: 'newest' }).map(item => item.id), ['d', 'c', 'b', 'a'])
  assert.deepEqual(selectLibraryItems(library, { sort: 'oldest' }).map(item => item.id), ['a', 'b', 'c', 'd'])
  const titled = [
    makeItem('z', { title: 'Zulu' }),
    makeItem('alpha', { title: 'alpha' }),
    makeItem('m', { title: 'Mike' }),
  ]
  assert.deepEqual(selectLibraryItems(titled, { sort: 'title' }).map(item => item.title), ['alpha', 'Mike', 'Zulu'])
  const facets = buildLibraryFacets(library)
  assert.deepEqual(facets.stats, { total: 4, favorites: 2, categories: 2, tags: 3 })
  assert.deepEqual(facets.categories, [{ name: '写作', count: 2 }, { name: '工程', count: 1 }])
  assert.equal(facets.tagCounts.find(option => option.tag === 'review')?.count, 2)
  assert.equal(facets.tagCounts.find(option => option.tag === '周报')?.count, 2)
  assert.equal(facets.tagCounts.find(option => option.tag === '模板')?.count, 1)
  const page = queryLibrary(library, { sort: 'newest' }, 1, 2)
  assert.equal(page.total, 4)
  assert.equal(page.items.length, 2)
  assert.equal(page.hasMore, true)
  assert.equal(page.stats.total, 4)
  const page2 = queryLibrary(library, { sort: 'newest' }, 2, 2)
  assert.equal(page2.items.length, 2)
  assert.equal(page2.hasMore, false)
})

test('query syntax filters saved prompts by exclusion, tags, source session and source time', () => {
  const day = (date, hour = 12) => new Date(2026, 11, date, hour).getTime()
  const first = makeItem('a', {
    title: 'Weekly report', text: 'Plan the weekly update', note: 'Friday routine', category: 'work',
    tags: ['Weekly', 'Team'], now: day(1),
  })
  first.source = {
    promptId: 's1:2', sessionId: 's1', sessionTitle: 'Alpha Session', cwd: null,
    time: day(15), promptIndex: 1, seq: 2,
  }
  const second = makeItem('b', {
    title: 'Review checklist', text: 'Check code and tests', note: 'before merge',
    tags: ['review', 'Weekly'], now: day(20),
  })
  second.source = {
    promptId: 's2:1', sessionId: 's2', sessionTitle: 'Beta Session', cwd: null,
    time: day(20), promptIndex: 1, seq: 1,
  }
  const third = makeItem('c', {
    title: 'Manual note', text: 'weekly routine', category: 'notes', tags: ['review'], now: day(10),
  })
  const library = [first, second, third]
  const ids = filters => selectLibraryItems(library, filters).map(item => item.id).sort()

  assert.deepEqual(ids({ q: 'weekly -checklist' }), ['a', 'c'])
  assert.deepEqual(ids({ q: 'weekly -routine' }), ['b'])
  assert.deepEqual(ids({ q: 'tag:weekly' }), ['a', 'b'])
  assert.deepEqual(ids({ q: 'tag:WEEKLY -tag:review' }), ['a'])
  assert.deepEqual(ids({ q: '-tag:review' }), ['a'])
  assert.deepEqual(ids({ q: 'session:"Alpha Session"' }), ['a'])
  assert.deepEqual(ids({ q: 'session:beta' }), ['b'])
  assert.deepEqual(ids({ q: 'session:session' }), ['a', 'b'])
  assert.deepEqual(ids({ q: '-session:alpha' }), ['b', 'c'])
  assert.deepEqual(ids({ q: 'after:2026-12-15 before:2026-12-15' }), ['a'])
  assert.deepEqual(ids({ q: 'after:2026-12-16' }), ['b'])
  assert.deepEqual(ids({ q: 'before:2026-12-09' }), [])
  assert.deepEqual(ids({ q: 'weekly after:2026-12-09 before:2026-12-10' }), ['c'])
  // `tag:` composes with the explicit dropdown filter; query negation still applies.
  assert.deepEqual(ids({ q: 'tag:weekly', tag: 'Team' }), ['a'])
  assert.equal(ids({ q: 'tag:weekly' }).length, 2)
  assert.deepEqual(ids({ q: 'missing' }), [])
})

test('search scope restricts free-text matching to the selected fields', () => {
  const library = makeLibrary()
  const a = library.get('a')
  const b = library.get('b')
  const ids = filters => selectLibraryItems(library, filters).map(item => item.id).sort()

  assert.equal(librarySearchHaystack(a, 'text'), '本周进展和下周计划')
  assert.equal(librarySearchHaystack(a, 'note'), '每周五用')
  assert.equal(librarySearchHaystack(b, 'tags'), 'review')
  assert.match(librarySearchHaystack(a, 'all'), /周报模板[\s\S]*本周进展[\s\S]*每周五用[\s\S]*写作[\s\S]*周报\n模板/)

  // Default and unknown scopes preserve the original all-fields search.
  assert.deepEqual(ids({ q: '周报' }), ['a', 'c'])
  assert.deepEqual(ids({ q: '周报', scope: 'all' }), ['a', 'c'])
  assert.deepEqual(ids({ q: '周报', scope: 'bogus' }), ['a', 'c'])
  assert.deepEqual(ids({ q: 'checklist', scope: 'all' }), ['b'])
  assert.deepEqual(ids({ q: '工程', scope: 'all' }), ['b'])
  assert.deepEqual(ids({ q: 'review', scope: 'all' }), ['b', 'd'])

  // `text` is the prompt body only: no title, note, category or tag matches.
  assert.deepEqual(ids({ q: '周报', scope: 'text' }), ['c'])
  assert.deepEqual(ids({ q: '模板', scope: 'text' }), [])
  assert.deepEqual(ids({ q: 'checklist', scope: 'text' }), [])
  assert.deepEqual(ids({ q: 'Check', scope: 'text' }), ['b'])
  assert.deepEqual(ids({ q: '工程', scope: 'text' }), [])

  // `note` never matches a title, body, category, tag or another item's note.
  assert.deepEqual(ids({ q: 'MERGE', scope: ' NOTE ' }), ['b'])
  assert.deepEqual(ids({ q: '周报', scope: 'note' }), [])
  assert.deepEqual(ids({ q: '模板', scope: 'note' }), [])
  assert.deepEqual(ids({ q: '每周五用', scope: 'note' }), ['a'])
  assert.deepEqual(ids({ q: 'Check', scope: 'note' }), [])

  // `tags` matches substrings inside tag values only, case-insensitively.
  assert.deepEqual(ids({ q: 'review', scope: 'tags' }), ['b', 'd'])
  assert.deepEqual(ids({ q: 'REVIEW', scope: 'tags' }), ['b', 'd'])
  assert.deepEqual(ids({ q: '模板', scope: 'tags' }), ['a'])
  assert.deepEqual(ids({ q: '周报', scope: 'tags' }), ['a', 'c'])
  assert.deepEqual(ids({ q: 'Check', scope: 'tags' }), [])
  assert.deepEqual(ids({ q: '工程', scope: 'tags' }), [])
  assert.deepEqual(ids({ q: '周五', scope: 'tags' }), [])

  // Exclusions use the same scope; structural filters ignore scope.
  assert.deepEqual(ids({ q: 'Check -review', scope: 'all' }), [])
  assert.deepEqual(ids({ q: 'Check -review', scope: 'text' }), ['b'])
  assert.deepEqual(ids({ q: 'Check -review', scope: 'note' }), [])
  assert.deepEqual(ids({ q: 'Check -review', scope: 'tags' }), [])
  assert.deepEqual(ids({ q: 'tag:review', scope: 'text' }), ['b', 'd'])
  assert.deepEqual(ids({ q: 'tag:模板 周五', scope: 'note' }), ['a'])
  assert.deepEqual(ids({ q: 'tag:模板 周报', scope: 'note' }), [])
  assert.deepEqual(ids({ scope: 'text', tag: 'review', favoriteOnly: true }), ['d'])
  assert.deepEqual(ids({ q: 'Check', scope: 'text', category: '工程' }), ['b'])
  assert.deepEqual(ids({ q: 'Check', scope: 'text', category: '写作' }), [])

  const scopedPage = queryLibrary(library, { q: 'review', scope: 'tags' }, 1, 1)
  assert.equal(scopedPage.total, 2)
  assert.equal(scopedPage.items.length, 1)
  assert.equal(scopedPage.hasMore, true)
  assert.equal(scopedPage.stats.total, 4)
})

test('exports and imports library JSON and Markdown', () => {
  const library = makeLibrary()
  const first = library.get('a')
  first.source = { promptId: 's1:2', sessionId: 's1', sessionTitle: 'Session', cwd: null, time: 900, promptIndex: 1 }
  const items = selectLibraryItems(library, { sort: 'oldest' })
  const json = renderLibraryJson(items, { exportedAt: 123456 })
  const parsed = JSON.parse(json)
  assert.equal(parsed.format, 'dsh-my-prompt-library')
  assert.equal(parsed.version, 1)
  assert.equal(parsed.exportedAt, 123456)
  assert.equal(parsed.items.length, 4)
  assert.equal(parsed.items[0].id, 'a')
  assert.equal(parsed.items[0].source.sessionTitle, 'Session')
  const imported = parseLibraryImport(json)
  assert.deepEqual(imported.map(item => item.id), items.map(item => item.id))
  assert.equal(imported[0].text, items[0].text)
  assert.deepEqual(imported[0].source, items[0].source)
  const arrayImported = parseLibraryImport(JSON.parse(JSON.stringify(items)))
  assert.equal(arrayImported.length, 4)
  const markdown = renderLibraryMarkdown(items, { exportedAt: 123456 })
  assert.match(markdown, /# 我的提示词库导出/)
  assert.match(markdown, /## 周报模板/)
  assert.match(markdown, /分类：写作/)
  assert.match(markdown, /标签：`周报` `模板`/)
  assert.match(markdown, /已收藏：是/)
  assert.match(markdown, /来源：Session/)
  assert.match(markdown, /> 每周五用/)
  assert.match(markdown, /本周进展和下周计划/)
})

test('import validation is strict and rejects bad shapes', () => {
  const item = makeItem('a', { title: 'A', text: 'Body' })
  const exported = JSON.parse(renderLibraryJson([item], { exportedAt: 1 }))
  assert.throws(() => parseLibraryImport({ ...exported, format: 'other' }), /unrecognized library export format/)
  assert.throws(() => parseLibraryImport({ ...exported, version: 2 }), /unsupported library export version/)
  assert.throws(() => parseLibraryImport({ ...exported, items: 'nope' }), /items must be an array/)
  assert.throws(() => parseLibraryImport({ ...exported, extra: true }), /unsupported library export field: extra/)
  assert.throws(() => parseLibraryImport([{ ...item, extra: true }]), /unsupported library item field: extra/)
  assert.throws(() => parseLibraryImport([item, { ...item, title: 'B' }]), /duplicate library item id/)
  assert.throws(() => parseLibraryImport([{ ...item, createdAt: 'today' }]), /createdAt must be a number/)
  assert.throws(() => parseLibraryImport([{ ...item, source: { promptId: 'p' } }]), /source/)
  assert.throws(() => parseLibraryImport('not json'), /not valid JSON/)
  assert.throws(() => parseLibraryImport(42), /must be an object or array/)
})

test('libraryItemView fills defaults for sparse stored rows', () => {
  const view = libraryItemView({ id: 'x', title: 'T', text: 'X', createdAt: 5 })
  assert.deepEqual(view, {
    id: 'x', title: 'T', text: 'X', createdAt: 5, updatedAt: 5,
    category: '', tags: [], favorite: false, note: '',
  })
})
