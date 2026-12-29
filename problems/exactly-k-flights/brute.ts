function solve(input: string) {
  const [[n, , k], ...flights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (k * flights.length > 3000000) throw new Error("Too many flights for this way")
  let best = Array.from({ length: n + 1 }, (_, city) => (city === 1 ? 0 : Infinity))
  for (let flight = 0; flight < k; flight++) {
    const next = Array<number>(n + 1).fill(Infinity)
    for (const [a, b, c] of flights) next[b] = Math.min(next[b], best[a] + c)
    best = next
  }
  return best[n] === Infinity ? -1 : best[n]
}
