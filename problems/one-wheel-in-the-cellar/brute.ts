function solve(input: string) {
  const [n, k, ...prices] = input.trim().split(/\s+/).map(Number)
  if (n <= 9) {
    const go = (day: number, left: number, paid: number | null): number => {
      if (day === n) return paid === null ? 0 : -Infinity
      const wait = go(day + 1, left, paid)
      if (paid === null) return left ? Math.max(wait, go(day + 1, left - 1, prices[day])) : wait
      const sold = prices[day] - paid
      const again = left ? go(day + 1, left - 1, prices[day]) : -Infinity
      return Math.max(wait, sold + go(day + 1, left, null), sold + again)
    }
    return go(0, k, null)
  }
  if (n * n * k > 60000000) throw new Error("Too many days for this way")
  let best = Array<number>(n).fill(0)
  for (let deal = 0; deal < k; deal++) {
    const next = Array<number>(n).fill(0)
    for (let sale = 1; sale < n; sale++) {
      next[sale] = next[sale - 1]
      for (let day = 0; day < sale; day++) next[sale] = Math.max(next[sale], best[day] + prices[sale] - prices[day])
    }
    best = next
  }
  return best[n - 1]
}
