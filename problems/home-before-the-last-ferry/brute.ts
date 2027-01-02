function solve(input: string) {
  const [[n, m, t], fees, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7 || m > 12) throw new Error("Too many ways for this way")
  let best = Infinity
  function walk(town: number, minute: number, paid: number, visited: number[]) {
    if (minute > t) return
    if (town === n) {
      best = Math.min(best, paid)
      return
    }
    for (const [a, b, c] of roads) {
      const next = a === town ? b : b === town ? a : 0
      if (next > 0 && !visited.includes(next)) walk(next, minute + c, paid + fees[next - 1], [...visited, next])
    }
  }
  walk(1, 0, fees[0], [1])
  return best === Infinity ? -1 : best
}
