function solve(input: string) {
  const [strip, place] = input.trim().split("\n")
  const n = strip.length
  let ranks = Int32Array.from(strip, (letter) => letter.charCodeAt(0) - 96)
  const keys = new Float64Array(n)
  const sorted = new Int32Array(n)

  for (let half = 0, kinds = 0; kinds < n; half = half * 2 || 1) {
    for (let i = 0; i < n; i++) {
      const later = half && i + half < n ? ranks[i + half] : 0
      keys[i] = (ranks[i] * (n + 27) + later) * n + i
    }
    keys.sort()
    const next = new Int32Array(n)
    kinds = 0
    let before = -1
    for (let i = 0; i < n; i++) {
      const rest = keys[i] % n
      const pair = (keys[i] - rest) / n
      if (pair !== before) kinds++
      before = pair
      sorted[i] = rest
      next[rest] = kinds
    }
    ranks = next
  }

  const shared = new Int32Array(n)
  let same = 0
  for (let rest = 0; rest < n; rest++) {
    const i = ranks[rest] - 1
    if (i === 0) {
      same = 0
      continue
    }
    const other = sorted[i - 1]
    while (rest + same < n && strip[rest + same] === strip[other + same]) same++
    shared[i] = same
    if (same) same--
  }

  let left = Number(place)
  for (let i = 0; i < n; i++) {
    const rest = sorted[i]
    const fresh = n - rest - shared[i]
    if (left <= fresh) return strip.slice(rest, rest + shared[i] + left)
    left -= fresh
  }
  return "-"
}
