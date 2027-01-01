function solve(input: string) {
  const [, heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = heights.reduce((sum, height) => sum + height, 0)
  let best = new Int32Array(total + 1).fill(-1)
  best[0] = 0

  function keep(table: Int32Array, difference: number, height: number) {
    if (height > table[difference]) table[difference] = height
  }

  let used = 0
  for (const h of heights) {
    const next = best.slice()
    for (let d = 0; d <= used; d++) {
      if (best[d] < 0) continue
      keep(next, d + h, best[d])
      keep(next, Math.abs(d - h), best[d] + Math.min(d, h))
    }
    best = next
    used += h
  }

  return best[0]
}
