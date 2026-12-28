function solve(input: string) {
  const [[n], ...argue] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const best = Array<number>(1 << n).fill(Infinity)
  best[0] = 0
  for (let mask = 0; mask < (1 << n) - 1; mask++) {
    if (best[mask] === Infinity) continue
    let first = 0
    while ((mask >> first) & 1) first++
    for (let other = first + 1; other < n; other++) {
      if ((mask >> other) & 1) continue
      const next = mask | (1 << first) | (1 << other)
      const cost = best[mask] + argue[first][other]
      best[next] = Math.min(best[next], cost)
    }
  }

  return best.at(-1)
}
