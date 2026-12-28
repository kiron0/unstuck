function solve(input: string) {
  const [n, k, ...panels] = input.trim().split(/\s+/).map(Number)
  let best = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n && j - i <= k; j++) best = Math.max(best, panels[i] ^ panels[j])
  }
  return best
}
