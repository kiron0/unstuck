function solve(input: string) {
  const [[, r], ...prices] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const all = 2 ** r - 1
  let best = Array.from({ length: all + 1 }, (_, set) => (set === 0 ? 0 : Infinity))
  for (const row of prices) {
    const next = best.map(() => Infinity)
    best.forEach((price, set) => {
      row.forEach((cable, house) => {
        const joined = set | (1 << house)
        next[joined] = Math.min(next[joined], price + cable)
      })
    })
    best = next
  }

  const cheapest = prices[0].map((_, house) => Math.min(...prices.map((row) => row[house])))
  const missing = (set: number) => cheapest.reduce((sum, price, house) => (set & (1 << house) ? sum : sum + price), 0)
  return Math.min(...best.map((price, set) => price + missing(set)))
}
