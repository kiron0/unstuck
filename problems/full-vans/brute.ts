function solve(input: string) {
  const [n, k, c, ...heavy] = input.trim().split(/\s+/).map(Number)
  let best = Infinity
  for (let plan = 0; plan < k ** n; plan++) {
    const weight = Array<number>(k).fill(0)
    const boxes = Array<number>(k).fill(0)
    for (let i = 0, rest = plan; i < n; i++, rest = Math.floor(rest / k)) {
      weight[rest % k] += heavy[i]
      boxes[rest % k]++
    }
    if (Math.max(...boxes) <= c) best = Math.min(best, Math.max(...weight))
  }
  return best
}
