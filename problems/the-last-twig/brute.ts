function solve(input: string) {
  const [n, ...ends] = input.trim().split(/\s+/).map(Number)
  if (n > 13) throw new Error("Too many points for this way")
  const joined = Array<number>(n).fill(0)
  for (let i = 0; i < ends.length; i += 2) {
    joined[ends[i] - 1] |= 1 << (ends[i + 1] - 1)
    joined[ends[i + 1] - 1] |= 1 << (ends[i] - 1)
  }
  const cuts = (bush: number) => {
    const results: number[] = []
    for (let gone = 1; gone < n; gone++) {
      if (!(bush & (1 << gone))) continue
      const allowed = bush & ~(1 << gone)
      let left = 1
      for (let i = 0; i < n; i++) {
        for (let point = 0; point < n; point++) if (left & (1 << point)) left |= joined[point] & allowed
      }
      results.push(left)
    }
    return results
  }
  const known = new Map<number, boolean>()
  const wins = (bush: number): boolean => {
    const saved = known.get(bush)
    if (saved !== undefined) return saved
    const result = cuts(bush).some((left) => !wins(left))
    known.set(bush, result)
    return result
  }
  return cuts(2 ** n - 1).filter((left) => !wins(left)).length
}
