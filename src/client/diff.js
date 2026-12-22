/**
 * Small line diff for the optimizer's per-round preview.
 * Returns `{ type: 'same' | 'add' | 'del', text }` entries in reading order.
 */
export function diffLines(before, after) {
  const a = String(before ?? '').split(/\r?\n/)
  const b = String(after ?? '').split(/\r?\n/)
  const n = a.length
  const m = b.length
  if (n * m > 250_000) {
    return [
      ...a.map(text => ({ type: 'del', text })),
      ...b.map(text => ({ type: 'add', text })),
    ]
  }
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1))
  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      dp[i][j] = a[i] === b[j]
        ? dp[i + 1][j + 1] + 1
        : Math.max(dp[i + 1][j], dp[i][j + 1])
    }
  }
  const out = []
  let i = 0
  let j = 0
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      out.push({ type: 'same', text: a[i] })
      i += 1
      j += 1
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      out.push({ type: 'del', text: a[i] })
      i += 1
    } else {
      out.push({ type: 'add', text: b[j] })
      j += 1
    }
  }
  while (i < n) out.push({ type: 'del', text: a[i++] })
  while (j < m) out.push({ type: 'add', text: b[j++] })
  return out
}
