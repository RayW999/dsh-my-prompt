import assert from 'node:assert/strict'
import test from 'node:test'
import {
  matchesSessionQuery,
  matchesTagQuery,
  matchesTextQuery,
  matchesTimeQuery,
  normalizeSearchScope,
  parseLiteralTerms,
  parseQuery,
  parseTerms,
  QUERY_MAX_FILTERS,
  QUERY_MAX_TERMS,
  SEARCH_SCOPES,
} from '../src/host/query.js'

const day = (year, month, date, hour = 0, minute = 0) => new Date(year, month - 1, date, hour, minute).getTime()

test('parses AND phrases, exclusions, tags, sessions and inclusive local dates', () => {
  const query = parseQuery(
    ' hello   "code review" -draft -"old phrase" tag:Work tag:"code review" -tag:Legacy '
    + 'session:"Alpha session" -session:beta after:2026-12-01 before:2026-12-10 after:2026-11-20 before:2026-12-15',
  )
  assert.deepEqual(query.include, ['hello', 'code review'])
  assert.deepEqual(query.exclude, ['draft', 'old phrase'])
  assert.deepEqual(query.tags, ['Work', 'code review'])
  assert.deepEqual(query.excludeTags, ['Legacy'])
  assert.deepEqual(query.sessions, ['Alpha session'])
  assert.deepEqual(query.excludeSessions, ['beta'])
  assert.equal(query.after, day(2026, 12, 1))
  assert.equal(query.before, day(2026, 12, 10, 23, 59) + 59_999)
})

test('keeps plain-term compatibility, deduplicates case-insensitively and caps results', () => {
  assert.deepEqual(parseTerms('  hello   world hello '), ['hello', 'world'])
  assert.deepEqual(parseTerms('"hello world" 你好 “测试 查询”'), ['hello world', '你好', '测试 查询'])
  assert.deepEqual(parseTerms('”right-curly opener” draft'), ['right-curly opener', 'draft'])
  assert.deepEqual(parseTerms('" " "" "  padded phrase  "'), ['padded phrase'])
  assert.deepEqual(parseTerms('Hello hello HELLO'), ['Hello'])
  const many = parseTerms(Array.from({ length: 20 }, (_, index) => `t${index}`).join(' '))
  assert.equal(many.length, QUERY_MAX_TERMS)
  const filters = parseQuery(Array.from({ length: 30 }, (_, index) => `tag:t${index}`).join(' '))
  assert.equal(filters.tags.length, QUERY_MAX_FILTERS)
})

test('normalizes search scopes and falls back to all fields', () => {
  assert.deepEqual([...SEARCH_SCOPES], ['text', 'note', 'tags', 'all'])
  assert.equal(normalizeSearchScope('text'), 'text')
  assert.equal(normalizeSearchScope('note'), 'note')
  assert.equal(normalizeSearchScope('tags'), 'tags')
  assert.equal(normalizeSearchScope('all'), 'all')
  assert.equal(normalizeSearchScope(' NOTE '), 'note')
  assert.equal(normalizeSearchScope('TAGS'), 'tags')
  for (const invalid of [undefined, null, '', 'title', 'everything', 7]) {
    assert.equal(normalizeSearchScope(invalid), 'all')
  }
})

test('literal terms for curated packs keep operator-like text as plain words', () => {
  assert.deepEqual(
    parseLiteralTerms('  -苏格拉底 tag:foo "code review" -"old phrase" '),
    ['-苏格拉底', 'tag:foo', 'code review', '-', 'old phrase'],
  )
  assert.deepEqual(parseLiteralTerms('”中文 引号” -x -x'), ['中文 引号', '-x'])
})

test('unknown or invalid prefixes stay literal instead of silently dropping the term', () => {
  const query = parseQuery('foo:bar after:2026-02-30 before:not-a-date -after:2026-01-01 tag: session:')
  assert.deepEqual(query.include, ['foo:bar', 'after:2026-02-30', 'before:not-a-date', 'tag:', 'session:'])
  assert.deepEqual(query.exclude, ['after:2026-01-01'])
  assert.equal(query.after, undefined)
  assert.equal(query.before, undefined)
})

test('quotes keep operator-like text as literal phrases', () => {
  const query = parseQuery('"tag:work" "session:s1" "after:2026-01-01" -"before:2026-12-31" "-word" tag:"code review"')
  assert.deepEqual(query.include, ['tag:work', 'session:s1', 'after:2026-01-01', '-word'])
  assert.deepEqual(query.exclude, ['before:2026-12-31'])
  assert.deepEqual(query.tags, ['code review'])
  assert.deepEqual(query.excludeTags, [])
  assert.deepEqual(query.sessions, [])
  assert.equal(query.after, undefined)
  assert.equal(query.before, undefined)
  const quoted = parseQuery('"tag:work"')
  assert.equal(matchesTextQuery('set tag:work here', quoted), true)
  assert.equal(matchesTextQuery('work', quoted), false)
  assert.deepEqual(parseQuery('tag:"code review"').tags, ['code review'])
  assert.deepEqual(parseQuery('-" foo" -" "').exclude, ['foo'])
})

test('text and tag matchers are case-insensitive literal checks', () => {
  const query = parseQuery('hello -draft tag:"Code Review" -tag:Legacy')
  assert.equal(matchesTextQuery('HELLO world', query), true)
  assert.equal(matchesTextQuery('hello draft', query), false)
  assert.equal(matchesTextQuery('hello world', parseQuery('"hello world"')), true)
  assert.equal(matchesTextQuery('hello there world', parseQuery('"hello world"')), false)
  assert.equal(matchesTagQuery(['code review', 'API'], query), true)
  assert.equal(matchesTagQuery(['code review', 'Legacy'], query), false)
  assert.equal(matchesTagQuery(['code'], query), false)
  assert.equal(matchesTagQuery(undefined, parseQuery('tag:x')), false)
  assert.equal(matchesTagQuery(undefined, parseQuery('-tag:x')), true)
})

test('session matcher accepts exact ids, title fragments and exclusions', () => {
  const alpha = parseQuery('session:s1')
  const byTitle = parseQuery('session:"Alpha session" -session:beta')
  assert.equal(matchesSessionQuery('s1', 'Alpha session', alpha), true)
  assert.equal(matchesSessionQuery('s2', 'Alpha session', alpha), false)
  assert.equal(matchesSessionQuery('s2', 'Alpha session', parseQuery('session:alpha')), true)
  assert.equal(matchesSessionQuery('s1', 'Alpha session', byTitle), true)
  assert.equal(matchesSessionQuery('s2', 'Beta session', byTitle), false)
  assert.equal(matchesSessionQuery(undefined, undefined, parseQuery('session:s1')), false)
  assert.equal(matchesSessionQuery(undefined, undefined, parseQuery('-session:s1')), true)
})

test('time matcher treats local day bounds as inclusive and drops missing times only when bounded', () => {
  const bounds = parseQuery('after:2026-12-15 before:2026-12-15')
  assert.equal(matchesTimeQuery(day(2026, 12, 15, 0, 0), bounds), true)
  assert.equal(matchesTimeQuery(day(2026, 12, 15, 12, 0), bounds), true)
  assert.equal(matchesTimeQuery(day(2026, 12, 15, 23, 59) + 59_999, bounds), true)
  assert.equal(matchesTimeQuery(day(2026, 12, 15, 0, 0) - 1, bounds), false)
  assert.equal(matchesTimeQuery(day(2026, 12, 16, 0, 0), bounds), false)
  assert.equal(matchesTimeQuery(undefined, bounds), false)
  assert.equal(matchesTimeQuery(undefined, parseQuery('hello')), true)
})
