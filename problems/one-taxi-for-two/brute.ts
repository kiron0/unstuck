function solve(input: string) {
  const [[n], [a, b, c], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 120) throw new Error("Too many places for this way")
  const prices = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === j ? 0 : Infinity)))
  for (const [one, other, price] of roads) {
    prices[one][other] = Math.min(prices[one][other], price)
    prices[other][one] = prices[one][other]
  }
  for (let k = 1; k <= n; k++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) prices[i][j] = Math.min(prices[i][j], prices[i][k] + prices[k][j])
    }
  }
  const totals = prices.slice(1).map((row) => row[a] + row[b] + row[c])
  const cheapest = Math.min(...totals)
  return `${cheapest} ${totals.indexOf(cheapest) + 1}`
}
