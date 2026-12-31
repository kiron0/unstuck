function solve(input: string) {
  const [[n, m], ...list] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 200 || m > 10) throw new Error("Too many horses for this way")
  let best = new Int32Array(1 << m)
  for (let rider = 1; rider <= n; rider++) {
    const next = best.slice()
    for (const [a, horse] of list) {
      if (a !== rider) continue
      const bit = 1 << (horse - 1)
      for (let away = 0; away < next.length; away++) {
        if (away & bit) next[away] = Math.max(next[away], best[away ^ bit] + 1)
      }
    }
    best = next
  }
  return String(Math.max(...best))
}
