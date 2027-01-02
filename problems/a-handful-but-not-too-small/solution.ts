function solve(input: string) {
  const [[, l, r], nutsInBowls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const block = l + r
  const valueOf = (nuts: number) => Math.floor((nuts % block) / l)

  function sizesUpTo(limit: number, value: number) {
    if (limit < 0) return 0
    const from = value * l
    const length = Math.max(0, Math.min(from + l, block) - from)
    const rest = (limit + 1) % block
    return Math.floor((limit + 1) / block) * length + Math.min(length, Math.max(0, rest - from))
  }

  const total = nutsInBowls.reduce((sum, nuts) => sum ^ valueOf(nuts), 0)
  if (total === 0) return 0
  let bowls = 0
  for (const nuts of nutsInBowls) {
    const value = valueOf(nuts)
    const target = value ^ total
    if (sizesUpTo(nuts - l, target) > sizesUpTo(nuts - r - 1, target)) bowls++
  }
  return bowls
}
