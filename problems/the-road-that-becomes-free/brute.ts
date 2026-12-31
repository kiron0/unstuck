function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 25 || m > 60) throw new Error("Too many places for this way")
  const list = lines.slice(0, m)
  let best = Infinity
  for (const free of list) {
    const price = Array.from({ length: n + 1 }, (_, a) => Array.from({ length: n + 1 }, (_, b) => (a === b ? 0 : Infinity)))
    for (const road of list) {
      const [u, v, toll] = road
      price[u][v] = price[v][u] = road === free ? 0 : toll
    }
    for (let c = 1; c <= n; c++) {
      for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) price[a][b] = Math.min(price[a][b], price[a][c] + price[c][b])
    }
    best = Math.min(best, lines.slice(m).reduce((sum, [a, b]) => sum + price[a][b], 0))
  }
  return best
}
