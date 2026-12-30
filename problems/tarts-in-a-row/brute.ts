function solve(input: string) {
  const [[n], tarts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many plates for this way")
  const lead = (row: number[], largest: number): number => {
    if (!row.length) return 0
    let best = -Infinity
    let eaten = 0
    for (let take = 1; take <= Math.min(row.length, 2 * largest); take++) {
      eaten += row[take - 1]
      best = Math.max(best, eaten - lead(row.slice(take), Math.max(largest, take)))
    }
    return best
  }
  return (tarts.reduce((sum, count) => sum + count, 0) + lead(tarts, 1)) / 2
}
