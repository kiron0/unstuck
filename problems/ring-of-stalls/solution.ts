function solve(input: string) {
  const [, ...stalls] = input.trim().split(/\s+/).map(Number)

  let [total, best, worst] = [0, -Infinity, Infinity]
  let [high, low] = [0, 0]
  for (const money of stalls) {
    high = Math.max(high, 0) + money
    low = Math.min(low, 0) + money
    best = Math.max(best, high)
    worst = Math.min(worst, low)
    total += money
  }

  return best < 0 ? best : Math.max(best, total - worst)
}
