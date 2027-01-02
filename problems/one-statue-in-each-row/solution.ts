function solve(input: string) {
  const [[h, w, n], ...areas] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const goal = h + w + 2 * n + 1
  const links = Array.from({ length: goal + 1 }, () => new Set<number>())
  for (let row = 1; row <= h; row++) links[0].add(row)
  for (let column = 1; column <= w; column++) links[h + column].add(goal)
  areas.forEach(([a, b, c, d], i) => {
    const entry = h + w + 1 + i
    const exit = entry + n
    links[entry].add(exit)
    for (let row = a; row <= c; row++) links[row].add(entry)
    for (let column = b; column <= d; column++) links[exit].add(h + column)
  })

  function findWay() {
    const reachedFrom = new Map([[0, -1]])
    for (const [point] of reachedFrom) {
      for (const next of links[point]) {
        if (!reachedFrom.has(next)) reachedFrom.set(next, point)
      }
    }
    if (!reachedFrom.has(goal)) return false
    for (let point = goal; point !== 0; ) {
      const before = reachedFrom.get(point)!
      links[before].delete(point)
      links[point].add(before)
      point = before
    }
    return true
  }

  let statues = 0
  while (findWay()) statues++
  return statues
}
