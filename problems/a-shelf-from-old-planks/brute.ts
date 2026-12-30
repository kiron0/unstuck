function solve(input: string) {
  const [n, shelf, ...planks] = input.trim().split(/\s+/).map(Number)
  if (n > 14) throw new Error("Too many planks for this way")
  const lists = new Map<string, number[]>()
  for (let set = 1; set < 1 << n; set++) {
    const list = planks.filter((_, i) => (set >> i) & 1).sort((one, other) => one - other)
    if (list.reduce((sum, plank) => sum + plank, 0) === shelf) lists.set(list.join(" "), list)
  }
  const sorted = [...lists.values()].sort((one, other) => {
    const place = one.findIndex((plank, i) => plank !== other[i])
    return one[place] - other[place]
  })
  return sorted.map((list) => list.join(" ")).join("\n") || "none"
}
