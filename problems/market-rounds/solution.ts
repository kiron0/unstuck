function solve(input: string) {
  const [n, w, ...times] = input.trim().split(/\s+/).map(Number)
  const stalls = Array.from({ length: n }, (_, i) => [times[2 * i], times[2 * i + 1]])
  stalls.sort((one, other) => one[1] - other[1])

  let rounds = 0
  let start = -1
  for (const [open, close] of stalls) {
    if (open <= start) continue
    rounds++
    start = close - w
  }

  return rounds
}
