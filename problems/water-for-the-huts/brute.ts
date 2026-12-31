function solve(input: string) {
  const [[n, , k], huts, ...pipes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 13) throw new Error("Too many places for this way")
  const sorted = [...pipes].sort((x, y) => x[2] - y[2])
  let best = Infinity
  for (let set = 0; set < 1 << n; set++) {
    if (!huts.every((hut) => (set >> (hut - 1)) & 1)) continue
    const chosen = Array.from({ length: n }, (_, i) => i + 1).filter((place) => (set >> (place - 1)) & 1)
    const group = Array.from({ length: n + 1 }, (_, i) => i)
    let total = 0
    let joined = 1
    for (const [a, b, cost] of sorted) {
      if (!chosen.includes(a) || !chosen.includes(b) || group[a] === group[b]) continue
      const old = group[a]
      const fresh = group[b]
      group.forEach((name, i) => {
        if (name === old) group[i] = fresh
      })
      total += cost
      joined++
    }
    if (joined === chosen.length && chosen.length >= k) best = Math.min(best, total)
  }
  return String(best)
}
