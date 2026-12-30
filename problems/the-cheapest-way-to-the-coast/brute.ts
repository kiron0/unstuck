function solve(input: string) {
  const [[n, m, tank], prices, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * tank * tank + m * tank > 200000) throw new Error("Too many situations for this way")
  const best = Array.from({ length: n }, () => Array<number>(tank + 1).fill(Infinity))
  best[0][0] = 0
  for (let changed = true; changed; ) {
    changed = false
    const improve = (village: number, litres: number, cost: number) => {
      if (cost >= best[village][litres]) return
      best[village][litres] = cost
      changed = true
    }
    for (let village = 0; village < n; village++) {
      for (let had = 0; had <= tank; had++) {
        for (let more = 1; had + more <= tank; more++) improve(village, had + more, best[village][had] + more * prices[village])
      }
    }
    for (const [one, other, need] of roads) {
      for (let litres = need; litres <= tank; litres++) {
        improve(other - 1, litres - need, best[one - 1][litres])
        improve(one - 1, litres - need, best[other - 1][litres])
      }
    }
  }
  const cost = Math.min(...best[n - 1])
  return cost === Infinity ? -1 : cost
}
