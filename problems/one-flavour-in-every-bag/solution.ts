function solve(input: string) {
  const [[, m], jars, wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const all = 2 ** m - 1
  const wanted = Array.from({ length: all + 1 }, (_, group) =>
    wishes.reduce((sum, wish, child) => sum + (group & (1 << child) ? wish : 0), 0),
  )
  const possible = wanted.map((_, group) => group === 0)
  for (const sweets of jars) {
    const before = possible.slice()
    for (let group = 0; group <= all; group++) {
      if (!before[group]) continue
      const others = all - group
      for (let part = others; part > 0; part = (part - 1) & others) {
        if (wanted[part] <= sweets) possible[group | part] = true
      }
    }
  }
  const size = (group: number) => group.toString(2).replaceAll("0", "").length
  return possible.reduce((best, served, group) => (served ? Math.max(best, size(group)) : best), 0)
}
