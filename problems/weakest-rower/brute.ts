function solve(input: string) {
  const [n, ...rowers] = input.trim().split(/\s+/).map(Number)
  let best = 0
  for (let start = 0; start < n; start++) {
    let sum = 0
    let weakest = Infinity
    for (let end = start; end < n; end++) {
      sum += rowers[end]
      weakest = Math.min(weakest, rowers[end])
      best = Math.max(best, sum * weakest)
    }
  }
  return best
}
