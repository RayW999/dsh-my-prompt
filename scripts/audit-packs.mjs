/**
 * Curated pack dedupe audit.
 *
 * Fails on exact duplicates (canonical text) and near-duplicates anywhere in
 * the bundled packs, including the two open-source archive packs.
 */
import { duplicatePromptGroups, loadPacksFromDirectory, promptFingerprint } from '../src/host/packs.js'

const SHINGLE_SIZE = 5
const JACCARD_LIMIT = 0.72
const CONTAINMENT_LIMIT = 0.9

function shingles(text) {
  const chars = [...promptFingerprint(text)]
  if (chars.length <= SHINGLE_SIZE) return new Set(chars.length > 0 ? [chars.join('')] : [])
  const set = new Set()
  for (let i = 0; i <= chars.length - SHINGLE_SIZE; i += 1) set.add(chars.slice(i, i + SHINGLE_SIZE).join(''))
  return set
}

function pairKey(a, b) {
  return a < b ? `${a}:${b}` : `${b}:${a}`
}

const { packs, warnings } = await loadPacksFromDirectory()
if (warnings.length > 0) {
  console.error('Pack validation warnings:')
  for (const warning of warnings) console.error('  ' + warning)
  process.exit(1)
}

const duplicates = duplicatePromptGroups(packs)
if (duplicates.length > 0) {
  console.error(`Exact duplicate prompts found: ${duplicates.length} group(s)`)
  for (const group of duplicates.slice(0, 20)) {
    console.error('  - ' + group.map(entry => `${entry.packId}/${entry.itemId}「${entry.title}」`).join(' | '))
  }
  process.exit(1)
}

const items = []
for (const pack of packs.values()) {
  for (const item of pack.items) items.push({ pack, item })
}
const sets = items.map(entry => shingles(entry.item.text))
const index = new Map()
sets.forEach((set, idx) => {
  for (const shingle of set) {
    if (!index.has(shingle)) index.set(shingle, [])
    index.get(shingle).push(idx)
  }
})

const seenPairs = new Set()
const pairs = []
for (let i = 0; i < items.length; i += 1) {
  const counts = new Map()
  for (const shingle of sets[i]) {
    for (const j of index.get(shingle) || []) {
      if (j === i) continue
      counts.set(j, (counts.get(j) || 0) + 1)
    }
  }
  for (const [j, shared] of counts) {
    const key = pairKey(i, j)
    if (seenPairs.has(key)) continue
    seenPairs.add(key)
    const a = sets[i]
    const b = sets[j]
    if (a.size === 0 || b.size === 0) continue
    const union = a.size + b.size - shared
    const jaccard = shared / union
    const containment = shared / Math.min(a.size, b.size)
    const flagged = jaccard >= JACCARD_LIMIT || (containment >= CONTAINMENT_LIMIT && shared >= 80)
    if (flagged) {
      pairs.push({ i, j, shared, jaccard, containment })
    }
  }
}

pairs.sort((a, b) => b.jaccard - a.jaccard || b.containment - a.containment)
const label = idx => `${items[idx].pack.id}/${items[idx].item.id}「${items[idx].item.title}」`
if (pairs.length > 0) {
  console.error(`Near-duplicate prompts: ${pairs.length} pair(s) (Jaccard >= ${JACCARD_LIMIT} or containment >= ${CONTAINMENT_LIMIT})`)
  for (const pair of pairs.slice(0, 25)) {
    console.error(`  - J=${pair.jaccard.toFixed(2)} C=${pair.containment.toFixed(2)} shared=${pair.shared}\n      ${label(pair.i)}\n      ${label(pair.j)}`)
  }
  process.exit(1)
}

console.log(`Pack audit passed: ${packs.size} packs, ${items.length} items, 0 exact duplicates, 0 near-duplicates across all packs.`)
