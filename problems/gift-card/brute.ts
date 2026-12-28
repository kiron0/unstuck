function solve(input: string) {
  const [n, k, x, ...prices] = input.trim().split(/\s+/).map(Number)
  let ways = 0
  for (let plan = 0; plan < 2 ** n; plan++) {
    const chosen = prices.filter((_, i) => (plan >> i) & 1)
    if (chosen.length === k && chosen.reduce((sum, price) => sum + price, 0) === x) ways++
  }
  return ways
}
