function solve(input: string) {
  const [[n, k], sales] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200) throw new Error("Too many days for this way")
  let best = 0
  for (let from = 0; from < n; from++) {
    for (let to = from + k; to <= n; to++) {
      const chart = sales.slice(from, to).sort((one, other) => one - other)
      best = Math.max(best, chart[(chart.length - 1) >> 1])
    }
  }
  return best
}
