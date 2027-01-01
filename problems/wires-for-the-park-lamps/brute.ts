function solve(input: string) {
  const [[n], ...lamps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many networks for this way")
  const wires = lamps.flatMap(([x, y], i) =>
    lamps.slice(i + 1).map(([a, b], j) => ({ from: i, to: i + 1 + j, length: Math.abs(x - a) + Math.abs(y - b) })),
  )
  let best = Infinity

  function choose(place: number, groups: number[], left: number, total: number) {
    if (left === 0) best = Math.min(best, total)
    if (left === 0 || place === wires.length) return
    const { from, to, length } = wires[place]
    choose(place + 1, groups, left, total)
    if (groups[from] === groups[to]) return
    const joined = groups.map((group) => (group === groups[to] ? groups[from] : group))
    choose(place + 1, joined, left - 1, total + length)
  }

  choose(0, lamps.map((_, i) => i), n - 1, 0)
  return best
}
