function solve(input: string) {
  const [[n], limits, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 15) throw new Error("Too many places for this way")
  let best = Infinity
  for (let closed = 0; closed < 2 ** (n - 2); closed++) {
    const reached = new Set([1])
    for (const place of reached) {
      for (const [a, b] of paths) {
        const next = a === place ? b : b === place ? a : 0
        if (next && !(next < n && next > 1 && (closed >> (next - 2)) & 1)) reached.add(next)
      }
    }
    if (!reached.has(n)) best = Math.min(best, limits.reduce((sum, limit, i) => sum + ((closed >> i) & 1 ? limit : 0), 0))
  }
  return best
}
