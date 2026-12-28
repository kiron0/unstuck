function solve(input: string) {
  const [n, k, ...prices] = input.trim().split(/\s+/).map(Number)
  const total = [0]
  for (let hut = 1; hut <= n; hut++) {
    total[hut] = prices[hut - 1] < 0 ? Infinity : Math.min(...total.slice(Math.max(0, hut - k), hut)) + prices[hut - 1]
  }
  return total[n] === Infinity ? -1 : total[n]
}
