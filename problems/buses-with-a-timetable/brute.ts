function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 1000000) throw new Error("Too many towns for this way")
  const best = Array.from({ length: n + 1 }, (_, i) => (i === 1 ? 0 : Infinity))
  for (let round = 0; round < n; round++) {
    for (const [a, b, first, period, ride] of lines) {
      if (best[a] === Infinity) continue
      let bus = first
      while (bus < best[a] && period) bus += period
      if (bus >= best[a]) best[b] = Math.min(best[b], bus + ride)
    }
  }
  return best.slice(1).map((time) => (time === Infinity ? -1 : time)).join(" ")
}
