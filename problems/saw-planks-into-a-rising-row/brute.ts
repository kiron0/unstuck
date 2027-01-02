function solve(input: string) {
  const [[n], planks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (Math.max(...planks) > 14 || n > 60) throw new Error("Too many ways to saw")
  const known = new Map<string, number>()

  function fewest(i: number, rest: number, limit: number): number {
    if (rest === 0) return i === 0 ? 0 : fewest(i - 1, planks[i - 1], limit)
    const name = `${i} ${rest} ${limit}`
    const old = known.get(name)
    if (old !== undefined) return old
    let best = Infinity
    for (let piece = 1; piece <= Math.min(rest, limit); piece++) {
      best = Math.min(best, (piece < rest ? 1 : 0) + fewest(i, rest - piece, piece))
    }
    known.set(name, best)
    return best
  }

  return fewest(n - 1, planks[n - 1], Infinity)
}
