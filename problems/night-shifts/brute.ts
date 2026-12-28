function solve(input: string) {
  const [n, ...tips] = input.trim().split(/\s+/).map(Number)
  let best = 0
  for (let plan = 0; plan < 2 ** n; plan++) {
    if (plan & (plan >> 1) & (plan >> 2)) continue
    const total = tips.reduce((sum, tip, i) => sum + ((plan >> i) & 1) * tip, 0)
    best = Math.max(best, total)
  }
  return best
}
