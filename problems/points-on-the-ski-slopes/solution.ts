function solve(input: string) {
  const [[n, k], points, above = []] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const below: number[][] = Array.from({ length: n + 1 }, () => [])
  above.forEach((hut, i) => below[hut].push(i + 2))

  const totals = new Float64Array(n + 1)
  const seen = new Map<number, number>([[0, 1]])
  const stack = [1]
  let ways = 0

  while (stack.length) {
    const hut = stack.pop()!
    if (hut < 0) {
      seen.set(totals[-hut], seen.get(totals[-hut])! - 1)
      continue
    }
    const total = totals[hut] + points[hut - 1]
    totals[hut] = total
    ways += seen.get(total - k) ?? 0
    seen.set(total, (seen.get(total) ?? 0) + 1)
    stack.push(-hut)
    for (const next of below[hut]) {
      totals[next] = total
      stack.push(next)
    }
  }

  return ways
}
