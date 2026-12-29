function solve(input: string) {
  const [, ...stalls] = input.trim().split(/\s+/).map(Number)
  const n = stalls.length
  if (n > 3000) throw new Error("Too many stalls for this way")
  let best = -Infinity
  for (let start = 0; start < n; start++) {
    let sum = 0
    for (let length = 1; length <= n; length++) {
      sum += stalls[(start + length - 1) % n]
      best = Math.max(best, sum)
    }
  }
  return best
}
