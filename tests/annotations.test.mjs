import assert from 'node:assert/strict'
import test from 'node:test'
import {
  annotationHasContent,
  annotationProblem,
  annotationView,
  applyAnnotationPatch,
  normalizeTags,
} from '../src/host/annotations.js'

test('normalizes tags and deduplicates case-insensitively', () => {
  assert.deepEqual(normalizeTags(['  #Code ', 'code', '  review  now ', '', 'CODE']), ['Code', 'review now'])
})

test('rejects invalid tags and limits', () => {
  assert.throws(() => normalizeTags('not-an-array'), /array/)
  assert.throws(() => normalizeTags(['x'.repeat(31)]), /30/)
  assert.throws(() => normalizeTags(Array.from({ length: 13 }, (_, index) => `t${index}`)), /12/)
})

test('applies patches, removes empty annotations, and serializes views', () => {
  const added = applyAnnotationPatch(undefined, { favorite: true, tags: ['code'], note: '  remember this  ' })
  assert.equal(added.favorite, true)
  assert.deepEqual(added.tags, ['code'])
  assert.equal(added.note, 'remember this')
  assert.equal(typeof added.updatedAt, 'number')
  assert.deepEqual(annotationView(added), { favorite: true, tags: ['code'], note: 'remember this', hidden: false, updatedAt: added.updatedAt })
  assert.equal(annotationHasContent(added), true)
  const changed = applyAnnotationPatch(added, { favorite: false, note: '' })
  assert.deepEqual(changed.tags, ['code'])
  assert.equal(changed.favorite, false)
  assert.equal(changed.note, '')
  const cleared = applyAnnotationPatch(changed, { tags: [] })
  assert.equal(cleared, null)
  assert.equal(annotationView(null), null)
})

test('supports hidden-only annotations and keeps them until cleared', () => {
  const hidden = applyAnnotationPatch(undefined, { hidden: true })
  assert.equal(hidden.hidden, true)
  assert.equal(hidden.favorite, false)
  assert.equal(annotationHasContent(hidden), true)
  assert.equal(annotationView(hidden).hidden, true)
  assert.equal(annotationProblem({ hidden: true }), null)
  assert.match(annotationProblem({ hidden: 'yes' }), /boolean/)
  assert.throws(() => applyAnnotationPatch(undefined, { hidden: 'yes' }), /boolean/)
  const withNote = applyAnnotationPatch(hidden, { note: 'keep' })
  const unhidden = applyAnnotationPatch(withNote, { hidden: false })
  assert.equal(unhidden.hidden, false)
  assert.equal(unhidden.note, 'keep')
  assert.equal(applyAnnotationPatch(hidden, { hidden: false }), null)
})

test('rejects unknown fields and invalid stored data', () => {
  assert.throws(() => applyAnnotationPatch(undefined, { color: 'red' }), /unsupported/)
  assert.match(annotationProblem(null), /object/)
  assert.match(annotationProblem({ favorite: 'yes' }), /boolean/)
  assert.match(annotationProblem({ tags: 'code' }), /array/)
  assert.equal(annotationProblem({ favorite: true, tags: ['code'], note: 'ok', updatedAt: 1 }), null)
})
