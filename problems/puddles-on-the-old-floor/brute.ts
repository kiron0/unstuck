function solve(input: string) {
  const [[n, m], ...floor] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000) throw new Error("Too many blocks for this way")
  const level = floor.map((row) => row.map(() => Infinity))
  for (let changed = true; changed; ) {
    changed = false
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < m; j++) {
        const out = Math.min(level[i - 1]?.[j] ?? 0, level[i + 1]?.[j] ?? 0, level[i][j - 1] ?? 0, level[i][j + 1] ?? 0)
        const next = Math.max(floor[i][j], out)
        if (next < level[i][j]) {
          level[i][j] = next
          changed = true
        }
      }
    }
  }
  return level.flat().reduce((sum, top, i) => sum + top - floor[Math.floor(i / m)][i % m], 0)
}
