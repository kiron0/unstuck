function solve(input: string) {
  const [[n], tarts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const best = Array.from({ length: n + 1 }, () => new Int32Array(n + 1))
  let rest = 0

  for (let plate = n - 1; plate >= 0; plate--) {
    rest += tarts[plate]
    for (let largest = 1; largest <= n; largest++) {
      if (plate + 2 * largest >= n) {
        best[plate][largest] = rest
        continue
      }
      for (let take = 1; take <= 2 * largest; take++) {
        const other = best[plate + take][Math.max(largest, take)]
        best[plate][largest] = Math.max(best[plate][largest], rest - other)
      }
    }
  }

  return best[0][1]
}
