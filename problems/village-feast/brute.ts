function solve(input: string) {
  const [[n], people, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const way = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)))
  for (const [a, b, c] of paths) way[a - 1][b - 1] = way[b - 1][a - 1] = c
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) way[i][j] = Math.min(way[i][j], way[i][k] + way[k][j])
  }
  const totals = way.map((row) => row.reduce((sum, length, i) => sum + length * people[i], 0))
  const shortest = Math.min(...totals)
  return `${totals.indexOf(shortest) + 1} ${shortest}`
}
