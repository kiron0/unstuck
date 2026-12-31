function solve(input: string) {
  const [[, m], boxes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let best = new Array<number>(m).fill(-1)
  best[0] = 0
  for (const box of boxes) {
    const next = [...best]
    for (let old = 0; old < m; old++) {
      if (best[old] < 0) continue
      const rest = (old + box) % m
      next[rest] = Math.max(next[rest], best[old] + box)
    }
    best = next
  }

  return String(best[0])
}
