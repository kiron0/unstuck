function solve(input: string) {
  const [[n, m, start], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 10 || n > 10) throw new Error("Too many sets for this way")

  function measure(kept: number[][]) {
    const distances = new Array<number>(n + 1).fill(Infinity)
    distances[start] = 0
    for (let round = 0; round < n; round++) {
      for (const [a, b, length] of kept) {
        distances[a] = Math.min(distances[a], distances[b] + length)
        distances[b] = Math.min(distances[b], distances[a] + length)
      }
    }
    return distances.join(" ")
  }

  const wanted = measure(roads)
  let best = Infinity
  for (let set = 0; set < 2 ** m; set++) {
    const kept = roads.filter((_, i) => (set >> i) & 1)
    const total = kept.reduce((sum, [, , length]) => sum + length, 0)
    if (total < best && measure(kept) === wanted) best = total
  }
  return best
}
