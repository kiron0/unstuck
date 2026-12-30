function solve(input: string) {
  const [, ...boots] = input.trim().split(/\s+/)
  const sorted = [...boots].sort()
  const counts = new Map<string, number>()
  let wrong = 0

  boots.forEach((boot, i) => {
    if (boot === sorted[i]) return
    const kind = boot + sorted[i]
    counts.set(kind, (counts.get(kind) ?? 0) + 1)
    wrong++
  })

  const both = (one: string, other: string) => Math.min(counts.get(one) ?? 0, counts.get(other) ?? 0)
  const direct = both("12", "21") + both("13", "31") + both("23", "32")
  const swaps = direct + ((wrong - 2 * direct) / 3) * 2

  return swaps
}
