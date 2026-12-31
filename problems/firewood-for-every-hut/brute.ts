function solve(input: string) {
  const [[n], have, need, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 40) throw new Error("Too many huts for this way")
  const givers: number[] = []
  const takers: number[] = []
  have.forEach((baskets, hut) => {
    for (let i = need[hut]; i < baskets; i++) givers.push(hut)
    for (let i = baskets; i < need[hut]; i++) takers.push(hut)
  })
  if (givers.length > 7) throw new Error("Too many baskets for this way")

  const far = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (__, j) => (i === j ? 0 : Infinity)))
  for (const [a, b, length] of paths) far[a - 1][b - 1] = far[b - 1][a - 1] = length
  for (let c = 0; c < n; c++) for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
    far[a][b] = Math.min(far[a][b], far[a][c] + far[c][b])
  }

  const used = takers.map(() => false)
  const pair = (i: number): number => {
    if (i === givers.length) return 0
    let best = Infinity
    takers.forEach((taker, j) => {
      if (used[j]) return
      used[j] = true
      best = Math.min(best, far[givers[i]][taker] + pair(i + 1))
      used[j] = false
    })
    return best
  }
  return String(pair(0))
}
