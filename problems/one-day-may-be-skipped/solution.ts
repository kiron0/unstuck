function solve(input: string) {
  const [, days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let full = -Infinity
  let skipped = -Infinity
  let best = -Infinity
  for (const points of days) {
    skipped = Math.max(skipped + points, full)
    full = Math.max(full, 0) + points
    best = Math.max(best, full, skipped)
  }
  return best
}
