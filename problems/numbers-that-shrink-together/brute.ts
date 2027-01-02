function solve(input: string) {
  const [[a, b], red, blue, ...friends] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (a + b > 6 || Math.max(...red, ...blue) > 200) throw new Error("Too many moves for this way")
  const known = new Map<string, number>()
  function most(cards: number[]): number {
    const key = cards.join(" ")
    const old = known.get(key)
    if (old !== undefined) return old
    let best = 0
    for (const [r, s] of friends) {
      const x = cards[r - 1]
      const y = cards[a + s - 1]
      for (let v = 2; v <= Math.min(x, y); v++) {
        if (x % v !== 0 || y % v !== 0) continue
        const next = [...cards]
        next[r - 1] = x / v
        next[a + s - 1] = y / v
        best = Math.max(best, 1 + most(next))
      }
    }
    known.set(key, best)
    return best
  }
  return most([...red, ...blue])
}
