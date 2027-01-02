function solve(input: string) {
  const [[n, m], ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const from = streets.map(([a]) => a)
  const to = streets.map(([, b]) => b)
  const free = streets.map(([, , type]) => type === 2)
  const around: number[][] = Array.from({ length: n + 1 }, () => [])
  const surplus = new Array<number>(n + 1).fill(0)
  for (let street = 0; street < m; street++) {
    around[from[street]].push(street)
    around[to[street]].push(street)
    surplus[from[street]]++
    surplus[to[street]]--
  }

  const seen = new Set([from[0]])
  for (const place of seen) {
    for (const street of around[place]) seen.add(from[street]).add(to[street])
  }
  if (from.some((place) => !seen.has(place)) || surplus.some((value) => value % 2 !== 0)) return "no"

  function repair(start: number) {
    const reachedBy = new Map([[start, -1]])
    for (const [place] of reachedBy) {
      if (surplus[place] < 0) {
        surplus[start] -= 2
        surplus[place] += 2
        for (let at = place; at !== start; ) {
          const street = reachedBy.get(at)!
          at = from[street]
          from[street] = to[street]
          to[street] = at
        }
        return true
      }
      for (const street of around[place]) {
        if (from[street] !== place || !free[street]) continue
        if (!reachedBy.has(to[street])) reachedBy.set(to[street], street)
      }
    }
    return false
  }

  for (let place = 1; place <= n; place++) {
    while (surplus[place] > 0) {
      if (!repair(place)) return "no"
    }
  }
  return "yes"
}
