function solve(input: string) {
  const [n, ...cakes] = input.trim().split(/\s+/).map(Number)

  const lead = [...cakes]
  for (let to = 1; to < n; to++) {
    for (let from = to - 1; from >= 0; from--) {
      lead[from] = Math.max(cakes[from] - lead[from + 1], cakes[to] - lead[from])
    }
  }

  const total = cakes.reduce((sum, cherries) => sum + cherries, 0)
  return `${(total + lead[0]) / 2} ${(total - lead[0]) / 2}`
}
