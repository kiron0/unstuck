function solve(input: string) {
  const [n, m, k, ...prices] = input.trim().split(/\s+/).map(Number)
  const trains = prices.slice(0, n)
  const hotels = prices.slice(n)

  return 0
}
