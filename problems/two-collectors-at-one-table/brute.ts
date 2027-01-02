function solve(input: string) {
  const [[n], mine, theirs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 12) throw new Error("Too many sets for this way")
  const best = new Map<number, number>([[2 ** n - 1, 0]])
  function lead(taken: number, mineNow: boolean): number {
    const known = best.get(taken)
    if (known !== undefined) return known
    const results: number[] = []
    for (let i = 0; i < n; i++) {
      if (taken & (1 << i)) continue
      results.push(lead(taken | (1 << i), !mineNow) + (mineNow ? mine[i] : -theirs[i]))
    }
    const result = mineNow ? Math.max(...results) : Math.min(...results)
    best.set(taken, result)
    return result
  }
  return lead(0, true)
}
