function solve(input: string) {
  const [n, ...gates] = input.trim().split(/\s+/).map(Number)
  if (n > 2000) throw new Error("Too many gates for this way")
  let total = 0
  for (let first = 0; first < n; first++) {
    let lowest = Infinity
    for (let last = first; last < n; last++) {
      lowest = Math.min(lowest, gates[last])
      total += lowest
    }
  }
  return total
}
