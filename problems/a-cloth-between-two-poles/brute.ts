function solve(input: string) {
  const [n, ...poles] = input.trim().split(/\s+/).map(Number)
  if (n > 5000) throw new Error("Too many poles for this way")
  let best = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) best = Math.max(best, (i - j) * Math.min(poles[i], poles[j]))
  }
  return best
}
