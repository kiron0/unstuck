function solve(input: string) {
  const [[, k], planks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  function common(a: number, b: number) {
    while (b > 0) [a, b] = [b, a % b]
    return a
  }

  const counts = new Map<number, number>()
  for (const plank of planks) {
    const part = common(plank, k)
    counts.set(part, (counts.get(part) ?? 0) + 1)
  }
  const groups = [...counts]
  let ways = 0
  groups.forEach(([part, count], i) => {
    const need = k / part
    if (part % need === 0) ways += (count * (count - 1)) / 2
    for (let j = 0; j < i; j++) {
      const [other, amount] = groups[j]
      if (other % need !== 0) continue
      ways += count * amount
    }
  })
  return ways
}
