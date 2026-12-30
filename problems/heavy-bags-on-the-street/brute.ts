function solve(input: string) {
  const [[n, k], parcels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 150) throw new Error("Too many houses for this way")
  const known = new Map<string, number>()
  const least = (first: number, trips: number): number => {
    if (first === n) return trips ? Infinity : 0
    if (!trips) return Infinity
    const key = `${first} ${trips}`
    if (known.has(key)) return known.get(key)!
    let best = Infinity
    let bag = 0
    for (let last = first; last < n; last++) {
      bag += parcels[last]
      best = Math.min(best, bag * bag + least(last + 1, trips - 1))
    }
    known.set(key, best)
    return best
  }
  return least(0, k)
}
